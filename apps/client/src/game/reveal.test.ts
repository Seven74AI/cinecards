import { describe, expect, it } from 'vitest';
import { hideFaceDown, hideFaceDownEvents, type GameEvent } from '@cinecards/engine';
import { act, card, MVP, scene } from '../../../../packages/engine/src/scenario.ts';
import { HIDDEN_CARDS } from '@cinecards/engine';
import { planBeats, revealsFirst, TIMING } from './fx.ts';
import { shownView } from './present.ts';

const CATALOG = new Map([...MVP, ...HIDDEN_CARDS.map((c) => [c.id, c] as const)]);

/** I attack the foe's face-down card `target`, as my screen receives it. */
const attackHidden = (target: string) => {
  const { state, id } = scene({ chars: ['hs-topper'] }, { chars: [target] });
  const iid = id(target);
  state.instances[iid]!.faceDown = true;
  const r = act(state, { type: 'attack', player: 0, attacker: id('hs-topper'), target: card(iid) });
  const events = revealsFirst(hideFaceDownEvents(r.events, 0));
  return { iid, before: hideFaceDown(state, 0), after: hideFaceDown(r.state, 0), events, at: events.findIndex((e) => e.type === 'cardRevealed') };
};

describe('15.14 a face-down card turns over', () => {
  it('turns over before the charge, and lasts 800 ms for the other player only', () => {
    const { events, at } = attackHidden('hg-black-knight');
    expect(at).toBeGreaterThanOrEqual(0);
    expect(at).toBeLessThan(events.findIndex((e) => e.type === 'attackDeclared'));
    expect(planBeats(events, CATALOG, { viewer: 0 })[at]!.gap).toBe(TIMING.reveal);
    expect(planBeats(events, CATALOG, { viewer: 1 })[at]!.gap).toBe(0);
  });

  it('shows its back until then, its face and stats after', () => {
    const { iid, before, after, events, at } = attackHidden('hg-black-knight');
    const v0 = shownView(CATALOG, before, after, events, at);
    expect(v0.state.instances[iid]!.cardId).toBe('hidden-character');
    const v1 = shownView(CATALOG, before, after, events, at + 1);
    expect(v1.state.instances[iid]!.cardId).toBe('hg-black-knight');
    expect(v1.state.instances[iid]!.faceDown).toBeUndefined();
    expect(v1.stats[iid]!.hp).toBe(MVP.get('hg-black-knight')!.hp);
  });

  it('keeps its face while it dies', () => {
    const { iid, before, after, events, at } = attackHidden('hg-ni');
    const v1 = shownView(CATALOG, before, after, events, at + 1);
    expect([v1.state.instances[iid]!.cardId, v1.stats[iid]!.hp]).toEqual(['hg-ni', 150]);
    const kill = events.findIndex((e) => e.type === 'cardDestroyed');
    const v2 = shownView(CATALOG, before, after, events, kill + 1, new Set([iid]));
    expect(v2.state.instances[iid]!.cardId).toBe('hg-ni');
  });

  it('hides a card of the table until its reveal is played, spells too', () => {
    const { state, id } = scene({}, { spells: ['hg-run-away'] });
    const iid = id('hg-run-away');
    const after = structuredClone(state);
    state.instances[iid]!.faceDown = true;
    const events: GameEvent[] = [{ type: 'coinsGained', player: 0, amount: 1 } as GameEvent, { type: 'cardRevealed', player: 1, iid, cardId: 'hg-run-away' }];
    const shown = (n: number) => shownView(CATALOG, hideFaceDown(state, 0), after, events, n, new Set(['x'])).state.instances[iid]!.cardId;
    expect([shown(1), shown(2)]).toEqual(['hidden-spell', 'hg-run-away']);
  });
});
