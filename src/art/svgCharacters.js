/**
 * FarrahMerge — Hybrid Character Portrait System
 * - Serves AI-illustrated dog portraits (`assets/dogs/*.jpg`) & 3D animated Lily (`assets/chars/lily_3d_fullbody.png`)
 * - Glossy 2.5D SVG portraits for Farrah (5 live expressions), Colette & 19 stylized neighborhood dogs
 */

import { cachedSvg, wrapSvg, sparkle, INK } from './svgPrimitives.js';
import { DOG_MAP } from '../data/dogs.js';

const S = `stroke="${INK}" stroke-width="2.2"`;
const S_THIN = `stroke="${INK}" stroke-width="1.6"`;

/** Map of AI-illustrated portrait images (drop any photo at ./assets/dogs/<id>.jpg to swap placeholders!) */
export const DOG_IMAGE_MAP = {
  barnaby: './assets/dogs/barnaby.jpg',
  koda: './assets/dogs/koda.jpg',
  colette: null,
  louie: './assets/dogs/louie.jpg',
  sunny: './assets/dogs/sunny.jpg',
  pip: './assets/dogs/pip.jpg',
};

export const LILY_IMAGE_URL = './assets/chars/lily_3d_fullbody.png';

/**
 * Ultra-detailed glossy 2.5D Tri-Color Farrah portrait
 * expr: 'happy' | 'mischievous' | 'puppyeyes' | 'shocked' | 'sleepy'
 */
