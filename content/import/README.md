# Import des cartes papier de Root (story 9.1)

Les cartes de Root arrivent sous forme d'images (une image par carte finie). Elles deviennent des sets du jeu en
trois étapes, chacune dans son fichier. `content/sets/<set>.json` est **généré** : on ne le modifie jamais à la main.

| Étape | Fichier | Qui l'écrit |
|---|---|---|
| 1. Transcription : ce qui est imprimé, sans interprétation | `root/<dossier>.json` | lecture des images |
| 2. Découpage en sets : identifiant, préfixe des ids, titre, année, famille | `sets.json` | à la main |
| 3. Encodage : effets pour le moteur, PV / ATQ multiples, alias, citations « pas une carte » | `encodings/<set>.json` | à la main |
| Résultat | `../sets/<set>.json` et `rapport-import.md` | `pnpm import:cards` |

```bash
pnpm import:cards                    # régénère tous les sets et le rapport
pnpm import:cards --only die-hard    # un ou plusieurs sets, sans toucher au rapport
pnpm import:cards --check            # n'écrit rien ; échoue si un fichier généré n'est pas à jour
```

## Transcription (`root/*.json`)

Une entrée par image : `file`, `name`, `cost`, `hp`, `atk`, `element`, `family` (la case « Famille »), `border`
(couleur du bord), `footer` (mention du bas : « Carte rare »…), `note` (règle imprimée au-dessus des capacités),
`abilities` (`name` = réplique en gras, `icons` = nombre d'icônes, `subtitle`, `text`), `flavor`, `uncertain`
(doutes de lecture). Les fautes et la ponctuation de la carte sont gardées. Une valeur imprimée autrement qu'un
nombre (« 80+80 », « ? », « - ») vaut `null` et son détail est dans `uncertain`.

## Ce que fait l'import (`packages/cards/src/import.ts`)

- **Id** : préfixe du set + nom sans accents, sans la partie « a.k.a … » (`dh-hans-gruber`).
- **Catégorie** d'après la case « Famille » : sort, piège, fusion → sort ; terrain ; équipement ; sinon personnage.
- **Rôle** : le mot de la case « Famille », tel qu'imprimé.
- **Rareté** : mention du bas, sinon couleur du bord (orange, violet, bleu, gris), sinon coût (sorts et terrains :
  1-3 commune, 4-5 rare, 6-8 épique, 9 et plus légendaire).
- **Texte** : celui de Root, à la typographie près (guillemets droits → « », espaces). Le sous-titre en italique
  d'une capacité est placé devant son texte.
- Une réplique sans texte de règle est une ligne d'ambiance (aucun effet). Une règle imprimée au-dessus des
  capacités devient la capacité « Règle de la carte ».
- Un personnage ou un sort sans coût (« - ») ne se joue pas depuis la main : il reçoit une règle non traduite.
- Un personnage sans ATQ imprimée a 0 ATQ ; sans PV lisibles, 0 PV en attendant (liste « Valeurs à préciser »).
- Toute capacité sans encodage porte `{ "op": "unsupported" }` : sa carte reste hors des decks.

## Encodage (`encodings/<set>.json`)

```json
{
  "notACard": ["Die Hard"],
  "cards": {
    "dh-lieutenant-mcclane": {
      "aliases": ["McClane", "John-McClane"],
      "abilities": [{ "kind": "onPlay", "effects": [{ "op": "draw", "count": 1 }] }, null]
    },
    "el-kruger-squad": { "hp": [120, 120], "atk": [90, 90], "bodies": 2, "checked": true }
  }
}
```

`abilities[i]` vise la i-ème capacité de la transcription (`null` = inchangée) ; `note` et `arrival` visent les deux
« Règle de la carte » ajoutées par l'import ; `extra` ajoute des capacités. Le vocabulaire d'effets est décrit dans
`docs/effect-dsl.md`. Une capacité n'est encodée que si le moteur fait exactement ce que dit la carte.

## Rapport (`rapport-import.md`)

Par set : cartes, cartes jouables, capacités à traduire, valeurs à préciser, lectures à vérifier ; puis les noms cités
entre guillemets (alias, « pas une carte », sans carte trouvée) et les capacités traduites, pour relecture par Root.

## Illustrations (story 9.2)

```bash
pnpm import:art <dossier des images de Root> [<autre dossier>…] [--force]
```

Le dossier contient un sous-dossier par film, tel que Root l'a envoyé (`Willow/Airk.jpg`). L'outil découpe le cadre
de l'illustration de chaque carte, la réduit (480 px de large, WebP de 60 Ko au plus) et l'écrit dans
`content/art/<set>/<id de la carte>.webp` ; le jeu la trouve par ce nom. Les illustrations déjà présentes sont gardées
(`--force` pour les refaire) et les images introuvables sont listées. Les images d'origine restent hors du dépôt.
