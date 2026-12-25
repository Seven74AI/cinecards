Status: in-progress

# Story 9.3: Options de familles

As a joueur, I want choisir les films inclus dans le deck, so that on fasse des parties thématiques.

## Acceptance Criteria
1. **Given** la création de salle **When** je coche des familles **Then** le deck ne contient que ces familles.

## Tasks / Subtasks
- [x] Moteur : `films.ts` (`filmCardIds`, 40 cartes au moins) et ses tests.
- [x] Protocole et serveur : option `films`, reprise dans le message `lobby` ; un choix invalide revient à tous les films. Un ancien client n'envoie rien et joue avec tout.
- [x] Partie locale : option `cardIds`.
- [x] Maquettes : `docs/design/film-choice/`.
- [ ] Choix de Root (A ou B).
- [ ] Écran d'accueil et salle d'attente, e2e.
