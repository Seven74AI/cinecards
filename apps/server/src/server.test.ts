import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { fileURLToPath } from 'node:url';
import { Client } from '@colyseus/sdk';
import { loadSetsFromDir } from '@cinecards/cards/node';
import { createGame, type PlayerId } from '@cinecards/engine';
import type { AwayMessage, LobbyMessage, ViewMessage } from '@cinecards/protocol';
import { Duel, type Clock } from './duel.ts';
import { redactEvents, redactState } from './redact.ts';
import { roomCode } from './codes.ts';
import { startServer } from './main.ts';
import { roomConfig } from './room.ts';

const { catalog } = loadSetsFromDir(fileURLToPath(new URL('../../../content/sets', import.meta.url)));

class FakeClock implements Clock {
  t = 1000;
  timers: { at: number; fn: () => void; id: number }[] = [];
  private n = 0;
  now = () => this.t;
  setTimeout = (fn: () => void, ms: number) => {
    const id = ++this.n;
    this.timers.push({ at: this.t + ms, fn, id });
    return id;
  };
  clearTimeout = (h: unknown) => {
    this.timers = this.timers.filter((x) => x.id !== h);
  };
  advance(ms: number) {
    this.t += ms;
    for (;;) {
      const due = this.timers.filter((x) => x.at <= this.t).sort((a, b) => a.at - b.at)[0];
      if (!due) break;
      this.timers = this.timers.filter((x) => x !== due);
      due.fn();
    }
  }
}

describe('6.2 room codes', () => {
  it('uses 5 unambiguous characters', () => {
    const c = roomCode();
    expect(c).toMatch(/^[A-HJKMNP-Z2-9]{5}$/);
  });
});

describe('6.3 redacted views', () => {
  it('hides the opponent hand, the piles and the RNG', () => {
    const { state } = createGame(catalog, { seed: 4, mode: 'randomSplit' });
    const v = redactState(state, 0);
    expect(v.players[0].hand).toEqual(state.players[0].hand);
    expect(v.players[1].hand).toHaveLength(state.players[1].hand.length);
    for (const iid of v.players[1].hand) expect(v.instances[iid]).toBeUndefined();
    for (const iid of [...v.players[0].deck, ...v.players[1].deck]) expect(v.instances[iid]).toBeUndefined();
    expect(v.rng).toBe(0);
    expect(JSON.stringify(v)).not.toContain(`"${state.players[1].hand[0]}"`);
    const ev = redactEvents([{ type: 'cardDrawn', player: 1, iid: 'c9' }], 0);
    expect(ev[0]).toMatchObject({ iid: '?' });
  });
});

describe('15.11 face-down cards', () => {
  const laid = () => {
    const { state } = createGame(catalog, { seed: 5 });
    const iid = state.players[1].hand[0] ?? state.sharedDeck[0]!;
    state.players[1].hand = state.players[1].hand.filter((x) => x !== iid);
    state.instances[iid] = { ...state.instances[iid]!, owner: 1, faceDown: true };
    state.players[1].spells[0] = iid;
    return { state, iid, cardId: state.instances[iid]!.cardId };
  };
  it('the other seat never receives the card, its owner does', () => {
    const { state, iid, cardId } = laid();
    expect(redactState(state, 0).instances[iid]!.cardId).toBe('hidden-spell');
    expect(redactState(state, 1).instances[iid]!.cardId).toBe(cardId);
    const ev = [{ type: 'cardPlayed', player: 1, iid, cardId, zone: 'spells', slot: 0, cost: 1, faceDown: true }] as never;
    expect(JSON.stringify(redactEvents(ev, 0))).not.toContain(cardId);
    expect(JSON.stringify(redactEvents(ev, 1))).toContain(cardId);
  });
  it('an older client, which cannot draw it, still gets the real card', () => {
    const { state, iid, cardId } = laid();
    expect(redactState(state, 0, false).instances[iid]!.cardId).toBe(cardId);
  });
});

