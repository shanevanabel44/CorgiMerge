/**
 * FarrahMerge — Boot-Time Catalog & SVG Integrity Validator
 * Catches missing item IDs, invalid order templates, or SVG ID collisions early.
 */

import { CHAINS, CHAIN_IDS, MAX_TIER } from './chains.js';
import { DOG_MAP, SIGNATURE_ORDERS } from './dogs.js';
import { STORY_CHAPTERS } from './story.js';
import { DRESSUP_ITEMS, HOUSE_ITEMS } from './home.js';
import { getItemSvg, getProducerSvg, getTreatIconSvg, getBoneIconSvg } from '../art/svgItems.js';
import { getDogPortraitSvg, getPortraitSvg } from '../art/svgCharacters.js';
import { getStoryPanelSvg } from '../art/svgStoryPanels.js';
import { renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';

/**
 * Validate all static game data and SVG builders.
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateCatalog() {
  const errors = [];

  // 1. Chains & Item SVGs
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
        errors.push(`Inline item SVG ${chainId}:${t} defines an internal id attribute (risk of DOM ID collision).`);
      }
    }
  }

  // 2. Currencies
  if (!getTreatIconSvg().includes('<svg')) errors.push('Missing treat icon SVG');
  if (!getBoneIconSvg().includes('<svg')) errors.push('Missing bone icon SVG');

  // 3. Dogs & signature orders
  for (const dogId of Object.keys(DOG_MAP)) {
    if (!getDogPortraitSvg(dogId).includes('<svg')) {
      errors.push(`Missing portrait SVG for dog ${dogId}`);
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

  // 4. Story chapters
  for (const ch of STORY_CHAPTERS) {
    if (!getStoryPanelSvg(ch.scene).includes('<svg')) {
      errors.push(`Missing cover panel SVG for ${ch.id}`);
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

  // 5. Home & Dress-up catalogs + swatches
  const seenHome = new Set();
  for (const entry of [...DRESSUP_ITEMS, ...HOUSE_ITEMS]) {
    if (seenHome.has(entry.id)) errors.push(`Duplicate home/dressup id: ${entry.id}`);
    seenHome.add(entry.id);
    if (!getCatalogSwatchSvg(entry.id).includes('<svg')) {
      errors.push(`Missing SVG swatch for ${entry.id}`);
    }
  }
  const sampleHome = renderHomeSceneSvg(
    { house: 'house_starter', bed: 'bed_patchwork', rug: 'rug_woven', yard: 'yard_daisies' },
    { hat: 'hat_none', neck: 'neck_none', outfit: 'outfit_none', eyewear: 'eye_none' }
  );
  if (!sampleHome.includes('<svg')) errors.push('Home scene SVG failed to render');

  return { ok: errors.length === 0, errors };
}