export function getFarrahPortraitSvg(expr = 'happy') {
  return cachedSvg(`char:v2:farrah:${expr}`, () => {
    let eyes = `
      <circle cx="23.5" cy="33.5" r="3.4" fill="${INK}"/>
      <circle cx="40.5" cy="33.5" r="3.4" fill="${INK}"/>
      <circle cx="22.3" cy="32" r="1.3" fill="#FFF"/><circle cx="24.6" cy="34.7" r="0.6" fill="#FFF"/>
      <circle cx="39.3" cy="32" r="1.3" fill="#FFF"/><circle cx="41.6" cy="34.7" r="0.6" fill="#FFF"/>
    `;
    let mouth = `<path d="M27.5 42.5 Q32 46 36.5 42.5" ${S}/><path d="M29.8 44 Q32 50 34.2 44" fill="#FF8599" ${S_THIN}/>`;

    if (expr === 'mischievous') {
      eyes = `
        <path d="M19.5 32 L27 34.5" ${S}/><circle cx="23.5" cy="35" r="2.8" fill="${INK}"/><circle cx="22.7" cy="34" r="0.9" fill="#FFF"/>
        <path d="M44.5 32 L37 34.5" ${S}/><circle cx="40.5" cy="35" r="2.8" fill="${INK}"/><circle cx="39.7" cy="34" r="0.9" fill="#FFF"/>
      `;
      mouth = `<path d="M27.5 42.5 Q33 46 38.5 40.5" ${S}/>`;
    } else if (expr === 'puppyeyes') {
      eyes = `
        <circle cx="23.5" cy="33.5" r="4.6" fill="${INK}"/>
        <circle cx="40.5" cy="33.5" r="4.6" fill="${INK}"/>
        <circle cx="21.8" cy="31.5" r="2" fill="#FFF"/><circle cx="25.2" cy="35" r="1" fill="#FFF"/>
        <circle cx="38.8" cy="31.5" r="2" fill="#FFF"/><circle cx="42.2" cy="35" r="1" fill="#FFF"/>
      `;
      mouth = `<path d="M28.5 43.5 Q32 41.5 35.5 43.5" ${S}/>`;
    } else if (expr === 'shocked') {
      eyes = `
        <circle cx="23.5" cy="33.5" r="4.4" fill="#FFF" ${S}/><circle cx="23.5" cy="33.5" r="2" fill="${INK}"/>
        <circle cx="40.5" cy="33.5" r="4.4" fill="#FFF" ${S}/><circle cx="40.5" cy="33.5" r="2" fill="${INK}"/>
      `;
      mouth = `<ellipse cx="32" cy="44.5" rx="3.5" ry="4.2" fill="#FF8599" ${S}/>`;
    } else if (expr === 'sleepy') {
      eyes = `
        <path d="M19.5 34.5 Q23.5 38 27.5 34.5" ${S}/>
        <path d="M36.5 34.5 Q40.5 38 44.5 34.5" ${S}/>
      `;
      mouth = `<path d="M29 43.5 Q32 45.8 35 43.5" ${S}/>`;
    }

    return wrapSvg(`
      <rect width="64" height="64" fill="url(#fm-pal-sky)"/>
      <circle cx="52" cy="12" r="12" fill="rgba(255,236,158,0.45)"/>
      <circle cx="12" cy="52" r="14" fill="rgba(255,158,136,0.35)"/>
      <!-- Upright Tri-Color Corgi Ears -->
      <path d="M15 28 L8 8 C8 5.5 17 7 25 18 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M15.5 24 L11.5 12.5 L21 19 Z" fill="#FFAAB5"/>
      <path d="M49 28 L56 8 C56 5.5 47 7 39 18 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M48.5 24 L52.5 12.5 L43 19 Z" fill="#FFAAB5"/>
      <!-- Fluffy White Chest Ruff -->
      <ellipse cx="32" cy="58" rx="20" ry="12" fill="#FFFFFF" ${S}/>
      <!-- Head (rich tan cheeks + black cap + snow-white blaze) -->
      <ellipse cx="32" cy="35.5" rx="20" ry="17" fill="url(#fm-pal-corgi-tan)" ${S}/>
      <path d="M12 33.5 C12 19.5 21 15.5 32 15.5 C43 15.5 52 19.5 52 33.5 C47.5 28 41 25 35 28 L32 22.5 L29 28 C23 25 16.5 28 12 33.5 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M28.5 18.5 L35.5 18.5 L36.5 34.5 C44 36 44.5 47.5 32 49.5 C19.5 47.5 20 36 27.5 34.5 Z" fill="#FFFFFF"/>
      <!-- Iconic Tri-Color Tan Eyebrows -->
      <ellipse cx="23" cy="27.5" rx="3.7" ry="2.2" transform="rotate(-12 23 27.5)" fill="#FFBA6B"/>
      <ellipse cx="41" cy="27.5" rx="3.7" ry="2.2" transform="rotate(12 41 27.5)" fill="#FFBA6B"/>
      <!-- Rosy Cheeks -->
      <circle cx="18" cy="40" r="3.4" fill="#FF8E9E" opacity="0.6"/>
      <circle cx="46" cy="40" r="3.4" fill="#FF8E9E" opacity="0.6"/>
      ${eyes}
      <ellipse cx="32" cy="39" rx="3.9" ry="2.8" fill="${INK}"/>
      <ellipse cx="30.8" cy="38" rx="1.3" ry="0.6" fill="rgba(255,255,255,0.55)"/>
      ${mouth}
      ${sparkle(54, 52, 3.8)}
    `);
  });
}

