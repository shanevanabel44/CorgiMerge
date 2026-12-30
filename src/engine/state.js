/**
 * FarrahMerge — Unidirectional State Store, Curated 7×9 Starter Board,
 * Schema Migration, Allowlist Sanitization & Debounced localStorage Auto-Save.
 */

import {
  STORAGE_KEY,
  SCHEMA_VERSION,
  BOARD_COLS,
  BOARD_ROWS,
  BOARD_SIZE,
  STARTING_TREATS,
  STARTING_BONES,
  MAX_ACTIVE_ORDERS,
  SAVE_DEBOUNCE_MS,
} from '../data/balance.js';
import { CHAINS, CHAIN_IDS, MAX_TIER } from '../data/chains.js';
import { DOG_MAP } from '../data/dogs.js';
import { STORY_CHAPTERS } from '../data/story.js';
import { DRESSUP_ITEMS, HOUSE_ITEMS } from '../data/home.js';
import { generateOrder, rcToIndex } from './mergeEngine.js';

const VALID_STORY_IDS = new Set(STORY_CHAPTERS.map((c) => c.id));
const VALID_DRESS_IDS = new Set(DRESSUP_ITEMS.map((x) => x.id));
const VALID_HOUSE_IDS = new Set(HOUSE_ITEMS.map((x) => x.id));

/** Build the hand-crafted cozy 7×9 starter board */
export function createInitialBoard() {
  /** @type {Array<{ locked: false | 'box' | 'fog', item: any }>} */
  const board = Array.from({ length: BOARD_SIZE }, () => ({ locked: false, item: null }));

  // Outer perimeter & corners start as cozy locked fog/boxes hiding surprise rewards!
  // Open center playfield: rows 2..6, cols 1..5 (with 2 lock-boxes right on edges holding Grooming Kit & Adventure Backpack!)
  const hiddenLoot = [
    { kind: 'item', chain: 'toy', tier: 1 },
    { kind: 'item', chain: 'snack', tier: 1 },
    { kind: 'item', chain: 'toy', tier: 2 },
    { kind: 'item', chain: 'snack', tier: 2 },
    { kind: 'item', chain: 'care', tier: 1 },
    { kind: 'item', chain: 'gear', tier: 1 },
    { kind: 'item', chain: 'toy', tier: 3 },
    { kind: 'item', chain: 'snack', tier: 3 },
    { kind: 'item', chain: 'care', tier: 2 },
    { kind: 'item', chain: 'gear', tier: 2 },
  ];

  let lootCursor = 0;
  for (let r = 0; r < BOARD_ROWS; r++) {
    for (let c = 0; c < BOARD_COLS; c++) {
      const idx = rcToIndex(r, c);
      const isCenter = r >= 2 && r <= 6 && c >= 2 && c <= 4;
      const isSidePocket = (r === 4 && (c === 1 || c === 5)) || ((r === 1 || r === 7) && c === 3);
      if (isCenter || isSidePocket) {
        board[idx] = { locked: false, item: null };
      } else {
        const lockType = (r + c) % 3 === 0 ? 'fog' : 'box';
        const loot = hiddenLoot[lootCursor % hiddenLoot.length];
        lootCursor += 1;
        board[idx] = { locked: lockType, item: { ...loot } };
      }
    }
  }

  // Place Grooming Kit & Adventure Backpack inside golden-ribbon locked boxes right beside starter pairs!
  board[rcToIndex(3, 1)] = { locked: 'box', item: { kind: 'producer', chain: 'care' } };
  board[rcToIndex(5, 5)] = { locked: 'box', item: { kind: 'producer', chain: 'gear' } };

  // Place higher-tier surprise treasures in the 4 outer corners
  board[rcToIndex(0, 0)] = { locked: 'box', item: { kind: 'item', chain: 'toy', tier: 4 } };
  board[rcToIndex(0, 6)] = { locked: 'box', item: { kind: 'item', chain: 'snack', tier: 4 } };
  board[rcToIndex(8, 0)] = { locked: 'box', item: { kind: 'item', chain: 'care', tier: 4 } };
  board[rcToIndex(8, 6)] = { locked: 'box', item: { kind: 'item', chain: 'gear', tier: 4 } };

  // Unlocked starter producers in the center
  board[rcToIndex(4, 2)] = { locked: false, item: { kind: 'producer', chain: 'toy' } };
  board[rcToIndex(4, 4)] = { locked: false, item: { kind: 'producer', chain: 'snack' } };

  // Immediate joyful starter merge pairs positioned right next to locked boxes!
  board[rcToIndex(3, 2)] = { locked: false, item: { kind: 'item', chain: 'toy', tier: 1 } };
  board[rcToIndex(2, 2)] = { locked: false, item: { kind: 'item', chain: 'toy', tier: 1 } };

  board[rcToIndex(5, 4)] = { locked: false, item: { kind: 'item', chain: 'snack', tier: 1 } };
  board[rcToIndex(6, 4)] = { locked: false, item: { kind: 'item', chain: 'snack', tier: 1 } };

  board[rcToIndex(2, 4)] = { locked: false, item: { kind: 'item', chain: 'snack', tier: 2 } };
  board[rcToIndex(6, 2)] = { locked: false, item: { kind: 'item', chain: 'toy', tier: 2 } };

  return board;
}

