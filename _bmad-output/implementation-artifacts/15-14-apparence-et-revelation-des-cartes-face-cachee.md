Status: done

# Story 15.14: Apparence et révélation des cartes face cachée

As a joueur, I want reconnaître une carte face cachée et la voir se retourner, so that je comprenne ce qui se dévoile.

## Acceptance Criteria
1. **Given** une carte adverse face cachée **When** je regarde la table **Then** elle montre le dos rouge rayé de la main adverse sur toute sa surface, sans cadre, nom ni gemme (téléphone et ordinateur).
2. **Given** ma propre carte face cachée, personnage ou sort **Then** elle reste lisible, avec un contour en pointillés et un œil barré.
3. **Given** une carte adverse qui se dévoile **When** l'événement est joué **Then** elle se retourne sur place en 0,8 s, et son identité ne se voit pas avant.
4. Une carte attaquée se retourne avant la charge ; ma propre carte ne se retourne pas (je la lisais déjà).

## Tasks / Subtasks
- [x] Maquettes `docs/design/face-down/` : neuf dos, puis le dos actuel avec trois révélations. Choix de Root (2026-12-26) : dos actuel, révélation 1 « Simple ».
- [x] `fx.ts` (`reveal`, `revealsFirst`), `present.ts` (dos jusqu'à `cardRevealed`), `playback.ts` (`viewer`), `director.ts` (`turnOver`, `revealed`).
- [x] `CardView.tsx`, `Table.tsx`, `card-fx.css`, `mobile-table.css` : dos entier, marques de mes cartes.
- [x] Tests `reveal.test.ts`, `e2e/face-down.spec.ts`, scènes `?scene=cachee` et `?scene=piege`.
- [x] `pnpm typecheck`, `pnpm test`, e2e complet, planches `compare-demo`.

## Dev Notes
- Un sort est trop petit dans son socle : il se retourne au-dessus à la taille d'une carte, puis y retourne (comme la pose d'un terrain, story 13.6).
- Aucun changement du moteur ni du protocole.

## Dev Agent Record
### Completion Notes List
- 886 tests unitaires (simulation comprise), 87 tests e2e, planches `compare-demo` regardées : les autres animations n'ont pas bougé.
- E2e lancé en deux moitiés ; deux échecs au premier passage de la première, relancée ensuite entière au vert : `hand-detailed` mesurait la table avant son affichage (test corrigé), `decks` manquait de temps sur une machine trop chargée.
