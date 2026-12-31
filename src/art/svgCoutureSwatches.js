/**
 * FarrahMerge — High-Fashion 96×96 Couture Boutique Swatches (All 83 New Lily & Farrah Pieces!)
 * Uses global 3D gradients (`#fm-3d-*`), luxury fabric patterns (`#fm-pat-*`), and glossy highlights.
 * Zero internal SVG id= attributes. Zero system emojis.
 */

import { wrapSvg96, glossDot, sparkle, INK } from './svgPrimitives.js';
import { COUTURE_LILY_ITEMS } from '../data/couture.js';

const B = `stroke="${INK}" stroke-width="2.6"`;
const BM = `stroke="${INK}" stroke-width="2"`;
const BF = `stroke="${INK}" stroke-width="1.4"`;

const paint = (v) => (v && v.startsWith('fm-') ? `url(#${v})` : v || 'url(#fm-3d-ivory)');
const patOverlay = (d, pat) => (pat ? `<path d="${d}" fill="url(#${pat})"/>` : '');

const LILY_COUTURE_MAP = Object.fromEntries(COUTURE_LILY_ITEMS.map((item) => [item.id, item]));

function renderLilyCoutureSwatch(item) {
  const vis = item.vis;
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  const glint = item.rarity === 'royal' ? sparkle(79, 19, 6.5, '#FFF8D0') : item.rarity === 'rare' ? sparkle(79, 20, 5.2, '#FFF8D0') : '';

  switch (vis.sil) {
    // ==================== TOPS & DRESSES ====================
    case 'silk_blouse':
      return wrapSvg96(`
        <ellipse cx="48" cy="84" rx="30" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="M16 32 L33 18 L63 18 L80 32 L74 56 L66 52 L66 79 L30 79 L30 52 L22 56 Z" fill="${fill}" ${B}/>
        <path d="M36 20 Q48 31 60 20" stroke="${trim}" stroke-width="4.8" fill="none"/>
        <path d="M48 28 C37 22 35 35 45 34 L41 54 M48 28 C59 22 61 35 51 34 L55 54" stroke="${trim}" stroke-width="3.6" fill="none"/>
        <circle cx="48" cy="30" r="4.5" fill="${trim}"/>
        <circle cx="48" cy="58" r="2.8" fill="url(#fm-pal-pearl)"/>
        <circle cx="48" cy="69" r="2.8" fill="url(#fm-pal-pearl)"/>
        ${glint}
      `);

    case 'turtleneck':
      return wrapSvg96(`
        <ellipse cx="48" cy="84" rx="30" ry="6" fill="rgba(46,24,12,0.16)"/>
        <rect x="35" y="10" width="26" height="14" rx="5" fill="${fill}" ${B}/>
        <path d="M16 32 L33 20 L63 20 L80 32 L74 56 L66 52 L66 79 L30 79 L30 52 L22 56 Z" fill="${fill}" ${B}/>
        <path d="M31 38 L65 38 M31 50 L65 50 M31 62 L65 62 M31 73 L65 73" stroke="${trim}" stroke-width="4"/>
        <circle cx="33" cy="24" r="3" fill="url(#fm-3d-gold)"/><circle cx="40" cy="24" r="3" fill="url(#fm-3d-gold)"/>
      `);

    case 'corset_dress': {
      const d = 'M30 16 L40 16 Q48 30 56 16 L66 16 L64 46 L81 82 Q48 88 15 82 L32 46 Z';
      return wrapSvg96(`
        <ellipse cx="48" cy="85" rx="34" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <path d="M40 24 L38 45 M48 26 L48 46 M56 24 L58 45" stroke="rgba(255,255,255,0.55)" stroke-width="2"/>
        <rect x="31" y="44" width="34" height="7" rx="3" fill="${trim}" ${BF}/>
        <circle cx="48" cy="47.5" r="4" fill="url(#fm-pal-pearl)"/>
        <path d="M16 80 Q32 87 48 82 Q64 87 80 80" stroke="${trim}" stroke-width="4" fill="none"/>
        ${glint}
      `);
    }

    case 'sweater': {
      const d = 'M15 32 L32 18 L64 18 L81 32 L75 56 L66 52 L66 79 L30 79 L30 52 L21 56 Z';
      return wrapSvg96(`
        <ellipse cx="48" cy="84" rx="30" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <path d="M36 19 Q48 29 60 19" stroke="${trim}" stroke-width="5.5" fill="none"/>
        <rect x="29" y="71" width="38" height="9" rx="3.5" fill="${trim}" ${BF}/>
        ${glint}
      `);
    }

    case 'slip_dress':
      return wrapSvg96(`
        <ellipse cx="48" cy="85" rx="32" ry="6" fill="rgba(46,24,12,0.16)"/>
        <line x1="35" y1="14" x2="35" y2="27" stroke="${trim}" stroke-width="2.6"/>
        <line x1="61" y1="14" x2="61" y2="27" stroke="${trim}" stroke-width="2.6"/>
        <path d="M32 24 Q48 38 64 24 L66 48 L78 82 Q48 88 18 82 L30 48 Z" fill="${fill}" ${B}/>
        <path d="M34 32 Q48 43 62 32" stroke="rgba(255,255,255,0.65)" stroke-width="2.4" fill="none"/>
        <path d="M36 52 L29 78 M60 52 L67 78" stroke="rgba(255,255,255,0.42)" stroke-width="4"/>
        <circle cx="48" cy="31" r="4" fill="url(#fm-pal-pearl)"/>
        ${glint}
      `);

    case 'crop_top':
      return wrapSvg96(`
        <ellipse cx="48" cy="76" rx="28" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="M16 32 L32 20 Q48 32 64 20 L80 32 L73 50 L66 47 L66 68 L30 68 L30 47 L23 50 Z" fill="${fill}" ${B}/>
        <rect x="29" y="61" width="38" height="8" rx="3" fill="${trim}" ${BF}/>
        <polygon points="48,34 57,44 48,54 39,44" fill="${trim}" ${BF}/>
        <circle cx="48" cy="44" r="3.4" fill="url(#fm-3d-gold)"/>
      `);

    case 'peplum_top':
      return wrapSvg96(`
        <ellipse cx="48" cy="84" rx="32" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="M18 32 L33 18 Q48 32 63 18 L78 32 L72 50 L65 47 L64 58 L76 78 Q62 84 48 77 Q34 84 20 78 L32 58 L31 47 L24 50 Z" fill="${fill}" ${B}/>
        <rect x="31" y="54" width="34" height="7" rx="3" fill="${trim}" ${BF}/>
        <circle cx="48" cy="57.5" r="4" fill="#FFF8D0" ${BF}/>
        ${glint}
      `);

    case 'ballgown': {
      const d = 'M31 15 L40 15 Q48 29 56 15 L65 15 L63 44 L86 83 Q48 90 10 83 L33 44 Z';
      return wrapSvg96(`
        <ellipse cx="48" cy="86" rx="38" ry="6" fill="rgba(46,24,12,0.2)"/>
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <rect x="32" y="42" width="32" height="7" rx="3" fill="${trim}" ${BF}/>
        <polygon points="48,41 53,46 48,51 43,46" fill="#FFFFFF" ${BF}/>
        <path d="M38 54 L26 82 M58 54 L70 82" stroke="rgba(255,255,255,0.34)" stroke-width="3.6"/>
        ${sparkle(28, 66, 5.5, '#FFFFFF')}${sparkle(70, 62, 5.5, '#FFF8D0')}${glint}
      `);
    }

    // ==================== BOTTOMS ====================
    case 'mini_skirt': {
      const d = 'M26 24 L70 24 L80 74 Q48 80 16 74 Z';
      return wrapSvg96(`
        <ellipse cx="48" cy="80" rx="32" ry="6" fill="rgba(46,24,12,0.16)"/>
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <rect x="25" y="24" width="46" height="9" rx="2.5" fill="${trim}" ${BF}/>
        ${vis.hardware === 'gold'
          ? `<circle cx="38" cy="46" r="3.6" fill="${trim}"/><circle cx="58" cy="46" r="3.6" fill="${trim}"/><circle cx="37" cy="60" r="3.6" fill="${trim}"/><circle cx="59" cy="60" r="3.6" fill="${trim}"/>`
          : `<path d="M26 36 Q48 48 70 36" stroke="${trim}" stroke-width="3" stroke-dasharray="4 3" fill="none"/>`}
        ${glint}
      `);
    }

    case 'sleek_pants':
      return wrapSvg96(`
        <path d="M28 16 L68 16 L71 84 L54 84 L48 45 L42 84 L25 84 Z" fill="${fill}" ${B}/>
        <rect x="28" y="16" width="40" height="8" fill="${trim}" ${BF}/>
        <path d="M34 32 L32 76 M62 32 L64 76" stroke="rgba(255,255,255,0.42)" stroke-width="4"/>
      `);

    case 'ruffle_skirt': {
      const d = 'M28 20 L68 20 L82 78 Q48 85 14 78 Z';
      return wrapSvg96(`
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <path d="M21 52 Q35 59 48 52 Q61 59 75 52" stroke="${trim}" stroke-width="3.4" fill="none"/>
        <path d="M15 76 Q32 84 48 78 Q64 84 81 76" stroke="${trim}" stroke-width="4.5" fill="none"/>
        <rect x="28" y="20" width="40" height="8" fill="${trim}" ${BF}/>
      `);
    }

    case 'flare_pants': {
      const d = 'M27 16 L69 16 L68 50 L80 84 L54 84 L48 46 L42 84 L16 84 L28 50 Z';
      return wrapSvg96(`
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <rect x="27" y="16" width="42" height="8" fill="${trim}" ${BF}/>
        <rect x="43" y="15" width="10" height="10" rx="2" fill="url(#fm-3d-gold)" ${BF}/>
        ${glint}
      `);
    }

    case 'palazzo':
      return wrapSvg96(`
        <path d="M25 16 L71 16 L80 84 L52 84 L48 46 L44 84 L16 84 Z" fill="${fill}" ${B}/>
        <path d="M25 22 L17 83 M71 22 L79 83" stroke="${trim}" stroke-width="4.2"/>
        <rect x="25" y="16" width="46" height="9" fill="${trim}" ${BF}/>
        ${glint}
      `);

    case 'tulle_skirt': {
      const d = 'M28 18 L68 18 L85 78 Q48 88 11 78 Z';
      return wrapSvg96(`
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <path d="M18 56 Q48 66 78 56" stroke="rgba(255,255,255,0.62)" stroke-width="3.2" fill="none"/>
        <rect x="28" y="18" width="40" height="8" fill="${trim}" ${BF}/>
        <circle cx="48" cy="22" r="4.5" fill="#FFFDF8" ${BF}/>
        ${glint}
      `);
    }

    // ==================== OUTERWEAR ====================
    case 'trench':
      return wrapSvg96(`
        <path d="M16 26 L32 15 L64 15 L80 26 L75 54 L69 50 L72 84 L24 84 L27 50 L21 54 Z" fill="${fill}" ${B}/>
        <polygon points="32,16 48,44 64,16" fill="${fill}" stroke="${trim}" stroke-width="2.2"/>
        <rect x="25" y="48" width="46" height="7" rx="2.5" fill="${trim}" ${BF}/>
        <circle cx="42" cy="39" r="3" fill="${trim}"/><circle cx="54" cy="39" r="3" fill="${trim}"/>
        <circle cx="42" cy="64" r="3" fill="${trim}"/><circle cx="54" cy="64" r="3" fill="${trim}"/>
        ${glint}
      `);

    case 'cape':
      return wrapSvg96(`
        <path d="M32 18 Q48 26 64 18 L84 78 Q48 86 12 78 Z" fill="${fill}" ${B}/>
        <path d="M14 73 Q48 82 82 73" stroke="${trim}" stroke-width="4" fill="none"/>
        <line x1="48" y1="24" x2="48" y2="80" stroke="rgba(255,255,255,0.4)" stroke-width="2.4"/>
        <circle cx="48" cy="25" r="6" fill="${trim}" ${BF}/>
        ${glint}
      `);

    case 'bolero':
      return wrapSvg96(`
        <path d="M14 34 L32 22 L64 22 L82 34 L75 62 L66 58 L64 50 Q48 44 32 50 L30 58 L21 62 Z" fill="${fill}" ${B}/>
        <circle cx="34" cy="36" r="5" fill="${trim}"/><circle cx="34" cy="36" r="2" fill="#FFF8D0"/>
        <circle cx="62" cy="36" r="5" fill="${trim}"/><circle cx="62" cy="36" r="2" fill="#FFF8D0"/>
      `);

    case 'shearling_jacket':
      return wrapSvg96(`
        <path d="M15 28 L32 16 L64 16 L81 28 L75 58 L67 54 L67 80 L29 80 L29 54 L21 58 Z" fill="${fill}" ${B}/>
        <path d="M27 17 C36 12 60 12 69 17 L60 36 L48 28 L36 36 Z" fill="${trim}" ${BM}/>
        <rect x="28" y="72" width="40" height="9" rx="4" fill="${trim}" ${BF}/>
        <rect x="13" y="51" width="13" height="8" rx="4" fill="${trim}" ${BF}/>
        <rect x="70" y="51" width="13" height="8" rx="4" fill="${trim}" ${BF}/>
        ${glint}
      `);

    case 'fur_stole':
      return wrapSvg96(`
        <path d="M14 48 C14 24 82 24 82 48 C82 68 62 72 48 60 C34 72 14 68 14 48 Z" fill="${fill}" ${B}/>
        <path d="M24 44 Q48 54 72 44" stroke="rgba(255,255,255,0.65)" stroke-width="3" fill="none"/>
        <circle cx="48" cy="54" r="9" fill="${trim}" ${BM}/>
        <circle cx="48" cy="54" r="4.8" fill="url(#fm-pal-pearl)"/>
        ${glint}
      `);

    case 'varsity_jacket':
      return wrapSvg96(`
        <path d="M30 18 L66 18 L68 78 L28 78 Z" fill="${fill}" ${B}/>
        <path d="M30 18 L14 34 L20 62 L30 56 Z" fill="${trim}" ${B}/>
        <path d="M66 18 L82 34 L76 62 L66 56 Z" fill="${trim}" ${B}/>
        <rect x="28" y="70" width="40" height="8" rx="3" fill="${trim}" ${BF}/>
        <circle cx="56" cy="40" r="8" fill="url(#fm-3d-gold)" ${BF}/>
        <circle cx="56" cy="40" r="3.6" fill="${fill}"/>
        ${glint}
      `);

    case 'cardigan':
      return wrapSvg96(`
        <path d="M15 30 L32 18 L64 18 L81 30 L75 56 L66 52 L66 80 L30 80 L30 52 L21 56 Z" fill="${fill}" ${B}/>
        <path d="M38 18 L48 44 L58 18" stroke="${trim}" stroke-width="4" fill="none"/>
        <circle cx="48" cy="52" r="4" fill="url(#fm-pal-pearl)" ${BF}/>
        <circle cx="48" cy="66" r="4" fill="url(#fm-pal-pearl)" ${BF}/>
        ${glint}
      `);

    case 'capelet': {
      const d = 'M28 24 Q48 32 68 24 L84 68 Q48 78 12 68 Z';
      return wrapSvg96(`
        <path d="${d}" fill="${fill}" ${B}/>
        ${patOverlay(d, vis.pattern)}
        <path d="M14 64 Q48 74 82 64" stroke="${trim}" stroke-width="4" fill="none"/>
        <circle cx="48" cy="30" r="6" fill="${trim}" ${BF}/>
        ${sparkle(30, 50, 5.5, '#FFFFFF')}${sparkle(66, 50, 5.5, '#FFF8D0')}${glint}
      `);
    }

    // ==================== HEADWEAR ====================
    case 'beret':
      return wrapSvg96(`
        <ellipse cx="48" cy="76" rx="32" ry="6.5" fill="rgba(46,24,12,0.16)"/>
        <g transform="rotate(-9 48 52)">
          <path d="M12 56 C10 28 34 22 50 22 C74 22 86 35 84 56 C82 70 66 74 48 74 C28 74 14 70 12 56 Z" fill="${fill}" ${B}/>
          <path d="M48 22 Q52 12 58 14" stroke="${trim}" stroke-width="4.5"/>
          ${vis.hardware === 'pearl'
            ? `<circle cx="62" cy="52" r="5" fill="url(#fm-pal-pearl)"/><circle cx="72" cy="46" r="4" fill="url(#fm-pal-pearl)"/>`
            : `<polygon points="56,56 60,42 66,49 72,40 76,56" fill="${trim}" ${BF}/>`}
          ${glossDot(32, 34, 7, 2.8, -22)}
        </g>
        ${glint}
      `);

    case 'bucket':
      return wrapSvg96(`
        <path d="M10 64 Q48 76 86 64 L74 48 L22 48 Z" fill="${fill}" ${B}/>
        <path d="M24 50 L28 24 Q48 20 68 24 L72 50 Z" fill="${fill}" ${B}/>
        <path d="M24 44 Q48 52 72 44 L73 51 Q48 59 23 51 Z" fill="${trim}"/>
        ${glossDot(36, 33, 6, 2.5, -18)}
      `);

    case 'wide_sunhat':
      return wrapSvg96(`
        <ellipse cx="48" cy="62" rx="44" ry="15" fill="${fill}" ${B}/>
        <path d="M24 60 C24 27 72 27 72 60 Z" fill="${fill}" ${B}/>
        <path d="M25 51 Q48 59 71 51 L71 59 Q48 67 25 59 Z" fill="${trim}"/>
        <path d="M62 52 C73 44 80 52 70 58 C80 63 72 70 63 61 Z" fill="${trim}" ${BF}/>
        <circle cx="65" cy="56" r="4" fill="url(#fm-pal-pearl)"/>
        ${glint}
      `);

    case 'beanie':
      return wrapSvg96(`
        <circle cx="48" cy="20" r="12" fill="${trim}" ${B}/>
        <path d="M18 64 C18 28 78 28 78 64 Z" fill="${fill}" ${B}/>
        <rect x="13" y="57" width="70" height="19" rx="9" fill="${trim}" ${B}/>
        <path d="M32 36 L30 56 M48 32 L48 56 M64 36 L66 56" stroke="rgba(255,255,255,0.34)" stroke-width="2.8"/>
      `);

    case 'fascinator':
      return wrapSvg96(`
        <ellipse cx="48" cy="58" rx="34" ry="14" fill="${fill}" ${B}/>
        <path d="M18 48 C10 28 34 20 48 36 C62 20 86 28 78 48 C66 58 54 46 48 44 C42 46 30 58 18 48 Z" fill="${fill}" stroke="${trim}" stroke-width="2.6"/>
        <circle cx="48" cy="44" r="7" fill="url(#fm-pal-pearl)" ${BF}/>
        ${glint}
      `);

    case 'street_cap': {
      const crown = 'M18 58 C18 24 78 24 78 58 Z';
      return wrapSvg96(`
        <path d="${crown}" fill="${fill}" ${B}/>
        ${patOverlay(crown, vis.pattern)}
        <path d="M16 56 Q52 74 88 58 C78 46 46 48 16 56 Z" fill="${trim}" ${B}/>
        <circle cx="48" cy="27" r="4" fill="${trim}"/>
      `);
    }

    case 'halo_crown':
      return wrapSvg96(`
        <path d="M14 68 Q48 52 82 68" stroke="${fill}" stroke-width="6.5" fill="none"/>
        <path d="M18 64 L8 38 M30 58 L24 26 M40 55 L38 20 M48 54 L48 14 M56 55 L58 20 M66 58 L72 26 M78 64 L88 38" stroke="${fill}" stroke-width="4.2"/>
        <circle cx="48" cy="14" r="5.5" fill="#FFFFFF" stroke="${trim}" stroke-width="2"/>
        <polygon points="48,46 54,54 48,62 42,54" fill="#FFFFFF" stroke="${trim}" stroke-width="1.8"/>
        ${sparkle(22, 22, 6, '#FFF8D0')}${sparkle(74, 22, 6, '#FFFFFF')}
      `);

    // ==================== EYEWEAR ====================
    case 'oval_shades':
      return wrapSvg96(`
        <ellipse cx="28" cy="48" rx="19" ry="13" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <ellipse cx="68" cy="48" rx="19" ry="13" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <line x1="47" y1="47" x2="49" y2="47" stroke="${trim}" stroke-width="4.2"/>
        <path d="M18 44 L31 41 M58 44 L71 41" stroke="rgba(255,255,255,0.68)" stroke-width="3"/>
      `);

    case 'shield_shades':
      return wrapSvg96(`
        <path d="M8 34 Q48 28 88 34 L84 62 Q64 68 51 56 L45 56 Q32 68 12 62 Z" fill="${fill}" stroke="${trim}" stroke-width="4.8"/>
        <path d="M18 54 L42 36 M54 54 L78 36" stroke="rgba(255,255,255,0.68)" stroke-width="4"/>
        ${glint}
      `);

    case 'cateye':
      return wrapSvg96(`
        <path d="M8 34 L44 40 C43 58 34 64 23 62 C13 60 9 48 8 34 Z" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <path d="M88 34 L52 40 C53 58 62 64 73 62 C83 60 87 48 88 34 Z" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <line x1="44" y1="43" x2="52" y2="43" stroke="${trim}" stroke-width="4"/>
      `);

    case 'aviator':
      return wrapSvg96(`
        <line x1="10" y1="34" x2="86" y2="34" stroke="${trim}" stroke-width="4"/>
        <path d="M10 36 L44 36 C45 56 36 66 25 65 C13 64 9 50 10 36 Z" fill="${fill}" stroke="${trim}" stroke-width="4"/>
        <path d="M86 36 L52 36 C51 56 60 66 71 65 C83 64 87 50 86 36 Z" fill="${fill}" stroke="${trim}" stroke-width="4"/>
        <path d="M16 55 L36 40 M58 55 L78 40" stroke="rgba(255,255,255,0.7)" stroke-width="3.5"/>
        ${glint}
      `);

    case 'oversized_shades':
      return wrapSvg96(`
        <rect x="8" y="30" width="37" height="32" rx="12" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <rect x="51" y="30" width="37" height="32" rx="12" fill="${fill}" stroke="${trim}" stroke-width="4.6"/>
        <line x1="45" y1="42" x2="51" y2="42" stroke="${trim}" stroke-width="4.2"/>
        ${sparkle(14, 34, 5.5, '#FFFFFF')}${sparkle(82, 34, 5.5, '#FFFFFF')}
      `);

    case 'heart_shades':
      return wrapSvg96(`
        <path d="M28 65 C11 54 9 38 19 33 C25 31 28 36 28 39 C28 36 31 31 37 33 C47 38 45 54 28 65 Z" fill="${fill}" stroke="${trim}" stroke-width="4"/>
        <path d="M68 65 C51 54 49 38 59 33 C65 31 68 36 68 39 C68 36 71 31 77 33 C87 38 85 54 68 65 Z" fill="${fill}" stroke="${trim}" stroke-width="4"/>
        <line x1="44" y1="44" x2="52" y2="44" stroke="${trim}" stroke-width="4"/>
      `);

    case 'butterfly_shades':
      return wrapSvg96(`
        <path d="M6 30 C22 24 41 34 45 46 C42 63 29 68 18 60 C9 54 4 41 6 30 Z" fill="${fill}" stroke="${trim}" stroke-width="4.4"/>
        <path d="M90 30 C74 24 55 34 51 46 C54 63 67 68 78 60 C87 54 92 41 90 30 Z" fill="${fill}" stroke="${trim}" stroke-width="4.4"/>
        <line x1="45" y1="46" x2="51" y2="46" stroke="${trim}" stroke-width="4.2"/>
        ${sparkle(12, 32, 6, '#FFFFFF')}${sparkle(84, 32, 6, '#FFFFFF')}
      `);

    // ==================== SHOES ====================
    case 'maryjanes':
      return wrapSvg96(`
        <path d="M16 52 Q28 42 40 54 L78 58 C84 66 80 74 68 74 L20 74 C14 74 12 64 16 52 Z" fill="${fill}" ${B}/>
        <path d="M36 48 Q46 62 56 54" stroke="${fill}" stroke-width="5" fill="none"/>
        <circle cx="46" cy="54" r="4.5" fill="${trim}" ${BF}/>
        ${glossDot(62, 62, 6, 2.4, 8)}
      `);

    case 'tall_boots':
      return wrapSvg96(`
        <path d="M24 16 L54 16 L54 54 L78 58 C84 63 82 74 72 74 L22 74 Z" fill="${fill}" ${B}/>
        <rect x="22" y="68" width="58" height="8" rx="3" fill="#1C1414"/>
        <rect x="24" y="22" width="30" height="6" fill="${trim}" ${BF}/>
        <path d="M32 32 L32 58" stroke="rgba(255,255,255,0.55)" stroke-width="3.6"/>
        ${glint}
      `);

    case 'ribbon_wedges':
      return wrapSvg96(`
        <path d="M18 54 L76 64 L74 76 L20 76 Z" fill="${trim}" ${B}/>
        <path d="M22 50 C34 40 50 48 64 60 L48 62 C36 56 26 56 22 50 Z" fill="${fill}" ${BM}/>
        <path d="M24 26 L44 38 M44 26 L24 38 M24 38 L44 50 M44 38 L24 50" stroke="${fill}" stroke-width="3.6"/>
      `);

    case 'fur_boots':
      return wrapSvg96(`
        <path d="M24 26 L54 26 L58 54 L78 58 C82 64 80 74 72 74 L22 74 Z" fill="${fill}" ${B}/>
        <rect x="19" y="18" width="40" height="15" rx="7" fill="${trim}" ${B}/>
        <rect x="20" y="68" width="58" height="8" rx="3" fill="#2E180B"/>
        ${glint}
      `);

    case 'stilettos':
      return wrapSvg96(`
        <path d="M22 44 L30 76 L24 76 L18 48 Z" fill="${fill}" ${BM}/>
        <path d="M18 46 Q42 64 78 66 C82 72 76 76 64 76 Q38 72 18 52 Z" fill="${fill}" ${B}/>
        <path d="M22 35 L40 35 M54 58 Q64 52 72 64" stroke="${trim}" stroke-width="4.2"/>
        ${vis.hardware === 'pearl' ? `<circle cx="31" cy="35" r="4" fill="url(#fm-pal-pearl)"/>` : ''}
        ${glint}
      `);

    case 'overknee_boots':
      return wrapSvg96(`
        <path d="M26 10 L54 10 L52 54 L76 60 C82 65 80 76 70 76 L22 76 Z" fill="${fill}" ${B}/>
        <path d="M26 14 L54 14" stroke="${trim}" stroke-width="5"/>
        <path d="M34 22 L34 62" stroke="rgba(255,255,255,0.48)" stroke-width="3.6"/>
        ${sparkle(42, 16, 6, '#FFF8D0')}${glint}
      `);

    default:
      return null;
  }
}

