import { RULES } from '../rules.ts';
import { randomInt, rollD6, shuffleInPlace } from '../rng.ts';
import { roundDamage } from '../state/compute-stats.ts';
import { newInstance, ownPiles } from '../state/helpers.ts';
import type { OngoingEffect, PlayerId, Status } from '../types.ts';
import { board, hasStatus, holds, cardMatches, cardOf, characters, coinCap, immuneTo, inst, matches, onBoard, passives, rulesOf, stats, turnKey, type Eff, type G } from '../ctx.ts';
import { drawAndTell, pileOf } from '../turn/turn.ts';
import { emit, queueOf } from './triggers.ts';
import { changeSide, checkWinner, damage, damagePlayer, destroy, detach, heal, healPlayer, homeOf, processDeaths, resetInstance, summon, toGraveyard, toHand } from './core.ts';
import { enterPlay, playBlocked } from '../play/play.ts';
import { findSummon, minOf, resolveTargets, type EffectCtx } from './targets.ts';

const NEGATIVE: Status['kind'][] = ['silence', 'poison', 'stunned', 'asleep'];
const other = (p: PlayerId): PlayerId => (p === 0 ? 1 : 0);

/** Executes a list of effects in order (story 3.1), honouring the 50-effect chain cap. */
export function runEffects(g: G, effects: Eff[], ctx: EffectCtx): void {
  for (const [at, e] of effects.entries()) {
    if (g.chainStopped || g.s.phase === 'finished' || g.s.pending?.kind === 'pick') return;
    g.chain += 1;
    if (g.chain > RULES.CHAIN_LIMIT) {
      g.chainStopped = true;
      g.ev.push({ type: 'chainLimitReached' });
      return;
    }
    ctx.previousList = ctx.last ?? [];
    ctx.previousCount = ctx.last?.length ?? 0; // read before this effect resolves its own targets
    runOne(g, e, ctx);
    // the effects written after a `pickCards` wait for the answer (story 15.9)
    const p = g.s.pending as { kind?: string; then?: { effects?: unknown[] } } | null;
    if (e.op === 'pickCards' && p?.kind === 'pick' && p.then) {
      p.then.effects = [...(p.then.effects ?? []), ...effects.slice(at + 1)];
      return;
    }
  }
}

