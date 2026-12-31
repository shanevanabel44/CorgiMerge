/**
 * FarrahMerge — Dual Full-Body Boutique Locker (Farrah & 3D Animated Lily) + Dog House Catalog
 * Every single clothing category offers 5–7 rich purchasable choices (+ default base)
 * so both Home Locker and Story Mode Dress-Up give players deep mix-and-match freedom!
 */

import { COUTURE_FARRAH_ITEMS, COUTURE_LILY_ITEMS, COUTURE_SETS } from './couture.js';

export { COUTURE_SETS };

export const DRESSUP_CATEGORIES = [
  { id: 'hat', label: 'Hats' },
  { id: 'neck', label: 'Neckwear' },
  { id: 'outfit', label: 'Outfits' },
  { id: 'eyewear', label: 'Glasses' },
];

export const LILY_CATEGORIES = [
  { id: 'tops', label: 'Tops' },
  { id: 'bottoms', label: 'Bottoms' },
  { id: 'outerwear', label: 'Jackets' },
  { id: 'headwear', label: 'Hats' },
  { id: 'eyewear', label: 'Glasses' },
  { id: 'shoes', label: 'Shoes' },
];

export const HOUSE_CATEGORIES = [
  { id: 'house', label: 'House' },
  { id: 'bed', label: 'Bed' },
  { id: 'rug', label: 'Rug' },
  { id: 'yard', label: 'Yard' },
];