/**
 * Returns a bespoke 96×96 luxury SVG swatch for any of the 83 new Couture wearables (or null if classic).
 * @param {string} itemId
 * @returns {string | null}
 */
export function getCoutureSwatchSvg(itemId) {
  const lilyItem = LILY_COUTURE_MAP[itemId];
  if (lilyItem) return renderLilyCoutureSwatch(lilyItem);

  switch (itemId) {
    // ==================== FARRAH COUTURE HATS (8) ====================
    case 'hat_croissant':
      return wrapSvg96(`
        <ellipse cx="48" cy="78" rx="34" ry="6.5" fill="rgba(46,24,12,0.16)"/>
        <path d="M12 64 C16 26 38 20 48 20 C58 20 80 26 84 64 C74 74 64 64 58 68 C50 74 46 74 38 68 C32 64 22 74 12 64 Z" fill="url(#fm-pal-biscuit)" ${B}/>
        <path d="M32 26 Q34 48 35 66 M48 21 L48 70 M64 26 Q62 48 61 66" stroke="#A65E18" stroke-width="3.2"/>
        ${glossDot(39, 35, 8, 3, -18)}
      `);

    case 'hat_daisy_visor':
      return wrapSvg96(`
        <path d="M12 58 Q48 40 84 58 L90 72 Q48 60 6 72 Z" fill="url(#fm-pal-biscuit)" ${B}/>
        <path d="M15 48 Q48 34 81 48 L81 58 Q48 44 15 58 Z" fill="url(#fm-3d-blush)" ${BM}/>
        <circle cx="32" cy="46" r="8" fill="#FFFFFF" ${BF}/><circle cx="32" cy="46" r="3.5" fill="url(#fm-pal-gold)"/>
        <circle cx="64" cy="46" r="8" fill="#FFFFFF" ${BF}/><circle cx="64" cy="46" r="3.5" fill="url(#fm-pal-gold)"/>
      `);

    case 'hat_trapper':
      return wrapSvg96(`
        <path d="M20 56 C20 20 76 20 76 56 Z" fill="url(#fm-3d-crimson)" ${B}/>
        <path d="M20 56 C20 20 76 20 76 56 Z" fill="url(#fm-pat-plaid)"/>
        <rect x="20" y="44" width="56" height="16" rx="8" fill="url(#fm-3d-shearling)" ${B}/>
        <ellipse cx="18" cy="66" rx="9" ry="17" fill="url(#fm-3d-shearling)" ${B}/>
        <ellipse cx="78" cy="66" rx="9" ry="17" fill="url(#fm-3d-shearling)" ${B}/>
      `);

    case 'hat_salon_turban':
      return wrapSvg96(`
        <path d="M16 68 C14 26 82 26 80 68 Q48 76 16 68 Z" fill="url(#fm-3d-rosegold)" ${B}/>
        <path d="M20 48 Q48 64 76 48 M26 36 Q48 52 70 36" stroke="rgba(255,255,255,0.52)" stroke-width="3" fill="none"/>
        <circle cx="48" cy="52" r="8" fill="url(#fm-pal-pearl)" ${BM}/>
        ${sparkle(74, 24, 6)}
      `);

    case 'hat_chef_toque':
      return wrapSvg96(`
        <circle cx="30" cy="36" r="16" fill="#FFFFFF" ${B}/>
        <circle cx="66" cy="36" r="16" fill="#FFFFFF" ${B}/>
        <circle cx="48" cy="28" r="18" fill="#FFFFFF" ${B}/>
        <rect x="22" y="44" width="52" height="28" rx="4" fill="#FFFDF8" ${B}/>
        <rect x="22" y="61" width="52" height="11" rx="3" fill="url(#fm-3d-gold)" ${BM}/>
      `);

    case 'hat_diamond_tiara':
      return wrapSvg96(`
        <polygon points="14,68 24,38 36,52 48,18 60,52 72,38 82,68" fill="url(#fm-3d-silver)" ${B}/>
        <polygon points="48,12 54,22 48,32 42,22" fill="#FFFFFF" ${BF}/>
        <circle cx="48" cy="52" r="6" fill="#C8FCFD" ${BF}/>
        ${sparkle(20, 22, 6, '#FFFFFF')}${sparkle(76, 22, 6, '#FFFFFF')}
      `);

    case 'hat_emerald_crown':
      return wrapSvg96(`
        <path d="M22 60 C24 30 72 30 74 60 Z" fill="url(#fm-3d-emerald)" ${BM}/>
        <polygon points="16,71 21,29 37,48 48,18 59,48 75,29 80,71" fill="url(#fm-3d-gold)" ${B}/>
        <rect x="16" y="63" width="64" height="12" rx="5" fill="url(#fm-3d-gold)" ${B}/>
        <polygon points="48,44 55,53 48,62 41,53" fill="url(#fm-3d-emerald)" ${BM}/>
        ${sparkle(78, 18, 6.5)}
      `);

    case 'hat_celestial_halo':
      return wrapSvg96(`
        <path d="M14 68 Q48 52 82 68" stroke="url(#fm-3d-gold)" stroke-width="6.5" fill="none"/>
        <path d="M20 63 L10 38 M32 57 L26 24 M48 54 L48 14 M64 57 L70 24 M76 63 L86 38" stroke="url(#fm-3d-gold)" stroke-width="4.2"/>
        <circle cx="48" cy="14" r="6" fill="#FFFFFF" ${BF}/>
        ${sparkle(24, 22, 6, '#FFFFFF')}${sparkle(72, 22, 6, '#FFF8D0')}
      `);

    // ==================== FARRAH COUTURE NECKWEAR (6) ====================
    case 'neck_espresso_scarf':
      return wrapSvg96(`
        <rect x="14" y="22" width="68" height="22" rx="11" fill="url(#fm-3d-espresso)" ${B}/>
        <path d="M40 44 L28 78 L46 74 L50 44 Z" fill="url(#fm-3d-espresso)" ${B}/>
        <path d="M56 44 L68 78 L50 74 L46 44 Z" fill="url(#fm-3d-champagne)" ${B}/>
        <circle cx="48" cy="44" r="8" fill="url(#fm-3d-gold)" ${BM}/>
      `);

    case 'neck_gingham_bow':
      return wrapSvg96(`
        <path d="M14 28 C6 40 12 68 42 54 L54 54 C84 68 90 40 82 28 C70 20 54 34 48 41 C42 34 26 20 14 28 Z" fill="url(#fm-3d-coral)" ${B}/>
        <path d="M14 28 C6 40 12 68 42 54 L54 54 C84 68 90 40 82 28 C70 20 54 34 48 41 C42 34 26 20 14 28 Z" fill="url(#fm-pat-gingham)"/>
        <rect x="40" y="36" width="16" height="20" rx="7" fill="#FFFDF8" ${B}/>
      `);

    case 'neck_diamond_choker':
      return wrapSvg96(`
        <path d="M12 42 Q48 64 84 42" stroke="url(#fm-3d-silver)" stroke-width="12" fill="none"/>
        ${[22, 35, 48, 61, 74]
          .map((x, i) => {
            const y = [46, 51, 53, 51, 46][i];
            return `<polygon points="${x},${y - 9} ${x + 7},${y} ${x},${y + 9} ${x - 7},${y}" fill="#FFFFFF" stroke="#8CA6C8" stroke-width="2"/>`;
          })
          .join('')}
        ${sparkle(48, 28, 7, '#FFFFFF')}
      `);

    case 'neck_gold_chain':
      return wrapSvg96(`
        <path d="M14 32 Q48 64 82 32" stroke="url(#fm-3d-gold)" stroke-width="11" stroke-dasharray="10 5" fill="none"/>
        <circle cx="48" cy="64" r="14" fill="url(#fm-3d-gold)" ${B}/>
        <circle cx="48" cy="66" r="4.5" fill="#5A3008"/><circle cx="42" cy="60" r="2.2" fill="#5A3008"/><circle cx="54" cy="60" r="2.2" fill="#5A3008"/>
        ${sparkle(76, 24, 6)}
      `);

    case 'neck_crystal_bow':
      return wrapSvg96(`
        <path d="M14 28 C6 40 12 68 42 54 L54 54 C84 68 90 40 82 28 C70 20 54 34 48 41 C42 34 26 20 14 28 Z" fill="url(#fm-3d-midnight)" ${B}/>
        <polygon points="48,34 58,46 48,58 38,46" fill="#FFFFFF" stroke="url(#fm-3d-silver)" stroke-width="2.4"/>
        ${sparkle(48, 46, 8, '#FFFFFF')}
      `);

    case 'neck_ruby_locket':
      return wrapSvg96(`
        <path d="M14 30 Q48 48 82 30" stroke="url(#fm-3d-crimson)" stroke-width="12" fill="none"/>
        <path d="M48 78 C32 66 28 53 36 47 C42 43 46 48 48 51 C50 48 54 43 60 47 C68 53 64 66 48 78 Z" fill="url(#fm-3d-crimson)" stroke="url(#fm-3d-gold)" stroke-width="4"/>
        ${sparkle(74, 24, 6.5)}
      `);

    // ==================== FARRAH COUTURE OUTFITS (10) ====================
    case 'outfit_tweed_vest': {
      const d = 'M24 20 L72 20 L78 80 L18 80 Z';
      return wrapSvg96(`
        <path d="${d}" fill="url(#fm-3d-blush)" ${B}/>
        <path d="${d}" fill="url(#fm-pat-tweed)"/>
        <line x1="48" y1="22" x2="48" y2="79" stroke="url(#fm-3d-gold)" stroke-width="3.4"/>
        <circle cx="38" cy="40" r="4" fill="url(#fm-3d-gold)" ${BF}/><circle cx="58" cy="40" r="4" fill="url(#fm-3d-gold)" ${BF}/>
        <circle cx="38" cy="58" r="4" fill="url(#fm-3d-gold)" ${BF}/><circle cx="58" cy="58" r="4" fill="url(#fm-3d-gold)" ${BF}/>
      `);
    }

    case 'outfit_duck_poncho':
      return wrapSvg96(`
        <path d="M28 20 L68 20 L84 78 Q48 86 12 78 Z" fill="url(#fm-3d-turq)" ${B}/>
        <path d="M16 72 Q48 80 80 72" stroke="url(#fm-3d-gold)" stroke-width="5"/>
        <circle cx="48" cy="50" r="11" fill="url(#fm-pal-gold)" ${BM}/>
        <polygon points="57,49 66,52 57,55" fill="url(#fm-pal-coral)"/>
        <circle cx="51" cy="47" r="2" fill="${INK}"/>
      `);

    case 'outfit_picnic_dress': {
      const d = 'M28 18 L68 18 L82 78 Q48 86 14 78 Z';
      return wrapSvg96(`
        <path d="${d}" fill="url(#fm-3d-coral)" ${B}/>
        <path d="${d}" fill="url(#fm-pat-gingham)"/>
        <rect x="26" y="42" width="44" height="8" rx="3" fill="#FFFDF8" ${BF}/>
        <circle cx="48" cy="46" r="5" fill="url(#fm-pal-berry)" ${BF}/>
        <path d="M16 76 Q32 84 48 78 Q64 84 80 76" stroke="#FFFDF8" stroke-width="5" fill="none"/>
      `);
    }

    case 'outfit_shearling_parka':
      return wrapSvg96(`
        <path d="M18 30 L32 18 L64 18 L78 30 L72 56 L66 52 L68 80 L28 80 L30 52 L24 56 Z" fill="url(#fm-3d-leather)" ${B}/>
        <rect x="28" y="16" width="40" height="12" rx="6" fill="url(#fm-3d-shearling)" ${BM}/>
        <rect x="27" y="71" width="42" height="10" rx="4" fill="url(#fm-3d-shearling)" ${BM}/>
      `);

    case 'outfit_silk_kimono':
      return wrapSvg96(`
        <path d="M14 34 L32 18 L64 18 L82 34 L76 62 L66 56 L68 80 L28 80 L30 56 L20 62 Z" fill="url(#fm-3d-lavender)" ${B}/>
        <path d="M34 19 L48 48 L62 19" stroke="url(#fm-3d-rosegold)" stroke-width="5" fill="none"/>
        <rect x="27" y="50" width="42" height="11" rx="4" fill="url(#fm-3d-rosegold)" ${BM}/>
        <circle cx="48" cy="55.5" r="5" fill="url(#fm-pal-pearl)"/>
        ${sparkle(78, 20, 6)}
      `);

    case 'outfit_varsity':
      return wrapSvg96(`
        <path d="M30 20 L66 20 L68 78 L28 78 Z" fill="url(#fm-3d-turq)" ${B}/>
        <path d="M30 20 L14 36 L20 60 L30 54 Z" fill="url(#fm-3d-ivory)" ${B}/>
        <path d="M66 20 L82 36 L76 60 L66 54 Z" fill="url(#fm-3d-ivory)" ${B}/>
        <circle cx="56" cy="44" r="9" fill="url(#fm-3d-gold)" ${BF}/>
        ${sparkle(76, 20, 6)}
      `);

    case 'outfit_cupcake_cape':
      return wrapSvg96(`
        <path d="M28 22 L68 22 L84 78 Q48 86 12 78 Z" fill="url(#fm-3d-berry)" ${B}/>
        <path d="M14 70 Q28 80 42 72 Q54 80 68 72 Q76 78 82 70" stroke="#FFF8EC" stroke-width="6" fill="none"/>
        <circle cx="38" cy="48" r="3.5" fill="#FFE675"/><circle cx="58" cy="52" r="3.5" fill="#7BF0F2"/><circle cx="48" cy="60" r="3.5" fill="#FF9EB5"/>
        <circle cx="48" cy="26" r="6" fill="url(#fm-3d-gold)" ${BF}/>
      `);

    case 'outfit_coronation':
      return wrapSvg96(`
        <path d="M26 20 L70 20 L86 80 Q48 88 10 80 Z" fill="url(#fm-3d-crimson)" ${B}/>
        <path d="M12 73 Q48 84 84 73" stroke="url(#fm-3d-shearling)" stroke-width="10" fill="none"/>
        <circle cx="32" cy="76" r="2.2" fill="#2A1812"/><circle cx="48" cy="78" r="2.2" fill="#2A1812"/><circle cx="64" cy="76" r="2.2" fill="#2A1812"/>
        <circle cx="48" cy="26" r="7" fill="url(#fm-3d-gold)" ${BM}/>
        ${sparkle(78, 22, 6.5)}
      `);

    case 'outfit_gold_varsity':
      return wrapSvg96(`
        <path d="M30 20 L66 20 L68 78 L28 78 Z" fill="url(#fm-3d-blackleather)" ${B}/>
        <path d="M30 20 L14 36 L20 60 L30 54 Z" fill="url(#fm-3d-gold)" ${B}/>
        <path d="M66 20 L82 36 L76 60 L66 54 Z" fill="url(#fm-3d-gold)" ${B}/>
        <polygon points="48,34 52,44 62,44 54,50 57,60 48,54 39,60 42,50 34,44 44,44" fill="url(#fm-3d-gold)"/>
        ${sparkle(78, 20, 6.5)}
      `);

    case 'outfit_fur_mantle': {
      const d = 'M26 20 L70 20 L86 80 Q48 88 10 80 Z';
      return wrapSvg96(`
        <path d="${d}" fill="url(#fm-3d-midnight)" ${B}/>
        <path d="${d}" fill="url(#fm-pat-sequin)"/>
        <rect x="22" y="16" width="52" height="16" rx="8" fill="url(#fm-3d-shearling)" ${B}/>
        <polygon points="48,22 55,30 48,38 41,30" fill="#FFFFFF" stroke="url(#fm-3d-gold)" stroke-width="2"/>
        ${sparkle(34, 58, 6, '#FFFFFF')}${sparkle(64, 56, 6, '#FFF8D0')}
      `);
    }

    // ==================== FARRAH COUTURE EYEWEAR (3) ====================
    case 'eye_splash_goggles':
      return wrapSvg96(`
        <line x1="6" y1="48" x2="90" y2="48" stroke="url(#fm-3d-gold)" stroke-width="6"/>
        <ellipse cx="29" cy="48" rx="18" ry="14" fill="rgba(54,232,238,0.72)" stroke="url(#fm-3d-turq)" stroke-width="5.5"/>
        <ellipse cx="67" cy="48" rx="18" ry="14" fill="rgba(54,232,238,0.72)" stroke="url(#fm-3d-turq)" stroke-width="5.5"/>
        <path d="M19 42 L31 39 M57 42 L69 39" stroke="#FFFFFF" stroke-width="3.2"/>
      `);

    case 'eye_mirror_visor':
      return wrapSvg96(`
        <path d="M8 34 Q48 28 88 34 L84 62 Q64 68 51 56 L45 56 Q32 68 12 62 Z" fill="url(#fm-3d-lavender)" stroke="url(#fm-3d-turq)" stroke-width="4.8"/>
        <path d="M18 54 L42 36 M54 54 L78 36" stroke="rgba(255,255,255,0.74)" stroke-width="4"/>
        ${sparkle(78, 28, 6, '#FFFFFF')}
      `);

    case 'eye_diamond_shades':
      return wrapSvg96(`
        <path d="M6 30 C22 24 41 34 45 46 C42 63 29 68 18 60 C9 54 4 41 6 30 Z" fill="url(#fm-3d-rosegold)" stroke="url(#fm-3d-gold)" stroke-width="4.4"/>
        <path d="M90 30 C74 24 55 34 51 46 C54 63 67 68 78 60 C87 54 92 41 90 30 Z" fill="url(#fm-3d-rosegold)" stroke="url(#fm-3d-gold)" stroke-width="4.4"/>
        <line x1="45" y1="46" x2="51" y2="46" stroke="url(#fm-3d-gold)" stroke-width="4.2"/>
        ${sparkle(12, 32, 6, '#FFFFFF')}${sparkle(84, 32, 6, '#FFFFFF')}
      `);

    default:
      return null;
  }
}
