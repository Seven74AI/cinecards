import { RULES } from '../rules.ts';
import { roundDamage } from '../state/compute-stats.ts';
import { randomInt } from '../rng.ts';
import type { ApplyResult, PlayerId, RuleError, Target } from '../types.ts';
import { cardMatches, actionsLocked, attackable, board, isLive, cardOf, characters, cycleActive, hasStatus, inst, matches, onBoard, passives, stats, untouchable, type G } from '../ctx.ts';
import { checkWinner, damage, damagePlayer, heal, healPlayer, inverted, processDeaths } from '../effects/core.ts';
import { runEffects } from '../effects/run.ts';
import type { EffectCtx } from '../effects/targets.ts';
import { emit, fireNow, reveal, settle, springTraps } from '../effects/triggers.ts';

const err = (code: RuleError['code'], params?: RuleError['params']): ApplyResult => ({ ok: false, error: params ? { code, params } : { code } });
const other = (p: PlayerId): PlayerId => (p === 0 ? 1 : 0);

/** Attacks a character may make this turn: 1, or one per living body, or multiAttack, + extraAttack statuses. */
export function attacksAllowed(g: G, iid: string): number {
  const st = stats(g, iid);
  let n: number = st.bodies ? st.bodies.filter((b) => b.alive).length : RULES.ATTACKS_PER_TURN;
  for (const e of passives(g, iid, 'multiAttack')) if (isLive(g, e, iid)) n = Math.max(n, e.count ?? 1);
  for (const s of inst(g, iid).statuses) if (s.kind === 'extraAttack') n += s.amount ?? 1;
  return n;
}

/** Characters may attack the turn after they arrive, unless a haste passive applies. */
function hasHaste(g: G, iid: string): { selfDamage: number } | null {
  const owner = inst(g, iid).owner;
  for (const e of passives(g, iid, 'haste')) {
    if (e.ifAlly && !characters(g, owner).some((b) => cardOf(g, b.iid).id === e.ifAlly)) continue;
    return { selfDamage: e.selfDamage ?? 0 };
  }
  if (hasStatus(g, iid, 'haste')) return { selfDamage: 0 };
  return null;
}

/** Coins `player` pays for each attack (`attackTax` of the opponent's cards, story 15.10). */
const attackTax = (g: G, player: PlayerId): number => board(g).filter((b) => b.player !== player).flatMap((b) => passives(g, b.iid, 'attackTax')).reduce((n, e) => n + (e.amount ?? 1), 0);

export function canAttack(g: G, iid: string): RuleError | null {
  const loc = onBoard(g, iid);
  if (!loc || loc.kind !== 'characters') return { code: 'NOT_ON_BOARD' };
  const i = inst(g, iid);
  if (actionsLocked(g, loc.player)) return { code: 'ACTIONS_LOCKED' };
  if (hasStatus(g, iid, 'stunned')) return { code: 'STUNNED' };
  if (hasStatus(g, iid, 'asleep')) return { code: 'ASLEEP' };
  if (passives(g, iid, 'cannotAttack').some((e) => isLive(g, e, iid))) return { code: 'CANNOT_ATTACK' };
  if (i.playedOnTurn >= g.s.players[loc.player].turnNumber && !hasHaste(g, iid)) return { code: 'SUMMONING_SICK' };
  if (i.attacksUsed >= attacksAllowed(g, iid)) return { code: 'NO_ATTACK_LEFT' };
  const tax = attackTax(g, loc.player);
  if (tax > g.s.players[loc.player].coins) return { code: 'NOT_ENOUGH_COINS', params: { cost: tax, coins: g.s.players[loc.player].coins } };
  return null;
}

