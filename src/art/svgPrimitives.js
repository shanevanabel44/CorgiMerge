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