describe('6.4 / 6.5 timers', () => {
  it('ends the turn when the 75 s timer runs out and auto-passes a reaction after 5 s', () => {
    const clock = new FakeClock();
    const views: Record<PlayerId, ViewMessage[]> = { 0: [], 1: [] };
    const duel = new Duel(catalog, { seed: 3, mode: 'shared' }, ['A', 'B'], { view: (p, m) => views[p].push(m), rejected: () => {} }, clock);
    const first = duel.state.active;
    expect(views[0][0]!.turnEndsAt).toBe(1000 + 75000);
    expect(views[0][0]!.turnMsLeft).toBe(75000);
    clock.advance(30000);
    duel.resend(0);
    expect(views[0].at(-1)!.turnMsLeft).toBe(45000);
    clock.advance(45000);
    expect(duel.state.active).not.toBe(first);
    // force a reaction window and check the 5 s auto-pass
    duel.state.pending = { kind: 'reaction', player: first, options: [], key: 'x' };
    (duel as unknown as { armTimers(n: boolean): void }).armTimers(false);
    expect(duel.reactionEndsAt).toBe(clock.t + 5000);
    clock.advance(5000);
    expect(duel.state.pending).toBeNull();
    duel.dispose();
  });

  it('pauses the turn timer during a reaction window and resumes it afterwards (11.3 follow-up)', () => {
    const clock = new FakeClock();
    const views: ViewMessage[] = [];
    const duel = new Duel(catalog, { seed: 3, mode: 'shared' }, ['A', 'B'], { view: (p, m) => p === 0 && views.push(m), rejected: () => {} }, clock);
    const first = duel.state.active;
    const defender: PlayerId = first === 0 ? 1 : 0;
    clock.advance(20000); // 55 s left
    duel.state.pending = { kind: 'reaction', player: defender, options: [], key: 'x' };
    (duel as unknown as { armTimers(n: boolean): void }).armTimers(false);
    duel.resend(0);
    expect(views.at(-1)!.turnPaused).toBe(true);
    expect(views.at(-1)!.turnMsLeft).toBe(55000);
    clock.advance(4000);
    duel.resend(0);
    expect(views.at(-1)!.turnMsLeft).toBe(55000); // frozen
    clock.advance(1000); // reaction auto-passes at 5 s
    expect(duel.state.pending).toBeNull();
    duel.resend(0);
    expect(views.at(-1)!.turnPaused).toBeUndefined();
    expect(views.at(-1)!.turnMsLeft).toBe(55000);
    clock.advance(54999);
    expect(duel.state.active).toBe(first);
    clock.advance(1);
    expect(duel.state.active).not.toBe(first);
    duel.dispose();
  });

  it('rejects actions sent for the wrong seat with a typed error', () => {
    const rejected: string[] = [];
    const duel = new Duel(catalog, { seed: 3, mode: 'shared' }, ['A', 'B'], { view: () => {}, rejected: (_p, e) => rejected.push(e.code) }, new FakeClock());
    const idle: PlayerId = duel.state.active === 0 ? 1 : 0;
    duel.act(idle, { type: 'endTurn', player: duel.state.active });
    expect(rejected).toEqual(['NOT_YOUR_TURN']);
  });
});

