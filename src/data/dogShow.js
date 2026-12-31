/**
 * FarrahMerge — Dog Show Judging Panel Sidequest Data & Scoring Engine
 * Players assemble Farrah & Lily combos from their Locker and get judged
 * by a 3-Dog Panel (Colette, Barnaby & Sunny) with 1–10 score paddles & ribbons!
 */

import { DRESSUP_MAP, LILY_MAP } from './home.js';

export const DOG_SHOW_JUDGES = [
  {
    id: 'colette',
    name: 'Colette',
    title: 'Style & Theme Critic',
    focus: 'theme',
    highQuips: [
      'Magnifique! Straight off the Maple Lane runway!',
      'Tres chic! Every piece sings the theme!',
    ],
    midQuips: [
      'Charming silhouette, darling—add one more themed piece!',
      'Very sweet, though my curls crave extra coordination.',
    ],
    lowQuips: [
      'Mon dieu, let’s visit the Locker before the encore!',
      'Brave minimalism! Try matching the show tags next time.',
    ],
  },
  {
    id: 'barnaby',
    name: 'Barnaby',
    title: 'Comfort & Drama Judge',
    focus: 'polish',
    highQuips: [
      'Hmph... I actually approve. Impeccable swagger.',
      'Now THAT is a duo worthy of extra biscuits.',
    ],
    midQuips: [
      'Respectable effort. Needs a touch more dramatic flair.',
      'Not bad, tiny loaf. Layer a jacket or hat for perfection!',
    ],
    lowQuips: [
      'Hmph. Plain fur? Even I wear my grumpy face with pride.',
      'More accessories, fewer excuses! Try again!',
    ],
  },
  {
    id: 'sunny',
    name: 'Sunny',
    title: 'Duo Synergy Judge',
    focus: 'synergy',
    highQuips: [
      'OMG!! Farrah and Lily are TOTAL twinning goals!!',
      '10/10 tail wags!! Best duo on the whole boardwalk!',
    ],
    midQuips: [
      'So cute!! Match Lily’s vibe with Farrah for max points!',
      'Big smiles all around—you two are adorable!',
    ],
    lowQuips: [
      'I still love you both! Dress up Lily AND Farrah together!',
      'You’re always winners to me—add matching Locker pieces!',
    ],
  },
];

export const DOG_SHOW_EVENTS = [
  {
    id: 'show_cafe',
    name: 'Sunbeam Café Strut',
    subtitle: 'Effortless Parisian café & cozy brunch vibes',
    tags: ['cafe', 'chic'],
    tagLabels: ['Café', 'Chic'],
    accent: '#FF6752',
    rewards: {
      bronze: { treats: 35, bones: 0, label: 'Bronze Ribbon' },
      silver: { treats: 65, bones: 1, label: 'Silver Ribbon' },
      gold: { treats: 105, bones: 2, label: 'Gold Ribbon' },
      best: { treats: 160, bones: 4, label: 'Best in Show!' },
    },
  },
  {
    id: 'show_rainy',
    name: 'Puddle-Proof Runway',
    subtitle: 'Splash-ready slickers, scarves & cozy layers',
    tags: ['rainy', 'cozy'],
    tagLabels: ['Rainy', 'Cozy'],
    accent: '#1BBCC2',
    rewards: {
      bronze: { treats: 40, bones: 0, label: 'Bronze Ribbon' },
      silver: { treats: 75, bones: 1, label: 'Silver Ribbon' },
      gold: { treats: 120, bones: 2, label: 'Gold Ribbon' },
      best: { treats: 185, bones: 4, label: 'Best in Show!' },
    },
  },
  {
    id: 'show_garden',
    name: 'Blossom Garden Tea',
    subtitle: 'Sunny florals, sundresses & meadow charm',
    tags: ['garden', 'floral'],
    tagLabels: ['Garden', 'Floral'],
    accent: '#2EC463',
    rewards: {
      bronze: { treats: 45, bones: 0, label: 'Bronze Ribbon' },
      silver: { treats: 85, bones: 1, label: 'Silver Ribbon' },
      gold: { treats: 135, bones: 2, label: 'Gold Ribbon' },
      best: { treats: 210, bones: 5, label: 'Best in Show!' },
    },
  },
  {
    id: 'show_trail',
    name: 'Campfire Trailblazer Classic',
    subtitle: 'Adventure hats, rugged flannels & trail gear',
    tags: ['trail', 'cozy'],
    tagLabels: ['Trail', 'Cozy'],
    accent: '#D98E24',
    rewards: {
      bronze: { treats: 50, bones: 0, label: 'Bronze Ribbon' },
      silver: { treats: 95, bones: 1, label: 'Silver Ribbon' },
      gold: { treats: 150, bones: 3, label: 'Gold Ribbon' },
      best: { treats: 230, bones: 5, label: 'Best in Show!' },
    },
  },
  {
    id: 'show_coastal',
    name: 'Coastal Sunset Soirée',
    subtitle: 'Breezy boardwalk glamour, aviators & turquoise silk',
    tags: ['coastal', 'glam'],
    tagLabels: ['Coastal', 'Glam'],
    accent: '#2B9FD8',
    rewards: {
      bronze: { treats: 55, bones: 1, label: 'Bronze Ribbon' },
      silver: { treats: 105, bones: 2, label: 'Silver Ribbon' },
      gold: { treats: 170, bones: 3, label: 'Gold Ribbon' },
      best: { treats: 260, bones: 6, label: 'Best in Show!' },
    },
  },
  {
    id: 'show_royal',
    name: 'Maple Lane Royal Gala',
    subtitle: 'Crowns, tiaras, satin gowns & red-carpet luxury',
    tags: ['royal', 'glam'],
    tagLabels: ['Royal', 'Glam'],
    accent: '#9B6CF6',
    rewards: {
      bronze: { treats: 65, bones: 1, label: 'Bronze Ribbon' },
      silver: { treats: 120, bones: 2, label: 'Silver Ribbon' },
      gold: { treats: 195, bones: 4, label: 'Gold Ribbon' },
      best: { treats: 300, bones: 7, label: 'Best in Show!' },
    },
  },
];