/** Create a brand-new default game state */
export function createFreshState() {
  const board = createInitialBoard();
  const state = {
    schemaVersion: SCHEMA_VERSION,
    level: 1,
    xp: 0,
    treats: STARTING_TREATS,
    bones: STARTING_BONES,
    soundEnabled: true,
    board,
    producerLevels: { toy: 1, snack: 1, gear: 1, care: 1 },
    orders: [],
    ordersCompleted: 0,
    totalMerges: 0,
    clearedLockedCount: 0,
    claimedMilestones: [],
    parcelQueue: [],
    snackPouch: [{ chain: 'snack', tier: 2 }], // Starter Biscuit so player can feed Farrah right away!
    affinityLevel: 1,
    affinityXp: 0,
    unlockedChapters: [],
    completedChapters: [],
    storyChoices: {},
    ownedDressup: ['hat_none', 'neck_none', 'outfit_none', 'eye_none'],
    equippedDressup: {
      hat: 'hat_none',
      neck: 'neck_none',
      outfit: 'outfit_none',
      eyewear: 'eye_none',
    },
    ownedHouse: ['house_starter', 'bed_patchwork', 'rug_woven', 'yard_daisies'],
    equippedHouse: {
      house: 'house_starter',
      bed: 'bed_patchwork',
      rug: 'rug_woven',
      yard: 'yard_daisies',
    },
  };

  // Seed 3 initial friendly Dog NPC orders
  state.orders = [
    {
      id: 'ord_init_1',
      dogId: 'sunny',
      reqs: [{ chain: 'toy', tier: 2 }],
      rewardTreats: 22,
      rewardXp: 10,
    },
    {
      id: 'ord_init_2',
      dogId: 'barnaby',
      reqs: [{ chain: 'snack', tier: 2 }, { chain: 'snack', tier: 2 }],
      rewardTreats: 38,
      rewardXp: 18,
    },
    {
      id: 'ord_init_3',
      dogId: 'louie',
      reqs: [{ chain: 'toy', tier: 2 }, { chain: 'snack', tier: 3 }],
      rewardTreats: 60,
      rewardXp: 26,
    },
  ];

  return state;
}

function safeNonNegInt(val, fallback = 0) {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? Math.floor(val) : fallback;
}

function sanitizeItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (!CHAINS[raw.chain]) return null;
  if (raw.kind === 'producer') {
    return { kind: 'producer', chain: raw.chain };
  }
  if (raw.kind === 'item') {
    const tier = safeNonNegInt(raw.tier, 1);
    if (tier < 1 || tier > MAX_TIER) return null;
    return { kind: 'item', chain: raw.chain, tier };
  }
  return null;
}

