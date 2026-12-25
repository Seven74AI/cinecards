# CineCards effect language (card DSL) — reference

How to encode a card's rules text as `kind` + `effects` JSON in `content/sets/*.json`.
Everything here was checked against the engine code (`packages/engine/src`), not against the
architecture document. **15 ability kinds, 51 ops.** If a card needs something that is not on this
page, do not invent a parameter: mark the ability unsupported (§1.3).

Contents: 1 Card shape · 2 Ability kinds · 3 Targets · 4 Durations and statuses · 5 Ops (executable) ·
6 Ops (passive and reaction) · 7 Dice, cycles, multi-body · 8 French cookbook · 9 Not expressible today

---

## 1. Card and ability shape

### 1.1 Set file

```json
{ "id": "matrix", "title": "Matrix", "year": 1999, "family": "Matrix", "source": "optional", "cards": [ … ] }
```

`id` matches `^[a-z0-9-]+$`. It is the value used by every `filter.set` (cards repeat it in `set`).

### 1.2 Card

| Field | Type | Notes |
|---|---|---|
| `id` | string | `^[a-z]{2}-[a-z0-9-]+$` (`mx-neo`). Unique across all sets. Used by `ids`, `ifAlly`, `allyOnBoard`… |
| `set` | string | The set id. `filter.set` compares with this, exactly. |
| `name` | string | French display name. |
| `aliases` | string[]? | Short names other card texts use ("Arthur"). Display only (links in texts); the engine never reads it. |
| `rarity` | `common` \| `rare` \| `epic` \| `legendary` | Display only. |
| `category` | `character` \| `spell` \| `equipment` \| `terrain` | Decides the zone, see below. |
| `role` | string | Free text (`héros`, `guerrier`, `soutien`, `traqueur`, `boss`, `boss/traqueur`, `sort`, `terrain`, `équipement`). `filter.role` is a **substring** test on it. |
| `cost` | int ≥ 0 \| null | `null` plays for 0 coins. |
| `hp`, `atk` | int ≥ 0, or int[] (multi-body), or null | Required for characters, must be `null` for every other category. |
| `element` | `bolt` \| `star` \| `fist` \| `eye`? | Display only. |
| `abilities` | Ability[] | May be empty. |
| `flavor` | string? | Display only. |
| `image` | string \| null | |
| `choice` | `"exclusive"`? | Declarative flag for spells with two `choice` abilities. **The engine does not read it**; the behaviour comes from the abilities' `kind: "choice"`. |
| `bodies` | int ≥ 2? | Informative. The engine uses the length of the `hp` / `atk` arrays (§7.3). |

Category → what happens when the card is played:

| Category | Zone | Lifetime | Notes |
|---|---|---|---|
| `character` | one of 10 character slots | until destroyed / returned | Cannot attack the turn it arrives (unless `haste`). |
| `terrain` | one of 5 terrain slots | permanent | No terrain replacement rule: needs a free slot. |
| `equipment` | one of 5 spell slots | **permanent, not attached to any character** | Its `active` / `choice` / `onPlay` abilities fire once on arrival, as spell effects. Its passives then apply like a terrain's. |
| `spell` | none | goes to the graveyard, then its effects resolve | Its passives never apply. `target: "self"` is meaningless. |

Effects of `spell` and `equipment` cards count as **spell effects** (`fromSpell`): enemy cards with spell
immunity cannot be targeted by them (§3.4).

### 1.3 Ability

```json
{ "name": "Ni !", "power": { "icon": "bolt", "count": 2 }, "kind": "attack",
  "text": "Attaque spéciale : réduit au silence un personnage adverse pendant 1 tour.",
  "filter": { "set": "matrix" },
  "effects": [ { "op": "status", "target": "chosenEnemy", "status": "silence", "turns": 1 } ] }
```

| Field | Notes |
|---|---|
| `name` | The movie quote. Shown in the journal and as the label of modifiers. |
| `power` | `{ icon: bolt\|star\|fist\|eye, count: 1..4 }`. Indicative only, no rule effect. |
| `kind` | See §2. Any string loads; unknown kinds make the card unsupported. |
| `text` | French rules text. Conventions (tested on the four original sets; the client strips these words because the trigger tag already shows them): an `onPlay` text on a non-spell starts with `À l'arrivée`; an `attack` text starts with `Attaque spéciale` followed by a space, `,` or `:`. Encoding a card does not require rewriting its text. |
| `filter` | Only read for `onAllyPlayed` / `onEnemyPlayed` (§2.3). |
| `effects` | List of `{ "op": …, …params }`, run in order. Required (non-empty) for every kind except `flavor`. |

**`unsupportedReason(card)`** returns a reason (the card is then excluded from decks and games) when, for any ability:

1. `kind` is not one of the 15 known kinds;
2. the kind is not `flavor` and `effects` is missing or empty;
3. any effect, at any depth, has `op: "unsupported"` or an op outside `KNOWN_OPS`. Depth = the nested
   lists `effects`, `else`, `branches[].effects`, `options[][]`.

To mark an ability the engine cannot do, write
`"effects": [ { "op": "unsupported", "note": "what is missing" } ]` (extra keys are allowed by the schema;
imported cards waiting for an encoding carry `"note": "À traduire"`). One such ability makes the whole
card unplayable. `cards.test.ts` requires the four original sets (`matrix`, `holy-grail`, `hot-shots`,
`white-chicks`) to be fully supported; in every other set the only accepted failure is
"is marked unsupported": an unknown op or kind, or an empty `effects`, fails the test.

**What the check does NOT do** (so mistakes are silent or fatal):

- It does not validate parameters, target names, status names or filter keys. An unknown parameter is ignored; an unknown `target` selects nothing.
- It does not check that an op fits its kind. **A passive/reaction op (§6) placed in an executed ability (onPlay, attack, spell…) passes the check and then throws `unknown effect op` at runtime.** An executable op (§5) placed at the top level of a `passive` ability is never run.

Engine limits: at most 50 effects are executed per player action (then the chain stops with a journal
line). There is no "once per chain" guard per ability.

---

## 2. Ability kinds

23 kinds: 21 triggers plus `passive` and `flavor`.

| Kind | French label | Fires | Who chooses targets, when |
|---|---|---|---|
| `onPlay` | À l'arrivée | When the card is played from hand (any category) | Its controller, right after the card lands |
| `active` | Effet / Activée | Spell, equipment: on play. Card on the table: used by the player | Controller |
| `choice` | Effet / Au choix | Spell, equipment: one of the `choice` abilities, picked when played | Controller |
| `attack` | Attaque spéciale | Used by the player instead of the normal attack | Controller |
| `onAllyPlayed` | Quand vous posez une carte | Controller plays another card from hand | Controller |
| `onEnemyPlayed` | Quand l'adversaire pose une carte | Opponent plays a card from hand | Controller (during the opponent's turn) |
| `onDeath` | À la mort | The card is destroyed | Its owner, even outside their turn |
| `startOfTurn` | Début de votre tour | Start of each of the controller's turns, after the draw | Controller |
| `endOfTurn` | Fin de votre tour | Controller ends the turn, before the turn passes | Controller |
| `onAttack` | Quand il attaque | Inside each strike this character makes, before damage | **No chosen targets possible** |
| `onAttacked` | Quand il est attaqué | Inside each enemy strike on this character, before damage | **No chosen targets possible** |
| `onKill` | Quand il détruit une carte | Its strike destroyed the defender | Controller |
| `onAllyDeath` / `onEnemyDeath` | Quand une de vos cartes / une carte adverse meurt | Another card of that side is destroyed (any zone). `filter` reads the dead card; target `event` = the dead card | Controller |
| `onDamaged` | Quand il subit des dégâts | After each damage of 1 or more on this character (strike, riposte, effect, poison), if it survives. `{ "eventPct": 50 }` = half of that damage; target `event` = the card that dealt it | Controller |
| `afterAttack` | Après chaque attaque | After the damage of each strike this character makes, if it is still there. Target `defender` = the card attacked | Controller |
| `onAllyAttack` / `onEnemyAttack` | Quand une autre de vos cartes / une carte adverse attaque | After the strike of another ally / of an enemy. `filter` reads the attacker; targets `event` = the attacker, `defender` = the card attacked | Controller |
| `onDraw` | Quand vous piochez | Its player draws a card (start of turn or `draw`); not a burned or stolen card. Target `event` = the card drawn. Comes after the `startOfTurn` abilities (story 15.7) | Controller |
| `onBodyDeath` | Quand l'un d'eux meurt | One body of this multi-body card dies and another is alive (story 15.7). On a card with this kind, only `regrow` brings a body back | Controller |
| `reaction` | Réaction | Three special ops only (§2.6) | Counter-attack target only |
| `passive` | Passif | Continuous while on the table and not silenced | — |
| `flavor` | Ambiance | Never. No `effects` needed | — |

Rules common to triggered kinds (all but `passive`, `flavor`, `reaction`, `onAttack`, `onAttacked`):

- Triggered abilities are queued and resolved one at a time, in board order. Deaths and the winner are checked after each.
- **Chosen targets are asked at trigger time, before any dice of the same ability.** All requests of the ability are asked in one prompt (all dice branches included). If no request has any legal option, there is no prompt and the ability resolves with no chosen target (effects with other targets still run).
- "Choose N" means **0 to N** (§3.3). The game never completes a choice at random. On timeout the player gets the fewest targets allowed, option 0, and the first cards of a pick.
- The opponent never chooses anything for your ability.
- Board triggers (`onAllyPlayed`, `onEnemyPlayed`, `startOfTurn`, `endOfTurn`, `onKill`) are dropped if their card left the table or is silenced when they resolve. A silenced card triggers nothing at all (its `onDeath` included).

### 2.1 `onPlay`

Fires each time the card is played from hand (again after a return to hand). **Does not fire when the
card is brought by `summonFrom`.** Valid on every category; on a spell it is the same as `active`.
Sets convention: spells use `active`, everything else uses `onPlay`.

### 2.2 `active`, `attack`, `choice` — abilities the player uses

| | `attack` | `active` (card on the table) | `choice` (card on the table) |
|---|---|---|---|
| Who | characters | engine: any card; **client UI: characters only** | same as `active` |
| Needs | everything a normal attack needs: not `stunned`, not the arrival turn (unless `haste`), an attack left | nothing (usable the turn it arrives, even stunned) | nothing |
| Uses | one attack of the turn (`attacksUsed + 1`) | — | — |
| Default limit | once per turn | once per placement (resets when the card leaves the table) | once per placement, **each `choice` ability separately (no exclusivity)** |
| Silenced | refused | refused | refused |

- An `attack` ability is **not a strike**: no attack damage, no riposte, no `onAttack` / `onAttacked` / `onKill`, no `haste.selfDamage`. It only runs its effects.
- **Convention (GDD, tested on the four original sets): characters do not use `active` or `choice`.** Use `onPlay` for one-shot effects and `attack` for repeatable ones. (Only `hs-topper` keeps a legacy `active`.) For "au choix" on a character, use one ability with `chooseOne` (§5).
- **Terrains and equipment: use `onPlay`, not `active`, for the arrival effect.** An equipment's `active` resolves on arrival and the engine would then also accept it once more as an ability used from the table (the bot does this; the client does not offer it).
- Limit markers, written as the first effects of the ability (they do nothing when run):

| Marker | JSON | Meaning |
|---|---|---|
| Cooldown | `{ "op": "cooldown", "every": 2 }` | Usable when never used since it arrived, then again once `every` of the controller's turns have passed since the last use (`every` default 2). Used on turn 4 → next on turn 6. Replaces the default limit. |
| Once per game | `{ "op": "oncePerGame" }` | Once per game per player for this card id and ability (survives a return to hand). |

  Do not put both markers in one ability (`cooldown` wins and `oncePerGame` is then not enforced).
  The markers only limit `attack` / `active` / `choice` abilities used from the table; they do nothing on triggered kinds.

