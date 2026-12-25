Status: done

# Story 15.4: Cibles par rareté, rôle, coût, catégorie ou état

## Tasks / Subtasks
- [x] Moteur : Filtres (story 15.3) ; cibles `strongest*` / `weakest*` (`by`, `rank`), `chosenEnemyCard`, `chosenAllyCard`, `randomAlly`, `random` ; op `if` et conditions (`onBoard`, `allOnBoard`, `inGraveyard`, `selfHpBelowPct`, `count`) ; `attackBonusVs` `who` / `alternate` / `if` ; filtre sur `attacker` / `defender` ; `drain` en pourcentage ; `damageTaken.filter` complet.
- [x] Tests, référence `docs/effect-dsl.md`, encodage des cartes (5 lots parallèles, commun aux stories 15.4 et 15.5).
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Aucun message ni événement nouveau. Restent : mots de famille absents des cartes (flic, fantôme…), genre, statut « endormi », cible « la carte jouée ».

## Dev Agent Record
### Completion Notes List
- 46 capacités encodées sur les deux stories ; 114 cartes jouables (96 avant), 399 capacités en attente.
- Lectures et questions : section « Stories 15.4 et 15.5 » de `a-valider-par-root.md`.
### File List
- ctx.ts, effects/targets.ts, effects/run.ts, effects/core.ts, combat/combat.ts, amounts.test.ts ; `content/import/encodings/*.json`, sets et rapport générés.