/**
 * Migrate and strictly sanitize loaded save data using an explicit key allowlist
 * (protects against corrupted JSON, NaN/Infinity, invalid IDs, and prototype pollution).
 */
export function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createFreshState();
  }

  const base = createFreshState();
  base.level = Math.max(1, safeNonNegInt(raw.level, 1));
  base.xp = safeNonNegInt(raw.xp, 0);
  base.treats = safeNonNegInt(raw.treats, STARTING_TREATS);
  base.bones = safeNonNegInt(raw.bones, STARTING_BONES);
  base.soundEnabled = typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : true;
  base.ordersCompleted = safeNonNegInt(raw.ordersCompleted, 0);
  base.totalMerges = safeNonNegInt(raw.totalMerges, 0);
  base.clearedLockedCount = safeNonNegInt(raw.clearedLockedCount, 0);
  base.affinityLevel = Math.max(1, safeNonNegInt(raw.affinityLevel, 1));
  base.affinityXp = safeNonNegInt(raw.affinityXp, 0);

  // Board
  if (Array.isArray(raw.board) && raw.board.length === BOARD_SIZE) {
    base.board = raw.board.map((cell) => {
      const locked = cell && (cell.locked === 'box' || cell.locked === 'fog') ? cell.locked : false;
      const item = cell ? sanitizeItem(cell.item) : null;
      return { locked, item };
    });
  }

  // Producer levels
  if (raw.producerLevels && typeof raw.producerLevels === 'object') {
    for (const c of CHAIN_IDS) {
      const lv = safeNonNegInt(raw.producerLevels[c], 1);
      base.producerLevels[c] = Math.max(1, Math.min(3, lv));
    }
  }

  // Claimed milestones
  if (Array.isArray(raw.claimedMilestones)) {
    base.claimedMilestones = raw.claimedMilestones.filter(
      (n) => typeof n === 'number' && Number.isFinite(n) && n > 0
    );
  }

  // Parcel queue & snack pouch
  if (Array.isArray(raw.parcelQueue)) {
    base.parcelQueue = raw.parcelQueue.map(sanitizeItem).filter((x) => x && x.kind === 'item');
  }
  if (Array.isArray(raw.snackPouch)) {
    base.snackPouch = raw.snackPouch
      .map((s) =>
        s && s.chain === 'snack' && typeof s.tier === 'number' && s.tier >= 1 && s.tier <= MAX_TIER
          ? { chain: 'snack', tier: Math.floor(s.tier) }
          : null
      )
      .filter(Boolean);
  }

  // Orders
  if (Array.isArray(raw.orders) && raw.orders.length === MAX_ACTIVE_ORDERS) {
    const cleanOrders = raw.orders
      .map((o, idx) => {
        if (!o || typeof o !== 'object' || !DOG_MAP[o.dogId] || !Array.isArray(o.reqs) || o.reqs.length === 0) {
          return null;
        }
        const reqs = o.reqs
          .map((r) =>
            r && CHAINS[r.chain] && r.tier >= 1 && r.tier <= MAX_TIER
              ? { chain: r.chain, tier: Math.floor(r.tier) }
              : null
          )
          .filter(Boolean);
        if (reqs.length === 0) return null;
        return {
          id: typeof o.id === 'string' ? o.id : `ord_san_${idx}`,
          dogId: o.dogId,
          reqs,
          rewardTreats: Math.max(5, safeNonNegInt(o.rewardTreats, 20)),
          rewardXp: Math.max(2, safeNonNegInt(o.rewardXp, 10)),
        };
      })
      .filter(Boolean);

    if (cleanOrders.length === MAX_ACTIVE_ORDERS) {
      base.orders = cleanOrders;
    } else {
      const used = new Set(cleanOrders.map((o) => o.dogId));
      while (cleanOrders.length < MAX_ACTIVE_ORDERS) {
        const next = generateOrder(base, used);
        used.add(next.dogId);
        cleanOrders.push(next);
      }
      base.orders = cleanOrders;
    }
  }

  // Story
  if (Array.isArray(raw.unlockedChapters)) {
    base.unlockedChapters = raw.unlockedChapters.filter((id) => VALID_STORY_IDS.has(id));
  }
  if (Array.isArray(raw.completedChapters)) {
    base.completedChapters = raw.completedChapters.filter((id) => VALID_STORY_IDS.has(id));
  }
  if (raw.storyChoices && typeof raw.storyChoices === 'object') {
    const cleanChoices = {};
    for (const id of VALID_STORY_IDS) {
      if (typeof raw.storyChoices[id] === 'string') {
        cleanChoices[id] = raw.storyChoices[id];
      }
    }
    base.storyChoices = cleanChoices;
  }

  // Dress-up & House ownership/equip
  if (Array.isArray(raw.ownedDressup)) {
    const set = new Set(['hat_none', 'neck_none', 'outfit_none', 'eye_none']);
    for (const id of raw.ownedDressup) {
      if (VALID_DRESS_IDS.has(id)) set.add(id);
    }
    base.ownedDressup = Array.from(set);
  }
  if (raw.equippedDressup && typeof raw.equippedDressup === 'object') {
    for (const slot of ['hat', 'neck', 'outfit', 'eyewear']) {
      const id = raw.equippedDressup[slot];
      if (typeof id === 'string' && base.ownedDressup.includes(id)) {
        base.equippedDressup[slot] = id;
      }
    }
  }
  if (Array.isArray(raw.ownedHouse)) {
    const set = new Set(['house_starter', 'bed_patchwork', 'rug_woven', 'yard_daisies']);
    for (const id of raw.ownedHouse) {
      if (VALID_HOUSE_IDS.has(id)) set.add(id);
    }
    base.ownedHouse = Array.from(set);
  }
  if (raw.equippedHouse && typeof raw.equippedHouse === 'object') {
    for (const slot of ['house', 'bed', 'rug', 'yard']) {
      const id = raw.equippedHouse[slot];
      if (typeof id === 'string' && base.ownedHouse.includes(id)) {
        base.equippedHouse[slot] = id;
      }
    }
  }

  return base;
}