/** Why this target cannot be attacked, or null. Cards out of reach no longer protect their player (story 15.8). */
export function validateTarget(g: G, attacker: string, player: PlayerId, target: Target): RuleError | null {
  const foe = other(player);
  const { all, taunting } = attackable(g, foe);
  const precision = hasStatus(g, attacker, 'precision');
  // "vous ne pouvez viser une autre cible jusqu'à ce qu'elle meure" (story 15.10)
  const held = passives(g, attacker, 'lockOn').length ? all.find((b) => b.iid === inst(g, attacker).lastTarget) : undefined;
  if (held && !(target.kind === 'card' && target.iid === held.iid)) return { code: 'TAUNTED', params: { name: cardOf(g, held.iid).name } };
  const taunted: RuleError | null = taunting.length && !precision ? { code: 'TAUNTED', params: { name: cardOf(g, taunting[0]!.iid).name } } : null;
  if (target.kind === 'player') {
    if (target.player !== foe) return { code: 'INVALID_TARGET' };
    if (taunted) return taunted;
    if (all.length > 0 && !precision) return { code: 'TARGET_PROTECTED' };
    return null;
  }
  const tloc = onBoard(g, target.iid);
  if (!tloc || tloc.kind !== 'characters' || tloc.player !== foe) return { code: 'INVALID_TARGET' };
  if (untouchable(g, target.iid, 'attack')) return { code: 'UNTOUCHABLE', params: { name: cardOf(g, target.iid).name } };
  if (passives(g, attacker, 'cannotTarget').some((e) => cardMatches(cardOf(g, target.iid), e.filter))) return { code: 'UNTOUCHABLE', params: { name: cardOf(g, target.iid).name } };
  if (taunted && !taunting.some((b) => b.iid === target.iid)) return taunted;
  return null;
}

/** Does the attacked card avoid this attack? (`dodge` passive or status, story 15.7) */
function dodges(g: G, attacker: string, defender: string): boolean {
  const d = inst(g, defender);
  d.attackedCount = (d.attackedCount ?? 0) + 1;
  let label = passives(g, defender, 'dodge').find((e) => d.attackedCount! % (e.oneIn ?? 2) === 0)?._ability.name;
  const st = label ? undefined : d.statuses.find((s) => s.kind === 'dodge' && (s.times ? s.times > 0 : d.attackedCount! % (s.oneIn ?? 1) === 0));
  if (st) {
    label = 'Esquive';
    if (st.times) st.times -= 1;
    if (st.times === 0) d.statuses = d.statuses.filter((s) => s !== st);
  }
  if (!label) return false;
  g.ev.push({ type: 'attackCancelled', attacker, label });
  return true;
}

/** The ally that takes the hit in place of the attacked card, once per turn (`guard`, story 15.8), or that card. */
function guardOf(g: G, iid: string): { iid: string; reflectAbove?: number } {
  const player = onBoard(g, iid)?.player;
  if (player === undefined || passives(g, iid, 'guard').some((e) => isLive(g, e, iid))) return { iid };
  const key = `${g.s.active}:${g.s.players[g.s.active].turnNumber}`;
  for (const b of characters(g, player)) {
    const e = b.iid === iid || inst(g, b.iid).guardedOn === key ? undefined : passives(g, b.iid, 'guard').find((x) => isLive(g, x, b.iid) && !(x.once && inst(g, b.iid).guardedOn));
    if (!e) continue;
    inst(g, b.iid).guardedOn = key;
    g.ev.push({ type: 'abilityUsed', iid: b.iid, ability: e._index, name: e._ability.name, player });
    return { iid: b.iid, ...(e.reflectAbove !== undefined ? { reflectAbove: e.reflectAbove } : {}) };
  }
  return { iid };
}

