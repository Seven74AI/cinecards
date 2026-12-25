import { RULES } from '../rules.ts';
import { roundDamage } from '../state/compute-stats.ts';
import type { PlayerId } from '../types.ts';
import { board, isToken, turnKey, cardMatches, cardOf, characters, cycleActive, hasStatus, inst, isLive, onBoard, passives, rulesOf, stats, type G } from '../ctx.ts';
import { emit, reveal } from './triggers.ts';

/** Clears a card's in-play state when it leaves the table. */
export function resetInstance(g: G, iid: string): void {
  const i = inst(g, iid);
  Object.assign(i, { damage: 0, modifiers: [], statuses: [], usedAbilities: [], playedOnTurn: 0, attacksUsed: 0, attackCount: 0, survivals: 0, abilityTurns: {}, fired: {} });
  delete i.reactedOn;
  delete i.deadBodies;
  delete i.attackedCount;
  delete i.lastTarget;
  delete i.replay;
  delete i.guardedOn;
  delete i.lost;
  delete i.gained;
  delete i.control;
  delete i.lastHitBy;
  delete i.wornBy;
  delete i.faceDown;
  delete i.lastAttackTurn;
  delete i.rolled;
  delete i.linked;
  if (i.bodyDamage) i.bodyDamage = i.bodyDamage.map(() => 0);
}

export function removeFromBoard(g: G, iid: string): PlayerId | null {
  const where = onBoard(g, iid);
  if (!where) return null;
  g.s.players[where.player][where.kind][where.slot] = null;
  // what it gave "tant qu'il reste sur le terrain" ends with it (story 15.7)
  for (const i of Object.values(g.s.instances)) {
    if (i.statuses.some((s) => s.bound && s.source === iid)) i.statuses = i.statuses.filter((s) => !s.bound || s.source !== iid);
    if (i.gained?.some((x) => x.bound && x.source === iid)) i.gained = i.gained.filter((x) => !x.bound || x.source !== iid);
  }
  // an equipment takes its bonuses with it, and leaves with the card that wears it (story 15.10)
  const bearer = inst(g, iid).wornBy;
  if (bearer && g.s.instances[bearer]) inst(g, bearer).modifiers = inst(g, bearer).modifiers.filter((m) => m.source !== iid);
  for (const b of board(g)) {
    if (inst(g, b.iid).wornBy !== iid) continue;
    toGraveyard(g, b.iid);
    g.ev.push({ type: 'cardDestroyed', iid: b.iid, owner: inst(g, b.iid).owner });
  }
  return where.player;
}

/** The player a card goes back to when it leaves the table: a borrowed card returns to the one it was taken from (story 15.9). */
export const homeOf = (g: G, iid: string): PlayerId => inst(g, iid).control?.home ?? inst(g, iid).owner;

/**
 * A character changes sides and keeps its wounds, bonuses and statuses (story 15.9). `turns`: it goes back at the end of
 * that many turns of `player`, and may attack at once, since it was already on the table. False when there is no room.
 */
export function changeSide(g: G, iid: string, player: PlayerId, opts: { turns?: number; lent?: boolean } = {}): boolean {
  const where = onBoard(g, iid);
  if (!where || where.kind !== 'characters' || where.player === player) return false;
  const p = g.s.players[player];
  const slot = p.characters.indexOf(null);
  if (slot < 0) return false;
  const i = inst(g, iid);
  const home = homeOf(g, iid);
  g.s.players[where.player].characters[where.slot] = null;
  p.characters[slot] = iid;
  i.owner = player;
  i.attacksUsed = 0;
  const back = home === player;
  if (!back && (opts.turns || opts.lent)) i.control = { home, ...(opts.turns ? { until: p.turnNumber + opts.turns - (player === g.s.active ? 1 : 0) } : {}) };
  else delete i.control;
  i.playedOnTurn = Math.max(1, p.turnNumber - (opts.turns || back ? 1 : 0));
  g.ev.push({ type: 'summoned', iid, player, from: 'enemyBoard' });
  return true;
}

