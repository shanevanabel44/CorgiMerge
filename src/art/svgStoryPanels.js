/**
 * FarrahMerge — Vivid Sunlit Coastal-Cozy Comic Panels for Story Mode (360×225)
 * Glossy 2.5D shading, golden sunbeams, lush turquoise/coral/emerald color palette,
 * featuring Tri-Color Farrah & Blonde Lily across all 8 adventures.
 */

import { cachedSvg, sparkle, INK } from './svgPrimitives.js';

const S = `stroke="${INK}" stroke-width="2.2"`;
const S_THIN = `stroke="${INK}" stroke-width="1.6"`;

/** Reusable glossy Tri-Color Farrah figure inside comic panels */
function miniFarrah(x, y, scale = 1, { muddy = false, raincoat = false, bubbles = false, zoomie = false } = {}) {
  const furDark = muddy ? '#7A5134' : 'url(#fm-pal-corgi-dark)';
  const furTan = muddy ? '#9E6E4A' : 'url(#fm-pal-corgi-tan)';
  const furWhite = muddy ? '#C9A17E' : '#FFFFFF';
  return `<g transform="translate(${x}, ${y}) scale(${scale})">
    <ellipse cx="0" cy="28" rx="26" ry="6.5" fill="rgba(36,20,10,0.22)"/>
    ${zoomie ? `<path d="M-58 -6 L-34 -6 M-62 5 L-38 5 M-50 16 L-30 16" stroke="url(#fm-pal-coral)" stroke-width="3.6" stroke-linecap="round"/>` : ''}
    <ellipse cx="0" cy="14" rx="23" ry="15" fill="${furDark}" ${S}/>
    <ellipse cx="0" cy="16" rx="19" ry="12" fill="${furTan}"/>
    <ellipse cx="0" cy="18" rx="12" ry="10" fill="${furWhite}"/>
    ${raincoat ? `<path d="M-20 4 C-20 23 20 23 20 4 Z" fill="url(#fm-pal-gold)" ${S}/><path d="M-18 18 L18 18" stroke="url(#fm-pal-turquoise)" stroke-width="3"/>` : ''}
    <ellipse cx="-10" cy="27" rx="6.5" ry="4.2" fill="${furWhite}" ${S}/>
    <ellipse cx="10" cy="27" rx="6.5" ry="4.2" fill="${furWhite}" ${S}/>
    <path d="M-17 -12 L-24 -34 L-8 -21 Z" fill="${furDark}" ${S}/>
    <path d="M-17 -15 L-21 -28 L-11 -21 Z" fill="#FFAAB5"/>
    <path d="M17 -12 L24 -34 L8 -21 Z" fill="${furDark}" ${S}/>
    <path d="M17 -15 L21 -28 L11 -21 Z" fill="#FFAAB5"/>
    <ellipse cx="0" cy="-6" rx="20" ry="17" fill="${furTan}" ${S}/>
    <path d="M-20 -8 C-19 -22 -9 -23 0 -23 C9 -23 19 -22 20 -8 C12 -14 5 -14 0 -18 C-5 -14 -12 -14 -20 -8 Z" fill="${furDark}" ${S}/>
    <path d="M-3.5 -20 L3.5 -20 L4.5 -5 C12 -3 12 9 0 11 C-12 9 -12 -3 -4.5 -5 Z" fill="${furWhite}"/>
    <ellipse cx="-8.5" cy="-13.5" rx="3.4" ry="2" fill="#FFBA6B"/>
    <ellipse cx="8.5" cy="-13.5" rx="3.4" ry="2" fill="#FFBA6B"/>
    <circle cx="-8.5" cy="-7" r="3" fill="${INK}"/><circle cx="-9.3" cy="-8" r="1.1" fill="#FFF"/>
    <circle cx="8.5" cy="-7" r="3" fill="${INK}"/><circle cx="7.7" cy="-8" r="1.1" fill="#FFF"/>
    <circle cx="-13" cy="-2" r="2.8" fill="#FF8E9E" opacity="0.6"/>
    <circle cx="13" cy="-2" r="2.8" fill="#FF8E9E" opacity="0.6"/>
    <ellipse cx="0" cy="-2" rx="3.6" ry="2.5" fill="${INK}"/>
    <path d="M-4.5 2.5 Q0 6 4.5 2.5" ${S}/>
    <path d="M-2 4 Q0 8.5 2 4" fill="#FF8599" ${S_THIN}/>
    ${bubbles ? `<circle cx="-7" cy="5" r="5.5" fill="#E6FAFF" stroke="#22A8C9" stroke-width="1.6"/><circle cx="6" cy="6" r="6" fill="#E6FAFF" stroke="#22A8C9" stroke-width="1.6"/><circle cx="0" cy="11" r="5.5" fill="#FFF" stroke="#22A8C9" stroke-width="1.6"/>` : ''}
  </g>`;
}