/** Ultra-detailed painterly 2.5D Colette the Fancy Poodle portrait (3:4 boutique framing for Hero Order Card) */
export function getColetteHeroSvg() {
  return cachedSvg('char:v3:colette_hero', () =>
    wrapSvg(`
      <!-- Sunlit Coastal Salon Boutique Backdrop -->
      <rect width="96" height="128" fill="url(#fm-pal-rose-soft)"/>
      <rect x="0" y="0" width="96" height="62" fill="url(#fm-pal-sky)" opacity="0.55"/>
      <!-- Soft Salon Window & Sunlit Bokeh -->
      <rect x="10" y="8" width="34" height="44" rx="17" fill="#E8FBFF" stroke="#FFE7A8" stroke-width="2.5" opacity="0.8"/>
      <circle cx="80" cy="24" r="18" fill="rgba(255,244,196,0.55)"/>
      <circle cx="16" cy="68" r="13" fill="rgba(138,240,242,0.45)"/>
      <circle cx="84" cy="64" r="11" fill="rgba(255,174,198,0.5)"/>
      <!-- Wooden Boutique Counter Front -->
      <rect x="0" y="96" width="96" height="32" fill="url(#fm-pal-wood)"/>
      <rect x="0" y="95" width="96" height="5" fill="#FCE0B4"/>
      <!-- Fluffy Poodle Shoulders & Paws Resting on Counter -->
      <ellipse cx="48" cy="100" rx="33" ry="22" fill="url(#fm-pal-cream)" ${S}/>
      <ellipse cx="26" cy="96" rx="10" ry="7" fill="#FFFFFF" ${S_THIN}/>
      <ellipse cx="70" cy="96" rx="10" ry="7" fill="#FFFFFF" ${S_THIN}/>
      <!-- Pearl Necklace Collar -->
      <g fill="#FFFFFF" stroke="${INK}" stroke-width="1.5">
        <circle cx="31" cy="81" r="4.3"/><circle cx="39.5" cy="85" r="4.5"/><circle cx="48" cy="86.5" r="4.8"/>
        <circle cx="56.5" cy="85" r="4.5"/><circle cx="65" cy="81" r="4.3"/>
      </g>
      <!-- Voluminous Cloud-Like Fluffy Poodle Ears -->
      <circle cx="20" cy="52" r="14" fill="#FFE8D4" ${S}/>
      <circle cx="17" cy="65" r="12.5" fill="#FADCC2" ${S}/>
      <circle cx="23" cy="73" r="9.5" fill="#FFEBD8" ${S_THIN}/>
      <circle cx="76" cy="52" r="14" fill="#FFE8D4" ${S}/>
      <circle cx="79" cy="65" r="12.5" fill="#FADCC2" ${S}/>
      <circle cx="73" cy="73" r="9.5" fill="#FFEBD8" ${S_THIN}/>
      <!-- Luxurious Layered Topknot Curls -->
      <circle cx="34" cy="24" r="13.5" fill="#FFF7EE" ${S}/>
      <circle cx="62" cy="24" r="13.5" fill="#FFF7EE" ${S}/>
      <circle cx="48" cy="18" r="15.5" fill="#FFFFFF" ${S}/>
      <path d="M37 15 Q48 9 59 15" stroke="rgba(255,255,255,0.9)" stroke-width="3"/>
      <!-- Glamorous Coral-Pink Silk Bow -->
      <g transform="translate(48, 22)">
        <path d="M-16 -7 C-20 0 -16 8 -3 2 L3 2 C16 8 20 0 16 -7 C10 -10 3 -4 0 -1 C-3 -4 -10 -10 -16 -7 Z" fill="url(#fm-pal-berry)" ${S}/>
        <circle cx="0" cy="-1" r="4.8" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>
      <!-- Sculpted Cream Face & Soft Fur Contour -->
      <ellipse cx="48" cy="53" rx="22" ry="23" fill="url(#fm-pal-cream)" ${S}/>
      <ellipse cx="48" cy="61" rx="14" ry="11" fill="#FFFFFF" opacity="0.8"/>
      <!-- Expressive Glossy Eyes with Long Lashes -->
      <circle cx="38.5" cy="49.5" r="4.6" fill="#462516"/>
      <circle cx="57.5" cy="49.5" r="4.6" fill="#462516"/>
      <circle cx="38.5" cy="49.5" r="2.7" fill="${INK}"/>
      <circle cx="57.5" cy="49.5" r="2.7" fill="${INK}"/>
      <circle cx="36.8" cy="47.6" r="1.8" fill="#FFF"/><circle cx="40" cy="51.2" r="0.9" fill="#FFF"/>
      <circle cx="55.8" cy="47.6" r="1.8" fill="#FFF"/><circle cx="59" cy="51.2" r="0.9" fill="#FFF"/>
      <path d="M31 46 L35.5 48 M65 46 L60.5 48" ${S}/>
      <path d="M33 43 Q38.5 40 43 43 M53 43 Q57.5 40 63 43" stroke="#C99B78" stroke-width="1.8"/>
      <!-- Rosy Cheeks, Glossy Button Nose & Chic Smile -->
      <ellipse cx="31.5" cy="57.5" rx="4.8" ry="3" fill="#FF9EB5" opacity="0.62"/>
      <ellipse cx="64.5" cy="57.5" rx="4.8" ry="3" fill="#FF9EB5" opacity="0.62"/>
      <ellipse cx="48" cy="57.5" rx="4.8" ry="3.4" fill="${INK}"/>
      <ellipse cx="46.5" cy="56.3" rx="1.6" ry="0.8" fill="rgba(255,255,255,0.6)"/>
      <path d="M42.5 64 Q48 68.5 53.5 64" ${S}/>
      ${sparkle(14, 24, 5) + sparkle(82, 22, 4.5)}
    `, '0 0 96 128')
  );
}