function runOne(g: G, e: Eff, ctx: EffectCtx): void {
  const label = ctx.label;
  switch (e.op) {
    case 'none':
    case 'cooldown':
    case 'oncePerGame':
    case 'every':
    case 'limit':
    case 'when':
    case 'trap':
      return; // markers read by the ability rules

    case 'if':
      // `cond` (see `holds`): runs `effects` when it holds, `else` otherwise; read when the effect resolves
      runEffects(g, (holds(g, e.cond, ctx.player, ctx.source) ? e.effects : e.else) ?? [], ctx);
      return;

    // --- delayed, repeated and watching effects (story 15.6)
    case 'schedule':
    case 'watch': {
      const kept = e.target ? resolveTargets(g, e, ctx) : undefined;
      if (kept && !kept.length) return; // it is about chosen cards and none was chosen
      const item: OngoingEffect = {
        source: ctx.source,
        ability: Math.max(0, cardOf(g, ctx.source).abilities.findIndex((a) => a.name === label)),
        player: ctx.player,
        label,
        ...(ctx.fromSpell ? { fromSpell: true } : {}),
        effects: e.effects ?? [],
        clock: e.who === 'opponent' ? other(ctx.player) : ctx.player,
        ...(kept ? { targets: kept.map((iid) => ({ iid, since: inst(g, iid).playedOnTurn })) } : {}),
        ...(e.while === 'onBoard' ? { since: inst(g, ctx.source).playedOnTurn } : {}),
      };
      if (e.op === 'schedule') Object.assign(item, { wait: e.in ?? 1, every: e.every ?? 1, times: e.times ?? 1 });
      else Object.assign(item, { on: e.on, ...(e.filter ? { filter: e.filter } : {}), ...(e.times ? { left: e.times } : {}), ...(e.perTurn ? { perTurn: e.perTurn } : {}), ...(e.turns !== undefined ? { turns: e.turns } : {}) });
      (g.s.ongoing ??= []).push(item);
      return;
    }

    case 'take':
      // `to: "graveyard"`: into my graveyard, without dying (story 15.12)
      if (e.to === 'graveyard') {
        for (const t of resolveTargets(g, e, ctx)) {
          const owner = inst(g, t).owner;
          if (!detach(g, t)) continue;
          resetInstance(g, t);
          inst(g, t).owner = ctx.player;
          g.s.players[ctx.player].graveyard.push(t);
          g.ev.push({ type: 'cardDestroyed', iid: t, owner });
        }
        return;
      }
      // the target cards go to my hand, wherever they are (with `target: "event"`: the card that just died)
      // with `to: "board"` a character comes back on my table when there is room
      for (const t of resolveTargets(g, e, ctx)) {
        if (e.to === 'board' && cardOf(g, t).category === 'character' && summon(g, t, ctx.player, zoneOf(g, t)?.zone ?? 'graveyard')) continue;
        take(g, t, ctx.player);
      }
      return;

    // --- story 15.7
    case 'mark':
      // sets a card aside for the next effects of the ability
      ctx.marked = resolveTargets(g, e, ctx)[0];
      return;

    case 'pay': {
      // `effects` run only if the controller can pay `amount` coins
      const p = g.s.players[ctx.player];
      const amount = num(g, e.amount, ctx);
      if (p.coins < amount) return;
      p.coins -= amount;
      p.bonusCoins = Math.max(0, p.bonusCoins - amount);
      if (amount) g.ev.push({ type: 'coinsLost', player: ctx.player, amount });
      runEffects(g, e.effects ?? [], ctx);
      return;
    }

    case 'discardHand': {
      // `who: "both"`: the two hands; `filter`: only these cards (story 15.8)
      ctx.last = [];
      for (const who of e.who === 'both' ? [ctx.player, other(ctx.player)] : [ctx.player]) {
        const p = g.s.players[who];
        const gone = p.hand.filter((iid) => cardMatches(cardOf(g, iid), e.filter));
        p.hand = p.hand.filter((iid) => !gone.includes(iid));
        for (const iid of gone) {
          p.graveyard.push(iid);
          g.ev.push({ type: 'cardDiscarded', player: who, iid });
        }
        ctx.last.push(...gone);
      }
      return;
    }

    // --- story 15.8
    case 'damagePlayer':
      damagePlayer(g, e.who === 'me' ? ctx.player : other(ctx.player), num(g, e.amount, ctx));
      checkWinner(g);
      return;

    case 'healPlayer':
      healPlayer(g, e.who === 'opponent' ? other(ctx.player) : ctx.player, num(g, e.amount, ctx));
      return;

    case 'hitOwnPlayer':
      // each target deals its ATK to its own player
      for (const t of resolveTargets(g, e, ctx)) {
        const where = onBoard(g, t);
        if (where) damagePlayer(g, where.player, stats(g, t).atk);
      }
      checkWinner(g);
      return;

    case 'healRule':
      // for `turns` turns, cards (`who: "enemies"`: the opponent's only) are not healed (`none`) or are hurt by healing (`invert`)
      (g.s.healRules ??= []).push({ mode: e.mode, ...(e.who === 'enemies' ? { side: other(ctx.player) } : {}), owner: ctx.player, until: g.s.players[ctx.player].turnNumber + (e.turns ?? 1) });
      return;

    case 'lockPlay':
    case 'lockActions':
    case 'limitBoard': {
      // during the next `turns` turns of `who` ("opponent" by default, "me" or "both"; my current turn counts)
      for (const who of e.who === 'both' ? [ctx.player, other(ctx.player)] : [e.who === 'me' ? ctx.player : other(ctx.player)]) {
        const p = g.s.players[who];
        const until = p.turnNumber + (e.turns ?? 1) - (who === g.s.active ? 1 : 0);
        if (e.op === 'lockPlay') (p.playLocks = (p.playLocks ?? []).filter((l) => l.until >= p.turnNumber)).push({ ...(e.categories ? { categories: e.categories } : {}), until });
        else if (e.op === 'lockActions') p.noActionUntil = Math.max(p.noActionUntil ?? 0, until);
        else p.boardLimit = { max: e.max, until };
      }
      return;
    }

    case 'extraTurn':
      g.s.players[ctx.player].extraTurns = (g.s.players[ctx.player].extraTurns ?? 0) + 1;
      return;

    case 'regrow': {
      // a dead body of the source comes back with all its PV
      const i = inst(g, ctx.source);
      const at = i.deadBodies?.indexOf(true) ?? -1;
      if (at < 0 || !onBoard(g, ctx.source)) return;
      i.deadBodies![at] = false;
      i.bodyDamage![at] = 0;
      g.ev.push({ type: 'healed', target: ctx.source, amount: stats(g, ctx.source).bodies![at]!.hp });
      return;
    }

    case 'reorder': {
      // the top `look` cards of a pile (mine, or the opponent's with `who`) go back in the order I choose
      const options = pileOf(g.s, e.who === 'opponentPile' ? other(ctx.player) : ctx.player).slice(0, e.look ?? 3);
      if (!options.length) return;
      g.s.pending = { kind: 'pick', player: ctx.player, options, count: options.length, min: options.length, source: ctx.source, label, from: e.who === 'opponentPile' ? 'enemyDeck' : 'deck', to: 'top' };
      g.ev.push({ type: 'pickOffered', player: ctx.player, count: options.length });
      return;
    }

    case 'fight': {
      // the two target cards strike each other; with `against`, each target fights that card
      const list = resolveTargets(g, e, ctx);
      const foes = e.against ? resolveTargets(g, { op: 'fight', target: e.against }, { ...ctx }) : [];
      const pairs = e.against ? (foes[0] ? list.map((t) => [t, foes[0]!]) : []) : list.length > 1 ? [[list[0]!, list[1]!]] : [];
      for (const [a, b] of pairs as [string, string][]) {
        const [la, lb] = [onBoard(g, a), onBoard(g, b)];
        if (!la || !lb || a === b) continue;
        const [atkA, atkB] = [stats(g, a).atk, stats(g, b).atk];
        damage(g, b, atkA, { source: a, fromAttack: true, sourcePlayer: la.player });
        damage(g, a, atkB, { source: b, fromAttack: true, sourcePlayer: lb.player });
        processDeaths(g);
      }
      return;
    }

    case 'chooseOne': {
      const opts = e.options as Eff[][];
      runEffects(g, opts[Math.min(ctx.option ?? 0, opts.length - 1)] ?? [], ctx);
      return;
    }

    case 'modify': {
      for (const t of resolveTargets(g, e, ctx)) {
        const m = { source: ctx.source, label, atk: num(g, e.atk, ctx, t), hp: num(g, e.hp, ctx, t), ...(e.turns ? { turnsLeft: e.turns } : {}) };
        // "jusqu'à un minimum de 40" (story 15.12)
        if (e.floorAtk !== undefined && m.atk < 0) m.atk = -Math.min(-m.atk, Math.max(0, stats(g, t).atk - e.floorAtk));
        if ((m.atk > 0 || m.hp > 0) && (hasStatus(g, t, 'sealed') || poached(g, ctx, t))) continue;
        inst(g, t).modifiers.push(m);
        g.ev.push({ type: 'modified', target: t, atk: m.atk, hp: m.hp, label });
      }
      processDeaths(g);
      return;
    }

    // --- computed stats (story 15.3)
    case 'scale': {
      // multiplies current stats: atkPct / hpPct are the change in percent (100 = doubled, -50 = halved, 200 = tripled)
      for (const t of resolveTargets(g, e, ctx)) {
        const cur = stats(g, t);
        const m = { source: ctx.source, label, atk: roundDamage(Math.abs(cur.atk * (e.atkPct ?? 0)) / 100) * Math.sign(e.atkPct ?? 0), hp: roundDamage(Math.abs(cur.hp * (e.hpPct ?? 0)) / 100) * Math.sign(e.hpPct ?? 0), ...(e.turns ? { turnsLeft: e.turns } : {}) };
        if ((m.atk > 0 || m.hp > 0) && (hasStatus(g, t, 'sealed') || poached(g, ctx, t))) continue;
        inst(g, t).modifiers.push(m);
        g.ev.push({ type: 'modified', target: t, atk: m.atk, hp: m.hp, label });
      }
      processDeaths(g);
      return;
    }

    case 'setStats': {
      // the target's current ATK and/or remaining PV become the given values
      for (const t of resolveTargets(g, e, ctx)) {
        const cur = stats(g, t);
        const i = inst(g, t);
        const wanted = e.hp === undefined ? 0 : num(g, e.hp, ctx, t);
        if (e.hp !== undefined && cur.bodies && i.bodyDamage && cur.bodies.some((b) => b.alive && b.hp > wanted)) {
          // several bodies: each living one falls to that many PV (story 15.7, "ils passent tous deux à 40 PV")
          i.bodyDamage = i.bodyDamage.map((d, k) => (cur.bodies![k]!.alive ? d + Math.max(0, cur.bodies![k]!.hp - wanted) : d));
          g.ev.push({ type: 'modified', target: t, atk: 0, hp: stats(g, t).hp - cur.hp, label });
          if (e.atk === undefined) continue;
        }
        const m = { source: ctx.source, label, atk: e.atk === undefined ? 0 : num(g, e.atk, ctx, t) - cur.atk, hp: e.hp === undefined || cur.bodies ? 0 : wanted - cur.hp, ...(e.turns ? { turnsLeft: e.turns } : {}) };
        inst(g, t).modifiers.push(m);
        g.ev.push({ type: 'modified', target: t, atk: m.atk, hp: m.hp, label });
      }
      processDeaths(g);
      return;
    }

    case 'swapStats': {
      for (const t of resolveTargets(g, e, ctx)) {
        const cur = stats(g, t);
        const m = { source: ctx.source, label, atk: cur.hp - cur.atk, hp: cur.atk - cur.hp, ...(e.turns ? { turnsLeft: e.turns } : {}) };
        inst(g, t).modifiers.push(m);
        g.ev.push({ type: 'modified', target: t, atk: m.atk, hp: m.hp, label });
      }
      processDeaths(g);
      return;
    }

    case 'drain': {
      // takes fixed ATK / PV from each target (never more than it has) and gives the total to the source
      let gainAtk = 0;
      let gainHp = 0;
      for (const t of resolveTargets(g, e, ctx)) {
        if (t === ctx.source) continue;
        const cur = stats(g, t);
        // fixed amounts, or a share of the target's current stats (`atkPct` / `hpPct`)
        const a = Math.min(cur.atk, (e.atk ?? 0) + roundDamage((cur.atk * (e.atkPct ?? 0)) / 100));
        const h = Math.min(cur.hp, (e.hp ?? 0) + roundDamage((cur.hp * (e.hpPct ?? 0)) / 100));
        inst(g, t).modifiers.push({ source: ctx.source, label, atk: -a, hp: -h });
        g.ev.push({ type: 'modified', target: t, atk: -a, hp: -h, label });
        gainAtk += a;
        gainHp += h;
      }
      if (onBoard(g, ctx.source) && (gainAtk || gainHp)) {
        inst(g, ctx.source).modifiers.push({ source: ctx.source, label, atk: gainAtk, hp: gainHp });
        g.ev.push({ type: 'modified', target: ctx.source, atk: gainAtk, hp: gainHp, label });
      }
      processDeaths(g);
      return;
    }

    case 'damage': {
      for (const t of resolveTargets(g, e, ctx)) {
        // `floor`: this damage never takes the card below that many PV (story 15.7)
        const amount = num(g, e.amount, ctx, t);
        const room = e.floor === undefined || !onBoard(g, t) ? amount : Math.min(amount, stats(g, t).hp - e.floor);
        if (room > 0 || e.floor === undefined) damage(g, t, room, { source: ctx.source, fromAttack: false, sourcePlayer: ctx.player });
        if (e.adjacent) {
          const where = onBoard(g, t);
          if (where) for (const d of [-1, 1]) {
            const n = g.s.players[where.player].characters[where.slot + d];
            if (n) damage(g, n, num(g, e.adjacent, ctx, n), { source: ctx.source, fromAttack: false, sourcePlayer: ctx.player });
          }
        }
      }
      processDeaths(g);
      return;
    }

    case 'damageEnemies': {
      // all enemy characters (and nothing else) take `amount`
      for (const b of characters(g, other(ctx.player))) damage(g, b.iid, num(g, e.amount, ctx, b.iid), { source: ctx.source, fromAttack: false, sourcePlayer: ctx.player });
      processDeaths(g);
      return;
    }

    case 'heal':
      for (const t of resolveTargets(g, e, ctx)) if (stats(g, t).hp >= stats(g, t).maxHp || !poached(g, ctx, t)) heal(g, t, num(g, e.amount, ctx, t));
      processDeaths(g); // healing may hurt (story 15.8)
      return;

    case 'status': {
      // `by`: another card of my table holds them (its `while: "onBoard"`); nothing without it (story 15.12)
      const by = e.by ? board(g).find((b) => b.player === ctx.player && inst(g, b.iid).cardId === e.by)?.iid : ctx.source;
      if (!by) return;
      for (const t of resolveTargets(g, e, ctx)) {
        // a card immune to this harm does not get it (story 15.10)
        if (NEGATIVE.includes(e.status) && e.status !== 'silence' && immuneTo(g, t, e.status)) continue;
        const st: Status = { kind: e.status, source: by, ...(e.amount !== undefined ? { amount: e.amount } : {}), ...(e.turns !== undefined ? { turnsLeft: e.turns } : {}), ...(e.times ? { times: e.times } : {}), ...(e.oneIn ? { oneIn: e.oneIn } : {}), ...(e.attackOnly ? { attackOnly: true as const } : {}), ...(e.while === 'onBoard' ? { bound: true as const } : {}) };
        inst(g, t).statuses.push(st);
        g.ev.push({ type: 'statusApplied', target: t, status: st.kind, ...(e.turns !== undefined ? { turns: e.turns } : {}) });
      }
      return;
    }

    case 'cleanse':
      for (const t of resolveTargets(g, e, ctx)) {
        const i = inst(g, t);
        i.statuses = i.statuses.filter((s) => !NEGATIVE.includes(s.kind));
        i.modifiers = i.modifiers.filter((m) => m.atk >= 0 && m.hp >= 0);
        g.ev.push({ type: 'cleansed', target: t });
      }
      return;

    case 'reset':
      for (const t of resolveTargets(g, e, ctx)) {
        const i = inst(g, t);
        i.statuses = [];
        i.modifiers = [];
        g.ev.push({ type: 'cleansed', target: t });
      }
      processDeaths(g);
      return;

    case 'draw': {
      const who = e.who === 'opponentPile' ? ctx.player : ctx.player;
      const p = g.s.players[who];
      if (e.from === 'graveyard') {
        const limit = Math.min(e.count === undefined ? RULES.MAX_HAND : num(g, e.count, ctx), RULES.MAX_HAND - p.hand.length);
        for (let k = 0; k < limit && p.graveyard.length > 0; k++) {
          const iid = p.graveyard.pop()!;
          p.hand.push(iid);
          g.ev.push({ type: 'cardDrawn', player: who, iid });
        }
        return;
      }
      if (e.who === 'opponentPile' && ownPiles(g.s.mode)) {
        // "deck ADVERSE": draw from the opponent's pile
        const pile = g.s.players[other(ctx.player)].deck;
        const n = e.fill ? Math.max(0, RULES.MAX_HAND - p.hand.length) : e.count === undefined ? 1 : num(g, e.count, ctx);
        for (let k = 0; k < n && pile.length > 0; k++) {
          const iid = pile.shift()!;
          inst(g, iid).owner = ctx.player;
          if (p.hand.length >= RULES.MAX_HAND) p.graveyard.push(iid);
          else p.hand.push(iid);
          g.ev.push({ type: 'cardDrawn', player: ctx.player, iid });
        }
        return;
      }
      // `fill`: draw until the hand is full
      for (let k = 0, n = e.fill ? Math.max(0, RULES.MAX_HAND - p.hand.length) : e.count === undefined ? 1 : num(g, e.count, ctx); k < n; k++) drawAndTell(g, ctx.player, e.overLimit === true);
      return;
    }

    case 'lookAndPick': {
      // from the top of the pile (look N, keep up to `pick`), or any cards of the graveyard (story 11.6, Smith)
      const fromGraveyard = e.from === 'graveyard';
      const p = g.s.players[ctx.player];
      // `who: "opponentPile"`: the next cards of the opponent (story 15.7); `pick: 0` only shows them
      const foePile = !fromGraveyard && e.who === 'opponentPile';
      const options = fromGraveyard ? [...p.graveyard] : pileOf(g.s, foePile ? other(ctx.player) : ctx.player).slice(0, e.look ?? 3);
      const room = fromGraveyard ? RULES.MAX_HAND - p.hand.length : Infinity;
      const count = Math.min(e.pick ?? 1, options.length, room);
      if (count <= 0 && (e.pick !== 0 || !options.length)) return;
      g.s.pending = { kind: 'pick', player: ctx.player, options, count, min: minOf(e, count), source: ctx.source, label, ...(fromGraveyard ? { from: 'graveyard' as const } : foePile ? { from: 'enemyDeck' as const } : {}), ...(e.rest === 'graveyard' ? { rest: 'graveyard' as const } : {}) };
      g.ev.push({ type: 'pickOffered', player: ctx.player, count });
      return;
    }

    case 'returnToHand':
      for (const t of resolveTargets(g, e, ctx)) {
        if (hasStatus(g, t, 'sealed') || (inst(g, t).owner !== ctx.player && immuneTo(g, t, 'bounce'))) continue;
        toHand(g, t);
        // how it can be played again (story 15.7): a share of its cost, a change of its printed stats
        if (e.costPct !== undefined || e.statsPct !== undefined) inst(g, t).replay = { ...(e.costPct !== undefined ? { costPct: e.costPct } : {}), ...(e.statsPct !== undefined ? { statsPct: e.statsPct } : {}) };
      }
      return;

    case 'summonFrom': {
      const me = ctx.player;
      const found = findSummon(g, e, me);
      const from = found ? (onBoard(g, found.iid) ? 'enemyBoard' : g.s.players[0].hand.includes(found.iid) || g.s.players[1].hand.includes(found.iid) ? 'hand' : 'graveyard') : '';
      if (!found || !summon(g, found.iid, me, from)) {
        if (Array.isArray(e.else)) runEffects(g, e.else, ctx);
        return;
      }
      if (e.double) {
        const base = stats(g, found.iid);
        inst(g, found.iid).modifiers.push({ source: ctx.source, label, atk: base.baseAtk, hp: base.baseHp });
      }
      return;
    }

    case 'destroyWhere':
      for (const b of board(g)) if ((e.ids as string[]).includes(cardOf(g, b.iid).id)) destroy(g, b.iid);
      return;

    case 'destroy':
      for (const t of resolveTargets(g, e, ctx)) destroy(g, t);
      return;

    case 'dice': {
      const value = rollD6(g.s);
      ctx.roll = value;
      if (e.keep) inst(g, ctx.source).rolled = value; // read later by `if: { rolled }` (story 15.12)
      g.ev.push({ type: 'diceRolled', player: ctx.player, value, label });
      const branch = (e.branches as { min: number; max: number; effects: Eff[] }[]).find((b) => value >= b.min && value <= b.max);
      if (branch) runEffects(g, branch.effects, ctx);
      return;
    }

    case 'copyStats': {
      if (e.model) {
        // the targets take the stats of another card of the table: the marked one, or a target spec such as "weakest"
        const model = e.model === 'marked' ? ctx.marked : resolveTargets(g, { op: 'copyStats', ...(typeof e.model === 'object' ? e.model : { target: e.model }) }, { ...ctx })[0];
        if (!model || !onBoard(g, model)) return;
        const src = stats(g, model);
        for (const t of resolveTargets(g, e, ctx)) {
          if (t === model) continue;
          const cur = stats(g, t);
          const m = { source: ctx.source, label, atk: e.only === 'hp' ? 0 : src.atk - cur.atk, hp: e.only === 'atk' ? 0 : src.hp - cur.hp };
          inst(g, t).modifiers.push(m);
          g.ev.push({ type: 'modified', target: t, atk: m.atk, hp: m.hp, label });
        }
        processDeaths(g);
        return;
      }
      // default: the targets take the source's stats; `from: "target"`: the source takes the (first) target's stats
      for (const t of resolveTargets(g, e, ctx)) {
        const [model, pupil] = e.from === 'target' ? [t, ctx.source] : [ctx.source, t];
        if (!onBoard(g, pupil) || !onBoard(g, model)) continue;
        const src = stats(g, model);
        const cur = stats(g, pupil);
        const m = { source: ctx.source, label, atk: e.only === 'hp' ? 0 : src.atk - cur.atk, hp: e.only === 'atk' ? 0 : src.hp - cur.hp };
        inst(g, pupil).modifiers.push(m);
        g.ev.push({ type: 'modified', target: pupil, atk: m.atk, hp: m.hp, label });
        if (e.from === 'target') break;
      }
      processDeaths(g);
      return;
    }

    case 'absorb': {
      const pct = (e.pct ?? 50) / 100;
      let gainAtk = 0;
      let gainHp = 0;
      for (const t of resolveTargets(g, e, ctx)) {
        if (t === ctx.source) continue;
        const cur = stats(g, t);
        const a = roundDamage(cur.atk * pct);
        const h = roundDamage(cur.hp * pct);
        inst(g, t).modifiers.push({ source: ctx.source, label, atk: -a, hp: -h });
        g.ev.push({ type: 'modified', target: t, atk: -a, hp: -h, label });
        gainAtk += a;
        gainHp += h;
      }
      inst(g, ctx.source).modifiers.push({ source: ctx.source, label, atk: gainAtk, hp: gainHp });
      g.ev.push({ type: 'modified', target: ctx.source, atk: gainAtk, hp: gainHp, label });
      processDeaths(g);
      return;
    }

    case 'absorbAllyAtk': {
      let gain = 0;
      for (const b of characters(g, ctx.player)) {
        if (b.iid === ctx.source) continue;
        const a = stats(g, b.iid).atk;
        inst(g, b.iid).modifiers.push({ source: ctx.source, label, atk: -a, hp: 0, turnsLeft: e.turns ?? 1 });
        gain += a;
      }
      inst(g, ctx.source).modifiers.push({ source: ctx.source, label, atk: gain, hp: 0, turnsLeft: e.turns ?? 1 });
      g.ev.push({ type: 'modified', target: ctx.source, atk: gain, hp: 0, label });
      return;
    }

    case 'coinBonus': {
      const p = g.s.players[ctx.player];
      const amount = num(g, e.amount, ctx);
      p.coins += amount;
      // `keep`: ordinary coins, only the surplus over the cap is lost at the end of the turn (story 15.7)
      p.bonusCoins += e.keep ? Math.max(0, p.coins - Math.max(coinCap(g, ctx.player), p.coins - amount)) : amount;
      if (amount) g.ev.push({ type: 'coinBonus', player: ctx.player, amount });
      return;
    }

    case 'discardRandom': {
      const foe = other(ctx.player);
      const hand = g.s.players[foe].hand;
      if (hand.length === 0) return;
      const [iid] = hand.splice(randomInt(g.s, hand.length), 1);
      g.s.players[foe].graveyard.push(iid!);
      g.ev.push({ type: 'cardDiscarded', player: foe, iid: iid! });
      return;
    }

    case 'enemiesHitAdjacent': {
      // `who: "all"`: both tables; `filter`: only these cards strike; `side: "right"`: their right neighbour only (story 15.7)
      const hits: [string, string, number, PlayerId][] = [];
      for (const b of characters(g, e.who === 'all' ? undefined : other(ctx.player))) {
        if (!matches(g, ctx.player, ctx.source, b, 'all', e.filter)) continue;
        const slots = g.s.players[b.player].characters;
        for (const d of e.side === 'right' ? [1] : [-1, 1]) {
          const n = slots[b.slot + d];
          if (n) hits.push([b.iid, n, stats(g, b.iid).atk, e.who === 'all' ? b.player : ctx.player]);
        }
      }
      for (const [src, tgt, atk, by] of hits) if (onBoard(g, tgt)) damage(g, tgt, atk, { source: src, fromAttack: false, sourcePlayer: by });
      processDeaths(g);
      return;
    }

    case 'playFree':
      // the next card is free; with `maxCost`, every card of that cost or less is free until the end of this turn
      if (e.maxCost !== undefined) g.s.players[ctx.player].freeUnder = { maxCost: e.maxCost, turn: g.s.players[ctx.player].turnNumber, ...(e.count ? { left: e.count } : {}), ...(e.keepHand ? { keep: e.keepHand } : {}) };
      else g.s.players[ctx.player].freePlay = true;
      return;

    // --- coins and costs (story 15.5)
    case 'cost':
      return; // marker read by the ability rules: the ability costs `coins`

    case 'stealCoins': {
      // takes up to `amount` coins from the opponent now; they can be spent this turn, the surplus over the cap is lost at its end
      const me = g.s.players[ctx.player];
      const foe = g.s.players[other(ctx.player)];
      const amount = Math.min(num(g, e.amount, ctx), foe.coins);
      if (!amount || foe.coinsSafe) return;
      foe.coins -= amount;
      me.coins += amount;
      me.bonusCoins += Math.max(0, me.coins - Math.max(coinCap(g, ctx.player), me.coins - amount));
      g.ev.push({ type: 'coinsLost', player: other(ctx.player), amount, to: ctx.player });
      return;
    }

    case 'setCoins': {
      // `who` ("opponent" by default, or "me") falls to `amount` coins if it has more
      const who = e.who === 'me' ? ctx.player : other(ctx.player);
      const p = g.s.players[who];
      if (p.coins <= e.amount || (p.coinsSafe && who !== ctx.player)) return;
      g.ev.push({ type: 'coinsLost', player: who, amount: p.coins - e.amount });
      p.coins = e.amount;
      p.bonusCoins = Math.min(p.bonusCoins, p.coins);
      return;
    }

    case 'nextIncome': {
      // at the start of the next turn of `who` ("me" by default, or "opponent"): `add` coins for that turn,
      // `max` a ceiling on the stock, `give` coins handed to the other player
      const p = g.s.players[e.who === 'opponent' ? other(ctx.player) : ctx.player];
      if (p.coinsSafe && e.who === 'opponent' && (e.max !== undefined || e.give || e.lose)) return;
      const cur = p.nextIncome ?? {};
      p.nextIncome = {
        add: (cur.add ?? 0) + num(g, e.add, ctx) || undefined,
        max: e.max !== undefined ? Math.min(cur.max ?? Infinity, e.max) : cur.max,
        give: (cur.give ?? 0) + (e.give ?? 0) || undefined,
        lose: (cur.lose ?? 0) + (e.lose ?? 0) || undefined,
      };
      return;
    }

    case 'raiseCap': {
      // the stock cap of `who` ("me", "opponent" or "both") rises by `amount`, for good or for `turns` of their turns
      for (const who of e.who === 'both' ? [ctx.player, other(ctx.player)] : [e.who === 'opponent' ? other(ctx.player) : ctx.player]) {
        const p = g.s.players[who];
        (p.capBonus ??= []).push({ amount: e.amount, ...(e.turns ? { until: p.turnNumber + e.turns - (who === g.s.active ? 1 : 0) } : {}) });
        p.coinCap = coinCap(g, who);
      }
      return;
    }

    case 'costChange': {
      // the cards `who` ("opponent" by default, or "me") plays cost `multiplier` times and/or `add` more,
      // during their next `turns` turns (default 1; for "me" the current turn counts)
      const who = e.who === 'me' ? ctx.player : other(ctx.player);
      const p = g.s.players[who];
      (p.costMods ??= []).push({ multiplier: e.multiplier, add: e.add, until: p.turnNumber + (e.turns ?? 1) - (who === g.s.active ? 1 : 0) });
      return;
    }

    case 'discountNext':
      g.s.players[ctx.player].discountNext = (g.s.players[ctx.player].discountNext ?? 0) + e.amount;
      return;

    case 'duel': {
      const [mine] = resolveTargets(g, { op: 'pick', target: 'chosenAlly' }, ctx, e);
      const [theirs] = resolveTargets(g, { op: 'pick', target: 'chosenEnemy' }, ctx, e);
      if (!mine || !theirs) return;
      const a = stats(g, mine).atk;
      const b = stats(g, theirs).atk;
      if (a < b) destroy(g, mine);
      else if (b < a) destroy(g, theirs);
      return;
    }

    case 'lockDraw': {
      // the opponent draws no card at the start of their next `turns` turns (default 1)
      const foe = g.s.players[other(ctx.player)];
      foe.noDrawUntil = Math.max(foe.noDrawUntil ?? 0, foe.turnNumber) + (e.turns ?? 1);
      return;
    }

    case 'lockTerrain': {
      const foe = g.s.players[other(ctx.player)];
      foe.noTerrainUntil = foe.turnNumber + 1;
      return;
    }

    case 'extraAttack':
      for (const t of resolveTargets(g, e, ctx)) {
        inst(g, t).statuses.push({ kind: 'extraAttack', amount: e.count ?? 1, turnsLeft: e.turns ?? 1, source: ctx.source });
        g.ev.push({ type: 'statusApplied', target: t, status: 'extraAttack', turns: e.turns ?? 1 });
      }
      return;

    // --- hands, piles and graveyards (story 15.2)
    case 'stealFromHand': {
      const foe = other(ctx.player);
      ctx.last = [];
      for (let k = 0; k < (e.count ?? 1); k++) {
        const hand = g.s.players[foe].hand;
        if (hand.length === 0) return;
        // `order: "strongest"`: the one with the most printed ATK (story 15.9)
        const best = [...hand].sort((a, b) => printedAtk(cardOf(g, b)) - printedAtk(cardOf(g, a)))[0]!;
        const iid = e.order === 'strongest' ? best : hand[randomInt(g.s, hand.length)]!;
        ctx.last.push(iid);
        take(g, iid, ctx.player);
      }
      return;
    }

    case 'lookAtHand': {
      // the opponent's hand is shown; up to `pick` cards of it are taken (0 = only look)
      // `show: 1`: one card of it at random (story 15.12)
      const all = [...g.s.players[other(ctx.player)].hand];
      const options = e.show ? shuffleInPlace(g.s, all).slice(0, e.show) : all;
      if (options.length === 0) return;
      const count = Math.min(e.pick ?? 0, options.length);
      g.s.pending = { kind: 'pick', player: ctx.player, options, count, min: minOf(e, count), source: ctx.source, label, from: 'enemyHand' };
      g.ev.push({ type: 'pickOffered', player: ctx.player, count });
      return;
    }

    case 'swapHands': {
      const [a, b] = g.s.players;
      // `keep: "previous"`: the cards just chosen stay where they are (story 15.9)
      const stay = new Set(e.keep === 'previous' ? (ctx.last ?? []) : []);
      const goes = (h: string[]) => h.filter((x) => !stay.has(x));
      const stays = (h: string[]) => h.filter((x) => stay.has(x));
      [a.hand, b.hand] = [[...stays(a.hand), ...goes(b.hand)], [...stays(b.hand), ...goes(a.hand)]];
      for (const p of [0, 1] as PlayerId[]) for (const iid of g.s.players[p].hand) inst(g, iid).owner = p;
      g.ev.push({ type: 'handsSwapped', player: ctx.player });
      return;
    }

    case 'swapDecks': {
      // one shared pile: there is nothing to swap
      if (!ownPiles(g.s.mode)) return;
      const [a, b] = g.s.players;
      [a.deck, b.deck] = [b.deck, a.deck];
      for (const p of [0, 1] as PlayerId[]) for (const iid of g.s.players[p].deck) inst(g, iid).owner = p;
      g.ev.push({ type: 'decksSwapped', player: ctx.player });
      return;
    }

    case 'fetch': {
      // named cards come to my hand from the listed zones, wherever they are
      const zones: string[] = e.zones ?? ['deck', 'graveyard'];
      const foe = other(ctx.player);
      for (const i of Object.values(g.s.instances)) {
        if (!(e.ids as string[]).includes(i.cardId)) continue;
        const z = zoneOf(g, i.iid);
        if (!z || (z.zone === 'hand' && z.player === ctx.player)) continue;
        const mine = z.player === ctx.player;
        const key = z.zone === 'board' ? (mine ? 'board' : 'enemyBoard') : z.zone === 'hand' ? 'enemyHand' : z.zone === 'deck' ? (mine || !ownPiles(g.s.mode) ? 'deck' : 'enemyDeck') : mine ? 'graveyard' : 'enemyGraveyard';
        const any = z.zone === 'graveyard' ? 'anyGraveyard' : z.zone === 'deck' ? 'anyDeck' : z.zone === 'board' ? 'anyBoard' : key;
        if (!zones.includes(key) && !zones.includes(any)) continue;
        if (z.zone === 'board' && z.player === foe && immuneTo(g, i.iid, 'bounce')) continue;
        take(g, i.iid, ctx.player);
      }
      return;
    }

    case 'revive': {
      // cards of the graveyard(s) come back: characters onto my table (`to: "board"`, the default) or any card to my hand
      const toBoard = e.to !== 'hand';
      if (e.home) {
        // "reviennent sur leurs terrains" (story 15.12): each player gets their own back
        for (const p of [ctx.player, other(ctx.player)]) for (const iid of g.s.players[p].graveyard.filter((x) => cardOf(g, x).category === 'character' && cardMatches(cardOf(g, x), e.filter))) if (summon(g, iid, p, 'graveyard')) emit(g, { type: 'revived', iid, by: ctx.source });
        return;
      }
      const pool = reviveOptions(g, e, ctx.player, toBoard);
      const room = toBoard ? g.s.players[ctx.player].characters.filter((x) => x === null).length : RULES.MAX_HAND - g.s.players[ctx.player].hand.length;
      const count = Math.min(e.count ?? 1, pool.length, room);
      if (count <= 0) return;
      if (e.order === 'chosen') {
        g.s.pending = { kind: 'pick', player: ctx.player, options: pool, count, min: minOf(e, count), source: ctx.source, label, from: 'anyGraveyard', ...(toBoard ? { to: 'board' as const } : {}), ...(e.costPct !== undefined ? { costPct: e.costPct } : {}) };
        g.ev.push({ type: 'pickOffered', player: ctx.player, count });
        return;
      }
      const picked: string[] = [];
      const left = [...pool];
      while (picked.length < count && left.length) picked.push(...left.splice(e.order === 'random' ? randomInt(g.s, left.length) : left.length - 1, 1));
      for (const iid of picked) {
        if (toBoard) {
          if (summon(g, iid, ctx.player, 'graveyard') && !poached(g, ctx, iid)) emit(g, { type: 'revived', iid, by: ctx.source });
        } else take(g, iid, ctx.player);
      }
      return;
    }

    case 'giveTop': {
      const foe = other(ctx.player);
      for (let k = 0; k < (e.count ?? 1); k++) {
        const iid = pileOf(g.s, ctx.player)[0];
        if (!iid) return;
        take(g, iid, foe, ctx.player);
      }
      return;
    }

    case 'playTop': {
      // the top card of my pile (or its first character) enters play for free; with no room it goes to my hand
      const pile = pileOf(g.s, ctx.player);
      const iid = e.character ? pile.find((x) => cardOf(g, x).category === 'character') : pile[0];
      if (!iid) return;
      detach(g, iid);
      resetInstance(g, iid);
      const terrainLocked = cardOf(g, iid).category === 'terrain' && g.s.players[ctx.player].noTerrainUntil >= g.s.players[ctx.player].turnNumber;
      if (terrainLocked || !enterPlay(g, ctx.player, iid, undefined, 0)) {
        g.s.players[ctx.player].hand.push(iid);
        inst(g, iid).owner = ctx.player;
        g.ev.push({ type: 'cardDrawn', player: ctx.player, iid });
      }
      return;
    }

    // --- story 15.9: control, borrowed abilities, the opponent's choices
    case 'control':
      // the target characters come to my side, for good or for `turns` of my turns, as long as there is room
      for (const t of resolveTargets(g, e, ctx)) if (onBoard(g, t) && stats(g, t).hp > 0) changeSide(g, t, ctx.player, { ...(e.turns ? { turns: e.turns } : {}) });
      return;

    case 'sendOver':
      // the source goes and stands on the opponent's side; `goHome` brings it back
      changeSide(g, ctx.source, other(inst(g, ctx.source).owner), { lent: true });
      return;

    case 'goHome':
      if (inst(g, ctx.source).control) changeSide(g, ctx.source, inst(g, ctx.source).control!.home);
      return;

    case 'swapSides': {
      // up to `count` of my characters trade places with as many of the opponent's
      const mine = resolveTargets(g, { op: 'pick', target: 'chosenAlly', count: e.count }, ctx, e);
      const theirs = resolveTargets(g, { op: 'pick', target: 'chosenEnemy', count: e.count }, ctx, e);
      for (let k = 0; k < Math.min(mine.length, theirs.length); k++) {
        const [a, b] = [onBoard(g, mine[k]!), onBoard(g, theirs[k]!)];
        if (!a || !b) continue;
        for (const [who, to] of [[a, b], [b, a]] as const) {
          g.s.players[to.player].characters[to.slot] = who.iid;
          const i = inst(g, who.iid);
          Object.assign(i, { owner: to.player, attacksUsed: 0, playedOnTurn: g.s.players[to.player].turnNumber });
          delete i.control;
          g.ev.push({ type: 'summoned', iid: who.iid, player: to.player, from: 'enemyBoard' });
        }
      }
      return;
    }

    case 'loseEffects':
      // each target loses all its abilities, `count` of them drawn at random, or the one I chose (`choose`)
      for (const t of resolveTargets(g, e, ctx)) {
        const left = activeAbilities(g, t);
        const gone = e.choose ? left.slice(ctx.option ?? 0, (ctx.option ?? 0) + 1) : e.count === undefined ? left : Array.from({ length: Math.min(e.count, left.length) }, () => left.splice(randomInt(g.s, left.length), 1)[0]!);
        if (!gone.length) continue;
        g.ev.push({ type: 'abilitiesLost', target: t, names: gone.map((k) => cardOf(g, t).abilities[k]!.name) });
        inst(g, t).lost = [...(inst(g, t).lost ?? []), ...gone];
      }
      return;

    case 'copyEffects': {
      // the source gets the abilities of the target cards; their arrival effects resolve now unless `arrive: false`.
      // `replace`: what it had copied before is dropped first
      const me = inst(g, ctx.source);
      const targets = resolveTargets(g, e, ctx).filter((t) => t !== ctx.source);
      if (!targets.length || !onBoard(g, ctx.source)) return;
      if (e.replace) delete me.gained;
      const got = targets.flatMap((t) => originOf(g, t));
      giveAbilities(g, ctx.source, got, t0(targets), ctx.player, e.arrive !== false);
      return;
    }

    case 'giveEffect':
      // each target gets the source's ability number `ability`
      for (const t of resolveTargets(g, e, ctx)) giveAbilities(g, t, originOf(g, ctx.source).filter((x) => x.cardId === inst(g, ctx.source).cardId && x.ability === e.ability), ctx.source, onBoard(g, t)?.player ?? ctx.player, false);
      return;

    case 'pickCards': {
      // `who` ("me" by default, or "opponent") chooses `count` cards of a hand; `effects`, then the rest of the list, see them
      // as `previous`. `from: "enemyHand"` is the other player's hand, shown to the one who chooses
      const who = e.who === 'opponent' ? other(ctx.player) : ctx.player;
      const last = ctx.last ?? [];
      // `from: "graveyard"` (mine) or `"enemy"` (the other player's hand and table): story 15.12
      const foe = g.s.players[other(who)];
      const pool = e.from === 'graveyard' ? g.s.players[who].graveyard.filter((x) => x !== ctx.source) : e.from === 'enemy' ? [...foe.characters, ...foe.terrains, ...foe.spells, ...foe.hand].filter((x): x is string => !!x) : g.s.players[e.from === 'enemyHand' ? other(who) : who].hand;
      const options = pool.filter((iid) => !(e.except === 'previous' && last.includes(iid)) && cardMatches(cardOf(g, iid), e.filter));
      const count = Math.min(e.count === 'previous' ? last.length : (e.count ?? 1), options.length);
      if (count <= 0) {
        ctx.last = [];
        return;
      }
      g.s.pending = {
        kind: 'pick', player: who, options, count, min: minOf(e, count), source: ctx.source, label, from: e.from === 'graveyard' ? 'graveyard' : e.from === 'enemyHand' || e.from === 'enemy' ? 'enemyHand' : 'hand',
        then: { source: ctx.source, ability: Math.max(0, cardOf(g, ctx.source).abilities.findIndex((a) => a.name === label)), player: ctx.player, trigger: 'choice', detached: true, effects: e.effects ?? [], ...(ctx.fromSpell ? { fromSpell: true } : {}) },
      };
      g.ev.push({ type: 'pickOffered', player: who, count });
      return;
    }

    case 'give':
      // the target cards go to the opponent's hand
      for (const t of resolveTargets(g, e, ctx)) take(g, t, other(ctx.player));
      return;

    case 'discardCards':
      for (const t of resolveTargets(g, e, ctx)) {
        if (e.board && onBoard(g, t)) destroy(g, t);
        const was = onBoard(g, t) || e.board && zoneOf(g, t)?.zone === 'graveyard' ? null : detach(g, t);
        if (!was) continue;
        g.s.players[was.player].graveyard.push(t);
        g.ev.push({ type: 'cardDiscarded', player: was.player, iid: t });
      }
      return;

    case 'handToBoard': {
      // a random character of the hand of `who` ("opponent" by default) enters play on its table for free
      const who = e.who === 'me' ? ctx.player : other(ctx.player);
      const p = g.s.players[who];
      const pool = p.hand.filter((iid) => cardOf(g, iid).category === 'character' && cardMatches(cardOf(g, iid), e.filter));
      if (!pool.length || !p.characters.includes(null)) return;
      const iid = pool[randomInt(g.s, pool.length)]!;
      p.hand = p.hand.filter((x) => x !== iid);
      enterPlay(g, who, iid, undefined, 0);
      return;
    }

    case 'returnToDeck':
      // the target goes back somewhere in its player's pile
      for (const t of resolveTargets(g, e, ctx)) {
        const home = homeOf(g, t);
        if (!detach(g, t)) continue;
        resetInstance(g, t);
        inst(g, t).owner = home;
        const pile = pileOf(g.s, home);
        pile.splice(randomInt(g.s, pile.length + 1), 0, t);
        g.ev.push({ type: 'returnedToDeck', iid: t, owner: home });
      }
      return;

    // --- story 15.10: transformations, fusion, worn equipment
    case 'transform':
      // each target becomes the card `into`, wherever that card is (made for the occasion if it is nowhere)
      for (const t of resolveTargets(g, e, ctx)) {
        const where = onBoard(g, t);
        if (!where || where.kind !== 'characters') continue;
        const form = Object.values(g.s.instances).find((i) => i.cardId === e.into && !onBoard(g, i.iid) && zoneOf(g, i.iid)) ?? newInstance(g.s, e.into, where.player, g.catalog.get(e.into)!);
        toGraveyard(g, t);
        detach(g, form.iid);
        resetInstance(g, form.iid);
        enterPlay(g, where.player, form.iid, where.slot, 0);
      }
      return;

    case 'token':
      // cards that no pile holds enter play on my table, one of each id, `count` times, while there is room
      for (let k = 0; k < (e.count ?? 1); k++) for (const id of e.ids as string[]) if (g.s.players[ctx.player].characters.includes(null)) enterPlay(g, ctx.player, newInstance(g.s, id, ctx.player, g.catalog.get(id)!).iid, undefined, 0);
      return;

    case 'equip': {
      // the target wears the source: `atk` / `hp`, and the source's abilities number `abilities`, until one of them leaves
      const [t] = resolveTargets(g, e, ctx);
      const me = onBoard(g, ctx.source);
      if (!me) return;
      if (!t) {
        toGraveyard(g, ctx.source);
        return;
      }
      inst(g, ctx.source).wornBy = t;
      if (e.atk || e.hp) {
        inst(g, t).modifiers.push({ source: ctx.source, label, atk: e.atk ?? 0, hp: e.hp ?? 0 });
        g.ev.push({ type: 'modified', target: t, atk: e.atk ?? 0, hp: e.hp ?? 0, label });
      }
      giveAbilities(g, t, ((e.abilities ?? []) as number[]).map((ability) => ({ cardId: inst(g, ctx.source).cardId, ability })), ctx.source, me.player, false, true);
      return;
    }

    case 'link':
      // the targets die with the source; `reverse`: the source dies with them
      if (e.reverse) {
        for (const t of resolveTargets(g, e, ctx)) inst(g, t).linked = [...(inst(g, t).linked ?? []), ctx.source];
        return;
      }
      inst(g, ctx.source).linked = [...(inst(g, ctx.source).linked ?? []), ...resolveTargets(g, e, ctx)];
      return;

    case 'fuse': {
      // the first target takes the stats and the abilities of the second, which goes to the graveyard without dying
      const [a, b] = resolveTargets(g, e, ctx);
      if (!a || !b) return;
      const add = stats(g, b);
      const got = originOf(g, b);
      inst(g, a).modifiers.push({ source: ctx.source, label, atk: add.atk, hp: add.hp });
      g.ev.push({ type: 'modified', target: a, atk: add.atk, hp: add.hp, label });
      toGraveyard(g, b);
      giveAbilities(g, a, got, b, ctx.player, false);
      return;
    }

    case 'release': {
      // one card at random is freed from what the source holds it with
      const held = characters(g).filter((b) => inst(g, b.iid).statuses.some((x) => x.bound && x.source === ctx.source));
      if (!held.length) return;
      const i = inst(g, held[randomInt(g.s, held.length)]!.iid);
      i.statuses = i.statuses.filter((x) => !(x.bound && x.source === ctx.source));
      g.ev.push({ type: 'cleansed', target: i.iid });
      return;
    }

    case 'freeForm':
      g.s.players[ctx.player].freeForm = true;
      return;

    // --- story 15.11: face-down cards and traps
    case 'counterPlay': {
      // the card just played does nothing and goes to its player's graveyard or hand, or to my graveyard (`enemyGraveyard`: seen from its player)
      const iid = ctx.event;
      if (!iid || !g.s.instances[iid]) return;
      const player = inst(g, iid).owner;
      g.s.queue = queueOf(g).filter((x) => x.source !== iid);
      const to = e.to ?? 'graveyard';
      if (!detach(g, iid)) return;
      if (to === 'hand') toHand(g, iid, player);
      else {
        resetInstance(g, iid);
        inst(g, iid).owner = to === 'enemyGraveyard' ? ctx.player : player;
        g.s.players[inst(g, iid).owner].graveyard.push(iid);
      }
      g.ev.push({ type: 'cardCountered', player, iid, to });
      return;
    }

    case 'hijack':
      // the spell just played works for me: I choose, "my" cards are mine
      for (const x of queueOf(g)) {
        if (x.source !== ctx.event) continue;
        x.player = ctx.player;
        delete x.targets;
      }
      return;

    case 'putPlay':
      // the target cards of a hand enter play on my table for free
      for (const t of resolveTargets(g, e, ctx)) {
        if (!g.s.players[ctx.player].hand.includes(t) || playBlocked(g, ctx.player, t)) continue;
        g.s.players[ctx.player].hand = g.s.players[ctx.player].hand.filter((x) => x !== t);
        if (!enterPlay(g, ctx.player, t, undefined, 0)) g.s.players[ctx.player].hand.push(t);
      }
      return;

    case 'nextFaceDown':
      g.s.players[ctx.player].nextFaceDown = true;
      return;

    case 'invertDamage':
      g.s.invertDamage = { side: other(ctx.player), turn: turnKey(g) };
      return;

    // --- story 15.12
    case 'showCards': {
      // the opponent's hand, the next `look` cards of their pile and of mine, side by side: nothing is taken
      const n = e.look ?? 5;
      const options = [...new Set([...g.s.players[other(ctx.player)].hand, ...pileOf(g.s, other(ctx.player)).slice(0, n), ...pileOf(g.s, ctx.player).slice(0, n)])];
      if (!options.length) return;
      g.s.pending = { kind: 'pick', player: ctx.player, options, count: 0, min: 0, source: ctx.source, label, from: 'enemyHand' };
      g.ev.push({ type: 'pickOffered', player: ctx.player, count: 0 });
      return;
    }

    case 'copyPrinted': {
      // the source takes the printed stats of the card just chosen, wherever that one is
      const model = (ctx.previousList ?? [])[0];
      if (!model || !onBoard(g, ctx.source)) return;
      const [to, cur] = [stats(g, model), stats(g, ctx.source)];
      const m = { source: ctx.source, label, atk: to.atk - cur.atk, hp: to.hp - cur.hp };
      inst(g, ctx.source).modifiers.push(m);
      g.ev.push({ type: 'modified', target: ctx.source, atk: m.atk, hp: m.hp, label });
      return;
    }

    case 'protectCoins':
      g.s.players[ctx.player].coinsSafe = true;
      return;

    case 'balance':
      // enemy characters leave at random until there are as many as mine
      for (let n = characters(g, other(ctx.player)).length - characters(g, ctx.player).length; n > 0; n--) {
        const pool = characters(g, other(ctx.player));
        if (pool.length) destroy(g, pool[randomInt(g.s, pool.length)]!.iid);
      }
      return;

    case 'fillBoard': {
      // characters of my pile and of the opponent's, in turn, until my table is full
      for (let k = 0; g.s.players[ctx.player].characters.includes(null); k++) {
        const piles = [pileOf(g.s, ctx.player), pileOf(g.s, other(ctx.player))];
        const next = [piles[k % 2]!, piles[(k + 1) % 2]!].map((p) => p.find((x) => cardOf(g, x).category === 'character')).find((x) => x);
        if (!next || !summon(g, next, ctx.player, 'deck')) return;
      }
      return;
    }

    case 'fillHand': {
      // cards of my pile and of the opponent's, in turn, until I hold `max` of them
      const { hand } = g.s.players[ctx.player];
      for (let k = 0; hand.length < (e.max ?? RULES.MAX_HAND); k++) {
        const iid = pileOf(g.s, k % 2 ? other(ctx.player) : ctx.player)[0] ?? pileOf(g.s, k % 2 ? ctx.player : other(ctx.player))[0];
        if (!iid) return;
        detach(g, iid);
        inst(g, iid).owner = ctx.player;
        hand.push(iid);
        g.ev.push({ type: 'cardDrawn', player: ctx.player, iid });
      }
      return;
    }

    case 'reshuffleTable': {
      // both hands and all the characters are mixed and dealt again; each player keeps as many of each
      const size = g.s.players.map((p, k) => ({ board: characters(g, k as PlayerId).length, hand: p.hand.length }));
      const pool = [...characters(g).map((b) => b.iid), ...g.s.players.flatMap((p) => p.hand)];
      for (const iid of pool) {
        detach(g, iid);
        resetInstance(g, iid);
      }
      shuffleInPlace(g.s, pool);
      for (const p of [0, 1] as PlayerId[])
        for (let k = 0; k < size[p]!.board; k++) {
          const at = pool.findIndex((x) => cardOf(g, x).category === 'character');
          if (at >= 0) summon(g, pool.splice(at, 1)[0]!, p, 'hand');
        }
      for (const p of [0, 1] as PlayerId[])
        for (const iid of pool.splice(0, size[p]!.hand)) {
          inst(g, iid).owner = p;
          g.s.players[p].hand.push(iid);
        }
      return;
    }

    case 'tribute': {
      // the target cards are given up for one of my pile: `recipes` = [rarity, how many, rarity or tag received]
      const given = resolveTargets(g, e, ctx);
      const recipe = (e.recipes as [string, number, string][]).find(([r, n]) => given.length === n && given.every((t) => cardOf(g, t).rarity === r));
      if (!recipe) return;
      const next = [...pileOf(g.s, ctx.player), ...g.s.players[ctx.player].graveyard].find((x) => cardOf(g, x).category === 'character' && (cardOf(g, x).rarity === recipe[2] || cardOf(g, x).tags?.includes(recipe[2])));
      if (!next) return;
      for (const t of given) destroy(g, t);
      detach(g, next);
      resetInstance(g, next);
      if (!enterPlay(g, ctx.player, next, undefined, 0)) g.s.players[ctx.player].graveyard.push(next);
      return;
    }

    case 'gather':
      // the matching characters of both hands and both graveyards come to my table, while there is room
      for (const iid of g.s.players.flatMap((p) => [...p.hand, ...p.graveyard]).filter((x) => cardOf(g, x).category === 'character' && cardMatches(cardOf(g, x), e.filter))) summon(g, iid, ctx.player, zoneOf(g, iid)?.zone ?? 'graveyard');
      return;

    case 'replayRandom': {
      // random cards of my graveyard come back: a character on my table, anything else is played again for free
      const pool = shuffleInPlace(g.s, g.s.players[ctx.player].graveyard.filter((x) => x !== ctx.source));
      for (const iid of pool.slice(0, e.count ?? 1)) {
        if (cardOf(g, iid).category === 'character') {
          summon(g, iid, ctx.player, 'graveyard');
          continue;
        }
        detach(g, iid);
        resetInstance(g, iid);
        if (!enterPlay(g, ctx.player, iid, undefined, 0)) g.s.players[ctx.player].graveyard.push(iid);
      }
      return;
    }

    case 'explode':
      // the targets are destroyed with every character of their side
      for (const t of resolveTargets(g, e, ctx)) {
        const side = onBoard(g, t)?.player;
        if (side !== undefined) for (const b of characters(g, side)) destroy(g, b.iid);
      }
      return;

    case 'pot':
      // `open`: from now on, the coins spent on cards go into the pot; else it closes
      if (e.open) g.s.pot ??= 0;
      else delete g.s.pot;
      return;

    // attack-time ops used inside onAttacked / onAttack passives
    case 'cancelAttack':
      ctx.cancelAttack = true;
      if (ctx.attacker) g.ev.push({ type: 'attackCancelled', attacker: ctx.attacker, label });
      return;
    case 'returnSelf':
      toHand(g, ctx.source);
      return;
    case 'destroyAttacker':
      if (ctx.attacker) destroy(g, ctx.attacker);
      return;

    default:
      throw new Error(`unknown effect op "${e.op}"`);
  }
}