export function toGraveyard(g: G, iid: string): void {
  removeFromBoard(g, iid);
  const owner = homeOf(g, iid);
  resetInstance(g, iid);
  inst(g, iid).owner = owner;
  if (!isToken(cardOf(g, iid))) g.s.players[owner].graveyard.push(iid);
}

/** Takes a card out of wherever it is (table, hands, graveyards, piles) and says where it was. */
export function detach(g: G, iid: string): { zone: 'board' | 'hand' | 'graveyard' | 'deck'; player: PlayerId } | null {
  const where = onBoard(g, iid);
  if (where) {
    removeFromBoard(g, iid);
    return { zone: 'board', player: where.player };
  }
  for (const player of [0, 1] as PlayerId[]) {
    const p = g.s.players[player];
    for (const zone of ['hand', 'graveyard', 'deck'] as const) {
      const at = p[zone].indexOf(iid);
      if (at >= 0) {
        p[zone].splice(at, 1);
        return { zone, player };
      }
    }
  }
  const at = g.s.sharedDeck.indexOf(iid);
  if (at >= 0) {
    g.s.sharedDeck.splice(at, 1);
    return { zone: 'deck', player: inst(g, iid).owner };
  }
  return null;
}

/** Puts a character on `player`'s table without playing it (no cost, no arrival effects). False when no slot is free. */
export function summon(g: G, iid: string, player: PlayerId, from: string): boolean {
  const slot = g.s.players[player].characters.indexOf(null);
  if (slot < 0) return false;
  detach(g, iid);
  resetInstance(g, iid);
  const i = inst(g, iid);
  i.owner = player;
  i.playedOnTurn = g.s.players[player].turnNumber;
  g.s.players[player].characters[slot] = iid;
  g.ev.push({ type: 'summoned', iid, player, from });
  return true;
}

export function toHand(g: G, iid: string, player = homeOf(g, iid)): void {
  detach(g, iid);
  resetInstance(g, iid);
  const i = inst(g, iid);
  i.owner = player;
  const hand = g.s.players[player].hand;
  if (hand.length >= RULES.MAX_HAND) g.s.players[player].graveyard.push(iid);
  else hand.push(iid);
  g.ev.push({ type: 'returnedToHand', iid, owner: player });
}

export interface DamageOpts {
  source: string | null;
  fromAttack: boolean;
  sourcePlayer: PlayerId;
  /** Story 15.7: dealt back to an attacker; the target's own effects are ignored; shields and reductions too. */
  retaliation?: boolean;
  ignoreEffects?: boolean;
  pierce?: boolean;
  /** Story 15.8: does not wake a sleeping card (poison). */
  quiet?: boolean;
}