export const DOG_SHOW_MAP = Object.fromEntries(DOG_SHOW_EVENTS.map((e) => [e.id, e]));

const RARITY_POINTS = { basic: 0, cozy: 1, chic: 1.5, rare: 2, royal: 2.5 };

/**
 * Evaluate Farrah + Lily's Locker outfit combo for a Dog Show event.
 * Returns per-judge 1–10 paddles, total / 30, ribbon tier, and commentary.
 */
export function evaluateDogShowCombo(event, farrahEquip, lilyEquip) {
  const tags = new Set(event.tags);

  const farrahItems = ['hat', 'neck', 'outfit', 'eyewear']
    .map((slot) => DRESSUP_MAP[farrahEquip?.[slot]])
    .filter(Boolean);
  const lilyItems = ['tops', 'bottoms', 'outerwear', 'headwear', 'eyewear', 'shoes']
    .map((slot) => LILY_MAP[lilyEquip?.[slot]])
    .filter(Boolean);

  let farrahTagHits = 0;
  let lilyTagHits = 0;
  let farrahStyled = 0;
  let lilyStyled = 0;
  let raritySum = 0;

  for (const item of farrahItems) {
    const isNonBasic = !item.id.endsWith('_none');
    if (isNonBasic) {
      farrahStyled += 1;
      raritySum += RARITY_POINTS[item.rarity] || 0;
      const matches = (item.tags || []).filter((t) => tags.has(t)).length;
      if (matches > 0) farrahTagHits += matches;
    }
  }

  for (const item of lilyItems) {
    const isNonBasic = !item.id.endsWith('_none');
    if (isNonBasic) {
      lilyStyled += 1;
      raritySum += RARITY_POINTS[item.rarity] || 0;
      const matches = (item.tags || []).filter((t) => tags.has(t)).length;
      if (matches > 0) lilyTagHits += matches;
    }
  }

  const totalTagHits = farrahTagHits + lilyTagHits;
  const bothOnTheme = farrahTagHits > 0 && lilyTagHits > 0;
  const totalStyled = farrahStyled + lilyStyled;

  // Judge 1 (Colette): Theme fidelity (1–10)
  const coletteScore = Math.max(
    2,
    Math.min(10, Math.round(3 + totalTagHits * 1.45 + (bothOnTheme ? 1.2 : 0)))
  );

  // Judge 2 (Barnaby): Polish, layering & rarity drama (1–10)
  const barnabyScore = Math.max(
    2,
    Math.min(10, Math.round(2.5 + totalStyled * 0.85 + raritySum * 0.45))
  );

  // Judge 3 (Sunny): Duo synergy + Matching Couture Set Twinning Bonus! (1–10)
  const farrahSets = new Set(farrahItems.map((i) => i.set).filter(Boolean));
  const matchedSet = lilyItems.find((i) => i.set && farrahSets.has(i.set))?.set || null;
  const minSide = Math.min(farrahStyled, lilyStyled);
  const sunnyScore = Math.max(
    3,
    Math.min(
      10,
      Math.round(
        3 + minSide * 1.5 + (bothOnTheme ? 2 : 0) + (totalTagHits >= 3 ? 1 : 0) + (matchedSet ? 2 : 0)
      )
    )
  );

  const scores = [coletteScore, barnabyScore, sunnyScore];
  const totalScore = coletteScore + barnabyScore + sunnyScore;

  let ribbon = 'bronze';
  if (totalScore >= 27) ribbon = 'best';
  else if (totalScore >= 22) ribbon = 'gold';
  else if (totalScore >= 16) ribbon = 'silver';

  const judgeCards = DOG_SHOW_JUDGES.map((judge, idx) => {
    const score = scores[idx];
    const pool = score >= 8 ? judge.highQuips : score >= 5 ? judge.midQuips : judge.lowQuips;
    const quip = pool[(totalScore + idx) % pool.length];
    return { judge, score, quip };
  });

  return {
    totalScore,
    maxScore: 30,
    ribbon,
    ribbonLabel: event.rewards[ribbon].label,
    judgeCards,
    farrahTagHits,
    lilyTagHits,
    bothOnTheme,
    matchedSet,
  };
}
