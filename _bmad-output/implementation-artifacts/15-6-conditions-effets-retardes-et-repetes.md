Status: done

# Story 15.6: Conditions, effets retardés et répétés

As a joueur, I want que les cartes qui agissent « dans 2 tours », « tous les 3 tours », « une seule fois » ou « quand une carte meurt » fassent ce qui est écrit, so that elles soient jouables.

## Acceptance Criteria
1. Un effet peut se résoudre N tours plus tard, se répéter, durer un nombre de tours, être annulé si sa carte quitte la table.
2. Un effet peut attendre un événement (mort, attaque, carte posée), avec un filtre et des limites.
3. Une capacité déclenchée peut être limitée (un tour sur N, N fois, sous condition) ; les effets permanents acceptent une condition.
4. Les états de partie plus anciens restent valides ; rien de caché n'est révélé à l'adversaire.
5. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Moteur : ops `schedule`, `watch`, `take`, marqueurs `every`, `limit`, `when`, règles multiples `also`, cible `event`, montants `eventPct` / `previous`, conditions `inHand`, `anywhere`, `playerHpBelow`, `minCoins`, `not`, passifs avec `if` / `every`, statut `haste`.
- [x] Déclencheurs `onAllyDeath`, `onEnemyDeath`, `onDamaged`, `afterAttack`, `onAllyAttack`, `onEnemyAttack` (prévus en 15.7, nécessaires ici).
- [x] Corrigé en chemin : pioche adverse avec un nombre calculé, `previous` quand la cible est la carte elle-même, effets sur une carte qui a quitté la table, immunité aux sorts contre un effet retardé.
- [x] Tests `ongoing.test.ts`, référence `docs/effect-dsl.md`, encodage des cartes (4 lots parallèles).
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- `GameState.ongoing` (optionnel) porte les effets en attente. Rien ne les affiche sur la table : un affichage demanderait une maquette.
- Compatibilité : champs optionnels, nouveaux déclencheurs ignorés par un ancien client (il affiche le nom de la carte).

## Dev Agent Record
### Completion Notes List
- e2e : 81 sur 81. La couche de mise en avant ne reste pas bloquée (54 mesurées, 4,8 s au plus, processeur ralenti 8 fois compris).
- 166 cartes jouables (114 avant), 316 capacités en attente.
- Lectures et questions : section « Story 15.6 » de `a-valider-par-root.md`.
