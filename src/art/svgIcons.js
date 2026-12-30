/**
 * FarrahMerge — Complete Glossy Filled Coastal-Cozy Vector UI & Catalog Icon Library
 * Replaces all system emojis across HUD, navigation, badges, particles, Story choices,
 * Settings, and all 37 Dress-Up & Dog House catalog swatches.
 * Zero internal id= attributes (uses global #fm-pal-* defs).
 */

import { cachedSvg, wrapSvg, wrapSvg96, glossDot, sparkle, INK } from './svgPrimitives.js';
import { getTreatIconSvg, getBoneIconSvg } from './svgItems.js';

const S = `stroke="${INK}" stroke-width="3.2"`;
const S_MED = `stroke="${INK}" stroke-width="2.4"`;
const S_THIN = `stroke="${INK}" stroke-width="1.8"`;

/**
 * Get a crisp glossy filled 2.5D UI SVG icon.
 * @param {string} name
 * @returns {string}
 */
export function getUiIconSvg(name) {
  if (name === 'treat') return getTreatIconSvg();
  if (name === 'bone') return getBoneIconSvg();

  return cachedSvg(`ui_icon:${name}`, () => {
    switch (name) {
      case 'bolt':
        return wrapSvg(`
          <polygon points="36,6 14,36 30,36 25,58 50,26 34,26" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M33 13 L21 31" stroke="#FFFCE0" stroke-width="2.6"/>
        `);
      case 'soundOn':
        return wrapSvg(`
          <path d="M12 24 L24 24 L37 13 L37 51 L24 40 L12 40 Z" fill="url(#fm-pal-turquoise)" ${S}/>
          <path d="M44 23 C49 28 49 36 44 41" stroke="url(#fm-pal-coral)" stroke-width="4.2"/>
          <path d="M50 16 C58 24 58 40 50 48" stroke="url(#fm-pal-gold)" stroke-width="4.2"/>
        `);
      case 'soundOff':
        return wrapSvg(`
          <path d="M10 24 L22 24 L35 13 L35 51 L22 40 L10 40 Z" fill="url(#fm-pal-silver)" ${S}/>
          <path d="M43 24 L56 40 M56 24 L43 40" stroke="url(#fm-pal-coral)" stroke-width="5"/>
        `);
      case 'settings':
        return wrapSvg(`
          <path d="M27 8 L37 8 L39 15 C42 16 44 17 46 19 L53 16 L58 24 L52 30 C52.5 31.5 52.5 32.5 52 34 L58 40 L53 48 L46 45 C44 47 42 48 39 49 L37 56 L27 56 L25 49 C22 48 20 47 18 45 L11 48 L6 40 L12 34 C11.5 32.5 11.5 31.5 12 30 L6 24 L11 16 L18 19 C20 17 22 16 25 15 Z" fill="url(#fm-pal-turquoise)" ${S}/>
          <circle cx="32" cy="32" r="10" fill="url(#fm-pal-gold)" ${S_MED}/>
          <circle cx="32" cy="32" r="4.2" fill="#FFFDF8"/>
        `);
      case 'tabBoard':
        return wrapSvg(`
          <rect x="8" y="8" width="21" height="21" rx="6" fill="url(#fm-pal-coral)" ${S}/>
          <rect x="35" y="8" width="21" height="21" rx="6" fill="url(#fm-pal-gold)" ${S}/>
          <rect x="8" y="35" width="21" height="21" rx="6" fill="url(#fm-pal-turquoise)" ${S}/>
          <rect x="35" y="35" width="21" height="21" rx="6" fill="url(#fm-pal-sage)" ${S}/>
          ${glossDot(16, 14, 3.5, 1.6, 0)}${glossDot(43, 14, 3.5, 1.6, 0)}
        `);
      case 'tabStory':
        return wrapSvg(`
          <path d="M8 15 C18 11 27 13 32 19 C37 13 46 11 56 15 L56 51 C46 47 37 49 32 54 C27 49 18 47 8 51 Z" fill="url(#fm-pal-cream)" ${S}/>
          <path d="M32 19 L32 54" ${S_MED}/>
          <path d="M15 24 L25 25 M15 32 L25 33 M15 40 L24 41" stroke="url(#fm-pal-coral)" stroke-width="3"/>
          <path d="M39 25 L49 24 M39 33 L49 32 M40 41 L49 40" stroke="url(#fm-pal-turquoise)" stroke-width="3"/>
          ${sparkle(49, 13, 5.5)}
        `);
      case 'tabHome':
        return wrapSvg(`
          <path d="M14 31 L50 31 L50 55 L14 55 Z" fill="url(#fm-pal-cream)" ${S}/>
          <polygon points="6,33 32,9 58,33" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M24 55 L24 40 C24 34 40 34 40 40 L40 55 Z" fill="url(#fm-pal-turquoise)" ${S_MED}/>
          <circle cx="32" cy="46" r="3.2" fill="#FFFDF8"/>
        `);
      case 'close':
        return wrapSvg(`
          <path d="M18 18 L46 46 M46 18 L18 46" stroke="currentColor" stroke-width="7.5"/>
        `);
      case 'check':
        return wrapSvg(`
          <path d="M14 33 L27 46 L51 18" stroke="currentColor" stroke-width="8"/>
        `);
      case 'lock':
        return wrapSvg(`
          <path d="M21 29 L21 20 C21 12 43 12 43 20 L43 29" stroke="url(#fm-pal-gold)" stroke-width="6.5"/>
          <path d="M21 29 L21 20 C21 12 43 12 43 20 L43 29" stroke="${INK}" stroke-width="2.2"/>
          <rect x="13" y="27" width="38" height="29" rx="8" fill="url(#fm-pal-gold)" ${S}/>
          <circle cx="32" cy="39" r="4" fill="${INK}"/>
          <path d="M32 42 L32 49" stroke="${INK}" stroke-width="3.5"/>
        `);
      case 'star':
        return wrapSvg(`
          <polygon points="32,6 39.5,22 57,24 44,36.5 47.5,54 32,45.5 16.5,54 20,36.5 7,24 24.5,22" fill="url(#fm-pal-gold)" ${S}/>
          ${glossDot(28, 22, 4, 1.8, -25)}
        `);
      case 'sparkle':
        return wrapSvg(`
          <path d="M32 6 Q32 32 58 32 Q32 32 32 58 Q32 32 6 32 Q32 32 32 6 Z" fill="url(#fm-pal-gold)" ${S}/>
          <circle cx="32" cy="32" r="5" fill="#FFFDF5"/>
        `);
      case 'heart':
        return wrapSvg(`
          <path d="M32 55 C12 42 7 29 12 19 C17 10 27 11 32 19 C37 11 47 10 52 19 C57 29 52 42 32 55 Z" fill="url(#fm-pal-berry)" ${S}/>
          ${glossDot(22, 22, 5, 2.4, -30)}
        `);
      case 'paw':
        return wrapSvg(`
          <ellipse cx="32" cy="42" rx="14" ry="11" fill="url(#fm-pal-coral)" ${S}/>
          <circle cx="15" cy="28" r="6.5" fill="url(#fm-pal-coral)" ${S_MED}/>
          <circle cx="26" cy="18" r="6.5" fill="url(#fm-pal-coral)" ${S_MED}/>
          <circle cx="38" cy="18" r="6.5" fill="url(#fm-pal-coral)" ${S_MED}/>
          <circle cx="49" cy="28" r="6.5" fill="url(#fm-pal-coral)" ${S_MED}/>
          ${glossDot(28, 39, 4, 1.8, -18)}
        `);
      case 'cupcake':
        return wrapSvg(`
          <path d="M16 35 L48 35 L43 56 L21 56 Z" fill="url(#fm-pal-turquoise)" ${S}/>
          <path d="M13 35 C12 24 21 21 24 19 C24 12 34 9 38 14 C44 15 47 21 45 23 C51 25 53 31 50 35 Z" fill="url(#fm-pal-berry)" ${S}/>
          <circle cx="32" cy="12" r="5" fill="url(#fm-pal-gold)" ${S_MED}/>
          ${glossDot(25, 24, 4, 1.8, -20)}
        `);
      case 'bow':
        return wrapSvg(`
          <path d="M10 18 C4 26 8 46 28 35 L36 35 C56 46 60 26 54 18 C46 12 36 22 32 27 C28 22 18 12 10 18 Z" fill="url(#fm-pal-berry)" ${S}/>
          <circle cx="32" cy="31" r="8" fill="url(#fm-pal-gold)" ${S}/>
        `);
      case 'cottage':
        return wrapSvg(`
          <rect x="13" y="29" width="38" height="26" rx="4" fill="url(#fm-pal-wood)" ${S}/>
          <polygon points="6,31 32,8 58,31" fill="url(#fm-pal-turquoise)" ${S}/>
          <path d="M24 55 L24 41 C24 35 40 35 40 41 L40 55 Z" fill="#4A2A18" ${S_MED}/>
        `);
      case 'mail':
        return wrapSvg(`
          <rect x="7" y="14" width="50" height="36" rx="7" fill="url(#fm-pal-cream)" ${S}/>
          <path d="M9 17 L32 35 L55 17" fill="url(#fm-pal-turquoise)" ${S}/>
          <circle cx="32" cy="34" r="6.5" fill="url(#fm-pal-coral)" ${S_THIN}/>
        `);
      case 'copy':
        return wrapSvg(`
          <rect x="20" y="10" width="32" height="38" rx="6" fill="url(#fm-pal-turquoise)" ${S}/>
          <rect x="12" y="18" width="32" height="38" rx="6" fill="url(#fm-pal-cream)" ${S}/>
          <path d="M19 30 L37 30 M19 39 L37 39 M19 48 L31 48" stroke="url(#fm-pal-coral)" stroke-width="3"/>
        `);
      case 'guide':
        return wrapSvg(`
          <circle cx="32" cy="32" r="24" fill="url(#fm-pal-turquoise)" ${S}/>
          <circle cx="32" cy="32" r="17" fill="url(#fm-pal-cream)" ${S_MED}/>
          <polygon points="32,17 37,32 32,47 27,32" fill="url(#fm-pal-coral)" ${S_THIN}/>
          <circle cx="32" cy="32" r="3.2" fill="url(#fm-pal-gold)"/>
        `);
      case 'confetti':
        return wrapSvg(`
          <polygon points="32,8 37,24 54,24 40,34 45,50 32,40 19,50 24,34 10,24 27,24" fill="url(#fm-pal-coral)" ${S}/>
          <circle cx="14" cy="14" r="4" fill="url(#fm-pal-gold)"/>
          <circle cx="52" cy="14" r="4" fill="url(#fm-pal-turquoise)"/>
        `);
      case 'music':
        return wrapSvg(`
          <path d="M24 44 L24 16 L50 11 L50 38" stroke="${INK}" stroke-width="5"/>
          <path d="M24 22 L50 17" stroke="url(#fm-pal-coral)" stroke-width="5"/>
          <ellipse cx="19" cy="46" rx="8" ry="6" fill="url(#fm-pal-gold)" ${S_MED}/>
          <ellipse cx="45" cy="40" rx="8" ry="6" fill="url(#fm-pal-turquoise)" ${S_MED}/>
        `);
      case 'zoomie':
        return wrapSvg(`
          <path d="M8 22 L38 22 C48 22 50 12 40 12" stroke="url(#fm-pal-turquoise)" stroke-width="5.5"/>
          <path d="M12 34 L52 34 C58 34 58 46 48 46" stroke="url(#fm-pal-coral)" stroke-width="5.5"/>
          <path d="M6 46 L34 46" stroke="url(#fm-pal-gold)" stroke-width="5.5"/>
        `);
      case 'splash':
        return wrapSvg(`
          <path d="M32 9 C44 26 48 36 48 43 C48 51 41 57 32 57 C23 57 16 51 16 43 C16 36 20 26 32 9 Z" fill="url(#fm-pal-blue)" ${S}/>
          ${glossDot(26, 38, 4, 8, 12)}
        `);
      case 'biscuit':
        return getTreatIconSvg();
      case 'dig':
        return wrapSvg(`
          <ellipse cx="32" cy="47" rx="22" ry="9" fill="url(#fm-pal-choco)" ${S}/>
          <path d="M16 44 C18 28 46 28 48 44" fill="url(#fm-pal-wood)" ${S}/>
          <circle cx="26" cy="22" r="4" fill="url(#fm-pal-gold)" ${S_THIN}/>
          <circle cx="40" cy="18" r="5" fill="url(#fm-pal-coral)" ${S_THIN}/>
        `);
      case 'sock':
        return wrapSvg(`
          <path d="M24 10 L42 10 L42 36 C42 46 34 54 22 54 C14 54 10 47 13 40 C16 34 22 33 24 31 Z" fill="url(#fm-pal-coral)" ${S}/>
          <rect x="23" y="10" width="20" height="8" rx="3" fill="url(#fm-pal-turquoise)" ${S_MED}/>
          <circle cx="33" cy="27" r="2.8" fill="#FFFDF8"/>
          <circle cx="26" cy="43" r="3" fill="#FFFDF8"/>
        `);
      case 'crown':
        return wrapSvg(`
          <polygon points="10,48 14,18 26,31 32,12 38,31 50,18 54,48" fill="url(#fm-pal-gold)" ${S}/>
          <circle cx="32" cy="36" r="4.5" fill="url(#fm-pal-berry)" ${S_THIN}/>
        `);
      case 'sleep':
        return wrapSvg(`
          <path d="M39 11 C24 12 14 25 17 40 C20 53 35 58 48 51 C36 50 28 40 30 27 C31 20 35 15 39 11 Z" fill="url(#fm-pal-gold)" ${S}/>
          ${sparkle(47, 20, 6)}${sparkle(53, 34, 4.5)}
        `);
      default:
        return wrapSvg(`<circle cx="32" cy="32" r="20" fill="url(#fm-pal-gold)" ${S}/>`);
    }
  });
}

