Status: done

# Story 15.11: Cartes face cachée, pièges et contre-sorts

As a joueur, I want poser des cartes face cachée qui réagissent au jeu adverse, so that les pièges et les contre-sorts fonctionnent sans être devinés.

## Acceptance Criteria
1. **Given** une carte posée face cachée **When** sa condition est remplie **Then** elle se dévoile et agit avant les effets de la carte adverse.
2. L'adversaire ne reçoit jamais l'identité d'une carte face cachée, ni dans l'état ni dans les événements.
3. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Moteur : `faceDown`, `trap`, `counterPlay`, `hijack`, `putPlay`, `nextFaceDown`, `invertDamage`, déclencheur `beforeEnemyAttack`.
- [x] Secret : `hidden.ts`, vues du serveur, bot et partie sur un seul appareil.
- [x] Compatibilité : option `faceDown` à l'entrée en salle ; un ancien client reçoit la vraie carte (à retirer après une version).
- [x] Client : dos de carte, œil sur ses propres cartes, journal, scène `?scene=cachee`.
- [x] Tests `traps.test.ts` et `server.test.ts`, référence `docs/effect-dsl.md`, encodage de 16 cartes.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Le dos existant est réutilisé. **À montrer à Root (maquette)** : apparence définitive des cartes face cachée et du moment où elles se dévoilent.
- Restent pour 15.12 : Johny le mafieu, L'œil de Sauron, le requin des sables.

## Dev Agent Record
### Completion Notes List
- 336 cartes jouables (320 avant), 99 capacités en attente.
- Lectures : section « Story 15.11 » de `a-valider-par-root.md`.
