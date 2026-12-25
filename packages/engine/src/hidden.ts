/**
 * What a player may see of the other side's face-down cards (story 15.11): used by the server's views and by the
 * tables played on one device, so that no screen ever holds more than its player may know.
 */
import type { Card } from '@cinecards/cards';
import type { GameEvent, GameState, PlayerId } from './types.ts';
import { SLOT_KINDS } from './state/helpers.ts';

const HIDDEN_NAME = 'Carte face cachée';
const hidden = (id: string, category: 'character' | 'spell'): Card =>
  ({
    id,
    set: 'hidden',
    name: HIDDEN_NAME,
    category,
    rarity: 'common',
    role: '???',
    cost: 0,
    ...(category === 'character' ? { hp: 1, atk: 0 } : {}),
    abilities: [{ name: HIDDEN_NAME, kind: 'passive', effects: [{ op: 'tokenOnly' }], text: 'Elle se dévoile quand elle agit, quand elle prend des dégâts ou quand son piège se déclenche.', power: { icon: 'eye', count: 1 } }],
  }) as unknown as Card;

/** Stand-ins shown in place of a card the viewer may not know. A client adds them to its catalog. */
export const HIDDEN_CARDS: Card[] = [hidden('hidden-character', 'character'), hidden('hidden-spell', 'spell')];
export const isHiddenCard = (cardId: string): boolean => HIDDEN_CARDS.some((c) => c.id === cardId);

/** The state with the other player's face-down cards replaced by stand-ins. The same object when there is none. */
export function hideFaceDown(state: GameState, viewer: PlayerId): GameState {
  const instances: GameState['instances'] = {};
  for (const kind of SLOT_KINDS)
    for (const iid of state.players[viewer === 0 ? 1 : 0][kind]) {
      const i = iid ? state.instances[iid] : undefined;
      if (!i?.faceDown) continue;
      const { iid: id, owner, playedOnTurn, attacksUsed } = i;
      instances[id] = { iid: id, owner, playedOnTurn, attacksUsed, faceDown: true, cardId: kind === 'characters' ? 'hidden-character' : 'hidden-spell', damage: 0, modifiers: [], statuses: i.statuses, usedAbilities: [] };
    }
  return Object.keys(instances).length ? { ...state, instances: { ...state.instances, ...instances } } : state;
}

/** Events without the identity of cards that `viewer` sees laid face down. */
export function hideFaceDownEvents(events: GameEvent[], viewer: PlayerId): GameEvent[] {
  return events.map((e) => (e.type === 'cardPlayed' && e.faceDown && e.player !== viewer ? { ...e, cardId: e.zone === 'characters' ? 'hidden-character' : 'hidden-spell' } : e));
}