/** Resolves one strike (used by normal attacks and counter-attacks). */
export function strike(g: G, player: PlayerId, attacker: string, target: Target): void {
  const a = inst(g, attacker);
  a.attackCount = (a.attackCount ?? 0) + 1;
  a.lastAttackTurn = g.s.players[player].turnNumber;
  reveal(g, attacker);
  g.ev.push({ type: 'attackDeclared', player, attacker, target });
  springTraps(g, player, attacker);
  if (!onBoard(g, attacker) || (target.kind === 'card' && !onBoard(g, target.iid))) return;
  if (target.kind === 'card') reveal(g, target.iid);

  // onAttack passives of the attacker (e.g. Wash Out: a die may send the hit to a random card)
  let finalTarget = target;
  for (const e of passives(g, attacker, 'onAttack')) {
    if (e.randomTargetOn) {
      const roll = randomInt(g.s, 6) + 1;
      g.ev.push({ type: 'diceRolled', player, value: roll, label: e._ability.name });
      if (roll >= e.randomTargetOn[0] && roll <= e.randomTargetOn[1]) {
        const pool = characters(g).filter((b) => b.iid !== attacker);
        if (pool.length) finalTarget = { kind: 'card', iid: pool[randomInt(g.s, pool.length)]!.iid };
      }
    }
    // story 15.7: on these results the hit goes to a random other card of its own side
    if (e.allyTargetOn) {
      const roll = randomInt(g.s, 6) + 1;
      g.ev.push({ type: 'diceRolled', player, value: roll, label: e._ability.name });
      const pool = characters(g, player).filter((b) => b.iid !== attacker);
      if (roll >= e.allyTargetOn[0] && roll <= e.allyTargetOn[1] && pool.length) finalTarget = { kind: 'card', iid: pool[randomInt(g.s, pool.length)]!.iid };
    }
  }

  // "1 attaque sur 2 cible les PV du joueur" (story 15.12): the 2nd, the 4th…
  if (passives(g, attacker, 'onAttack').some((e) => e.playerEvery && (a.attackCount ?? 1) % e.playerEvery === 0)) finalTarget = { kind: 'player', player: other(player) };
  // "vos attaques ratent 1 fois sur 2" (story 15.7): the 2nd, the 4th…
  const miss = passives(g, attacker, 'miss').find((e) => (a.attackCount ?? 1) % (e.oneIn ?? 2) === 0);
  if (miss) {
    g.ev.push({ type: 'attackCancelled', attacker, label: miss._ability.name });
    return;
  }
  let reflectAbove: number | undefined;
  if (finalTarget.kind === 'card') {
    const guard = guardOf(g, finalTarget.iid);
    finalTarget = { kind: 'card', iid: guard.iid };
    reflectAbove = guard.reflectAbove;
  }
  if (finalTarget.kind === 'card') a.lastTarget = finalTarget.iid;

  // onAttack abilities (story 11.4) resolve inside the strike
  fireNow(g, attacker, 'onAttack', { source: attacker, player, targets: [], fromSpell: false, label: '', attacker, ...(finalTarget.kind === 'card' ? { defender: finalTarget.iid } : {}) });
  if (!onBoard(g, attacker) || g.s.phase === 'finished') return;
  if (finalTarget.kind === 'card' && !onBoard(g, finalTarget.iid)) return;

  const atkStats = stats(g, attacker);
  let atk = atkStats.atk;

  if (finalTarget.kind === 'player') {
    if (inverted(g, player)) healPlayer(g, finalTarget.player, atk);
    else damagePlayer(g, finalTarget.player, atk);
    emit(g, { type: 'attacked', attacker, player });
    checkWinner(g);
    return;
  }

  const defender = finalTarget.iid;
  const dloc = onBoard(g, defender)!;
  const ignoreEffects = passives(g, attacker, 'ignoreEffects').length > 0;
  if (!ignoreEffects && dodges(g, attacker, defender)) return;
  // onAttacked passives of the defender (dice that cancel the attack, send the defender home, destroy the attacker)
  const ctx: EffectCtx = { source: defender, player: dloc.player, targets: [], fromSpell: false, label: '', attacker, defender };
  for (const e of ignoreEffects ? [] : passives(g, defender, 'onAttacked')) {
    ctx.label = e._ability.name;
    runEffects(g, e.effects ?? [], ctx);
    if (ctx.cancelAttack || !onBoard(g, attacker) || !onBoard(g, defender)) {
      processDeaths(g);
      return;
    }
  }
  if (!ignoreEffects) fireNow(g, defender, 'onAttacked', ctx);
  if (ctx.cancelAttack || !onBoard(g, attacker) || !onBoard(g, defender)) {
    processDeaths(g);
    return;
  }

  // conditional attack bonuses (Kent, Gomez)
  // its own, plus those an ally gives to all its side (`who: "allies"`, story 15.4). `alternate`: one attack in two;
  // `if`: a condition on the card that carries the bonus
  const bonuses = [
    ...passives(g, attacker, 'attackBonusVs').filter((e) => e.who !== 'allies').map((e) => ({ e, src: attacker })),
    ...board(g).filter((b) => b.player === player).flatMap((b) => passives(g, b.iid, 'attackBonusVs').filter((e) => e.who === 'allies').map((e) => ({ e, src: b.iid }))),
  ].filter(({ e, src }) => matches(g, player, src, dloc, 'enemies', e.filter) && (!e.alternate || (a.attackCount ?? 1) % 2 === 0) && isLive(g, e, src));
  for (const { e } of bonuses) atk += e.atk ?? 0;
  // "dégâts doublés contre…" (story 15.3): applied after the flat bonuses
  for (const { e } of bonuses) if (e.multiplier !== undefined) atk *= e.multiplier;

  const ranged =
    hasStatus(g, attacker, 'precision') ||
    passives(g, attacker, 'noRetaliation').some((e) => (e.alternate ? (a.attackCount ?? 1) % 2 === 1 : true) && isLive(g, e, attacker));
  const retaliation = ranged ? 0 : stats(g, defender).atk;

  if (reflectAbove !== undefined && atk > reflectAbove) {
    // the guard sends a big hit back to its author (story 15.9)
    damage(g, attacker, atk, { source: defender, fromAttack: false, sourcePlayer: dloc.player });
  } else if (hasStatus(g, attacker, 'hitsAtk')) {
    // "attaquer les points d'ATQ et non les PV" (story 15.8)
    const lost = Math.min(roundDamage(atk), stats(g, defender).atk);
    const label = 'Attaque sur l’ATQ';
    inst(g, defender).modifiers.push({ source: attacker, label, atk: -lost, hp: 0 });
    g.ev.push({ type: 'modified', target: defender, atk: -lost, hp: 0, label });
  } else {
    const dealt = damage(g, defender, atk, { source: attacker, fromAttack: true, sourcePlayer: player, ignoreEffects, pierce: passives(g, attacker, 'pierce').length > 0 });
    // the attacker is healed by a share of what it dealt (story 15.8)
    for (const e of passives(g, attacker, 'lifesteal')) if (dealt > 0) heal(g, attacker, roundDamage((dealt * (e.pct ?? 100)) / 100));
  }
  if (retaliation > 0 && onBoard(g, attacker)) damage(g, attacker, retaliation, { source: defender, fromAttack: true, sourcePlayer: dloc.player, retaliation: true });
  // a share of the hit on the other cards of that side, or on the nearest one (story 15.7)
  for (const e of passives(g, attacker, 'splash')) {
    if (!isLive(g, e, attacker)) continue;
    if (e.who === 'player') {
      damagePlayer(g, dloc.player, (atk * (e.pct ?? 100)) / 100);
      continue;
    }
    const others = characters(g, dloc.player).filter((b) => b.iid !== defender && b.iid !== attacker).sort((x, y) => Math.abs(x.slot - dloc.slot) - Math.abs(y.slot - dloc.slot));
    for (const b of e.who === 'others' ? others : e.who === 'adjacent' ? others.filter((x) => Math.abs(x.slot - dloc.slot) === 1) : others.slice(0, 1)) damage(g, b.iid, (atk * (e.pct ?? 100)) / 100, { source: attacker, fromAttack: false, sourcePlayer: player });
  }

  const haste = hasHaste(g, attacker);
  if (haste && haste.selfDamage > 0 && a.playedOnTurn >= g.s.players[player].turnNumber && onBoard(g, attacker)) {
    damage(g, attacker, haste.selfDamage, { source: attacker, fromAttack: false, sourcePlayer: player });
  }

  const dead = processDeaths(g);
  if (dead.includes(defender) && onBoard(g, attacker)) {
    for (const e of passives(g, attacker, 'onKill')) {
      if (e.reattack) a.attacksUsed = Math.max(0, a.attacksUsed - 1);
      if (e.effects) runEffects(g, e.effects, { source: attacker, player, targets: [], fromSpell: false, label: e._ability.name });
    }
    emit(g, { type: 'killed', attacker, player, victim: defender });
  }
  emit(g, { type: 'attacked', attacker, player, defender });
  checkWinner(g);
}

