/**
 * FarrahMerge — High-Resolution 96×96 Extra-Rich Painterly Vector Art
 * - Full ground-up 3/4 perspective redesigns for all 6 Gear items & all 6 Care items
 * - Painterly 96×96 micro-detail upgrades for all 4 VIP Producers, 6 Toy items & 6 Snack items
 * - Zero internal SVG id= attributes (uses shared global #fm-pal-* defs)
 */

import { cachedSvg, wrapSvg, wrapSvg96, itemShadow, glossDot, sparkle, INK } from './svgPrimitives.js';

const S = `stroke="${INK}" stroke-width="2.8"`;
const S_MED = `stroke="${INK}" stroke-width="2.2"`;
const S_FINE = `stroke="${INK}" stroke-width="1.5"`;

/** Dog Treat soft-currency icon */
export function getTreatIconSvg() {
  return cachedSvg('currency:treat:v3', () =>
    wrapSvg(`
      <g transform="rotate(-18 32 32)">
        <path d="M18 25 C11 21 9 29 14.5 32.5 C9 36 11 44 18 40 L46 40 C53 44 55 36 49.5 32.5 C55 29 53 21 46 25 Z" fill="#A93C1C" transform="translate(0,2)"/>
        <path d="M18 24 C11 20 9 28 14.5 31.5 C9 35 11 43 18 39 L46 39 C53 43 55 35 49.5 31.5 C55 28 53 20 46 24 Z" fill="url(#fm-pal-terracotta)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M21 28 L43 28" stroke="rgba(255,255,255,0.65)" stroke-width="3"/>
        <circle cx="25" cy="34" r="1.7" fill="#9E3A1C"/>
        <circle cx="32" cy="33" r="1.7" fill="#9E3A1C"/>
        <circle cx="39" cy="34" r="1.7" fill="#9E3A1C"/>
      </g>
    `)
  );
}

/** Golden Bone hard-currency icon */
export function getBoneIconSvg() {
  return cachedSvg('currency:bone:v3', () =>
    wrapSvg(`
      <g transform="rotate(-20 32 32)">
        <path d="M18 25 C10 20 7 29 13.5 33 C7 37 10 46 18 41 L46 41 C54 46 57 37 50.5 33 C57 29 54 20 46 25 Z" fill="#9E5B08" transform="translate(0,2.2)"/>
        <path d="M18 23.5 C10 19 7 27.5 13.5 31.5 C7 35.5 10 44 18 39.5 L46 39.5 C54 44 57 35.5 50.5 31.5 C57 27.5 54 19 46 23.5 Z" fill="url(#fm-pal-gold)" stroke="${INK}" stroke-width="2.2"/>
        <path d="M20 27.5 L43 27.5" stroke="#FFFCE3" stroke-width="3.2"/>
      </g>
      ${sparkle(51, 13, 5.5, '#FFFAD4')}
    `)
  );
}

/** Mystery Chest (96×96 painterly treasure chest) */
export function getChestSvg(deluxe = false) {
  return cachedSvg(`chest:v3:${deluxe ? 'deluxe' : 'cozy'}`, () =>
    wrapSvg96(`
      ${itemShadow(48, 84, 34, 7)}
      <rect x="14" y="40" width="68" height="41" rx="10" fill="${deluxe ? 'url(#fm-pal-gold)' : 'url(#fm-pal-wood)'}" ${S}/>
      <rect x="17" y="67" width="62" height="11" rx="4" fill="rgba(56,28,12,0.18)"/>
      <path d="M12 43 C12 21 28 16 48 16 C68 16 84 21 84 43 Z" fill="${deluxe ? 'url(#fm-pal-berry)' : 'url(#fm-pal-turquoise)'}" ${S}/>
      <path d="M22 28 Q48 20 74 28" stroke="rgba(255,255,255,0.6)" stroke-width="4.5"/>
      <rect x="14" y="38" width="68" height="10" rx="3.5" fill="url(#fm-pal-gold)" ${S}/>
      <rect x="27" y="19" width="8" height="62" fill="url(#fm-pal-gold)" ${S_MED}/>
      <rect x="61" y="19" width="8" height="62" fill="url(#fm-pal-gold)" ${S_MED}/>
      <rect x="39" y="34" width="18" height="21" rx="6" fill="url(#fm-pal-gold-rad)" ${S}/>
      <circle cx="48" cy="43.5" r="3.6" fill="${INK}"/>
      <path d="M48 46.5 L48 51" stroke="${INK}" stroke-width="3"/>
      ${deluxe ? sparkle(16, 17, 8) + sparkle(80, 18, 8.5) : sparkle(78, 20, 7.5)}
    `)
  );
}

/** Physical Lucky Dog Bowl Prize Tile (spawns on first-time item discoveries!) */
export function getLuckyBowlSvg(tier = 2) {
  const isRoyal = tier >= 4;
  return cachedSvg(`lucky_bowl:v1:${isRoyal ? 'royal' : 'gold'}`, () =>
    wrapSvg96(`
      ${itemShadow(48, 84, 34, 7)}
      <!-- Radiant Mystery Aura Behind Bowl -->
      <ellipse cx="48" cy="40" rx="30" ry="18" fill="${isRoyal ? '#FFE27A' : '#A6F4F6'}" opacity="0.52"/>
      <!-- Peeking Foil Mystery Cards & Golden Sparkle Loot -->
      <rect x="24" y="18" width="22" height="30" rx="5" transform="rotate(-16 35 33)" fill="url(#fm-pal-berry)" ${S_MED}/>
      <rect x="50" y="17" width="22" height="30" rx="5" transform="rotate(15 61 32)" fill="url(#fm-pal-turquoise)" ${S_MED}/>
      <rect x="37" y="12" width="22" height="32" rx="5" fill="url(#fm-pal-gold)" ${S}/>
      <circle cx="48" cy="25" r="5" fill="#FFFDF5" ${S_FINE}/>
      <!-- Sculpted Gleaming Dog Bowl Rim -->
      <ellipse cx="48" cy="47" rx="35" ry="11.5" fill="url(#fm-pal-gold)" ${S}/>
      <ellipse cx="48" cy="47" rx="28" ry="7.5" fill="#7D4316"/>
      <!-- Tapered Glossy Enamel Dog Bowl Body -->
      <path d="M13 48 C13 48 18 79 25 82 C34 86 62 86 71 82 C78 79 83 48 83 48 Q48 59 13 48 Z" fill="${isRoyal ? 'url(#fm-pal-berry)' : 'url(#fm-pal-turquoise)'}" ${S}/>
      <!-- Metallic Gold Base Band -->
      <path d="M21 76 Q48 84 75 76 L72 82 Q48 87 24 82 Z" fill="url(#fm-pal-gold)" ${S_FINE}/>
      <!-- Glossy Curved Enamel Specular Highlight -->
      <path d="M20 57 Q25 69 30 74" stroke="rgba(255,255,255,0.55)" stroke-width="3.6"/>
      <!-- Front Golden Paw Medallion -->
      <circle cx="48" cy="67" r="10.5" fill="url(#fm-pal-gold-rad)" ${S_MED}/>
      <circle cx="48" cy="70" r="3.5" fill="${INK}"/>
      <circle cx="43.5" cy="65.2" r="1.8" fill="${INK}"/><circle cx="48" cy="63.8" r="1.8" fill="${INK}"/><circle cx="52.5" cy="65.2" r="1.8" fill="${INK}"/>
      ${sparkle(15, 22, 7.5, '#FFF5B0')}${sparkle(81, 20, 8, '#FFF5B0')}
    `)
  );
}

