import { z } from 'zod';

/** Every category has a rarity (story 11.7): the category is shown by the cost token, the rarity by the gem and ornaments. */
export const RaritySchema = z.enum(['common', 'rare', 'epic', 'legendary']);
export const CategorySchema = z.enum(['character', 'spell', 'equipment', 'terrain']);
/** Element icons printed on Root's cards. The first four come from the Matrix set; leaf, flame and drop arrived with the import (story 9.1). */
export const PowerIconSchema = z.enum(['bolt', 'star', 'fist', 'eye', 'leaf', 'flame', 'drop']);
/**
 * Ability kinds (triggers) known today (story 11.4). `kind` itself accepts any string so a card with a new
 * trigger still loads; the engine's support check (`unsupportedReason`) then refuses it until it is implemented.
 * - attack: used instead of the character's normal attack, once per turn (same eligibility, haste included)
 * - onPlay / onDeath / onAllyPlayed / onEnemyPlayed / startOfTurn / endOfTurn / onAttack / onAttacked / onKill: triggered effects
 * - onAllyDeath / onEnemyDeath / onDamaged / afterAttack / onAllyAttack / onEnemyAttack: triggered effects (story 15.6)
 * - onDraw (its player draws) / onBodyDeath (one body of a multi-body card dies): triggered effects (story 15.7)
 * - onRevived (a card of the graveyard comes back to a table; `filter` reads the card that brought it back): story 15.9
 * - active: legacy activated ability (spells: the spell's effect; characters: once per placement, or `cooldown` / `oncePerGame`)
 */
export const AbilityKindSchema = z.enum([
  'attack',
  'active',
  'passive',
  'onPlay',
  'onAllyPlayed',
  'onEnemyPlayed',
  'onDeath',
  'startOfTurn',
  'endOfTurn',
  'onAttack',
  'onAttacked',
  'onKill',
  'onAllyDeath',
  'onEnemyDeath',
  'onDamaged',
  'afterAttack',
  'onAllyAttack',
  'onEnemyAttack',
  'onDraw',
  'onBodyDeath',
  'onRevived',
  'beforeEnemyAttack',
  'reaction',
  'choice',
  'flavor',
]);

/** Which played cards wake an onAllyPlayed / onEnemyPlayed ability. */
export const TriggerFilterSchema = z
  .object({ set: z.string(), category: z.string(), role: z.string(), ids: z.array(z.string()) })
  .partial()
  .passthrough();

/** Machine-readable effect. The op vocabulary is defined by the engine's effect DSL (epic 3). */
export const EffectSchema = z.object({ op: z.string().min(1) }).passthrough();

export const AbilitySchema = z.object({
  name: z.string().min(1),
  power: z.object({ icon: PowerIconSchema, count: z.number().int().min(1).max(4) }),
  kind: z.union([AbilityKindSchema, z.string().min(1)]),
  text: z.string().min(1),
  /** onAllyPlayed / onEnemyPlayed only: restricts the played cards that trigger it. */
  filter: TriggerFilterSchema.optional(),
  effects: z.array(EffectSchema).optional(),
  /** Story 15.6: other rules of the same printed ability, each with its own trigger ("vous avez la charge et… à l'arrivée"). */
  also: z
    .array(z.object({ kind: z.union([AbilityKindSchema, z.string().min(1)]), filter: TriggerFilterSchema.optional(), effects: z.array(EffectSchema) }))
    .optional(),
});

const statSchema = z.union([z.number().int().nonnegative(), z.array(z.number().int().nonnegative()).min(1)]).nullable();

export const CardSchema = z
  .object({
    id: z.string().regex(/^[a-z]{2}-[a-z0-9-]+$/, 'id must look like "mx-neo"'),
    set: z.string().min(1),
    name: z.string().min(1),
    /** Short names other card texts use for this card ("Arthur", "Topper"), linked to it in those texts (story 13.1). */
    aliases: z.array(z.string().min(1)).optional(),
    /** Words card texts use for groups that no card prints: « flic », « fantôme », « féminin »… (story 15.9, content/tags.json). */
    tags: z.array(z.string().min(1)).optional(),
    rarity: RaritySchema,
    category: CategorySchema,
    role: z.string().min(1),
    cost: z.number().int().nonnegative().nullable(),
    hp: statSchema,
    atk: statSchema,
    element: PowerIconSchema.optional(),
    abilities: z.array(AbilitySchema),
    flavor: z.string().optional(),
    image: z.string().nullable(),
    choice: z.literal('exclusive').optional(),
    bodies: z.number().int().min(2).optional(),
  })
  .superRefine((card, ctx) => {
    if (card.category === 'character' && (card.hp === null || card.atk === null)) {
      ctx.addIssue({ code: 'custom', message: 'characters need hp and atk', path: ['hp'] });
    }
    if (card.category !== 'character' && (card.hp !== null || card.atk !== null)) {
      ctx.addIssue({ code: 'custom', message: 'only characters have hp and atk', path: ['hp'] });
    }
  });

export const CardSetSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  year: z.number().int(),
  family: z.string().min(1),
  source: z.string().optional(),
  cards: z.array(CardSchema).min(1),
});

export type Rarity = z.infer<typeof RaritySchema>;
export type Category = z.infer<typeof CategorySchema>;
export type PowerIcon = z.infer<typeof PowerIconSchema>;
export type AbilityKind = z.infer<typeof AbilityKindSchema>;
export type TriggerFilter = z.infer<typeof TriggerFilterSchema>;
export type Effect = z.infer<typeof EffectSchema>;
export type Ability = z.infer<typeof AbilitySchema>;
export type Card = z.infer<typeof CardSchema>;
export type CardSet = z.infer<typeof CardSetSchema>;
