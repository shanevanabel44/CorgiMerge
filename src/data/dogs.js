/**
 * FarrahMerge — 25 Rotating Neighborhood Dog NPCs & Curated 1–3 Item Order Templates
 * Existing AI portraits (barnaby, koda, louie, sunny, pip) & Colette stay intact;
 * 19 new neighborhood dogs carry distinct breed palettes & stylized placeholder portraits
 * ready for drop-in photo replacement in DOG_IMAGE_MAP.
 */

/** @type {Array<{
 *   id: string,
 *   name: string,
 *   breed: string,
 *   vibe: string,
 *   preferredChains: ('toy'|'snack'|'gear'|'care')[],
 *   quips: string[],
 *   style?: { coat: string, accent: string, ear: 'upright'|'floppy'|'round'|'fluffy', bg: string, collar: string }
 * }>} */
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
  {
    id: 'mochi',
    name: 'Mochi',
    breed: 'Shiba Inu',
    vibe: 'Sassy toasted marshmallow',
    preferredChains: ['snack', 'gear'],
    quips: [
      'I will sit. Strictly for premium biscuits.',
      'Such style. Very boardwalk. Wow.',
      'Do not touch the curly tail without snacks.',
    ],
    style: { coat: '#E89B4C', accent: '#FFF4E0', ear: 'upright', bg: '#FFE2D1', collar: '#1BBCC2' },
  },
  {
    id: 'winston',
    name: 'Winston',
    breed: 'French Bulldog',
    vibe: 'Espresso-sipping sidewalk gentleman',
    preferredChains: ['care', 'snack'],
    quips: [
      '*snorts aristocratically* One Pup Cup, please.',
      'My wrinkles require artisanal paw balm.',
      'A brisk three-minute stroll is plenty.',
    ],
    style: { coat: '#8E8884', accent: '#F2ECE7', ear: 'upright', bg: '#DDF5FA', collar: '#FF6752' },
  },
  {
    id: 'clover',
    name: 'Clover',
    breed: 'Beagle',
    vibe: 'Follows her nose into every bakery',
    preferredChains: ['snack', 'toy'],
    quips: [
      'AROOO! I smelled peanut butter three blocks away!',
      'Did someone drop a crumb? Asking for a friend.',
      'Squirrel patrol needs a fresh squeaky duck!',
    ],
    style: { coat: '#C67B3E', accent: '#FFF9F0', ear: 'floppy', bg: '#E3F8DC', collar: '#E6466F' },
  },
  {
    id: 'skye',
    name: 'Skye',
    breed: 'Australian Shepherd',
    vibe: 'Agility park superstar',
    preferredChains: ['toy', 'gear'],
    quips: [
      'Throw it again! No, faster this time!',
      'My frisbee record is safe—for now.',
      'Herding the neighborhood squirrels at 4 PM!',
    ],
    style: { coat: '#738CA8', accent: '#F7F8FA', ear: 'floppy', bg: '#DDEEFF', collar: '#FFCA3A' },
  },
  {
    id: 'pepper',
    name: 'Pepper',
    breed: 'Dalmatian',
    vibe: 'Spotted runway trendsetter',
    preferredChains: ['gear', 'care'],
    quips: [
      'Polka dots never go out of season, darling.',
      'Need a crisp bandana before the parade!',
      'Spot-check complete: zero mud allowed!',
    ],
    style: { coat: '#FFFFFF', accent: '#2D2A32', ear: 'floppy', bg: '#FFE6EC', collar: '#FF6752' },
  },
  {
    id: 'cloud',
    name: 'Cloud',
    breed: 'Samoyed',
    vibe: 'Walking smiling snowdrift',
    preferredChains: ['care', 'toy'],
    quips: [
      'Brushing me takes an hour and I love every second!',
      'Hi!! I am 98% fluff and 2% zoomies!',
      'Is it bath time or snowball time?!',
    ],
    style: { coat: '#FFFDFB', accent: '#E8F4FA', ear: 'upright', bg: '#D6F5FF', collar: '#1BBCC2' },
  },
  {
    id: 'duchess',
    name: 'Duchess',
    breed: 'Cavalier Spaniel',
    vibe: 'Velvet-eared tea party regular',
    preferredChains: ['care', 'snack'],
    quips: [
      'A gentle brush and a biscuit, if you please.',
      'My silky ears demand satin ribbons!',
      'Afternoon tea simply isn’t complete without Farrah.',
    ],
    style: { coat: '#C46334', accent: '#FFF8F0', ear: 'fluffy', bg: '#FCE4F0', collar: '#9B6CF6' },
  },
  {
    id: 'finn',
    name: 'Finn',
    breed: 'Border Collie',
    vibe: 'Straight-A honor roll pup',
    preferredChains: ['toy', 'gear'],
    quips: [
      'I organized all the tennis balls by bounce height.',
      'Agility practice starts in five minutes sharp!',
      'Ready to learn a new trick together, Farrah?',
    ],
    style: { coat: '#2D2A32', accent: '#FFFFFF', ear: 'upright', bg: '#DCFAEC', collar: '#2EC463' },
  },
  {
    id: 'peaches',
    name: 'Peaches',
    breed: 'Pomeranian',
    vibe: 'Tiny fluffball with giant opinions',
    preferredChains: ['care', 'snack'],
    quips: [
      'Excuse me! I am small but VERY glamorous!',
      'One gourmet treat, served on a cushion, please.',
      'My fluff needs a blowout before brunch!',
    ],
    style: { coat: '#FFB057', accent: '#FFF3DC', ear: 'round', bg: '#FFF0D6', collar: '#E6466F' },
  },
  {
    id: 'chico',
    name: 'Chico',
    breed: 'Chihuahua',
    vibe: 'Pocket-sized boss of Maple Lane',
    preferredChains: ['gear', 'snack'],
    quips: [
      'Don’t let the size fool you—I run this block.',
      'It is 72 degrees. Bring me a sweater immediately.',
      'Extra crunchy biscuits only, por favor!',
    ],
    style: { coat: '#D9A56C', accent: '#FFF1DB', ear: 'upright', bg: '#FFF2CC', collar: '#1BBCC2' },
  },
  {
    id: 'bruno',
    name: 'Bruno',
    breed: 'Boxer',
    vibe: 'Goofy wiggle-butt bodyguard',
    preferredChains: ['toy', 'snack'],
    quips: [
      'Wiggle mode ACTIVATED! Let’s play tug!',
      'I brought my favorite bouncy ball—wanna swap?',
      'Big paws, bigger heart, biggest appetite!',
    ],
    style: { coat: '#B56634', accent: '#FFF5E8', ear: 'floppy', bg: '#FFE8D4', collar: '#FFCA3A' },
  },
  {
    id: 'waffles',
    name: 'Waffles',
    breed: 'Pembroke Corgi',
    vibe: 'Farrah’s red-coated cousin from down the lane',
    preferredChains: ['snack', 'toy'],
    quips: [
      'Cousin Farrah! Trade you a plushie for a Pup Cup!',
      'Sploot Olympics are this Saturday!',
      'Two corgis on one block? Maple Lane isn’t ready.',
    ],
    style: { coat: '#EA8D3C', accent: '#FFFFFF', ear: 'upright', bg: '#FFF2D6', collar: '#FF6752' },
  },
  {
    id: 'atlas',
    name: 'Atlas',
    breed: 'Great Dane',
    vibe: 'Gentle giant who thinks he is a lapdog',
    preferredChains: ['snack', 'gear'],
    quips: [
      'I definitely still fit on the café patio bench!',
      'Could I get a giant-sized peanut butter bone?',
      'Careful, my tail wag clears coffee tables!',
    ],
    style: { coat: '#5B6475', accent: '#D9E0EC', ear: 'floppy', bg: '#E3ECFA', collar: '#FFCA3A' },
  },
  {
    id: 'pearl',
    name: 'Pearl',
    breed: 'Maltese',
    vibe: 'Boutique window-shopping queen',
    preferredChains: ['care', 'gear'],
    quips: [
      'Fresh towel and lavender mist—pure perfection!',
      'My paws never touch wet grass without a raincoat.',
      'Are we matching outfits for the Dog Show?!',
    ],
    style: { coat: '#FFFFFF', accent: '#FFEBF2', ear: 'fluffy', bg: '#FCE6F3', collar: '#FF85A1' },
  },
  {
    id: 'bernard',
    name: 'Bernard',
    breed: 'Bernese Mountain Dog',
    vibe: 'Cozy cabin hugger',
    preferredChains: ['gear', 'care'],
    quips: [
      'Trail leash ready! Mountains are calling!',
      'Nothing beats a warm towel after a brisk hike.',
      'Free bear hugs with every completed order!',
    ],
    style: { coat: '#2D2A32', accent: '#D97B3A', ear: 'floppy', bg: '#DCF2E8', collar: '#FF6752' },
  },
  {
    id: 'dash',
    name: 'Dash',
    breed: 'Whippet',
    vibe: 'Zoomie speed-record holder',
    preferredChains: ['toy', 'gear'],
    quips: [
      'Blink and you’ll miss my park lap!',
      'Sleek harness required for aerodynamic zoomies!',
      'Catch me at the finish line with a treat!',
    ],
    style: { coat: '#C4A88E', accent: '#FFF8F0', ear: 'floppy', bg: '#E0F7FA', collar: '#1BBCC2' },
  },
  {
    id: 'teddy',
    name: 'Teddy',
    breed: 'Chow Chow',
    vibe: 'Fluffy lion-maned philosopher',
    preferredChains: ['care', 'snack'],
    quips: [
      'This mane does not fluff itself, young corgi.',
      'A peaceful biscuit in the sunshine is wisdom.',
      'I shall observe the dog park from my throne.',
    ],
    style: { coat: '#D47A32', accent: '#FFE3B8', ear: 'round', bg: '#FFF0D4', collar: '#9B6CF6' },
  },
  {
    id: 'poppy',
    name: 'Poppy',
    breed: 'Cockapoo',
    vibe: 'Curly-eared café greeter',
    preferredChains: ['toy', 'snack'],
    quips: [
      'Every guest at Sunbeam Café gets a tail wag!',
      'Ooooh, a squeaky duck AND a biscuit?!',
      'Let’s go play by the boardwalk fountain!',
    ],
    style: { coat: '#E5A869', accent: '#FFF6E8', ear: 'fluffy', bg: '#FFE8E0', collar: '#2EC463' },
  },
  {
    id: 'ziggy',
    name: 'Ziggy',
    breed: 'Jack Russell',
    vibe: 'Spring-loaded pocket rocket',
    preferredChains: ['toy', 'gear'],
    quips: [
      'BOING! I can jump three times my own height!',
      'Squirrel spotted at 12 o’clock—need a rope tug!',
      'Adventure starts the second the leash clicks!',
    ],
    style: { coat: '#FFFFFF', accent: '#C96D2E', ear: 'floppy', bg: '#FFF5D1', collar: '#1BBCC2' },
  },
];

