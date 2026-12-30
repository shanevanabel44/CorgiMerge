/**
 * FarrahMerge — Pure, DOM-Free Merge-2 & Economy Engine
 * Every function operates on plain state data and returns structured results
 * so views can trigger animations/SFX cleanly and tests can run deterministically.
 */

import {
  BOARD_COLS,
  BOARD_ROWS,
  BOARD_SIZE,
  MERGE_XP_BY_TIER,
  RECYCLE_TREATS_BY_TIER,
  ORDER_BASE_TREATS_BY_TIER,
  ORDER_XP_BY_TIER,
  SNACK_AFFINITY_BY_TIER,
  HOME_TREAT_FEED_COST,
  HOME_TREAT_AFFINITY_GAIN,
  LOCKED_TILE_MILESTONES,
  PRODUCER_UPGRADES,
  MYSTERY_CHESTS,
  BONES_PER_AFFINITY_LEVEL,
  xpRequiredForLevel,
  bonesForLevelUp,
  affinityXpForLevel,
} from '../data/balance.js';
import { CHAINS, MAX_TIER } from '../data/chains.js';
import { DOG_NPCS, SIGNATURE_ORDERS } from '../data/dogs.js';
import { STORY_CHAPTERS } from '../data/story.js';
import { DRESSUP_ITEMS, HOUSE_ITEMS } from '../data/home.js';

/** Convert board index to { row, col } */
export function indexToRC(idx) {
  return { row: Math.floor(idx / BOARD_COLS), col: idx % BOARD_COLS };
}

/** Convert { row, col } to board index */
export function rcToIndex(row, col) {
  return row * BOARD_COLS + col;
}

/** Return valid orthogonal neighbor indices (N, S, E, W) */
export function getAdjacentIndices(idx) {
  const { row, col } = indexToRC(idx);
  const out = [];
  if (row > 0) out.push(rcToIndex(row - 1, col));
  if (row < BOARD_ROWS - 1) out.push(rcToIndex(row + 1, col));
  if (col > 0) out.push(rcToIndex(row, col - 1));
  if (col < BOARD_COLS - 1) out.push(rcToIndex(row, col + 1));
  return out;
}

/** Return all chain IDs that currently have an unlocked producer on the board */
export function getUnlockedChains(board) {
  const found = new Set();
  for (let i = 0; i < board.length; i++) {
    const cell = board[i];
    if (!cell.locked && cell.item && cell.item.kind === 'producer') {
      found.add(cell.item.chain);
    }
  }
  if (found.size === 0) {
    found.add('toy');
    found.add('snack');
  }
  return Array.from(found);
}

