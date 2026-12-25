import type { Card } from '@cinecards/cards';

export type PlayerId = 0 | 1;
/** shared: one common pile; randomSplit: the common pile cut in two; constructed: one 50-card deck per player (story 10.1). */
export type DeckMode = 'shared' | 'randomSplit' | 'constructed';
export type SlotKind = 'characters' | 'terrains' | 'spells';
export type Catalog = ReadonlyMap<string, Card>;

export interface Modifier {
  source: string; // instance id of the card granting it, or a rule name
  label: string; // ability name shown to players
  atk: number;
  hp: number;
  turnsLeft?: number; // undefined = permanent; counted down at the end of the owner's turns
}

export interface Status {
  kind: 'silence' | 'poison' | 'shield' | 'immune' | 'insensible' | 'stunned' | 'extraAttack' | 'precision' | 'spellImmune' | 'haste' | 'dodge' | 'sealed' | 'vulnerable' | 'asleep' | 'untouchable' | 'hitsAtk';
  amount?: number; // shield points / poison damage
  /** `dodge` (story 15.7): attacks still avoided, or one attack avoided in N. */
  times?: number;
  oneIn?: number;
  /** `untouchable` (story 15.8): cannot be attacked, but can still be chosen by effects. */
  attackOnly?: true;
  /** Ends when its source leaves the table (story 15.7). */
  bound?: true;
  turnsLeft?: number; // undefined = permanent
  source: string;
}

export interface CardInstance {
  iid: string;
  cardId: string;
  owner: PlayerId;
  damage: number; // single-body damage taken
  bodyDamage?: number[]; // multi-body cards: damage per body
  /** Story 15.7: bodies that died; healing or a PV bonus does not bring them back (`regrow` does). */
  deadBodies?: boolean[];
  /** Story 15.7: times it was attacked since it arrived ("esquive 1 attaque sur 2"). */
  attackedCount?: number;
  /** Story 15.7: the last card it attacked. */
  lastTarget?: string;
  /** Story 15.8: the turn it last took a hit in place of an ally (`guard`). */
  guardedOn?: string;
  /** Story 15.7: how it comes back from the hand: a share of its cost, a change of its printed stats (percent). */
  replay?: { costPct?: number; statsPct?: number };
  /** Story 15.9: abilities it has lost (their place in the list), and those it got from other cards (`source`: who gave them). */
  lost?: number[];
  gained?: { cardId: string; ability: number; source: string; bound?: true }[];
  /** Story 15.9: it is on the table of a player who is not its own: `home` is; `until`: it goes back after that turn of its controller. */
  control?: { home: PlayerId; until?: number };
  /** Story 15.11: laid face down; it does nothing but wait for its trap, and shows itself when it acts or is hurt. */
  faceDown?: true;
  /** Story 15.12: its player's turn when it last attacked; the last die it keeps (`dice.keep`). */
  lastAttackTurn?: number;
  rolled?: number;
  /** Story 15.10: the character that wears this equipment; cards that die with this one. */
  wornBy?: string;
  linked?: string[];
  /** Story 15.9: the last card that damaged it. */
  lastHitBy?: string;
  modifiers: Modifier[];
  statuses: Status[];
  usedAbilities: number[]; // indexes of active abilities used since played
  playedOnTurn: number; // owner's turn number when it entered the table (0 = not on table)
  attacksUsed: number;
  attackCount?: number; // total attacks since it entered the table (alternating abilities)
  survivals?: number; // times a "survive death" passive was used
  reactedOn?: string; // key of the opponent turn during which it last reacted
  /** Story 15.6: times a triggered ability with a `limit` resolved (`turn`: the turn of the last one). */
  fired?: Record<number, { n: number; turn: string }>;
  abilityTurns?: Record<number, number>; // ability index -> owner turn it was last used (cooldowns)
}

