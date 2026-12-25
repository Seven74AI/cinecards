Status: done

# Story 15.12: Règles de tour, cas particuliers et textes à préciser

As a Root, I want la liste des capacités restantes avec une question précise pour chacune, so that je décide de leur lecture.

## Acceptance Criteria
1. **Given** les 99 capacités restantes **When** la story se termine **Then** chacune est soit encodée, soit posée en question.
2. La simulation de 200 parties se termine sans boucle avec toutes les cartes.

## Tasks / Subtasks
- [x] Moteur : opérations de `docs/effect-dsl.md`, section « Story 15.12 ».
- [x] Encodage des 84 dernières cartes.
- [x] Boucle infinie corrigée : une carte n'est gratuite qu'une fois par tour (`freeUnder.used`).
- [x] Tests `last-mechanics.test.ts`, dont 6 avec les vraies cartes.
- [x] Lectures, page de retours, référence des effets.

## Dev Agent Record
### Completion Notes List
- Les 420 cartes sont jouables.
- Lectures : section « Story 15.12 » de `a-valider-par-root.md`.
