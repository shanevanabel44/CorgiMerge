/**
 * FarrahMerge — Boutique Corgi Dress-Up Closet & Dog House Customization Catalog
 * Uses bespoke 96×96 painterly vector swatches (via getCatalogSwatchSvg(item.id)) — zero emojis!
 */

export const DRESSUP_CATEGORIES = [
  { id: 'hat', label: 'Hats' },
  { id: 'neck', label: 'Neckwear' },
  { id: 'outfit', label: 'Outfits' },
  { id: 'eyewear', label: 'Eyewear' },
];

export const HOUSE_CATEGORIES = [
  { id: 'house', label: 'House' },
  { id: 'bed', label: 'Bed' },
  { id: 'rug', label: 'Rug' },
  { id: 'yard', label: 'Yard' },
];

export const DRESSUP_ITEMS = [
  // HATS
  { id: 'hat_none', slot: 'hat', rarity: 'basic', name: 'Fluffy Ears', note: 'Natural tri-color ears', cost: 0, currency: 'treats' },
  { id: 'hat_beanie', slot: 'hat', rarity: 'cozy', name: 'Cozy Beanie', note: 'Cable-knit coral & pom', cost: 55, currency: 'treats' },
  { id: 'hat_sunhat', slot: 'hat', rarity: 'cozy', name: 'Straw Sunhat', note: 'Woven brim & teal bow', cost: 110, currency: 'treats' },
  { id: 'hat_beret', slot: 'hat', rarity: 'chic', name: 'Strawberry Beret', note: 'Velvet berry & leaf stem', cost: 155, currency: 'treats' },
  { id: 'hat_detective', slot: 'hat', rarity: 'chic', name: 'Detective Cap', note: 'Tweed treat-sleuth cap', cost: 195, currency: 'treats' },
  { id: 'hat_flowers', slot: 'hat', rarity: 'rare', name: 'Flower Crown', note: 'Woven daisies & blossoms', cost: 265, currency: 'treats' },
  { id: 'hat_crown', slot: 'hat', rarity: 'royal', name: 'Tiny Royal Crown', note: 'Jeweled golden majesty', cost: 8, currency: 'bones' },

  // NECKWEAR
  { id: 'neck_none', slot: 'neck', rarity: 'basic', name: 'No Collar', note: 'Fluffy white chest ruff', cost: 0, currency: 'treats' },
  { id: 'neck_bandana', slot: 'neck', rarity: 'cozy', name: 'Coral Bandana', note: 'Draped coastal kerchief', cost: 45, currency: 'treats' },
  { id: 'neck_bowtie', slot: 'neck', rarity: 'cozy', name: 'Plaid Bowtie', note: 'Crisp tartan café bow', cost: 105, currency: 'treats' },
  { id: 'neck_scarf', slot: 'neck', rarity: 'chic', name: 'Cozy Scarf', note: 'Chunky striped knit', cost: 175, currency: 'treats' },
  { id: 'neck_bell', slot: 'neck', rarity: 'rare', name: 'Golden Bell Collar', note: 'Velvet bow & shiny bell', cost: 225, currency: 'treats' },
  { id: 'neck_pearls', slot: 'neck', rarity: 'royal', name: 'Pearl Collar', note: 'Double pearls & gold heart', cost: 280, currency: 'treats' },

  // OUTFITS
  { id: 'outfit_none', slot: 'outfit', rarity: 'basic', name: 'Au Naturel', note: 'Sleek tri-color coat', cost: 0, currency: 'treats' },
  { id: 'outfit_sweater', slot: 'outfit', rarity: 'cozy', name: 'Knit Sweater', note: 'Berry cable-knit wool', cost: 120, currency: 'treats' },
  { id: 'outfit_raincoat', slot: 'outfit', rarity: 'chic', name: 'Yellow Raincoat', note: 'Glossy puddle slicker', cost: 210, currency: 'treats' },
  { id: 'outfit_overalls', slot: 'outfit', rarity: 'rare', name: 'Denim Overalls', note: 'Striped tee & brass buttons', cost: 265, currency: 'treats' },
  { id: 'outfit_hoodie', slot: 'outfit', rarity: 'rare', name: 'Coastal Hoodie', note: 'Plush turquoise fleece', cost: 315, currency: 'treats' },
  { id: 'outfit_sparobe', slot: 'outfit', rarity: 'royal', name: 'Spa Robe', note: 'Plush belted resort robe', cost: 10, currency: 'bones' },

  // EYEWEAR
  { id: 'eye_none', slot: 'eyewear', rarity: 'basic', name: 'Puppy Eyes', note: 'Signature tan eyebrows', cost: 0, currency: 'treats' },
  { id: 'eye_round', slot: 'eyewear', rarity: 'cozy', name: 'Round Glasses', note: 'Rose-gold smartypaws', cost: 80, currency: 'treats' },
  { id: 'eye_hearts', slot: 'eyewear', rarity: 'chic', name: 'Heart Shades', note: 'Glossy ruby sunnies', cost: 160, currency: 'treats' },
  { id: 'eye_aviators', slot: 'eyewear', rarity: 'rare', name: 'Rose-Gold Aviators', note: 'Sunset mirrored lenses', cost: 215, currency: 'treats' },
  { id: 'eye_stars', slot: 'eyewear', rarity: 'royal', name: 'Star Shades', note: 'Hollywood golden glamour', cost: 265, currency: 'treats' },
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
