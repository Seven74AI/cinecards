Status: done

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
- [x] `docs/effect-dsl.md` : référence du vocabulaire d'effets pour les encodeurs.
- [x] Encodages par set (`content/import/encodings/<set>.json`) : PV / ATQ des cartes à plusieurs corps, alias,
      capacités exprimables aujourd'hui, citations « pas une carte ».
- [x] Test des renvois étendu aux sets importés (`richtext.test.ts`) ; alias cités entre guillemets reconnus.
- [x] Rapport, `a-valider-par-root.md`, GDD (`[ASSUMPTION]`), `content/sets/README.md`, `sprint-status.yaml`.
- [x] `pnpm typecheck`, `pnpm test`, simulation, e2e.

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
- 420 cartes importées en 35 sets ; 47 jouables, 583 capacités en attente de traduction (cartes hors des decks),
  25 valeurs à préciser, 354 doutes de lecture. Tout est listé dans `content/import/rapport-import.md`.
- Encodage en 10 lots parallèles, à partir de `docs/effect-dsl.md` ; `--only <set>` ajouté à l'import pour que des
  lots simultanés ne réécrivent pas les sets des autres.
- Piège trouvé : une opération réservée aux passifs placée dans un effet d'arrivée passe le contrôle de support mais
  lève une erreur en partie. `packages/engine/src/imported.test.ts` joue chaque carte importée jouable sur une table
  chargée (3 graines, puis 6 tours de bot).
- Les renvois acceptent maintenant un alias cité entre guillemets quand une seule carte le porte ; « Le Lazar » et
  « Le Lazer » de l'E.M.P ouvrent les cartes de Root.
- Décisions à valider : section « Story 9.1 » de `a-valider-par-root.md` ; `[ASSUMPTION]` ajoutée au GDD et à son index.
- e2e : trois tests de decks supposaient 51 cartes jouables (`decks.spec.ts`, `constructed.spec.ts`) ; ils ne dépendent plus de la taille du catalogue. Suite complète : 81 tests verts (`play-draw` a expiré une fois sur une exécution chargée, 3 passages verts seul).
- Les images sources ne sont pas dans le dépôt (demande de Root).
- Suite : stories à proposer pour les mécaniques absentes du moteur (liste dans `a-valider-par-root.md`).
### File List
- Créés : `packages/cards/src/import.ts`, `packages/cards/src/import.test.ts`, `scripts/import-cards.mjs`,
  `content/import/` (`root/*.json`, `sets.json`, `encodings/*.json`, `rapport-import.md`, `README.md`),
  `content/sets/<35 sets importés>.json`, `docs/effect-dsl.md`, `packages/engine/src/imported.test.ts`.
- Modifiés : `packages/cards/src/index.ts`, `schema.ts`, `parse.test.ts` ; `packages/engine/src/scenario.ts`,
  `engine.test.ts`, `simulate.test.ts`, `cards.test.ts` ; `apps/client/src/game/richtext.ts`, `richtext.test.ts`,
  `apps/client/src/ui/Icon.tsx`, `apps/client/src/styles/sheet.css` ; `package.json` ; `content/sets/README.md` ;
  GDD, `a-valider-par-root.md`, `sprint-status.yaml`.