/** Full damage pipeline (GDD order): insensible → lethal → reductions → rounding → shield → hp. */
export function damage(g: G, target: string, raw: number, opts: DamageOpts): number {
  if (!onBoard(g, target)) return 0; // the played or attacking card of an event may have left meanwhile
  reveal(g, target);
  const t = inst(g, target);
  const insensible =
    t.owner !== opts.sourcePlayer &&
    (hasStatus(g, target, 'insensible') || (!opts.ignoreEffects && passives(g, target, 'cycleInsensible').some((e) => cycleActive(g, target, e.every ?? 2))));
  if (insensible) {
    g.ev.push({ type: 'damageDealt', source: opts.source ?? 'rule', target, amount: 0, absorbed: 0 });
    return 0;
  }
  let amount = raw;
  if (opts.fromAttack && opts.source) {
    const lethal = passives(g, opts.source, 'cycleLethal').some((e) => cycleActive(g, opts.source!, e.every ?? 2));
    if (lethal) amount = Math.max(amount, stats(g, target).hp + 1000);
  }
  const where = onBoard(g, target);
  if (where) {
    for (const src of board(g)) {
      for (const e of passives(g, src.iid, 'damageTaken')) {
        const who = e.who ?? 'allies';
        const sameSide = src.player === where.player;
        if (who === 'self' && src.iid !== target) continue;
        if (e.when === 'attacking' && !opts.retaliation) continue;
        if ((opts.ignoreEffects && src.iid === target) || (opts.pierce && (e.multiplier ?? 1) < 1)) continue;
        if ((who === 'allies' && !sameSide) || (who === 'enemies' && sameSide)) continue;
        if (!cardMatches(cardOf(g, target), e.filter, cardOf(g, src.iid))) continue;
        if (!isLive(g, e, src.iid)) continue;
        if (e.from && !(opts.source && g.s.instances[opts.source] && cardMatches(cardOf(g, opts.source), e.from))) continue;
        amount *= e.multiplier ?? 1;
      }
    }
  }
  if (t.statuses.some((s) => s.kind === 'vulnerable')) amount *= 2;
  amount = roundDamage(amount);
  // "les cartes de type dégât soignent" (story 15.12): what an effect deals heals instead
  if (amount > 0 && !opts.fromAttack && opts.source && (g.s.healRules ?? []).some((r) => r.mode === 'swap' && g.s.players[r.owner].turnNumber < r.until)) {
    if (t.bodyDamage) t.bodyDamage = t.bodyDamage.map((d, i) => (t.deadBodies?.[i] ? d : Math.max(0, d - amount)));
    else t.damage = Math.max(0, t.damage - amount);
    g.ev.push({ type: 'healed', target, amount });
    return 0;
  }
  // "vous AJOUTEZ des PV à votre adversaire" (story 15.11)
  if (amount > 0 && where && where.player !== opts.sourcePlayer && inverted(g, opts.sourcePlayer)) {
    t.modifiers.push({ source: opts.source ?? 'rule', label: 'Dégâts inversés', atk: 0, hp: amount });
    g.ev.push({ type: 'modified', target, atk: 0, hp: amount, label: 'Dégâts inversés' });
    return 0;
  }
  // "les PV - passent à +" (story 15.12)
  const turned = amount > 0 && where ? passives(g, target, 'convertDamage').find((e) => e.to === 'self' && isLive(g, e, target)) : undefined;
  if (turned) {
    t.modifiers.push({ source: target, label: turned._ability.name, atk: 0, hp: amount });
    g.ev.push({ type: 'modified', target, atk: 0, hp: amount, label: turned._ability.name });
    return 0;
  }
  // "les dégâts que vous subissez sont convertis en points de vie joueur" (story 15.8)
  if (amount > 0 && where && passives(g, target, 'convertDamage').some((e) => e.to !== 'self' && isLive(g, e, target))) {
    g.ev.push({ type: 'damageDealt', source: opts.source ?? 'rule', target, amount: 0, absorbed: amount });
    healPlayer(g, where.player, amount);
    return 0;
  }
  let absorbed = 0;
  for (const st of t.statuses) {
    if (st.kind === 'shield' && (st.amount ?? 0) > 0 && amount > 0 && !opts.pierce) {
      const used = Math.min(st.amount!, amount);
      st.amount! -= used;
      amount -= used;
      absorbed += used;
    }
  }
  t.statuses = t.statuses.filter((s) => s.kind !== 'shield' || (s.amount ?? 0) > 0);
  if (amount > 0 && !opts.quiet) t.statuses = t.statuses.filter((s) => s.kind !== 'asleep');
  if (t.bodyDamage) {
    const idx = stats(g, target).bodies!.findIndex((b) => b.alive);
    if (idx >= 0) {
      t.bodyDamage[idx] = (t.bodyDamage[idx] ?? 0) + amount;
      const after = stats(g, target).bodies!;
      if (!after[idx]!.alive) {
        // only on a card that reacts to it; elsewhere healing still brings a body back, as with Les Sentinelles
        if (cardOf(g, target).abilities.some((ab) => rulesOf(ab).some((r) => r.kind === 'onBodyDeath'))) t.deadBodies = after.map((b, k) => k === idx || !!t.deadBodies?.[k]);
        if (where && after.some((b) => b.alive)) emit(g, { type: 'bodyDied', iid: target, player: where.player });
      }
    }
  } else {
    t.damage += amount;
  }
  g.ev.push({ type: 'damageDealt', source: opts.source ?? 'rule', target, amount, absorbed });
  if (amount > 0 && opts.source) t.lastHitBy = opts.source;
  if (amount > 0 && where) emit(g, { type: 'damaged', iid: target, player: where.player, amount, ...(opts.source ? { by: opts.source } : {}) });
  return amount;
}

