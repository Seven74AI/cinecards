import { useState } from 'react';
import type { DeckMode } from '@cinecards/engine';
import { CATALOG, PLAYABLE, SET_TITLES } from '../game/catalog.ts';
import { AccountDialog, type AccountMode } from '../account/AccountDialog.tsx';
import { AccountPanel } from '../account/AccountPanel.tsx';
import { FriendsPanel } from '../account/FriendsPanel.tsx';
import { HistoryPanel } from '../account/HistoryPanel.tsx';
import { DecksScreen } from '../decks/DecksScreen.tsx';
import { defaultDeck, lastDeckId, rememberDeck, usePlayableDecks } from '../decks/playable.ts';
import { prepareInvite, useHub } from '../account/hub.ts';
import { signOut, useAccount } from '../account/session.ts';
import { filmsLabel, lastFilms, rememberFilms } from '../game/films.ts';
import { MOVED_URL } from '../net/config.ts';
import { CardView } from './CardView.tsx';
import { FilmSheet } from './FilmSheet.tsx';
import { useRefs } from './Refs.tsx';

export type Start =
  | { kind: 'hotseat' | 'bot'; mode: DeckMode; /** constructed solo (story 10.3): my deck's cards */ deck?: string[]; /** story 9.3: absent = every film */ films?: string[] }
  | { kind: 'create'; mode: DeckMode; nickname: string; session?: string; invite?: boolean; /** constructed (story 10.3) */ deckId?: number; /** story 9.3 */ films?: string[] }
  | { kind: 'join'; code: string; nickname: string; session?: string }
  | { kind: 'reconnect'; token: string };

const savedNick = () => {
  try {
    return localStorage.getItem('cinecards.nick') ?? '';
  } catch {
    return '';
  }
};