export interface PlayerState {
  hp: number;
  coins: number;
  coinCap: number;
  turnNumber: number; // this player's own turn counter
  hand: string[];
  graveyard: string[];
  deck: string[]; // own pile (randomSplit and constructed modes); unused in shared mode
  characters: (string | null)[];
  terrains: (string | null)[];
  spells: (string | null)[];
  bonusCoins: number; // coins granted for this turn only (may exceed the cap)
  freePlay: boolean; // next card costs nothing
  /** Story 15.5 (all optional: absent in older states). Cards of `maxCost` or less are free during turn `turn`. */
  freeUnder?: { maxCost: number; turn: number; left?: number; keep?: number; used?: string[] };
  /** Coins taken off the cost of the next card played. */
  discountNext?: number;
  /** Timed cost changes for the cards this player plays, while turnNumber <= until. */
  costMods?: { multiplier?: number; add?: number; until: number }[];
  /** Cap raises: permanent, or while turnNumber <= until. */
  capBonus?: { amount: number; until?: number }[];
  /** Applied at the start of this player's next turn: extra coins, a ceiling on the stock, coins handed to the opponent. */
  nextIncome?: { add?: number; max?: number; give?: number; lose?: number };
  noTerrainUntil: number; // cannot play terrains while turnNumber <= this
  /** Story 15.2: no card is drawn at the start of the turn while turnNumber <= this. Absent in older states. */
  noDrawUntil?: number;
  /** Story 15.8, all optional, while turnNumber <= until: kinds of cards it cannot play (none listed = any card),
   * most characters it may have when playing one, turns without attacks or abilities; then extra turns to come. */
  playLocks?: { categories?: string[]; until: number }[];
  boardLimit?: { max: number; until: number };
  noActionUntil?: number;
  extraTurns?: number;
  /** Story 15.12: nothing takes its coins any more. */
  coinsSafe?: true;
  /** Story 15.11: its next character is laid face down. */
  nextFaceDown?: true;
  /** Story 15.10: its next transformed card may be played without its first form. */
  freeForm?: true;
  usedOncePerGame: string[]; // "iid:ability" keys
}

/** What woke an ability (story 11.4). `active` / `choice` / `attack` are used by the player; the rest are triggered. */
export type TriggerKind =
  | 'onPlay'
  | 'onAllyPlayed'
  | 'onEnemyPlayed'
  | 'onDeath'
  | 'startOfTurn'
  | 'endOfTurn'
  | 'onAttack'
  | 'onAttacked'
  | 'onKill'
  | 'onAllyDeath'
  | 'onEnemyDeath'
  | 'onDamaged'
  | 'afterAttack'
  | 'onAllyAttack'
  | 'onEnemyAttack'
  | 'onDraw'
  | 'onBodyDeath'
  | 'onRevived'
  | 'beforeEnemyAttack'
  | 'attack'
  | 'active'
  | 'choice'
  | 'reaction';

/** One chosen-target request of an ability: pick between `min` and `count` of `options`. */
export interface TargetRequest {
  spec: string;
  count: number;
  min: number;
  options: string[];
}

/** A triggered ability waiting to resolve (resolved in order; it may first ask its controller to choose). */
export interface QueuedAbility {
  source: string;
  ability: number;
  player: PlayerId;
  trigger: TriggerKind;
  option?: number;
  /** Targets declared with the action (older clients, tests): used as given, no prompt. */
  targets?: Target[];
  /** Targets chosen at trigger time, one list per request. */
  picks?: string[][];
  fromSpell?: boolean;
  /** Story 15.6. Effects to run instead of the ability's own (`also` rules, scheduled and watched effects). */
  effects?: Record<string, unknown>[];
  /** Resolves wherever its source is now (scheduled or watched effect, whose own conditions were checked). */
  detached?: boolean;
  /** Cards chosen when the effect was scheduled: `previous` in its effects. */
  last?: string[];
  /** The card, the attacked card and the amount of the event that woke it: targets `event` / `defender`, `{ eventPct }`. */
  event?: string;
  defender?: string;
  amount?: number;
}

/** Story 15.6: an effect that waits for a turn (`schedule`) or for an event (`watch`). */
export interface OngoingEffect {
  source: string;
  ability: number;
  player: PlayerId;
  label: string;
  /** Set by a spell or an equipment: spell immunity still protects against it. */
  fromSpell?: boolean;
  effects: Record<string, unknown>[];
  /** Cards it is about, with the turn they arrived on (a card that left and came back no longer counts). */
  targets?: { iid: string; since: number }[];
  /** The source must stay on the table: the turn it arrived on. */
  since?: number;
  /** Whose turn starts count. */
  clock: PlayerId;
  /** `schedule`: turn starts left before it resolves, then every `every` turns, `times` times in all. */
  wait?: number;
  every?: number;
  times?: number;
  /** `watch`: the event kind, its filter, how many more times it may resolve (in all / per turn) and the turns left. */
  on?: TriggerKind;
  filter?: Record<string, unknown>;
  left?: number;
  perTurn?: number;
  firedOn?: { turn: string; n: number };
  turns?: number;
}

