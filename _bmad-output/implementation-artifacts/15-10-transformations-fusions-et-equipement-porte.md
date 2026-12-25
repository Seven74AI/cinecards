Status: done

# Story 15.10: Transformations, fusions et équipement porté

As a joueur, I want qu'une carte devienne une autre, que deux cartes fusionnent et qu'un équipement suive son porteur, so that les formes transformées et les équipements fonctionnent.

## Acceptance Criteria
1. **Given** une carte qui en fait arriver une autre ou un équipement posé sur un personnage **When** la condition est remplie **Then** la forme transformée arrive à sa place, et l'équipement part avec son porteur.
2. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Formes transformées : `transformOf` (posée gratuitement sur sa forme humaine), `transform`, `tokenOnly` / `token`, `freeForm`, refus `NEEDS_FORM`.
- [x] Fusion : `fuse`.
- [x] Équipement porté : `equip` (bonus et capacités liés au porteur), cible `bearer`, condition `worn`.
- [x] Cartes liées : `link` (meurt avec), `release`, fantôme (`surviveDeath` avec `statsPct` et `turns`).
- [x] Attaque : `attackTax`, `lockOn`, `atkCap`.
- [x] Tests `transform-equip.test.ts`, référence `docs/effect-dsl.md`, encodage de 31 cartes.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Rien de nouveau à l'écran : une forme transformée se pose comme une carte, un équipement reste dans son emplacement de sort. **À montrer à Root avant de coder (maquette)** : voir quelle carte porte quel équipement.
- Les cartes `tokenOnly` (Silicates, Sauvegardes, The Mask) ne sont dans aucune pioche et disparaissent en quittant la table.

## Dev Agent Record
### Completion Notes List
- 746 tests unitaires, simulation comprise ; e2e 81 sur 81.
- 320 cartes jouables (289 avant), 131 capacités en attente.
- Lectures : section « Story 15.10 » de `a-valider-par-root.md`.
