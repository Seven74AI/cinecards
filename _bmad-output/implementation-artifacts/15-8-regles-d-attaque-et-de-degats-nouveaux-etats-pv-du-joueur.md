Status: done

# Story 15.8: Règles d'attaque et de dégâts, nouveaux états, PV du joueur

As a joueur, I want la provocation, les interdictions d'attaquer, les réductions de dégâts par carte, le sommeil et les effets sur les PV du joueur, so that ces capacités fonctionnent.

## Acceptance Criteria
1. **Given** une telle capacité **When** une attaque est déclarée ou des dégâts sont infligés **Then** la règle s'applique et l'écran dit pourquoi une cible est interdite.
2. Les états et les clients plus anciens restent valides.
3. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Attaque : `taunt`, `untouchable`, `cannotAttack`, `guard` ; refus nommés (`TAUNTED`, `UNTOUCHABLE`, `CANNOT_ATTACK`, `ASLEEP`).
- [x] Dégâts : `convertDamage`, `lifesteal`, statut `hitsAtk` ; soins bloqués ou inversés (`healRule`).
- [x] États : `asleep`, `untouchable`.
- [x] Joueur : `damagePlayer`, `healPlayer`, `hitOwnPlayer`, événement `playerHealed`.
- [x] Tours et mains : `lockPlay`, `lockActions`, `limitBoard`, `extraTurn`.
- [x] Client : toucher une cible interdite affiche la raison ; textes, icônes existantes, soin affiché sur le portrait avec l'effet de soin déjà en jeu.
- [x] Tests `taunt-sleep.test.ts`, référence `docs/effect-dsl.md`, encodage de 37 cartes.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Tous les nouveaux champs d'état sont facultatifs. Un ancien client affiche le code brut des nouveaux refus et ignore l'événement `playerHealed` (ses PV se mettent à jour quand même).
- Une carte hors d'atteinte ne protège plus son joueur, sinon une carte seule et intouchable bloquerait toute attaque.
- Restent pour la 15.9 ou bloquées par une question : voler ou retirer un effet, renvoyer les dégâts à l'attaquant, « flics », « féminins », « du 8 ».

## Dev Agent Record
### Completion Notes List
- 658 tests unitaires, simulation comprise ; e2e 81 sur 81 du premier coup.
- 251 cartes jouables (214 avant), 224 capacités en attente.
- Lectures : section « Story 15.8 » de `a-valider-par-root.md` ; 7 questions ajoutées à la page « Cartes à expliquer ».
