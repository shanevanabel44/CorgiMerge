/**
 * FarrahMerge — Neighborhood Dog NPCs & Thematic Order Templates
 *
 * @typedef {{
 *   id: string,
 *   name: string,
 *   breed: string,
 *   vibe: string,
 *   quips: string[],
 *   preferredChains: ('toy'|'snack'|'gear'|'care')[]
 * }} DogNpcDef
 */

/** @type {DogNpcDef[]} */
export const DOG_NPCS = [
  {
    id: 'barnaby',
    name: 'Barnaby',
    breed: 'Grumpy Pug',
    vibe: 'Acts unimpressed until snacks appear',
    preferredChains: ['snack', 'care'],
    quips: [
      'Hmph. Make it snappy, tiny loaf.',
      'I require snacks immediately. For my dignity.',
      'No sudden zoomies while I eat, please.',
    ],
  },
  {
    id: 'koda',
    name: 'Koda',
    breed: 'Hyper Husky',
    vibe: '100% drama, 200% energy',
    preferredChains: ['gear', 'toy'],
    quips: [
      'AWOOO! Ready for an adventure RIGHT NOW?!',
      'Rain or shine, we sprint at dawn!',
      'Tug-of-war championship starts in 3... 2...!',
    ],
  },
  {
    id: 'colette',
    name: 'Colette',
    breed: 'Fancy Poodle',
    vibe: 'Neighborhood salon connoisseur',
    preferredChains: ['care', 'snack'],
    quips: [
      'Darling, a salon visit demands a Pup Cup.',
      'My curls simply must stay fabulous!',
      'Only the finest spa essentials, merci!',
    ],
  },
  {
    id: 'louie',
    name: 'Louie',
    breed: 'Sleepy Basset Hound',
    vibe: 'Napping champion with velvety ears',
    preferredChains: ['snack', 'toy'],
    quips: [
      '*yawn* Wake me when the biscuits arrive...',
      'A soft plushie sounds mighty nice for a nap.',
      'Slow and cozy wins the neighborhood.',
    ],
  },
  {
    id: 'sunny',
    name: 'Sunny',
    breed: 'Golden Retriever',
    vibe: 'Everyone’s cheerful best friend',
    preferredChains: ['toy', 'gear'],
    quips: [
      'Hi Farrah! Wanna trade toys at the park?!',
      'Everything is better with a wagging tail!',
      'Lily baked biscuits?! Best day ever!',
    ],
  },
  {
    id: 'pip',
    name: 'Pip',
    breed: 'Cheeky Dachshund',
    vibe: 'Fellow short-legged troublemaker',
    preferredChains: ['gear', 'care'],
    quips: [
      'Short-leg alliance! Need gear for a caper.',
      'Puddles are deeper when you’re our height!',
      'Got any paw balm? Been digging all morning.',
    ],
  },
];

export const DOG_MAP = Object.fromEntries(DOG_NPCS.map((d) => [d.id, d]));

/**
 * Curated signature orders mixed into the rotating order generator when
 * their required chains are unlocked and player level fits.
 */
export const SIGNATURE_ORDERS = [
  {
    dogId: 'louie',
    minLevel: 1,
    reqs: [{ chain: 'toy', tier: 2 }, { chain: 'snack', tier: 2 }],
  },
  {
    dogId: 'barnaby',
    minLevel: 1,
    reqs: [{ chain: 'snack', tier: 3 }, { chain: 'snack', tier: 2 }],
  },
  {
    dogId: 'sunny',
    minLevel: 1,
    reqs: [{ chain: 'toy', tier: 3 }, { chain: 'snack', tier: 2 }],
  },
  {
    dogId: 'colette',
    minLevel: 2,
    reqs: [{ chain: 'care', tier: 3 }, { chain: 'snack', tier: 4 }],
  },
  {
    dogId: 'koda',
    minLevel: 2,
    reqs: [{ chain: 'gear', tier: 4 }, { chain: 'toy', tier: 3 }],
  },
  {
    dogId: 'colette',
    minLevel: 4,
    reqs: [{ chain: 'care', tier: 5 }, { chain: 'snack', tier: 4 }],
  },
  {
    dogId: 'pip',
    minLevel: 3,
    reqs: [{ chain: 'gear', tier: 3 }, { chain: 'care', tier: 2 }],
  },
  {
    dogId: 'barnaby',
    minLevel: 5,
    reqs: [{ chain: 'snack', tier: 5 }, { chain: 'care', tier: 4 }],
  },
];