/** Reusable glossy Blonde Lily figure inside comic panels */
function miniLily(x, y, scale = 1, sweater = 'url(#fm-pal-coral)') {
  return `<g transform="translate(${x}, ${y}) scale(${scale})">
    <circle cx="0" cy="-37" r="7.5" fill="url(#fm-pal-blonde)" ${S}/>
    <path d="M-5 -32 Q0 -34 5 -32" stroke="url(#fm-pal-turquoise)" stroke-width="2.6"/>
    <path d="M-17 -14 C-18 -31 -8 -35 0 -35 C8 -35 18 -31 17 -14 L18 5 L-18 5 Z" fill="url(#fm-pal-blonde)" ${S}/>
    <path d="M-21 35 C-20 10 -12 4 0 4 C12 4 20 10 21 35 Z" fill="${sweater}" ${S}/>
    <path d="M-9 6 Q0 12 9 6" stroke="#FFFDF8" stroke-width="2.5"/>
    <ellipse cx="0" cy="-16" rx="12.5" ry="13.5" fill="#FFE2C8" ${S}/>
    <path d="M-12.5 -19 C-11 -30 -3 -32 2 -30 C-3 -26 -7 -22 -12.5 -19 Z" fill="url(#fm-pal-blonde)" ${S}/>
    <path d="M12.5 -19 C11 -30 3 -32 -2 -30 C3 -26 7 -22 12.5 -19 Z" fill="url(#fm-pal-blonde)" ${S}/>
    <circle cx="-4.8" cy="-16" r="2.2" fill="${INK}"/><circle cx="-5.4" cy="-16.8" r="0.8" fill="#FFF"/>
    <circle cx="4.8" cy="-16" r="2.2" fill="${INK}"/><circle cx="4.2" cy="-16.8" r="0.8" fill="#FFF"/>
    <circle cx="-8" cy="-12.5" r="2.2" fill="#FF929E" opacity="0.55"/>
    <circle cx="8" cy="-12.5" r="2.2" fill="#FF929E" opacity="0.55"/>
    <path d="M-3.5 -9.5 Q0 -6.5 3.5 -9.5" ${S}/>
  </g>`;
}

/**
 * Render a vibrant 360×225 coastal-cozy comic panel illustration.
 * @param {string} sceneId
 */
