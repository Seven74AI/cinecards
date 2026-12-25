Status: done

# Story 15.1: Encoder ce que le moteur sait déjà faire

## Story
As a joueur, I want jouer les cartes dont toutes les capacités sont déjà exprimables, So that le plus de cartes
possible entrent dans les decks sans attendre le moteur.

**Constat (2026-12-25) :** le classement des 583 capacités en attente (`content/import/mecaniques/classement.json`)
en marque 72 comme exprimables avec les opérations existantes ; 21 cartes n'attendent que celles-là.

## Acceptance Criteria
- **Given** les 72 capacités repérées **When** elles sont relues contre `docs/effect-dsl.md` **Then** celles que le
  moteur joue fidèlement sont encodées, les autres restent en attente avec la raison, et les lectures retenues sont
  listées pour Root.

## Tasks / Subtasks
- [x] Relire et encoder les 72 capacités, set par set (`content/import/encodings/<set>.json`).
- [x] `pnpm import:cards`, rapport à jour.
- [x] Lectures retenues dans `a-valider-par-root.md`.
- [x] `pnpm typecheck`, `pnpm test` (simulation et cartes importées comprises), e2e.

## Dev Notes
- Aucune modification du moteur dans cette story. Une suggestion du classement qui change la règle (ATQ -9999 pour
  « ne peut pas attaquer », délai lu comme temps de recharge) n'est retenue que si le résultat en jeu est le même.
- Les sets importés sont générés : seul `content/import/encodings/` se modifie à la main.

## Dev Agent Record
### Completion Notes List
- 51 des 72 capacités encodées (3 lots parallèles, un par groupe de sets) ; 21 laissées : cible ou durée non dite par
  le texte, découpage en deux capacités impossible dans le format d'encodage, ou approximation qui change la règle.
- 61 cartes jouables (47 avant), 530 capacités en attente (583 avant).
- Client : un `chooseOne` peut porter `labels` (deux libellés de boutons) quand le texte ne se lit pas « A OU B ».
- Lectures retenues et questions : section « Story 15.1 » de `a-valider-par-root.md`.
- Reste pour une prochaine story : permettre à un encodage de découper une capacité imprimée en deux (Dumas, Robot
  d'Armadin doc, Le Juge, Augustus Gibons).
### File List
- `content/import/encodings/*.json` (20 sets), `content/sets/*.json` et `content/import/rapport-import.md` (générés),
  `content/import/mecaniques/classement.json` (classement des 583 capacités), `apps/client/src/ui/CardSheet.tsx`,
  `apps/client/src/ui/Table.tsx` (libellés de choix), `docs/effect-dsl.md`, `epics.md`, `sprint-status.yaml`,
  `a-valider-par-root.md`.