/** Stylized placeholder boutique portrait for any neighborhood dog without a photo yet (0 0 96 128) */
function renderPlaceholderDogHeroSvg(dog) {
  const st = dog.style || {
    coat: '#E5A362',
    accent: '#FFF6E8',
    ear: 'floppy',
    bg: '#FFEAD8',
    collar: '#1BBCC2',
  };

  let earsSvg = '';
  if (st.ear === 'upright') {
    earsSvg = `
      <path d="M26 42 L17 14 C17 10 31 13 40 28 Z" fill="${st.coat}" ${S}/>
      <path d="M27 36 L22 20 L35 29 Z" fill="#FFB3C1"/>
      <path d="M70 42 L79 14 C79 10 65 13 56 28 Z" fill="${st.coat}" ${S}/>
      <path d="M69 36 L74 20 L61 29 Z" fill="#FFB3C1"/>
    `;
  } else if (st.ear === 'round') {
    earsSvg = `
      <circle cx="24" cy="30" r="12" fill="${st.coat}" ${S}/>
      <circle cx="24" cy="30" r="6" fill="#FFB3C1"/>
      <circle cx="72" cy="30" r="12" fill="${st.coat}" ${S}/>
      <circle cx="72" cy="30" r="6" fill="#FFB3C1"/>
    `;
  } else if (st.ear === 'fluffy') {
    earsSvg = `
      <ellipse cx="21" cy="54" rx="13" ry="22" transform="rotate(10 21 54)" fill="${st.coat}" ${S}/>
      <circle cx="19" cy="68" r="9" fill="${st.coat}" ${S_THIN}/>
      <ellipse cx="75" cy="54" rx="13" ry="22" transform="rotate(-10 75 54)" fill="${st.coat}" ${S}/>
      <circle cx="77" cy="68" r="9" fill="${st.coat}" ${S_THIN}/>
    `;
  } else {
    earsSvg = `
      <path d="M27 34 C14 36 10 56 17 69 C23 73 30 66 30 54 Z" fill="${st.coat}" ${S}/>
      <path d="M69 34 C82 36 86 56 79 69 C73 73 66 66 66 54 Z" fill="${st.coat}" ${S}/>
    `;
  }

  const isSpotted = dog.id === 'pepper' || dog.id === 'ziggy';
  const spotsSvg = isSpotted
    ? `<circle cx="34" cy="36" r="5" fill="${st.accent}" opacity="0.88"/>
       <circle cx="64" cy="40" r="4" fill="${st.accent}" opacity="0.88"/>
       <circle cx="58" cy="31" r="2.8" fill="${st.accent}" opacity="0.88"/>`
    : '';

  return cachedSvg(`char:v4:dog:${dog.id}`, () =>
    wrapSvg(
      `
      <!-- Sunlit Coastal Studio Backdrop -->
      <rect width="96" height="128" fill="${st.bg}"/>
      <circle cx="80" cy="18" r="22" fill="rgba(255,255,255,0.48)"/>
      <circle cx="16" cy="64" r="18" fill="rgba(255,255,255,0.34)"/>
      <!-- Wooden Porch / Boutique Ledge -->
      <rect x="0" y="96" width="96" height="32" fill="url(#fm-pal-wood)"/>
      <rect x="0" y="95" width="96" height="5" fill="#FCE0B4"/>
      <!-- Shoulders & Chest -->
      <ellipse cx="48" cy="100" rx="34" ry="23" fill="${st.coat}" ${S}/>
      <ellipse cx="48" cy="94" rx="18" ry="14" fill="${st.accent}"/>
      <!-- Stylish Collar & Golden Paw Tag -->
      <path d="M27 77 Q48 87 69 77 L67 84 Q48 94 29 84 Z" fill="${st.collar}" ${S_THIN}/>
      <circle cx="48" cy="89" r="5.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
      ${earsSvg}
      <!-- Head & Expressive Muzzle -->
      <ellipse cx="48" cy="51" rx="24.5" ry="23" fill="${st.coat}" ${S}/>
      ${spotsSvg}
      <ellipse cx="48" cy="59" rx="15" ry="12" fill="${st.accent}"/>
      <!-- Glossy Eyes -->
      <circle cx="38" cy="47.5" r="4.4" fill="#3B2012"/>
      <circle cx="58" cy="47.5" r="4.4" fill="#3B2012"/>
      <circle cx="38" cy="47.5" r="2.6" fill="${INK}"/>
      <circle cx="58" cy="47.5" r="2.6" fill="${INK}"/>
      <circle cx="36.5" cy="45.8" r="1.6" fill="#FFF"/>
      <circle cx="56.5" cy="45.8" r="1.6" fill="#FFF"/>
      <!-- Rosy Cheeks, Shiny Nose & Happy Smile -->
      <ellipse cx="30" cy="56" rx="4.5" ry="2.8" fill="#FF9EB5" opacity="0.58"/>
      <ellipse cx="66" cy="56" rx="4.5" ry="2.8" fill="#FF9EB5" opacity="0.58"/>
      <ellipse cx="48" cy="55.5" rx="5.2" ry="3.6" fill="${INK}"/>
      <ellipse cx="46.4" cy="54.2" rx="1.8" ry="0.8" fill="rgba(255,255,255,0.55)"/>
      <path d="M42 62 Q48 67 54 62" ${S}/>
      <path d="M45.5 64 Q48 69.5 50.5 64" fill="#FF8599" ${S_THIN}/>
      ${sparkle(14, 20, 4.5)}
    `,
      '0 0 96 128'
    )
  );
}

