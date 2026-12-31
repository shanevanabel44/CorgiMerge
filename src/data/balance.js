/**
 * FarrahMerge — Centralized Balance & Tuning Constants
 * Pacing Profile: Balanced Cozy Climb
 */

export const STORAGE_KEY = 'farrahmerge_save_v1';
export const SCHEMA_VERSION = 3;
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

/** Bonus affinity XP when tossing a Toy item from Farrah's Home Toy Basket by tier */
export const TOY_AFFINITY_BY_TIER = [0, 5, 11, 24, 50, 95, 180];

/** Rapid-merge Combo Boost tuning (4.5s rolling window between merges) */
export const COMBO_WINDOW_MS = 4500;
export const COMBO_TIERS = [
  null, // 0
  null, // 1 (first merge starts timer)
  { step: 2, label: '2× COMBO', bonusTreats: 4, bonusXp: 2, bonusBones: 0 },
  { step: 3, label: '3× HOT!', bonusTreats: 8, bonusXp: 4, bonusBones: 0 },
  { step: 4, label: '4× SUPER!', bonusTreats: 14, bonusXp: 6, bonusBones: 0 },
  { step: 5, label: '5× FEVER!', bonusTreats: 25, bonusXp: 12, bonusBones: 1 },
];

/** Player XP Level-Up True-Exclusive Wearable Prizes (Lv. 2 through Lv. 25!) */
export const LEVEL_UP_WEARABLE_REWARDS = {
  2: { target: 'lily', itemId: 'lily_head_pearls', title: 'Pearl Hair Clips' },
  3: { target: 'farrah', itemId: 'neck_ribbon_gold', title: 'Sunburst Ribbon' },
  4: { target: 'lily', itemId: 'lily_outer_cardigan', title: 'Coastal Cardigan' },
  5: { target: 'farrah', itemId: 'hat_explorer', title: 'Trailblazer Hat' },
  6: { target: 'lily', itemId: 'lily_top_riviera', title: 'Riviera Silk Dress' },
  7: { target: 'farrah', itemId: 'outfit_tuxedo', title: 'Velvet Tux' },
  8: { target: 'lily', itemId: 'lily_eye_cat', title: 'Champagne Cat-Eye' },
  9: { target: 'farrah', itemId: 'outfit_gala_cape', title: 'Starlight Cape' },
  10: { target: 'lily', itemId: 'lily_top_gala', title: 'Starlight Satin Gown' },
  11: { target: 'lily', itemId: 'lily_head_tiara', title: 'Sunburst Tiara' },
  12: { target: 'lily', itemId: 'lily_xp_emerald_slip', title: 'Emerald Velvet Gown' },
  13: { target: 'farrah', itemId: 'hat_emerald_crown', title: 'Emerald Imperial Crown' },
  14: { target: 'lily', itemId: 'lily_xp_ruby_trench', title: 'Ruby Couture Trench' },
  15: { target: 'farrah', itemId: 'neck_ruby_locket', title: 'Ruby Heart Pendant' },
  16: { target: 'lily', itemId: 'lily_xp_stiletto_boots', title: 'Jeweled Over-Knee Boots' },
  17: { target: 'farrah', itemId: 'outfit_gold_varsity', title: 'Golden Champion Bomber' },
  18: { target: 'lily', itemId: 'lily_xp_butterfly_shades', title: 'Rose-Gold Butterflies' },
  19: { target: 'farrah', itemId: 'eye_diamond_shades', title: 'Diamond Butterfly Shades' },
  20: { target: 'lily', itemId: 'lily_xp_lace_pants', title: 'Sequin Couture Flares' },
  21: { target: 'farrah', itemId: 'outfit_fur_mantle', title: 'Imperial Fur Mantle' },
  22: { target: 'lily', itemId: 'lily_xp_opera_coat', title: 'Haute Opera Mantle' },
  23: { target: 'farrah', itemId: 'hat_celestial_halo', title: 'Celestial Star Halo' },
  24: { target: 'lily', itemId: 'lily_xp_celestial_tiara', title: 'Celestial Diamond Crown' },
  25: { target: 'lily', itemId: 'lily_xp_diamond_gown', title: 'Diamond Butterfly Gown' },
};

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