export const capOf = coinCap;

/** "Vous l'en empêchez et prenez le contrôle de celle-ci" (`stealBoost`, story 15.12): a player helps their card, a thief on the other side takes it. */
function poached(g: G, ctx: EffectCtx, t: string): boolean {
  const where = onBoard(g, t);
  if (!where || where.kind !== 'characters' || where.player !== ctx.player) return false;
  for (const b of characters(g, other(ctx.player))) {
    const i = inst(g, b.iid);
    const e = passives(g, b.iid, 'stealBoost').find((x) => !i.fired?.[x._index]);
    if (!e || !changeSide(g, t, b.player)) continue;
    (i.fired ??= {})[e._index] = { n: 1, turn: turnKey(g) };
    g.ev.push({ type: 'abilityUsed', iid: b.iid, ability: e._index, name: e._ability.name, player: b.player });
    return true;
  }
  return false;
}

const t0 = (list: string[]): string => list[0]!;
type Origin = { cardId: string; ability: number };
/** Positions of the abilities a card still has (movie lines aside). */
export const activeAbilities = (g: G, iid: string): number[] => cardOf(g, iid).abilities.flatMap((ab, k) => (ab.kind === 'flavor' ? [] : [k]));
/** Where each ability of a card was printed: on it, or on the card it got it from. Copies of a copy ability are left out. */
function originOf(g: G, iid: string): Origin[] {
  const i = inst(g, iid);
  const own = g.catalog.get(i.cardId)!.abilities.length;
  return activeAbilities(g, iid)
    .filter((k) => !JSON.stringify(cardOf(g, iid).abilities[k]!).includes('"copyEffects"'))
    .map((k) => (k < own ? { cardId: i.cardId, ability: k } : { cardId: i.gained![k - own]!.cardId, ability: i.gained![k - own]!.ability }));
}
function giveAbilities(g: G, to: string, list: Origin[], source: string, player: PlayerId, arrive: boolean, bound = false): void {
  if (!list.length) return;
  const i = inst(g, to);
  const first = g.catalog.get(i.cardId)!.abilities.length + (i.gained?.length ?? 0);
  i.gained = [...(i.gained ?? []), ...list.map((x) => ({ ...x, source, ...(bound ? { bound: true as const } : {}) }))];
  const card = cardOf(g, to);
  g.ev.push({ type: 'abilitiesGained', target: to, names: list.map((_, k) => card.abilities[first + k]!.name) });
  if (arrive) list.forEach((_, k) => rulesOf(card.abilities[first + k]!).forEach((r) => r.kind === 'onPlay' && queueOf(g).push({ source: to, ability: first + k, player, trigger: 'onPlay', ...(r.extra ? { effects: r.effects } : {}) })));
}

