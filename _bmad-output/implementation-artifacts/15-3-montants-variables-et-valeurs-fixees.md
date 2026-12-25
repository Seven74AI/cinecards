Status: done

# Story 15.3: Montants variables et valeurs fixées

## Story
As a joueur, I want que les effets « par carte », « le double », « la moitié », « passe à X » fonctionnent, So that
les cartes de Root qui calculent leurs valeurs soient jouables.

## Acceptance Criteria
- **Given** une capacité dont le montant dépend de la table, d'une main, d'un cimetière, d'un dé ou d'une stat
  **When** elle se résout **Then** le moteur calcule la valeur à ce moment-là, arrondie à la dizaine.
- **Given** une capacité qui double, divise, fixe, inverse ou vole des stats **When** elle se résout **Then** la carte
  affiche les nouvelles valeurs et l'origine du changement (bonus / malus, story 13.3).

## Tasks / Subtasks
- [x] Nombres calculés (`{n, per}`, `{roll}`, `{pct, stat, of}`) acceptés par `modify`, `damage`, `damageEnemies`,
      `heal`, `draw`, `coins`, `setStats`.
- [x] Ops `scale`, `setStats`, `swapStats`, `drain` ; `copyStats` `from` / `only` ; `attackBonusVs` `multiplier`.
- [x] Filtres (début de la story 15.4, nécessaires ici) : `rarity`, `notRarity`, `category`, `element`, `notIds`,
      `minCost`, `maxCost`, `wounded`, `minHp`, `maxHp`, `minAtk`, `maxAtk`, listes pour `set` et `role` ; filtre sur
      `attacker` / `defender`.
- [x] Tests `packages/engine/src/amounts.test.ts` ; référence `docs/effect-dsl.md`.
- [x] Encodage des cartes (4 lots parallèles) ; lectures dans `a-valider-par-root.md`.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- Tout passe par des modificateurs permanents (`modifiers`), donc l'affichage des bonus et malus et de leur origine
  fonctionne sans changement côté client. Aucun message ni événement nouveau : rien à faire pour la compatibilité.
- Un nombre calculé est figé quand l'effet se résout ; un bonus qui suit la table en continu reste une `aura` à valeur
  fixe.
- Restent pour plus tard (signalés par les lots) : `attackBonusVs` pour tous les alliés ou un tour sur deux, condition
  « carte présente / au cimetière » sur un effet ponctuel, `drain` en pourcentage ou vers une carte choisie, stats par
  corps sur les cartes à deux corps, effet « jusqu'à la fin de ce tour » sur une carte adverse, cible « la plus forte /
  la plus faible », deux fenêtres de choix dans une capacité.

## Dev Agent Record
### Completion Notes List
- 57 capacités encodées ; 96 cartes jouables (75 avant), 445 capacités en attente.
### File List
- `packages/engine/src/ctx.ts`, `effects/run.ts`, `effects/targets.ts`, `combat/combat.ts`, `support.ts`,
  `amounts.test.ts`, `docs/effect-dsl.md`, `content/import/encodings/*.json`, sets et rapport générés.
