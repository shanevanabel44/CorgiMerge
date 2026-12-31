/**
 * FarrahMerge — Mega Couture Collection (83 Brand-New Luxury Designer Wearables!)
 * - 8 Story Chapter Exclusive Drops (69 pieces: 6 new Lily pieces across all 6 slots + 2–3 new Farrah pieces per chapter!)
 * - 14 Brand-New True-Exclusive XP Milestone Prizes (completing Lv. 2 through Lv. 25!)
 * - Matching Farrah + Lily Duo Set metadata (`COUTURE_SETS`) for Locker badges & Dog Show Twinning Bonus!
 */

export const COUTURE_SETS = {
  cafe_couture: { id: 'cafe_couture', name: 'Café Couture', chapter: 'ch1_cafe', tags: ['cafe', 'chic'] },
  park_glam: { id: 'park_glam', name: 'Puddle Glam', chapter: 'ch2_mud', tags: ['rainy', 'coastal'] },
  picnic_soiree: { id: 'picnic_soiree', name: 'Picnic Soirée', chapter: 'ch3_squirrel', tags: ['garden', 'floral'] },
  lodge_luxury: { id: 'lodge_luxury', name: 'Lodge Luxury', chapter: 'ch4_camping', tags: ['trail', 'cozy'] },
  salon_atelier: { id: 'salon_atelier', name: 'Salon Atelier', chapter: 'ch5_salon', tags: ['glam', 'chic'] },
  runway_rebel: { id: 'runway_rebel', name: 'Runway Rebel', chapter: 'ch6_raincoat', tags: ['coastal', 'rainy'] },
  bakeoff_couture: { id: 'bakeoff_couture', name: 'Bake-Off Couture', chapter: 'ch7_bakeoff', tags: ['cafe', 'glam'] },
  moonlight_gala: { id: 'moonlight_gala', name: 'Moonlight Gala', chapter: 'ch8_party', tags: ['royal', 'glam'] },
  royal_xp: { id: 'royal_xp', name: 'Imperial XP', chapter: null, tags: ['royal', 'glam'] },
};

/**
 * 56 Brand-New Full-Body 3D Lily Couture Pieces
 * `vis` drives both our 3D full-body garment renderer (svgLilyScene.js) AND 96×96 Couture Swatches!
 */
