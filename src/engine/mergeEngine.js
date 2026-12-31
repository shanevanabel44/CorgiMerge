/**
 * FarrahMerge — Pure, DOM-Free Merge-2, Combo, Discovery Bowl, Locker & Dog Show Engine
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
  TOY_AFFINITY_BY_TIER,
  HOME_TREAT_FEED_COST,
  HOME_TREAT_AFFINITY_GAIN,
  LOCKED_TILE_MILESTONES,
  PRODUCER_UPGRADES,
  MYSTERY_CHESTS,
  BONES_PER_AFFINITY_LEVEL,
  COMBO_TIERS,
  LEVEL_UP_WEARABLE_REWARDS,
  xpRequiredForLevel,
  bonesForLevelUp,
  affinityXpForLevel,
} from '../data/balance.js';
import { CHAINS, MAX_TIER, getChainItem } from '../data/chains.js';
import { DOG_NPCS, SIGNATURE_ORDERS } from '../data/dogs.js';
import { STORY_CHAPTERS } from '../data/story.js';
import {
  DRESSUP_ITEMS,
  DRESSUP_MAP,
  HOUSE_ITEMS,
  LILY_DRESSUP_ITEMS,
  LILY_MAP,
} from '../data/home.js';
import { DOG_SHOW_MAP, evaluateDogShowCombo } from '../data/dogShow.js';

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

/** Find the closest unlocked empty tile to originIdx (Euclidean) */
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

/**
 * Award player XP and process any level-ups:
 * - Grants Golden Bones
 * - Unlocks exclusive Farrah/Lily XP Level-Up Wearables directly into the Locker!
 */
