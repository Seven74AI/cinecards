Status: done

# Story 15.5: Pièces et coûts

## Tasks / Subtasks
- [x] Moteur : Ops `cost`, `stealCoins`, `setCoins`, `nextIncome`, `raiseCap`, `costChange`, `discountNext`, `playFree` `maxCost`, passif `costMod` ; `costToPlay` exporté et utilisé par le client (carte jouable, coût affiché) et par le bot.
- [x] Tests, référence `docs/effect-dsl.md`, encodage des cartes (5 lots parallèles, commun aux stories 15.4 et 15.5).
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Compatibilité : champs de joueur optionnels (un ancien état vaut « rien ») ; nouvel événement `coinsLost` ignoré par un ancien client ; un ancien client affiche le coût imprimé et le serveur tranche. Le coût modifié réutilise l'affichage déjà en place pour une carte gratuite : pas de nouvel écran. Restent : effets « pendant N tours, à chaque tour », payer pour attaquer, Fort Knox, coût d'une carte ramenée.

## Dev Agent Record
### Completion Notes List
- 46 capacités encodées sur les deux stories ; 114 cartes jouables (96 avant), 399 capacités en attente.
- Lectures et questions : section « Stories 15.4 et 15.5 » de `a-valider-par-root.md`.
### File List
- types.ts, ctx.ts, query.ts, bot.ts, play/play.ts, play/abilities.ts, turn/turn.ts, effects/run.ts, coins.test.ts, apps/client (Table.tsx, describe.ts) ; `content/import/encodings/*.json`, sets et rapport générés.
