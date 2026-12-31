/**
 * FarrahMerge — 4 Producers & 4 Merge Chains (6 Tiers Each)
 *
 * @typedef {'toy' | 'snack' | 'gear' | 'care'} ChainId
 * @typedef {{ tier: number, id: string, name: string, desc: string }} ChainItemDef
 * @typedef {{
 *   id: ChainId,
 *   label: string,
 *   accent: string,
 *   producerId: string,
 *   producerName: string,
 *   producerDesc: string,
 *   items: ChainItemDef[]
 * }} ChainDef
 */

/** @type {Record<ChainId, ChainDef>} */
export const CHAINS = {
  toy: {
    id: 'toy',
    label: 'Toys',
    accent: '#E07A4F',
    producerId: 'toy_basket',
    producerName: 'Toy Basket',
    producerDesc: 'Tap freely to pull playful corgi toys out of Farrah’s overflowing basket.',
    items: [
      { tier: 1, id: 'tennis_ball', name: 'Tennis Ball', desc: 'Fuzzy, bouncy, and already slightly slobbery.' },
      { tier: 2, id: 'squeaky_duck', name: 'Squeaky Duck', desc: 'Guaranteed to squeak at 6:00 AM sharp.' },
      { tier: 3, id: 'rope_tug', name: 'Rope Tug', desc: 'Braided cotton for champion-level tug-of-war.' },
      { tier: 4, id: 'plush_hedgehog', name: 'Plush Hedgehog', desc: 'Farrah’s prized snuggle buddy and dramatic prop.' },
      { tier: 5, id: 'ultimate_agility_set', name: 'Ultimate Agility Set', desc: 'Weave poles, mini hoop, and zoomie tunnel!' },
      { tier: 6, id: 'championship_puppy_arena', name: 'Championship Puppy Arena', desc: 'The golden crown jewel of backyard zoomies.' },
    ],
  },
  snack: {
    id: 'snack',
    label: 'Snacks',
    accent: '#D98E24',
    producerId: 'snack_bag',
    producerName: 'Snack Bag',
    producerDesc: 'Tap freely to shake out crunchy dog treats. Snacks can also be fed to Farrah!',
    items: [
      { tier: 1, id: 'kibble', name: 'Kibble', desc: 'Crunchy little golden morsels.' },
      { tier: 2, id: 'biscuit', name: 'Paw Biscuit', desc: 'Round oven-baked oat cookie stamped with a toasted paw.' },
      { tier: 3, id: 'pb_bone', name: 'Peanut Butter Bone', desc: 'Rich peanut butter swirled onto a crispy chew.' },
      { tier: 4, id: 'pup_cup', name: 'Pup Cup', desc: 'Fluffy whipped cream topped with a tiny biscuit.' },
      { tier: 5, id: 'gourmet_bark_cake', name: 'Gourmet Bark Cake', desc: 'Two-tier carob & peanut butter celebration cake!' },
      { tier: 6, id: 'five_star_puppy_feast', name: 'Five-Star Puppy Feast', desc: 'A royal tasting platter worthy of a mischievous corgi.' },
    ],
  },
  gear: {
    id: 'gear',
    label: 'Gear',
    accent: '#5B8FB9',
    producerId: 'adventure_backpack',
    producerName: 'Adventure Backpack',
    producerDesc: 'Tap freely to unpack cozy walk & trail essentials for Lily and Farrah.',
    items: [
      { tier: 1, id: 'collar_tag', name: 'Collar Tag', desc: 'Shiny brass paw tag engraved with “FARRAH”.' },
      { tier: 2, id: 'bandana', name: 'Bandana', desc: 'Soft stitched neckerchief for maximum sidewalk charm.' },
      { tier: 3, id: 'harness', name: 'Harness', desc: 'Comfy padded vest built for short-legged explorers.' },
      { tier: 4, id: 'raincoat', name: 'Raincoat', desc: 'Sunny yellow waterproof jacket with tiny hood.' },
      { tier: 5, id: 'adventure_leash', name: 'Adventure Leash', desc: 'Trail-ready clip leash with treat pouch & brass clasp.' },
      { tier: 6, id: 'explorer_trail_pack', name: 'Explorer Trail Pack', desc: 'Complete corgi expedition kit for grand outings!' },
    ],
  },
  care: {
    id: 'care',
    label: 'Care',
    accent: '#7BA67E',
    producerId: 'grooming_kit',
    producerName: 'Grooming Kit',
    producerDesc: 'Tap freely to grab cozy brushes, suds, and spa essentials after muddy walks.',
    items: [
      { tier: 1, id: 'brush', name: 'Brush', desc: 'Gentle wooden bristle brush for fluffy corgi coats.' },
      { tier: 2, id: 'paw_balm', name: 'Paw Balm', desc: 'Soothing honey-oat tin for soft little toe beans.' },
      { tier: 3, id: 'shampoo', name: 'Shampoo', desc: 'Chamomile bubble wash for muddy-puddle emergencies.' },
      { tier: 4, id: 'towel', name: 'Towel', desc: 'Extra-plush waffle towel for post-bath zoomies.' },
      { tier: 5, id: 'spa_robe', name: 'Spa Robe', desc: 'Velvety sage bathrobe with tiny corgi ear hood.' },
      { tier: 6, id: 'royal_puppy_spa_set', name: 'Royal Puppy Spa Set', desc: 'Full five-star pampering basket with lavender mist.' },
    ],
  },
};

export const CHAIN_IDS = /** @type {ChainId[]} */ (Object.keys(CHAINS));
export const MAX_TIER = 6;

/**
 * Look up an item definition by chain & tier.
 * @param {ChainId} chain
 * @param {number} tier
 * @returns {ChainItemDef | null}
 */
export function getChainItem(chain, tier) {
  const def = CHAINS[chain];
  if (!def) return null;
  return def.items[tier - 1] || null;
}