/** Unidirectional Store with sliced event subscriptions & safe debounced persistence */
export class GameStore {
  constructor() {
    this.state = this.load();
    /** @type {Set<(slices: Set<string>, state: any) => void>} */
    this.listeners = new Set();
    this.saveTimer = null;

    if (typeof window !== 'undefined') {
      const flush = () => this.flushSave();
      window.addEventListener('pagehide', flush);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) flush();
      });
    }
  }

  load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createFreshState();
      return sanitizeState(JSON.parse(raw));
    } catch {
      return createFreshState();
    }
  }

  scheduleSave() {
    if (typeof window === 'undefined') return;
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.flushSave();
    }, SAVE_DEBOUNCE_MS);
  }

  flushSave() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // In-memory fallback if private browsing or quota full
    }
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Run a state mutation, schedule auto-save, and notify subscribers of affected slices.
   * @template T
   * @param {(state: any) => T} fn
   * @param {string[]} slices
   * @returns {T}
   */
  mutate(fn, slices = ['all']) {
    const result = fn(this.state);
    this.scheduleSave();
    const sliceSet = new Set(slices);
    for (const listener of this.listeners) {
      listener(sliceSet, this.state);
    }
    return result;
  }

  reset() {
    this.state = createFreshState();
    this.flushSave();
    const all = new Set(['all', 'board', 'orders', 'economy', 'story', 'home']);
    for (const listener of this.listeners) {
      listener(all, this.state);
    }
  }
}
