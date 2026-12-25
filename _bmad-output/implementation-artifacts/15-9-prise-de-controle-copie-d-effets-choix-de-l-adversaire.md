Status: done

# Story 15.9: Prise de contrôle, copie d'effets, choix de l'adversaire

As a joueur, I want prendre le contrôle d'une carte, copier ou voler ses effets, et laisser l'adversaire choisir, so that ces capacités fonctionnent.

## Acceptance Criteria
1. **Given** une telle capacité **When** elle se résout **Then** la carte change de côté ou de texte pour la durée dite, et l'adversaire reçoit son choix.
2. Une carte empruntée revient à son joueur (table, main ou cimetière).
3. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Contrôle : `control` (définitif ou N tours), `sendOver` / `goHome`, `swapSides`, condition `lent`, tueur connu à la mort.
- [x] Capacités : `loseEffects`, `copyEffects`, `giveEffect` ; `liveCard` donne la carte telle qu'elle est maintenant (moteur et fiche).
- [x] Choix : `pickCards` (suite de la capacité après la réponse), `chooseOne` avec `who: "opponent"`, `give`, `discardCards`, `handToBoard`, `returnToDeck`.
- [x] Mots de groupe : `content/tags.json` (féminin, masculin, flic, fantôme, Nellwin, « du 8 », véhicule), filtre `tag` / `notTag`.
- [x] Tests `control.test.ts`, référence `docs/effect-dsl.md`, encodage de 38 cartes.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Un changement de côté réutilise l'événement `summoned` (`from: "enemyBoard"`) et son animation : rien de nouveau à l'écran.
- Une capacité perdue garde sa place dans la liste (`flavor`), les indices ne bougent pas ; une capacité en file qui n'existe plus est ignorée.
- `e2e/target-prompt.spec.ts` échouait par moments depuis la 15.4 : l'écran « Je suis prêt·e » s'ouvrait juste après la vérification du test. Le test y répond maintenant dès qu'il apparaît ; le jeu n'était pas en cause.

## Dev Agent Record
### Completion Notes List
- 289 cartes jouables (251 avant), 177 capacités en attente.
- Lectures : section « Story 15.9 » de `a-valider-par-root.md`.
