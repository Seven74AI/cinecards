Status: done

# Story 9.2: Illustrations

## Story
As a Root, I want associer mes images aux cartes, So that chaque carte ait son visuel.

**Constat :** les images de Root sont les cartes finies (900 × 900 px, un seul gabarit). L'illustration occupe le même
rectangle sur toutes : (185, 95) → (721, 406). Les images sources ne sont pas dans le dépôt (choix de Root) ; seules
les illustrations découpées y entrent.

## Acceptance Criteria
- **Given** un dossier d'images **When** je lance l'outil **Then** les images sont optimisées (WebP ≤ 60 Ko) et liées ;
  à défaut, l'emblème est utilisé.

## Tasks / Subtasks
- [x] `importSet` rend `scans` : id de carte → image d'origine (« Willow/Airk.jpg »).
- [x] `scripts/import-art.mjs` + `pnpm import:art <dossier>… [--force]` : découpe le cadre de l'illustration, réduit à
      480 px de large, WebP en baissant la qualité jusqu'à 60 Ko au plus, écrit `content/art/<set>/<id>.webp`.
      Les images déjà présentes sont gardées sauf `--force` ; les images introuvables sont listées.
- [x] Client : `cardArt` cherche `<set>/<id>.webp` avant `.jpg` ; sans image, l'emblème du set (inchangé).
- [x] Les 420 illustrations produites (6,4 Mo au total, la plus lourde 49 Ko) et vérifiées à l'œil (planche de 48
      découpes, carte en main et fiche en partie).
- [x] Test : chaque carte importée a son illustration de 60 Ko au plus (`import.test.ts`).
- [x] `pnpm typecheck`, `pnpm test`, e2e.

## Dev Notes
- Le lien se fait par le nom du fichier (`content/art/<set>/<id>.webp`), comme pour Matrix : pas de champ `image`
  dans les sets générés, donc rien à régénérer côté cartes.
- Le cadre est exprimé en fractions de l'image : un scan d'une autre taille au même gabarit fonctionne.
- `sharp` est une dépendance de développement de la racine ; l'image Docker n'installe que serveur et client et n'en
  a pas besoin (les illustrations sont déjà dans `content/art`).
- Les 35 sets importés n'ont pas d'emblème : une future carte sans image s'afficherait sans illustration. Aucune
  carte n'est dans ce cas aujourd'hui.

## Dev Agent Record
### Completion Notes List
- 420 illustrations écrites, aucune image introuvable. Dans le jeu, l'illustration est recadrée au format de la carte
  comme celles de Matrix (rien de changé à l'affichage).
### File List
- Créés : `scripts/import-art.mjs`, `content/art/<35 sets>/*.webp` (420).
- Modifiés : `packages/cards/src/import.ts`, `import.test.ts`, `apps/client/src/game/catalog.ts`, `package.json`,
  `pnpm-lock.yaml`, `content/import/README.md`, `sprint-status.yaml`.