/**
 * High-detail 96×96 painterly boutique swatches for ALL Dress-Up & Dog House catalog items.
 * @param {string} itemId
 * @returns {string}
 */
export function getCatalogSwatchSvg(itemId) {
  return cachedSvg(`swatch:v2:${itemId}`, () => {
    const B = `stroke="${INK}" stroke-width="2.8"`;
    const BM = `stroke="${INK}" stroke-width="2.1"`;
    const BF = `stroke="${INK}" stroke-width="1.5"`;
    switch (itemId) {
      // ==================== HATS (96×96 Boutique Detail) ====================
      case 'hat_none':
        return wrapSvg96(`
          <ellipse cx="48" cy="76" rx="28" ry="6" fill="rgba(46,24,12,0.16)"/>
          <path d="M33 70 L16 18 L48 44 Z" fill="url(#fm-pal-corgi-dark)" ${B}/>
          <path d="M31 59 L22 28 L42 46 Z" fill="#FFAAB5"/>
          <path d="M63 70 L80 18 L48 44 Z" fill="url(#fm-pal-corgi-dark)" ${B}/>
          <path d="M65 59 L74 28 L54 46 Z" fill="#FFAAB5"/>
          ${sparkle(48, 22, 6)}
        `);
      case 'hat_beanie':
        return wrapSvg96(`
          <ellipse cx="48" cy="80" rx="32" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <circle cx="48" cy="21" r="12" fill="url(#fm-pal-cream)" ${B}/>
          <path d="M43 16 Q48 12 53 16 M41 23 Q48 27 55 23" stroke="#D9BFA0" stroke-width="2"/>
          <path d="M18 64 C18 28 78 28 78 64 Z" fill="url(#fm-pal-coral)" ${B}/>
          <path d="M34 34 Q30 48 30 62 M48 31 L48 62 M62 34 Q66 48 66 62" stroke="rgba(148,26,14,0.34)" stroke-width="3.2"/>
          <rect x="13" y="57" width="70" height="20" rx="9" fill="#C93A27" ${B}/>
          <path d="M24 58 L24 76 M36 58 L36 76 M48 58 L48 76 M60 58 L60 76 M72 58 L72 76" stroke="rgba(255,220,210,0.36)" stroke-width="2.4"/>
          ${glossDot(32, 42, 7, 2.8, -28)}
        `);
      case 'hat_sunhat':
        return wrapSvg96(`
          <ellipse cx="48" cy="79" rx="38" ry="8" fill="rgba(46,24,12,0.18)"/>
          <ellipse cx="48" cy="64" rx="41" ry="15" fill="url(#fm-pal-biscuit)" ${B}/>
          <ellipse cx="48" cy="64" rx="32" ry="10" fill="none" stroke="#C47E2B" stroke-width="1.8" stroke-dasharray="5 4"/>
          <path d="M24 62 C24 27 72 27 72 62 Z" fill="#FFE9AD" ${B}/>
          <path d="M25 53 Q48 61 71 53 L71 61 Q48 69 25 61 Z" fill="url(#fm-pal-turquoise)" ${BM}/>
          <!-- Trailing Silk Bow on Right Brim -->
          <path d="M63 54 C73 46 80 54 71 60 C80 65 73 72 64 63 Z" fill="url(#fm-pal-coral)" ${BM}/>
          <circle cx="65" cy="58" r="4.5" fill="url(#fm-pal-gold)" ${BF}/>
          ${glossDot(38, 37, 7, 2.8, -20)}
        `);
      case 'hat_beret':
        return wrapSvg96(`
          <ellipse cx="48" cy="80" rx="33" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <g transform="rotate(-9 48 52)">
            <ellipse cx="48" cy="64" rx="28" ry="10" fill="#9E1E3C" ${BM}/>
            <path d="M12 56 C10 28 34 22 50 22 C74 22 86 35 84 56 C82 70 66 74 48 74 C28 74 14 70 12 56 Z" fill="url(#fm-pal-berry)" ${B}/>
            <!-- Tiny Golden Strawberry Seeds -->
            <ellipse cx="29" cy="46" rx="2.4" ry="3.8" transform="rotate(-15 29 46)" fill="#FFF2A8"/>
            <ellipse cx="44" cy="55" rx="2.4" ry="3.8" fill="#FFF2A8"/>
            <ellipse cx="62" cy="45" rx="2.4" ry="3.8" transform="rotate(14 62 45)" fill="#FFF2A8"/>
            <ellipse cx="70" cy="59" rx="2.4" ry="3.8" transform="rotate(20 70 59)" fill="#FFF2A8"/>
            <ellipse cx="32" cy="61" rx="2.2" ry="3.4" transform="rotate(-18 32 61)" fill="#FFF2A8"/>
            <!-- Leafy Green Calyx & Curled Stem -->
            <path d="M32 25 L48 31 L64 25 L56 36 L48 32 L40 36 Z" fill="url(#fm-pal-sage)" ${BM}/>
            <path d="M48 27 Q52 14 60 15" stroke="#1C8544" stroke-width="4.5"/>
            ${glossDot(32, 34, 8, 3, -22)}
          </g>
          ${sparkle(79, 24, 6)}
        `);
      case 'hat_detective':
        return wrapSvg96(`
          <ellipse cx="48" cy="80" rx="34" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <ellipse cx="48" cy="63" rx="40" ry="12" fill="url(#fm-pal-leather)" ${B}/>
          <path d="M18 62 C19 26 77 26 78 62 Z" fill="url(#fm-pal-wood)" ${B}/>
          <!-- Tweed Checkered Pattern -->
          <path d="M34 33 L32 61 M48 30 L48 61 M62 33 L64 61" stroke="rgba(90,48,18,0.34)" stroke-width="2.4"/>
          <path d="M22 46 L74 46 M20 55 L76 55" stroke="rgba(90,48,18,0.28)" stroke-width="2"/>
          <!-- Tied Top Ear-Flap Ribbon Bow -->
          <path d="M39 27 C34 19 46 21 48 28 C50 21 62 19 57 27 Z" fill="url(#fm-pal-turquoise)" ${BM}/>
          <circle cx="48" cy="28" r="4.5" fill="url(#fm-pal-gold)" ${BF}/>
        `);
      case 'hat_flowers':
        return wrapSvg96(`
          <ellipse cx="48" cy="79" rx="34" ry="6.5" fill="rgba(46,24,12,0.16)"/>
          <!-- Woven Emerald Vine Halo -->
          <path d="M12 58 Q48 34 84 58" stroke="#1E8C49" stroke-width="9"/>
          <path d="M12 58 Q48 34 84 58" stroke="#8CE8A4" stroke-width="3" stroke-dasharray="6 5"/>
          <!-- Trailing Leaves -->
          <ellipse cx="14" cy="60" rx="8" ry="4.5" transform="rotate(-30 14 60)" fill="url(#fm-pal-sage)" ${BF}/>
          <ellipse cx="82" cy="60" rx="8" ry="4.5" transform="rotate(30 82 60)" fill="url(#fm-pal-sage)" ${BF}/>
          <!-- 5 Layered Multi-Petal Blooms -->
          <g transform="translate(23, 52)">
            <circle cx="0" cy="-7" r="6" fill="#FFFFFF" ${BF}/><circle cx="7" cy="0" r="6" fill="#FFFFFF" ${BF}/>
            <circle cx="0" cy="7" r="6" fill="#FFFFFF" ${BF}/><circle cx="-7" cy="0" r="6" fill="#FFFFFF" ${BF}/>
            <circle cx="0" cy="0" r="5.5" fill="url(#fm-pal-gold)" ${BF}/>
          </g>
          <g transform="translate(73, 52)">
            <circle cx="0" cy="-7" r="6" fill="#FFFFFF" ${BF}/><circle cx="7" cy="0" r="6" fill="#FFFFFF" ${BF}/>
            <circle cx="0" cy="7" r="6" fill="#FFFFFF" ${BF}/><circle cx="-7" cy="0" r="6" fill="#FFFFFF" ${BF}/>
            <circle cx="0" cy="0" r="5.5" fill="url(#fm-pal-turquoise)" ${BF}/>
          </g>
          <g transform="translate(48, 43)">
            <circle cx="0" cy="-9" r="7.5" fill="url(#fm-pal-berry)" ${BF}/><circle cx="9" cy="-2" r="7.5" fill="url(#fm-pal-berry)" ${BF}/>
            <circle cx="6" cy="8" r="7.5" fill="url(#fm-pal-berry)" ${BF}/><circle cx="-6" cy="8" r="7.5" fill="url(#fm-pal-berry)" ${BF}/>
            <circle cx="-9" cy="-2" r="7.5" fill="url(#fm-pal-berry)" ${BF}/>
            <circle cx="0" cy="1" r="6.5" fill="url(#fm-pal-gold-rad)" ${BF}/>
          </g>
          ${sparkle(48, 17, 6.5)}
        `);
      case 'hat_crown':
        return wrapSvg96(`
          <ellipse cx="48" cy="80" rx="31" ry="6.5" fill="rgba(46,24,12,0.2)"/>
          <!-- Crimson Velvet Cushion Inside Crown -->
          <path d="M22 60 C24 30 72 30 74 60 Z" fill="url(#fm-pal-berry)" ${BM}/>
          <!-- Sculpted Jeweled Golden Crown -->
          <polygon points="16,71 21,29 37,48 48,18 59,48 75,29 80,71" fill="url(#fm-pal-gold)" ${B}/>
          <rect x="16" y="63" width="64" height="12" rx="5" fill="url(#fm-pal-gold-rad)" ${B}/>
          <circle cx="21" cy="27" r="4.5" fill="#FFF8D4" ${BF}/>
          <circle cx="48" cy="16" r="5.5" fill="#FFF8D4" ${BF}/>
          <circle cx="75" cy="27" r="4.5" fill="#FFF8D4" ${BF}/>
          <!-- Jewels -->
          <circle cx="48" cy="53" r="6.5" fill="url(#fm-pal-berry)" ${BM}/>
          <circle cx="31" cy="58" r="4.5" fill="url(#fm-pal-turquoise)" ${BF}/>
          <circle cx="65" cy="58" r="4.5" fill="url(#fm-pal-turquoise)" ${BF}/>
          ${sparkle(16, 18, 6.5) + sparkle(80, 18, 6.5)}
        `);

      // ==================== NECKWEAR (96×96 Boutique Detail) ====================
      case 'neck_none':
        return wrapSvg96(`
          <path d="M20 56 Q34 72 48 64 Q62 72 76 56 Q68 38 48 42 Q28 38 20 56 Z" fill="url(#fm-pal-cream)" ${B}/>
          ${sparkle(48, 25, 8)}
        `);
      case 'neck_bandana':
        return wrapSvg96(`
          <ellipse cx="48" cy="83" rx="28" ry="6" fill="rgba(46,24,12,0.16)"/>
          <path d="M13 30 C32 24 64 24 83 30 C72 52 58 68 48 80 C38 68 24 52 13 30 Z" fill="url(#fm-pal-coral)" ${B}/>
          <path d="M21 36 L48 72 L75 36" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-dasharray="4 4"/>
          <path d="M12 26 Q48 16 84 26 L80 37 Q48 29 16 37 Z" fill="url(#fm-pal-turquoise)" ${B}/>
          <circle cx="35" cy="45" r="3.8" fill="#FFF"/><circle cx="61" cy="45" r="3.8" fill="#FFF"/><circle cx="48" cy="58" r="4.2" fill="#FFF"/>
        `);
      case 'neck_bowtie':
        return wrapSvg96(`
          <ellipse cx="48" cy="79" rx="30" ry="6" fill="rgba(46,24,12,0.16)"/>
          <path d="M14 28 C6 40 12 68 42 54 L54 54 C84 68 90 40 82 28 C70 20 54 34 48 41 C42 34 26 20 14 28 Z" fill="url(#fm-pal-coral)" ${B}/>
          <!-- Tartan Plaid Stripes -->
          <path d="M26 27 L26 60 M70 27 L70 60 M15 44 L81 44" stroke="#FFE68F" stroke-width="3.2" opacity="0.8"/>
          <path d="M20 35 L38 52 M76 35 L58 52" stroke="#0B5964" stroke-width="2.4" opacity="0.55"/>
          <rect x="40" y="36" width="16" height="22" rx="7" fill="url(#fm-pal-gold)" ${B}/>
          ${glossDot(45, 42, 3.5, 2, -20)}
        `);
      case 'neck_scarf':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="28" ry="6" fill="rgba(46,24,12,0.16)"/>
          <rect x="52" y="38" width="22" height="42" rx="7" fill="url(#fm-pal-teal-deep)" ${B}/>
          <path d="M54 56 L72 56 M54 66 L72 66" stroke="#FFE68F" stroke-width="4"/>
          <path d="M55 80 L55 87 M63 80 L63 87 M71 80 L71 87" stroke="#FFF8E0" stroke-width="3.2"/>
          <rect x="14" y="21" width="68" height="25" rx="12" fill="url(#fm-pal-turquoise)" ${B}/>
          <path d="M28 22 L28 45 M48 22 L48 45 M68 22 L68 45" stroke="#FFFFFF" stroke-width="3.6" opacity="0.65"/>
        `);
      case 'neck_bell':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="28" ry="6" fill="rgba(46,24,12,0.18)"/>
          <!-- Curved Stitched Velvet Teal Collar -->
          <path d="M14 34 C28 18 68 18 82 34 L76 48 C64 36 32 36 20 48 Z" fill="url(#fm-pal-turquoise)" ${B}/>
          <!-- Plush Coral Bow -->
          <path d="M30 40 C24 47 28 57 44 50 L52 50 C68 57 72 47 66 40 C58 35 51 42 48 45 C45 42 38 35 30 40 Z" fill="url(#fm-pal-coral)" ${BM}/>
          <!-- Gleaming 3D Golden Jingle Bell -->
          <circle cx="48" cy="64" r="16" fill="url(#fm-pal-gold-rad)" ${B}/>
          <path d="M35 66 Q48 73 61 66" stroke="${INK}" stroke-width="2.4"/>
          <circle cx="48" cy="69" r="3.4" fill="${INK}"/>
          ${glossDot(41, 56, 5, 2.4, -28)}
          ${sparkle(75, 58, 6.5)}
        `);
      case 'neck_pearls': // Pure Luminous White Pearls + Golden Heart Locket
        return wrapSvg96(`
          <g fill="url(#fm-pal-pearl)" stroke="#8FA1B8" stroke-width="2">
            <circle cx="17" cy="34" r="8.5"/><circle cx="29" cy="46" r="9"/><circle cx="48" cy="52" r="9.5"/>
            <circle cx="67" cy="46" r="9"/><circle cx="79" cy="34" r="8.5"/>
          </g>
          <g fill="#FFFFFF">
            <circle cx="14.5" cy="31.5" r="2.6"/><circle cx="26.5" cy="43.5" r="2.8"/><circle cx="45.5" cy="49.2" r="3"/>
            <circle cx="64.5" cy="43.5" r="2.8"/><circle cx="76.5" cy="31.5" r="2.6"/>
          </g>
          <path d="M48 84 C36 75 33 66 39 62 C43 59.5 47 63 48 65.5 C49 63 53 59.5 57 62 C63 66 60 75 48 84 Z" fill="url(#fm-pal-gold)" ${B}/>
          ${sparkle(48, 21, 7.5, '#FFFFFF') + sparkle(76, 62, 5.5, '#FFF8D0')}
        `);

      // ==================== OUTFITS (96×96 Boutique Detail) ====================
      case 'outfit_none':
        return getUiIconSvg('paw');
      case 'outfit_sweater':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="31" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <path d="M30 18 L10 42 L22 53 L30 44 L30 80 L66 80 L66 44 L74 53 L86 42 L66 18 Z" fill="url(#fm-pal-berry)" ${B}/>
          <!-- Cozy Folded Turtleneck Collar -->
          <rect x="33" y="13" width="30" height="13" rx="6" fill="#C9335A" ${BM}/>
          <!-- Cable-Knit Braided Pattern & Ribbed Hem -->
          <path d="M37 32 Q42 40 37 48 Q42 56 37 64 M48 32 Q53 40 48 48 Q53 56 48 64 M59 32 Q64 40 59 48 Q64 56 59 64" stroke="#FFDCE6" stroke-width="2.6"/>
          <rect x="30" y="71" width="36" height="9" rx="3" fill="#B0244A" ${BM}/>
        `);
      case 'outfit_raincoat':
        return wrapSvg96(`
          <ellipse cx="48" cy="85" rx="32" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <path d="M30 22 L11 45 L22 55 L30 45 L26 81 L70 81 L66 45 L74 55 L85 45 L66 22 Z" fill="url(#fm-pal-gold)" ${B}/>
          <path d="M27 73 L69 73 L70 80 L26 80 Z" fill="url(#fm-pal-turquoise)" ${BM}/>
          <rect x="44" y="23" width="8" height="56" fill="#FFE98A" ${BM}/>
          <circle cx="48" cy="37" r="3.4" fill="url(#fm-pal-coral)" ${BF}/>
          <circle cx="48" cy="52" r="3.4" fill="url(#fm-pal-coral)" ${BF}/>
          <circle cx="48" cy="66" r="3.4" fill="url(#fm-pal-coral)" ${BF}/>
          ${glossDot(33, 35, 5, 2.2, -25)}
        `);
      case 'outfit_overalls':
        return wrapSvg96(`
          <ellipse cx="48" cy="85" rx="31" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <!-- Coral & Cream Striped Tee Underneath -->
          <path d="M30 18 L12 38 L22 48 L30 40 L30 76 L66 76 L66 40 L74 48 L84 38 L66 18 Z" fill="url(#fm-pal-cream)" ${B}/>
          <path d="M21 31 L75 31 M16 40 L80 40" stroke="url(#fm-pal-coral)" stroke-width="4.5"/>
          <!-- Stitched Ocean Denim Overalls -->
          <path d="M33 21 L41 21 L41 42 L55 42 L55 21 L63 21 L65 48 L70 80 L53 80 L51 64 L45 64 L43 80 L26 80 L31 48 Z" fill="url(#fm-pal-blue)" ${B}/>
          <!-- Brass Overall Buttons & Chest Pocket -->
          <circle cx="37" cy="40" r="4" fill="url(#fm-pal-gold)" ${BF}/>
          <circle cx="59" cy="40" r="4" fill="url(#fm-pal-gold)" ${BF}/>
          <rect x="38" y="48" width="20" height="14" rx="4" fill="#1C71B8" ${BM}/>
          <path d="M39 51 L57 51" stroke="#FFF2C4" stroke-width="1.8" stroke-dasharray="3 3"/>
        `);
      case 'outfit_hoodie':
        return wrapSvg96(`
          <ellipse cx="48" cy="85" rx="31" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <path d="M30 22 C30 12 66 12 66 22 Z" fill="url(#fm-pal-teal-deep)" ${BM}/>
          <path d="M30 20 L11 44 L22 54 L30 45 L30 81 L66 81 L66 45 L74 54 L85 44 L66 20 Z" fill="url(#fm-pal-turquoise)" ${B}/>
          <path d="M42 23 L42 42 M54 23 L54 42" stroke="#FFFFFF" stroke-width="3.2"/>
          <circle cx="42" cy="43" r="2.6" fill="url(#fm-pal-gold)"/>
          <circle cx="54" cy="43" r="2.6" fill="url(#fm-pal-gold)"/>
          <path d="M34 55 L62 55 L65 72 L31 72 Z" fill="url(#fm-pal-teal-deep)" ${BM}/>
        `);
      case 'outfit_sparobe':
        return wrapSvg96(`
          <ellipse cx="48" cy="85" rx="32" ry="6.5" fill="rgba(46,24,12,0.18)"/>
          <path d="M30 18 L10 42 L22 53 L30 44 L28 82 L68 82 L66 44 L74 53 L86 42 L66 18 Z" fill="url(#fm-pal-cream)" ${B}/>
          <path d="M33 19 L48 47 L63 19" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M33 19 L48 47 L63 19" stroke="${INK}" stroke-width="2"/>
          <rect x="27" y="51" width="42" height="9" rx="4.5" fill="url(#fm-pal-turquoise)" ${BM}/>
          <circle cx="48" cy="55.5" r="5" fill="url(#fm-pal-gold)" ${BF}/>
          ${sparkle(78, 22, 6.5)}
        `);

      // ==================== EYEWEAR (96×96 Boutique Detail) ====================
      case 'eye_none':
        return wrapSvg96(`
          <circle cx="32" cy="52" r="11" fill="${INK}"/><circle cx="29" cy="48" r="4" fill="#FFF"/>
          <circle cx="64" cy="52" r="11" fill="${INK}"/><circle cx="61" cy="48" r="4" fill="#FFF"/>
          <ellipse cx="32" cy="31" rx="11" ry="5.5" transform="rotate(-12 32 31)" fill="#FFBA6B"/>
          <ellipse cx="64" cy="31" rx="11" ry="5.5" transform="rotate(12 64 31)" fill="#FFBA6B"/>
        `);
      case 'eye_round':
        return wrapSvg96(`
          <circle cx="29" cy="50" r="17" fill="rgba(138,240,242,0.42)" stroke="url(#fm-pal-gold)" stroke-width="5.5"/>
          <circle cx="67" cy="50" r="17" fill="rgba(138,240,242,0.42)" stroke="url(#fm-pal-gold)" stroke-width="5.5"/>
          <path d="M46 49 Q48 44 50 49" stroke="url(#fm-pal-gold)" stroke-width="5"/>
          <path d="M19 42 L29 36 M57 42 L67 36" stroke="rgba(255,255,255,0.85)" stroke-width="3.5"/>
        `);
      case 'eye_hearts':
        return wrapSvg96(`
          <path d="M29 69 C12 57 9 41 20 36 C25.5 34 29 39 29 42 C29 39 32.5 34 38 36 C49 41 46 57 29 69 Z" fill="url(#fm-pal-berry)" ${B}/>
          <path d="M67 69 C50 57 47 41 58 36 C63.5 34 67 39 67 42 C67 39 70.5 34 76 36 C87 41 84 57 67 69 Z" fill="url(#fm-pal-berry)" ${B}/>
          <line x1="44" y1="48" x2="52" y2="48" stroke="url(#fm-pal-gold)" stroke-width="5"/>
          ${glossDot(21, 45, 5, 2.2, -30)}${glossDot(59, 45, 5, 2.2, -30)}
        `);
      case 'eye_aviators':
        return wrapSvg96(`
          <line x1="14" y1="36" x2="82" y2="36" stroke="url(#fm-pal-gold)" stroke-width="4.5"/>
          <path d="M13 38 L44 38 C45 58 36 69 25 68 C14 67 10 53 13 38 Z" fill="url(#fm-pal-turquoise)" stroke="url(#fm-pal-gold)" stroke-width="4.5"/>
          <path d="M83 38 L52 38 C51 58 60 69 71 68 C82 67 86 53 83 38 Z" fill="url(#fm-pal-turquoise)" stroke="url(#fm-pal-gold)" stroke-width="4.5"/>
          <path d="M17 58 L38 41 M56 58 L77 41" stroke="rgba(255,255,255,0.75)" stroke-width="4"/>
          ${sparkle(79, 26, 6)}
        `);
      case 'eye_stars':
        return wrapSvg96(`
          <polygon points="28,26 34,40 48,40 37,49 41,64 28,55 15,64 19,49 8,40 22,40" fill="url(#fm-pal-gold)" ${B}/>
          <polygon points="68,26 74,40 88,40 77,49 81,64 68,55 55,64 59,49 48,40 62,40" fill="url(#fm-pal-gold)" ${B}/>
          <polygon points="28,34 31,42 39,42 33,47 35,55 28,50 21,55 23,47 17,42 25,42" fill="url(#fm-pal-lavender)"/>
          <polygon points="68,34 71,42 79,42 73,47 75,55 68,50 61,55 63,47 57,42 65,42" fill="url(#fm-pal-lavender)"/>
          ${sparkle(48, 22, 6.5)}
        `);

      // ==================== DOG HOUSES (96×96 Boutique Detail) ====================
      case 'house_starter':
        return wrapSvg96(`
          <ellipse cx="48" cy="83" rx="35" ry="7" fill="rgba(46,24,12,0.18)"/>
          <rect x="20" y="42" width="56" height="40" rx="6" fill="url(#fm-pal-wood)" ${B}/>
          <path d="M22 55 L74 55 M22 68 L74 68" stroke="#915421" stroke-width="1.8" opacity="0.5"/>
          <polygon points="10,45 48,13 86,45" fill="url(#fm-pal-coral)" ${B}/>
          <path d="M35 82 L35 58 C35 48 61 48 61 58 L61 82 Z" fill="#462817" ${BM}/>
          <circle cx="48" cy="33" r="6" fill="url(#fm-pal-cream)" ${BM}/>
        `);
      case 'house_cottage':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="36" ry="7" fill="rgba(46,24,12,0.18)"/>
          <rect x="64" y="16" width="12" height="24" rx="3" fill="url(#fm-pal-coral)" ${BM}/>
          <rect x="19" y="43" width="58" height="39" rx="7" fill="url(#fm-pal-cream)" ${B}/>
          <polygon points="9,46 48,14 87,46" fill="url(#fm-pal-turquoise)" ${B}/>
          <path d="M36 82 L36 59 C36 49 60 49 60 59 L60 82 Z" fill="#462817" ${BM}/>
          <rect x="23" y="55" width="11" height="11" rx="2.5" fill="url(#fm-pal-sky)" ${BF}/>
          <circle cx="26" cy="67" r="3" fill="url(#fm-pal-berry)"/><circle cx="31" cy="67" r="3" fill="url(#fm-pal-gold)"/>
        `);
      case 'house_tent':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="38" ry="7" fill="rgba(26,52,24,0.2)"/>
          <polygon points="48,15 11,81 85,81" fill="url(#fm-pal-cream)" ${B}/>
          <polygon points="48,15 26,81 40,81" fill="url(#fm-pal-coral)"/>
          <polygon points="48,15 56,81 70,81" fill="url(#fm-pal-coral)"/>
          <polygon points="48,15 11,81 85,81" fill="none" ${B}/>
          <polygon points="48,43 32,81 64,81" fill="#3B2214" ${BM}/>
          <line x1="48" y1="6" x2="48" y2="16" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
          <polygon points="48,6 64,11 48,16" fill="url(#fm-pal-gold)" ${BF}/>
          ${sparkle(20, 22, 6)}
        `);
      case 'house_bungalow':
        return wrapSvg96(`
          <ellipse cx="48" cy="84" rx="36" ry="7" fill="rgba(18,74,82,0.2)"/>
          <rect x="20" y="45" width="56" height="37" rx="6" fill="url(#fm-pal-turquoise)" ${B}/>
          <path d="M9 49 C20 19 76 19 87 49 Q73 57 60 49 Q48 57 36 49 Q23 57 9 49 Z" fill="url(#fm-pal-gold)" ${B}/>
          <path d="M36 82 L36 60 C36 51 60 51 60 60 L60 82 Z" fill="#462817" ${BM}/>
          <ellipse cx="75" cy="64" rx="6" ry="18" transform="rotate(14 75 64)" fill="url(#fm-pal-berry)" ${BM}/>
        `);
      case 'house_castle':
        return wrapSvg96(`
          <ellipse cx="48" cy="85" rx="38" ry="7" fill="rgba(46,24,12,0.2)"/>
          <rect x="14" y="34" width="18" height="48" rx="3" fill="url(#fm-pal-cream)" ${BM}/>
          <rect x="64" y="34" width="18" height="48" rx="3" fill="url(#fm-pal-cream)" ${BM}/>
          <polygon points="11,36 23,12 35,36" fill="url(#fm-pal-berry)" ${BM}/>
          <polygon points="61,36 73,12 85,36" fill="url(#fm-pal-berry)" ${BM}/>
          <rect x="29" y="44" width="38" height="38" fill="url(#fm-pal-cream)" ${BM}/>
          <path d="M38 82 L38 61 C38 52 58 52 58 61 L58 82 Z" fill="url(#fm-pal-turquoise)" ${BM}/>
          <circle cx="48" cy="50" r="5" fill="url(#fm-pal-gold)" ${BF}/>
          ${sparkle(48, 18, 7)}
        `);

      // ==================== BEDS (96×96 Glamorous Boutique Detail) ====================
      case 'bed_patchwork':
        return wrapSvg96(`
          <ellipse cx="48" cy="74" rx="38" ry="11" fill="rgba(22,52,46,0.2)"/>
          <ellipse cx="48" cy="54" rx="39" ry="23" fill="url(#fm-pal-turquoise)" ${B}/>
          <ellipse cx="48" cy="53" rx="34" ry="19" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="6 4"/>
          <ellipse cx="48" cy="51" rx="26" ry="14" fill="url(#fm-pal-cream)" ${BM}/>
          <path d="M31 51 L65 51 M38 40 L38 62 M58 40 L58 62" stroke="url(#fm-pal-coral)" stroke-width="2" opacity="0.55"/>
          <circle cx="22" cy="58" r="3.8" fill="url(#fm-pal-gold)" ${BF}/>
          <circle cx="74" cy="58" r="3.8" fill="url(#fm-pal-gold)" ${BF}/>
          <circle cx="48" cy="71" r="4.2" fill="url(#fm-pal-coral)" ${BF}/>
        `);
      case 'bed_donut':
        return wrapSvg96(`
          <ellipse cx="48" cy="75" rx="38" ry="11" fill="rgba(46,24,12,0.18)"/>
          <circle cx="23" cy="52" r="15" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="73" cy="52" r="15" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="34" cy="39" r="16" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="62" cy="39" r="16" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="48" cy="35" r="17" fill="#FFFFFF" ${B}/>
          <ellipse cx="48" cy="58" rx="38" ry="18" fill="url(#fm-pal-sherpa)" ${B}/>
          <ellipse cx="48" cy="55" rx="25" ry="11.5" fill="url(#fm-pal-rose-soft)" ${BM}/>
          <circle cx="48" cy="72" r="4.6" fill="url(#fm-pal-gold)" ${BF}/>
          ${sparkle(78, 25, 6)}
        `);
      case 'bed_plaid':
        return wrapSvg96(`
          <ellipse cx="48" cy="77" rx="39" ry="10" fill="rgba(46,24,12,0.2)"/>
          <rect x="11" y="29" width="74" height="43" rx="18" fill="url(#fm-pal-coral)" ${B}/>
          <path d="M28 30 L28 71 M48 30 L48 71 M68 30 L68 71 M13 51 L83 51" stroke="#FFE68F" stroke-width="3" opacity="0.65"/>
          <rect x="21" y="39" width="54" height="24" rx="10" fill="url(#fm-pal-cream)" ${BM}/>
          <ellipse cx="17" cy="54" rx="9" ry="15" fill="#C43825" ${B}/>
          <ellipse cx="79" cy="54" rx="9" ry="15" fill="#C43825" ${B}/>
          <path d="M23 70 L73 70" stroke="url(#fm-pal-gold)" stroke-width="3.6"/>
        `);
      case 'bed_velvet':
        return wrapSvg96(`
          <ellipse cx="48" cy="79" rx="40" ry="10" fill="rgba(46,14,24,0.26)"/>
          <circle cx="22" cy="76" r="5.5" fill="url(#fm-pal-gold)" ${BF}/>
          <circle cx="74" cy="76" r="5.5" fill="url(#fm-pal-gold)" ${BF}/>
          <path d="M16 54 C14 28 30 22 40 28 C44 18 52 18 56 28 C66 22 82 28 80 54 Z" fill="url(#fm-pal-velvet-royal)" ${B}/>
          <path d="M20 49 C19 32 31 28 40 32 C44 24 52 24 56 32 C65 28 77 32 76 49" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.4"/>
          <ellipse cx="48" cy="59" rx="39" ry="17" fill="url(#fm-pal-velvet-royal)" ${B}/>
          <ellipse cx="48" cy="59" rx="35" ry="14" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.4"/>
          <circle cx="11" cy="63" r="5" fill="url(#fm-pal-gold-rad)" ${BF}/>
          <circle cx="85" cy="63" r="5" fill="url(#fm-pal-gold-rad)" ${BF}/>
          ${sparkle(48, 13, 7)}
        `);

      // ==================== RUGS (96×96 Glamorous Boutique Detail) ====================
      case 'rug_woven':
        return wrapSvg96(`
          <ellipse cx="48" cy="72" rx="40" ry="12" fill="rgba(46,24,12,0.18)"/>
          <path d="M6 48 L15 48 M6 55 L15 55 M81 48 L90 48 M81 55 L90 55" stroke="#FFF4D0" stroke-width="3.6"/>
          <ellipse cx="48" cy="52" rx="39" ry="23" fill="url(#fm-pal-biscuit)" ${B}/>
          <ellipse cx="48" cy="52" rx="31" ry="17.5" fill="none" stroke="url(#fm-pal-turquoise)" stroke-width="6"/>
          <ellipse cx="48" cy="52" rx="31" ry="17.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="4 5"/>
          <ellipse cx="48" cy="52" rx="22" ry="12" fill="none" stroke="#B56E22" stroke-width="2.2" stroke-dasharray="5 4"/>
        `);
      case 'rug_daisy':
        return wrapSvg96(`
          <circle cx="48" cy="50" r="38" fill="url(#fm-pal-sage)" ${B}/>
          <circle cx="48" cy="25" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="48" cy="75" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="23" cy="50" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="73" cy="50" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="30" cy="32" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="66" cy="32" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="30" cy="68" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="66" cy="68" r="11" fill="url(#fm-pal-pearl)" ${BM}/>
          <circle cx="48" cy="50" r="16" fill="url(#fm-pal-gold-rad)" ${B}/>
          <circle cx="48" cy="50" r="11" fill="none" stroke="#FFF8D0" stroke-width="2" stroke-dasharray="4 3"/>
        `);
      case 'rug_paw':
        return wrapSvg96(`
          <circle cx="22" cy="36" r="12" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="39" cy="24" r="12.5" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="57" cy="24" r="12.5" fill="url(#fm-pal-sherpa)" ${B}/>
          <circle cx="74" cy="36" r="12" fill="url(#fm-pal-sherpa)" ${B}/>
          <ellipse cx="48" cy="58" rx="35" ry="24" fill="url(#fm-pal-sherpa)" ${B}/>
          <ellipse cx="48" cy="58" rx="28" ry="18" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.4" stroke-dasharray="5 4"/>
          <circle cx="22" cy="36" r="6.5" fill="url(#fm-pal-berry)"/>
          <circle cx="39" cy="24" r="6.5" fill="url(#fm-pal-berry)"/>
          <circle cx="57" cy="24" r="6.5" fill="url(#fm-pal-berry)"/>
          <circle cx="74" cy="36" r="6.5" fill="url(#fm-pal-berry)"/>
          <ellipse cx="48" cy="60" rx="18" ry="12" fill="url(#fm-pal-coral)" ${BM}/>
        `);
      case 'rug_starlight':
        return wrapSvg96(`
          <path d="M5 42 L14 42 M4 50 L14 50 M5 58 L14 58 M82 42 L91 42 M82 50 L92 50 M82 58 L91 58" stroke="url(#fm-pal-gold)" stroke-width="3.6"/>
          <rect x="12" y="25" width="72" height="50" rx="16" fill="url(#fm-pal-velvet-night)" ${B}/>
          <rect x="19" y="32" width="58" height="36" rx="11" fill="none" stroke="url(#fm-pal-gold)" stroke-width="3"/>
          <rect x="24" y="37" width="48" height="26" rx="8" fill="none" stroke="#FFF4B8" stroke-width="1.5" stroke-dasharray="4 4"/>
          ${sparkle(48, 50, 11, '#FFE68F')}${sparkle(29, 43, 5, '#FFF8D0')}${sparkle(67, 57, 5, '#FFF8D0')}
        `);

      // ==================== YARDS (96×96 Boutique Detail) ====================
      case 'yard_daisies':
        return wrapSvg96(`
          <ellipse cx="48" cy="72" rx="36" ry="12" fill="url(#fm-pal-grass)" ${BM}/>
          <path d="M33 70 L33 44 M63 70 L63 48" stroke="#1E8C49" stroke-width="4.5"/>
          <circle cx="33" cy="37" r="12" fill="#FFFFFF" ${BM}/><circle cx="33" cy="37" r="5" fill="url(#fm-pal-gold)"/>
          <circle cx="63" cy="42" r="10.5" fill="#FFFFFF" ${BM}/><circle cx="63" cy="42" r="4.5" fill="url(#fm-pal-coral)"/>
        `);
      case 'yard_garden':
        return wrapSvg96(`
          <ellipse cx="48" cy="76" rx="34" ry="9" fill="url(#fm-pal-grass)" ${BM}/>
          <path d="M28 74 L28 42 M48 74 L48 34 M68 74 L68 42" stroke="#1E8C49" stroke-width="4.8"/>
          <circle cx="28" cy="36" r="12" fill="url(#fm-pal-berry)" ${BM}/>
          <circle cx="48" cy="26" r="13.5" fill="url(#fm-pal-gold)" ${BM}/>
          <circle cx="68" cy="36" r="12" fill="url(#fm-pal-coral)" ${BM}/>
        `);
      case 'yard_sandbox':
        return wrapSvg96(`
          <path d="M10 24 Q48 44 86 24" ${B}/>
          <polygon points="18,29 35,34 26,49" fill="url(#fm-pal-coral)" ${BM}/>
          <polygon points="40,36 56,36 48,52" fill="url(#fm-pal-gold)" ${BM}/>
          <polygon points="61,34 78,29 70,49" fill="url(#fm-pal-turquoise)" ${BM}/>
          <circle cx="48" cy="69" r="15" fill="url(#fm-pal-lime)" ${B}/>
          <path d="M39 60 Q48 69 39 78" stroke="#FFFFFF" stroke-width="2.6"/>
        `);
      case 'yard_lanterns':
        return wrapSvg96(`
          <rect x="10" y="14" width="76" height="68" rx="16" fill="url(#fm-pal-velvet-night)" ${BM}/>
          <path d="M12 34 Q48 54 84 34" stroke="#FFF2C4" stroke-width="2.4"/>
          <circle cx="26" cy="41" r="10" fill="#FFE68F" opacity="0.38"/><circle cx="26" cy="41" r="6" fill="url(#fm-pal-gold)" ${BF}/>
          <circle cx="48" cy="47" r="12" fill="#FFE68F" opacity="0.45"/><circle cx="48" cy="47" r="7" fill="#FFF9D0" ${BF}/>
          <circle cx="70" cy="41" r="10" fill="#FFE68F" opacity="0.38"/><circle cx="70" cy="41" r="6" fill="url(#fm-pal-gold)" ${BF}/>
          ${sparkle(48, 25, 6.5)}
        `);
      case 'yard_campfire':
        return wrapSvg96(`
          <ellipse cx="48" cy="76" rx="34" ry="9" fill="rgba(46,24,12,0.2)"/>
          <rect x="18" y="65" width="60" height="14" rx="7" fill="url(#fm-pal-wood)" ${B}/>
          <path d="M48 15 C70 38 71 65 48 68 C25 65 26 38 48 15 Z" fill="url(#fm-pal-coral)" ${B}/>
          <path d="M48 35 C59 47 59 64 48 66 C37 64 37 47 48 35 Z" fill="url(#fm-pal-gold)"/>
          ${sparkle(75, 24, 6)}
        `);
      default:
        return getUiIconSvg('sparkle');
    }
  });
}