export const DOG_MAP = Object.fromEntries(DOG_NPCS.map((d) => [d.id, d]));

/**
 * Curated signature orders (1-, 2-, and 3-item combos!) mixed into the rotating
 * order generator when their required chains are unlocked and player level fits.
 */
export const SIGNATURE_ORDERS = [
  {
    dogId: 'louie',
    minLevel: 1,
    reqs: [{ chain: 'toy', tier: 2 }, { chain: 'snack', tier: 2 }],
  },
  {
    dogId: 'mochi',
    minLevel: 1,
    reqs: [{ chain: 'snack', tier: 3 }],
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
    dogId: 'waffles',
    minLevel: 2,
    reqs: [
      { chain: 'snack', tier: 2 },
      { chain: 'toy', tier: 2 },
      { chain: 'snack', tier: 3 },
    ],
  },
  {
    dogId: 'colette',
    minLevel: 2,
    reqs: [{ chain: 'care', tier: 3 }, { chain: 'snack', tier: 4 }],
  },
  {
    dogId: 'koda',
    minLevel: 2,
    reqs: [
      { chain: 'gear', tier: 3 },
      { chain: 'toy', tier: 3 },
      { chain: 'snack', tier: 2 },
    ],
  },
  {
    dogId: 'pip',
    minLevel: 2,
    reqs: [{ chain: 'care', tier: 2 }, { chain: 'gear', tier: 2 }],
  },
  {
    dogId: 'pepper',
    minLevel: 3,
    reqs: [
      { chain: 'gear', tier: 2 },
      { chain: 'care', tier: 3 },
      { chain: 'snack', tier: 3 },
    ],
  },
  {
    dogId: 'duchess',
    minLevel: 3,
    reqs: [{ chain: 'care', tier: 4 }, { chain: 'snack', tier: 4 }],
  },
  {
    dogId: 'atlas',
    minLevel: 4,
    reqs: [
      { chain: 'snack', tier: 4 },
      { chain: 'gear', tier: 3 },
      { chain: 'toy', tier: 3 },
    ],
  },
];