/** Farrah's Locker Wearables (Classics + 27 Mega Couture Pieces!) */
export const DRESSUP_ITEMS = [
  // HATS
  { id: 'hat_none', slot: 'hat', rarity: 'basic', name: 'Fluffy Ears', note: 'Natural tri-color ears', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'hat_beanie', slot: 'hat', rarity: 'cozy', name: 'Cozy Beanie', note: 'Cable-knit coral & pom', cost: 55, currency: 'treats', tags: ['cozy', 'trail'] },
  { id: 'hat_sunhat', slot: 'hat', rarity: 'cozy', name: 'Straw Sunhat', note: 'Woven brim & teal bow', cost: 110, currency: 'treats', tags: ['coastal', 'garden'] },
  { id: 'hat_beret', slot: 'hat', rarity: 'chic', name: 'Strawberry Beret', note: 'Velvet berry & leaf stem', cost: 155, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'hat_detective', slot: 'hat', rarity: 'chic', name: 'Detective Cap', note: 'Tweed treat-sleuth cap', cost: 195, currency: 'treats', tags: ['cafe', 'trail'] },
  { id: 'hat_explorer', slot: 'hat', rarity: 'rare', name: 'Trailblazer Hat', note: 'Khaki safari brim & badge', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 5, set: 'royal_xp', tags: ['trail', 'rainy'] },
  { id: 'hat_flowers', slot: 'hat', rarity: 'rare', name: 'Flower Crown', note: 'Woven daisies & blossoms', cost: 265, currency: 'treats', tags: ['garden', 'floral'] },
  { id: 'hat_crown', slot: 'hat', rarity: 'royal', name: 'Tiny Royal Crown', note: 'Jeweled golden majesty', cost: 8, currency: 'bones', tags: ['royal', 'glam'] },

  // NECKWEAR
  { id: 'neck_none', slot: 'neck', rarity: 'basic', name: 'No Collar', note: 'Fluffy white chest ruff', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'neck_bandana', slot: 'neck', rarity: 'cozy', name: 'Coral Bandana', note: 'Draped coastal kerchief', cost: 45, currency: 'treats', tags: ['coastal', 'trail'] },
  { id: 'neck_bowtie', slot: 'neck', rarity: 'cozy', name: 'Plaid Bowtie', note: 'Crisp tartan café bow', cost: 105, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'neck_ribbon_gold', slot: 'neck', rarity: 'chic', name: 'Sunburst Ribbon', note: 'Satin gold bow & charm', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 3, set: 'royal_xp', tags: ['garden', 'glam'] },
  { id: 'neck_scarf', slot: 'neck', rarity: 'chic', name: 'Cozy Scarf', note: 'Chunky striped knit', cost: 175, currency: 'treats', tags: ['cozy', 'rainy'] },
  { id: 'neck_bell', slot: 'neck', rarity: 'rare', name: 'Golden Bell Collar', note: 'Velvet bow & shiny bell', cost: 225, currency: 'treats', tags: ['garden', 'royal'] },
  { id: 'neck_pearls', slot: 'neck', rarity: 'royal', name: 'Pearl Collar', note: 'Double pearls & gold heart', cost: 280, currency: 'treats', tags: ['royal', 'glam', 'cafe'] },

  // OUTFITS
  { id: 'outfit_none', slot: 'outfit', rarity: 'basic', name: 'Au Naturel', note: 'Sleek tri-color coat', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'outfit_sweater', slot: 'outfit', rarity: 'cozy', name: 'Knit Sweater', note: 'Berry cable-knit wool', cost: 120, currency: 'treats', tags: ['cozy', 'cafe'] },
  { id: 'outfit_raincoat', slot: 'outfit', rarity: 'chic', name: 'Yellow Raincoat', note: 'Glossy puddle slicker', cost: 210, currency: 'treats', tags: ['rainy', 'coastal'] },
  { id: 'outfit_overalls', slot: 'outfit', rarity: 'rare', name: 'Denim Overalls', note: 'Striped tee & brass buttons', cost: 265, currency: 'treats', tags: ['garden', 'trail'] },
  { id: 'outfit_hoodie', slot: 'outfit', rarity: 'rare', name: 'Coastal Hoodie', note: 'Plush turquoise fleece', cost: 315, currency: 'treats', tags: ['coastal', 'cozy'] },
  { id: 'outfit_tuxedo', slot: 'outfit', rarity: 'rare', name: 'Velvet Tux', note: 'Tailored sapphire jacket', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 7, set: 'royal_xp', tags: ['glam', 'royal'] },
  { id: 'outfit_gala_cape', slot: 'outfit', rarity: 'royal', name: 'Starlight Cape', note: 'Embroidered royal cloak', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 9, set: 'royal_xp', tags: ['royal', 'glam'] },
  { id: 'outfit_sparobe', slot: 'outfit', rarity: 'royal', name: 'Spa Robe', note: 'Plush belted resort robe', cost: 10, currency: 'bones', tags: ['cozy', 'glam'] },

  // GLASSES / EYEWEAR
  { id: 'eye_none', slot: 'eyewear', rarity: 'basic', name: 'Puppy Eyes', note: 'Signature tan eyebrows', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'eye_round', slot: 'eyewear', rarity: 'cozy', name: 'Round Glasses', note: 'Rose-gold smartypaws', cost: 80, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'eye_coastal', slot: 'eyewear', rarity: 'cozy', name: 'Coastal Shades', note: 'Turquoise retro wayfarers', cost: 125, currency: 'treats', tags: ['coastal', 'rainy'] },
  { id: 'eye_hearts', slot: 'eyewear', rarity: 'chic', name: 'Heart Shades', note: 'Glossy ruby sunnies', cost: 160, currency: 'treats', tags: ['garden', 'glam'] },
  { id: 'eye_aviators', slot: 'eyewear', rarity: 'rare', name: 'Rose-Gold Aviators', note: 'Sunset mirrored lenses', cost: 215, currency: 'treats', tags: ['coastal', 'trail'] },
  { id: 'eye_stars', slot: 'eyewear', rarity: 'royal', name: 'Star Shades', note: 'Hollywood golden glamour', cost: 265, currency: 'treats', tags: ['glam', 'royal'] },

  ...COUTURE_FARRAH_ITEMS,
];