export function attack(g: G, player: PlayerId, attacker: string, target: Target): ApplyResult {
  const loc = onBoard(g, attacker);
  if (!loc || loc.kind !== 'characters' || loc.player !== player) return err('NOT_ON_BOARD');
  const blocked = canAttack(g, attacker);
  if (blocked) return { ok: false, error: blocked };
  const bad = validateTarget(g, attacker, player, target);
  if (bad) return { ok: false, error: bad };

  const tax = attackTax(g, player);
  if (tax) {
    g.s.players[player].coins -= tax;
    g.ev.push({ type: 'coinsLost', player, amount: tax });
  }
  inst(g, attacker).attacksUsed += 1;
  strike(g, player, attacker, target);
  inst(g, attacker).statuses = inst(g, attacker).statuses.filter((s) => s.kind !== 'precision');
  settle(g, true);
  return { ok: true, state: g.s, events: g.ev };
}

/** Counter-attack during the opponent's turn (reaction window). */
export function counterAttack(g: G, player: PlayerId, iid: string, target: Target | undefined): RuleError | null {
  const foe = other(player);
  const { all, taunting } = attackable(g, foe);
  const first = taunting[0] ?? all[0];
  const t: Target = target ?? (first ? { kind: 'card', iid: first.iid } : { kind: 'player', player: foe });
  const bad = validateTarget(g, iid, player, t);
  if (bad) return bad;
  strike(g, player, iid, t);
  return null;
}

export { cycleActive };