export function getStoryPanelSvg(sceneId) {
  return cachedSvg(`storypanel:v2:${sceneId}`, () => {
    const base = sceneId.split('_')[0];
    let bg = '';
    let actors = '';

    if (base === 'cafe') {
      bg = `
        <rect width="360" height="225" fill="#FFF4DE"/>
        <rect x="0" y="0" width="360" height="120" fill="url(#fm-pal-sky)" opacity="0.45"/>
        <!-- Striped Coral & Cream Coastal Café Awning -->
        <path d="M0 0 L360 0 L360 44 Q330 62 300 44 Q270 62 240 44 Q210 62 180 44 Q150 62 120 44 Q90 62 60 44 Q30 62 0 44 Z" fill="url(#fm-pal-coral)" ${S}/>
        <rect x="60" y="0" width="60" height="44" fill="#FFFDF8" opacity="0.55"/>
        <rect x="180" y="0" width="60" height="44" fill="#FFFDF8" opacity="0.55"/>
        <rect x="300" y="0" width="60" height="44" fill="#FFFDF8" opacity="0.55"/>
        <rect x="0" y="156" width="360" height="69" fill="url(#fm-pal-biscuit)"/>
        <ellipse cx="180" cy="148" rx="72" ry="19" fill="#FFFFFF" ${S}/>
        <rect x="172" y="166" width="16" height="44" fill="url(#fm-pal-turquoise)" ${S}/>
        <!-- Glossy Croissant & Coastal Latte -->
        <path d="M144 140 C150 125 178 125 184 140 C175 147 153 147 144 140 Z" fill="url(#fm-pal-gold)" ${S}/>
        <rect x="198" y="122" width="20" height="23" rx="5" fill="url(#fm-pal-turquoise)" ${S}/>
        ${sparkle(312, 76, 6)}
      `;
      const isZoomie = sceneId === 'cafe_zoomie';
      actors = `${miniLily(102, 132, 1.16, 'url(#fm-pal-turquoise)')} ${miniFarrah(isZoomie ? 256 : 228, isZoomie ? 168 : 176, 1.08, { zoomie: isZoomie })}`;
    } else if (base === 'park') {
      bg = `
        <rect width="360" height="134" fill="url(#fm-pal-sky)"/>
        <circle cx="315" cy="34" r="22" fill="#FFF2A8" opacity="0.65"/>
        <rect x="0" y="134" width="360" height="91" fill="url(#fm-pal-grass)"/>
        <circle cx="56" cy="82" r="38" fill="url(#fm-pal-sage)" ${S}/>
        <rect x="50" y="114" width="13" height="36" fill="url(#fm-pal-wood)" ${S}/>
        <ellipse cx="216" cy="184" rx="78" ry="21" fill="url(#fm-pal-choco)" ${S}/>
        <ellipse cx="204" cy="179" rx="22" ry="5" fill="rgba(255,255,255,0.2)"/>
      `;
      const muddy = sceneId !== 'park';
      actors = `${miniLily(94, 136, 1.15)} ${miniFarrah(216, 166, 1.08, { muddy })}`;
    } else if (base === 'picnic') {
      bg = `
        <rect width="360" height="130" fill="url(#fm-pal-sky)"/>
        <rect x="0" y="130" width="360" height="95" fill="url(#fm-pal-grass)"/>
        <polygon points="80,156 282,156 316,216 46,216" fill="#FFFFFF" ${S}/>
        <polygon points="80,156 180,156 180,216 46,216" fill="url(#fm-pal-coral)" opacity="0.5"/>
        <polygon points="180,156 282,156 316,216 180,216" fill="url(#fm-pal-turquoise)" opacity="0.28"/>
        <!-- Cheeky Squirrel with Strawberry -->
        <g transform="translate(278, 136)">
          <path d="M12 6 C28 -10 30 18 14 22" fill="url(#fm-pal-terracotta)" ${S}/>
          <ellipse cx="4" cy="12" rx="11" ry="12" fill="url(#fm-pal-wood)" ${S}/>
          <circle cx="0" cy="4" r="2.2" fill="${INK}"/>
          <circle cx="-9" cy="13" r="4.8" fill="url(#fm-pal-berry)" ${S_THIN}/>
        </g>
      `;
      actors = `${miniLily(116, 132, 1.14, 'url(#fm-pal-turquoise)')} ${miniFarrah(sceneId === 'picnic_chase' ? 216 : 186, 168, 1.05, { zoomie: sceneId === 'picnic_chase' })}`;
    } else if (base === 'camp') {
      bg = `
        <rect width="360" height="145" fill="url(#fm-pal-twilight)"/>
        <circle cx="305" cy="38" r="18" fill="#FFF3B0" ${S}/>
        ${sparkle(48, 34, 4.5) + sparkle(142, 24, 4) + sparkle(230, 32, 3.5)}
        <rect x="0" y="145" width="360" height="80" fill="#2F734F"/>
        <polygon points="222,52 120,184 324,184" fill="url(#fm-pal-coral)" ${S}/>
        <polygon points="222,52 162,184 282,184" fill="url(#fm-pal-cream)" ${S}/>
        <polygon points="222,96 180,184 264,184" fill="#321F17" ${S}/>
        <circle cx="96" cy="172" r="24" fill="#FFE68F" opacity="0.38"/>
        <rect x="90" y="162" width="13" height="19" rx="3.5" fill="url(#fm-pal-gold)" ${S}/>
      `;
      actors = `${miniLily(78, 136, 1.14, 'url(#fm-pal-berry)')} ${miniFarrah(222, 160, 0.98)}`;
    } else if (base === 'salon') {
      bg = `
        <rect width="360" height="225" fill="#FFEBF2"/>
        <rect x="0" y="158" width="360" height="67" fill="#FFD3E2"/>
        <rect x="132" y="24" width="96" height="96" rx="48" fill="url(#fm-pal-sky)" stroke="url(#fm-pal-gold)" stroke-width="5"/>
        <circle cx="70" cy="54" r="16" fill="#E6FAFF" opacity="0.85" stroke="#22C4C9" stroke-width="2"/>
        <circle cx="294" cy="64" r="18" fill="#E6FAFF" opacity="0.85" stroke="#22C4C9" stroke-width="2"/>
        ${sparkle(292, 34, 6)}
      `;
      actors = `${miniLily(96, 138, 1.14, 'url(#fm-pal-turquoise)')} ${miniFarrah(214, 164, 1.12, { bubbles: sceneId !== 'salon' })}`;
    } else if (base === 'porch') {
      bg = `
        <rect width="360" height="144" fill="url(#fm-pal-blue)"/>
        <rect x="0" y="144" width="360" height="81" fill="url(#fm-pal-wood)"/>
        <path d="M50 28 L42 54 M120 18 L112 44 M230 26 L222 52 M300 18 L292 44" stroke="#E8FAFF" stroke-width="3"/>
        <rect x="24" y="32" width="78" height="114" rx="7" fill="url(#fm-pal-turquoise)" ${S}/>
        <circle cx="88" cy="90" r="4.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
      `;
      actors = `${miniLily(128, 136, 1.15)} ${miniFarrah(236, 166, 1.1, { raincoat: true })}`;
    } else if (base === 'bakeoff') {
      bg = `
        <rect width="360" height="225" fill="#FFF3D8"/>
        <rect x="0" y="152" width="360" height="73" fill="url(#fm-pal-biscuit)"/>
        <path d="M8 18 Q180 58 352 18" stroke="${INK}" stroke-width="2.2"/>
        <polygon points="78,29 98,32 88,48" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <polygon points="168,38 192,38 180,55" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <polygon points="262,32 282,29 272,48" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <rect x="148" y="135" width="64" height="28" rx="6" fill="url(#fm-pal-choco)" ${S}/>
        <rect x="159" y="112" width="42" height="24" rx="6" fill="url(#fm-pal-wood)" ${S}/>
        <circle cx="180" cy="103" r="8" fill="url(#fm-pal-berry)" ${S}/>
        ${sparkle(135, 95, 5.5) + sparkle(225, 95, 5.5)}
      `;
      actors = `${miniLily(90, 138, 1.14, 'url(#fm-pal-turquoise)')} ${miniFarrah(266, 168, 1.1)}`;
    } else {
      bg = `
        <rect width="360" height="144" fill="url(#fm-pal-twilight)"/>
        <rect x="0" y="144" width="360" height="81" fill="#3C8D58"/>
        <path d="M0 32 Q180 76 360 32" stroke="#2D1D14" stroke-width="2.4"/>
        ${[52, 118, 180, 242, 308]
          .map(
            (x, i) => `
          <circle cx="${x}" cy="${45 + (i === 2 ? 10 : i === 1 || i === 3 ? 6 : 0)}" r="13" fill="#FFE68F" opacity="0.45"/>
          <circle cx="${x}" cy="${45 + (i === 2 ? 10 : i === 1 || i === 3 ? 6 : 0)}" r="6" fill="#FFF8CC" ${S_THIN}/>
        `
          )
          .join('')}
        ${sparkle(38, 22, 4.5) + sparkle(322, 22, 4.5)}
      `;
      actors = `${miniLily(114, 138, 1.15)} ${miniFarrah(238, 168, 1.14)}`;
    }

    return `<svg viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${bg}${actors}</svg>`;
  });
}
