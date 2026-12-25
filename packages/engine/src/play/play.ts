import type { Card } from '@cinecards/cards';
import type { ApplyResult, PlayerId, RuleError, SlotKind, Target } from '../types.ts';
import { board, freeNow, hasOp, laidFaceDown, formsOf, cardOf, characters, inst, passives, playCost, stats, type G } from '../ctx.ts';
import { roundDamage } from '../state/compute-stats.ts';
import { toGraveyard } from '../effects/core.ts';
import { emit, entryEffects, settle } from '../effects/triggers.ts';

const err = (code: RuleError['code'], params?: RuleError['params']): ApplyResult => ({ ok: false, error: params ? { code, params } : { code } });

function slotKindFor(card: Card): SlotKind | 'resolved' {
  switch (card.category) {
    case 'character':
      return 'characters';
    case 'terrain':
      return 'terrains';
    case 'equipment':
      return 'spells';
    default:
      // a card that waits or works from a spell slot (stories 15.11, 15.12)
      if (laidFaceDown(card) || hasOp(card, 'stays')) return 'spells'; // a trap waits in a spell slot (story 15.11)
      return 'resolved'; // instant spell: resolved then sent to the graveyard
  }
}

export { entryEffects };

/** The character of `player` a transformed card is laid on (story 15.10). */
const formHere = (g: G, player: PlayerId, forms: string[]) => characters(g, player).find((b) => forms.includes(inst(g, b.iid).cardId));

/** A lock or a limit set by the opponent, or by a card on their table (story 15.8). */
export function playBlocked(g: G, player: PlayerId, iid: string): RuleError | null {
  const p = g.s.players[player];
  const { category } = cardOf(g, iid);
  const hits = (list?: string[]) => !list || list.includes(category);
  if (p.playLocks?.some((l) => l.until >= p.turnNumber && hits(l.categories))) return { code: 'PLAY_LOCKED' };
  if (board(g).some((b) => b.player !== player && passives(g, b.iid, 'lockPlay').some((e) => hits(e.categories)))) return { code: 'PLAY_LOCKED' };
  const forms = formsOf(cardOf(g, iid));
  if (forms && !p.freeForm && !formHere(g, player, forms)) return { code: 'NEEDS_FORM', params: { name: g.catalog.get(forms[0]!)?.name ?? '' } };
  if (category === 'character' && !forms && p.boardLimit && p.boardLimit.until >= p.turnNumber && characters(g, player).length >= p.boardLimit.max) return { code: 'BOARD_LIMIT', params: { max: p.boardLimit.max } };
  return null;
}

export function playCard(g: G, player: PlayerId, iid: string, slot: number | undefined, targets: Target[], option: number | undefined): ApplyResult {
  const { s: state, ev: events } = g;
  const p = state.players[player];
  const handIdx = p.hand.indexOf(iid);
  if (handIdx < 0) return err('CARD_NOT_IN_HAND');
  const card = cardOf(g, iid);
  const cost = playCost(g, player, iid);
  const gift = !p.freePlay && freeNow(p, iid, card.cost ?? 0);
  const locked = playBlocked(g, player, iid);
  if (locked) return { ok: false, error: locked };
  if (cost > p.coins) return err('NOT_ENOUGH_COINS', { cost, coins: p.coins });
  if (card.category === 'terrain' && p.noTerrainUntil >= p.turnNumber) return err('TERRAIN_LOCKED');

  const zone = slotKindFor(card);
  const form = formHere(g, player, formsOf(card) ?? []);
  let chosen: number | undefined = form?.slot;
  if (zone !== 'resolved' && !form) {
    const slots = p[zone];
    if (slot === undefined) {
      chosen = slots.indexOf(null);
      if (chosen < 0) return err('NO_FREE_SLOT', { zone });
    } else {
      if (slot < 0 || slot >= slots.length) return err('WRONG_SLOT', { zone, slot });
      if (slots[slot] !== null) return err('SLOT_OCCUPIED', { zone, slot });
      chosen = slot;
    }
  }

  p.hand.splice(handIdx, 1);
  // its first form goes to the graveyard without dying: the transformed card takes its place
  if (form) toGraveyard(g, form.iid);
  else if (formsOf(card)) delete p.freeForm;
  p.coins -= cost;
  p.bonusCoins = Math.max(0, p.bonusCoins - cost);
  if (g.s.pot !== undefined) g.s.pot += cost;
  if (gift) {
    (p.freeUnder!.used ??= []).push(iid);
    if (p.freeUnder!.left !== undefined) p.freeUnder!.left -= 1;
  }
  if (p.freePlay) p.freePlay = false;
  else if (p.discountNext) p.discountNext = 0;
  enterPlay(g, player, iid, chosen, cost, targets, option);
  settle(g, true);
  return { ok: true, state, events };
}

/**
 * A card that is in no zone enters play for `player`: a character, terrain or equipment takes `slot` (or the first
 * free one), an instant spell resolves and goes to the graveyard. Its arrival effects and the table's reactions to a
 * played card are queued. Returns false, without placing the card, when its zone is full.
 */
export function enterPlay(g: G, player: PlayerId, iid: string, slot: number | undefined, cost: number, targets: Target[] = [], option?: number): boolean {
  const p = g.s.players[player];
  const card = cardOf(g, iid);
  const zone = slotKindFor(card);
  const i = inst(g, iid);
  const back = i.replay?.statsPct;
  if (zone === 'resolved') {
    i.owner = player;
    delete i.replay;
    g.ev.push({ type: 'cardPlayed', player, iid, cardId: card.id, zone, cost });
    p.graveyard.push(iid);
  } else {
    const at = slot ?? p[zone].indexOf(null);
    if (at < 0) return false;
    i.owner = player;
    p[zone][at] = iid;
    i.playedOnTurn = p.turnNumber;
    i.attacksUsed = 0;
    delete i.replay;
    if (back) {
      // "peut revenir avec la moitié de ses stats" (story 15.7)
      const st = stats(g, iid);
      const share = (v: number) => Math.sign(back) * roundDamage((v * Math.abs(back)) / 100);
      i.modifiers.push({ source: iid, label: card.abilities[0]?.name ?? card.name, atk: share(st.baseAtk), hp: share(Array.isArray(card.hp) ? Math.min(...card.hp) : st.baseHp) });
    }
    if (laidFaceDown(card) || (p.nextFaceDown && zone === 'characters')) i.faceDown = true;
    if (zone === 'characters') delete p.nextFaceDown;
    g.ev.push({ type: 'cardPlayed', player, iid, cardId: card.id, zone, slot: at, cost, ...(i.faceDown ? { faceDown: true as const } : {}) });
    for (const e of passives(g, iid, 'spellImmuneAfterPlay')) i.statuses.push({ kind: 'spellImmune', turnsLeft: e.turns ?? 2, source: iid });
  }
  // its own onPlay (or spell effect) and the onAllyPlayed / onEnemyPlayed of the table (story 11.4)
  emit(g, { type: 'played', iid, player, ...(option !== undefined ? { option } : {}), targets });
  return true;
}
