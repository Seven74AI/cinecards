import { useState } from 'react';
import { createPortal } from 'react-dom';
import { MIN_FILM_CARDS } from '@cinecards/engine';
import { plural } from '../decks/filters.ts';
import { DeckIcon } from '../decks/icons.tsx';
import { Sheet } from '../decks/parts.tsx';
import { enoughCards, filmCards, FILMS, normalizeFilms, searchFilms } from '../game/films.ts';

/** Story 9.3 (mockup A): choose the films of the game. No box checked = every film. */
export function FilmSheet({ films, onChoose, onClose }: { films: string[] | null; onChoose: (films: string[] | null) => void; onClose: () => void }) {
  const [picked, setPicked] = useState<string[]>(films ?? []);
  const [query, setQuery] = useState('');
  const shown = searchFilms(query);
  const ok = enoughCards(picked);
  // on <body>: `.home` puts its own children in the page flow
  return createPortal(
    <div className="film-layer">
      <Sheet
        title="Films de la partie"
        className="deck-fsheet"
        height="86%"
        onClose={onClose}
        head={
          <span className="deck-meta" role="status">
            {picked.length ? plural(picked.length, 'film') : `Tous (${FILMS.length})`} · {plural(filmCards(picked), 'carte')}
          </span>
        }
      >
        <label className="deck-search film-search">
          <DeckIcon name="search" size={16} className="dim" />
          <input type="search" value={query} placeholder="Chercher un film" aria-label="Chercher un film" onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="deck-sbody">
          <div className="deck-flist">
            {shown.map((f) => {
              const on = picked.includes(f.set);
              return (
                <label key={f.set} className="deck-frow2">
                  <input type="checkbox" checked={on} onChange={() => setPicked((p) => (on ? p.filter((s) => s !== f.set) : [...p, f.set]))} />
                  <span className={'deck-cb' + (on ? ' on' : '')} aria-hidden="true">
                    {on ? <DeckIcon name="check" size={14} width={3} /> : null}
                  </span>
                  <span>{f.title}</span>
                  <span className="deck-meta">{f.count}</span>
                </label>
              );
            })}
            {shown.length === 0 ? <p className="deck-frow2 deck-meta">Aucun film ne correspond.</p> : null}
          </div>
        </div>
        {ok ? null : (
          <p className="film-short" role="alert">
            Il faut au moins {MIN_FILM_CARDS} cartes : ajoute un film.
          </p>
        )}
        <div className="deck-sfoot film-foot">
          <button type="button" className="btn" onClick={() => onChoose(null)}>
            Tous les films
          </button>
          <button type="button" className="btn primary" disabled={!ok} onClick={() => onChoose(normalizeFilms(picked))}>
            Valider
          </button>
        </div>
      </Sheet>
    </div>,
    document.body,
  );
}
