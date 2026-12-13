Status: in-progress

# Story 9.1: Import des cartes de Root

## Story
As a Root, I want importer mes cartes depuis mon format, So that les ~500 cartes rejoignent le jeu.

**Constat (2026-12-13) :** Root a fourni ses cartes en deux envois WeTransfer : 420 images de cartes finies
(900 × 900 px, 410 JPG et 10 PNG), rangées en 35 dossiers (34 films ou thèmes, plus « Divers »). Le « format de
Root » est donc l'image de la carte : nom, coût, PV, ATQ, icône d'élément, case « Famille », capacités (réplique en
gras, texte de règle), bord coloré et mention de rareté. Les images ne sont pas versées au dépôt (160 Mo, choix de
Root) ; la story 9.2 en tirera les illustrations.

## Acceptance Criteria
1. **Given** les images de Root **When** l'import s'exécute **Then** un set JSON valide (`CardSetSchema`) existe par
   film dans `content/sets/`, avec les 420 cartes : nom, coût, PV, ATQ, élément, rôle (case « Famille »), rareté,
   catégorie, capacités (réplique, puissance, texte de Root tel qu'imprimé, à la typographie près).
2. Les capacités non traduites sont listées (`content/import/rapport-import.md`) ; une carte qui en a au moins une
   reste hors des decks (`unsupportedReason`), comme le prévoit l'architecture (ADR-005) : jamais d'effet joué de
   travers en silence.
3. Les capacités que le vocabulaire d'effets actuel exprime fidèlement sont traduites (`kind` + `effects`) ; les
   cartes entièrement traduites deviennent jouables et la simulation de 200 parties passe avec elles.
4. Rétrospective de l'epic 13 : le test des renvois couvre les sets importés. L'import liste les noms cités entre
   guillemets qui ne correspondent à aucune carte, avec la carte proposée et l'alias ajouté, ou « pas une carte » ;
   la liste va dans `a-valider-par-root.md`.
5. L'import se relance sans rien perdre : la transcription, la liste des sets et les encodages sont des fichiers
   séparés ; `content/sets/<set>.json` est toujours le résultat de `pnpm import:cards` (vérifié par un test).
6. Les 51 cartes du MVP et leurs tests ne changent pas. `pnpm typecheck`, `pnpm test`, e2e et simulation verts.

## Tasks / Subtasks
- [x] Télécharger et vérifier les deux envois (420 images, archives intègres), hors dépôt.
- [x] Transcrire les 420 cartes telles qu'imprimées : `content/import/root/<dossier>.json` (36 fichiers, `RawFile`),
      avec les doutes de lecture notés carte par carte (`uncertain`).
- [x] `packages/cards/src/import.ts` (pur, testé) : `importSet(config, transcriptions, encodages)` → set + listes
      (capacités à traduire, valeurs à préciser, lectures à vérifier, encodages orphelins).
- [x] `content/import/sets.json` : 35 sets (identifiant, préfixe d'id à 2 lettres, titre, année, famille, sources).
- [x] `scripts/import-cards.mjs` + `pnpm import:cards` (`--check` pour vérifier sans écrire) : écrit les sets et le rapport.
- [x] Schéma : icônes d'élément `leaf`, `flame`, `drop` (présentes sur les cartes de Root), icône et couleur côté client.
- [x] Tests : `import.test.ts` (règles d'import, 420 cartes valides, sets à jour) ; catalogue `MVP` des tests du moteur
      limité aux 4 sets du MVP, `ALL` pour la simulation ; test des cartes importées (encodage connu ou en attente).
- [ ] `docs/effect-dsl.md` : référence du vocabulaire d'effets pour les encodeurs.
- [ ] Encodages par set (`content/import/encodings/<set>.json`) : PV / ATQ des cartes à plusieurs corps, alias,
      capacités exprimables aujourd'hui, citations « pas une carte ».
- [ ] Test des renvois étendu aux sets importés (`richtext.test.ts`) ; alias cités entre guillemets reconnus.
- [ ] Rapport, `a-valider-par-root.md`, GDD (`[ASSUMPTION]`), `content/sets/README.md`, `sprint-status.yaml`.
- [ ] `pnpm typecheck`, `pnpm test`, simulation, e2e.

## Dev Notes
- **Trois sources, un résultat.** `content/import/root/*.json` = ce qui est imprimé, sans interprétation.
  `content/import/sets.json` = découpage en sets. `content/import/encodings/<set>.json` = ce qu'une personne ajoute
  (effets, PV multiples, alias, `notACard`). `content/sets/<set>.json` est généré : ne jamais le modifier à la main.
- **Règles d'import** (`import.ts`) : id = préfixe du set + nom sans accents (la partie avant « a.k.a ») ;
  catégorie d'après la case « Famille » (sort, piège, fusion → sort ; terrain ; équipement ; sinon personnage) ;
  rareté d'après la mention du bas, puis la couleur du bord, puis le coût (sorts et terrains) ; guillemets droits →
  « » pour que les renvois fonctionnent ; une réplique sans texte de règle est une ligne d'ambiance (`flavor`) ;
  une règle imprimée au-dessus des capacités devient la capacité « Règle de la carte » ; un personnage ou un sort
  sans coût (« - ») reçoit une règle non traduite qui le garde hors des decks.
- **Ne pas inventer.** Une capacité n'est traduite que si les opérations connues du moteur (`KNOWN_OPS`) la rendent
  fidèlement ; sinon elle garde `{ "op": "unsupported" }`. Les nouvelles mécaniques (cartes face cachée, contre-sorts,
  transformations, fusions, sommeil…) feront l'objet de stories à proposer à Root.
- **Le client charge tout `content/sets/*.json`** (`catalog.ts`) mais ne propose que `PLAYABLE` (deck commun, decks
  construits, « Voir les cartes ») : les cartes en attente ne changent pas les parties.
- **Protocole** : aucun message ne change. Les ids de cartes s'ajoutent ; un ancien client ouvert pendant le déploiement
  ne connaît pas les nouvelles cartes jouables — même cas que tout ajout de cartes.
- **Tests du moteur** : `MVP` (scenario.ts) reste les 51 cartes d'origine ; `ALL` = tout le catalogue.

### References
- `_bmad-output/planning-artifacts/epics.md` (story 9.1), `_bmad-output/game-architecture.md` (P1, ADR-005),
  `_bmad-output/implementation-artifacts/epic-13-retro-2026-11-23.md` (action 4), GDD (types de cartes, mots-clés).

## Dev Agent Record
### Completion Notes List
### File List