/** Locked Gift Box / Fluffy Coastal Cloud tile overlay (96×96) */
export function getLockedTileSvg(lockType = 'box', hasProducerInside = false) {
  return cachedSvg(`locked:v3:${lockType}:${hasProducerInside}`, () => {
    if (lockType === 'fog') {
      return wrapSvg96(`
        <ellipse cx="48" cy="72" rx="30" ry="8" fill="rgba(18,92,110,0.16)"/>
        <circle cx="33" cy="54" r="21" fill="#E3F8FB" stroke="#74B5C2" stroke-width="2.6"/>
        <circle cx="63" cy="54" r="20" fill="#DAF4F9" stroke="#74B5C2" stroke-width="2.6"/>
        <circle cx="48" cy="39" r="23" fill="#FFFFFF" stroke="#74B5C2" stroke-width="2.6"/>
        <ellipse cx="40" cy="29" rx="9" ry="4.5" transform="rotate(-18 40 29)" fill="rgba(255,255,255,0.95)"/>
        <path d="M30 68 Q48 74 66 68" stroke="#98D0DA" stroke-width="3"/>
        ${hasProducerInside ? sparkle(48, 48, 11, '#FFD44D') : sparkle(70, 26, 5.5, '#FFF8C4')}
      `);
    }
    return wrapSvg96(`
      ${itemShadow(48, 84, 32, 6.5)}
      <rect x="16" y="28" width="64" height="53" rx="11" fill="url(#fm-pal-box)" ${S}/>
      <rect x="19" y="68" width="58" height="10" rx="4" fill="rgba(92,48,18,0.18)"/>
      <path d="M22 44 L36 44 M60 44 L74 44" stroke="rgba(116,66,24,0.22)" stroke-width="2"/>
      <rect x="13" y="24" width="70" height="16" rx="6" fill="#FADDB5" ${S}/>
      <rect x="40" y="24" width="16" height="57" fill="${hasProducerInside ? 'url(#fm-pal-gold)' : 'url(#fm-pal-coral)'}" ${S_MED}/>
      <path d="M31 24 C28 11 45 12 48 24 C51 12 68 11 65 24 Z" fill="${hasProducerInside ? 'url(#fm-pal-gold)' : 'url(#fm-pal-coral)'}" ${S}/>
      ${glossDot(26, 30, 7, 2.5, 0)}
      ${hasProducerInside ? sparkle(78, 18, 8.5, '#FFF3A8') + sparkle(18, 19, 6.5, '#FFF3A8') : ''}
    `);
  });
}

/** 4 VIP Anchored Producers — Extra-Rich Painterly 96×96 Detail */
export function getProducerSvg(chain) {
  return cachedSvg(`producer:v3:${chain}`, () => {
    switch (chain) {
      case 'toy': // Toy Basket — detailed woven wicker basket + scalloped coral liner + overflowing toys
        return wrapSvg96(`
          ${itemShadow(48, 86, 34, 7)}
          <!-- Peeking Fuzzy Tennis Ball -->
          <circle cx="30" cy="31" r="14" fill="url(#fm-pal-lime)" ${S}/>
          <path d="M22 22 Q30 31 22 40" stroke="#FFFFFF" stroke-width="2.8"/>
          ${glossDot(26, 23, 4, 2)}
          <!-- Peeking Glossy Squeaky Duck -->
          <circle cx="65" cy="28" r="13.5" fill="url(#fm-pal-gold-rad)" ${S}/>
          <path d="M75 28 C84 28 84 35 74 36 Z" fill="url(#fm-pal-coral)" ${S_MED}/>
          <circle cx="68" cy="25" r="2.6" fill="${INK}"/><circle cx="67.2" cy="24" r="0.9" fill="#FFF"/>
          ${glossDot(62, 20, 4, 1.8)}
          <!-- Peeking Plush Hedgehog Ears & Rope Knot -->
          <circle cx="48" cy="27" r="10.5" fill="url(#fm-pal-berry)" ${S_MED}/>
          <circle cx="48" cy="27" r="5" fill="#FFD6E2"/>
          <!-- Deep Woven Wicker Basket -->
          <path d="M13 42 L83 42 L75 80 C73.5 83.5 67 85.5 48 85.5 C29 85.5 22.5 83.5 21 80 Z" fill="url(#fm-pal-wood)" ${S}/>
          <path d="M18 52 L78 52 M19 61 L77 61 M21 70 L75 70 M23 78 L73 78" stroke="#7A4418" stroke-width="2.2"/>
          <path d="M30 45 L32 82 M42 45 L43 83 M54 45 L53 83 M66 45 L64 82" stroke="#7A4418" stroke-width="2.2"/>
          <!-- Scalloped Coral Fabric Liner Over Rim -->
          <path d="M11 39 L85 39 L83 49 Q74 55 66 49 Q57 55 48 49 Q39 55 30 49 Q21 55 13 49 Z" fill="url(#fm-pal-coral)" ${S}/>
          <rect x="10" y="34" width="76" height="10" rx="5" fill="#FCE0B4" ${S}/>
          <path d="M18 38 L78 38" stroke="rgba(255,255,255,0.72)" stroke-width="2.4"/>
          <!-- Center Golden Paw Crest -->
          <circle cx="48" cy="64" r="11" fill="url(#fm-pal-gold-rad)" ${S_MED}/>
          <circle cx="48" cy="67" r="3.6" fill="${INK}"/>
          <circle cx="43.5" cy="62" r="1.8" fill="${INK}"/><circle cx="48" cy="60.5" r="1.8" fill="${INK}"/><circle cx="52.5" cy="62" r="1.8" fill="${INK}"/>
          ${sparkle(15, 16, 6.5)}
        `);

      case 'snack': // Snack Bag — standing artisan bakery treat pouch with ribbon & window
        return wrapSvg96(`
          ${itemShadow(48, 86, 31, 7)}
          <!-- Scalloped Kraft Top -->
          <path d="M24 14 L33 23 L41 12 L48 23 L55 12 L63 23 L72 14 L76 32 L20 32 Z" fill="url(#fm-pal-biscuit)" ${S}/>
          <path d="M22 30 L74 30 L79 76 C79 81 74 85 68 85 L28 85 C22 85 17 81 17 76 Z" fill="url(#fm-pal-coral)" ${S}/>
          <!-- Soft Side Gusset Shading -->
          <path d="M20 73 L76 73 L74 83 L22 83 Z" fill="rgba(115,20,10,0.2)"/>
          <!-- Golden Ribbon Tie across Collar -->
          <rect x="20" y="28" width="56" height="8" rx="4" fill="url(#fm-pal-gold)" ${S_MED}/>
          <!-- Cream Bakery Window Label -->
          <rect x="24" y="40" width="48" height="35" rx="10" fill="url(#fm-pal-cream)" ${S}/>
          <rect x="28" y="44" width="40" height="27" rx="7" stroke="#E5B976" stroke-width="1.8" stroke-dasharray="4 3"/>
          <!-- Embossed Golden Bone -->
          <path d="M36 53 C30.5 50 29 56.5 34.5 58 C29 59.5 30.5 66 36 63 L60 63 C65.5 66 67 59.5 61.5 58 C67 56.5 65.5 50 60 53 Z" fill="url(#fm-pal-gold)" ${S_MED}/>
          <path d="M38 56 L58 56" stroke="#FFFCE3" stroke-width="2.4"/>
          ${glossDot(26, 39, 4.5, 2, -20)}
          ${sparkle(79, 20, 7)}
        `);

      case 'gear': // Adventure Backpack — detailed coastal expedition pack with rolled mat & leather buckles
        return wrapSvg96(`
          ${itemShadow(48, 86, 33, 7)}
          <!-- Top Rolled Striped Sleeping Mat -->
          <rect x="22" y="12" width="52" height="16" rx="8" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M32 13 L32 27 M48 13 L48 27 M64 13 L64 27" stroke="#FFF2D6" stroke-width="3.5"/>
          <!-- Side Water Bottle -->
          <rect x="70" y="45" width="13" height="28" rx="6" fill="url(#fm-pal-blue)" ${S_MED}/>
          <rect x="73" y="40" width="7" height="6" rx="2" fill="url(#fm-pal-cream)" ${S_FINE}/>
          <!-- Main Turquoise Quilted Pack -->
          <rect x="18" y="24" width="58" height="60" rx="18" fill="url(#fm-pal-turquoise)" ${S}/>
          <!-- Top Hood Flap -->
          <path d="M18 44 C18 29 29 24 47 24 C65 24 76 29 76 44 L76 50 L18 50 Z" fill="#5CE7EA" ${S}/>
          <path d="M27 31 Q47 25 67 31" stroke="rgba(255,255,255,0.68)" stroke-width="3.5"/>
          <!-- Front Cream Pocket -->
          <rect x="26" y="55" width="42" height="23" rx="8" fill="url(#fm-pal-cream)" ${S}/>
          <!-- Stitched Leather Straps & Brass Buckles -->
          <rect x="29" y="36" width="9" height="21" rx="3.5" fill="url(#fm-pal-leather)" ${S_MED}/>
          <rect x="56" y="36" width="9" height="21" rx="3.5" fill="url(#fm-pal-leather)" ${S_MED}/>
          <rect x="30" y="46" width="7" height="6" rx="1.5" fill="url(#fm-pal-gold)" ${S_FINE}/>
          <rect x="57" y="46" width="7" height="6" rx="1.5" fill="url(#fm-pal-gold)" ${S_FINE}/>
          <!-- Coral Embroidered Paw Patch -->
          <circle cx="47" cy="69" r="4.5" fill="url(#fm-pal-coral)"/>
          <circle cx="41" cy="63.5" r="2.2" fill="url(#fm-pal-coral)"/>
          <circle cx="47" cy="61.8" r="2.2" fill="url(#fm-pal-coral)"/>
          <circle cx="53" cy="63.5" r="2.2" fill="url(#fm-pal-coral)"/>
          ${sparkle(16, 17, 6.5)}
        `);

      case 'care': // Grooming Kit — deluxe lavender spa caddy brimming with pump bottle, brush, towel & bubbles
        return wrapSvg96(`
          ${itemShadow(48, 86, 34, 7)}
          <!-- Floating Iridescent Bubbles -->
          <circle cx="22" cy="18" r="6.5" fill="#E6FBFF" stroke="#22A8C9" stroke-width="2"/>
          <circle cx="20" cy="16" r="1.8" fill="#FFF"/>
          <circle cx="76" cy="20" r="5" fill="#E6FBFF" stroke="#22A8C9" stroke-width="2"/>
          <!-- Peeking Shampoo Bottle, Brush & Rolled Pink Towel -->
          <rect x="22" y="22" width="17" height="29" rx="6" fill="url(#fm-pal-blue)" ${S}/>
          <path d="M27 22 L27 16 L35 16" stroke="${INK}" stroke-width="2.6"/>
          <ellipse cx="48" cy="25" rx="11" ry="15" fill="url(#fm-pal-wood)" ${S}/>
          <ellipse cx="48" cy="25" rx="7" ry="10" fill="url(#fm-pal-berry)"/>
          <rect x="59" y="24" width="16" height="26" rx="7" fill="url(#fm-pal-rose-soft)" ${S}/>
          <!-- Scalloped Lavender Caddy Body -->
          <path d="M13 45 L83 45 L77 81 C76 84 73 85.5 69 85.5 L27 85.5 C23 85.5 20 84 19 81 Z" fill="url(#fm-pal-lavender)" ${S}/>
          <path d="M17 51 L79 51" stroke="rgba(255,255,255,0.55)" stroke-width="3.2"/>
          <!-- Golden Arched Tote Handle -->
          <path d="M30 45 C30 30 66 30 66 45" stroke="url(#fm-pal-gold)" stroke-width="5"/>
          <path d="M30 45 C30 30 66 30 66 45" stroke="${INK}" stroke-width="1.4"/>
          <!-- Heart Emblem -->
          <path d="M41 64 C41 58.5 48 57 48 62.5 C48 57 55 58.5 55 64 C55 70 48 74 48 74 C48 74 41 70 41 64 Z" fill="#FFF2F6" ${S_MED}/>
          ${sparkle(79, 34, 5.5)}
        `);

      default:
        return wrapSvg96(`<circle cx="48" cy="48" r="30" fill="url(#fm-pal-gold)" ${S}/>`);
    }
  });
}

