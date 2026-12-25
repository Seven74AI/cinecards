Status: done

# Story 15.7: Nouveaux déclencheurs et limites d'usage

As a joueur, I want des capacités qui réagissent à la mort d'une autre carte, au tour adverse, à une pioche, avec des limites, so that ces capacités fonctionnent.

## Acceptance Criteria
1. **Given** l'événement décrit **When** il se produit **Then** la capacité se déclenche une fois, dans l'ordre des déclencheurs existants.
2. Les mécaniques « presque possibles » relevées pendant la 15.6 (esquive, pioche adverse, copie de stats d'une carte à l'autre) sont jouables.
3. Les états et les clients plus anciens restent valides ; l'adversaire ne voit pas les cartes regardées.
4. Les capacités débloquées sont encodées ; chaque lecture est notée pour Root.

## Tasks / Subtasks
- [x] Déclencheurs `onDraw`, `onBodyDeath` ; la mort d'une autre carte, le tour adverse et les limites viennent de la 15.6.
- [x] Ops `reorder`, `fight`, `mark`, `pay`, `discardHand`, `regrow` ; passifs `dodge`, `miss`, `splash`, `ignoreEffects`, `pierce` ; statut `dodge` ; retour en main à prix ou stats réduits.
- [x] Client : phrases du choix de cartes (pioche adverse, ordre), libellés des options, icône « Esquive » (icône existante).
- [x] Tests `dodge-piles.test.ts`, référence `docs/effect-dsl.md`, encodage de 48 cartes.
- [x] `pnpm typecheck`, `pnpm test` (simulation comprise), e2e.

## Dev Notes
- « Quand une carte est soignée » : aucune carte restante n'en a besoin seule (Johny le mafieu demande aussi la prise de contrôle, 15.9) ; pas ajouté.
- `Pending.option.labels` est facultatif : un ancien client garde ses libellés. Le choix `to: "top"` marche aussi sur un ancien client (il renvoie l'ordre touché).

## Dev Agent Record
### Completion Notes List
- 605 tests unitaires, simulation comprise ; e2e 81 sur 81. Un premier passage avait donné 80 sur 81 : « a tap skips the spotlight », 715 ms au lieu de 500 sous charge ; 6 sur 6 seul, puis vert dans la suite complète.
- 214 cartes jouables (166 avant), 266 capacités en attente.
- Lectures : section « Story 15.7 » de `a-valider-par-root.md` ; 6 questions ajoutées à la page « Cartes à expliquer ».