export const COUTURE_LILY_ITEMS = [
  // ==================== CH. 1 — SUNBEAM CAFÉ COUTURE ====================
  {
    id: 'lily_c1_blouse', slot: 'tops', rarity: 'chic', name: 'Croissant Silk Blouse', note: 'Ivory bow-tie café silk',
    cost: 65, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'silk_blouse', fill: 'fm-3d-champagne', trim: 'fm-3d-espresso', hardware: 'pearl' },
  },
  {
    id: 'lily_c1_tweed_skirt', slot: 'bottoms', rarity: 'chic', name: 'Bouclé Tweed Mini', note: 'Gold-button Parisian tweed',
    cost: 75, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'mini_skirt', fill: 'fm-3d-blush', pattern: 'fm-pat-tweed', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c1_trench', slot: 'outerwear', rarity: 'rare', name: 'Espresso Trench', note: 'Belted Parisian café coat',
    cost: 120, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'trench', fill: 'fm-3d-espresso', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c1_beret', slot: 'headwear', rarity: 'chic', name: 'Pearl Velvet Beret', note: 'Cream velvet & pearl pins',
    cost: 80, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'beret', fill: 'fm-3d-champagne', trim: 'fm-3d-gold', hardware: 'pearl' },
  },
  {
    id: 'lily_c1_shades', slot: 'eyewear', rarity: 'chic', name: 'Gold Café Oval Shades', note: 'Espresso tint & gold rim',
    cost: 70, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'oval_shades', fill: 'rgba(61,34,20,0.78)', trim: 'fm-3d-gold' },
  },
  {
    id: 'lily_c1_maryjanes', slot: 'shoes', rarity: 'chic', name: 'Patent Mary Janes', note: 'Glossy espresso bow flats',
    cost: 75, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'],
    vis: { sil: 'maryjanes', fill: 'fm-3d-espresso', trim: 'fm-3d-gold' },
  },

  // ==================== CH. 2 — PUDDLE-PROOF PARK GLAM ====================
  {
    id: 'lily_c2_turtle', slot: 'tops', rarity: 'cozy', name: 'Sailor Knit Turtleneck', note: 'Crisp nautical rib knit',
    cost: 85, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal', 'cozy'],
    vis: { sil: 'turtleneck', fill: 'fm-3d-navy', trim: 'fm-3d-ivory', hardware: 'gold' },
  },
  {
    id: 'lily_c2_leggings', slot: 'bottoms', rarity: 'cozy', name: 'Gloss Rain Leggings', note: 'Sleek puddle-proof black',
    cost: 90, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'cozy'],
    vis: { sil: 'sleek_pants', fill: 'fm-3d-blackleather', trim: 'fm-3d-turq' },
  },
  {
    id: 'lily_c2_cape', slot: 'outerwear', rarity: 'rare', name: 'Crystal Rain Cape', note: 'Turquoise glossy poncho',
    cost: 145, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal'],
    vis: { sil: 'cape', fill: 'fm-3d-turq', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c2_bucket', slot: 'headwear', rarity: 'chic', name: 'Aqua Designer Bucket', note: 'Glossy rain bucket hat',
    cost: 95, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal'],
    vis: { sil: 'bucket', fill: 'fm-3d-turq', trim: 'fm-3d-ivory' },
  },
  {
    id: 'lily_c2_shades', slot: 'eyewear', rarity: 'chic', name: 'Aqua Sport Shields', note: 'Dewdrop tinted visors',
    cost: 90, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal'],
    vis: { sil: 'shield_shades', fill: 'rgba(34,182,189,0.72)', trim: 'fm-3d-silver' },
  },
  {
    id: 'lily_c2_wellies', slot: 'shoes', rarity: 'rare', name: 'Emerald Gloss Wellies', note: 'Buckled designer rain boots',
    cost: 115, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'garden'],
    vis: { sil: 'tall_boots', fill: 'fm-3d-emerald', trim: 'fm-3d-gold', hardware: 'gold' },
  },

  // ==================== CH. 3 — BLOSSOM PICNIC SOIRÉE ====================
  {
    id: 'lily_c3_corset', slot: 'tops', isFullDress: true, rarity: 'rare', name: 'Lace Corset Sundress', note: 'Ivory lace & blush ribbon',
    cost: 155, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral', 'glam'],
    vis: { sil: 'corset_dress', fill: 'fm-3d-blush', pattern: 'fm-pat-lace', trim: 'fm-3d-ivory', hardware: 'pearl' },
  },
  {
    id: 'lily_c3_gingham', slot: 'bottoms', rarity: 'chic', name: 'Gingham Ruffle Skirt', note: 'Coral-check tiered midi',
    cost: 110, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'],
    vis: { sil: 'ruffle_skirt', fill: 'fm-3d-coral', pattern: 'fm-pat-gingham', trim: 'fm-3d-ivory' },
  },
  {
    id: 'lily_c3_bolero', slot: 'outerwear', rarity: 'chic', name: 'Blossom Denim Bolero', note: 'Embroidered cropped shrug',
    cost: 125, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'],
    vis: { sil: 'bolero', fill: 'fm-3d-sky', trim: 'fm-3d-blush', hardware: 'floral' },
  },
  {
    id: 'lily_c3_sunhat', slot: 'headwear', rarity: 'rare', name: 'Silk Ribbon Sunhat', note: 'Wide straw & blush bow',
    cost: 135, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral', 'coastal'],
    vis: { sil: 'wide_sunhat', fill: 'fm-3d-champagne', trim: 'fm-3d-blush', hardware: 'pearl' },
  },
  {
    id: 'lily_c3_shades', slot: 'eyewear', rarity: 'chic', name: 'Petal Pink Cat-Eyes', note: 'Blush rose-gold frames',
    cost: 105, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'],
    vis: { sil: 'cateye', fill: 'rgba(232,98,132,0.72)', trim: 'fm-3d-rosegold' },
  },
  {
    id: 'lily_c3_wedges', slot: 'shoes', rarity: 'chic', name: 'Lace Ribbon Wedges', note: 'Blush satin ankle ties',
    cost: 115, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'],
    vis: { sil: 'ribbon_wedges', fill: 'fm-3d-blush', trim: 'fm-3d-champagne' },
  },

  // ==================== CH. 4 — STARRY LODGE LUXURY ====================
  {
    id: 'lily_c4_fairisle', slot: 'tops', rarity: 'chic', name: 'Fair Isle Alpine Knit', note: 'Gold-diamond cozy wool',
    cost: 145, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'],
    vis: { sil: 'sweater', fill: 'fm-3d-crimson', pattern: 'fm-pat-fairisle', trim: 'fm-3d-shearling' },
  },
  {
    id: 'lily_c4_corduroy', slot: 'bottoms', rarity: 'chic', name: 'Corduroy Flare Pants', note: 'Warm camel retro flares',
    cost: 135, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'],
    vis: { sil: 'flare_pants', fill: 'fm-3d-leather', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c4_shearling', slot: 'outerwear', rarity: 'rare', name: 'Shearling Aviator Coat', note: 'Plush fleece-lined suede',
    cost: 195, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy', 'glam'],
    vis: { sil: 'shearling_jacket', fill: 'fm-3d-leather', trim: 'fm-3d-shearling', hardware: 'gold' },
  },
  {
    id: 'lily_c4_beanie', slot: 'headwear', rarity: 'cozy', name: 'Pom-Pom Cable Beanie', note: 'Fluffy cream lodge knit',
    cost: 115, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'],
    vis: { sil: 'beanie', fill: 'fm-3d-crimson', trim: 'fm-3d-shearling' },
  },
  {
    id: 'lily_c4_shades', slot: 'eyewear', rarity: 'rare', name: 'Amber Ski Aviators', note: 'Gold sunset alpine lenses',
    cost: 130, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'coastal'],
    vis: { sil: 'aviator', fill: 'rgba(245,166,35,0.75)', trim: 'fm-3d-gold' },
  },
  {
    id: 'lily_c4_snowboots', slot: 'shoes', rarity: 'rare', name: 'Fur-Trim Snow Boots', note: 'Shearling cuffed suede',
    cost: 155, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'],
    vis: { sil: 'fur_boots', fill: 'fm-3d-leather', trim: 'fm-3d-shearling' },
  },

  // ==================== CH. 5 — COLETTE'S SALON ATELIER ====================
  {
    id: 'lily_c5_slip', slot: 'tops', isFullDress: true, rarity: 'rare', name: 'Champagne Silk Slip', note: 'Liquid-satin bias gown',
    cost: 225, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic'],
    vis: { sil: 'slip_dress', fill: 'fm-3d-champagne', trim: 'fm-3d-rosegold', hardware: 'pearl' },
  },
  {
    id: 'lily_c5_palazzo', slot: 'bottoms', rarity: 'rare', name: 'Satin Wide Palazzo', note: 'Flowing ivory silk pants',
    cost: 175, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic'],
    vis: { sil: 'palazzo', fill: 'fm-3d-champagne', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c5_stole', slot: 'outerwear', rarity: 'royal', name: 'Faux-Fur Couture Stole', note: 'Plush pearl-clasp wrap',
    cost: 260, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'royal', 'chic'],
    vis: { sil: 'fur_stole', fill: 'fm-3d-shearling', trim: 'fm-3d-rosegold', hardware: 'pearl' },
  },
  {
    id: 'lily_c5_fascinator', slot: 'headwear', rarity: 'royal', name: 'Velvet Bow Fascinator', note: 'Parisian pillbox & veil',
    cost: 195, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic', 'royal'],
    vis: { sil: 'fascinator', fill: 'fm-3d-plum', trim: 'fm-3d-rosegold', hardware: 'pearl' },
  },
  {
    id: 'lily_c5_shades', slot: 'eyewear', rarity: 'royal', name: 'Diamond Glam Shades', note: 'Oversized crystal corners',
    cost: 185, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic', 'royal'],
    vis: { sil: 'oversized_shades', fill: 'rgba(54,28,68,0.82)', trim: 'fm-3d-rosegold', hardware: 'crystal' },
  },
  {
    id: 'lily_c5_heels', slot: 'shoes', rarity: 'rare', name: 'Pearl Satin Heels', note: 'Rose-gold pearl ankle strap',
    cost: 180, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic'],
    vis: { sil: 'stilettos', fill: 'fm-3d-rosegold', trim: 'fm-3d-champagne', hardware: 'pearl' },
  },

  // ==================== CH. 6 — RAINY RUNWAY REBEL ====================
  {
    id: 'lily_c6_crop', slot: 'tops', rarity: 'chic', name: 'Varsity Graphic Crop', note: 'Sporty coastal crest tee',
    cost: 165, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'rainy'],
    vis: { sil: 'crop_top', fill: 'fm-3d-ivory', trim: 'fm-3d-turq', hardware: 'crest' },
  },
  {
    id: 'lily_c6_leather_mini', slot: 'bottoms', rarity: 'rare', name: 'Pleated Leather Mini', note: 'Glossy moto buckle skirt',
    cost: 195, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'glam', 'rainy'],
    vis: { sil: 'mini_skirt', fill: 'fm-3d-blackleather', trim: 'fm-3d-silver', hardware: 'chain' },
  },
  {
    id: 'lily_c6_varsity', slot: 'outerwear', rarity: 'royal', name: 'Coastal Varsity Bomber', note: 'Teal wool & cream sleeves',
    cost: 275, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'rainy', 'cozy'],
    vis: { sil: 'varsity_jacket', fill: 'fm-3d-turq', trim: 'fm-3d-ivory', hardware: 'gold' },
  },
  {
    id: 'lily_c6_cap', slot: 'headwear', rarity: 'chic', name: 'Checkered Street Cap', note: 'Editorial runway snapback',
    cost: 155, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'rainy'],
    vis: { sil: 'street_cap', fill: 'fm-3d-blackleather', pattern: 'fm-pat-checker', trim: 'fm-3d-turq' },
  },
  {
    id: 'lily_c6_shades', slot: 'eyewear', rarity: 'rare', name: 'Neon Mirror Shields', note: 'Iridescent runway visor',
    cost: 175, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'glam'],
    vis: { sil: 'shield_shades', fill: 'rgba(155,95,209,0.78)', trim: 'fm-3d-turq' },
  },
  {
    id: 'lily_c6_platforms', slot: 'shoes', rarity: 'rare', name: 'Chunky Platform Boots', note: 'Glossy black lug-sole boots',
    cost: 210, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['rainy', 'glam'],
    vis: { sil: 'tall_boots', fill: 'fm-3d-blackleather', trim: 'fm-3d-silver', hardware: 'chain' },
  },

  // ==================== CH. 7 — BARKERY BAKE-OFF COUTURE ====================
  {
    id: 'lily_c7_peplum', slot: 'tops', rarity: 'rare', name: 'Velvet Peplum Top', note: 'Sculpted berry ruffled waist',
    cost: 235, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam', 'chic'],
    vis: { sil: 'peplum_top', fill: 'fm-3d-berry', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c7_tulle', slot: 'bottoms', rarity: 'royal', name: 'Tulle Ruffle Midi', note: 'Layered pastel meringue skirt',
    cost: 255, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam', 'floral'],
    vis: { sil: 'tulle_skirt', fill: 'fm-3d-blush', pattern: 'fm-pat-lace', trim: 'fm-3d-rosegold' },
  },
  {
    id: 'lily_c7_macaron', slot: 'outerwear', rarity: 'rare', name: 'Macaron Pearl Cardigan', note: 'Lavender knit & pearl buttons',
    cost: 245, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'cozy', 'chic'],
    vis: { sil: 'cardigan', fill: 'fm-3d-lavender', trim: 'fm-3d-champagne', hardware: 'pearl' },
  },
  {
    id: 'lily_c7_beret', slot: 'headwear', rarity: 'rare', name: 'Patisserie Crown Beret', note: 'Blush velvet & gold crest',
    cost: 195, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam'],
    vis: { sil: 'beret', fill: 'fm-3d-blush', trim: 'fm-3d-gold', hardware: 'crown' },
  },
  {
    id: 'lily_c7_shades', slot: 'eyewear', rarity: 'rare', name: 'Rose-Tint Heart Frames', note: 'Sheer blush gold-wire hearts',
    cost: 190, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam'],
    vis: { sil: 'heart_shades', fill: 'rgba(255,158,186,0.58)', trim: 'fm-3d-gold' },
  },
  {
    id: 'lily_c7_pumps', slot: 'shoes', rarity: 'rare', name: 'Satin Bow Pumps', note: 'Berry velvet ribbon heels',
    cost: 215, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam'],
    vis: { sil: 'stilettos', fill: 'fm-3d-berry', trim: 'fm-3d-gold', hardware: 'bow' },
  },

  // ==================== CH. 8 — MOONLIGHT GALA COUTURE ====================
  {
    id: 'lily_c8_ballgown', slot: 'tops', isFullDress: true, rarity: 'royal', name: 'Rose-Gold Ballgown', note: 'Sequined red-carpet couture',
    cost: 360, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'ballgown', fill: 'fm-3d-rosegold', pattern: 'fm-pat-sequin', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_c8_velvet_pants', slot: 'bottoms', rarity: 'royal', name: 'Midnight Tuxedo Pants', note: 'Gold-stripe satin tuxedo fit',
    cost: 290, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'palazzo', fill: 'fm-3d-midnight', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_c8_capelet', slot: 'outerwear', rarity: 'royal', name: 'Crystal Feather Capelet', note: 'Sheer stardust shoulder drape',
    cost: 340, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'capelet', fill: 'fm-3d-silver', pattern: 'fm-pat-sequin', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_c8_halo', slot: 'headwear', rarity: 'royal', name: 'Starlight Halo Crown', note: 'Radiant golden starburst',
    cost: 320, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'halo_crown', fill: 'fm-3d-gold', trim: 'fm-3d-silver', hardware: 'crystal' },
  },
  {
    id: 'lily_c8_shades', slot: 'eyewear', rarity: 'royal', name: 'Crystal Gala Frames', note: 'Diamond-dusted evening chic',
    cost: 260, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'oversized_shades', fill: 'rgba(26,24,51,0.84)', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_c8_stilettos', slot: 'shoes', rarity: 'royal', name: 'Glass Slipper Stilettos', note: 'Crystalline diamond heels',
    cost: 295, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'],
    vis: { sil: 'stilettos', fill: 'fm-3d-silver', trim: 'fm-3d-gold', hardware: 'crystal' },
  },

  // ==================== TRUE-EXCLUSIVE XP LEVEL-UP COUTURE (Lv. 12–25) ====================
  {
    id: 'lily_xp_emerald_slip', slot: 'tops', isFullDress: true, rarity: 'royal', name: 'Emerald Velvet Gown', note: 'Jewel-tone gala showstopper',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 12, set: 'royal_xp', tags: ['royal', 'glam'],
    vis: { sil: 'ballgown', fill: 'fm-3d-emerald', pattern: 'fm-pat-sequin', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_xp_ruby_trench', slot: 'outerwear', rarity: 'royal', name: 'Ruby Couture Trench', note: 'Belted crimson runway coat',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 14, set: 'royal_xp', tags: ['royal', 'chic', 'rainy'],
    vis: { sil: 'trench', fill: 'fm-3d-crimson', trim: 'fm-3d-gold', hardware: 'gold' },
  },
  {
    id: 'lily_xp_stiletto_boots', slot: 'shoes', rarity: 'royal', name: 'Jeweled Over-Knee Boots', note: 'Sculpted plum velvet boots',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 16, set: 'royal_xp', tags: ['royal', 'glam'],
    vis: { sil: 'overknee_boots', fill: 'fm-3d-plum', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_xp_butterfly_shades', slot: 'eyewear', rarity: 'royal', name: 'Rose-Gold Butterflies', note: 'Winged couture sunglasses',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 18, set: 'royal_xp', tags: ['glam', 'garden', 'royal'],
    vis: { sil: 'butterfly_shades', fill: 'rgba(201,123,114,0.72)', trim: 'fm-3d-gold', hardware: 'crystal' },
  },
  {
    id: 'lily_xp_lace_pants', slot: 'bottoms', rarity: 'royal', name: 'Sequin Couture Flares', note: 'Shimmering champagne flares',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 20, set: 'royal_xp', tags: ['royal', 'glam'],
    vis: { sil: 'flare_pants', fill: 'fm-3d-champagne', pattern: 'fm-pat-sequin', trim: 'fm-3d-gold' },
  },
  {
    id: 'lily_xp_opera_coat', slot: 'outerwear', rarity: 'royal', name: 'Haute Opera Mantle', note: 'Midnight velvet & fur trim',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 22, set: 'royal_xp', tags: ['royal', 'glam'],
    vis: { sil: 'shearling_jacket', fill: 'fm-3d-midnight', trim: 'fm-3d-shearling', hardware: 'crystal' },
  },
  {
    id: 'lily_xp_celestial_tiara', slot: 'headwear', rarity: 'royal', name: 'Celestial Diamond Crown', note: 'Twin-arch imperial diadem',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 24, set: 'royal_xp', tags: ['royal', 'glam'],
    vis: { sil: 'halo_crown', fill: 'fm-3d-silver', trim: 'fm-3d-rosegold', hardware: 'crystal' },
  },
  {
    id: 'lily_xp_diamond_gown', slot: 'tops', isFullDress: true, rarity: 'royal', name: 'Diamond Butterfly Gown', note: 'Ultimate Lv. 25 masterwork',
    cost: 0, currency: 'treats', source: 'xp', unlockLevel: 25, set: 'royal_xp', tags: ['royal', 'glam', 'coastal'],
    vis: { sil: 'ballgown', fill: 'fm-3d-sky', pattern: 'fm-pat-sequin', trim: 'fm-3d-silver', hardware: 'crystal' },
  },
];

/**
 * 27 Brand-New High-Fashion Farrah Wearables (21 Story Drops + 6 Lv. 13–23 True XP Exclusives!)
 */
export const COUTURE_FARRAH_ITEMS = [
  // CH. 1 — CAFÉ COUTURE
  { id: 'hat_croissant', slot: 'hat', rarity: 'chic', name: 'Croissant Plush Beret', note: 'Flaky golden pastry beret', cost: 70, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'] },
  { id: 'neck_espresso_scarf', slot: 'neck', rarity: 'chic', name: 'Espresso Silk Ascot', note: 'Parisian café silk knot', cost: 65, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'] },
  { id: 'outfit_tweed_vest', slot: 'outfit', rarity: 'rare', name: 'Tweed Café Vest', note: 'Gold-button Parisian bouclé', cost: 115, currency: 'treats', storyChapter: 'ch1_cafe', set: 'cafe_couture', tags: ['cafe', 'chic'] },

  // CH. 2 — PUDDLE GLAM
  { id: 'outfit_duck_poncho', slot: 'outfit', rarity: 'rare', name: 'Duckling Rain Poncho', note: 'Glossy turquoise & duck crest', cost: 135, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal'] },
  { id: 'eye_splash_goggles', slot: 'eyewear', rarity: 'chic', name: 'Splash Swim Goggles', note: 'Aqua puddle-proof goggles', cost: 95, currency: 'treats', storyChapter: 'ch2_mud', set: 'park_glam', tags: ['rainy', 'coastal'] },

  // CH. 3 — PICNIC SOIRÉE
  { id: 'outfit_picnic_dress', slot: 'outfit', rarity: 'rare', name: 'Strawberry Picnic Dress', note: 'Gingham ruffle & lace hem', cost: 150, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'] },
  { id: 'neck_gingham_bow', slot: 'neck', rarity: 'chic', name: 'Gingham Ribbon Bow', note: 'Coral check satin bow', cost: 90, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral'] },
  { id: 'hat_daisy_visor', slot: 'hat', rarity: 'chic', name: 'Daisy Sun Visor', note: 'Woven straw & daisy trim', cost: 110, currency: 'treats', storyChapter: 'ch3_squirrel', set: 'picnic_soiree', tags: ['garden', 'floral', 'coastal'] },

  // CH. 4 — LODGE LUXURY
  { id: 'outfit_shearling_parka', slot: 'outfit', rarity: 'rare', name: 'Shearling Lodge Parka', note: 'Suede coat & plush fleece', cost: 185, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'] },
  { id: 'hat_trapper', slot: 'hat', rarity: 'rare', name: 'Faux-Fur Trapper Hat', note: 'Plaid earflaps & cozy fur', cost: 145, currency: 'treats', storyChapter: 'ch4_camping', set: 'lodge_luxury', tags: ['trail', 'cozy'] },

  // CH. 5 — SALON ATELIER
  { id: 'outfit_silk_kimono', slot: 'outfit', rarity: 'royal', name: 'Lavender Silk Kimono', note: 'Embroidered salon resort wrap', cost: 240, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic'] },
  { id: 'neck_diamond_choker', slot: 'neck', rarity: 'royal', name: 'Diamond Collar Choker', note: 'Sparkling baguette crystal', cost: 225, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'royal', 'chic'] },
  { id: 'hat_salon_turban', slot: 'hat', rarity: 'rare', name: 'Salon Satin Turban', note: 'Rose-gold jeweled spa wrap', cost: 175, currency: 'treats', storyChapter: 'ch5_salon', set: 'salon_atelier', tags: ['glam', 'chic'] },

  // CH. 6 — RUNWAY REBEL
  { id: 'outfit_varsity', slot: 'outfit', rarity: 'royal', name: 'Varsity Corgi Jacket', note: 'Teal bomber with gold F-patch', cost: 255, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'rainy'] },
  { id: 'neck_gold_chain', slot: 'neck', rarity: 'rare', name: 'Gold Chain Collar', note: 'Chunky Cuban-link paw charm', cost: 190, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'glam'] },
  { id: 'eye_mirror_visor', slot: 'eyewear', rarity: 'rare', name: 'Mirrored Runway Visor', note: 'Iridescent futuristic shield', cost: 185, currency: 'treats', storyChapter: 'ch6_raincoat', set: 'runway_rebel', tags: ['coastal', 'glam'] },

  // CH. 7 — BAKE-OFF COUTURE
  { id: 'hat_chef_toque', slot: 'hat', rarity: 'rare', name: 'Patisserie Chef Toque', note: 'Puffy baker hat & gold band', cost: 195, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam'] },
  { id: 'outfit_cupcake_cape', slot: 'outfit', rarity: 'royal', name: 'Velvet Cupcake Cape', note: 'Berry velvet & frosting trim', cost: 265, currency: 'treats', storyChapter: 'ch7_bakeoff', set: 'bakeoff_couture', tags: ['cafe', 'glam'] },

  // CH. 8 — MOONLIGHT GALA
  { id: 'outfit_coronation', slot: 'outfit', rarity: 'royal', name: 'Royal Coronation Robe', note: 'Crimson velvet & ermine trim', cost: 350, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'] },
  { id: 'hat_diamond_tiara', slot: 'hat', rarity: 'royal', name: 'Diamond Star Tiara', note: 'Crystalline corgi diadem', cost: 310, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'] },
  { id: 'neck_crystal_bow', slot: 'neck', rarity: 'royal', name: 'Crystal Tuxedo Bow', note: 'Midnight satin & diamond gem', cost: 270, currency: 'treats', storyChapter: 'ch8_party', set: 'moonlight_gala', tags: ['royal', 'glam'] },

  // TRUE-EXCLUSIVE XP LEVEL-UP PRIZES FOR FARRAH (Lv. 13, 15, 17, 19, 21, 23)
  { id: 'hat_emerald_crown', slot: 'hat', rarity: 'royal', name: 'Emerald Imperial Crown', note: 'Velvet-lined emerald majesty', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 13, set: 'royal_xp', tags: ['royal', 'glam'] },
  { id: 'neck_ruby_locket', slot: 'neck', rarity: 'royal', name: 'Ruby Heart Pendant', note: 'Gold velvet collar & ruby gem', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 15, set: 'royal_xp', tags: ['royal', 'glam'] },
  { id: 'outfit_gold_varsity', slot: 'outfit', rarity: 'royal', name: 'Golden Champion Bomber', note: 'Black & metallic gold satin', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 17, set: 'royal_xp', tags: ['royal', 'coastal', 'glam'] },
  { id: 'eye_diamond_shades', slot: 'eyewear', rarity: 'royal', name: 'Diamond Butterfly Shades', note: 'Rose-gold crystal lenses', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 19, set: 'royal_xp', tags: ['royal', 'glam'] },
  { id: 'outfit_fur_mantle', slot: 'outfit', rarity: 'royal', name: 'Imperial Fur Mantle', note: 'Midnight velvet & snow fur', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 21, set: 'royal_xp', tags: ['royal', 'glam'] },
  { id: 'hat_celestial_halo', slot: 'hat', rarity: 'royal', name: 'Celestial Star Halo', note: 'Radiant diamond crown halo', cost: 0, currency: 'treats', source: 'xp', unlockLevel: 23, set: 'royal_xp', tags: ['royal', 'glam'] },
];