/** Find the closest unlocked empty tile to originIdx (Euclidean tie-broken by Manhattan) */
export function findNearestEmptyTile(board, originIdx) {
  const { row: or, col: oc } = indexToRC(originIdx);
  let bestIdx = -1;
  let bestDist = Infinity;
  for (let i = 0; i < board.length; i++) {
    const cell = board[i];
    if (cell.locked || cell.item !== null) continue;
    const { row, col } = indexToRC(i);
    const d = (row - or) * (row - or) + (col - oc) * (col - oc);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

/** Award player XP and process any level-ups (granting Golden Bones) */
export function awardPlayerXp(state, amount) {
  if (amount <= 0) return [];
  state.xp += amount;
  const levelUps = [];
  while (state.xp >= xpRequiredForLevel(state.level)) {
    state.xp -= xpRequiredForLevel(state.level);
    state.level += 1;
    const bones = bonesForLevelUp(state.level);
    state.bones += bones;
    levelUps.push({ level: state.level, bones });
  }
  return levelUps;
}

/** Award Farrah Affinity XP and process Affinity level-ups (granting Golden Bones) */
export function awardAffinityXp(state, amount) {
  if (amount <= 0) return [];
  state.affinityXp += amount;
  const levelUps = [];
  while (state.affinityXp >= affinityXpForLevel(state.affinityLevel)) {
    state.affinityXp -= affinityXpForLevel(state.affinityLevel);
    state.affinityLevel += 1;
    state.bones += BONES_PER_AFFINITY_LEVEL;
    levelUps.push({ affinityLevel: state.affinityLevel, bones: BONES_PER_AFFINITY_LEVEL });
  }
  return levelUps;
}

/**
 * Tap a producer tile (Infinite Energy — zero caps, zero timers).
 * @param {object} state
 * @param {number} idx
 * @param {() => number} [rng=Math.random]
 */
export function tapProducer(state, idx, rng = Math.random) {
  const cell = state.board[idx];
  if (!cell || cell.locked || !cell.item || cell.item.kind !== 'producer') {
    return { ok: false, reason: 'not_producer' };
  }
  const targetIdx = findNearestEmptyTile(state.board, idx);
  if (targetIdx === -1) {
    return { ok: false, reason: 'board_full' };
  }

  const chain = cell.item.chain;
  const prodLevel = state.producerLevels[chain] || 1;
  const upgradeInfo = PRODUCER_UPGRADES[prodLevel] || PRODUCER_UPGRADES[1];
  const tier = rng() < upgradeInfo.tier2Chance ? 2 : 1;

  const newItem = { kind: 'item', chain, tier };
  state.board[targetIdx].item = newItem;
  return { ok: true, fromIdx: idx, spawnedAt: targetIdx, item: newItem };
}

/**
 * Move, Swap, or Merge two unlocked tiles.
 * Adjacent locked fog/box tiles unlock automatically on merge!
 */
export function moveOrMerge(state, fromIdx, toIdx) {
  if (fromIdx === toIdx) return { ok: false, type: 'noop' };
  if (fromIdx < 0 || fromIdx >= BOARD_SIZE || toIdx < 0 || toIdx >= BOARD_SIZE) {
    return { ok: false, type: 'invalid' };
  }

  const fromCell = state.board[fromIdx];
  const toCell = state.board[toIdx];
  if (fromCell.locked || !fromCell.item || toCell.locked) {
    return { ok: false, type: 'blocked' };
  }

  // Producers are permanently anchored in place and can never be dragged or swapped
  if (fromCell.item.kind === 'producer' || toCell.item?.kind === 'producer') {
    return { ok: false, type: 'blocked', reason: 'producer_locked' };
  }

  // Move to empty tile
  if (!toCell.item) {
    toCell.item = fromCell.item;
    fromCell.item = null;
    return { ok: true, type: 'move', fromIdx, toIdx };
  }

  // Check Merge-2 match
  const a = fromCell.item;
  const b = toCell.item;
  const canMerge =
    a.kind === 'item' &&
    b.kind === 'item' &&
    a.chain === b.chain &&
    a.tier === b.tier &&
    a.tier < MAX_TIER;

  if (canMerge) {
    const newTier = a.tier + 1;
    const newItem = { kind: 'item', chain: a.chain, tier: newTier };
    toCell.item = newItem;
    fromCell.item = null;
    state.totalMerges += 1;

    const xpGained = MERGE_XP_BY_TIER[newTier] || 4;
    const levelUps = awardPlayerXp(state, xpGained);

    // Unlock orthogonally adjacent locked fog/box tiles
    const unlockedTiles = [];
    const milestones = [];
    for (const adj of getAdjacentIndices(toIdx)) {
      const adjCell = state.board[adj];
      if (adjCell.locked) {
        adjCell.locked = false;
        state.clearedLockedCount += 1;
        unlockedTiles.push({ idx: adj, item: adjCell.item });

        // Check locked-tile clearing milestones
        for (const ms of LOCKED_TILE_MILESTONES) {
          if (
            state.clearedLockedCount >= ms.cleared &&
            !state.claimedMilestones.includes(ms.cleared)
          ) {
            state.claimedMilestones.push(ms.cleared);
            state.bones += ms.bones;
            milestones.push(ms);
          }
        }
      }
    }

    return {
      ok: true,
      type: 'merge',
      fromIdx,
      toIdx,
      newItem,
      xpGained,
      levelUps,
      unlockedTiles,
      milestones,
    };
  }

  // Swap mismatched items/producers
  const temp = toCell.item;
  toCell.item = fromCell.item;
  fromCell.item = temp;
  return { ok: true, type: 'swap', fromIdx, toIdx };
}

/**
 * Multiset frequency matching for a Dog NPC order against UNLOCKED board tiles only.
 * Accurately handles duplicate item requests (e.g., 2× Biscuit).
 */
export function matchOrderOnBoard(board, order) {
  /** @type {Map<string, number[]>} */
  const available = new Map();
  for (let i = 0; i < board.length; i++) {
    const cell = board[i];
    if (cell.locked || !cell.item || cell.item.kind !== 'item') continue;
    const key = `${cell.item.chain}:${cell.item.tier}`;
    let list = available.get(key);
    if (!list) {
      list = [];
      available.set(key, list);
    }
    list.push(i);
  }

  const matchedIndices = [];
  const reqStatus = [];
  for (const req of order.reqs) {
    const key = `${req.chain}:${req.tier}`;
    const list = available.get(key);
    if (list && list.length > 0) {
      matchedIndices.push(list.shift());
      reqStatus.push(true);
    } else {
      reqStatus.push(false);
    }
  }

  return {
    ready: reqStatus.length > 0 && reqStatus.every(Boolean),
    matchedIndices,
    reqStatus,
  };
}

/** Compute balanced Dog Treat & XP reward for a list of order requirements */
export function computeOrderRewards(reqs) {
  let treats = 0;
  let xp = 0;
  for (const r of reqs) {
    treats += ORDER_BASE_TREATS_BY_TIER[r.tier] || 10;
    xp += ORDER_XP_BY_TIER[r.tier] || 6;
  }
  const comboBonus = reqs.length >= 2 ? 1.18 : 1.0;
  return {
    treats: Math.round(treats * comboBonus),
    xp: Math.round(xp * comboBonus),
  };
}

/** Generate a single neighborhood Dog NPC order tailored to unlocked chains & level */
export function generateOrder(state, excludeDogIds = new Set(), rng = Math.random) {
  const unlocked = getUnlockedChains(state.board);
  const unlockedSet = new Set(unlocked);
  const level = state.level || 1;

  // 35% chance to draw a curated signature order if eligible
  const eligibleSignatures = SIGNATURE_ORDERS.filter(
    (s) =>
      s.minLevel <= level &&
      !excludeDogIds.has(s.dogId) &&
      s.reqs.every((r) => unlockedSet.has(r.chain))
  );

  if (eligibleSignatures.length > 0 && rng() < 0.4) {
    const pick = eligibleSignatures[Math.floor(rng() * eligibleSignatures.length)];
    const rewards = computeOrderRewards(pick.reqs);
    return {
      id: `ord_${Date.now()}_${Math.floor(rng() * 100000)}`,
      dogId: pick.dogId,
      reqs: pick.reqs.map((r) => ({ ...r })),
      rewardTreats: rewards.treats,
      rewardXp: rewards.xp,
    };
  }

  // Pick a dog not currently in the 3-order strip
  const candidateDogs = DOG_NPCS.filter((d) => !excludeDogIds.has(d.id));
  const dog = (candidateDogs.length > 0 ? candidateDogs : DOG_NPCS)[
    Math.floor(rng() * (candidateDogs.length > 0 ? candidateDogs.length : DOG_NPCS.length))
  ];

  // Choose 1–2 items (always 2 once player completes 2 orders)
  const reqCount = state.ordersCompleted < 1 ? 1 : 2;
  const maxTierAllowed = Math.min(5, Math.max(2, Math.min(level + 1, 5)));
  const minTierAllowed = level >= 4 ? 2 : 1;

  const preferredUnlocked = dog.preferredChains.filter((c) => unlockedSet.has(c));
  const reqs = [];
  for (let i = 0; i < reqCount; i++) {
    const pool = i === 0 && preferredUnlocked.length > 0 ? preferredUnlocked : unlocked;
    const chain = pool[Math.floor(rng() * pool.length)];
    const tierSpan = maxTierAllowed - minTierAllowed + 1;
    // Skew slightly toward mid tiers so orders feel satisfying & reachable
    const rawTier = minTierAllowed + Math.floor(Math.pow(rng(), 1.3) * tierSpan);
    const tier = Math.max(1, Math.min(MAX_TIER - 1, rawTier));
    reqs.push({ chain, tier });
  }

  const rewards = computeOrderRewards(reqs);
  return {
    id: `ord_${Date.now()}_${Math.floor(rng() * 100000)}`,
    dogId: dog.id,
    reqs,
    rewardTreats: rewards.treats,
    rewardXp: rewards.xp,
  };
}

/** Complete an active Dog NPC order, consuming exact board tiles and cycling a new dog in */
export function completeOrder(state, orderIdx, rng = Math.random) {
  const order = state.orders[orderIdx];
  if (!order) return { ok: false, reason: 'missing_order' };

  const match = matchOrderOnBoard(state.board, order);
  if (!match.ready) return { ok: false, reason: 'incomplete' };

  for (const tileIdx of match.matchedIndices) {
    state.board[tileIdx].item = null;
  }

  state.treats += order.rewardTreats;
  state.ordersCompleted += 1;
  const levelUps = awardPlayerXp(state, order.rewardXp);

  // Replace completed slot with a fresh neighborhood dog
  const activeDogs = new Set(state.orders.filter((_, i) => i !== orderIdx).map((o) => o.dogId));
  activeDogs.add(order.dogId);
  state.orders[orderIdx] = generateOrder(state, activeDogs, rng);

  return {
    ok: true,
    order,
    consumedIndices: match.matchedIndices,
    treatsGained: order.rewardTreats,
    xpGained: order.rewardXp,
    levelUps,
  };
}

/** Recycle an unlocked regular item for Dog Treats (hard-blocks producers!) */
export function recycleTile(state, idx) {
  const cell = state.board[idx];
  if (!cell || cell.locked || !cell.item || cell.item.kind !== 'item') {
    return { ok: false, reason: 'cannot_recycle' };
  }
  const treats = RECYCLE_TREATS_BY_TIER[cell.item.tier] || 1;
  const removed = cell.item;
  cell.item = null;
  state.treats += treats;
  return { ok: true, treats, removed };
}

/** Stash an unlocked Snack item from the board into Farrah's Snack Pouch */
export function stashSnackFromBoard(state, idx) {
  const cell = state.board[idx];
  if (!cell || cell.locked || !cell.item || cell.item.kind !== 'item' || cell.item.chain !== 'snack') {
    return { ok: false, reason: 'not_snack' };
  }
  const tier = cell.item.tier;
  cell.item = null;
  state.snackPouch.push({ chain: 'snack', tier });
  return { ok: true, tier };
}

/** Feed Farrah using Dog Treats on the Home tab */
export function feedTreatToFarrah(state) {
  if (state.treats < HOME_TREAT_FEED_COST) {
    return { ok: false, reason: 'insufficient_treats' };
  }
  state.treats -= HOME_TREAT_FEED_COST;
  const levelUps = awardAffinityXp(state, HOME_TREAT_AFFINITY_GAIN);
  return { ok: true, affinityGain: HOME_TREAT_AFFINITY_GAIN, levelUps };
}

/** Feed Farrah the tastiest snack from her Snack Pouch */
export function feedPouchSnackToFarrah(state) {
  if (!state.snackPouch || state.snackPouch.length === 0) {
    return { ok: false, reason: 'empty_pouch' };
  }
  // Pick highest-tier snack first for extra joy
  let bestIdx = 0;
  for (let i = 1; i < state.snackPouch.length; i++) {
    if (state.snackPouch[i].tier > state.snackPouch[bestIdx].tier) {
      bestIdx = i;
    }
  }
  const [snack] = state.snackPouch.splice(bestIdx, 1);
  const affinityGain = SNACK_AFFINITY_BY_TIER[snack.tier] || 6;
  const levelUps = awardAffinityXp(state, affinityGain);
  return { ok: true, snack, affinityGain, levelUps };
}

/** Purchase & open a Golden Bone Mystery Chest; overflow safely queues in state.parcelQueue */
export function openMysteryChest(state, chestId, rng = Math.random) {
  const chest = MYSTERY_CHESTS.find((c) => c.id === chestId);
  if (!chest) return { ok: false, reason: 'invalid_chest' };
  if (state.bones < chest.boneCost) return { ok: false, reason: 'insufficient_bones' };

  state.bones -= chest.boneCost;
  state.treats += chest.bonusTreats;

  const unlocked = getUnlockedChains(state.board);
  const placed = [];
  const queued = [];

  for (let i = 0; i < chest.itemCount; i++) {
    const chain = unlocked[Math.floor(rng() * unlocked.length)];
    const tier =
      chest.minTier + Math.floor(rng() * (chest.maxTier - chest.minTier + 1));
    const item = { kind: 'item', chain, tier };
    const emptyIdx = findNearestEmptyTile(state.board, Math.floor(BOARD_SIZE / 2));
    if (emptyIdx !== -1) {
      state.board[emptyIdx].item = item;
      placed.push({ idx: emptyIdx, item });
    } else {
      state.parcelQueue.push(item);
      queued.push(item);
    }
  }

  return { ok: true, chest, placed, queued, bonusTreats: chest.bonusTreats };
}

/** Pop the next item from the Parcel Queue onto the board */
export function claimParcel(state) {
  if (!state.parcelQueue || state.parcelQueue.length === 0) {
    return { ok: false, reason: 'empty_queue' };
  }
  const emptyIdx = findNearestEmptyTile(state.board, Math.floor(BOARD_SIZE / 2));
  if (emptyIdx === -1) {
    return { ok: false, reason: 'board_full' };
  }
  const item = state.parcelQueue.shift();
  state.board[emptyIdx].item = item;
  return { ok: true, idx: emptyIdx, item };
}

/** Upgrade a Producer level (Lv 1 -> Lv 3) using Golden Bones */
export function upgradeProducer(state, chain) {
  if (!CHAINS[chain]) return { ok: false, reason: 'invalid_chain' };
  const unlocked = getUnlockedChains(state.board);
  if (!unlocked.includes(chain)) return { ok: false, reason: 'producer_locked' };

  const currentLv = state.producerLevels[chain] || 1;
  const info = PRODUCER_UPGRADES[currentLv];
  if (!info || info.upgradeCost === null) return { ok: false, reason: 'max_level' };
  if (state.bones < info.upgradeCost) return { ok: false, reason: 'insufficient_bones' };

  state.bones -= info.upgradeCost;
  state.producerLevels[chain] = currentLv + 1;
  return { ok: true, chain, newLevel: currentLv + 1 };
}

/** Unlock the next sequential Story chapter using Dog Treats */
export function unlockStoryChapter(state, chapterId) {
  const idx = STORY_CHAPTERS.findIndex((c) => c.id === chapterId);
  if (idx === -1) return { ok: false, reason: 'invalid_chapter' };
  if (state.unlockedChapters.includes(chapterId)) return { ok: true, alreadyUnlocked: true };

  // Enforce sequential unlocking
  if (idx > 0 && !state.unlockedChapters.includes(STORY_CHAPTERS[idx - 1].id)) {
    return { ok: false, reason: 'previous_locked' };
  }
  const chapter = STORY_CHAPTERS[idx];
  if (state.treats < chapter.treatCost) return { ok: false, reason: 'insufficient_treats' };

  state.treats -= chapter.treatCost;
  state.unlockedChapters.push(chapterId);
  return { ok: true, chapter };
}

/** Record Story chapter completion + pay first-time Golden Bone & XP reward */
export function completeStoryChapter(state, chapterId, choiceId) {
  const chapter = STORY_CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return { ok: false, reason: 'invalid_chapter' };

  state.storyChoices[chapterId] = choiceId;
  const firstTime = !state.completedChapters.includes(chapterId);
  let bonesGained = 0;
  let xpGained = 0;
  let levelUps = [];

  if (firstTime) {
    state.completedChapters.push(chapterId);
    bonesGained = chapter.rewardBones;
    xpGained = chapter.rewardXp;
    state.bones += bonesGained;
    levelUps = awardPlayerXp(state, xpGained);
  }
  return { ok: true, firstTime, bonesGained, xpGained, levelUps };
}

/** Purchase or Equip a Dress-Up cosmetic or Dog House upgrade */
export function buyOrEquipCosmetic(state, catalogType, itemId) {
  const catalog = catalogType === 'dressup' ? DRESSUP_ITEMS : HOUSE_ITEMS;
  const item = catalog.find((x) => x.id === itemId);
  if (!item) return { ok: false, reason: 'not_found' };

  const ownedList = catalogType === 'dressup' ? state.ownedDressup : state.ownedHouse;
  const equipMap = catalogType === 'dressup' ? state.equippedDressup : state.equippedHouse;

  let purchased = false;
  if (!ownedList.includes(item.id)) {
    if (item.currency === 'bones') {
      if (state.bones < item.cost) return { ok: false, reason: 'insufficient_bones' };
      state.bones -= item.cost;
    } else {
      if (state.treats < item.cost) return { ok: false, reason: 'insufficient_treats' };
      state.treats -= item.cost;
    }
    ownedList.push(item.id);
    purchased = true;
  }

  equipMap[item.slot] = item.id;
  return { ok: true, purchased, item };
}

/** Find a valid unlocked merge pair for the idle hint pulse */
export function findMergeHint(board) {
  /** @type {Map<string, number[]>} */
  const buckets = new Map();
  for (let i = 0; i < board.length; i++) {
    const cell = board[i];
    if (cell.locked || !cell.item || cell.item.kind !== 'item' || cell.item.tier >= MAX_TIER) {
      continue;
    }
    const key = `${cell.item.chain}:${cell.item.tier}`;
    let list = buckets.get(key);
    if (!list) {
      list = [];
      buckets.set(key, list);
    }
    list.push(i);
    if (list.length >= 2) {
      return [list[0], list[1]];
    }
  }
  return null;
}
