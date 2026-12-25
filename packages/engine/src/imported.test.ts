import { describe, expect, it } from 'vitest';
import { apply, botRandom, botStep, createGame, playableCardIds, formsOf, type GameState, type PlayerId } from './index.ts';
import { ALL, MVP, MVP_SETS } from './scenario.ts';

/**
 * Story 9.1: the support check only reads op names, so a wrong encoding of an imported card (a passive op in an
 * arrival effect, a bad target) would only show up as a crash in a real game. Every imported card that the engine
 * calls playable is therefore played for real: posed on a busy table, then three rounds of random legal moves.
 */
const imported = playableCardIds(ALL).filter((id) => !MVP_SETS.includes(ALL.get(id)!.set)).sort();
const extras = [...MVP.values()].filter((c) => c.category === 'character' && !c.bodies && (c.cost ?? 0) <= 5).map((c) => c.id).sort();

function table(cardId: string, seed: number): { state: GameState; iid: string } {
  const { state } = createGame(ALL, { seed, autoStart: false });
  const byCard = new Map(Object.values(state.instances).map((i) => [i.cardId, i.iid]));
  const take = (id: string, player: PlayerId) => {
    const iid = byCard.get(id)!;
    state.sharedDeck = state.sharedDeck.filter((x) => x !== iid);
    state.instances[iid]!.owner = player;
    return iid;
  };
  state.active = 0;
  for (const player of [0, 1] as PlayerId[]) {
    const P = state.players[player];
    P.turnNumber = 3;
    P.coins = 30;
    for (let i = 0; i < 4; i++) {
      P.characters[i] = take(extras[(seed + player * 4 + i) % extras.length]!, player);
      state.instances[P.characters[i]!]!.playedOnTurn = 1;
    }
    // something in each graveyard and hand, for effects that look there
    P.graveyard.push(take(extras[(seed + 8 + player) % extras.length]!, player));
    P.hand.push(take(extras[(seed + 10 + player) % extras.length]!, player));
  }
  const iid = take(cardId, 0);
  state.players[0].hand.push(iid);
  // a transformed card needs its first form on the table (story 15.10)
  const form = formsOf(ALL.get(cardId)!)?.[0];
  if (form) {
    state.players[0].characters[0] = take(form, 0);
    state.instances[state.players[0].characters[0]!]!.playedOnTurn = 1;
  }
  return { state, iid };
}

describe('9.1 every playable imported card can be played for real', () => {
  it('has imported cards to play', () => {
    expect(imported.length).toBeGreaterThan(0);
  });

  it.each(imported)('%s: posed, then three rounds of random moves', (cardId) => {
    for (const seed of [1, 2, 3]) {
      const rnd = botRandom(seed * 104729);
      const { state: start, iid } = table(cardId, seed);
      const card = ALL.get(cardId)!;
      const option = card.abilities.filter((a) => a.kind === 'choice').length > 1 ? seed % 2 : undefined;
      const played = apply(ALL, start, { type: 'playCard', player: 0, iid, ...(option !== undefined ? { option } : {}) });
      expect(played.ok, `seed ${seed}: ${played.ok ? '' : played.error.code}`).toBe(true);
      if (!played.ok) return;
      let state = played.state;
      let turns = 0;
      for (let steps = 0; steps < 400 && turns < 6 && state.phase !== 'finished'; steps++) {
        const actor: PlayerId = state.pending ? state.pending.player : state.active;
        const r = botStep(ALL, state, actor, rnd);
        expect(r, `seed ${seed}: stuck`).not.toBeNull();
        if (r!.action.type === 'endTurn') turns++;
        state = r!.state;
      }
    }
  });
});