/** Where a card is right now, without moving it. */
function zoneOf(g: G, iid: string): { zone: 'board' | 'hand' | 'graveyard' | 'deck'; player: PlayerId } | null {
  const where = onBoard(g, iid);
  if (where) return { zone: 'board', player: where.player };
  for (const player of [0, 1] as PlayerId[]) {
    for (const zone of ['hand', 'graveyard', 'deck'] as const) if (g.s.players[player][zone].includes(iid)) return { zone, player };
  }
  return g.s.sharedDeck.includes(iid) ? { zone: 'deck', player: inst(g, iid).owner } : null;
}

/** Moves a card from wherever it is to `to`'s hand (their graveyard when the hand is full) and says so. */
function take(g: G, iid: string, to: PlayerId, giver?: PlayerId): void {
  const was = detach(g, iid);
  if (!was) return;
  resetInstance(g, iid);
  inst(g, iid).owner = to;
  const p = g.s.players[to];
  if (p.hand.length >= RULES.MAX_HAND) p.graveyard.push(iid);
  else p.hand.push(iid);
  g.ev.push({ type: 'cardTaken', player: to, from: giver ?? was.player, iid, zone: was.zone });
}

/** Graveyard cards a `revive` may bring back, oldest first (my graveyard, then the opponent's with `from: "anyGraveyard"`). */
function reviveOptions(g: G, e: Eff, me: PlayerId, toBoard: boolean): string[] {
  const players: PlayerId[] = e.from === 'anyGraveyard' ? [other(me), me] : e.from === 'enemyGraveyard' ? [other(me)] : [me];
  return players
    .flatMap((p) => g.s.players[p].graveyard)
    .filter((iid) => cardMatches(cardOf(g, iid), e.filter) && (e.filter?.maxHp === undefined || printedHp(cardOf(g, iid)) <= e.filter.maxHp) && (!toBoard || cardOf(g, iid).category === 'character'));
}