/** Does what this player deals add PV this turn? (story 15.11) */
export const inverted = (g: G, side: PlayerId): boolean => g.s.invertDamage?.side === side && g.s.invertDamage.turn === turnKey(g);

export function heal(g: G, target: string, amount: number): void {
  const t = inst(g, target);
  if (hasStatus(g, target, 'sealed')) return;
  // healing that is blocked, or that hurts (story 15.8)
  const side = onBoard(g, target)?.player;
  const rules = (g.s.healRules ?? []).filter((r) => g.s.players[r.owner].turnNumber < r.until && (r.side === undefined || r.side === side));
  if (rules.some((r) => r.mode === 'none')) return;
  if (rules.length && side !== undefined) {
    damage(g, target, amount, { source: null, fromAttack: false, sourcePlayer: side });
    return;
  }
  if (t.bodyDamage) t.bodyDamage = t.bodyDamage.map((d, i) => (t.deadBodies?.[i] ? d : Math.max(0, d - amount)));
  else t.damage = Math.max(0, t.damage - amount);
  g.ev.push({ type: 'healed', target, amount });
}

/** Sets a character back to `hp` remaining hit points. */
function setRemainingHp(g: G, iid: string, hp: number): void {
  const t = inst(g, iid);
  const st = stats(g, iid);
  if (t.bodyDamage && st.bodies) {
    const idx = st.bodies.length - 1;
    t.bodyDamage = t.bodyDamage.map((d, i) => (i === idx ? Math.max(0, (st.bodies![i]!.maxHp ?? 0) - hp) : d));
    if (t.deadBodies) t.deadBodies[idx] = false;
  } else {
    t.damage = Math.max(0, st.maxHp - hp);
  }
}

/** Tries death-prevention passives and automatic reactions; returns true if the card survives. */
function preventDeath(g: G, iid: string): boolean {
  const i = inst(g, iid);
  for (const e of passives(g, iid, 'surviveDeath')) {
    if ((i.survivals ?? 0) < (e.times ?? 1)) {
      if (e.sacrifice) {
        // another of its player's characters dies instead: the one with the least ATK
        const [victim] = characters(g, i.owner).filter((b) => b.iid !== iid && stats(g, b.iid).hp > 0).sort((a, b) => stats(g, a.iid).atk - stats(g, b.iid).atk);
        if (!victim) continue;
        destroy(g, victim.iid);
      }
      i.survivals = (i.survivals ?? 0) + 1;
      setRemainingHp(g, iid, e.hp ?? 10);
      if (e.statsPct) {
        // "vous hantez le terrain" (story 15.10): it stays with a share of its printed stats, for a number of turns
        const st = stats(g, iid);
        const share = (v: number) => Math.sign(e.statsPct) * roundDamage((v * Math.abs(e.statsPct)) / 100);
        i.modifiers = [{ source: iid, label: e._ability.name, atk: share(st.baseAtk), hp: share(st.baseHp) }];
        i.damage = 0;
        (g.s.ongoing ??= []).push({ source: iid, ability: e._index, player: i.owner, label: e._ability.name, effects: [{ op: 'destroy', target: 'self' }], clock: i.owner, since: i.playedOnTurn, wait: e.turns ?? 1, times: 1 });
      }
      if (e.atkLoss) i.modifiers.push({ source: iid, label: e._ability.name, atk: -e.atkLoss, hp: 0 });
      g.ev.push({ type: 'deathPrevented', iid, label: e._ability.name });
      return true;
    }
  }
  // automatic reactions of allies: cancelDeath (stays at 10 hp) / returnOnDeath (back to hand)
  for (const ally of board(g).filter((b) => b.player === i.owner)) {
    if (hasStatus(g, ally.iid, 'silence')) continue;
    const card = cardOf(g, ally.iid);
    for (const [index, ab] of card.abilities.entries()) {
      if (ab.kind !== 'reaction') continue;
      for (const e of (ab.effects ?? []) as { op: string; hp?: number; oncePerGame?: boolean }[]) {
        if (e.op !== 'cancelDeath' && e.op !== 'returnOnDeath') continue;
        const ally2 = inst(g, ally.iid);
        const key = `${ally.iid}:${index}`;
        if (e.oncePerGame ? g.s.players[i.owner].usedOncePerGame.includes(key) : ally2.usedAbilities.includes(index)) continue;
        if (e.oncePerGame) g.s.players[i.owner].usedOncePerGame.push(key);
        else ally2.usedAbilities.push(index);
        g.ev.push({ type: 'abilityUsed', iid: ally.iid, ability: index, name: ab.name, player: i.owner, trigger: 'reaction' });
        if (e.op === 'cancelDeath') {
          setRemainingHp(g, iid, e.hp ?? 10);
          g.ev.push({ type: 'deathPrevented', iid, label: ab.name });
        } else {
          toHand(g, iid);
        }
        return true;
      }
    }
  }
  return false;
}

