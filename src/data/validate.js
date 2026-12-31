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

  // 5. Farrah, Lily & House catalogs + swatches + XP Level-Up Wearable Prizes
  const seenIds = new Set();
  for (const entry of [...DRESSUP_ITEMS, ...LILY_DRESSUP_ITEMS, ...HOUSE_ITEMS]) {
    if (seenIds.has(entry.id)) errors.push(`Duplicate catalog id: ${entry.id}`);
    seenIds.add(entry.id);
    const sw = getCatalogSwatchSvg(entry.id);
    if (!sw.includes('<svg') || /\sid="/.test(sw)) {
      errors.push(`Missing or unsafe SVG swatch for ${entry.id}`);
    }
  }
  for (const [lv, reward] of Object.entries(LEVEL_UP_WEARABLE_REWARDS)) {
    const map = reward.target === 'lily' ? LILY_MAP : DRESSUP_MAP;
    if (!map[reward.itemId]) {
      errors.push(`XP Level ${lv} wearable ${reward.itemId} missing in ${reward.target} catalog`);
    }
  }

  const sampleHome = renderHomeSceneSvg(
    { house: 'house_starter', bed: 'bed_patchwork', rug: 'rug_woven', yard: 'yard_daisies' },
    { hat: 'hat_none', neck: 'neck_none', outfit: 'outfit_none', eyewear: 'eye_none' },
    'idle',
    [{ chain: 'toy', tier: 1 }]
  );
  if (!sampleHome.includes('<svg') || /\sid="/.test(sampleHome)) {
    errors.push('Home scene SVG failed to render cleanly');
  }

  const sampleLily = renderLilyOverlaySvg({
    tops: 'lily_top_cafe',
    bottoms: 'lily_bot_jeans',
    outerwear: 'lily_outer_denim',
    headwear: 'lily_head_pearls',
    eyewear: 'lily_eye_tortoise',
    shoes: 'lily_shoe_sneakers',
  });
  if (!sampleLily.includes('<svg') || /\sid="/.test(sampleLily)) {
    errors.push('Lily 3D full-body overlay SVG failed to render cleanly');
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