/** 24 Extra-Rich Painterly 96×96 Merge Items */
export function getItemSvg(chain, tier) {
  return cachedSvg(`item:v3:${chain}:${tier}`, () => {
    const key = `${chain}_${tier}`;
    switch (key) {
      // ================================================================
      // TOY CHAIN (Painterly 96×96 Detail Pass)
      // ================================================================
      case 'toy_1': // Tennis Ball — fuzzy glowing lime sphere with recessed curved white seams
        return wrapSvg96(`
          ${itemShadow(48, 83, 25, 6)}
          <circle cx="48" cy="49" r="30" fill="url(#fm-pal-lime)" ${S}/>
          <path d="M27 29 C38 39 38 59 27 69" stroke="#75A814" stroke-width="7.5"/>
          <path d="M69 29 C58 39 58 59 69 69" stroke="#75A814" stroke-width="7.5"/>
          <path d="M27 29 C38 39 38 59 27 69" stroke="#FFFFFF" stroke-width="5"/>
          <path d="M69 29 C58 39 58 59 69 69" stroke="#FFFFFF" stroke-width="5"/>
          <circle cx="48" cy="49" r="26" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-dasharray="3 5"/>
          ${glossDot(38, 32, 9, 4.5, -32)}
        `);

      case 'toy_2': // Squeaky Duck — plump glossy 3/4 golden ducky with layered wing & bubbly shine
        return wrapSvg96(`
          ${itemShadow(48, 84, 30, 6.5)}
          <path d="M21 59 C21 41 35 40 50 42 C66 43 79 44 79 59 C79 74 66 82 47 82 C28 82 21 73 21 59 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M69 47 C77 41 82 44 77 54" fill="url(#fm-pal-gold)" ${S_MED}/>
          <circle cx="40" cy="34" r="17.5" fill="url(#fm-pal-gold-rad)" ${S}/>
          <!-- Top Head Tuft -->
          <path d="M38 17 C41 11 47 13 44 18" fill="url(#fm-pal-gold)" ${S_MED}/>
          <!-- Plump Coral Beak -->
          <path d="M23 34 C13 34 11 42 24 44 C26 40 26 37 23 34 Z" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M16 39 Q20 41 24 40" stroke="#9E2414" stroke-width="1.6"/>
          <!-- Sparkling Eye & Rosy Cheek -->
          <circle cx="34.5" cy="31" r="3.8" fill="${INK}"/><circle cx="33.2" cy="29.6" r="1.4" fill="#FFF"/>
          <ellipse cx="42" cy="38" rx="4.2" ry="2.8" fill="#FF8E9E" opacity="0.65"/>
          <!-- Sculpted Layered Wing -->
          <path d="M46 56 C57 51 67 57 62 69 C54 72 46 69 46 56 Z" fill="#F29E18" ${S_MED}/>
          <path d="M50 60 Q57 58 60 63" stroke="#FFF2B8" stroke-width="2.2"/>
          ${glossDot(42, 23, 6.5, 2.8, -16)}
          ${glossDot(56, 48, 6, 2.4, 14)}
        `);

      case 'toy_3': // Rope Tug — rich 3-strand braided tug rope with double knots & colorful frayed tassels
        return wrapSvg96(`
          ${itemShadow(48, 83, 31, 6.5)}
          <g transform="rotate(-24 48 48)">
            <!-- Frayed Tassels -->
            <path d="M8 38 L22 48 L8 58 M12 33 L23 48 L12 63 M16 40 L24 48 L16 56" stroke="#FF6752" stroke-width="4.2"/>
            <path d="M88 38 L74 48 L88 58 M84 33 L73 48 L84 63 M80 40 L72 48 L80 56" stroke="#1BBCC2" stroke-width="4.2"/>
            <!-- Braided Center Body -->
            <rect x="23" y="37" width="50" height="22" rx="11" fill="url(#fm-pal-cream)" ${S}/>
            <path d="M31 37 L40 59 M42 37 L51 59 M53 37 L62 59" stroke="url(#fm-pal-coral)" stroke-width="5.5"/>
            <path d="M37 37 L46 59 M48 37 L57 59" stroke="url(#fm-pal-turquoise)" stroke-width="3.5"/>
            <path d="M27 42 L69 42" stroke="rgba(255,255,255,0.55)" stroke-width="2.6"/>
            <!-- Chunky End Knots -->
            <ellipse cx="25" cy="48" rx="9" ry="12" fill="url(#fm-pal-sage)" ${S}/>
            <path d="M21 43 Q25 48 29 53" stroke="#156E34" stroke-width="2.2"/>
            <ellipse cx="71" cy="48" rx="9" ry="12" fill="url(#fm-pal-gold)" ${S}/>
            <path d="M67 43 Q71 48 75 53" stroke="#A65E08" stroke-width="2.2"/>
            ${glossDot(23, 41, 3.2, 1.6)}
            ${glossDot(69, 41, 3.2, 1.6)}
          </g>
        `);

      case 'toy_4': // Plush Hedgehog — super huggable embroidered hedgehog plushie with tufted quills & stitched seam
        return wrapSvg96(`
          ${itemShadow(48, 84, 32, 6.5)}
          <!-- Soft Fluffy Quill Coat -->
          <path d="M14 58 C12 36 26 20 48 20 C70 20 84 36 82 58 C80 74 66 80 48 80 C29 80 16 73 14 58 Z" fill="url(#fm-pal-choco)" ${S}/>
          <!-- Soft Quilted Tuft Lines -->
          <path d="M24 34 Q28 28 33 33 M38 25 Q43 20 48 25 M55 25 Q60 20 65 25 M68 35 Q73 31 75 37" stroke="#E0A574" stroke-width="2.4"/>
          <!-- Cream Plush Belly & Face -->
          <path d="M28 59 C28 43 37 36 51 36 C67 36 77 45 76 61 C74 73 63 79 49 79 C36 79 28 71 28 59 Z" fill="url(#fm-pal-cream)" ${S}/>
          <!-- Cute Round Plush Ears -->
          <circle cx="35" cy="34" r="7" fill="url(#fm-pal-cream)" ${S}/>
          <circle cx="35" cy="34" r="3.6" fill="#FFA6B8"/>
          <circle cx="64" cy="34" r="7" fill="url(#fm-pal-cream)" ${S}/>
          <circle cx="64" cy="34" r="3.6" fill="#FFA6B8"/>
          <!-- Button Eyes, Stitched Smile & Shiny Nose -->
          <circle cx="44" cy="54" r="4" fill="${INK}"/><circle cx="42.8" cy="52.6" r="1.4" fill="#FFF"/>
          <circle cx="63" cy="54" r="4" fill="${INK}"/><circle cx="61.8" cy="52.6" r="1.4" fill="#FFF"/>
          <ellipse cx="54" cy="61" rx="5.2" ry="3.8" fill="${INK}"/>
          <ellipse cx="52.5" cy="59.8" rx="1.8" ry="0.9" fill="rgba(255,255,255,0.55)"/>
          <path d="M49 67 Q54 71 59 67" ${S_MED}/>
          <ellipse cx="38" cy="62" rx="4.6" ry="3" fill="#FF8E9E" opacity="0.65"/>
          <ellipse cx="68" cy="62" rx="4.6" ry="3" fill="#FF8E9E" opacity="0.65"/>
          <!-- Little Plush Paws -->
          <ellipse cx="36" cy="77" rx="7" ry="4.5" fill="url(#fm-pal-wood)" ${S_MED}/>
          <ellipse cx="62" cy="77" rx="7" ry="4.5" fill="url(#fm-pal-wood)" ${S_MED}/>
        `);

      case 'toy_5': // Ultimate Agility Set — ribbed turquoise tunnel, striped jump hoop & red/white weave poles
        return wrapSvg96(`
          ${itemShadow(48, 86, 36, 7)}
          <!-- Lush Turf Base -->
          <ellipse cx="48" cy="79" rx="38" ry="9" fill="url(#fm-pal-sage)" ${S}/>
          <!-- Striped Ribbed Agility Tunnel -->
          <ellipse cx="32" cy="62" rx="19" ry="20" fill="url(#fm-pal-turquoise)" ${S}/>
          <ellipse cx="32" cy="62" rx="12" ry="13" fill="#0B535D" ${S}/>
          <path d="M18 48 Q32 39 46 48" stroke="rgba(255,255,255,0.65)" stroke-width="3.2"/>
          <!-- Jump Hoop Stand -->
          <path d="M54 78 L54 32 M78 78 L78 32" stroke="url(#fm-pal-cream)" stroke-width="4.5"/>
          <path d="M54 78 L54 32 M78 78 L78 32" stroke="${INK}" stroke-width="1.4"/>
          <circle cx="66" cy="34" r="15" stroke="url(#fm-pal-coral)" stroke-width="6.5"/>
          <circle cx="66" cy="34" r="15" stroke="#FFF4C4" stroke-width="2" stroke-dasharray="6 6"/>
          <!-- Mini Weave Poles -->
          <path d="M62 79 L62 56 M70 79 L70 53" stroke="url(#fm-pal-gold)" stroke-width="4"/>
          ${sparkle(17, 22, 7)}
          ${sparkle(82, 16, 5.5)}
        `);

      case 'toy_6': // Championship Puppy Arena — radiant royal turf stadium arch + giant golden trophy cup
        return wrapSvg96(`
          ${itemShadow(48, 87, 38, 7)}
          <path d="M12 69 L84 69 L89 85 L7 85 Z" fill="url(#fm-pal-sage)" ${S}/>
          <path d="M16 77 L80 77" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-dasharray="6 5"/>
          <!-- Stadium Banner Arch -->
          <path d="M20 69 L20 34 C20 17 76 17 76 34 L76 69" stroke="url(#fm-pal-turquoise)" stroke-width="7.5"/>
          <path d="M20 34 C20 17 76 17 76 34" stroke="#B6FCFD" stroke-width="2.5"/>
          <!-- Glowing Golden Championship Trophy -->
          <path d="M35 32 L61 32 L57 52 C56 58 40 58 39 52 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M35 36 C25 36 25 49 37 49 M61 36 C71 36 71 49 59 49" stroke="url(#fm-pal-gold)" stroke-width="4.2"/>
          <rect x="44" y="56" width="8" height="9" fill="url(#fm-pal-gold)" ${S_MED}/>
          <rect x="36" y="64" width="24" height="9" rx="3" fill="url(#fm-pal-coral)" ${S}/>
          <circle cx="48" cy="43" r="4.5" fill="#FFFAD4" ${S_FINE}/>
          ${sparkle(14, 19, 8) + sparkle(82, 19, 8)}
        `);

      // ================================================================
      // SNACK CHAIN (Painterly 96×96 Detail Pass)
      // ================================================================
      case 'snack_1': // Kibble — trio of textured crunchy golden-cocoa kibble bites
        return wrapSvg96(`
          ${itemShadow(48, 83, 28, 6)}
          <circle cx="33" cy="60" r="16" fill="url(#fm-pal-choco)" ${S}/>
          <circle cx="62" cy="62" r="15" fill="url(#fm-pal-choco)" ${S}/>
          <circle cx="48" cy="40" r="17" fill="url(#fm-pal-wood)" ${S}/>
          <circle cx="52" cy="44" r="2.2" fill="#7D431A"/><circle cx="44" cy="48" r="1.8" fill="#7D431A"/>
          <circle cx="36" cy="64" r="2" fill="#4B220B"/><circle cx="65" cy="65" r="2" fill="#4B220B"/>
          ${glossDot(42, 32, 6, 3, -25)}
          ${glossDot(28, 53, 5, 2.4, -25)}
          ${glossDot(57, 55, 4.8, 2.2, -25)}
        `);

      case 'snack_2': // Paw Biscuit — unmistakable ROUND scalloped oven-baked oat cookie stamped with a toasted paw!
        return wrapSvg96(`
          ${itemShadow(48, 84, 30, 6.5)}
          <!-- Warm Toasted Scalloped Round Cookie Silhouette -->
          <circle cx="48" cy="52" r="31" fill="#A65E1E"/>
          <circle cx="48" cy="49" r="30.5" fill="url(#fm-pal-biscuit)" ${S}/>
          <!-- Crisp Dotted Cookie Crust Edge -->
          <circle cx="48" cy="49" r="25" stroke="#D98E34" stroke-width="2.4" stroke-dasharray="5 4"/>
          <!-- Baked Golden-Cocoa Paw Stamp in Center -->
          <ellipse cx="48" cy="56" rx="10.5" ry="8.5" fill="#9E561C" ${S_FINE}/>
          <circle cx="35" cy="43" r="4.6" fill="#9E561C" ${S_FINE}/>
          <circle cx="44" cy="36" r="4.6" fill="#9E561C" ${S_FINE}/>
          <circle cx="55" cy="36" r="4.6" fill="#9E561C" ${S_FINE}/>
          <circle cx="62" cy="44" r="4.5" fill="#9E561C" ${S_FINE}/>
          <!-- Toasted Oat Crumbs & Bakery Sugar Glaze Highlight -->
          <circle cx="30" cy="58" r="2.1" fill="#C4782B"/>
          <circle cx="66" cy="58" r="2.1" fill="#C4782B"/>
          <circle cx="48" cy="70" r="1.9" fill="#C4782B"/>
          <path d="M27 33 Q37 22 52 22" stroke="rgba(255,252,232,0.82)" stroke-width="3.6"/>
          ${glossDot(32, 31, 4.5, 2.2, -30)}
        `);

      case 'snack_3': // Peanut Butter Bone — thick dripping glossy peanut-butter glazed chew bone
        return wrapSvg96(`
          ${itemShadow(48, 84, 32, 6.5)}
          <g transform="rotate(-12 48 50)">
            <path d="M24 35 C12 29 9 42 18 49 C9 56 12 69 24 63 L72 63 C84 69 87 56 78 49 C87 42 84 29 72 35 Z" fill="url(#fm-pal-wood)" ${S}/>
            <path d="M27 39 Q39 32 48 41 Q57 32 69 39 Q67 55 57 50 Q48 60 39 50 Q29 55 27 39 Z" fill="url(#fm-pal-honey)" ${S_MED}/>
            <path d="M33 41 Q41 37 46 42" stroke="#FFFCE0" stroke-width="3"/>
            <circle cx="56" cy="44" r="2.2" fill="#FFF9D4"/>
          </g>
          ${sparkle(76, 22, 7)}
        `);

      case 'snack_4': // Pup Cup — café cup with fluted whipped cream peak, caramel drizzle & bone topper
        return wrapSvg96(`
          ${itemShadow(48, 86, 26, 6)}
          <path d="M26 51 L70 51 L64 83 L32 83 Z" fill="url(#fm-pal-cream)" ${S}/>
          <path d="M28 61 L68 61 L66 73 L30 73 Z" fill="url(#fm-pal-turquoise)" ${S_MED}/>
          <circle cx="48" cy="67" r="4" fill="#FFFFFF" opacity="0.85"/>
          <!-- Tall Swirled Whipped Cream -->
          <path d="M23 51 C20 37 32 33 37 31 C35 20 47 13 54 19 C62 21 65 29 63 33 C72 35 76 45 71 51 Z" fill="url(#fm-pal-foam)" ${S}/>
          <path d="M33 40 Q48 45 63 40" stroke="#D1C1AE" stroke-width="2.6"/>
          <path d="M37 29 Q48 34 58 29" stroke="#F0A538" stroke-width="2.6"/>
          <!-- Caramel Biscuit Garnish -->
          <rect x="54" y="14" width="12" height="19" rx="5" transform="rotate(22 60 23)" fill="url(#fm-pal-biscuit)" ${S_MED}/>
          ${glossDot(43, 24, 6, 2.5, -18)}
          ${sparkle(20, 24, 6)}
        `);

      case 'snack_5': // Gourmet Bark Cake — 2-tier chocolate peanut cake with rosettes, berry drizzle & strawberry
        return wrapSvg96(`
          ${itemShadow(48, 87, 34, 6.8)}
          <ellipse cx="48" cy="80" rx="36" ry="8.5" fill="url(#fm-pal-turquoise)" ${S}/>
          <rect x="20" y="51" width="56" height="28" rx="7" fill="url(#fm-pal-choco)" ${S}/>
          <rect x="30" y="30" width="36" height="23" rx="7" fill="url(#fm-pal-wood)" ${S}/>
          <!-- Whipped Cream Drip Tier 1 -->
          <path d="M20 55 Q29 66 38 55 Q48 66 58 55 Q67 66 76 55 L76 51 L20 51 Z" fill="#FFFFFF" ${S_MED}/>
          <!-- Berry Frosting Drip Tier 2 -->
          <path d="M30 34 Q39 43 48 34 Q57 43 66 34 L66 30 L30 30 Z" fill="url(#fm-pal-berry)" ${S_MED}/>
          <!-- Frosting Rosettes -->
          <circle cx="28" cy="50" r="4.5" fill="#FFFDF8" ${S_FINE}/>
          <circle cx="68" cy="50" r="4.5" fill="#FFFDF8" ${S_FINE}/>
          <!-- Glossy Top Strawberry & Leaf -->
          <path d="M40 24 Q48 18 56 24" stroke="#2D9B52" stroke-width="4"/>
          <path d="M48 12 C56 14 58 24 48 29 C38 24 40 14 48 12 Z" fill="url(#fm-pal-berry)" ${S}/>
          ${glossDot(45, 18, 2.8, 1.5)}
          ${sparkle(18, 24, 6.5) + sparkle(78, 24, 6.5)}
        `);

      case 'snack_6': // Five-Star Puppy Feast — ornate silver-and-gold banquet cloche with filigree crest
        return wrapSvg96(`
          ${itemShadow(48, 87, 37, 7)}
          <ellipse cx="48" cy="77" rx="38" ry="11" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M19 72 C19 38 31 26 48 26 C65 26 77 38 77 72 Z" fill="url(#fm-pal-silver)" ${S}/>
          <!-- Curved Specular Reflection Arc -->
          <path d="M29 40 C35 31 44 29 53 31" stroke="#FFFFFF" stroke-width="5.5"/>
          <circle cx="48" cy="19" r="8" fill="url(#fm-pal-gold-rad)" ${S}/>
          <!-- Royal Coral Bone Emblem -->
          <path d="M33 53 C28 50 26.5 56.5 32 58 C26.5 59.5 28 66 33 63 L63 63 C68 66 69.5 59.5 64 58 C69.5 56.5 68 50 63 53 Z" fill="url(#fm-pal-coral)" ${S_MED}/>
          <path d="M36 56 L60 56" stroke="#FFD6CE" stroke-width="2"/>
          ${sparkle(16, 20, 8) + sparkle(80, 20, 8)}
        `);

      // ================================================================
      // GEAR CHAIN — FULL GROUND-UP 96×96 PAINTERLY REDESIGN!
      // ================================================================
      case 'gear_1': // Collar Tag — stitched turquoise leather collar curve + brass buckle + gleaming hanging paw tag!
        return wrapSvg96(`
          ${itemShadow(48, 86, 28, 6)}
          <!-- Curved Stitched Turquoise Dog Collar -->
          <path d="M15 36 C25 18 71 18 81 36 L75 49 C66 36 30 36 21 49 Z" fill="url(#fm-pal-turquoise)" ${S}/>
          <path d="M21 38 C32 25 64 25 75 38" stroke="#C8FCFD" stroke-width="2" stroke-dasharray="4 4"/>
          <!-- Brass Collar Buckle on Right -->
          <rect x="65" y="29" width="12" height="14" rx="3" transform="rotate(24 71 36)" fill="url(#fm-pal-gold)" ${S_MED}/>
          <!-- Metal Jump Ring -->
          <circle cx="48" cy="44" r="6" stroke="url(#fm-pal-gold)" stroke-width="4"/>
          <circle cx="48" cy="44" r="6" stroke="${INK}" stroke-width="1.3"/>
          <!-- Hanging Gleaming Round Gold Paw Tag -->
          <circle cx="48" cy="65" r="19" fill="url(#fm-pal-gold-rad)" ${S}/>
          <circle cx="48" cy="65" r="15" stroke="rgba(255,255,255,0.65)" stroke-width="1.8"/>
          <circle cx="48" cy="69.5" r="5" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <circle cx="40.5" cy="62" r="2.7" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <circle cx="48" cy="59.2" r="2.7" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <circle cx="55.5" cy="62" r="2.7" fill="url(#fm-pal-coral)" ${S_FINE}/>
          ${glossDot(39, 54, 5.5, 2.5, -30)}
          ${sparkle(72, 56, 5.5)}
        `);

      case 'gear_2': // Bandana — 3D draped & knotted vibrant coral coastal neckerchief with rolled collar & stitching
        return wrapSvg96(`
          ${itemShadow(48, 84, 30, 6)}
          <!-- Trailing Side Knot Ties -->
          <path d="M18 30 L8 22 L15 37 Z" fill="url(#fm-pal-coral)" ${S_MED}/>
          <path d="M78 30 L88 22 L81 37 Z" fill="url(#fm-pal-coral)" ${S_MED}/>
          <!-- Draped Sculpted Triangular Fabric with Soft Folds -->
          <path d="M14 33 C30 28 66 28 82 33 C72 52 58 68 48 80 C38 68 24 52 14 33 Z" fill="url(#fm-pal-coral)" ${S}/>
          <!-- Subtle Fabric Shading Folds -->
          <path d="M32 36 Q42 54 48 74 M64 36 Q54 54 48 74" stroke="rgba(145,28,14,0.28)" stroke-width="3"/>
          <!-- Stitched White Trim -->
          <path d="M21 38 L48 73 L75 38" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-dasharray="4 4"/>
          <!-- Rolled Turquoise-Trimmed Top Collar Band -->
          <path d="M14 29 Q48 20 82 29 C84 34 82 39 78 39 Q48 32 18 39 C14 39 12 34 14 29 Z" fill="url(#fm-pal-turquoise)" ${S}/>
          <!-- Cute White Coastal Polka Dots & Center Paw -->
          <circle cx="35" cy="46" r="3.4" fill="#FFFDF8"/>
          <circle cx="61" cy="46" r="3.4" fill="#FFFDF8"/>
          <circle cx="48" cy="59" r="4" fill="#FFFDF8"/>
          <circle cx="43.5" cy="54" r="1.8" fill="#FFFDF8"/>
          <circle cx="48" cy="52.5" r="1.8" fill="#FFFDF8"/>
          <circle cx="52.5" cy="54" r="1.8" fill="#FFFDF8"/>
          ${glossDot(32, 29, 8, 2.2, -5)}
        `);

      case 'gear_3': // Harness — true 3/4 ergonomic padded turquoise-and-coral dog walking vest harness!
        return wrapSvg96(`
          ${itemShadow(48, 86, 31, 6.2)}
          <!-- Top Brass Leash D-Ring -->
          <path d="M41 21 C41 11 55 11 55 21" stroke="url(#fm-pal-gold)" stroke-width="5"/>
          <path d="M41 21 C41 11 55 11 55 21" stroke="${INK}" stroke-width="1.5"/>
          <!-- Padded Neck Loop Opening -->
          <ellipse cx="48" cy="31" rx="22" ry="12" fill="url(#fm-pal-teal-deep)" ${S}/>
          <ellipse cx="48" cy="30" rx="13" ry="6.5" fill="#FFF8EB" ${S_MED}/>
          <!-- Sculpted Padded Chest Vest Body -->
          <path d="M26 33 L70 33 L76 58 C74 72 62 81 48 81 C34 81 22 72 20 58 Z" fill="url(#fm-pal-blue)" ${S}/>
          <!-- Breathable Quilted Mesh Pattern -->
          <path d="M32 42 L64 42 M29 66 L67 66" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="3 4"/>
          <!-- Coral Reinforced Belly Strap -->
          <rect x="17" y="47" width="62" height="14" rx="7" fill="url(#fm-pal-coral)" ${S}/>
          <!-- Glossy Gold Quick-Release Buckle -->
          <rect x="38" y="44" width="20" height="20" rx="5" fill="url(#fm-pal-gold)" ${S}/>
          <rect x="44" y="49" width="8" height="10" rx="2" fill="#FFF7CC" ${S_FINE}/>
          <!-- Side Reflective Trim Piping -->
          <path d="M24 38 L21 56 M72 38 L75 56" stroke="#C7F7FF" stroke-width="2.5"/>
          ${glossDot(34, 38, 6, 2.2, -14)}
        `);

      case 'gear_4': // Raincoat — adorable 3/4 puppy yellow slicker with floppy hood, sleeves, pockets & wet shine!
        return wrapSvg96(`
          ${itemShadow(48, 86, 33, 6.5)}
          <!-- Cozy Hood with Cute Rounded Ears -->
          <path d="M31 28 C29 14 40 10 48 10 C56 10 67 14 65 28 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M36 27 C36 19 42 16 48 16 C54 16 60 19 60 27 Z" fill="url(#fm-pal-turquoise)" ${S_MED}/>
          <!-- Raglan Puppy Sleeves -->
          <path d="M28 31 L11 49 L19 58 L30 47 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M68 31 L85 49 L77 58 L66 47 Z" fill="url(#fm-pal-gold)" ${S}/>
          <!-- Turquoise Cuffs -->
          <path d="M12 48 L20 57 M84 48 L76 57" stroke="url(#fm-pal-turquoise)" stroke-width="5"/>
          <!-- Flared Glossy Slicker Coat Body -->
          <path d="M27 29 L69 29 L76 76 C76 80 71 82 65 82 L31 82 C25 82 20 80 20 76 Z" fill="url(#fm-pal-gold)" ${S}/>
          <!-- Bottom Turquoise Storm Hem -->
          <path d="M21 74 L75 74 L74 80 L22 80 Z" fill="url(#fm-pal-turquoise)" ${S_MED}/>
          <!-- Center Storm Placket & Coral Buttons -->
          <rect x="44" y="29" width="8" height="52" fill="#FFE67A" ${S_MED}/>
          <circle cx="48" cy="40" r="3.2" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <circle cx="48" cy="54" r="3.2" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <circle cx="48" cy="68" r="3.2" fill="url(#fm-pal-coral)" ${S_FINE}/>
          <!-- Cute Flapped Patch Pockets -->
          <rect x="26" y="54" width="14" height="14" rx="3.5" fill="#FFDC59" ${S_MED}/>
          <path d="M26 58 L40 58" ${S_FINE}/>
          <rect x="56" y="54" width="14" height="14" rx="3.5" fill="#FFDC59" ${S_MED}/>
          <path d="M56 58 L70 58" ${S_FINE}/>
          ${glossDot(33, 38, 5, 2.5, -24)}
          ${sparkle(79, 24, 5.5, '#E4FAFF')}
        `);

      case 'gear_5': // Adventure Leash — coiled braided climbing rope, turquoise padded handle, brass clasp & treat pod!
        return wrapSvg96(`
          ${itemShadow(48, 86, 33, 6.5)}
          <!-- Coiled Braided Coral Rope Loops -->
          <ellipse cx="46" cy="54" rx="28" ry="22" stroke="url(#fm-pal-coral)" stroke-width="11"/>
          <ellipse cx="46" cy="54" rx="28" ry="22" stroke="${INK}" stroke-width="2.4"/>
          <ellipse cx="46" cy="54" rx="28" ry="22" stroke="#FFE9C7" stroke-width="2.6" stroke-dasharray="6 6"/>
          <ellipse cx="46" cy="54" rx="18" ry="13" stroke="url(#fm-pal-terracotta)" stroke-width="8"/>
          <ellipse cx="46" cy="54" rx="18" ry="13" stroke="${INK}" stroke-width="2"/>
          <!-- Padded Turquoise Neoprene Wrist Handle (Top Left) -->
          <path d="M18 36 C12 22 25 12 39 18 L48 25" stroke="url(#fm-pal-turquoise)" stroke-width="10"/>
          <path d="M18 36 C12 22 25 12 39 18 L48 25" stroke="${INK}" stroke-width="2.2"/>
          <path d="M19 25 Q26 17 36 19" stroke="rgba(255,255,255,0.65)" stroke-width="2.4"/>
          <!-- Clipped Mini Treat Pouch (Top Right) -->
          <rect x="61" y="16" width="21" height="19" rx="6" fill="url(#fm-pal-sage)" ${S}/>
          <path d="M62 23 L81 23" ${S_MED}/>
          <circle cx="71.5" cy="28" r="2.6" fill="url(#fm-pal-gold)"/>
          <!-- Gleaming Brass Swivel Snap-Hook Clasp (Bottom Right) -->
          <g transform="translate(65, 68) rotate(22)">
            <rect x="-5" y="-6" width="10" height="8" rx="2" fill="url(#fm-pal-gold)" ${S_MED}/>
            <path d="M-4 2 C-6 14 6 14 4 2" stroke="url(#fm-pal-gold)" stroke-width="5"/>
            <path d="M-4 2 C-6 14 6 14 4 2" stroke="${INK}" stroke-width="1.6"/>
          </g>
          ${sparkle(20, 74, 5.5)}
        `);

      case 'gear_6': // Explorer Trail Pack — 3/4 luxury expedition saddlebag pack + canteen + brass compass!
        return wrapSvg96(`
          ${itemShadow(48, 87, 36, 7)}
          <!-- Rolled Gold & Turquoise Expedition Tent Roll on Top -->
          <rect x="20" y="12" width="56" height="17" rx="8.5" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M32 13 L32 28 M64 13 L64 28" stroke="url(#fm-pal-leather)" stroke-width="5"/>
          <!-- Side Turquoise Canteen -->
          <rect x="74" y="42" width="13" height="31" rx="6" fill="url(#fm-pal-turquoise)" ${S}/>
          <rect x="77" y="36" width="7" height="7" rx="2" fill="url(#fm-pal-gold)" ${S_FINE}/>
          <!-- Main Coral Expedition Pack Body -->
          <rect x="14" y="25" width="62" height="58" rx="16" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M14 45 C14 31 25 25 45 25 C65 25 76 31 76 45 L76 50 L14 50 Z" fill="#FF8976" ${S}/>
          <!-- Stitched Leather Buckle Straps -->
          <rect x="24" y="33" width="9" height="24" rx="3" fill="url(#fm-pal-leather)" ${S_MED}/>
          <rect x="57" y="33" width="9" height="24" rx="3" fill="url(#fm-pal-leather)" ${S_MED}/>
          <rect x="25" y="44" width="7" height="6" rx="1.5" fill="url(#fm-pal-gold)"/>
          <rect x="58" y="44" width="7" height="6" rx="1.5" fill="url(#fm-pal-gold)"/>
          <!-- Front Cream Map Pocket + Gleaming Explorer Compass -->
          <rect x="23" y="54" width="44" height="24" rx="8" fill="url(#fm-pal-cream)" ${S}/>
          <circle cx="45" cy="66" r="11" fill="url(#fm-pal-gold)" ${S_MED}/>
          <circle cx="45" cy="66" r="8" fill="url(#fm-pal-blue)" ${S_FINE}/>
          <polygon points="45,59 48,66 45,73 42,66" fill="#FFF9C4"/>
          <polygon points="45,59 47,66 45,66 43,66" fill="url(#fm-pal-coral)"/>
          ${sparkle(14, 18, 7) + sparkle(82, 18, 7)}
        `);

      // ================================================================
      // CARE CHAIN — FULL GROUND-UP 96×96 PAINTERLY REDESIGN!
      // ================================================================
      case 'care_1': // Brush — sculpted 3/4 cedar dog grooming pin brush with turquoise grip & gleaming silver pins!
        return wrapSvg96(`
          ${itemShadow(48, 85, 29, 6)}
          <g transform="rotate(-34 48 48)">
            <!-- Sculpted Ergonomic Cedar Handle + Turquoise Grip -->
            <path d="M42 52 L54 52 L56 80 C56 85 52 88 48 88 C44 88 40 85 40 80 Z" fill="url(#fm-pal-wood)" ${S}/>
            <rect x="41" y="64" width="14" height="14" rx="4" fill="url(#fm-pal-turquoise)" ${S_MED}/>
            <circle cx="48" cy="82" r="2.2" fill="#FFF5E4" ${S_FINE}/>
            <!-- Oval Cedar Brush Head -->
            <ellipse cx="48" cy="34" rx="22" ry="25" fill="url(#fm-pal-wood)" ${S}/>
            <!-- Plump Coral-Berry Rubber Cushion Pad -->
            <ellipse cx="48" cy="34" rx="16.5" ry="19.5" fill="url(#fm-pal-berry)" ${S_MED}/>
            <!-- Gleaming Silver Ball-Tipped Bristle Pins -->
            <g fill="#FFFFFF" stroke="${INK}" stroke-width="1.2">
              <circle cx="42" cy="23" r="2.4"/><circle cx="48" cy="21" r="2.4"/><circle cx="54" cy="23" r="2.4"/>
              <circle cx="39" cy="31" r="2.4"/><circle cx="45" cy="31" r="2.4"/><circle cx="51" cy="31" r="2.4"/><circle cx="57" cy="31" r="2.4"/>
              <circle cx="40" cy="39" r="2.4"/><circle cx="46" cy="39" r="2.4"/><circle cx="52" cy="39" r="2.4"/><circle cx="56" cy="39" r="2.4"/>
              <circle cx="44" cy="46" r="2.4"/><circle cx="52" cy="46" r="2.4"/>
            </g>
            ${glossDot(35, 22, 4, 2, -20)}
          </g>
        `);

      case 'care_2': // Paw Balm — open 3/4 tilted turquoise apothecary tin showing creamy honey swirl + paw lid!
        return wrapSvg96(`
          ${itemShadow(48, 84, 34, 6.8)}
          <!-- Tilted Resting Tin Lid Behind with Embossed Coral Paw -->
          <g transform="translate(59, 34) rotate(22)">
            <ellipse cx="0" cy="0" rx="22" ry="17" fill="url(#fm-pal-turquoise)" ${S}/>
            <ellipse cx="0" cy="0" rx="16" ry="12" fill="url(#fm-pal-cream)" ${S_MED}/>
            <circle cx="0" cy="3" r="4.2" fill="url(#fm-pal-coral)"/>
            <circle cx="-6" cy="-2.5" r="2.1" fill="url(#fm-pal-coral)"/>
            <circle cx="0" cy="-4.5" r="2.1" fill="url(#fm-pal-coral)"/>
            <circle cx="6" cy="-2.5" r="2.1" fill="url(#fm-pal-coral)"/>
          </g>
          <!-- Front Open Round Tin Base -->
          <path d="M14 55 L14 68 C14 78 29 84 46 84 C63 84 78 78 78 68 L78 55 Z" fill="url(#fm-pal-teal-deep)" ${S}/>
          <ellipse cx="46" cy="55" rx="32" ry="15" fill="url(#fm-pal-turquoise)" ${S}/>
          <!-- Creamy Whipped Honey-Shea Balm Swirl Inside! -->
          <ellipse cx="46" cy="55" rx="26" ry="11.5" fill="url(#fm-pal-honey)" ${S_MED}/>
          <path d="M30 55 C34 48 56 48 58 55 C59 60 40 62 39 55 C39 51 49 51 50 55" stroke="#FFFCE0" stroke-width="3.2"/>
          ${glossDot(26, 66, 6, 2.2, 8)}
          ${sparkle(20, 32, 6)}
        `);

      case 'care_3': // Shampoo — curvy coastal pump dispenser bottle, puffy lather foam, chamomile flower & bubbles!
        return wrapSvg96(`
          ${itemShadow(48, 86, 26, 6)}
          <!-- Floating Iridescent Soap Bubbles -->
          <circle cx="76" cy="26" r="7.5" fill="#E6FBFF" stroke="#22A8C9" stroke-width="2"/>
          <circle cx="73.5" cy="23.5" r="2.2" fill="#FFF"/>
          <circle cx="19" cy="36" r="5.5" fill="#E6FBFF" stroke="#22A8C9" stroke-width="2"/>
          <circle cx="17.5" cy="34.5" r="1.5" fill="#FFF"/>
          <!-- Angled Pump Dispenser Nozzle + Puffy Foam -->
          <rect x="41" y="21" width="14" height="12" rx="3" fill="url(#fm-pal-cream)" ${S}/>
          <path d="M48 21 L48 13 L64 13 L68 18" stroke="url(#fm-pal-cream)" stroke-width="6"/>
          <path d="M48 21 L48 13 L64 13 L68 18" stroke="${INK}" stroke-width="2.4"/>
          <!-- Creamy Lather Foam Puff at Nozzle -->
          <circle cx="70" cy="21" r="5" fill="#FFFFFF" ${S_FINE}/>
          <circle cx="75" cy="23" r="4" fill="#FFFFFF" ${S_FINE}/>
          <!-- Curvy Translucent Ocean-Blue Bottle -->
          <path d="M34 32 L62 32 C70 36 73 48 72 68 C71 79 66 84 58 84 L38 84 C30 84 25 79 24 68 C23 48 26 36 34 32 Z" fill="url(#fm-pal-blue)" ${S}/>
          <!-- Glossy Bottle Rim & Specular Streak -->
          <path d="M31 41 C29 52 29 66 32 76" stroke="rgba(255,255,255,0.55)" stroke-width="4"/>
          <!-- Chamomile Spa Label -->
          <rect x="31" y="46" width="34" height="27" rx="8" fill="url(#fm-pal-cream)" ${S_MED}/>
          <circle cx="48" cy="59.5" r="7.5" fill="#FFFDF8" stroke="#E5C07B" stroke-width="1.6"/>
          <circle cx="48" cy="59.5" r="3.8" fill="url(#fm-pal-gold)"/>
          <path d="M39 67 Q48 63 57 67" stroke="#3FC26D" stroke-width="2.2"/>
        `);

      case 'care_4': // Towel — luxury stacked & rolled blush spa towels tied with golden silk ribbon!
        return wrapSvg96(`
          ${itemShadow(48, 86, 35, 6.8)}
          <!-- Bottom Thick Folded Blush Waffle Towel -->
          <rect x="13" y="54" width="70" height="26" rx="11" fill="url(#fm-pal-berry)" ${S}/>
          <path d="M21 63 L75 63 M21 71 L75 71" stroke="rgba(255,240,245,0.5)" stroke-width="2.4" stroke-dasharray="5 5"/>
          <rect x="13" y="54" width="70" height="10" rx="5" fill="rgba(255,255,255,0.22)"/>
          <!-- Middle Soft Rose Towel Layer -->
          <rect x="17" y="38" width="62" height="21" rx="9.5" fill="url(#fm-pal-rose-soft)" ${S}/>
          <path d="M25 48 L71 48" stroke="#E688A1" stroke-width="2.2" stroke-dasharray="5 5"/>
          <!-- Top Rolled Cream Spa Hand Towel -->
          <rect x="24" y="21" width="44" height="20" rx="10" fill="url(#fm-pal-cream)" ${S}/>
          <ellipse cx="66" cy="31" rx="7" ry="10" fill="#F2DEC1" ${S_MED}/>
          <path d="M66 26 C69 26 70 32 66 35 C63 36 62 31 65 29" stroke="#B68B5C" stroke-width="1.8"/>
          <!-- Silky Golden Ribbon Wrap & Bow -->
          <rect x="42" y="20" width="11" height="61" rx="3" fill="url(#fm-pal-gold)" ${S_MED}/>
          <path d="M35 20 C32 11 45 12 47.5 20 C50 12 63 11 60 20 Z" fill="url(#fm-pal-gold)" ${S}/>
          ${sparkle(18, 22, 6)}
        `);

      case 'care_5': // Spa Robe — plush belted terrycloth turquoise bathrobe with corgi-ear hood, shawl collar & pockets!
        return wrapSvg96(`
          ${itemShadow(48, 87, 34, 6.8)}
          <!-- Cute Corgi-Ear Bathrobe Hood -->
          <path d="M31 24 L24 10 L40 17 Z" fill="url(#fm-pal-terry)" ${S_MED}/>
          <path d="M65 24 L72 10 L56 17 Z" fill="url(#fm-pal-terry)" ${S_MED}/>
          <path d="M33 23 C35 14 61 14 63 23 Z" fill="url(#fm-pal-cream)" ${S_MED}/>
          <!-- Fluffy Wide Kimono Sleeves -->
          <path d="M30 24 L10 46 L23 58 L32 47 Z" fill="url(#fm-pal-terry)" ${S}/>
          <path d="M66 24 L86 46 L73 58 L64 47 Z" fill="url(#fm-pal-terry)" ${S}/>
          <path d="M12 45 L24 56 M84 45 L72 56" stroke="#FFFFFF" stroke-width="6"/>
          <!-- Plush Robe Body -->
          <path d="M29 24 L67 24 L71 81 C71 84 66 85 48 85 C30 85 25 84 25 81 Z" fill="url(#fm-pal-terry)" ${S}/>
          <!-- Thick Folded White Shawl Collar -->
          <path d="M32 23 L48 48 L64 23" stroke="#FFFFFF" stroke-width="9"/>
          <path d="M32 23 L48 48 L64 23" stroke="${INK}" stroke-width="2"/>
          <!-- Soft White Tied Waist Sash + Gold Tassels -->
          <rect x="25" y="51" width="46" height="9" rx="4.5" fill="url(#fm-pal-cream)" ${S_MED}/>
          <path d="M46 58 L40 73 M50 58 L56 73" stroke="#FFFDF8" stroke-width="5.5"/>
          <path d="M46 58 L40 73 M50 58 L56 73" stroke="${INK}" stroke-width="1.6"/>
          <circle cx="48" cy="55.5" r="5" fill="url(#fm-pal-gold)" ${S_MED}/>
          <!-- Stitched Cozy Front Pockets -->
          <rect x="29" y="65" width="12" height="12" rx="3.5" fill="#25B5BA" ${S_FINE}/>
          <rect x="55" y="65" width="12" height="12" rx="3.5" fill="#25B5BA" ${S_FINE}/>
          ${sparkle(79, 20, 6.5)}
        `);

      case 'care_6': // Royal Puppy Spa Set — golden luxury spa hamper with bath bombs, candle, lavender elixir & loofah!
        return wrapSvg96(`
          ${itemShadow(48, 87, 36, 7)}
          <!-- Peeking Tall Lavender Essential Oil Dropper Bottle -->
          <rect x="23" y="21" width="17" height="33" rx="6" fill="url(#fm-pal-lavender)" ${S}/>
          <rect x="28" y="13" width="7" height="9" rx="3" fill="url(#fm-pal-gold)" ${S_MED}/>
          ${glossDot(27, 29, 2.5, 1.4)}
          <!-- Peeking Fluffy White Bath Loofah -->
          <circle cx="67" cy="36" r="14" fill="url(#fm-pal-rose-soft)" ${S}/>
          <path d="M58 34 Q67 28 76 34 M59 40 Q67 35 75 40" stroke="#FFFFFF" stroke-width="2.4"/>
          <!-- Peeking Fizzy Bath Bomb & Flickering Scented Candle -->
          <circle cx="47" cy="40" r="12" fill="url(#fm-pal-turquoise)" ${S}/>
          <path d="M36 40 Q47 45 58 40" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M47 13 C52 20 52 27 47 28 C42 27 42 20 47 13 Z" fill="url(#fm-pal-gold)" ${S_FINE}/>
          <!-- Woven Golden Luxury Hamper Basket -->
          <path d="M13 48 L83 48 L75 83 C73.5 85.5 68 86.5 48 86.5 C28 86.5 22.5 85.5 21 83 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M19 59 L77 59 M21 69 L75 69 M23 78 L73 78" stroke="#A65E08" stroke-width="2.2"/>
          <rect x="11" y="44" width="74" height="10" rx="5" fill="#FFF2AD" ${S}/>
          <!-- Satin Berry Ribbon Bow on Front -->
          <path d="M37 64 C33 57 45 58 48 64 C51 58 63 57 59 64 C63 71 51 70 48 65 C45 70 33 71 37 64 Z" fill="url(#fm-pal-berry)" ${S_MED}/>
          <circle cx="48" cy="64.5" r="4" fill="#FFF8D4" ${S_FINE}/>
          ${sparkle(15, 19, 8) + sparkle(82, 20, 8)}
        `);

      default:
        return wrapSvg96(`<circle cx="48" cy="48" r="28" fill="url(#fm-pal-coral)" ${S}/>`);
    }
  });
}
