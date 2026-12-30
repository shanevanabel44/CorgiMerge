/**
 * FarrahMerge — Centralized Balance & Tuning Constants
 * Pacing Profile: Balanced Cozy Climb
 */

export const STORAGE_KEY = 'farrahmerge_save_v1';
export const SCHEMA_VERSION = 1;
export const FEEDBACK_EMAIL = 'shanevanabel@gmail.com';

export const BOARD_COLS = 7;
export const BOARD_ROWS = 9;
export const BOARD_SIZE = BOARD_COLS * BOARD_ROWS;

export const STARTING_TREATS = 30;
export const STARTING_BONES = 6;
export const MAX_ACTIVE_ORDERS = 3;
export const MAX_CONCURRENT_PARTICLES = 24;
export const IDLE_HINT_MS = 6000;
export const SAVE_DEBOUNCE_MS = 250;
export const DRAG_THRESHOLD_PX = 8;

/** Player XP gained when merging into the resulting tier (index = tier) */
export const MERGE_XP_BY_TIER = [0, 0, 4, 9, 18, 36, 75];

/** Dog Treats gained when recycling an item of tier (index = tier) */
export const RECYCLE_TREATS_BY_TIER = [0, 1, 3, 7, 16, 35, 75];

/** Base order payout contribution per required item tier (index = tier) */
export const ORDER_BASE_TREATS_BY_TIER = [0, 7, 16, 34, 72, 145, 290];

/** Base XP per order item tier */
export const ORDER_XP_BY_TIER = [0, 4, 8, 15, 28, 52, 95];

/** Bonus affinity XP when feeding a Snack item from the board/pouch by tier */
export const SNACK_AFFINITY_BY_TIER = [0, 4, 10, 22, 46, 90, 175];

/** Direct treat feeding cost & affinity gain on the Home screen */
export const HOME_TREAT_FEED_COST = 12;
export const HOME_TREAT_AFFINITY_GAIN = 14;

/** Player level-up XP threshold formula */
export function xpRequiredForLevel(level) {
  return Math.round(35 + (level - 1) * 28 + Math.pow(Math.max(0, level - 1), 1.45) * 14);
}

/** Golden Bones awarded on player level up */
export function bonesForLevelUp(newLevel) {
  return newLevel % 5 === 0 ? 4 : 2;
}

/** Affinity XP needed per Farrah Bestie level */
export function affinityXpForLevel(level) {
  return Math.round(30 + (level - 1) * 25 + Math.pow(Math.max(0, level - 1), 1.35) * 10);
}

/** Golden Bones awarded on each Farrah Affinity level-up */
export const BONES_PER_AFFINITY_LEVEL = 2;

/** Locked-tile clearing milestones -> Golden Bone bonuses */
export const LOCKED_TILE_MILESTONES = [
  { cleared: 4, bones: 2, title: 'First Fog Cleared!' },
  { cleared: 10, bones: 3, title: 'Yard Explorer!' },
  { cleared: 18, bones: 4, title: 'Cozy Trailblazer!' },
  { cleared: 28, bones: 5, title: 'Master Unboxer!' },
  { cleared: 38, bones: 8, title: 'Whole Yard Unlocked!' },
];

/** Producer upgrade levels (Lv 1 -> 3) */
export const PRODUCER_UPGRADES = {
  1: { tier2Chance: 0.0, upgradeCost: 6, label: 'Lv. 1' },
  2: { tier2Chance: 0.18, upgradeCost: 14, label: 'Lv. 2 (+18% Tier 2)' },
  3: { tier2Chance: 0.36, upgradeCost: null, label: 'Lv. 3 MAX (+36% Tier 2)' },
};

/** Golden Bone Mystery Chests */
export const MYSTERY_CHESTS = [
  {
    id: 'cozy_chest',
    name: 'Cozy Mystery Chest',
    desc: 'Drops 4 Tier 2–3 items from unlocked chains + 30 Dog Treats.',
    boneCost: 4,
    itemCount: 4,
    minTier: 2,
    maxTier: 3,
    bonusTreats: 30,
  },
  {
    id: 'deluxe_chest',
    name: 'Golden Bark Chest',
    desc: 'Drops 4 Tier 3–4 items from unlocked chains + 75 Dog Treats.',
    boneCost: 9,
    itemCount: 4,
    minTier: 3,
    maxTier: 4,
    bonusTreats: 75,
  },
];