export function Home({ onStart, initialCode, onlineAvailable }: { onStart: (s: Start) => void; initialCode?: string; onlineAvailable: boolean }) {
  const [picked, setMode] = useState<DeckMode>('shared');
  const [nickname, setNickname] = useState(savedNick());
  const [code, setCode] = useState(initialCode ?? '');
  const [tab, setTab] = useState<'local' | 'online'>(initialCode ? 'online' : 'local');
  const [showCards, setShowCards] = useState(false);
  const [dialog, setDialog] = useState<AccountMode | null>(null);
  const [panel, setPanel] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [decksOpen, setDecksOpen] = useState(false);
  const { openCard, openRules } = useRefs();
  // signed in (story 8.1): the server takes the nickname from the session token
  const { available: accountsOn, signedIn, manage, friends: friendsOn, history: historyOn, decks: decksOn, constructed: constructedOn } = useAccount();
  // story 10.3: "Decks construits" needs an account on a server that plays saved decks; the list reloads after "Mes decks"
  const [deckReload, setDeckReload] = useState(0);
  const canConstruct = !!signedIn && decksOn && constructedOn;
  const myDecks = usePlayableDecks(canConstruct ? signedIn.token : null, CATALOG, PLAYABLE, deckReload);
  const [deckId, setDeckId] = useState<number | null>(lastDeckId);
  const deck = myDecks ? defaultDeck(myDecks, deckId) : null;
  const mode: DeckMode = picked === 'constructed' && !(canConstruct && deck) ? 'shared' : picked;
  /** The deck sent with a new constructed room (only its id), remembered on this device. */
  const deckStart = (): { deckId?: number } => {
    if (mode !== 'constructed' || !deck) return {};
    rememberDeck(deck.id);
    return { deckId: deck.id };
  };
  // story 9.3: the films of the game, remembered on this device; constructed decks ignore them
  const [films, setFilms] = useState<string[] | null>(lastFilms);
  const [filmsOpen, setFilmsOpen] = useState(false);
  const filmStart = (): { films?: string[] } => (films && mode !== 'constructed' ? { films } : {});
  const requests = useHub().list?.incoming.length ?? 0;
  const nick = signedIn ? signedIn.nickname : nickname.trim() || 'Invité';
  const session = signedIn ? { session: signedIn.token } : {};
  const remember = () => {
    try {
      localStorage.setItem('cinecards.nick', nickname.trim());
    } catch {
      /* ignore */
    }
  };
  // story 10.2: "Mes decks" and the deck builder take the whole screen
  if (decksOpen && signedIn && decksOn)
    return (
      <DecksScreen
        me={signedIn}
        onClose={() => {
          setDecksOpen(false);
          setDeckReload((n) => n + 1);
        }}
      />
    );
  const showcase = ['mx-neo', 'hg-arthur', 'hs-topper', 'wc-latrell'].map((id) => CATALOG.get(id)).filter((c) => !!c);
  return (
    <div className="home">
      <div className="ambient" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="ember" style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i * 1.3) % 9}s` }} />
        ))}
      </div>
      {MOVED_URL ? (
        // old GitHub Pages site only (story 8.6): the game stays playable here during the move
        <aside className="moved-banner parchment" role="note">
          <p>
            CineCards a déménagé : <strong>cinecards.sevend.io</strong>
          </p>
          <a className="btn primary" href={MOVED_URL}>
            Y aller
          </a>
        </aside>
      ) : null}
      <header className="home-title">
        <span className="seal-big" aria-hidden="true" />
        <h1>CineCards</h1>
        <p>Le grimoire des duels de cinéma</p>
      </header>
      <div className="showcase" aria-hidden="true">
        {showcase.map((c, i) => (
          <span key={c.id} className="fan" style={{ transform: `rotate(${(i - 1.5) * 9}deg) translateY(${Math.abs(i - 1.5) * 8}px)` }}>
            <CardView card={c} size="hand" />
          </span>
        ))}
      </div>
      <section className="home-panel parchment">
        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'local'} className={tab === 'local' ? 'on' : ''} onClick={() => setTab('local')}>
            Sur cet appareil
          </button>
          <button type="button" role="tab" aria-selected={tab === 'online'} className={tab === 'online' ? 'on' : ''} onClick={() => setTab('online')}>
            En ligne
          </button>
        </div>
        {tab === 'local' || (tab === 'online' && !code) ? (
          <fieldset className="modes">
            <legend>Pioche</legend>
            <label className={mode === 'shared' ? 'on' : ''}>
              <input type="radio" name="mode" checked={mode === 'shared'} onChange={() => setMode('shared')} /> Pioche commune
              <small>Les deux joueurs piochent dans le même paquet.</small>
            </label>
            <label className={mode === 'randomSplit' ? 'on' : ''}>
              <input type="radio" name="mode" checked={mode === 'randomSplit'} onChange={() => setMode('randomSplit')} /> Decks aléatoires
              <small>Le paquet est coupé en deux : chacun sa pioche.</small>
            </label>
            {canConstruct ? (
              // story 10.3: each player plays a deck saved on their account
              <>
                <label className={(mode === 'constructed' ? 'on' : '') + (myDecks && !deck ? ' off' : '')}>
                  <input type="radio" name="mode" checked={mode === 'constructed'} disabled={!deck} onChange={() => setMode('constructed')} /> Decks construits
                  <small>Chacun joue son deck de 50 cartes.</small>
                </label>
                {myDecks && !deck ? (
                  <p className="mode-hint">
                    Construis d’abord un deck valide ·{' '}
                    <button type="button" className="link" onClick={() => setDecksOpen(true)}>
                      Mes decks
                    </button>
                  </p>
                ) : null}
                {mode === 'constructed' && myDecks && deck ? (
                  <label className="field mode-deck">
                    Mon deck
                    <select value={deck.id} onChange={(e) => setDeckId(Number(e.target.value))}>
                      {myDecks.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </>
            ) : null}
          </fieldset>
        ) : null}
        {(tab === 'local' || !code) && mode !== 'constructed' ? (
          <p className="film-line">
            <strong>Films :</strong> {filmsLabel(films)} ·{' '}
            <button type="button" className="link" aria-label="Changer les films" onClick={() => setFilmsOpen(true)}>
              Changer
            </button>
          </p>
        ) : null}
        {tab === 'local' ? (
          <div className="home-actions">
            {/* story 10.3: no constructed decks in hot seat (GDD [ASSUMPTION]) */}
            <button type="button" className="btn primary" disabled={mode === 'constructed'} onClick={() => onStart({ kind: 'hotseat', mode, ...filmStart() })}>
              Duel à deux sur ce téléphone
            </button>
            {mode === 'constructed' ? <p className="muted mode-hint">Les decks construits se jouent en ligne ou contre le Grimoire.</p> : null}
            <button type="button" className="btn" onClick={() => onStart(mode === 'constructed' && deck ? (rememberDeck(deck.id), { kind: 'bot', mode, deck: deck.cards }) : { kind: 'bot', mode, ...filmStart() })}>
              S’entraîner contre le Grimoire
            </button>
          </div>
        ) : (
          <div className="home-actions">
            {signedIn ? (
              <p className="account-line">
                <span>
                  Connecté :{' '}
                  {manage ? (
                    // story 8.2: the nickname opens "Mon compte"
                    <button type="button" className="link account-nick" aria-label={`Mon compte (${signedIn.nickname})`} onClick={() => setPanel(true)}>
                      <strong>{signedIn.nickname}</strong>
                    </button>
                  ) : (
                    <strong>{signedIn.nickname}</strong>
                  )}
                </span>
                {friendsOn || historyOn || decksOn ? (
                  // stories 8.3 / 8.4 / 10.2: friends, history and decks, on a row of their own under the nickname
                  <span className="account-social">
                    {friendsOn ? (
                      // story 8.3: friends, with the number of requests received
                      <button type="button" className="btn small friends-btn" aria-label={requests ? `Amis (${requests} demande${requests > 1 ? 's' : ''})` : 'Amis'} onClick={() => setFriendsOpen(true)}>
                        Amis
                        {requests ? (
                          <span className="badge" aria-hidden="true">
                            {requests}
                          </span>
                        ) : null}
                      </button>
                    ) : null}
                    {historyOn ? (
                      // story 8.4: my record and latest online games
                      <button type="button" className="btn small friends-btn history-btn" onClick={() => setHistoryOpen(true)}>
                        Historique
                      </button>
                    ) : null}
                    {decksOn ? (
                      // story 10.2: constructed decks saved on the account
                      <button type="button" className="btn small friends-btn decks-btn" onClick={() => setDecksOpen(true)}>
                        Mes decks
                      </button>
                    ) : null}
                  </span>
                ) : null}
                <button type="button" className="link" onClick={signOut}>
                  Se déconnecter
                </button>
              </p>
            ) : (
              <>
                <label className="field">
                  Ton pseudo
                  <input value={nickname} maxLength={16} onChange={(e) => setNickname(e.target.value)} placeholder="Invité" />
                </label>
                {accountsOn ? (
                  <p className="account-links">
                    <button type="button" className="link" onClick={() => setDialog('login')}>
                      Se connecter
                    </button>
                    <button type="button" className="link" onClick={() => setDialog('create')}>
                      Créer un compte
                    </button>
                  </p>
                ) : null}
              </>
            )}
            {!onlineAvailable ? <p className="muted">Le serveur en ligne n’est pas configuré pour cette version.</p> : null}
            <button
              type="button"
              className="btn primary"
              disabled={!onlineAvailable}
              onClick={() => {
                remember();
                onStart({ kind: 'create', mode, nickname: nick, ...session, ...deckStart(), ...filmStart() });
              }}
            >
              Créer un duel et inviter
            </button>
            <div className="join">
              <input aria-label="Code de la salle" value={code} maxLength={6} onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="CODE" />
              <button
                type="button"
                className="btn"
                disabled={!onlineAvailable || code.length < 4}
                onClick={() => {
                  remember();
                  onStart({ kind: 'join', code, nickname: nick, ...session });
                }}
              >
                Rejoindre
              </button>
            </div>
          </div>
        )}
      </section>
      {filmsOpen ? (
        <FilmSheet
          films={films}
          onClose={() => setFilmsOpen(false)}
          onChoose={(f) => {
            setFilms(f);
            rememberFilms(f);
            setFilmsOpen(false);
          }}
        />
      ) : null}
      {dialog ? <AccountDialog initial={dialog} onClose={() => setDialog(null)} /> : null}
      {panel && signedIn ? <AccountPanel me={signedIn} onClose={() => setPanel(false)} /> : null}
      {historyOpen && signedIn && historyOn ? <HistoryPanel me={signedIn} onClose={() => setHistoryOpen(false)} /> : null}
      {friendsOpen && signedIn && friendsOn ? (
        <FriendsPanel
          me={signedIn}
          onClose={() => setFriendsOpen(false)}
          onInvite={(friend) => {
            // a new room with the draw mode chosen here; the invitation goes out once its code is known
            setFriendsOpen(false);
            prepareInvite(friend);
            onStart({ kind: 'create', mode, nickname: signedIn.nickname, session: signedIn.token, invite: true, ...deckStart(), ...filmStart() });
          }}
        />
      ) : null}
      <button type="button" className="link" onClick={() => setShowCards((v) => !v)}>
        {showCards ? 'Masquer les cartes' : `Voir les ${PLAYABLE.length} cartes`}
      </button>
      <button type="button" className="link" onClick={openRules}>
        Règles et mots-clés
      </button>
      {showCards ? (
        <div className="collection">
          {Object.keys(SET_TITLES).map((set) => (
            <section key={set}>
              <h3>{SET_TITLES[set]}</h3>
              <div className="collection-grid">
                {[...CATALOG.values()]
                  .filter((c) => c.set === set)
                  .map((c) => (
                    <CardView key={c.id} card={c} size="hand" onClick={() => openCard(c.id)} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}