On **spells and equipment**: every `active` ability resolves on play. If the card has `choice` abilities,
exactly one resolves: the player picks it when playing the card (index among the `choice` abilities; the
client asks when there are two or more). Example, card with `"choice": "exclusive"`:

```json
{ "kind": "choice", "text": "Octroyez +100 PV / +100 ATQ à une de vos cartes.",
  "effects": [ { "op": "modify", "target": "chosenAlly", "atk": 100, "hp": 100 } ] },
{ "kind": "choice", "text": "Choisissez une carte adverse : −80 PV / −80 ATQ.",
  "effects": [ { "op": "modify", "target": "chosenEnemy", "atk": -80, "hp": -80 } ] }
```

A spell can always be played, even with no legal target (the effect then does nothing).

### 2.3 `onAllyPlayed` / `onEnemyPlayed` and `filter`

Fires for a card on the table (any zone) when **another** card is played from hand by its controller /
by the opponent. Every category counts, instant spells included. Not for itself, not for `summonFrom`.
It resolves after the played card's own arrival effects.

`filter` (ability field) restricts the **played** card. All keys given must match:

| Key | Test |
|---|---|
| `set` | played card's `set` equals it |
| `category` | played card's `category` equals it (`"spell"` = "quand vous jouez un sort") |
| `role` | played card's `role` **contains** it |
| `ids` | played card's `id` is in the list |

```json
{ "kind": "onAllyPlayed", "filter": { "set": "matrix", "category": "character" },
  "effects": [ { "op": "modify", "target": "self", "atk": 10 } ] }
```

Target `event` is the played card (story 15.6). The filter accepts every printed key of §3.2, on all kinds that have an event card.

### 2.4 `onDeath`

Fires when the card is destroyed: 0 HP (after death prevention failed), or `destroy`, `destroyWhere`,
`duel`, `destroyAttacker`. Works for terrains and equipment too. **Not** when returned to hand, and not
if the card was silenced. The card is already in the graveyard when the effects run: do not use
`target: "self"`, `otherAllies` still means "my characters on the table".

### 2.5 `startOfTurn`, `endOfTurn`, `onAttack`, `onAttacked`, `onKill`

- `startOfTurn`: order at the start of a turn is income → poison → `cycleAtkDouble` → passive `startOfTurn` ops → deaths → draw → `startOfTurn` abilities.
- `endOfTurn`: resolves before timers count down, so a `turns: 1` effect it puts on one of your own cards ends immediately. Only the controller's own turn ends trigger it. There is no "start/end of the opponent's turn" trigger.
- `onAttack`: fires on normal attacks and counter-attacks. Context targets: `attacker` (itself), `defender` (the card attacked; none when attacking the player). If the attacker or the defender leaves the table, the strike stops. `cancelAttack` has **no effect** here.
- `onAttacked`: fires only for strikes by enemy characters (not for effect damage). Context targets: `attacker`, `defender` (itself). `cancelAttack` cancels all damage of the strike, both ways; the attacker's attack stays spent. If either card leaves the table, the strike stops.
- In `onAttack` / `onAttacked`: no prompt exists, so `chosen*` targets select nothing, `chooseOne` takes option 0; do not use `lookAndPick`. Dice are fine.
- `onKill`: this character's strike (attack or counter-attack) sent the defender to the graveyard and the attacker is still on the table. Not for kills by effects or attack abilities, not for kills by its riposte, not if the victim was saved (`surviveDeath`, `cancelDeath`, `returnOnDeath`).

### 2.5b Limits, several rules in one ability, delayed effects (story 15.6)

Markers for **triggered** kinds (written first in the ability; no prompt is shown when they refuse):

| Marker | Meaning |
|---|---|
| `{ "op": "every", "turns": 3 }` | "tous les 3 tours", "1/3 tours": only on the 3rd, 6th… turn after the card arrived |
| `{ "op": "limit", "times": 1 }` | "usage unique", "la première fois": N times while the card stays on the table; with `"per": "turn"`, N times per turn |
| `{ "op": "when", "cond": {…} }` | fires only when the condition holds (same keys as `if`) |

`also`: one printed ability that holds several rules with different triggers. The encoding entry takes
`"also": [ { "kind": …, "filter": …, "effects": […] } ]` next to its own `kind` / `effects`. Do not put `chooseOne` in `also`.
```json
"text": "Vous avez la charge et étourdissez votre cible 2 tours (usage unique).",
"kind": "passive", "effects": [ { "op": "haste" } ],
"also": [ { "kind": "onAttack", "effects": [ { "op": "limit", "times": 1 }, { "op": "status", "target": "defender", "status": "stunned", "turns": 2 } ] } ]
```