/** Fallback SVG portrait for any dog ID (Colette hero + 19 stylized breed placeholders) */
export function getDogPortraitSvg(dogId) {
  if (dogId === 'colette') return getColetteHeroSvg();
  const dog = DOG_MAP[dogId];
  if (dog && dog.style) return renderPlaceholderDogHeroSvg(dog);
  return getFarrahPortraitSvg('happy');
}

/**
 * Render a portrait DOM node (<img> for AI-illustrated portraits, crisp SVG for Farrah/Colette).
 * @param {string} dogId
 * @param {string} altText
 * @param {string} [className='']
 * @returns {HTMLElement}
 */
export function createDogPortraitNode(dogId, altText, className = '') {
  const url = DOG_IMAGE_MAP[dogId];
  if (url) {
    const img = document.createElement('img');
    img.src = url;
    img.alt = altText;
    img.loading = 'eager';
    img.decoding = 'async';
    if (className) img.className = className;
    return img;
  }
  const wrap = document.createElement('div');
  if (className) wrap.className = className;
  wrap.innerHTML = getDogPortraitSvg(dogId);
  return wrap;
}

/**
 * Render any Story Speaker portrait node (AI-illustrated Lily & Dogs + expressive SVG Farrah).
 * @param {string} portraitId
 * @param {string} speakerName
 * @returns {HTMLElement}
 */
export function createSpeakerPortraitNode(portraitId, speakerName) {
  if (portraitId.startsWith('lily_')) {
    const img = document.createElement('img');
    img.src = LILY_IMAGE_URL;
    img.alt = speakerName;
    img.className = 'portrait-img lily-face-crop';
    return img;
  }
  if (DOG_IMAGE_MAP[portraitId]) {
    return createDogPortraitNode(portraitId, speakerName, 'portrait-img');
  }
  const wrap = document.createElement('div');
  wrap.className = 'portrait-svg-wrap';
  wrap.innerHTML = portraitId.startsWith('farrah_')
    ? getFarrahPortraitSvg(portraitId.replace('farrah_', ''))
    : getDogPortraitSvg(portraitId);
  return wrap;
}

/** String-returning portrait helper kept for catalog validation */
export function getPortraitSvg(portraitId) {
  if (portraitId.startsWith('farrah_')) {
    return getFarrahPortraitSvg(portraitId.replace('farrah_', ''));
  }
  if (portraitId.startsWith('lily_') || DOG_IMAGE_MAP[portraitId]) {
    return '<svg viewBox="0 0 1 1"></svg>';
  }
  return getDogPortraitSvg(portraitId);
}
