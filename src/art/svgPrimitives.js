/**
 * FarrahMerge — Shared Painterly 2.5D SVG <defs> Palette (Sunlit Coastal-Cozy + Rich Micro-Shading)
 * All SVG IDs are strictly prefixed with `fm-` to guarantee zero cross-SVG ID collisions.
 */

const svgCache = new Map();

/**
 * Memoize generated SVG markup by key.
 * @param {string} key
 * @param {() => string} builder
 * @returns {string}
 */
export function cachedSvg(key, builder) {
  let hit = svgCache.get(key);
  if (hit === undefined) {
    hit = builder();
    svgCache.set(key, hit);
  }
  return hit;
}

/**
 * Inject the global shared painterly 2.5D <defs> palette into #svg-global-defs once on boot.
 */
export function mountGlobalSvgDefs() {
  const host = document.getElementById('svg-global-defs');
  if (!host) return;
  host.innerHTML = `<defs>
    <!-- Metallic & Glossy Fruit/Candy Gradients -->
    <linearGradient id="fm-pal-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF8C4"/>
      <stop offset="28%" stop-color="#FFD954"/>
      <stop offset="70%" stop-color="#F5A623"/>
      <stop offset="100%" stop-color="#BC6A0C"/>
    </linearGradient>
    <radialGradient id="fm-pal-gold-rad" cx="34%" cy="26%" r="74%">
      <stop offset="0%" stop-color="#FFFCE0"/>
      <stop offset="42%" stop-color="#FFD34E"/>
      <stop offset="82%" stop-color="#E89318"/>
      <stop offset="100%" stop-color="#B06208"/>
    </radialGradient>
    <linearGradient id="fm-pal-silver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="45%" stop-color="#D7E6EE"/>
      <stop offset="100%" stop-color="#8AA6B8"/>
    </linearGradient>
    <linearGradient id="fm-pal-coral" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFB09D"/>
      <stop offset="42%" stop-color="#FF6B57"/>
      <stop offset="85%" stop-color="#E04330"/>
      <stop offset="100%" stop-color="#B22B1B"/>
    </linearGradient>
    <linearGradient id="fm-pal-terracotta" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFB688"/>
      <stop offset="45%" stop-color="#F07444"/>
      <stop offset="100%" stop-color="#B8441E"/>
    </linearGradient>
    <linearGradient id="fm-pal-turquoise" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9BF7F8"/>
      <stop offset="42%" stop-color="#26C9CE"/>
      <stop offset="85%" stop-color="#11929B"/>
      <stop offset="100%" stop-color="#096870"/>
    </linearGradient>
    <linearGradient id="fm-pal-teal-deep" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4AD4D9"/>
      <stop offset="55%" stop-color="#168D96"/>
      <stop offset="100%" stop-color="#0B5962"/>
    </linearGradient>
    <linearGradient id="fm-pal-sage" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9CF2B1"/>
      <stop offset="46%" stop-color="#3FC26D"/>
      <stop offset="100%" stop-color="#1C8544"/>
    </linearGradient>
    <radialGradient id="fm-pal-lime" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#F4FFA6"/>
      <stop offset="45%" stop-color="#C0EE3B"/>
      <stop offset="85%" stop-color="#84BD18"/>
      <stop offset="100%" stop-color="#5B8C0D"/>
    </radialGradient>
    <linearGradient id="fm-pal-berry" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFB0C4"/>
      <stop offset="46%" stop-color="#F2577D"/>
      <stop offset="100%" stop-color="#B0244A"/>
    </linearGradient>
    <linearGradient id="fm-pal-rose-soft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF0F4"/>
      <stop offset="55%" stop-color="#FFC6D4"/>
      <stop offset="100%" stop-color="#EB94AB"/>
    </linearGradient>
    <linearGradient id="fm-pal-lavender" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7D4FF"/>
      <stop offset="48%" stop-color="#A67CEB"/>
      <stop offset="100%" stop-color="#6B3FB8"/>
    </linearGradient>
    <linearGradient id="fm-pal-blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B0E8FF"/>
      <stop offset="45%" stop-color="#3CA8E8"/>
      <stop offset="85%" stop-color="#1E7AC2"/>
      <stop offset="100%" stop-color="#12558F"/>
    </linearGradient>
    <linearGradient id="fm-pal-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6DD5F5"/>
      <stop offset="100%" stop-color="#D9F6FF"/>
    </linearGradient>
    <linearGradient id="fm-pal-twilight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#29366E"/>
      <stop offset="60%" stop-color="#5B5D9E"/>
      <stop offset="100%" stop-color="#F08A7B"/>
    </linearGradient>
    <linearGradient id="fm-pal-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7C992"/>
      <stop offset="48%" stop-color="#D4914E"/>
      <stop offset="100%" stop-color="#915421"/>
    </linearGradient>
    <linearGradient id="fm-pal-leather" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DF9A5D"/>
      <stop offset="50%" stop-color="#A8612C"/>
      <stop offset="100%" stop-color="#6F3914"/>
    </linearGradient>
    <linearGradient id="fm-pal-biscuit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFEAB8"/>
      <stop offset="50%" stop-color="#EBA958"/>
      <stop offset="100%" stop-color="#B56E22"/>
    </linearGradient>
    <linearGradient id="fm-pal-honey" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF5C4"/>
      <stop offset="45%" stop-color="#FBC74A"/>
      <stop offset="100%" stop-color="#D68616"/>
    </linearGradient>
    <linearGradient id="fm-pal-choco" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D18854"/>
      <stop offset="48%" stop-color="#8F5129"/>
      <stop offset="100%" stop-color="#542910"/>
    </linearGradient>
    <linearGradient id="fm-pal-cream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="62%" stop-color="#FFF5E4"/>
      <stop offset="100%" stop-color="#E5CCA8"/>
    </linearGradient>
    <radialGradient id="fm-pal-pearl" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="58%" stop-color="#F8FBFF"/>
      <stop offset="100%" stop-color="#DCE6F2"/>
    </radialGradient>
    <linearGradient id="fm-pal-velvet-royal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FF7EA3"/>
      <stop offset="45%" stop-color="#D63262"/>
      <stop offset="100%" stop-color="#87143A"/>
    </linearGradient>
    <linearGradient id="fm-pal-velvet-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3B4D8C"/>
      <stop offset="50%" stop-color="#222F63"/>
      <stop offset="100%" stop-color="#131B3D"/>
    </linearGradient>
    <linearGradient id="fm-pal-sherpa" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="60%" stop-color="#FFF9F2"/>
      <stop offset="100%" stop-color="#F2DFCA"/>
    </linearGradient>
    <linearGradient id="fm-pal-foam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="65%" stop-color="#EFFBFF"/>
      <stop offset="100%" stop-color="#C7ECF7"/>
    </linearGradient>
    <linearGradient id="fm-pal-terry" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A8F5F3"/>
      <stop offset="50%" stop-color="#45CDD0"/>
      <stop offset="100%" stop-color="#19939B"/>
    </linearGradient>
    <linearGradient id="fm-pal-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#89E07B"/>
      <stop offset="100%" stop-color="#48A84E"/>
    </linearGradient>
    <linearGradient id="fm-pal-corgi-tan" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFCA85"/>
      <stop offset="52%" stop-color="#F29B4B"/>
      <stop offset="100%" stop-color="#C96D24"/>
    </linearGradient>
    <linearGradient id="fm-pal-corgi-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#53494A"/>
      <stop offset="48%" stop-color="#2F2829"/>
      <stop offset="100%" stop-color="#191415"/>
    </linearGradient>
    <linearGradient id="fm-pal-blonde" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF0A8"/>
      <stop offset="55%" stop-color="#F5CA5B"/>
      <stop offset="100%" stop-color="#D49B2A"/>
    </linearGradient>
    <linearGradient id="fm-pal-box" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F8D5A8"/>
      <stop offset="55%" stop-color="#D9A066"/>
      <stop offset="100%" stop-color="#A36936"/>
    </linearGradient>

    <!-- Pixar/3D-Animation Cylindrical Soft-Lit Garment Gradients (for Full-Body Lily) -->
    <linearGradient id="fm-3d-ivory" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#EAE0D2"/>
      <stop offset="30%" stop-color="#FFFDF8"/>
      <stop offset="72%" stop-color="#F3EAE0"/>
      <stop offset="100%" stop-color="#D5C8B8"/>
    </linearGradient>
    <linearGradient id="fm-3d-coral" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#D95745"/>
      <stop offset="32%" stop-color="#FF8C78"/>
      <stop offset="70%" stop-color="#EE6450"/>
      <stop offset="100%" stop-color="#BD3D2D"/>
    </linearGradient>
    <linearGradient id="fm-3d-berry" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#9E2748"/>
      <stop offset="32%" stop-color="#E86284"/>
      <stop offset="70%" stop-color="#C83C62"/>
      <stop offset="100%" stop-color="#871B3A"/>
    </linearGradient>
    <linearGradient id="fm-3d-turq" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#14868E"/>
      <stop offset="32%" stop-color="#56DFE2"/>
      <stop offset="72%" stop-color="#22B6BD"/>
      <stop offset="100%" stop-color="#0E6C73"/>
    </linearGradient>
    <linearGradient id="fm-3d-navy" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#172A44"/>
      <stop offset="34%" stop-color="#355682"/>
      <stop offset="72%" stop-color="#223B5C"/>
      <stop offset="100%" stop-color="#112036"/>
    </linearGradient>
    <linearGradient id="fm-3d-denim" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#2F5B8C"/>
      <stop offset="34%" stop-color="#699ED4"/>
      <stop offset="72%" stop-color="#4578B0"/>
      <stop offset="100%" stop-color="#254A75"/>
    </linearGradient>
    <linearGradient id="fm-3d-khaki" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#A68B6B"/>
      <stop offset="34%" stop-color="#DFC8A8"/>
      <stop offset="72%" stop-color="#C4AA88"/>
      <stop offset="100%" stop-color="#8F7556"/>
    </linearGradient>
    <linearGradient id="fm-3d-gold" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#D48B14"/>
      <stop offset="34%" stop-color="#FFE678"/>
      <stop offset="72%" stop-color="#F5B82E"/>
      <stop offset="100%" stop-color="#B8710A"/>
    </linearGradient>
    <linearGradient id="fm-3d-midnight" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#1A1833"/>
      <stop offset="34%" stop-color="#4A4278"/>
      <stop offset="72%" stop-color="#2B2652"/>
      <stop offset="100%" stop-color="#131126"/>
    </linearGradient>
    <linearGradient id="fm-3d-leather" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#5E351B"/>
      <stop offset="35%" stop-color="#A6683C"/>
      <stop offset="72%" stop-color="#7D4825"/>
      <stop offset="100%" stop-color="#4A2712"/>
    </linearGradient>
    <linearGradient id="fm-3d-volume" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(60,32,16,0.16)"/>
      <stop offset="28%" stop-color="rgba(255,255,255,0.14)"/>
      <stop offset="68%" stop-color="rgba(0,0,0,0)"/>
      <stop offset="100%" stop-color="rgba(52,28,14,0.22)"/>
    </linearGradient>

    <!-- Haute Couture 3D Metallic, Jewel & Velvet Gradients -->
    <linearGradient id="fm-3d-rosegold" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#C97B72"/>
      <stop offset="30%" stop-color="#FFE1D8"/>
      <stop offset="62%" stop-color="#EDA296"/>
      <stop offset="100%" stop-color="#A6554C"/>
    </linearGradient>
    <linearGradient id="fm-3d-emerald" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#0E5E42"/>
      <stop offset="34%" stop-color="#36C78A"/>
      <stop offset="72%" stop-color="#198F62"/>
      <stop offset="100%" stop-color="#09422E"/>
    </linearGradient>
    <linearGradient id="fm-3d-champagne" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#D6BD94"/>
      <stop offset="32%" stop-color="#FFF9EB"/>
      <stop offset="68%" stop-color="#F0DCBA"/>
      <stop offset="100%" stop-color="#B89B6E"/>
    </linearGradient>
    <linearGradient id="fm-3d-crimson" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#7D1224"/>
      <stop offset="34%" stop-color="#E63956"/>
      <stop offset="72%" stop-color="#B51B36"/>
      <stop offset="100%" stop-color="#5C0A18"/>
    </linearGradient>
    <linearGradient id="fm-3d-plum" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#4A1F66"/>
      <stop offset="34%" stop-color="#9B5FD1"/>
      <stop offset="72%" stop-color="#6F359E"/>
      <stop offset="100%" stop-color="#32114A"/>
    </linearGradient>
    <linearGradient id="fm-3d-blackleather" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#1A1A22"/>
      <stop offset="28%" stop-color="#4B4C5C"/>
      <stop offset="56%" stop-color="#252630"/>
      <stop offset="100%" stop-color="#111117"/>
    </linearGradient>
    <linearGradient id="fm-3d-blush" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#E6A1B4"/>
      <stop offset="34%" stop-color="#FFE8F0"/>
      <stop offset="72%" stop-color="#F7C3D3"/>
      <stop offset="100%" stop-color="#CC7D94"/>
    </linearGradient>
    <linearGradient id="fm-3d-sky" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#4A9AD4"/>
      <stop offset="34%" stop-color="#B8E7FF"/>
      <stop offset="72%" stop-color="#76C2F5"/>
      <stop offset="100%" stop-color="#3078B0"/>
    </linearGradient>
    <linearGradient id="fm-3d-espresso" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#3D2214"/>
      <stop offset="34%" stop-color="#7D5138"/>
      <stop offset="72%" stop-color="#593522"/>
      <stop offset="100%" stop-color="#29150B"/>
    </linearGradient>
    <linearGradient id="fm-3d-shearling" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#E6D5BE"/>
      <stop offset="35%" stop-color="#FFFDF7"/>
      <stop offset="75%" stop-color="#F2E4CE"/>
      <stop offset="100%" stop-color="#D1BCA0"/>
    </linearGradient>
    <linearGradient id="fm-3d-lavender" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#9A78D9"/>
      <stop offset="34%" stop-color="#EADFFF"/>
      <stop offset="72%" stop-color="#C3A6F5"/>
      <stop offset="100%" stop-color="#7A56B8"/>
    </linearGradient>
    <linearGradient id="fm-3d-silver" x1="0" y1="0" x2="1" y2="0.2">
      <stop offset="0%" stop-color="#9BB0C2"/>
      <stop offset="30%" stop-color="#FFFFFF"/>
      <stop offset="65%" stop-color="#D4E4F0"/>
      <stop offset="100%" stop-color="#7A92A6"/>
    </linearGradient>

    <!-- Luxury Woven Fabric Patterns (zero inline SVG id collisions) -->
    <pattern id="fm-pat-tweed" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 3 H12 M0 9 H12" stroke="rgba(255,244,214,0.45)" stroke-width="1.6"/>
      <path d="M3 0 V12 M9 0 V12" stroke="rgba(74,42,24,0.28)" stroke-width="1.4"/>
      <circle cx="6" cy="6" r="1.2" fill="#FFE68F" opacity="0.72"/>
    </pattern>
    <pattern id="fm-pat-gingham" width="14" height="14" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="rgba(255,255,255,0.45)"/>
      <rect x="7" y="7" width="7" height="7" fill="rgba(255,255,255,0.22)"/>
      <rect x="7" y="0" width="7" height="7" fill="rgba(190,42,32,0.22)"/>
    </pattern>
    <pattern id="fm-pat-lace" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="rgba(255,255,255,0.62)" stroke-width="1.1"/>
      <circle cx="7" cy="7" r="1.5" fill="rgba(255,255,255,0.75)"/>
      <circle cx="0" cy="0" r="2" fill="rgba(255,255,255,0.45)"/>
      <circle cx="14" cy="14" r="2" fill="rgba(255,255,255,0.45)"/>
    </pattern>
    <pattern id="fm-pat-sequin" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.8" fill="rgba(255,252,224,0.58)"/>
      <circle cx="8" cy="8" r="1.5" fill="rgba(255,220,170,0.45)"/>
    </pattern>
    <pattern id="fm-pat-plaid" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M0 4 H16 M4 0 V16" stroke="rgba(34,20,18,0.34)" stroke-width="2.6"/>
      <path d="M0 11 H16 M11 0 V16" stroke="rgba(255,244,210,0.38)" stroke-width="1.5"/>
    </pattern>
    <pattern id="fm-pat-fairisle" width="16" height="16" patternUnits="userSpaceOnUse">
      <polygon points="8,2 14,8 8,14 2,8" fill="none" stroke="rgba(255,248,224,0.65)" stroke-width="1.6"/>
      <circle cx="8" cy="8" r="1.8" fill="#FFD954" opacity="0.85"/>
    </pattern>
    <pattern id="fm-pat-checker" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="rgba(255,255,255,0.82)"/>
      <rect x="6" y="6" width="6" height="6" fill="rgba(255,255,255,0.82)"/>
    </pattern>
  </defs>`;
}

export const INK = '#3B2214';

/**
 * Wrap inner SVG shapes inside a crisp viewBox (defaults to 64×64 for compact UI icons).
 * @param {string} inner
 * @param {string} [viewBox='0 0 64 64']
 * @returns {string}
 */
export function wrapSvg(inner, viewBox = '0 0 64 64') {
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

/** High-resolution 96×96 painterly canvas wrapper for all merge items & producers */
export function wrapSvg96(inner) {
  return wrapSvg(inner, '0 0 96 96');
}

/** Rich warm ground shadow ellipse */
export function itemShadow(cx = 48, cy = 84, rx = 28, ry = 6.5) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(46,24,12,0.22)"/>`;
}

/** Glossy painterly specular highlight pill */
export function glossDot(cx, cy, rx = 6, ry = 2.8, rot = -25) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="rgba(255,255,255,0.72)"/>`;
}

/** Bright 4-point storybook sparkle */
export function sparkle(x, y, r = 6.5, fill = '#FFFAD0') {
  return `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
}
