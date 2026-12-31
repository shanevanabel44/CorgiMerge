/**
 * FarrahMerge — Boot-Time Catalog & SVG Integrity Validator (v2)
 * Catches missing item IDs, invalid order templates, Story/XP wearable mismatches,
 * Dog Show definitions, or SVG ID collisions early.
 */

import { LEVEL_UP_WEARABLE_REWARDS } from './balance.js';
import { CHAINS, CHAIN_IDS, MAX_TIER } from './chains.js';
import { DOG_MAP, DOG_NPCS, SIGNATURE_ORDERS } from './dogs.js';
import { STORY_CHAPTERS } from './story.js';
import { DRESSUP_ITEMS, DRESSUP_MAP, HOUSE_ITEMS, LILY_DRESSUP_ITEMS, LILY_MAP } from './home.js';
import { DOG_SHOW_EVENTS, evaluateDogShowCombo } from './dogShow.js';
import {
  getBoneIconSvg,
  getItemSvg,
  getLuckyBowlSvg,
  getProducerSvg,
  getTreatIconSvg,
} from '../art/svgItems.js';
import { getDogPortraitSvg, getPortraitSvg } from '../art/svgCharacters.js';
import { getStoryPanelSvg } from '../art/svgStoryPanels.js';
import { renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { renderLilyOverlaySvg } from '../art/svgLilyScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';

/**
 * Validate all static game data and SVG builders.
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateCatalog() {
  const errors = [];

  // 1. Chains & Item SVGs + Lucky Dog Bowl SVG
  for (const chainId of CHAIN_IDS) {
    const chain = CHAINS[chainId];
    if (!chain || chain.items.length !== MAX_TIER) {
      errors.push(`Chain ${chainId} must have ${MAX_TIER} tiers.`);
      continue;
    }
    if (!getProducerSvg(chainId).includes('<svg')) {
      errors.push(`Missing producer SVG for ${chainId}`);
    }
    for (let t = 1; t <= MAX_TIER; t++) {
      const item = chain.items[t - 1];
      if (!item || item.tier !== t) {
        errors.push(`Chain ${chainId} tier ${t} mismatch.`);
      }
      const svg = getItemSvg(chainId, t);
      if (!svg.includes('<svg')) {
        errors.push(`Missing item SVG for ${chainId}:${t}`);
      }
      if (/\sid="/.test(svg)) {
        errors.push(`Inline item SVG ${chainId}:${t} defines an internal id attribute.`);
      }
    }
  }
  const bowlSvg = getLuckyBowlSvg(3);
  if (!bowlSvg.includes('<svg') || /\sid="/.test(bowlSvg)) {
    errors.push('Lucky Dog Bowl SVG invalid or has internal id.');
  }

  // 2. Currencies
  if (!getTreatIconSvg().includes('<svg')) errors.push('Missing treat icon SVG');
  if (!getBoneIconSvg().includes('<svg')) errors.push('Missing bone icon SVG');

  // 3. 25 Dogs & Signature Orders
  if (DOG_NPCS.length < 20) {
    errors.push(`Expected at least 20 neighborhood dogs, got ${DOG_NPCS.length}`);
  }
  for (const dogId of Object.keys(DOG_MAP)) {
    const pSvg = getDogPortraitSvg(dogId);
    if (!pSvg.includes('<svg') || /\sid="/.test(pSvg)) {
      errors.push(`Missing or unsafe portrait SVG for dog ${dogId}`);
    }
  }
  for (const ord of SIGNATURE_ORDERS) {
    if (!DOG_MAP[ord.dogId]) errors.push(`Signature order references unknown dog ${ord.dogId}`);
    for (const req of ord.reqs) {
      if (!CHAINS[req.chain] || req.tier < 1 || req.tier > MAX_TIER) {
        errors.push(`Invalid signature order req ${req.chain}:${req.tier}`);
      }
    }
  }

  // 4. Story Chapters + Contextual Dress-Up Challenges
  for (const ch of STORY_CHAPTERS) {
    if (!getStoryPanelSvg(ch.scene).includes('<svg')) {
      errors.push(`Missing cover panel SVG for ${ch.id}`);
    }
    if (ch.dressupChallenge) {
      for (const lid of ch.dressupChallenge.lilyOptions || []) {
        if (!LILY_MAP[lid]) errors.push(`Story ${ch.id} references unknown Lily item ${lid}`);
      }
      for (const fid of ch.dressupChallenge.farrahOptions || []) {
        if (!DRESSUP_MAP[fid]) errors.push(`Story ${ch.id} references unknown Farrah item ${fid}`);
      }
    }
    for (const beat of ch.intro) {
      if (!getPortraitSvg(beat.portrait).includes('<svg')) {
        errors.push(`Missing portrait ${beat.portrait} in ${ch.id}`);
      }
      if (!getStoryPanelSvg(beat.scene).includes('<svg')) {
        errors.push(`Missing scene ${beat.scene} in ${ch.id}`);
      }
    }
    if (!ch.choices || ch.choices.length !== 2) {
      errors.push(`Chapter ${ch.id} must have 2 comedic choices.`);
    }
    for (const choice of ch.choices || []) {
      if (choice.icon && !getUiIconSvg(choice.icon).includes('<svg')) {
        errors.push(`Missing choice UI icon ${choice.icon} in ${ch.id}`);
      }
      for (const beat of choice.outcome) {
        if (!getPortraitSvg(beat.portrait).includes('<svg')) {
          errors.push(`Missing choice portrait ${beat.portrait} in ${ch.id}`);
        }
      }
    }
  }

  // 5. Farrah, Lily & House catalogs + swatches + XP Level-Up Wearable Prizes (Lv. 2–25)
  const seenIds = new Set();
  const chapterIds = new Set(STORY_CHAPTERS.map((c) => c.id));
  const fallbackSparkle = getUiIconSvg('sparkle');
  for (const entry of [...DRESSUP_ITEMS, ...LILY_DRESSUP_ITEMS, ...HOUSE_ITEMS]) {
    if (seenIds.has(entry.id)) errors.push(`Duplicate catalog id: ${entry.id}`);
    seenIds.add(entry.id);
    if (entry.storyChapter && !chapterIds.has(entry.storyChapter)) {
      errors.push(`Item ${entry.id} references unknown storyChapter ${entry.storyChapter}`);
    }
    const sw = getCatalogSwatchSvg(entry.id);
    if (!sw.includes('<svg') || /\sid="/.test(sw)) {
      errors.push(`Missing or unsafe SVG swatch for ${entry.id}`);
    } else if (sw === fallbackSparkle) {
      errors.push(`Catalog item ${entry.id} fell back to generic sparkle swatch!`);
    }
  }
  for (let lv = 2; lv <= 25; lv++) {
    const reward = LEVEL_UP_WEARABLE_REWARDS[lv];
    if (!reward) {
      errors.push(`Missing XP level-up wearable reward for Lv. ${lv}`);
      continue;
    }
    const map = reward.target === 'lily' ? LILY_MAP : DRESSUP_MAP;
    const def = map[reward.itemId];
    if (!def) {
      errors.push(`XP Level ${lv} wearable ${reward.itemId} missing in ${reward.target} catalog`);
    } else if (def.source !== 'xp') {
      errors.push(`XP Level ${lv} wearable ${reward.itemId} must be marked source: 'xp'`);
    }
  }

  // Verify every single Farrah wearable renders cleanly without internal SVG ids
  for (const fItem of DRESSUP_ITEMS) {
    if (fItem.id.endsWith('_none')) continue;
    const eq = { hat: 'hat_none', neck: 'neck_none', outfit: 'outfit_none', eyewear: 'eye_none' };
    eq[fItem.slot] = fItem.id;
    const hSvg = renderHomeSceneSvg(
      { house: 'house_starter', bed: 'bed_patchwork', rug: 'rug_woven', yard: 'yard_daisies' },
      eq,
      'idle',
      [{ chain: 'toy', tier: 1 }]
    );
    if (!hSvg.includes('<svg') || /\sid="/.test(hSvg)) {
      errors.push(`Farrah wearable ${fItem.id} failed to render cleanly in Home scene`);
    }
  }

  // Verify every single Lily wearable renders cleanly without internal SVG ids
  const blankLily = renderLilyOverlaySvg({});
  for (const lItem of LILY_DRESSUP_ITEMS) {
    if (lItem.id.endsWith('_none')) continue;
    const lSvg = renderLilyOverlaySvg({ [lItem.slot]: lItem.id });
    if (!lSvg.includes('<svg') || /\sid="/.test(lSvg) || lSvg === blankLily) {
      errors.push(`Lily wearable ${lItem.id} rendered empty or unsafe SVG`);
    }
  }

  // 6. Dog Show Events
  for (const ev of DOG_SHOW_EVENTS) {
    const check = evaluateDogShowCombo(
      ev,
      { hat: 'hat_beret', neck: 'neck_bowtie', outfit: 'outfit_sweater', eyewear: 'eye_round' },
      {
        tops: 'lily_top_cafe',
        bottoms: 'lily_bot_skirt',
        outerwear: 'lily_outer_denim',
        headwear: 'lily_head_beret',
        eyewear: 'lily_eye_tortoise',
        shoes: 'lily_shoe_sneakers',
      }
    );
    if (check.totalScore < 3 || check.totalScore > 30) {
      errors.push(`Dog Show ${ev.id} score out of bounds: ${check.totalScore}`);
    }
  }

  return { ok: errors.length === 0, errors };
}