/** Lily's Full-Body 3D Animated Boutique Locker (Classics + 56 Mega Couture Pieces!) */
export const LILY_DRESSUP_ITEMS = [
  // TOPS & DRESSES
  { id: 'lily_top_none', slot: 'tops', rarity: 'basic', name: 'Ivory Camisole', note: 'Sleek sunlit staple', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'lily_top_cafe', slot: 'tops', rarity: 'cozy', name: 'Breton Café Tee', note: 'Navy coastal stripes', cost: 45, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'lily_top_blouse', slot: 'tops', rarity: 'cozy', name: 'Sunlit Linen Blouse', note: 'Breezy coral wrap top', cost: 70, currency: 'treats', tags: ['coastal', 'garden'] },
  { id: 'lily_top_floral', slot: 'tops', isFullDress: true, rarity: 'cozy', name: 'Meadow Sundress', note: 'Floral sweetheart dress', cost: 105, currency: 'treats', tags: ['garden', 'floral'] },
  { id: 'lily_top_sweater', slot: 'tops', rarity: 'chic', name: 'Berry Cashmere Knit', note: 'Plush ribbed crewneck', cost: 125, currency: 'treats', tags: ['cozy', 'trail'] },
  { id: 'lily_top_riviera', slot: 'tops', isFullDress: true, rarity: 'rare', name: 'Riviera Silk Dress', note: 'Turquoise resort wrap', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 6, set: 'royal_xp', tags: ['coastal', 'glam'] },
  { id: 'lily_top_gala', slot: 'tops', isFullDress: true, rarity: 'royal', name: 'Starlight Satin Gown', note: 'Midnight velvet & gold', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 10, set: 'royal_xp', tags: ['royal', 'glam'] },

  // BOTTOMS
  { id: 'lily_bot_none', slot: 'bottoms', rarity: 'basic', name: 'Cream Shorts', note: 'Simple sunlit base', cost: 0, currency: 'treats', tags: ['coastal'] },
  { id: 'lily_bot_jeans', slot: 'bottoms', rarity: 'cozy', name: 'Coastal Jeans', note: 'High-waist denim fit', cost: 60, currency: 'treats', tags: ['cafe', 'trail'] },
  { id: 'lily_bot_trail', slot: 'bottoms', rarity: 'cozy', name: 'Khaki Trail Shorts', note: 'Belted adventure chino', cost: 65, currency: 'treats', tags: ['trail', 'garden'] },
  { id: 'lily_bot_skirt', slot: 'bottoms', rarity: 'chic', name: 'Pleated Cream Midi', note: 'Flowy coastal skirt', cost: 85, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'lily_bot_trousers', slot: 'bottoms', rarity: 'chic', name: 'Navy Café Trousers', note: 'Tailored ankle pants', cost: 110, currency: 'treats', tags: ['cafe', 'rainy', 'chic'] },
  { id: 'lily_bot_polka', slot: 'bottoms', rarity: 'rare', name: 'Coral Polka Skirt', note: 'Playful boutique flair', cost: 130, currency: 'treats', tags: ['garden', 'coastal', 'glam'] },

  // JACKETS / OUTERWEAR
  { id: 'lily_outer_none', slot: 'outerwear', rarity: 'basic', name: 'No Jacket', note: 'Breezy sunlit style', cost: 0, currency: 'treats', tags: ['coastal'] },
  { id: 'lily_outer_denim', slot: 'outerwear', rarity: 'cozy', name: 'Cropped Denim', note: 'Brass-button coastal jean', cost: 75, currency: 'treats', tags: ['cafe', 'garden'] },
  { id: 'lily_outer_rain', slot: 'outerwear', rarity: 'chic', name: 'Sunny Rain Trench', note: 'Glossy yellow slicker', cost: 125, currency: 'treats', tags: ['rainy', 'coastal'] },
  { id: 'lily_outer_cardigan', slot: 'outerwear', rarity: 'chic', name: 'Coastal Cardigan', note: 'Chunky cream cable knit', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 4, set: 'royal_xp', tags: ['cozy', 'cafe'] },
  { id: 'lily_outer_flannel', slot: 'outerwear', rarity: 'rare', name: 'Campfire Shacket', note: 'Coral-plaid cozy fleece', cost: 185, currency: 'treats', tags: ['trail', 'cozy'] },
  { id: 'lily_outer_blazer', slot: 'outerwear', rarity: 'royal', name: 'Ivory Gold Blazer', note: 'Tailored boutique lapels', cost: 250, currency: 'treats', tags: ['royal', 'chic', 'glam'] },

  // HAIR & HATS
  { id: 'lily_head_none', slot: 'headwear', rarity: 'basic', name: 'Sunlit Waves', note: 'Natural golden locks', cost: 0, currency: 'treats', tags: ['coastal'] },
  { id: 'lily_head_pearls', slot: 'headwear', rarity: 'cozy', name: 'Pearl Hair Clips', note: 'Lustrous twin barrettes', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 2, set: 'royal_xp', tags: ['cafe', 'glam'] },
  { id: 'lily_head_beret', slot: 'headwear', rarity: 'chic', name: 'Parisian Beret', note: 'Velvet berry café beret', cost: 110, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'lily_head_sunhat', slot: 'headwear', rarity: 'chic', name: 'Riviera Sunhat', note: 'Wide woven straw & bow', cost: 145, currency: 'treats', tags: ['coastal', 'garden'] },
  { id: 'lily_head_floral', slot: 'headwear', rarity: 'rare', name: 'Blossom Headband', note: 'Fresh daisies & leaves', cost: 180, currency: 'treats', tags: ['garden', 'floral'] },
  { id: 'lily_head_tiara', slot: 'headwear', rarity: 'royal', name: 'Sunburst Tiara', note: 'Sculpted gold & pearls', cost: 0, currency: 'bones', source: 'xp', unlockLevel: 11, set: 'royal_xp', tags: ['royal', 'glam'] },

  // GLASSES / EYEWEAR
  { id: 'lily_eye_none', slot: 'eyewear', rarity: 'basic', name: 'Natural Look', note: 'Warm coastal glow', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'lily_eye_tortoise', slot: 'eyewear', rarity: 'cozy', name: 'Café Readers', note: 'Amber tortoiseshell', cost: 65, currency: 'treats', tags: ['cafe', 'chic'] },
  { id: 'lily_eye_round', slot: 'eyewear', rarity: 'cozy', name: 'Rose-Gold Rounds', note: 'Delicate wire frames', cost: 95, currency: 'treats', tags: ['cafe', 'garden'] },
  { id: 'lily_eye_aviator', slot: 'eyewear', rarity: 'chic', name: 'Golden Aviators', note: 'Boardwalk mirrored tint', cost: 130, currency: 'treats', tags: ['coastal', 'trail'] },
  { id: 'lily_eye_hearts', slot: 'eyewear', rarity: 'rare', name: 'Ruby Heart Sunnies', note: 'Playful boutique glam', cost: 165, currency: 'treats', tags: ['garden', 'glam'] },
  { id: 'lily_eye_cat', slot: 'eyewear', rarity: 'rare', name: 'Champagne Cat-Eye', note: 'Runway couture frames', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 8, set: 'royal_xp', tags: ['glam', 'royal'] },

  // SHOES
  { id: 'lily_shoe_none', slot: 'shoes', rarity: 'basic', name: 'Ballet Flats', note: 'Minimal cream slip-ons', cost: 0, currency: 'treats', tags: ['cozy'] },
  { id: 'lily_shoe_sneakers', slot: 'shoes', rarity: 'cozy', name: 'Canvas Sneakers', note: 'Crisp white coastal kicks', cost: 55, currency: 'treats', tags: ['cafe', 'coastal'] },
  { id: 'lily_shoe_rainboots', slot: 'shoes', rarity: 'chic', name: 'Puddle Boots', note: 'Glossy yellow wellies', cost: 95, currency: 'treats', tags: ['rainy', 'garden'] },
  { id: 'lily_shoe_wedges', slot: 'shoes', rarity: 'chic', name: 'Espadrille Wedges', note: 'Woven coral summer ties', cost: 120, currency: 'treats', tags: ['coastal', 'garden'] },
  { id: 'lily_shoe_hiking', slot: 'shoes', rarity: 'rare', name: 'Trail Boots', note: 'Laced chestnut leather', cost: 145, currency: 'treats', tags: ['trail', 'cozy'] },
  { id: 'lily_shoe_heels', slot: 'shoes', rarity: 'royal', name: 'Golden Gala Heels', note: 'Strappy sunset shimmer', cost: 210, currency: 'treats', tags: ['royal', 'glam'] },

  ...COUTURE_LILY_ITEMS,
];