export type Pending =
  | { kind: 'reaction'; player: PlayerId; options: { iid: string; ability: number }[]; key: string }
  | { kind: 'pick'; player: PlayerId; options: string[]; count: number; min?: number; source: string; label: string; from?: 'graveyard' | 'anyGraveyard' | 'enemyHand' | 'enemyDeck' | 'deck' | 'hand'; to?: 'board' | 'top'; rest?: 'graveyard'; costPct?: number; then?: QueuedAbility }
  | { kind: 'targets'; player: PlayerId; source: string; ability: number; label: string; trigger: TriggerKind; requests: TargetRequest[] }
  | { kind: 'option'; player: PlayerId; source: string; ability: number; label: string; trigger: TriggerKind; choices: number; labels?: string[] };

export interface GameState {
  seed: number;
  rng: number;
  mode: DeckMode;
  active: PlayerId;
  firstPlayer: PlayerId;
  phase: 'main' | 'finished';
  winner: PlayerId | 'draw' | null;
  players: [PlayerState, PlayerState];
  sharedDeck: string[];
  instances: Record<string, CardInstance>;
  nextIid: number;
  pending: Pending | null;
  /** Triggered abilities waiting to resolve (story 11.4). Absent in states from older engines. */
  queue?: QueuedAbility[];
  /** Delayed, repeated and watching effects (story 15.6). Absent when there is none. */
  ongoing?: OngoingEffect[];
  /** Story 15.8: cards are not healed any more, or healing hurts them, while `owner`'s turnNumber < until (`side`: that player's cards only). */
  healRules?: { mode: 'none' | 'invert' | 'swap'; side?: PlayerId; owner: PlayerId; until: number }[];
  /** Story 15.12: the coins spent on cards go in here, until the die gives them away. */
  pot?: number;
  /** Story 15.11: during this turn (`turnKey`), what `side` deals adds PV instead of taking them. */
  invertDamage?: { side: PlayerId; turn: string };
  /** The active player ended the turn; it passes once the end-of-turn triggers are resolved. */
  endingTurn?: boolean;
}

export type Target = { kind: 'card'; iid: string } | { kind: 'player'; player: PlayerId };

export type Action =
  | { type: 'playCard'; player: PlayerId; iid: string; slot?: number; targets?: Target[]; option?: number }
  | { type: 'attack'; player: PlayerId; attacker: string; target: Target }
  | { type: 'useAbility'; player: PlayerId; iid: string; ability: number; targets?: Target[]; option?: number }
  | { type: 'react'; player: PlayerId; iid: string; ability: number; target?: Target }
  | { type: 'choose'; player: PlayerId; picks: string[] }
  | { type: 'chooseTargets'; player: PlayerId; targets: string[][] }
  | { type: 'chooseOption'; player: PlayerId; option: number }
  | { type: 'pass'; player: PlayerId }
  | { type: 'endTurn'; player: PlayerId }
  | { type: 'concede'; player: PlayerId };