/** Destroys a board card (no prevention); its onDeath abilities are queued (story 11.4). */
export function destroy(g: G, iid: string): void {
  const where = onBoard(g, iid);
  if (!where) return;
  const owner = inst(g, iid).owner;
  const silenced = hasStatus(g, iid, 'silence');
  const { lastTarget, lastHitBy, linked } = inst(g, iid);
  // read before the card forgets what it lost or got
  const card = cardOf(g, iid);
  toGraveyard(g, iid);
  g.ev.push({ type: 'cardDestroyed', iid, owner });
  emit(g, { type: 'died', iid, owner, silenced, card, ...(lastTarget ? { lastTarget } : {}), ...(lastHitBy ? { killer: lastHitBy } : {}) });
  for (const t of linked ?? []) destroy(g, t);
}

/** Sends every character at 0 hp to the graveyard, unless something prevents it. Repeats until stable. */
export function processDeaths(g: G): string[] {
  const dead: string[] = [];
  for (let guard = 0; guard < 20; guard++) {
    const zero = characters(g).filter((b) => stats(g, b.iid).hp <= 0).map((b) => b.iid);
    if (zero.length === 0) break;
    for (const iid of zero) {
      if (!onBoard(g, iid)) continue;
      if (preventDeath(g, iid)) continue;
      destroy(g, iid);
      dead.push(iid);
    }
  }
  return dead;
}

export function checkWinner(g: G): void {
  if (g.s.phase === 'finished') return;
  const dead = g.s.players.map((p) => p.hp <= 0);
  if (!dead[0] && !dead[1]) return;
  g.s.phase = 'finished';
  g.s.pending = null;
  g.s.winner = dead[0] && dead[1] ? 'draw' : dead[0] ? 1 : 0;
  g.ev.push({ type: 'gameOver', winner: g.s.winner });
}

/** Gives PV back to a player, never above the starting total (story 15.8). */
export function healPlayer(g: G, player: PlayerId, amount: number): void {
  const p = g.s.players[player];
  const gain = Math.min(roundDamage(amount), RULES.PLAYER_HP - p.hp);
  if (gain <= 0 || p.hp <= 0) return;
  p.hp += gain;
  g.ev.push({ type: 'playerHealed', player, amount: gain, hp: p.hp });
}

export function damagePlayer(g: G, player: PlayerId, amount: number): void {
  const p = g.s.players[player];
  const dmg = roundDamage(amount);
  p.hp = Math.max(0, p.hp - dmg);
  g.ev.push({ type: 'playerDamaged', player, amount: dmg, hp: p.hp });
}