const printedAtk = (card: { atk?: unknown }): number => (Array.isArray(card.atk) ? Math.max(...(card.atk as number[])) : typeof card.atk === 'number' ? card.atk : -1);
const printedHp = (card: { hp?: unknown }): number => (Array.isArray(card.hp) ? (card.hp as number[]).reduce((a, b) => a + b, 0) : typeof card.hp === 'number' ? card.hp : 0);

/**
 * A number written on a card, or computed when the effect resolves (story 15.3):
 * `{ n, per: { who, filter } }` n for each matching character on the table (`who`: allies, otherAllies, enemies, all);
 * `{ n, per: { zone } }` n for each card of a zone (hand, enemyHand, graveyard, enemyGraveyard, anyGraveyard);
 * `{ roll: n }` n times the die rolled earlier in the ability;
 * `{ eventPct }` a percentage of the damage that woke the ability; `{ previous: n }` n for each card of the previous effect;
 * `{ double: { card, first, turns } }` first, doubled each turn since the equipment `card` was put on, for `turns` turns (15.10);
 * `{ eventCost: n }` n times the printed cost of the card of the event (story 15.7); `{ coins: n }` n times my coins (15.8);
 * `{ pct, stat, of }` a percentage of the current `atk` or `hp` of `self` or of the `target` being affected.
 */