export type GameEvent =
  | { type: 'gameStarted'; firstPlayer: PlayerId; mode: DeckMode }
  | { type: 'turnStarted'; player: PlayerId; turnNumber: number }
  | { type: 'coinsGained'; player: PlayerId; amount: number; total: number }
  /** Story 15.5: `player` loses `amount` coins; `to` receives them when set (a theft or a payment). */
  | { type: 'coinsLost'; player: PlayerId; amount: number; to?: PlayerId }
  | { type: 'cardDrawn'; player: PlayerId; iid: string }
  | { type: 'cardBurned'; player: PlayerId; iid: string }
  | { type: 'deckReshuffled'; player: PlayerId | 'shared'; size: number }
  | { type: 'deckEmpty'; player: PlayerId }
  | { type: 'cardPlayed'; player: PlayerId; iid: string; cardId: string; zone: SlotKind | 'resolved'; slot?: number; cost: number; faceDown?: true }
  /** Story 15.11: a face-down card turns over; a card is cancelled by a trap, and goes to `to`. */
  | { type: 'cardRevealed'; player: PlayerId; iid: string; cardId: string }
  | { type: 'cardCountered'; player: PlayerId; iid: string; to: 'graveyard' | 'hand' | 'enemyGraveyard' }
  | { type: 'attackDeclared'; player: PlayerId; attacker: string; target: Target }
  | { type: 'damageDealt'; source: string; target: string; amount: number; absorbed: number }
  | { type: 'cardDestroyed'; iid: string; owner: PlayerId }
  | { type: 'playerDamaged'; player: PlayerId; amount: number; hp: number }
  | { type: 'playerHealed'; player: PlayerId; amount: number; hp: number }
  | { type: 'turnEnded'; player: PlayerId }
  | { type: 'conceded'; player: PlayerId }
  | { type: 'gameOver'; winner: PlayerId | 'draw' }
  | { type: 'abilityUsed'; iid: string; ability: number; name: string; player: PlayerId; trigger?: TriggerKind }
  | { type: 'modified'; target: string; atk: number; hp: number; label: string }
  | { type: 'statusApplied'; target: string; status: Status['kind']; turns?: number }
  | { type: 'healed'; target: string; amount: number }
  | { type: 'cleansed'; target: string }
  | { type: 'returnedToHand'; iid: string; owner: PlayerId }
  | { type: 'summoned'; iid: string; player: PlayerId; from: string }
  | { type: 'abilitiesLost'; target: string; names: string[] }
  | { type: 'abilitiesGained'; target: string; names: string[] }
  | { type: 'returnedToDeck'; iid: string; owner: PlayerId }
  | { type: 'diceRolled'; player: PlayerId; value: number; label: string }
  | { type: 'coinBonus'; player: PlayerId; amount: number }
  | { type: 'cardDiscarded'; player: PlayerId; iid: string }
  /** A card changes hands without being played (story 15.2): `player` receives it from `from`'s hand, pile, graveyard or table. */
  | { type: 'cardTaken'; player: PlayerId; from: PlayerId; iid: string; zone: 'hand' | 'deck' | 'graveyard' | 'board' }
  | { type: 'handsSwapped'; player: PlayerId }
  | { type: 'decksSwapped'; player: PlayerId }
  | { type: 'deathPrevented'; iid: string; label: string }
  | { type: 'attackCancelled'; attacker: string; label: string }
  | { type: 'reactionOffered'; player: PlayerId }
  | { type: 'reactionPassed'; player: PlayerId }
  | { type: 'pickOffered'; player: PlayerId; count: number }
  | { type: 'targetsOffered'; player: PlayerId; iid: string; name: string; trigger: TriggerKind }
  | { type: 'picked'; player: PlayerId; count: number }
  | { type: 'chainLimitReached' };

export type ErrorCode =
  | 'GAME_OVER'
  | 'NOT_YOUR_TURN'
  | 'CARD_NOT_IN_HAND'
  | 'NOT_ENOUGH_COINS'
  | 'SLOT_OCCUPIED'
  | 'WRONG_SLOT'
  | 'NO_FREE_SLOT'
  | 'NOT_ON_BOARD'
  | 'SUMMONING_SICK'
  | 'NO_ATTACK_LEFT'
  | 'TARGET_PROTECTED'
  | 'INVALID_TARGET'
  | 'NOT_SUPPORTED_YET'
  | 'NO_SUCH_ABILITY'
  | 'ABILITY_USED'
  | 'SILENCED'
  | 'STUNNED'
  | 'ASLEEP'
  | 'CANNOT_ATTACK'
  | 'TAUNTED'
  | 'UNTOUCHABLE'
  | 'ACTIONS_LOCKED'
  | 'PLAY_LOCKED'
  | 'BOARD_LIMIT'
  | 'NEEDS_FORM'
  | 'PENDING_DECISION'
  | 'NOTHING_PENDING'
  | 'INVALID_CHOICE'
  | 'TERRAIN_LOCKED';

export interface RuleError {
  code: ErrorCode;
  params?: Record<string, string | number>;
}

export type ApplyResult = { ok: true; state: GameState; events: GameEvent[] } | { ok: false; error: RuleError };