export const HOUSE_ITEMS = [
  // HOUSE STYLES
  { id: 'house_starter', slot: 'house', rarity: 'basic', name: 'Wooden Kennel', note: 'Warm classic cedar', cost: 0, currency: 'treats' },
  { id: 'house_cottage', slot: 'house', rarity: 'cozy', name: 'Cozy Cottage', note: 'Flower box & chimney', cost: 240, currency: 'treats' },
  { id: 'house_tent', slot: 'house', rarity: 'chic', name: 'Camping Tent', note: 'Pine-woods canvas', cost: 390, currency: 'treats' },
  { id: 'house_bungalow', slot: 'house', rarity: 'rare', name: 'Beach Bungalow', note: 'Breezy thatch & surf', cost: 580, currency: 'treats' },
  { id: 'house_castle', slot: 'house', rarity: 'royal', name: 'Backyard Castle', note: 'Royal corgi turret', cost: 840, currency: 'treats' },

  // BEDS
  { id: 'bed_patchwork', slot: 'bed', rarity: 'basic', name: 'Patchwork Pillow', note: 'Soft starter cushion', cost: 0, currency: 'treats' },
  { id: 'bed_donut', slot: 'bed', rarity: 'cozy', name: 'Cloud Donut Bed', note: 'Extra-squishy plush', cost: 110, currency: 'treats' },
  { id: 'bed_plaid', slot: 'bed', rarity: 'chic', name: 'Plaid Loaf Bed', note: 'Lodge cabin flannel', cost: 200, currency: 'treats' },
  { id: 'bed_velvet', slot: 'bed', rarity: 'royal', name: 'Royal Velvet Bed', note: 'Tasseled berry velvet', cost: 340, currency: 'treats' },

  // RUGS
  { id: 'rug_woven', slot: 'rug', rarity: 'basic', name: 'Woven Mat', note: 'Simple braided jute', cost: 0, currency: 'treats' },
  { id: 'rug_daisy', slot: 'rug', rarity: 'cozy', name: 'Daisy Rug', note: 'Scalloped sunny petals', cost: 90, currency: 'treats' },
  { id: 'rug_paw', slot: 'rug', rarity: 'chic', name: 'Pawprint Plush', note: 'Soft coral & cream', cost: 175, currency: 'treats' },
  { id: 'rug_starlight', slot: 'rug', rarity: 'rare', name: 'Starlight Runner', note: 'Coastal woven gold', cost: 290, currency: 'treats' },

  // YARD DECOR
  { id: 'yard_daisies', slot: 'yard', rarity: 'basic', name: 'Daisy Lawn', note: 'Sunny starter grass', cost: 0, currency: 'treats' },
  { id: 'yard_garden', slot: 'yard', rarity: 'cozy', name: 'Flower Garden', note: 'Blooms & sunshine', cost: 130, currency: 'treats' },
  { id: 'yard_sandbox', slot: 'yard', rarity: 'chic', name: 'Toy Corner', note: 'Bouncy balls & bunting', cost: 220, currency: 'treats' },
  { id: 'yard_lanterns', slot: 'yard', rarity: 'rare', name: 'Fairy Lights', note: 'Warm glowing lanterns', cost: 320, currency: 'treats' },
  { id: 'yard_campfire', slot: 'yard', rarity: 'royal', name: 'Campfire Nook', note: 'Cozy crackling fire', cost: 430, currency: 'treats' },
];

export const DRESSUP_MAP = Object.fromEntries(DRESSUP_ITEMS.map((x) => [x.id, x]));
export const LILY_MAP = Object.fromEntries(LILY_DRESSUP_ITEMS.map((x) => [x.id, x]));

export const FARRAH_PET_QUIPS = [
  'Bork! More ear scritches please!',
  '*happy tri-color butt wiggle*',
  'Did someone open the Snack Bag?!',
  '10/10 cozy. Would sploot here again.',
  'My eyebrows say I deserve a biscuit!',
  '*tiny dramatic corgi sigh of bliss*',
  'Lily says I’m 90% fluff, 10% mischief!',
];

export const FARRAH_MUNCH_QUIPS = [
  'CRUNCH! Best treat on Maple Lane!',
  'Nom nom nom! So delicious!',
  '*tail wagging at supersonic speed*',
  'Peanut-butter perfection! More?!',
];

export const FARRAH_PLAY_QUIPS = [
  'SQUEAK!! Toss it again, Mom!!',
  'ZOOMIE MODE ENGAGED!! Catch me!',
  '*dramatic corgi pounce & happy wiggle*',
  'Best toy basket in the whole neighborhood!',
];
