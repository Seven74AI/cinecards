Status: done

# Story 15.13: Orthographe des cartes

As a joueur, I want des cartes sans fautes, so that les textes se lisent bien et que les règles soient claires.

## Acceptance Criteria
1. Toutes les cartes sont relues : noms, répliques, règles, textes d'ambiance.
2. La transcription (`content/import/root`) reste telle qu'imprimée ; chaque correction est relisible.
3. Aucun effet, chiffre ni sens de règle ne change.
4. Les cas douteux sont posés en question sur la page « Cartes à expliquer ».

## Tasks / Subtasks
- [x] `content/import/corrections/<set>.json` : id de la carte → texte imprimé → texte corrigé, appliqué par `importSet`.
- [x] Un nom corrigé garde l'ancien en alias ; l'identifiant de la carte ne change pas.
- [x] L'import échoue si une correction ne correspond à aucun texte ; tests dans `import.test.ts`.
- [x] Relecture des 471 cartes, puis second passage avec un dictionnaire français.

## Dev Notes
- Les 4 sets d'origine (Matrix, Sacré Graal, Hot Shots, White Chicks) n'avaient rien à corriger.
- Les accents joués (« Bonzour », « virghise ») et l'oral (« j'vous », « y'a ») sont gardés.

## Dev Agent Record
### Completion Notes List
- 962 textes corrigés sur 402 cartes ; comparaison avant/après : aucun effet, aucune valeur, aucun chiffre changé.
- 11 questions ajoutées à la page. Lectures : section « Story 15.13 » de `a-valider-par-root.md`.