export function num(g: G, v: unknown, ctx: EffectCtx, target?: string): number {
  if (typeof v === 'number') return v;
  if (!v || typeof v !== 'object') return 0;
  const x = v as { n?: number; per?: { who?: string; filter?: Eff['filter']; zone?: string }; roll?: number; eventPct?: number; previous?: number; pct?: number; stat?: 'atk' | 'hp'; of?: 'self' | 'target' | 'event' | 'marked' | 'previous'; eventCost?: number; sumAtk?: string; pot?: number; coins?: number; double?: { card: string; first: number; turns: number } };
  if (x.double) {
    const worn = Object.values(g.s.instances).find((i) => i.cardId === x.double!.card && i.wornBy === ctx.source);
    const n = worn ? g.s.players[worn.owner].turnNumber - worn.playedOnTurn : Infinity;
    return n < x.double.turns ? x.double.first * 2 ** n : 0;
  }
  // the ATK of every character of a side added up (`all`, `allies`, `enemies`), story 15.12
  if (x.sumAtk !== undefined) return characters(g).filter((b) => matches(g, ctx.player, ctx.source, b, x.sumAtk!)).reduce((n, b) => n + stats(g, b.iid).atk, 0);
  if (x.pot !== undefined) return x.pot * (g.s.pot ?? 0);
  if (x.coins !== undefined) return x.coins * g.s.players[ctx.player].coins;
  if (x.roll !== undefined) return x.roll * (ctx.roll ?? 0);
  if (x.eventPct !== undefined) return roundDamage(((ctx.amount ?? 0) * x.eventPct) / 100);
  if (x.eventCost !== undefined) return ctx.event && g.s.instances[ctx.event] ? x.eventCost * (cardOf(g, ctx.event).cost ?? 0) : 0;
  if (x.previous !== undefined) return x.previous * (ctx.previousCount ?? 0);
  if (x.pct !== undefined) {
    // the sum over the cards of the previous effect, on the table or not (story 15.12)
    if (x.of === 'previous') return roundDamage(((ctx.previousList ?? []).filter((t) => g.s.instances[t]).reduce((n, t) => n + stats(g, t)[x.stat ?? 'atk'], 0) * x.pct) / 100);
    const iid = x.of === 'target' ? target : x.of === 'event' ? ctx.event : x.of === 'marked' ? ctx.marked : ctx.source;
    // a source that has just died still counts, with its printed stats ("à sa mort, inflige le double de son ATQ")
    if (!iid || !g.s.instances[iid] || (x.of === 'target' && !onBoard(g, iid))) return 0;
    return roundDamage((stats(g, iid)[x.stat ?? 'atk'] * x.pct) / 100);
  }
  if (x.per) {
    const me = g.s.players[ctx.player];
    const foe = g.s.players[other(ctx.player)];
    const zones: Record<string, number> = { hand: me.hand.length, enemyHand: foe.hand.length, graveyard: me.graveyard.length, enemyGraveyard: foe.graveyard.length, anyGraveyard: me.graveyard.length + foe.graveyard.length };
    const count = x.per.zone ? (zones[x.per.zone] ?? 0) : characters(g).filter((b) => matches(g, ctx.player, ctx.source, b, x.per!.who ?? 'all', x.per!.filter)).length;
    return (x.n ?? 1) * count;
  }
  return x.n ?? 0;
}
