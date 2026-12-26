Status: done

# Story 9.3: Options de familles

As a joueur, I want choisir les films inclus dans le deck, so that on fasse des parties thématiques.

## Acceptance Criteria
1. **Given** la création de salle **When** je coche des familles **Then** le deck ne contient que ces familles.

## Tasks / Subtasks
- [x] Moteur : `films.ts` (`filmCardIds`, 40 cartes au moins) et ses tests.
- [x] Protocole et serveur : option `films`, reprise dans le message `lobby` ; un choix invalide revient à tous les films. Un ancien client n'envoie rien et joue avec tout.
- [x] Partie locale : option `cardIds`.
- [x] Maquettes : `docs/design/film-choice/`.
- [x] Choix de Root : A (2026-12-26).
- [x] Écran d'accueil et salle d'attente, e2e.

## Dev Notes
- Accueil : ligne « Films : tous (39) · 468 cartes · Changer » sous la pioche (locale et en ligne), absente avec les decks construits.
- Feuille « Films de la partie » (`ui/FilmSheet.tsx`, hors de `.home` par un portail) : aucune case cochée = tous les films ; « Valider » est bloqué sous 40 cartes.
- `game/films.ts` : libellés, recherche, choix gardé sur l'appareil (`cinecards.films`).
- Salle d'attente : les deux joueurs voient les films choisis (message `lobby`).
- `Sheet` et `plural` sortent de `DeckBuilder.tsx` pour être partagés.
- Tests : `films.test.ts`, `e2e/films.spec.ts` (la main de départ ne contient que des cartes des films choisis).