describe('6.1 / 6.6 duel room over WebSocket', () => {
  const port = 25670 + Math.floor(Math.random() * 100);
  let server: Awaited<ReturnType<typeof startServer>>;
  beforeAll(async () => {
    roomConfig.reconnectSeconds = 2;
    server = await startServer(port);
  });
  afterAll(async () => {
    await server.gracefullyShutdown(false);
  });

  it('two players join by code, receive their own views and play', async () => {
    const a = new Client(`ws://localhost:${port}`);
    const b = new Client(`ws://localhost:${port}`);
    const roomA = await a.create('duel', { mode: 'shared', nickname: 'Root' });
    const lobby = await new Promise<LobbyMessage>((res) => roomA.onMessage('lobby', res));
    expect(lobby.code).toBe(roomA.roomId);
    const viewsA: ViewMessage[] = [];
    const viewsB: ViewMessage[] = [];
    roomA.onMessage('view', (m: ViewMessage) => viewsA.push(m));
    const roomB = await b.joinById(roomA.roomId, { nickname: 'Ami' });
    roomB.onMessage('view', (m: ViewMessage) => viewsB.push(m));
    roomB.onMessage('lobby', () => {});
    await new Promise((r) => setTimeout(r, 300));
    expect(viewsA.at(-1)!.view.names).toEqual(['Root', 'Ami']);
    expect(viewsA.at(-1)!.view.you).toBe(0);
    expect(viewsB.at(-1)!.view.you).toBe(1);
    const active = viewsA.at(-1)!.view.state.active;
    const activeRoom = active === 0 ? roomA : roomB;
    activeRoom.send('action', { type: 'endTurn', player: active });
    await new Promise((r) => setTimeout(r, 300));
    expect(viewsA.at(-1)!.view.state.active).toBe(active === 0 ? 1 : 0);
    // a third player cannot join
    await expect(new Client(`ws://localhost:${port}`).joinById(roomA.roomId, {})).rejects.toBeTruthy();
    // a player who leaves ("Quitter") keeps the seat, then forfeits once the window is over (2 s in tests)
    await roomB.leave(true);
    await new Promise((r) => setTimeout(r, 300));
    expect(viewsA.at(-1)!.view.state.phase).toBe('main');
    await new Promise((r) => setTimeout(r, 2200));
    expect(viewsA.at(-1)!.view.state.phase).toBe('finished');
    expect(viewsA.at(-1)!.view.state.winner).toBe(0);
    await roomA.leave(true);
  }, 20000);

  const url = () => `ws://localhost:${port}`;

  it('9.3: the creator picks the films; a choice too small falls back to all of them', async () => {
    for (const [films, kept] of [[['matrix', 'nope', 'divers'], ['divers', 'matrix']], [['matrix'], undefined]] as const) {
      const a = await new Client(url()).create('duel', { mode: 'randomSplit', nickname: 'A', films });
      const lobby = new Promise<LobbyMessage>((res) => a.onMessage('lobby', res));
      const view = new Promise<ViewMessage>((res) => a.onMessage('view', res));
      expect((await lobby).films).toEqual(kept);
      const b = await new Client(url()).joinById(a.roomId, { nickname: 'B' });
      b.onMessage('lobby', () => {});
      b.onMessage('view', () => {});
      const { state } = (await view).view;
      const films1 = new Set(state.players[0].hand.map((x) => catalog.get(state.instances[x]!.cardId)!.set));
      if (kept) for (const f of films1) expect(kept).toContain(f);
      await Promise.all([a.leave(true), b.leave(true)]);
    }
  }, 20000);
  const pair = async () => {
    const roomA = await new Client(url()).create('duel', { mode: 'shared', nickname: 'Hôte' });
    roomA.onMessage('lobby', () => {});
    roomA.onMessage('view', () => {});
    const roomB = await new Client(url()).joinById(roomA.roomId, { nickname: 'Invité' });
    roomB.onMessage('lobby', () => {});
    roomB.onMessage('view', () => {});
    await new Promise((r) => setTimeout(r, 200));
    return { roomA, roomB };
  };
  const nextView = (room: { onMessage(t: string, cb: (m: ViewMessage) => void): unknown }) => new Promise<ViewMessage>((res) => room.onMessage('view', res));

  it('11.2 a player who left comes back to the same seat with the reconnection token', async () => {
    const { roomA, roomB } = await pair();
    const tokenB = roomB.reconnectionToken;
    const awayA: AwayMessage[] = [];
    roomA.onMessage('away', (m: AwayMessage) => awayA.push(m));
    await roomB.leave(true);
    await new Promise((r) => setTimeout(r, 200));
    expect(awayA.at(-1)).toMatchObject({ player: 1 });
    expect(awayA.at(-1)!.until).not.toBeNull();
    // a stranger cannot take the reserved seat
    await expect(new Client(url()).joinById(roomA.roomId, {})).rejects.toThrow(/locked/);
    const back = await new Client(url()).reconnect(tokenB);
    const view = await nextView(back);
    expect(view.view.you).toBe(1);
    expect(view.view.names).toEqual(['Hôte', 'Invité']);
    await new Promise((r) => setTimeout(r, 2200));
    expect(awayA.at(-1)!.until).toBeNull();
    // the guest is still in the game after the window: it did not forfeit
    back.send('action', { type: 'concede', player: 1 });
    const end = await nextView(roomA);
    expect(end.view.state.winner).toBe(0);
    await back.leave(true);
    await roomA.leave(true);
  }, 20000);

  it('11.2 after an automatic reconnection, the token read a tick later resumes the seat (the old one is refused)', async () => {
    const { roomA, roomB } = await pair();
    await new Promise((r) => setTimeout(r, 5200)); // the SDK only auto-reconnects rooms joined 5 s ago
    let inListener = '';
    let nextTick = '';
    const back = new Promise<void>((res) =>
      roomB.onReconnect(() => {
        inListener = roomB.reconnectionToken;
        setTimeout(() => ((nextTick = roomB.reconnectionToken), res()), 0);
      }),
    );
    (roomB as unknown as { connection: { transport: { ws: WebSocket } } }).connection.transport.ws.close(); // a drop, not a leave
    await back;
    expect(nextTick).not.toBe(inListener);
    await roomB.leave(true);
    await new Promise((r) => setTimeout(r, 200));
    await expect(new Client(url()).reconnect(inListener)).rejects.toThrow(/invalid or expired/);
    const again = await new Client(url()).reconnect(nextTick);
    again.send('action', { type: 'concede', player: 1 });
    await new Promise((r) => setTimeout(r, 200));
    await again.leave(true);
    await roomA.leave(true);
  }, 20000);

  it('11.2 a waiting room survives its host leaving, then expires', async () => {
    roomConfig.lobbyTtlMs = 800;
    const a = await new Client(url()).create('duel', { mode: 'shared', nickname: 'Hôte' });
    a.onMessage('lobby', () => {});
    const code = a.roomId;
    await a.leave(true);
    await new Promise((r) => setTimeout(r, 300));
    const again = await new Client(url()).joinById(code, { nickname: 'Hôte' });
    again.onMessage('lobby', () => {});
    await again.leave(true);
    await new Promise((r) => setTimeout(r, 1200));
    await expect(new Client(url()).joinById(code, {})).rejects.toThrow(/not found/);
    roomConfig.lobbyTtlMs = undefined;
  }, 20000);
});