`schedule`: `in` (1), `times` (1), `every` (1), `who` (`me` default, `opponent`), `while`, `target` (optional), `effects`.
The effects resolve at the start of the `in`-th next turn of `who`, after the draw, then every `every` turns, `times`
times in all. "Dans 2 tours" = `in: 2`; "pendant les 5 prochains tours, à chaque tour" = `times: 5`; "jusqu'à sa mort" =
`target` + `times: 99`. `"while": "onBoard"` cancels it when the source leaves the table or is silenced ("s'il n'est pas
tué avant 3 tours"). With `target`, the cards are chosen now and are `"previous"` in the **first** effect inside; it ends
when they have all left the table. Chosen targets written inside `effects` are asked when it resolves. Works from spells.

`watch`: `on` (`onAllyDeath`, `onEnemyDeath`, `onAllyAttack`, `onEnemyAttack`, `onAllyPlayed`, `onEnemyPlayed`), `filter`,
`turns` (it ends at the start of the `turns`-th next turn of `who`; omit = for good), `who` (whose turns count), `times` (N in all), `perTurn`,
`while`, `target` (only events about these cards), `effects` (targets `event`, `defender`). A rule that outlives its
spell: "pendant 3 tours, la première carte adverse qui attaque perd 50 PV" = `on: "onEnemyAttack", who: "opponent",
turns: 4, perTurn: 1` (the opponent's 3 next turns; the start of the 4th ends it). "Pendant ce tour" = `who: "opponent", turns: 1`.

`take`: the target cards go to the controller's hand from wherever they are ("la carte morte va dans votre main" = `target: "event"`).

### 2.6 `reaction`

A reaction ability is never "run". The engine looks for one of three ops in it; anything else in a
reaction ability does nothing. There is no general "respond to X" and no way to cancel a card or an effect.

| Op | When | What |
|---|---|---|
| `counterAttack` | After each fully resolved action of the active player (play, attack, ability, answered prompt; not after end of turn), if the turn did not pass | The defender is offered a window (5 s online). They may make one strike with this character, on an enemy character of their choice (or the enemy player if it has no character), or pass. Full strike: damage and riposte, `onAttack` / `onAttacked` / `onKill` fire. Ignores stun, arrival turn and attacks left. **Once per opponent turn per card.** Characters only; not while silenced. |
| `cancelDeath` | An allied character (itself included) is at 0 HP and its own `surviveDeath` did not save it | Automatic. The dying character stays at `hp` HP (default 10). |
| `returnOnDeath` | Same moment | Automatic. The dying character returns to its owner's hand (reset; graveyard if the hand has 10 cards). |

`cancelDeath` / `returnOnDeath` parameters: `hp` (int, default 10, `cancelDeath` only), `oncePerGame`
(bool, **a parameter of the op here, not the marker op**). Without it the reaction works once per
placement of the reacting card; with `oncePerGame: true`, once per game. The carrier can be any card of
the owner on the table; it must not be silenced. They only stop deaths at 0 HP: **`destroy`-type effects
are never prevented.**

```json
{ "kind": "reaction", "text": "Néo peut attaquer PENDANT le tour de votre adversaire.", "effects": [ { "op": "counterAttack" } ] }
{ "kind": "reaction", "text": "ANNULE la mort d'une de vos cartes.", "effects": [ { "op": "cancelDeath", "hp": 10 } ] }
{ "kind": "reaction", "text": "Une fois par partie : quand un de vos personnages devrait mourir, il retourne dans votre main à la place.",
  "effects": [ { "op": "returnOnDeath", "oncePerGame": true } ] }
```

### 2.7 `passive` and `flavor`

`passive`: only the ops of §6 are read, continuously, while the card is on the table and not silenced
(`immuneTo` is read even when silenced). Terrains and equipment carry passives (`aura`, `damageTaken`,
`coinCap` are the useful ones). A purely descriptive passive uses `[{ "op": "none" }]` (Patsy).

`flavor`: text with no game effect; omit `effects`.

---

## 3. Targets

Ops that take targets read `target` (default `"self"`), `filter`, `count`, `min`, `exactly`.
Targets are always **cards on the table**. A player, a hand, a deck or a graveyard card can never be a target.

### 3.1 `target` values

| `target` | Selects | Pool |
|---|---|---|
| `self` (default) | the card carrying the ability | — (no protection check) |
| `attacker` / `defender` | the striking / struck card; only inside `onAttack` / `onAttacked` (and passive `onAttacked` effects); empty elsewhere | — (no protection check) |
| `event` | the card of the event that woke the ability (played, dead, attacking…); empty elsewhere | — (no protection check) |
| `previous` | the cards selected by the previous targeting effect of the same ability (`self` counts) | — |
| `all` | every character, both sides | characters |
| `allAllies` | every character of the controller (source included) | characters |
| `otherAllies` | the controller's characters except the source | characters |
| `allEnemies` | every enemy character | characters |
| `allBoard` | every card on the table: characters, terrains, equipment, both sides. **`filter` is ignored.** | all zones |
| `randomEnemy` | one random enemy character | characters |
| `highestAtkEnemy` | the enemy character with the highest current ATK (first slot wins ties) | characters |
| `chosen` | chosen by the controller among all characters, either side | characters |
| `chosenAlly` | chosen among the controller's characters (source included) | characters |
| `chosenEnemy` | chosen among enemy characters | characters |
| `chosenCard` | chosen among every card on the table, any zone, either side | all zones |
| `chosenEnemyOrSelfAlly` | accepted, but behaves exactly like `chosen` | characters |
| `chosenEnemyCard` / `chosenAllyCard` | chosen among the opponent's / the controller's cards, any zone ("brûlez 1 terrain adverse", with `filter.category`) | all zones |
| `randomAlly` / `random` | one random character of the controller / of the table | characters |
| `strongest` / `strongestEnemy` / `strongestAlly` | the character with the highest current ATK (`"by": "hp"`: the most remaining PV). `count` takes the N first, `"rank": 2` starts at the second ("la seconde carte la plus forte"); table order breaks ties | characters |
| `weakest` / `weakestEnemy` / `weakestAlly` | the same, lowest first | characters |

Absent: "adjacent to this
card", "the played card", "the card that died", the opponent's choice. Any other string selects nothing.

### 3.2 Effect `filter` (inside an effect, an `aura` or `attackBonusVs`)

| Key | Test on the target card |
|---|---|
| `set` | `set` equals it, or is in the list ("les cartes du monde de Matrix") |
| `ids` | `id` is in the list (a named card: "Topper") |
| `notIds` | `id` is not in the list ("sauf …") |
| `role` | `role` contains it, or one of the list (`"traqueur"` also matches `boss/traqueur`) |
| `rarity` / `notRarity` | `common`, `rare`, `epic`, `legendary`, or a list ("les cartes communes", "sauf les légendaires") |
| `category` | `character`, `spell`, `equipment`, `terrain`, or a list (with a pool that holds them: `chosenCard`, `all` …) |
| `element` | the card's printed energy icon (`bolt`, `star`, `fist`, `eye`, `leaf`, `flame`, `drop`), a list, or `"same"` = the energy of the card that carries the effect |
| `minCost` / `maxCost` | printed cost ("les cartes de 8 PO ou plus") |
| `wounded` | `true`: has lost PV; `false`: is at full PV (characters only) |
| `minHp` / `maxHp` | current remaining PV ("une carte avec 120 PV ou moins") |
| `minAtk` / `maxAtk` | current ATK |

All given keys must match. The state keys (`wounded`, `minHp`, `maxHp`, `minAtk`, `maxAtk`) are read when the effect
resolves; inside an `aura` they read the stats without auras. For cards outside the table (`revive`, `fetch`) only the
printed keys apply, and `maxHp` reads the printed PV. No filter on statuses, on gender, or on "the strongest / the
weakest" card. `damageTaken.filter` reads the printed keys.

### 3.3 `count`, `min`, `exactly`

Only for `chosen*` targets:

| Param | Default | Meaning |
|---|---|---|
| `count` | 1 | Maximum number of targets ("jusqu'à N") |
| `min` | 0 | Minimum number; capped by the number of legal options |
| `exactly` | false | `true` = `min` equals `count` ("exactement N") |

So a plain `chosenEnemy` may be answered with no target. For every other target value `count` is ignored
(`randomEnemy` is always one card; repeat the effect for more, the rolls are independent).

### 3.4 Protections applied to targets

A candidate **enemy** card is removed from the pool of `all*`, `other*`, `random*`, `highest*`, `chosen*`
and `allBoard` when:

- it has the status `immune` or `insensible`; or
- the effect comes from a spell or an equipment and the card has the status `spellImmune` or the passive `immuneTo` with `"spells"`.

Own cards are never protected from their controller's effects. Not checked: the cycle passive
`cycleInsensible` (it blocks damage only). Ops that bypass the pool: `damageEnemies`, `destroyWhere`,
`enemiesHitAdjacent`, the `adjacent` splash of `damage`, `summonFrom`, and the targets `self` /
`attacker` / `defender` / `previous`.

---

## 4. Durations and statuses

### 4.1 How `turns` counts

Timed modifiers and statuses sit on the card that carries them. They count down **at the end of each
turn of that card's controller**, only while the card is on the table. `turns: N` = it survives N−1 such
turn ends and disappears at the N-th. Everything on a card (damage, modifiers, statuses, use counters)
is erased when it leaves the table.

| Applied to | During | `turns: 1` ends | `turns: 2` ends |
|---|---|---|---|
| your card | your turn | end of this turn ("jusqu'à la fin du tour") | end of your next turn (covers the opponent's turn) |
| enemy card | your turn | end of the opponent's next turn ("pendant 1 tour") | end of the opponent's turn after that |
| your card | opponent's turn (onDeath, onEnemyPlayed…) | end of your next turn | — |
| enemy card | the opponent's turn | end of that same turn | — |

No `turns`: `modify` and `status` are permanent (until the card leaves the table, or `cleanse` / `reset`).
`modify` treats `turns: 0` as permanent. There is no "until the start of your next turn" and no "until
card X dies" (except an `aura`, which lasts exactly while its source is on the table).

### 4.2 Statuses (`status` op, `status` parameter)

| `status` | `amount` | Effect |
|---|---|---|
| `silence` | — | No passive (except `immuneTo`), no trigger (its `onDeath` included), no usable ability, no reaction; its auras stop. It can still attack normally. No effect on a card with `immuneTo: ["silence"]`. |
| `poison` | damage per tick, default 20 | Damage at the start of each turn of the carrier's controller (through the damage pipeline: reductions, rounding, shield). `turns` = number of ticks when applied during the poisoner's turn. |
| `shield` | points, required | Absorbs the next `amount` damage of any kind before HP; removed when empty. Several shields add up. |
| `immune` | — | Enemy effects cannot target or select it (§3.4). Attacks and pool-bypassing ops still hit. |
| `insensible` | — | `immune`, and all damage from enemy sources (attacks, effects, poison) becomes 0. It can still be attacked, and it ripostes. |
| `stunned` | — | Cannot attack nor use `attack` abilities. (Can still counter-attack by reaction.) |
| `precision` | — | May attack the enemy player even if it has characters, and its strikes cause no riposte. Removed after the card's next normal attack, or when `turns` runs out. |
| `spellImmune` | — | Enemy spell / equipment effects cannot target or select it. |
| `dodge` | — | Avoids whole attacks (no damage, no riposte): the next `times` ones, or one in `oneIn` (the 2nd, the 4th…). |
| `asleep` | — | Cannot attack. Damage wakes it, poison excepted. It keeps its abilities and ripostes. |
| `untouchable` | — | As the passive of §7.2c; with `attackOnly: true` effects can still choose it. |
| `hitsAtk` | — | Its attacks lower the target's ATK instead of its PV. |
| `extraAttack` | number of extra attacks | Use the `extraAttack` op instead. |

`while: "onBoard"` on the `status` op: the status ends when the card that gave it leaves the table (story 15.7).

Statuses stack (no deduplication). Any other status name is stored and does nothing.
"Negative" for `cleanse`: `silence`, `poison`, `stunned`, `asleep`.

### 4.3 Stats, damage and rounding

- Current ATK = printed ATK + modifiers + auras, floor 0. Max HP = printed HP + modifiers + auras; HP = max HP − damage taken. A +HP bonus raises max and current HP; when it ends the damage stays, so the card can die. A −HP modifier is not "damage" (no shield, no reduction).
- Damage pipeline: insensible → lethal (`cycleLethal`) → `damageTaken` multipliers → **round down to a multiple of 10** → shields → HP.
- A normal strike: attacker deals its ATK; the defender ripostes with its ATK unless the attacker is ranged (`noRetaliation`, `precision`). Attacking the player: ATK as damage, allowed only if the enemy has no character (or with `precision`).
- Players: 700 HP, hand limit 10 (a card drawn into a full hand goes to the graveyard), coin stock capped at 10.

---

## 5. Ops — executable

Valid in: every kind that runs effects (`onPlay`, `active`, `choice`, `attack`, `onAllyPlayed`,
`onEnemyPlayed`, `onDeath`, `startOfTurn`, `endOfTurn`, `onAttack`, `onAttacked`, `onKill`) and inside
`chooseOne.options`, `dice.branches[].effects`, `summonFrom.else`, and the `effects` of the passive ops
`onKill` / `onAttacked` / `startOfTurn`. **Not at the top level of a `passive` or `reaction` ability.**
"T" below = takes `target`, `filter`, `count`, `min`, `exactly` (§3). With no target found, a T op does nothing and the next effect runs.

### `none`
No parameter, no effect. Placeholder for a passive whose rule lives on another card.
```json
{ "kind": "passive", "text": "Tant que Patsy est sur votre table, Arthur a la hâte (voir « Au galop ! »).", "effects": [ { "op": "none" } ] }
```

### `cooldown`
Marker (§2.2). `every` (int, default 2). Only meaningful in `attack` / `active` / `choice` abilities on the table.
```json
"text": "Attaque spéciale, tous les 2 tours : … chaque ennemi attaque ses alliés adjacents.",
"effects": [ { "op": "cooldown", "every": 2 }, { "op": "enemiesHitAdjacent" } ]
```

### `oncePerGame`
Marker (§2.2). No parameter.
```json
"text": "Attaque spéciale, une fois par partie : retire tous les effets (bonus et malus) d'une carte.",
"effects": [ { "op": "oncePerGame" }, { "op": "reset", "target": "chosen" } ]
```

### `chooseOne`
| Param | Type | Meaning |
|---|---|---|
| `options` | Effect[][] | One effect list per option |
| `labels` | string[] | Optional button labels (French), one per option, for a text that does not read `… : A OU B` or that has more than two options |

The controller is asked which option when the ability triggers; only that list runs (its chosen targets
are asked after the option). Must be at the **top level** of the ability (nested, it silently takes
option 0); one `chooseOne` per ability. The client shows two buttons, labelled from the text split on
`OU` / `ou` / `/` after the first `:` — write the text as `… : A OU B` and keep to two options.
```json
"text": "À l'arrivée, au choix : piochez les 3 prochaines cartes du deck ADVERSE OU jouez 1 carte gratuitement ce tour-ci.",
"effects": [ { "op": "chooseOne", "options": [ [ { "op": "draw", "count": 3, "who": "opponentPile" } ], [ { "op": "playFree" } ] ] } ]
```

### `modify` — T
| Param | Type | Default | Meaning |
|---|---|---|---|
| `atk` | int | 0 | ATK bonus (negative = malus) |
| `hp` | int | 0 | max-HP bonus (negative = malus) |
| `turns` | int | permanent | Duration (§4.1) |

Adds one modifier per target; modifiers stack. A −HP is not damage (no shield, no reduction, no
insensibility), but a card it brings to 0 HP dies like any other (death prevention applies).
```json
"text": "Attaque spéciale : Topper gagne +40 ATQ et +40 PV jusqu'à la fin du tour.",
"effects": [ { "op": "modify", "target": "chosenAlly", "filter": { "ids": ["hs-topper"] }, "atk": 40, "hp": 40, "turns": 1 } ]
```

### `damage` — T
| Param | Type | Default | Meaning |
|---|---|---|---|
| `amount` | int | required | Damage to each target |
| `adjacent` | int | none | Also deals this to the characters in the slots next to each target (same side), without protection check |

Effect damage: goes through the pipeline of §4.3; no riposte, no `cycleLethal`, no `onAttacked`, no
`onKill`. Can hit your own cards (`self`, `all`, `chosen`). **Cannot damage a player.**
```json
"text": "Inflige 150 dégâts à un personnage adverse et 50 dégâts aux personnages de ses socles voisins.",
"effects": [ { "op": "damage", "target": "chosenEnemy", "amount": 150, "adjacent": 50 } ]
```

### `damageEnemies`
`amount` (int, required). Every enemy character takes it; ignores `immune` / spell immunity (an
`insensible` card still takes 0). No filter. Prefer it for "inflige X à tous les adversaires" that
should not be dodged by immunity; use `damage` + `allEnemies` when immunity must apply.
```json
"text": "À votre mort, vous infligez −80 PV aux adversaires.",
"effects": [ { "op": "damageEnemies", "amount": 80 } ]
```

### `heal` — T
`amount` (int, required). Removes up to `amount` damage; never above max HP. Multi-body: every body is
healed by `amount`, dead bodies come back. "Soigne entièrement": use a large amount (`9999`).
```json
"text": "Soigne 100 PV à l'un de vos personnages.",
"effects": [ { "op": "heal", "target": "chosenAlly", "amount": 100 } ]
```

### `status` — T
| Param | Type | Default | Meaning |
|---|---|---|---|
| `status` | string | required | One of §4.2 |
| `amount` | int | — | Shield points / poison damage |
| `turns` | int | permanent | Duration (§4.1) |

```json
"text": "À l'arrivée : confère un bouclier pouvant encaisser 40 dégâts à TOUTES vos cartes.",
"effects": [ { "op": "status", "target": "allAllies", "status": "shield", "amount": 40 } ]
```

### `cleanse` — T
No parameter. Removes `silence`, `poison`, `stunned` and every modifier with a negative ATK or HP part. Auras are untouched.
```json
"text": "À l'arrivée : … GUÉRIT TOUTES vos cartes des effets NÉGATIFS.",
"effects": [ { "op": "cleanse", "target": "allAllies" } ]
```

### `reset` — T
No parameter. Removes **all** statuses and **all** modifiers, good and bad. Damage taken stays; deaths are checked after.
```json
"text": "Attaque spéciale, une fois par partie : retire tous les effets (bonus et malus) d'une carte.",
"effects": [ { "op": "oncePerGame" }, { "op": "reset", "target": "chosen" } ]
```

### `draw`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `count` | int | 1 (10 with `from: "graveyard"`) | Number of cards |
| `from` | `"graveyard"` | — | Take the most recently buried cards of your graveyard instead, limited by hand room |
| `who` | `"opponentPile"` | — | With separate piles (constructed, random split): draw from the top of the **opponent's** pile; the cards become yours. With the shared pile: a normal draw. |

Always the controller draws; nobody can be made to draw. Empty pile: it is refilled from the graveyard(s),
else nothing happens (no penalty). Hand full: the card goes to the graveyard.
```json
"text": "Quand il est détruit, piochez 2 cartes.",
"effects": [ { "op": "draw", "count": 2 } ]
```

### `lookAndPick`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `look` | int | 3 | Cards revealed from the top of your pile |
| `pick` | int | 1 | Maximum kept (to hand) |
| `from` | `"graveyard"` | — | Choose among your whole graveyard instead (`look` unused; limited by hand room) |
| `min` / `exactly` | | 0 / false | As §3.3 |

The cards not kept stay on top of the pile in the same order. No filter on what may be picked.
**Must be the last effect of its ability: effects after it are never run.**
```json
"text": "À l'arrivée : regardez les 6 prochaines cartes de VOTRE deck et gardez-en jusqu'à 3.",
"effects": [ { "op": "lookAndPick", "look": 6, "pick": 3 } ]

"text": "À l'arrivée : choisissez jusqu'à 15 cartes de votre cimetière et prenez-les en main.",
"effects": [ { "op": "lookAndPick", "from": "graveyard", "pick": 15 } ]
```

### Hands, piles and graveyards (story 15.2)

Cards moved by these ops are reset (damage, bonuses, statuses) and belong to whoever receives them. A hand that is
full sends the card to that player's graveyard. "My pile" is the shared pile when there is one.

#### `stealFromHand`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `count` | int | 1 | Cards taken **at random** from the opponent's hand into yours |

For "prenez 1 carte dans la main adverse sans regarder" / "au hasard". Stops when the hand is empty.

#### `lookAtHand`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `pick` | int | 0 | After seeing the opponent's whole hand, take up to this many cards of it (0 = look only) |
| `min` / `exactly` | | 0 / false | As §3.3 |

**Must be the last effect of its ability** (like `lookAndPick`: it opens a prompt). Nothing happens on an empty hand.
```json
"text": "Vous regardez la main de votre adversaire et choisissez d'en voler 1.",
"effects": [ { "op": "lookAtHand", "pick": 1 } ]
```

#### `swapHands` / `swapDecks`
No parameter. The two players exchange their whole hands / their own piles. `swapDecks` does nothing when both
players draw from the shared pile.

#### `fetch`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `ids` | string[] | required | Card ids to look for |
| `zones` | string[] | `["deck","graveyard"]` | Where: `deck` (my pile or the shared one), `enemyDeck`, `anyDeck`, `graveyard`, `enemyGraveyard`, `anyGraveyard`, `enemyHand`, `board` (my table), `enemyBoard`, `anyBoard` |

Every listed card found in a listed zone comes to **your hand**. No prompt, no cost. A card already in your hand
stays there. An enemy card immune to being returned (`immuneTo: ["bounce"]`) stays on the table.
To put a named card on the **table** instead, use `summonFrom`.
```json
"text": "Si « Linnie McCallister » se trouve quelque part elle passe dans votre main.",
"effects": [ { "op": "fetch", "ids": ["ma-linnie-mccallister"], "zones": ["anyDeck", "anyGraveyard", "enemyHand", "anyBoard"] } ]
```

#### `revive`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `count` | int | 1 | Maximum number of cards (also limited by free character slots, or by hand room) |
| `from` | `"graveyard"` \| `"enemyGraveyard"` \| `"anyGraveyard"` | `"graveyard"` | Which graveyard(s) |
| `to` | `"board"` \| `"hand"` | `"board"` | `board`: **characters only**, on your table, like `summonFrom` (no cost, **no arrival effect**, cannot attack this turn unless it has haste). `hand`: any card. |
| `order` | `"last"` \| `"random"` \| `"chosen"` | `"last"` | Most recently buried first, random, or the player chooses (opens a prompt: **must then be the last effect**) |
| `filter` | object | — | Card filter: `set`, `ids`, `role`, `category`, `minCost`, `maxCost`, `maxHp` (printed PV) |
| `min` / `exactly` | | 0 / false | With `order: "chosen"`, as §3.3 |

A spell that brought the card back is itself in the graveyard when it resolves: with `to: "hand"` and no filter it
can come back. Add a filter (`category: "character"`) when the text means characters.
```json
"text": "Ramène 2 cartes de famille « snitch » des 2 cimetières sur votre terrain.",
"effects": [ { "op": "revive", "count": 2, "from": "anyGraveyard", "order": "chosen", "filter": { "role": "snitch" } } ]
```

#### `giveTop`
`count` (default 1): the top card(s) of your pile go to the **opponent's hand**, unseen by you.

#### `playTop`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `character` | bool | false | Skip to the first **character** of the pile instead of taking the top card |

The card enters play for free as if played from the hand: a character, terrain or equipment takes a free slot and
its arrival effects fire; an instant spell resolves. No free slot (or terrains locked): the card goes to your hand.

#### `lockDraw`
`turns` (default 1): the opponent draws no card at the start of their next turn(s) ("passe 1 tour SANS piocher",
"gèle la pioche adverse au prochain tour"). Effects that draw still work.

#### `draw` — `fill`
`"fill": true` on `draw` draws until the hand holds 10 cards (`count` is ignored).

#### `draw` — `overLimit`
`"overLimit": true` on `draw` lets the hand go past 10 cards ("même si vous êtes à 10 cartes"). Later normal draws
are still lost while the hand is full.

### `returnToHand` — T
No parameter. Each target returns to **its owner's** hand, reset (graveyard if that hand has 10 cards).
No `onDeath`. Enemy cards with `immuneTo: ["bounce"]` are skipped. Use `chosenCard` to include terrains
and equipment.
```json
"text": "À l'arrivée : … choisissez jusqu'à 3 cartes sur le terrain et renvoyez-les dans la main de leur propriétaire.",
"effects": [ { "op": "returnToHand", "target": "chosenCard", "count": 3 } ]
```

### `summonFrom`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `ids` | string[] | required | Card ids looked for (the first one found is taken; one card per effect) |
| `zones` | string[] | `["hand","graveyard"]` | `hand`, `graveyard` (yours), `anyHand`, `anyGraveyard` (either player), `enemyBoard` (enemy characters). **Not the deck.** |
| `double` | bool | false | Adds a permanent modifier of +printed ATK / +printed HP ("stats ×2") |
| `else` | Effect[] | — | Run when the card is not found or you have no free character slot |

The card lands in your first free character slot, becomes yours, reset, no cost. It counts as arrived
this turn (cannot attack unless `haste`). **No `onPlay`, no `onAllyPlayed` / `onEnemyPlayed`.**
Ignores immunities. Only for character cards. This is the only way to take an enemy card, and only by name.
```json
"text": "À l'arrivée : si « Capitaine Iffune » est dans un des cimetières, dans une main ou sur le terrain adverse, il vient sur VOTRE terrain avec STATS ×2. Sinon, une de vos cartes du monde de « Matrix » gagne +100 ATQ.",
"effects": [ { "op": "summonFrom", "ids": ["mx-iffune"], "zones": ["hand","graveyard","anyHand","anyGraveyard","enemyBoard"], "double": true,
               "else": [ { "op": "modify", "target": "chosenAlly", "filter": { "set": "matrix" }, "atk": 100 } ] } ]
```

### `destroyWhere`
`ids` (string[], required). Destroys every card on the table (both sides, any zone) whose id is listed. No protection, no death prevention; `onDeath` fires.
```json
"text": "Détruit les cartes « Sentinelles », « A.P.U », « Smith »… et réduit TOUTES les cartes sur le terrain au SILENCE.",
"effects": [ { "op": "destroyWhere", "ids": ["mx-sentinels","mx-apu","mx-smith"] }, { "op": "status", "target": "all", "status": "silence", "turns": 1 } ]
```

### `destroy` — T
No parameter. Sends each target to the graveyard. **Never prevented** by `surviveDeath`, `cancelDeath`,
`returnOnDeath`; target protections (§3.4) do apply. `onDeath` fires unless silenced.
```json
"text": "À l'arrivée : vous lancez le dé : 1-2 rien ne se passe, 3-6 élimine une carte adverse de votre choix.",
"effects": [ { "op": "dice", "branches": [ { "min": 3, "max": 6, "effects": [ { "op": "destroy", "target": "chosenEnemy" } ] } ] } ]
```

### `dice`
`branches`: `[{ "min": int, "max": int, "effects": Effect[] }]`. Rolls one d6; runs the first branch whose range contains the roll; no matching branch = nothing. See §7.1.
```json
"text": "Quand il est attaqué, lancez un dé : sur 1-3, il retourne dans votre main au lieu de subir les dégâts.",
"effects": [ { "op": "dice", "branches": [ { "min": 1, "max": 3, "effects": [ { "op": "cancelAttack" }, { "op": "returnSelf" } ] } ] } ]
```

### `copyStats` — T
Each target gets a permanent modifier that sets its current ATK and current HP to those of the **source** card (the
source must be a character on the table). `from: "target"` reverses it: the source takes the stats of the (first)
target. `only: "atk"` or `"hp"` copies one stat.
```json
"text": "À l'arrivée : vos autres cartes … copient ses PV et son ATQ actuels.",
"effects": [ { "op": "copyStats", "target": "otherAllies" } ]
```

### Computed numbers (story 15.3)
Wherever these parameters take a number — `modify.atk` / `.hp`, `damage.amount`, `damageEnemies.amount`,
`heal.amount`, `draw.count`, `coins.amount`, `setStats.atk` / `.hp` — they also take an object, computed when the
effect resolves:

| Form | Value |
|---|---|
| `{ "n": 20, "per": { "who": "otherAllies", "filter": {…} } }` | 20 for each matching **character** on the table. `who`: `allies`, `otherAllies`, `enemies`, `all` (default); `filter` as in §3.2 |
| `{ "n": 1, "per": { "zone": "enemyHand" } }` | n for each card of a zone: `hand`, `enemyHand`, `graveyard`, `enemyGraveyard`, `anyGraveyard` |
| `{ "roll": 10 }` | 10 × the die rolled by the `dice` op earlier in the same ability (inside its branches too) |
| `{ "pct": 100, "stat": "atk", "of": "event" }` | same for the event card (its printed stats once it is dead) |
| `{ "eventPct": 50 }` | that percentage of the damage that woke an `onDamaged` ability |
| `{ "previous": 80 }` | 80 for each card selected by the previous effect ("brûlez jusqu'à 4 cartes, +80 par carte") |
| `{ "pct": 50, "stat": "hp", "of": "target" }` | a percentage of the current `atk` or `hp` of `self` (the source) or of the `target` being affected, rounded down to tens |

The value is computed once, when the effect resolves; it does not follow later changes (not for an `aura`). In an `onDeath`
ability, `of: "self"` reads the dead card's printed stats. With `target: "attacker"` or `"defender"`, an effect
`filter` makes the effect apply only when that card matches ("si la cible a 70 PV ou moins, elle est détruite").
```json
"text": "Gagne +20 PV / +20 ATQ par autre carte alliée sur le terrain.",
"effects": [ { "op": "modify", "target": "self", "atk": { "n": 20, "per": { "who": "otherAllies" } }, "hp": { "n": 20, "per": { "who": "otherAllies" } } } ]
```

### `if` (story 15.4)
`cond`, `effects`, `else` (optional). Runs `effects` when the condition holds as the effect resolves, `else`
otherwise. Chosen targets of both branches are asked beforehand, like the branches of a die.

| `cond` key | Holds when |
|---|---|
| `allyOnBoard` / `enemyOnBoard` / `onBoard` | one of these card ids is on the controller's / the opponent's / either table (any zone) |
| `allOnBoard` | every listed id is on a table ("si A, B et C sont sur le terrain") |
| `inGraveyard` | one of the ids is in a graveyard |
| `selfHpBelow` / `selfHpBelowPct` | the source's remaining PV is under that value / that percentage of its max PV |
| `count` | `{ "who", "filter", "min", "max" }`: the number of matching characters on the table is in range ("si vous avez 3 cartes ou plus") |

| `inHand` / `anywhere` | one of the ids is in a hand / on a table, in a hand or in a graveyard |
| `playerHpBelow` / `minCoins` | the controller's own PV are under it / it has at least that many coins |
| `not` | the condition inside does not hold |

All given keys must hold. The same object is accepted as `if` on the passives `attackBonusVs`, `multiAttack`,
`noRetaliation`, `damageTaken` and `aura`. These five also take `"every": 3` ("1/3 tours": on during one of the controller's
turns in 3). `aura` also takes `atkPct` / `hpPct` (share of the card's stats without auras: `100` = doubled while it is on).
`damage.adjacent` accepts a computed number; status `haste` gives the charge to a card (`status` op).
```json
"text": "Si Mork est sur le terrain, il perd 100 PV ; sinon piochez 1 carte.",
"effects": [ { "op": "if", "cond": { "onBoard": ["hf-mork"] }, "effects": [ { "op": "damage", "target": "all", "filter": { "ids": ["hf-mork"] }, "amount": 100 } ], "else": [ { "op": "draw" } ] } ]
```

### Coins and costs (story 15.5)

| Op | Parameters | Effect |
|---|---|---|
| `cost` | `coins` | Marker, like `cooldown`: using this `active` / `attack` ability costs that many coins ("( coûte 2 PO )"); refused without them |
| `stealCoins` | `amount` | Takes up to `amount` coins from the opponent now; usable this turn, the surplus over the cap is lost at the end of the turn |
| `setCoins` | `amount`, `who` (`opponent` default, `me`) | That player's stock falls to `amount` if it is higher ("repasse à 1 PO") |
| `nextIncome` | `who` (`me` default, `opponent`), `add`, `max`, `lose`, `give` | At the start of that player's next turn, after the income: `add` coins for that turn; `max` a ceiling on the stock ("n'aura que 5 pièces"); `lose` coins removed ("sera privé de 5 pièces"); `give` coins handed to the other player ("vous donnera 2 pièces") |
| `raiseCap` | `amount`, `who` (`me`, `opponent`, `both`), `turns` (optional) | The stock cap rises, for good or for that many of the player's turns ("plafond à 12 PO") |
| `costChange` | `who` (`opponent` default, `me`), `multiplier`, `add`, `turns` (1) | The cards that player plays cost more or less during their next `turns` turns (for `me`, the current turn counts) |
| `discountNext` | `amount` | The next card the controller plays costs that much less |
| `playFree` | `maxCost` (optional) | Without it: the next card is free. With it: every card of that printed cost or less is free until the end of this turn |
| `costMod` (**passive**) | `who` (`enemies` default, `allies`), `multiplier`, `add`, `filter` | While the card is on the table, the cards of that side cost more or less to play ("les cartes adverses coûtent le triple") |

Costs: multipliers first (rounded up), then additions, then the discount; never below 0. The existing `coins` op
still gives bonus coins to the controller for this turn only.

### `scale` — T (story 15.3)
`atkPct`, `hpPct` (change in percent of the **current** value: `100` = doubled, `200` = tripled, `-50` = halved),
`turns` (optional). A permanent modifier computed when it resolves, rounded down to tens. "STATS doublés" =
`atkPct: 100, hpPct: 100`.

### `setStats` — T (story 15.3)
`atk`, `hp` (each optional; number or computed number), `turns`. The target's current ATK / remaining PV become
these values ("passe à 200 PV / 100 ATQ").

### `swapStats` — T (story 15.3)
Current ATK and remaining PV are exchanged ("inverse les PV / ATQ"). `turns` optional.

### `drain` — T (story 15.3)
`atk`, `hp` (int) and/or `atkPct`, `hpPct` (share of the target's current stats). Takes that much ATK / PV from each target (never more than it has; a target at 0 PV dies) and
gives the total to the source ("vole 10 ATQ à toutes les cartes adverses").

### `absorb` — T
`pct` (int, default 50). Each target except the source loses `pct` % of its current ATK and of its
current HP (each rounded down to 10), permanently; the source gains the total, permanently. Allies in the
target set lose too.
```json
"text": "À l'arrivée : vous ABSORBEZ 50 % des PV/ATQ actuels de TOUTES les cartes sur le terrain.",
"effects": [ { "op": "absorb", "target": "all", "pct": 50 } ]
```

### `absorbAllyAtk`
`turns` (int, default 1). Every other character of the controller drops to 0 ATK and the source gains the sum, for `turns`. No target parameter.
```json
"text": "Attaque spéciale, usage unique : vous absorbez l'ATQ de vos autres cartes présentes sur le terrain jusqu'à la fin de votre prochain tour.",
"effects": [ { "op": "oncePerGame" }, { "op": "absorbAllyAtk", "turns": 2 } ]
```

### `coinBonus`
`amount` (int, required). The controller gains coins now, above the cap if needed; the unspent part is
removed at the end of the controller's turn. Controller only.
```json
"text": "À l'arrivée : bonus de pièces +3 pour ce tour (même au-delà du plafond).",
"effects": [ { "op": "coinBonus", "amount": 3 } ]
```

### `discardRandom`
No parameter. The **opponent** discards one random card from hand. Repeat the effect for more cards.
```json
"text": "À l'arrivée : l'adversaire défausse une carte au hasard.",
"effects": [ { "op": "discardRandom" } ]
```

### `enemiesHitAdjacent`
No parameter. Every enemy character deals its current ATK to the enemy characters in the slots next to it (simultaneous snapshot, no riposte).
```json
"text": "Attaque spéciale, tous les 2 tours : … chaque ennemi attaque ses alliés adjacents.",
"effects": [ { "op": "cooldown", "every": 2 }, { "op": "enemiesHitAdjacent" } ]
```

### `playFree`
No parameter. The controller's next card played costs 0. The flag is lost at the end of the controller's turn.
```json
"text": "… OU jouez 1 carte gratuitement ce tour-ci.",   "effects": [ … [ { "op": "playFree" } ] … ]
```

### `duel`
No parameter (optional `min` / `exactly`). Two prompts: one of your characters, one enemy character. The
one with the lower current ATK is destroyed; a tie or a missing pick does nothing.
```json
"text": "Choisissez un de vos personnages et un personnage adverse : celui qui a le moins d'ATQ est détruit.",
"effects": [ { "op": "duel" } ]
```

### `lockTerrain`
No parameter. The opponent cannot play a terrain during their next turn.
```json
"text": "À l'arrivée : l'adversaire ne peut pas poser de terrain à son prochain tour.",
"effects": [ { "op": "lockTerrain" } ]
```

### `extraAttack` — T
| Param | Type | Default | Meaning |
|---|---|---|---|
| `count` | int | 1 | Extra attacks per turn. **Also the maximum number of chosen targets** (same parameter) |
| `turns` | int | 1 | Duration (§4.1) |

```json
"text": "À l'arrivée : un de vos personnages peut attaquer une deuxième fois ce tour.",
"effects": [ { "op": "extraAttack", "target": "chosenAlly", "count": 1, "turns": 1 } ]
```

### `cancelAttack`
No parameter. **`onAttacked` only** (kind, or `effects` of the passive `onAttacked` op): the strike deals no damage either way.

### `returnSelf`
No parameter. The source returns to its owner's hand (reset).

### `destroyAttacker`
No parameter. Destroys the striking card. Only in `onAttack` / `onAttacked` (elsewhere there is no attacker).
```json
"text": "Quand un personnage adverse l'attaque, lancez un dé : sur 1-2, l'attaquant tombe dans le gouffre (détruit).",
"effects": [ { "op": "dice", "branches": [ { "min": 1, "max": 2, "effects": [ { "op": "cancelAttack" }, { "op": "destroyAttacker" } ] } ] } ]
```

### Story 15.7

| Op | Parameters | Effect |
|---|---|---|
| `lookAndPick` | `who: "opponentPile"`, `pick: 0`, `rest: "graveyard"` | Look at the next cards of the opponent. `pick: 0` only shows them; `rest` buries the others in **my** graveyard |
| `reorder` | `look`, `who: "opponentPile"` | The top cards of a pile go back in the order chosen (the first one touched is drawn first) |
| `returnToHand` | `costPct`, `statsPct` | The card can be played again at that share of its cost (`0` = free) / with its printed stats changed by that percent, once. Works on `self` in `onDeath` |
| `revive` | `costPct` (with `to: "hand"`, `order: "chosen"`) | Same, for a card taken from a graveyard |
| `take` | `to: "board"` | The character comes back on my table (my hand when it is full) |
| `fight` | `target`, `count`, `against` | The two target cards strike each other; with `against`, each target fights that card |
| `mark` | `target` | Sets a card aside: `copyStats.model: "marked"`, `{ "pct": 50, "stat": "atk", "of": "marked" }` |
| `copyStats` | `model` | The targets take the stats of `model`: `"marked"` or a target spec such as `"weakest"` |
| `pay` | `amount`, `effects` | `effects` run only if the controller pays. With `{ "op": "when", "canPayEvent": true }` a watched effect is not even offered when too poor |
| `discardHand` | — | Then `{ "previous": 1 }` = the number of cards discarded |
| `regrow` | — | A dead body of the source comes back with all its PV |
| `damage` | `floor` | Never takes the card below that many PV |
| `coinBonus` | `keep: true` | Ordinary coins: only the surplus over the cap is lost at the end of the turn |
| `enemiesHitAdjacent` | `who: "all"`, `filter`, `side: "right"` | Both tables; only these cards strike; only their right neighbour |

Also: amount `{ "eventCost": 1 }` (printed cost of the card of the event); target `rightmost` (the last character of each side);
in `onDeath`, target `defender` = the last card it attacked; filter `untouched: true` (this source has not changed its stats yet).

### Story 15.8

| Op | Parameters | Effect |
|---|---|---|
| `damagePlayer` | `who` (`opponent` default, `me`), `amount` | The player loses PV; may end the game |
| `healPlayer` | `who` (`me` default, `opponent`), `amount` | Never above the starting 700 PV |
| `hitOwnPlayer` | `target` | Each target deals its ATK to its own player |
| `healRule` | `mode: "none"` or `"invert"`, `who: "enemies"`, `turns` | Cards are not healed / healing hurts them, for N turns of the controller (the current one counts) |
| `lockPlay` | `who` (`opponent` default, `me`, `both`), `categories`, `turns` | Those cards cannot be played (none listed: no card) |
| `lockActions` | `who`, `turns` | No attack and no ability used |
| `limitBoard` | `who`, `max`, `turns` | No character played while it has `max` or more; those in play stay |
| `extraTurn` | — | The controller plays another whole turn after this one |
| `discardHand` | `who: "both"`, `filter` | Both hands; only these cards |

Also: amount `{ "coins": 1 }` (the controller's coins); target `allEnemyBoard` (like `allBoard`, enemy side), both take `filter`
and `force: true` (no protection holds); `cooldown.firstTurns` (usable until N turns after the arrival turn);
`splash` `who: "player"` (the hit also reaches the attacked card's player).

---

### Story 15.9

| Op | Parameters | Effect |
|---|---|---|
| `control` | `target`, `turns?` | The characters come to your side with their wounds and bonuses. With `turns`, they may attack at once and go home at the end of the last turn. |
| `sendOver` / `goHome` | — | The source stands on the opponent's side / comes back. Condition `{ "lent": true }` = it is away from home. |
| `swapSides` | `count?` | Up to N of your characters trade places with as many of the opponent's (both chosen). |
| `loseEffects` | `target`, `count?`, `choose?` | All abilities, N at random, or the one you choose (`choose`, for one named card). |
| `copyEffects` | `target`, `arrive?`, `replace?` | The source gets the targets' abilities; arrival effects resolve now unless `arrive: false`; `replace` drops the earlier copy. |
| `giveEffect` | `target`, `ability` | The targets get the source's ability at that position. |
| `pickCards` | `who?`, `from?`, `count`, `exactly?`, `filter?`, `except?` | You or the opponent choose cards of a hand (`from: "enemyHand"`: the other hand). The effects written after it wait, and see them as `previous`. |
| `give` / `discardCards` / `returnToDeck` | `target` | To the opponent's hand / to the graveyard / into its player's pile. |
| `handToBoard` | `who?`, `filter?` | A random character of a hand enters play for free on its own side. |

Also: `chooseOne` with `who: "opponent"`; `stealFromHand` with `order: "strongest"`; `swapHands` with `keep: "previous"`;
`copyStats` with `model: { "target", "rank" }`; `damageTaken.from` (filter on the source); `guard` with `once` and
`reflectAbove`; target `named` with `ids`; target `event` in `onDeath` = the killer; trigger `onRevived` (its `filter`
reads the card that revives). Filters `tag` / `notTag` read `content/tags.json` (word → card ids).

### Story 15.10

| Op | Parameters | Effect |
|---|---|---|
| `transformOf` (passive) | `ids` | The card is played for free from the hand onto one of these characters, which goes to the graveyard without dying. |
| `tokenOnly` (passive) | — | In no pile; gone when it leaves the table. |
| `transform` | `target`, `into` | Each target becomes that card, found anywhere or made for the occasion. |
| `token` | `ids`, `count?` | New copies of these cards enter play. |
| `freeForm` | — | The next transformed card needs no first form. |
| `fuse` | `target`, `count: 2` | The first target takes the stats and abilities of the second. |
| `equip` | `target`, `atk?`, `hp?`, `abilities?` | The source is worn: bonus and abilities (positions on the source) until it or its bearer leaves. Lost without a bearer. |
| `link` | `target` | The targets die with the source. |
| `release` | — | Frees one random card held by the source's `while: "onBoard"` statuses. |
| `attackTax` / `lockOn` / `atkCap` (passives) | `amount` / — / `max` | Each enemy attack costs coins / keeps attacking its last target / ceiling on enemy ATK. |

Also: targets `bearer` (with `ids`: the wearer of that equipment) and `marked`; condition `worn`; `surviveDeath` with
`statsPct` and `turns` (haunts the table); amount `{ double: { card, first, turns } }`.

### Story 15.11

Face-down cards and traps. Tests: `traps.test.ts`; hiding: `hidden.ts`.

- `{ "op": "faceDown" }` (passive): the card is laid face down. A spell then takes a spell slot instead of resolving.
  While face down nothing of it works except its traps, and its arrival effects wait. It turns over (`cardRevealed`)
  when it attacks, is attacked, takes damage or when one of its abilities resolves.
- `{ "op": "trap", "when"?: "open" | "any", "keep"?: true }`: marker, first effect of a triggered ability. The ability
  works only face down (default), only once face up (`open`) or both (`any`). A spell then goes to the graveyard,
  except with `keep`. A trap on `onEnemyPlayed` resolves **before** the effects of the card just played.
- Trigger `beforeEnemyAttack`: an enemy attack is declared, before the strike.
- `{ "op": "counterPlay", "to"?: "graveyard" | "hand" | "enemyGraveyard" }`: the card just played does nothing and goes
  to its player's graveyard, back to their hand (no refund), or to the graveyard of the trap's player.
- `{ "op": "hijack" }`: the spell just played works for the trap's player, who makes its choices.
- `{ "op": "putPlay", "target" }`: target cards of your hand enter play for free.
- `{ "op": "nextFaceDown" }`: your next character is laid face down.
- `{ "op": "invertDamage" }`: until the end of the turn, what the opponent deals to you adds PV.
- `link` with `reverse`: the source dies with its targets. Filter `printedHp`: at least that many printed PV.

## 6. Ops — passive and reaction only

Valid **only at the top level of a `kind: "passive"` ability** (the last three: `kind: "reaction"`).
Anywhere else they crash the game at runtime. They are inactive while the card is silenced, except `immuneTo`.

### `aura`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `who` | `self` \| `allies` \| `otherAllies` \| `enemies` \| `all` | `allies` | Side relative to the aura's controller (`all` = both sides) |
| `filter` | `{set, ids, role}` | — | §3.2 |
| `atk`, `hp` | int | 0 | Bonus (negative = malus) |
| `if` | object | — | All given conditions must hold: `allyOnBoard: "<card id>"` (on the controller's table, any zone), `enemyOnBoard: "<card id>"`, `selfHpBelow: n` (the receiving card's HP, auras excluded, is below n) |

Applies to **characters** only, recomputed at all times: it exists exactly while the source is on the
table and not silenced. Not removed by `cleanse` / `reset`; ignores immunities. Carried by characters,
terrains or equipment. Auras stack.
```json
"text": "Vos cartes White Chicks traqueur gagnent +20 ATQ.",
"effects": [ { "op": "aura", "who": "allies", "filter": { "set": "white-chicks", "role": "traqueur" }, "atk": 20 } ]

"text": "Si Kevin est sur votre table, Marcus et Kevin gagnent +50 PV.",
"effects": [ { "op": "aura", "who": "allies", "filter": { "ids": ["wc-marcus","wc-kevin"] }, "hp": 50, "if": { "allyOnBoard": "wc-kevin" } } ]

"text": "… lorsqu'il passe sous la barre des 100 PV, il gagne +80 ATQ.",
"effects": [ { "op": "aura", "who": "self", "atk": 80, "if": { "selfHpBelow": 100 } } ]
```

### `damageTaken`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `who` | `allies` \| `enemies` \| `all` | `allies` | Whose cards on the table are affected |
| `filter` | `{set}` | — | **Only `set` is read** |
| `multiplier` | number | 1 | Multiplies every damage they take (attacks and effects). `0.5` = −50 %, `2` = double |

Several multiply together; the result is rounded down to 10.
```json
"text": "Confère à TOUTES vos cartes du monde de MATRIX : −50 % des dégâts reçus.",
"effects": [ { "op": "damageTaken", "who": "allies", "filter": { "set": "matrix" }, "multiplier": 0.5 } ]
```

### `noRetaliation`
`alternate` (bool, default false). This card's strikes cause no riposte; with `alternate: true`, only its 1st, 3rd, 5th… strike since it arrived.
```json
"text": "Ses attaques ne provoquent pas de riposte.",   "effects": [ { "op": "noRetaliation" } ]
"text": "Iffune attaque à distance 1 fois sur 2 et IGNORE les dégâts de sa cible.",   "effects": [ { "op": "noRetaliation", "alternate": true } ]
```

### `multiAttack`
`count` (int). Attacks per turn = the larger of `count` and the normal number (1, or one per living body).
```json
"text": "Vous attaquez 3 cibles par tour.",   "effects": [ { "op": "multiAttack", "count": 3 } ]
```

### `haste`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `ifAlly` | card id | — | Haste only while this card is among the controller's characters |
| `selfDamage` | int | 0 | Damage it takes after each strike made on its arrival turn |

```json
"text": "Peut attaquer le tour où il est posé, mais subit 20 dégâts en le faisant.",   "effects": [ { "op": "haste", "selfDamage": 20 } ]
"text": "Si Patsy est sur votre table, Arthur peut attaquer dès le tour où il est posé.",   "effects": [ { "op": "haste", "ifAlly": "hg-patsy" } ]
```

### `onKill` (passive op)
| Param | Type | Meaning |
|---|---|---|
| `reattack` | bool | The attack that killed is refunded |
| `effects` | Effect[] | Run at once, without prompts (prefer the `onKill` kind for effects) |

Same condition as the `onKill` kind (§2.5).
```json
"text": "Si votre cible meurt, vous pouvez ré-attaquer.",   "effects": [ { "op": "onKill", "reattack": true } ]
```

### `onAttack` (passive op)
`randomTargetOn`: `[min, max]`. On each strike a d6 is rolled; inside the range, the strike goes to a
random character on the table other than the attacker (either side). No other parameter is read (for
effects use the `onAttack` kind).
```json
"text": "Lancez un dé à chaque attaque : sur 1-2, elle touche une carte au hasard, la vôtre comprise.",
"effects": [ { "op": "onAttack", "randomTargetOn": [1, 2] } ]
```

### `onAttacked` (passive op)
`effects` (Effect[]): run inside the strike, before the `onAttacked` abilities, same rules (§2.5). Legacy
form; **prefer `kind: "onAttacked"`**. No card in the sets uses it today. Shape:
`{ "op": "onAttacked", "effects": [ { "op": "cancelAttack" } ] }`.

### `startOfTurn` (passive op)
`effects` (Effect[]): run at the start of the controller's turn, before the draw, without prompts. Legacy
form; **prefer `kind: "startOfTurn"`**. No card in the sets uses it today. Shape:
`{ "op": "startOfTurn", "effects": [ { "op": "heal", "target": "self", "amount": 20 } ] }`.

### `surviveDeath`
| Param | Type | Default | Meaning |
|---|---|---|---|
| `times` | int | 1 | How many deaths are survived per placement |
| `hp` | int | 10 | HP it stays at |
| `atkLoss` | int | 0 | Permanent ATK lost each time |

Only for deaths at 0 HP (not `destroy`).
```json
"text": "Les 3 premières fois qu'il devrait mourir, il reste à 10 PV et perd 30 ATQ.",
"effects": [ { "op": "surviveDeath", "times": 3, "hp": 10, "atkLoss": 30 } ]
```

### `immuneTo`
`kinds` (string[], required). Only three values are read:

| Value | Effect |
|---|---|
| `"spells"` | Enemy spell / equipment effects cannot target or select it |
| `"bounce"` | Enemy `returnToHand` skips it |
| `"silence"` | Silence has no effect on it |

```json
"text": "Il ne peut pas être renvoyé dans la main ni détruit par un sort.",   "effects": [ { "op": "immuneTo", "kinds": ["spells", "bounce"] } ]
"text": "Ne peut pas être réduit au silence.",   "effects": [ { "op": "immuneTo", "kinds": ["silence"] } ]
```

### `attackBonusVs`
`filter` (§3.2), `atk` (int) added to this card's strike damage when the defender matches, and/or `multiplier`
(`2` = "dégâts doublés contre…"), applied after the flat bonuses. Omit `filter` for every defender.
`"who": "allies"`: every card of the controller gets the bonus while this card is on the table. `"alternate": true`:
one attack in two (the 2nd, 4th…). `"if"`: a condition of the `if` op, read on the carrier (`selfHpBelowPct` …).
```json
"text": "Gagne +30 ATQ quand il attaque une carte Hot Shots! adverse.",
"effects": [ { "op": "attackBonusVs", "filter": { "set": "hot-shots" }, "atk": 30 } ]
```

### `coinCap`
`amount` (int). The controller's coin stock cap (10) is raised by it while the card is on the table (any zone).
```json
"text": "Vos cartes White Chicks gagnent +30 ATQ. Plafond de stock +3 (13 au lieu de 10) tant que ce terrain est en jeu.",
"effects": [ { "op": "aura", "who": "allies", "filter": { "set": "white-chicks" }, "atk": 30 }, { "op": "coinCap", "amount": 3 } ]
```

### `spellImmuneAfterPlay`
`turns` (int, default 2). When played from hand, the card gets `spellImmune` for `turns` (2 = through the opponent's next turn, until the end of your next turn).
```json
"text": "Ne peut pas être ciblé par les sorts adverses pendant 2 tours après sa pose.",   "effects": [ { "op": "spellImmuneAfterPlay", "turns": 2 } ]
```

### `cycleAtkDouble`, `cycleInsensible`, `cycleLethal`
`every` (int, default 2) for each. Cycle rule in §7.2.

| Op | On a cycle turn |
|---|---|
| `cycleAtkDouble` | At the start of the turn the card gains a permanent bonus equal to its current ATK (160 → 320 → 640) |
| `cycleInsensible` | The card takes 0 damage from enemy sources. Damage only: enemy effects can still target it |
| `cycleLethal` | Its strikes (and ripostes) deal at least the target's HP + 1000 before reductions |

```json
"text": "Tous les 2 tours, l'ATQ de Néo double (le bonus se cumule).",   "effects": [ { "op": "cycleAtkDouble", "every": 2 } ]
"text": "Tous les 2 tours, Néo devient INSENSIBLE aux dégâts et aux effets adverses.",   "effects": [ { "op": "cycleInsensible", "every": 2 } ]
"text": "Tous les 2 tours, les dégâts qu'elle inflige sont MORTELS pour sa cible.",   "effects": [ { "op": "cycleLethal", "every": 2 } ]
```

### `counterAttack`, `cancelDeath`, `returnOnDeath`
Reaction ops: see §2.6 for parameters, semantics and examples.

---

## 7. Dice, cycles, multi-body

### 7.1 Dice

- One d6 per `dice` effect, rolled by the engine when the effect runs. No other die, no coin flip (use 1-3 / 4-6), and the roll cannot be used as a number (no "inflige dé × 10").
- A branch covers `min..max` inclusive. Uncovered values do nothing: "1-2 rien, 3-6 …" needs only the 3-6 branch.
- Chosen targets inside branches are asked **before** the roll, for every branch, so the player may choose for a branch that does not happen.
- Dice may nest and may sit inside `chooseOne` options. `chooseOne` inside a branch is not supported (§5).
- A "roll on every attack that redirects the hit" is the passive `onAttack.randomTargetOn`.

```json
"text": "… lancez un dé : 1-3 = dégâts IGNORÉS / 4-6 = dégâts SUBIS.",
"effects": [ { "op": "dice", "branches": [ { "min": 1, "max": 3, "effects": [
  { "op": "status", "target": "allAllies", "filter": { "set": "matrix" }, "status": "insensible", "turns": 1 } ] } ] } ]
```

### 7.2 Cycles ("tous les N tours")

Two unrelated mechanisms:

| Text | Encoding | Timing |
|---|---|---|
| A player-used ability "tous les N tours" | `cooldown` marker in an `attack` (or `active`) ability | Available at once; then N of the controller's turns after each use |
| A passive that is on "un tour sur N" | `cycleAtkDouble` / `cycleInsensible` / `cycleLethal` | Active when (controller's turn number − arrival turn) is a positive multiple of N: first on the N-th turn after arrival. The state lasts from the start of that turn until the start of the controller's next turn (so through the opponent's turn too) |

There is **no generic "every N turns, do these effects"**: `startOfTurn` fires every turn and effects
have no condition. Such texts are expressible only when they fit one of the three `cycle*` ops, or when a
player-used ability with `cooldown` is an acceptable reading.

### 7.2b Passive ops of story 15.7

| Op | Parameters | Effect |
|---|---|---|
| `dodge` | `oneIn` | Avoids one attack in N |
| `miss` | `oneIn` | Its own attacks fail one time in N |
| `splash` | `who: "nearest"` or `"others"`, `pct` | A share of its hit on the nearest other card / on all the others |
| `ignoreEffects` | — | The abilities of the card it attacks do nothing during the attack |
| `pierce` | — | Ignores shields and damage reductions |
| `damageTaken` | `who: "self"`, `when: "attacking"` | Only what is dealt back when it attacks |
| `noRetaliation` | `firstTurns` | During its first N turns after its arrival |
| `surviveDeath` | `sacrifice: true` | Another of its player's characters (least ATK) dies instead; nothing when it is alone |
| `onAttack` | `allyTargetOn: [4, 6]` | On these results the hit goes to another card of its own side |

### 7.2c Passive ops of story 15.8

All read `every`, `firstTurns` and `if` like the others.

| Op | Parameters | Effect |
|---|---|---|
| `taunt` | — | Enemies must attack it (or another taunting card) first; `precision` ignores it |
| `untouchable` | — | Neither attacked nor chosen by an enemy effect (area effects still hit). It no longer protects its player |
| `cannotAttack` | — | Cannot attack while it applies |
| `guard` | — | Takes the first hit of the turn aimed at another of its player's characters |
| `convertDamage` | — | The damage it would take becomes PV for its player |
| `lifesteal` | `pct` | Healed by a share of the damage its attacks deal |
| `lockPlay` | `categories` | The opponent cannot play these cards while it is on the table |

### 7.3 Multi-body cards

```json
{ "id": "mx-sentinels", "category": "character", "hp": [100, 100, 100], "atk": [40, 40, 40], "bodies": 3, … }
```

- `hp` and `atk` are arrays of the same length; `bodies` repeats that length.
- Damage goes to the first living body; damage beyond that body's HP is lost. The card dies when every body is at 0.
- Attacks per turn = number of living bodies; the ATK used is the first living body's. Displayed HP = sum of living bodies.
- `modify` / auras apply to **each** body. `heal` heals each body and revives dead ones, except on a card with an `onBodyDeath` ability. `setStats` with `hp` lowers each living body to that value.
- Death prevention sets the last body to the given HP.
- `summonFrom.double` and `copyStats` are computed from totals and give odd results on multi-body cards: avoid combining them.

---

## 8. French phrase → encoding

Unless said otherwise the kind follows the text: "À l'arrivée" → `onPlay`; a spell's effect → `active`;
"Attaque spéciale" → `attack`; "Tant que… / toujours" → `passive`.

### Stats

| French | Encoding |
|---|---|
| +70 ATQ à toutes vos cartes (one shot, permanent) | `{ "op": "modify", "target": "allAllies", "atk": 70 }` |
| … jusqu'à la fin du tour | add `"turns": 1` (when applied to your cards during your turn) |
| … pendant 2 tours | `"turns": 2` (§4.1) |
| Toutes vos cartes gagnent +20 ATQ tant que X est en jeu | on X, `passive`: `{ "op": "aura", "who": "allies", "atk": 20 }` |
| Vos autres cartes gagnent… (tant que) | `aura` with `"who": "otherAllies"` |
| Les cartes du monde de X gagnent +30 ATQ / +50 PV (one shot, both sides) | `{ "op": "modify", "target": "all", "filter": { "set": "x" }, "atk": 30, "hp": 50 }` |
| Vos cartes du monde de X gagnent… (terrain or "tant que") | `passive`: `{ "op": "aura", "who": "allies", "filter": { "set": "x" }, "atk": 30 }` |
| Vos guerriers gagnent… | `"filter": { "role": "guerrier" }` |
| Topper gagne… (named card) | `"filter": { "ids": ["hs-topper"] }` with `chosenAlly` / `allAllies` / `aura` |
| Une carte adverse perd 30 ATQ (jusqu'à la fin de la partie) | `{ "op": "modify", "target": "chosenEnemy", "atk": -30 }` |
| Les cartes adverses ont −20 ATQ tant que X est en jeu | `passive`: `{ "op": "aura", "who": "enemies", "atk": -20 }` |
| Gagne +30 ATQ tant que Y est sur la table adverse / sur votre table | `aura` `"who": "self"` with `"if": { "enemyOnBoard": "…" }` / `{ "allyOnBoard": "…" }` |
| Gagne +80 ATQ sous 100 PV | `aura` `"who": "self"`, `"if": { "selfHpBelow": 100 }` |
| Gagne +30 ATQ quand il attaque une carte X | `passive`: `attackBonusVs` |
| Gagne +10 ATQ chaque fois qu'il détruit une carte | `onKill`: `{ "op": "modify", "target": "self", "atk": 10 }` |
| Copie les PV/ATQ de cette carte (others copy the source) | `copyStats` |
| Absorbe 50 % des PV/ATQ | `absorb` |
| Double l'ATQ tous les 2 tours | `passive`: `cycleAtkDouble` |
| Double l'ATQ / les PV d'une carte (one shot) | not expressible (amounts are constants); `summonFrom.double` only for a summoned named card |
| Fixe l'ATQ à 0 / échange ATQ et PV | not expressible |
| +10 ATQ par carte X en jeu / par carte en main | `modify` with a computed number `{ "n": 10, "per": {…} }` (one-shot, not an aura) |

### Damage, healing, destruction

| French | Encoding |
|---|---|
| Inflige X dégâts à un personnage adverse | `{ "op": "damage", "target": "chosenEnemy", "amount": X }` |
| … à jusqu'à 2 personnages adverses | add `"count": 2`; "exactement 2": add `"exactly": true` |
| … à tous les personnages adverses | `damageEnemies` (ignores immunity) or `damage` + `allEnemies` |
| … à toutes les cartes (both sides) | `{ "op": "damage", "target": "all", "amount": X }` |
| … à un personnage adverse au hasard | `"target": "randomEnemy"` |
| … à la carte adverse la plus forte (ATQ) | `"target": "highestAtkEnemy"` |
| … et Y aux voisins | `"adjacent": Y` |
| … à l'attaquant (quand il est attaqué) | `onAttacked`: `{ "op": "damage", "target": "attacker", "amount": X }` |
| Il perd 10 PV au début de votre tour | `startOfTurn`: `{ "op": "damage", "target": "self", "amount": 10 }` |
| Inflige X dégâts au joueur adverse / à ses PV | **not expressible** |
| Rend X PV au joueur | **not expressible** |
| Inflige autant de dégâts que son ATQ | not expressible (only `enemiesHitAdjacent` does this, for its fixed pattern) |
| Soigne X PV à une de vos cartes / à toutes | `{ "op": "heal", "target": "chosenAlly" \| "allAllies", "amount": X }` |
| Soigne entièrement | `heal` with `"amount": 9999` |
| Guérit des effets négatifs | `cleanse` |
| Retire tous les effets (bonus et malus) | `reset` |
| Remet à neuf + immunité | `[ { "op": "cleanse", "target": "chosenAlly" }, { "op": "status", "target": "previous", "status": "immune" } ]` |
| Détruit une carte adverse (character) | `{ "op": "destroy", "target": "chosenEnemy" }` |
| Détruit un terrain / un équipement / n'importe quelle carte | `{ "op": "destroy", "target": "chosenCard" }` (cannot be restricted to terrains only) |
| Détruit tous les personnages adverses | `{ "op": "destroy", "target": "allEnemies" }` |
| Détruit les cartes « A », « B » | `{ "op": "destroyWhere", "ids": [ … ] }` |
| Détruit la carte la plus faible / de moins de 100 PV | not expressible (no stat filter); `duel` covers "celui qui a le moins d'ATQ des deux choisis" |
| Dégâts mortels | `passive` `cycleLethal` only (every N turns); "toujours mortel" not expressible, "détruit la cible" as an `attack` ability: `destroy` |
| Empoisonne (n tours) | `{ "op": "status", "target": "chosenEnemy", "status": "poison", "amount": 20, "turns": n }` |
| Bouclier de X | `{ "op": "status", …, "status": "shield", "amount": X }` |
| Subit −50 % de dégâts (your cards / a family) | `passive`: `damageTaken`, `"multiplier": 0.5` |
| Les cartes adverses subissent le double de dégâts | `passive`: `{ "op": "damageTaken", "who": "enemies", "multiplier": 2 }` |
| Une carte choisie subit −50 % de dégâts | not expressible (`damageTaken` is by side and set only) |

### Cards, hand, deck, coins

| French | Encoding |
|---|---|
| Piochez N cartes | `{ "op": "draw", "count": N }` |
| Piochez jusqu'à avoir la main pleine | not expressible (`count` is fixed; cards drawn into a full hand are lost) |
| Piochez N cartes du deck adverse | `{ "op": "draw", "count": N, "who": "opponentPile" }` |
| Regardez les N prochaines cartes et gardez-en jusqu'à M | `{ "op": "lookAndPick", "look": N, "pick": M }` (last effect) |
| Reprenez jusqu'à N cartes de votre cimetière (au choix) | `{ "op": "lookAndPick", "from": "graveyard", "pick": N }` |
| Reprenez la dernière carte de votre cimetière | `{ "op": "draw", "from": "graveyard", "count": 1 }` |
| Cherchez une carte précise / un personnage dans votre deck | **not expressible** |
| L'adversaire pioche / vous montre sa main | not expressible |
| L'adversaire défausse une carte au hasard | `discardRandom` (repeat for N) |
| L'adversaire / vous défaussez une carte au choix | **not expressible** |
| Renvoyez jusqu'à 2 de vos personnages dans votre main | `{ "op": "returnToHand", "target": "chosenAlly", "count": 2 }` |
| Renvoyez une carte adverse dans la main | `"target": "chosenEnemy"` (characters) or `"chosenCard"` (any card, either side) |
| Il retourne dans votre main (quand il est attaqué) | `onAttacked`: `[ { "op": "cancelAttack" }, { "op": "returnSelf" } ]` |
| Ne peut pas être renvoyé dans la main | `passive`: `{ "op": "immuneTo", "kinds": ["bounce"] }` |
| Si « X » est dans une main ou un cimetière, il arrive sur votre terrain | `summonFrom` with `ids` and `zones` |
| Ressuscitez un personnage de votre cimetière (au choix) sur le terrain | not expressible (to hand: `lookAndPick` from graveyard) |
| Prenez le contrôle d'une carte adverse | not expressible, except a named card via `summonFrom` + `"enemyBoard"` |
| +N pièces ce tour | `{ "op": "coinBonus", "amount": N }` |
| Plafond de stock +N | `passive`: `{ "op": "coinCap", "amount": N }` |
| Jouez une carte gratuitement | `playFree` |
| +1 pièce à chaque tour | `startOfTurn`: `coinBonus` (lost if unspent that turn) |
| L'adversaire perd N pièces / vos cartes coûtent 1 de moins | **not expressible** |
| L'adversaire ne peut pas poser de terrain au prochain tour | `lockTerrain` |

### Combat, control, protection

| French | Encoding |
|---|---|
| Peut attaquer dès qu'il est posé | `passive`: `{ "op": "haste" }` |
| … si X est sur votre table | `{ "op": "haste", "ifAlly": "<id>" }` |
| Peut attaquer 2 fois par tour (always) | `passive`: `{ "op": "multiAttack", "count": 2 }` |
| Un de vos personnages peut attaquer une deuxième fois ce tour | `{ "op": "extraAttack", "target": "chosenAlly", "count": 1, "turns": 1 }` |
| Si sa cible meurt, il peut ré-attaquer | `passive`: `{ "op": "onKill", "reattack": true }` |
| Ses attaques ne provoquent pas de riposte / attaque à distance | `passive`: `noRetaliation` |
| Attaque n'importe quelle cible, même protégée, sans riposte | `{ "op": "status", "target": "self", "status": "precision", "turns": 1 }`, then the player attacks |
| Peut attaquer pendant le tour adverse | `reaction`: `counterAttack` |
| Ne peut pas attaquer pendant 1 tour (enemy) | `{ "op": "status", "target": "chosenEnemy" \| "allEnemies", "status": "stunned", "turns": 1 }` |
| Réduit au silence (1 tour) | `{ "op": "status", "target": "chosenEnemy", "status": "silence", "turns": 1 }`; "toutes les cartes": `"target": "all"` |
| Ne peut pas être réduit au silence | `passive`: `{ "op": "immuneTo", "kinds": ["silence"] }` |
| Ne peut pas être ciblé par les sorts (always) | `passive`: `{ "op": "immuneTo", "kinds": ["spells"] }` |
| … pendant 2 tours après sa pose | `passive`: `spellImmuneAfterPlay` |
| Immunité aux effets adverses (a chosen card) | `{ "op": "status", …, "status": "immune" }` (+ `turns`) |
| Insensible aux dégâts et aux effets (for N turns) | `{ "op": "status", …, "status": "insensible", "turns": N }` |
| Insensible un tour sur 2 | `passive`: `cycleInsensible` (damage only) |
| **Ne peut pas être attaqué** / doit être attaqué en premier (provocation) | **not expressible**. Close: `insensible` (can be attacked, takes 0), or `onAttacked` + `cancelAttack` (the attack is wasted) |
| Quand il est attaqué, lancez un dé : sur 1-2 l'attaque est annulée | `onAttacked`: `dice` → `cancelAttack` |
| Renvoie les dégâts à l'attaquant | fixed amount only: `onAttacked` + `damage` on `attacker`; "the same damage": not expressible |
| Quand il meurt, … | `onDeath` |
| Quand une de vos cartes / une carte adverse meurt, … | not expressible (only `cancelDeath` / `returnOnDeath` react to an ally's death) |
| Survit à la mort (reste à 10 PV) | `passive`: `surviveDeath`; for an ally: `reaction` `cancelDeath` |
| Les ennemis s'attaquent entre voisins | `enemiesHitAdjacent` |

### Frequency, choice, dice

| French | Encoding |
|---|---|
| Tous les 2 tours (player-used) | `attack` ability starting with `{ "op": "cooldown", "every": 2 }` |
| Tous les 2 tours (automatic effect) | only `cycleAtkDouble` / `cycleInsensible` / `cycleLethal`; otherwise not expressible |
| Une fois par partie / usage unique (player-used) | first effect `{ "op": "oncePerGame" }` |
| Une fois par partie (death prevention) | `"oncePerGame": true` on `cancelDeath` / `returnOnDeath` |
| Une fois par tour (a trigger) | not expressible (triggers fire every time) |
| Début de votre tour / fin de votre tour | `startOfTurn` / `endOfTurn` |
| Début du tour adverse | not expressible |
| Quand vous posez une carte X / un sort | `onAllyPlayed` + ability `filter` (`set`, `category`, `role`, `ids`) |
| Quand l'adversaire pose une carte | `onEnemyPlayed` (+ `filter`) |
| Lancez un dé : 1-3 …, 4-6 … | `dice` with one branch per result range |
| Pile ou face | `dice` 1-3 / 4-6 |
| Au choix : A OU B (character, on arrival) | one `onPlay` ability with `chooseOne` |
| Au choix (spell with two named effects) | two `choice` abilities + card `"choice": "exclusive"` |
| Si X est en jeu, [one-shot effect] | not expressible (conditions exist only on `aura`, `haste`, `summonFrom`) |
| L'adversaire choisit… | not expressible |

### Terrains and equipment

| French | Encoding |
|---|---|
| Terrain : vos cartes X gagnent +N | `terrain`, `passive` `aura` with `filter.set` |
| Terrain : −50 % de dégâts pour vos cartes X | `terrain`, `passive` `damageTaken` |
| Terrain : plafond de pièces +N | `terrain`, `passive` `coinCap` |
| Terrain : à chaque tour, … | `terrain` with a `startOfTurn` / `endOfTurn` ability (targets are characters) |
| Équipement : donne +N à un de vos personnages | `equipment` (or `spell`), `onPlay` / `active`: `modify` + `chosenAlly`. The bonus is a plain permanent modifier; it does not depend on the equipment afterwards |
| Équipement attaché qui suit / meurt avec son porteur | not expressible |

### GDD keywords

| Keyword | Encoding |
|---|---|
| Barrage | built-in rule (no encoding) |
| Hâte | `haste` · Multi-attaque (n): `multiAttack` · À distance: `noRetaliation` · Mortel: `cycleLethal` |
| Silence, Poison (n), Bouclier (x), Immunité, Insensible | `status` (§4.2) |
| Guérir: `cleanse` · Soin (x): `heal` · Absorber: `absorb` / `absorbAllyAtk` · Copier: `copyStats` |
| Renvoyer: `returnToHand` · Invoquer depuis: `summonFrom` · Adjacent: `damage.adjacent`, `enemiesHitAdjacent` |
| Bonus de pièces (+n): `coinBonus` · Plafond de stock (+n): `coinCap` |
| Tous les N tours: §7.2 · Usage unique: `oncePerGame` · Choix exclusif: `choice` / `chooseOne` · Jusqu'à N: `count` (§3.3) |

---

## 9. Not expressible today

Mark these abilities `{ "op": "unsupported", "note": … }`. "Close" names what exists, when it is an
acceptable reading only if Root agrees (it changes the rule).

| Mechanic | Status | Close |
|---|---|---|
| Attack restrictions by target ("cannot attack X") | Missing | `cannotAttack` (any target) |
| Discarding **chosen** cards (yours or the opponent's), discard as a cost, discarding a whole hand | Missing | `discardRandom` (one random card of the opponent, repeatable) |
| Searching the deck for a card **type**; milling | Missing (a **named** card: `fetch`) | `lookAndPick`, `reorder`, `fetch`, `playTop` |
| Making the opponent draw; the opponent choosing or showing cards over several turns | Missing (see the hand: `lookAtHand`; give the top card: `giveTop`) | — |
| Reviving a spell so that it resolves again; reviving onto the opponent's table | Missing (characters: `revive`) | `revive` `to: "hand"` |
| Effects lasting "until X dies / leaves" on other cards | Only as an `aura` (or `damageTaken`, `coinCap`) carried by X itself | Fixed `turns`, or permanent |
| "Until the start of your next turn" (opponent's turn only) | Missing | `turns: 2` on your card (also covers your next turn) |
| Conditions on one-shot effects: "si X est en jeu", "si vous avez moins de PV", "si la cible est blessée", "si votre main est vide" | Missing: no `if` on executable ops | `aura.if` (`allyOnBoard`, `enemyOnBoard`, `selfHpBelow`), `haste.ifAlly`, `summonFrom` … `else`, `dice` |
| Variable amounts: "par carte en jeu", "autant que son ATQ", "la moitié de ses PV", dice result as a number, ×2 of a stat | Missing: every amount is a constant | `absorb` (percent), `copyStats`, `cycleAtkDouble`, `enemiesHitAdjacent`, `summonFrom.double` |
| Setting or swapping stats (ATQ = 0, échange ATQ/PV, PV = 10) | Missing | `modify` with constants; `copyStats` (to the source's stats) |
| Target by status, "la plus faible", random ally, lowest ATK | Missing (stat, cost, rarity, category, wounded: filters of §3.2) | `highestAtkEnemy`, `randomEnemy` |
| Restricting a target to terrains or to equipment only | Missing (no `category` in effect filters) | `chosenCard` (any card on the table), `destroyWhere` by ids |
| Triggers: a card is healed, discarded, returned to hand; start / end of the **opponent's** turn; a player loses HP | Missing | `onDraw`, `onDamaged`, `onAllyDeath`… |
| "Every N turns" automatic effects other than ATK doubling, insensibility, lethal strikes | Missing | `cooldown` on a player-used ability; `startOfTurn` every turn |
| Always-lethal attacks; ignoring shields; unpreventable or unreducible damage | Missing | `cycleLethal`; `destroy` (never prevented) |
| Per-card damage reduction or vulnerability, flat reduction ("−20 dégâts reçus") | Missing: `damageTaken` is a multiplier by side and set | `shield`, `insensible` |
| Changing hand size or slots, moving a card to another slot | Missing | — |
| A `chooseOne` nested in a die branch or in another effect | Missing (top level only; more than two options need `labels`) | — |
