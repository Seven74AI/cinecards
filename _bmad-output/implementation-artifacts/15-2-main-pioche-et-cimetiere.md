Status: done

# Story 15.2: Main, pioche et cimetière

## Story
As a joueur, I want que les cartes agissent sur les mains, les pioches et les cimetières, So that les effets de vol,
d'échange et de retour fonctionnent.

## Acceptance Criteria
- **Given** une capacité qui prend une carte au hasard dans la main adverse, montre la main adverse, échange les mains
  ou les pioches, va chercher une carte nommée, ramène des cartes du cimetière sur la table ou en main, donne une carte
  à l'adversaire ou fait entrer la carte du dessus de la pioche **When** elle se résout **Then** le moteur déplace les
  cartes comme le dit le texte et le journal l'annonce.

## Tasks / Subtasks
- [x] Moteur : `stealFromHand`, `lookAtHand`, `swapHands`, `swapDecks`, `fetch`, `revive`, `giveTop`, `playTop`,
      `draw` `overLimit` ; `enterPlay` extrait de `playCard` ; `detach` / `summon` dans `effects/core.ts`.
- [x] Choix : le `pick` existant sert aussi pour la main adverse (`from: "enemyHand"`) et pour un retour sur la table
      (`to: "board"`) ; la phrase de la fenêtre s'adapte (« Prends… dans la main adverse », « Ramène… sur ta table »).
- [x] Événements `cardTaken`, `handsSwapped`, `decksSwapped` : journal, et carte masquée pour le joueur qui ne doit pas
      la voir (prise dans une pioche).
- [x] Tests `packages/engine/src/hand-deck.test.ts` ; référence `docs/effect-dsl.md`.
- [x] Encoder les cartes concernées ; lectures dans `a-valider-par-root.md`.
- [x] `pnpm typecheck`, `pnpm test`, e2e, simulation.

## Dev Notes
- **Compatibilité :** aucun message ne change. Un ancien client ignore les trois nouveaux événements (pas de ligne au
  journal) et affiche « Garde… » dans la fenêtre de choix ; il joue quand même.
- **Pas de nouvel écran :** regarder la main adverse réutilise la fenêtre de choix de cartes existante.
- Une carte ramenée du cimetière sur la table arrive comme avec `summonFrom` : sans coût et sans effet d'arrivée.
- Hors périmètre (restent en attente) : réorganiser ou regarder le dessus d'une pioche sans prendre, défausse choisie,
  l'adversaire qui montre ses pioches pendant plusieurs tours, ressusciter un sort pour qu'il se rejoue.

## Dev Agent Record
### Completion Notes List
- 30 capacités encodées (3 lots parallèles) ; 75 cartes jouables (61 avant), 501 capacités en attente.
- Ajouts venus des « presque » signalés par les lots : `lockDraw` (l'adversaire ne pioche pas à son prochain tour),
  `draw` `fill`, et plus de deux libellés pour un `chooseOne` (`labels`).
- Restent en attente : deux fenêtres de choix dans une même capacité (Eddie Vaillant, Le contrôle de maths), un effet
  après un retour choisi du cimetière (Princesse PeyPey), ressusciter un sort qui se rejoue (Les miracles de
  l'univers), regarder ou réordonner le dessus d'une pioche, laisser N cartes dans un échange de mains.
### File List
- Moteur : `types.ts`, `support.ts`, `effects/run.ts`, `effects/core.ts`, `play/play.ts`, `play/abilities.ts`,
  `turn/turn.ts`, `hand-deck.test.ts`. Client : `game/describe.ts`, `ui/Table.tsx`, `ui/CardSheet.tsx`.
  Serveur : `redact.ts`. `docs/effect-dsl.md`, `content/import/encodings/*.json`, sets et rapport générés.