export function awardPlayerXp(state, amount) {
  if (amount <= 0) return [];
  state.xp += amount;
  const levelUps = [];
  while (state.xp >= xpRequiredForLevel(state.level)) {
    state.xp -= xpRequiredForLevel(state.level);
    state.level += 1;
    const bones = bonesForLevelUp(state.level);
    state.bones += bones;

    let wearable = null;
    const rewardDef = LEVEL_UP_WEARABLE_REWARDS[state.level];
    if (rewardDef) {
      const ownedList = rewardDef.target === 'lily' ? state.ownedLily : state.ownedDressup;
      const itemObj =
        rewardDef.target === 'lily' ? LILY_MAP[rewardDef.itemId] : DRESSUP_MAP[rewardDef.itemId];
      if (itemObj && ownedList) {
        const alreadyOwned = ownedList.includes(itemObj.id);
        if (!alreadyOwned) {
          ownedList.push(itemObj.id);
        }
        wearable = {
          target: rewardDef.target,
          itemId: itemObj.id,
          title: itemObj.name,
          slot: itemObj.slot,
          alreadyOwned,
        };
      }
    }

    levelUps.push({ level: state.level, bones, wearable });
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
 * Record first-time item tier discovery and spawn a physical Lucky Dog Bowl
 * onto the nearest empty tile (or parcelQueue if board is full).
 */
function checkFirstDiscovery(state, chain, tier, originIdx) {
  if (!state.discoveredItems) state.discoveredItems = [];
  const key = `${chain}:${tier}`;
  if (state.discoveredItems.includes(key)) return null;

  state.discoveredItems.push(key);
  // Only spawn Lucky Dog Bowls when advancing to Tier 2+ (or discovering new chains at Tier 1 after unlocking producers)
  if (tier < 2 && (chain === 'toy' || chain === 'snack')) return null;

  const bowlItem = { kind: 'bowl', tier: Math.max(2, tier), sourceChain: chain, sourceTier: tier };
  const emptyIdx = findNearestEmptyTile(state.board, originIdx);
  if (emptyIdx !== -1) {
    state.board[emptyIdx].item = bowlItem;
    return { key, chain, tier, bowlIdx: emptyIdx, queued: false, bowl: bowlItem };
  }
  state.parcelQueue.push(bowlItem);
  return { key, chain, tier, bowlIdx: -1, queued: true, bowl: bowlItem };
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
  const discovery = checkFirstDiscovery(state, chain, tier, targetIdx);
  return { ok: true, fromIdx: idx, spawnedAt: targetIdx, item: newItem, discovery };
}

/**
 * Move, Swap, or Merge two unlocked tiles (Producers ARE movable/swappable!).
 * - Adjacent locked fog/box tiles unlock automatically on merge
 * - Optional `comboStep` (1..5) awards Rapid-Merge Combo Boost Treats, XP & 5× FEVER Golden Bone!
 * - First-time item discoveries spawn a physical Lucky Dog Bowl on the board!
 */
export function moveOrMerge(state, fromIdx, toIdx, comboStep = 1) {
  if (fromIdx === toIdx) return { ok: false, type: 'noop' };
  if (fromIdx < 0 || fromIdx >= BOARD_SIZE || toIdx < 0 || toIdx >= BOARD_SIZE) {
    return { ok: false, type: 'invalid' };
  }

  const fromCell = state.board[fromIdx];
  const toCell = state.board[toIdx];
  if (fromCell.locked || !fromCell.item || toCell.locked) {
    return { ok: false, type: 'blocked' };
  }

  // Move to empty tile (works for items, producers, AND Lucky Dog Bowls!)
  if (!toCell.item) {
    toCell.item = fromCell.item;
    fromCell.item = null;
    return { ok: true, type: 'move', fromIdx, toIdx };
  }

  // Check Merge-2 match (only regular items of matching chain & tier < MAX_TIER)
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

    // Rapid-merge Combo Boost rewards (2× -> 5× FEVER!)
    const clampedCombo = Math.max(1, Math.min(5, Math.floor(comboStep || 1)));
    const comboDef = COMBO_TIERS[clampedCombo] || null;
    let comboBonus = null;
    let xpGained = MERGE_XP_BY_TIER[newTier] || 4;

    if (comboDef) {
      state.treats += comboDef.bonusTreats;
      xpGained += comboDef.bonusXp;
      if (comboDef.bonusBones > 0) {
        state.bones += comboDef.bonusBones;
      }
      comboBonus = {
        step: comboDef.step,
        label: comboDef.label,
        bonusTreats: comboDef.bonusTreats,
        bonusXp: comboDef.bonusXp,
        bonusBones: comboDef.bonusBones,
      };
    }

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

    // First-time discovery check -> spawns physical Lucky Dog Bowl!
    const discovery = checkFirstDiscovery(state, a.chain, newTier, toIdx);

    return {
      ok: true,
      type: 'merge',
      fromIdx,
      toIdx,
      newItem,
      xpGained,
      comboBonus,
      discovery,
      levelUps,
      unlockedTiles,
      milestones,
    };
  }

  // Swap mismatched items, producers, or bowls freely!
  const temp = toCell.item;
  toCell.item = fromCell.item;
  fromCell.item = temp;
  return { ok: true, type: 'swap', fromIdx, toIdx };
}

/**
 * Open a physical Lucky Dog Bowl tile on the board!
 * Generates 3 slot-reveal / rip-open mystery cards awarding random Dog Treats,
 * Golden Bones, and bonus board items (overflow safely queues in parcelQueue).
 */
export function openLuckyBowl(state, idx, rng = Math.random) {
  const cell = state.board[idx];
  if (!cell || cell.locked || !cell.item || cell.item.kind !== 'bowl') {
    return { ok: false, reason: 'not_bowl' };
  }

  const bowl = cell.item;
  const scaleTier = Math.max(2, Math.min(MAX_TIER, bowl.tier || 2));
  cell.item = null;

  const unlocked = getUnlockedChains(state.board);
  const cards = [];

  // Card 1: Guaranteed Dog Treats jackpot (scales with discovery tier)
  const treatBase = 16 + scaleTier * 9;
  const treatAmount = Math.round(treatBase * (0.85 + rng() * 0.45));
  state.treats += treatAmount;
  cards.push({
    type: 'treats',
    rarity: treatAmount >= 50 ? 'royal' : treatAmount >= 34 ? 'rare' : 'cozy',
    amount: treatAmount,
    label: `+${treatAmount} Dog Treats`,
    sub: 'Crunchy Bakery Jackpot',
  });

  // Card 2: Bonus Merge Item from an unlocked chain (Tier 2..4)
  const bonusChain = unlocked[Math.floor(rng() * unlocked.length)];
  const bonusTier = Math.max(2, Math.min(4, scaleTier - 1 + (rng() < 0.35 ? 1 : 0)));
  const bonusItem = { kind: 'item', chain: bonusChain, tier: bonusTier };
  const itemDef = getChainItem(bonusChain, bonusTier);
  const placeIdx = findNearestEmptyTile(state.board, idx);
  let queued = false;
  if (placeIdx !== -1) {
    state.board[placeIdx].item = bonusItem;
  } else {
    state.parcelQueue.push(bonusItem);
    queued = true;
  }
  cards.push({
    type: 'item',
    rarity: bonusTier >= 4 ? 'royal' : bonusTier >= 3 ? 'rare' : 'chic',
    chain: bonusChain,
    tier: bonusTier,
    placedAt: placeIdx,
    queued,
    label: itemDef ? itemDef.name : 'Mystery Item',
    sub: queued ? `Lv ${bonusTier} · Added to Parcel Queue` : `Lv ${bonusTier} · Dropped on Board!`,
  });

  // Card 3: Wildcard Slot Prize — Golden Bones (65%) or Mega Treat + Bonus Item (35%)
  if (rng() < 0.65) {
    const bones = scaleTier >= 5 ? 3 : scaleTier >= 3 ? 2 : 1;
    state.bones += bones;
    cards.push({
      type: 'bones',
      rarity: bones >= 3 ? 'royal' : 'rare',
      amount: bones,
      label: `+${bones} Golden Bone${bones > 1 ? 's' : ''}`,
      sub: 'Shiny Lucky Spin!',
    });
  } else {
    const extraTreats = 22 + scaleTier * 11;
    state.treats += extraTreats;
    cards.push({
      type: 'treats',
      rarity: 'rare',
      amount: extraTreats,
      label: `+${extraTreats} Dog Treats`,
      sub: 'Double Bowl Bonus!',
    });
  }

  return { ok: true, bowl, cards };
}

/**
 * Build a single-pass unlocked item frequency index (chain:tier -> board indices).
 */
function indexUnlockedItems(board) {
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
  return available;
}

function matchOrderWithIndex(available, order) {
  /** @type {Map<string, number>} */
  const usedCursor = new Map();
  const matchedIndices = [];
  const reqStatus = [];
  for (const req of order.reqs) {
    const key = `${req.chain}:${req.tier}`;
    const list = available.get(key);
    const cur = usedCursor.get(key) || 0;
    if (list && cur < list.length) {
      matchedIndices.push(list[cur]);
      usedCursor.set(key, cur + 1);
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

/**
 * Multiset frequency matching for a single Dog NPC order against UNLOCKED board tiles only.
 */
export function matchOrderOnBoard(board, order) {
  return matchOrderWithIndex(indexUnlockedItems(board), order);
}

/**
 * Single-pass batch matcher for all active orders (scans the 63-cell board ONCE!).
 */
export function matchAllOrdersOnBoard(board, orders) {
  const available = indexUnlockedItems(board);
  return orders.map((order) => matchOrderWithIndex(available, order));
}

/** Compute balanced Dog Treat & XP reward for a list of 1–3 order requirements */
export function computeOrderRewards(reqs) {
  let treats = 0;
  let xp = 0;
  for (const r of reqs) {
    treats += ORDER_BASE_TREATS_BY_TIER[r.tier] || 10;
    xp += ORDER_XP_BY_TIER[r.tier] || 6;
  }
  const comboBonus = reqs.length >= 3 ? 1.28 : reqs.length === 2 ? 1.16 : 1.0;
  return {
    treats: Math.round(treats * comboBonus),
    xp: Math.round(xp * comboBonus),
  };
}

/**
 * Generate a single neighborhood Dog NPC order rotating across all 25 dogs,
 * dynamically requesting 1, 2, or 3 items!
 */
export function generateOrder(state, excludeDogIds = new Set(), rng = Math.random) {
  const unlocked = getUnlockedChains(state.board);
  const unlockedSet = new Set(unlocked);
  const level = state.level || 1;

  // 28% chance to draw a curated signature order if eligible
  const eligibleSignatures = SIGNATURE_ORDERS.filter(
    (s) =>
      s.minLevel <= level &&
      !excludeDogIds.has(s.dogId) &&
      s.reqs.every((r) => unlockedSet.has(r.chain))
  );

  if (eligibleSignatures.length > 0 && rng() < 0.28) {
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

  // Pick from all 25 neighborhood dogs not currently in the strip
  const candidateDogs = DOG_NPCS.filter((d) => !excludeDogIds.has(d.id));
  const poolDogs = candidateDogs.length > 0 ? candidateDogs : DOG_NPCS;
  const dog = poolDogs[Math.floor(rng() * poolDogs.length)];

  // Dynamic 1, 2, or 3 item orders!
  const roll = rng();
  let reqCount = 2;
  if (roll < 0.26) reqCount = 1;
  else if (roll < 0.68) reqCount = 2;
  else reqCount = 3;

  const maxTierAllowed =
    reqCount === 3
      ? Math.min(4, Math.max(2, level + 1))
      : Math.min(5, Math.max(2, Math.min(level + 1, 5)));
  const minTierAllowed = reqCount === 1 && level >= 2 ? 2 : level >= 5 ? 2 : 1;

  const preferredUnlocked = dog.preferredChains.filter((c) => unlockedSet.has(c));
  const reqs = [];
  for (let i = 0; i < reqCount; i++) {
    const pool = i === 0 && preferredUnlocked.length > 0 ? preferredUnlocked : unlocked;
    const chain = pool[Math.floor(rng() * pool.length)];
    const tierSpan = Math.max(1, maxTierAllowed - minTierAllowed + 1);
    const rawTier = minTierAllowed + Math.floor(Math.pow(rng(), 1.35) * tierSpan);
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

/** Recycle an unlocked regular item for Dog Treats (hard-blocks producers & bowls!) */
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

function stashChainItem(state, idx, chain, listKey) {
  const cell = state.board[idx];
  if (!cell || cell.locked || !cell.item || cell.item.kind !== 'item' || cell.item.chain !== chain) {
    return { ok: false, reason: `not_${chain}` };
  }
  const tier = cell.item.tier;
  cell.item = null;
  if (!state[listKey]) state[listKey] = [];
  state[listKey].push({ chain, tier });
  return { ok: true, tier };
}

function popHighestTier(list) {
  let bestIdx = 0;
  for (let i = 1; i < list.length; i++) {
    if (list[i].tier > list[bestIdx].tier) bestIdx = i;
  }
  return list.splice(bestIdx, 1)[0];
}

/** Stash an unlocked Snack item from the board into Farrah's Snack Pouch */
export function stashSnackFromBoard(state, idx) {
  return stashChainItem(state, idx, 'snack', 'snackPouch');
}

/** Stash an unlocked Toy item from the board into Farrah's Home Toy Basket */
export function stashToyFromBoard(state, idx) {
  return stashChainItem(state, idx, 'toy', 'toyBasket');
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
  const snack = popHighestTier(state.snackPouch);
  const affinityGain = SNACK_AFFINITY_BY_TIER[snack.tier] || 6;
  const levelUps = awardAffinityXp(state, affinityGain);
  return { ok: true, snack, affinityGain, levelUps };
}

/** Toss the best toy from Farrah's Home Toy Basket for joyful play & Affinity XP */
export function playToyFromBasket(state) {
  if (!state.toyBasket || state.toyBasket.length === 0) {
    return { ok: false, reason: 'empty_basket' };
  }
  const toy = popHighestTier(state.toyBasket);
  const affinityGain = TOY_AFFINITY_BY_TIER[toy.tier] || 8;
  const levelUps = awardAffinityXp(state, affinityGain);
  return { ok: true, toy, affinityGain, levelUps };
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

/** Pop the next item (or Lucky Dog Bowl) from the Parcel Queue onto the board */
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

/**
 * Purchase or Equip a cosmetic for Farrah ('dressup'), Lily ('lily'), or Dog House ('house').
 * Purchased items save permanently into the Locker!
 */
export function buyOrEquipCosmetic(state, catalogType, itemId) {
  const catalog =
    catalogType === 'dressup'
      ? DRESSUP_ITEMS
      : catalogType === 'lily'
        ? LILY_DRESSUP_ITEMS
        : HOUSE_ITEMS;
  const item = catalog.find((x) => x.id === itemId);
  if (!item) return { ok: false, reason: 'not_found' };

  const ownedList =
    catalogType === 'dressup'
      ? state.ownedDressup
      : catalogType === 'lily'
        ? state.ownedLily
        : state.ownedHouse;
  const equipMap =
    catalogType === 'dressup'
      ? state.equippedDressup
      : catalogType === 'lily'
        ? state.equippedLily
        : state.equippedHouse;

  let purchased = false;
  if (!ownedList.includes(item.id)) {
    // True XP Level-Up Exclusives cannot be bought early — unlocked via XP level-up!
    if (item.source === 'xp') {
      return { ok: false, reason: 'xp_exclusive', unlockLevel: item.unlockLevel || 2 };
    }
    // Story Drop Couture unlocks for Dog Treat purchase once its Story Chapter is unlocked!
    if (item.storyChapter && !(state.unlockedChapters || []).includes(item.storyChapter)) {
      return { ok: false, reason: 'story_locked', storyChapter: item.storyChapter };
    }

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

const RIBBON_ORDER = ['bronze', 'silver', 'gold', 'best'];

/**
 * Submit Farrah + Lily's currently styled Locker combo to a Dog Show event!
 * Pays out all newly achieved ribbon tiers (Bronze -> Best in Show) plus a
 * cheerful practice Treat bonus on replays.
 */
export function submitDogShowEntry(state, eventId, customFarrahEquip = null, customLilyEquip = null) {
  const event = DOG_SHOW_MAP[eventId];
  if (!event) return { ok: false, reason: 'invalid_event' };

  const farrahEquip = customFarrahEquip || state.equippedDressup;
  const lilyEquip = customLilyEquip || state.equippedLily;
  const result = evaluateDogShowCombo(event, farrahEquip, lilyEquip);

  if (!state.dogShowBestScores) state.dogShowBestScores = {};
  if (!state.dogShowClaimedTiers) state.dogShowClaimedTiers = {};

  const prevBest = state.dogShowBestScores[eventId] || 0;
  const isNewRecord = result.totalScore > prevBest;
  if (isNewRecord) {
    state.dogShowBestScores[eventId] = result.totalScore;
  }

  const claimed = state.dogShowClaimedTiers[eventId] || [];
  const achievedIdx = RIBBON_ORDER.indexOf(result.ribbon);
  let treatsGained = 0;
  let bonesGained = 0;
  const newlyClaimed = [];

  for (let i = 0; i <= achievedIdx; i++) {
    const tierKey = RIBBON_ORDER[i];
    if (!claimed.includes(tierKey)) {
      claimed.push(tierKey);
      newlyClaimed.push(tierKey);
      treatsGained += event.rewards[tierKey].treats;
      bonesGained += event.rewards[tierKey].bones;
    }
  }
  state.dogShowClaimedTiers[eventId] = claimed;

  // Always give a small runway applause bonus on replays so players feel rewarded
  if (newlyClaimed.length === 0) {
    treatsGained = 10 + Math.floor(result.totalScore / 3);
  }

  state.treats += treatsGained;
  state.bones += bonesGained;
  const xpGained = newlyClaimed.length > 0 ? 15 + achievedIdx * 8 : 5;
  const levelUps = awardPlayerXp(state, xpGained);

  return {
    ok: true,
    event,
    result,
    isNewRecord,
    newlyClaimed,
    treatsGained,
    bonesGained,
    xpGained,
    levelUps,
  };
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
