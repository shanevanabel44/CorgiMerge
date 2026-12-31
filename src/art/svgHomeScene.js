/**
 * FarrahMerge — Boutique Layered SVG Overlay for the Home & Dress-Up Stage (400×250)
 * Sits transparently over the lush AI-illustrated Dog House diorama backdrop (`assets/houses/*.jpg`).
 * Features:
 * - Scalloped 12-petal Daisy Rug + Beds + Yard Ambient Overlays
 * - Ultra-detailed fluffy Tri-Color Farrah with layered chestnut eyes & scalloped fur tufts
 * - All 20 boutique-quality wearable layers (including 4 showstopper cosmetics!) + Styled Sparkle Aura
 */

import { cachedSvg, INK, sparkle } from './svgPrimitives.js';
import { DRESSUP_ITEMS } from '../data/home.js';

const S = `stroke="${INK}" stroke-width="2.1"`;
const S_THIN = `stroke="${INK}" stroke-width="1.45"`;

const RARITY_BY_ID = Object.fromEntries(DRESSUP_ITEMS.map((i) => [i.id, i.rarity]));

export const HOUSE_BG_MAP = {
  house_starter: './assets/houses/house_starter.jpg',
  house_cottage: './assets/houses/house_cottage.jpg',
  house_tent: null, // Bespoke sunlit coastal pine-glade SVG diorama
  house_bungalow: './assets/houses/house_bungalow.jpg',
  house_castle: './assets/houses/house_castle.jpg',
};

function renderTentBackdropSvg() {
  // Lush sunlit coastal pine-glade boutique glamping scene
  return `<g>
    <rect width="400" height="156" fill="url(#fm-pal-sky)"/>
    <!-- Golden Sun & Warm Diagonal Sunbeams -->
    <circle cx="336" cy="32" r="38" fill="#FFF5C4" opacity="0.45"/>
    <circle cx="336" cy="32" r="17" fill="#FFE675"/>
    <polygon points="336,32 140,190 215,190" fill="#FFF8D0" opacity="0.16"/>
    <polygon points="336,32 245,190 315,190" fill="#FFF8D0" opacity="0.12"/>
    <!-- Fluffy Sunlit Clouds -->
    <g fill="#FFFFFF" opacity="0.93">
      <ellipse cx="64" cy="36" rx="34" ry="13"/><ellipse cx="88" cy="30" rx="22" ry="11"/>
      <ellipse cx="238" cy="38" rx="30" ry="10"/><ellipse cx="258" cy="35" rx="18" ry="8"/>
    </g>
    <!-- Distant Coastal Hills & Pine Ridge -->
    <path d="M0 148 Q75 94 155 136 Q245 86 325 132 Q368 104 400 128 L400 160 L0 160 Z" fill="#6AC7A0" opacity="0.78"/>
    <path d="M0 156 Q95 118 195 148 Q295 116 400 146 L400 164 L0 164 Z" fill="#46A873" opacity="0.88"/>
    <!-- Layered Lush Pine Trees (Left & Right) -->
    <g>
      <rect x="38" y="122" width="12" height="32" fill="url(#fm-pal-wood)"/>
      <polygon points="4,136 44,44 84,136" fill="#1C7346" ${S_THIN}/>
      <polygon points="12,108 44,34 76,108" fill="#2A965C" ${S_THIN}/>
      <polygon points="22,82 44,24 66,82" fill="#47BE78" ${S_THIN}/>

      <rect x="348" y="122" width="12" height="32" fill="url(#fm-pal-wood)"/>
      <polygon points="314,136 354,44 394,136" fill="#1C7346" ${S_THIN}/>
      <polygon points="322,108 354,34 386,108" fill="#2A965C" ${S_THIN}/>
      <polygon points="332,82 354,24 376,82" fill="#47BE78" ${S_THIN}/>
    </g>
    <!-- Sunlit Emerald Glade Lawn -->
    <ellipse cx="200" cy="214" rx="272" ry="96" fill="url(#fm-pal-grass)"/>
    <ellipse cx="200" cy="202" rx="184" ry="48" fill="#B9F59E" opacity="0.5"/>
    <!-- Flowering Side Bushes Framing the Yard -->
    <g>
      <circle cx="28" cy="158" r="24" fill="#329E5E" ${S_THIN}/>
      <circle cx="52" cy="166" r="19" fill="#48B872" ${S_THIN}/>
      <circle cx="26" cy="154" r="4.5" fill="#FF9EB5"/><circle cx="44" cy="161" r="4.5" fill="#FFE675"/><circle cx="58" cy="170" r="4" fill="#FFFFFF"/>

      <circle cx="372" cy="158" r="24" fill="#329E5E" ${S_THIN}/>
      <circle cx="348" cy="166" r="19" fill="#48B872" ${S_THIN}/>
      <circle cx="374" cy="154" r="4.5" fill="#FFE675"/><circle cx="354" cy="161" r="4.5" fill="#FF9EB5"/><circle cx="342" cy="170" r="4" fill="#FFFFFF"/>
    </g>
    <!-- Festive Overhead Glamping String Lights & Bunting -->
    <path d="M44 64 Q200 100 354 64" stroke="#3B2214" stroke-width="1.8" fill="none"/>
    ${[90, 145, 200, 255, 310]
      .map((x, i) => {
        const y = 74 + (i === 2 ? 12 : i === 1 || i === 3 ? 7 : 0);
        return `<circle cx="${x}" cy="${y}" r="10" fill="#FFE68F" opacity="0.45"/><circle cx="${x}" cy="${y}" r="4.2" fill="#FFFBE0" ${S_THIN}/>`;
      })
      .join('')}
    <!-- Boutique Coral & Cream Striped Bell Glamping Tent -->
    <g transform="translate(86, 32)">
      <ellipse cx="114" cy="148" rx="102" ry="17" fill="rgba(18,52,24,0.28)"/>
      <!-- Wooden Side Guy-Ropes & Stakes -->
      <line x1="22" y1="142" x2="6" y2="152" stroke="#D9A875" stroke-width="2"/>
      <line x1="206" y1="142" x2="222" y2="152" stroke="#D9A875" stroke-width="2"/>
      <!-- Canvas Bell Dome & Striped Panels -->
      <path d="M114 12 C84 56 46 102 18 144 L210 144 C182 102 144 56 114 12 Z" fill="url(#fm-pal-cream)" ${S}/>
      <path d="M114 12 L52 144 L86 144 Z" fill="url(#fm-pal-coral)" opacity="0.92"/>
      <path d="M114 12 L142 144 L176 144 Z" fill="url(#fm-pal-coral)" opacity="0.92"/>
      <path d="M114 12 C84 56 46 102 18 144 L210 144 C182 102 144 56 114 12 Z" fill="none" ${S}/>
      <!-- Scalloped Turquoise Roof Valance with Gold Trim -->
      <path d="M44 102 Q79 113 114 102 Q149 113 184 102 L190 113 Q151 124 114 113 Q77 124 38 113 Z" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
      <!-- Warm Glowing Interior + Rolled Doorway Curtains -->
      <path d="M114 64 L76 144 L152 144 Z" fill="#462516" ${S}/>
      <ellipse cx="114" cy="128" rx="28" ry="18" fill="#FFCA5A" opacity="0.34"/>
      <circle cx="114" cy="86" r="6" fill="#FFF7C4"/>
      <path d="M114 64 L70 144 L86 144 C92 120 100 96 114 64 Z" fill="#FFECC4" ${S_THIN}/>
      <path d="M114 64 L158 144 L142 144 C136 120 128 96 114 64 Z" fill="#FFECC4" ${S_THIN}/>
      <!-- Cozy Brass Lantern Sitting Beside Tent -->
      <rect x="164" y="130" width="12" height="15" rx="3" fill="url(#fm-pal-gold)" ${S_THIN}/>
      <circle cx="170" cy="138" r="3.5" fill="#FFFCE0"/>
      <!-- Wooden Pole & Golden Flag Finial -->
      <line x1="114" y1="0" x2="114" y2="14" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
      <polygon points="114,0 138,7 114,14" fill="url(#fm-pal-gold)" ${S_THIN}/>
    </g>
    <!-- Foreground Wildflowers Framing Bottom Corners -->
    <g>
      <circle cx="34" cy="212" r="5.5" fill="#FFFFFF" ${S_THIN}/><circle cx="34" cy="212" r="2.4" fill="url(#fm-pal-gold)"/>
      <circle cx="54" cy="228" r="5" fill="#FF9EB5" ${S_THIN}/><circle cx="54" cy="228" r="2.2" fill="#FFF8D0"/>
      <circle cx="366" cy="212" r="5.5" fill="#FFFFFF" ${S_THIN}/><circle cx="366" cy="212" r="2.4" fill="url(#fm-pal-coral)"/>
      <circle cx="346" cy="228" r="5" fill="#FFE675" ${S_THIN}/><circle cx="346" cy="228" r="2.2" fill="#FFFFFF"/>
    </g>
  </g>`;
}

function renderYardOverlay(yardId) {
  switch (yardId) {
    case 'yard_garden':
      return `<g>
        ${[30, 52, 74, 326, 348, 370]
          .map(
            (x, i) => `
          <path d="M${x} 236 Q${x + (i % 2 === 0 ? -4 : 4)} 218 ${x} 204" stroke="#287B43" stroke-width="3.2"/>
          <circle cx="${x}" cy="200" r="7.5" fill="${i % 2 === 0 ? 'url(#fm-pal-berry)' : 'url(#fm-pal-gold)'}" ${S_THIN}/>
          <circle cx="${x}" cy="200" r="2.6" fill="#FFF9D4"/>
        `
          )
          .join('')}
      </g>`;
    case 'yard_sandbox':
      return `<g>
        <path d="M12 20 Q200 64 388 18" stroke="${INK}" stroke-width="2.2" fill="none"/>
        <polygon points="58,31 76,34 66,49" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <polygon points="122,42 140,43 131,58" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <polygon points="260,42 278,41 269,56" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <polygon points="322,31 340,28 332,44" fill="url(#fm-pal-berry)" ${S_THIN}/>
        <circle cx="48" cy="218" r="11.5" fill="url(#fm-pal-lime)" ${S}/>
        <path d="M41 212 Q48 218 41 224" stroke="#FFF" stroke-width="2"/>
        <circle cx="352" cy="216" r="12" fill="url(#fm-pal-coral)" ${S}/>
        <ellipse cx="348" cy="211" rx="3.5" ry="1.8" transform="rotate(-25 348 211)" fill="rgba(255,255,255,0.65)"/>
      </g>`;
    case 'yard_lanterns':
      return `<g>
        <rect width="400" height="250" fill="rgba(28, 34, 78, 0.24)"/>
        <path d="M6 26 Q200 72 394 26" stroke="#2D1D14" stroke-width="2.4" fill="none"/>
        ${[52, 118, 200, 282, 348]
          .map((x, i) => {
            const y = 39 + (i === 2 ? 11 : i === 1 || i === 3 ? 6 : 0);
            return `
              <circle cx="${x}" cy="${y}" r="16" fill="#FFE68F" opacity="0.42"/>
              <circle cx="${x}" cy="${y}" r="6.5" fill="#FFF8CC" stroke="${INK}" stroke-width="1.6"/>
              <circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="#FFFFFF"/>
            `;
          })
          .join('')}
      </g>`;
    case 'yard_campfire':
      return `<g>
        <rect width="400" height="250" fill="rgba(34, 24, 58, 0.22)"/>
        <g transform="translate(314, 178)">
          <ellipse cx="26" cy="40" rx="26" ry="8" fill="rgba(30,15,8,0.45)"/>
          <circle cx="26" cy="20" r="26" fill="#FFAE42" opacity="0.28"/>
          <rect x="6" y="30" width="40" height="9" rx="4.5" fill="url(#fm-pal-wood)" ${S_THIN}/>
          <path d="M26 0 C38 14 39 30 26 32 C13 30 14 14 26 0 Z" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M26 11 C32 19 32 29 26 30 C20 29 20 19 26 11 Z" fill="#FFE675"/>
        </g>
      </g>`;
    case 'yard_daisies':
    default:
      return `<g>
        <circle cx="44" cy="218" r="6" fill="#FFFDF8" ${S_THIN}/><circle cx="44" cy="218" r="2.4" fill="url(#fm-pal-gold)"/>
        <circle cx="354" cy="214" r="6.5" fill="#FFFDF8" ${S_THIN}/><circle cx="354" cy="214" r="2.6" fill="url(#fm-pal-gold)"/>
        <circle cx="332" cy="230" r="5" fill="#FFFDF8" ${S_THIN}/><circle cx="332" cy="230" r="2" fill="url(#fm-pal-coral)"/>
      </g>`;
  }
}

function renderRug(rugId) {
  switch (rugId) {
    case 'rug_daisy': {
      // Glamorous Scalloped 12-Petal Daisy Meadow Rug
      const petals = [];
      for (let i = 0; i < 12; i++) {
        const angle = (i * 30 * Math.PI) / 180;
        const px = Math.round(Math.cos(angle) * 88);
        const py = Math.round(Math.sin(angle) * 21.5);
        petals.push(
          `<ellipse cx="${px}" cy="${py}" rx="26" ry="11.5" transform="rotate(${i * 30} ${px} ${py})" fill="url(#fm-pal-pearl)" ${S}/>`
        );
      }
      const miniDaisies = [
        [-88, 2],
        [88, 2],
        [-60, 18],
        [60, 18],
        [0, 22],
      ]
        .map(
          ([x, y]) => `
        <circle cx="${x}" cy="${y}" r="5.5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.3"/>
        <circle cx="${x}" cy="${y}" r="2.7" fill="url(#fm-pal-gold)"/>
      `
        )
        .join('');

      return `<g transform="translate(200, 219)">
        <ellipse cx="0" cy="6" rx="118" ry="31" fill="rgba(18,52,24,0.28)"/>
        <ellipse cx="0" cy="1" rx="112" ry="28" fill="url(#fm-pal-sage)" ${S}/>
        <ellipse cx="0" cy="1" rx="104" ry="24" fill="none" stroke="#E4FFE8" stroke-width="2" stroke-dasharray="5 4"/>
        ${petals.join('')}
        <ellipse cx="0" cy="1" rx="76" ry="18.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <ellipse cx="0" cy="1" rx="66" ry="14.5" fill="none" stroke="#FFF9D4" stroke-width="2" stroke-dasharray="4 4"/>
        ${miniDaisies}
      </g>`;
    }

    case 'rug_paw': // Sculpted Plush Shag Pawprint Rug with Golden Braided Rim!
      return `<g transform="translate(200, 218)">
        <ellipse cx="0" cy="7" rx="114" ry="30" fill="rgba(34,20,14,0.26)"/>
        <!-- Sculpted Oversized Fluffy Shag Paw Silhouette -->
        <ellipse cx="-68" cy="-14" rx="22" ry="12" transform="rotate(-14 -68 -14)" fill="url(#fm-pal-sherpa)" ${S}/>
        <ellipse cx="-26" cy="-22" rx="24" ry="12" transform="rotate(-5 -26 -22)" fill="url(#fm-pal-sherpa)" ${S}/>
        <ellipse cx="26" cy="-22" rx="24" ry="12" transform="rotate(5 26 -22)" fill="url(#fm-pal-sherpa)" ${S}/>
        <ellipse cx="68" cy="-14" rx="22" ry="12" transform="rotate(14 68 -14)" fill="url(#fm-pal-sherpa)" ${S}/>
        <ellipse cx="0" cy="4" rx="104" ry="25" fill="url(#fm-pal-sherpa)" ${S}/>
        <!-- Golden Braided Inner Trim -->
        <ellipse cx="0" cy="4" rx="94" ry="20.5" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.6" stroke-dasharray="6 4"/>
        <!-- Velvety Coral-Berry Embroidered Toe & Center Pads -->
        <ellipse cx="-68" cy="-14" rx="12" ry="6" transform="rotate(-14 -68 -14)" fill="url(#fm-pal-berry)" ${S_THIN}/>
        <ellipse cx="68" cy="-14" rx="12" ry="6" transform="rotate(14 68 -14)" fill="url(#fm-pal-berry)" ${S_THIN}/>
        <ellipse cx="-82" cy="8" rx="9" ry="4.5" fill="url(#fm-pal-coral)" opacity="0.85"/>
        <ellipse cx="82" cy="8" rx="9" ry="4.5" fill="url(#fm-pal-coral)" opacity="0.85"/>
        <ellipse cx="0" cy="14" rx="46" ry="10" fill="url(#fm-pal-rose-soft)" ${S_THIN}/>
      </g>`;

    case 'rug_starlight': // Opulent Twilight Velvet Starlight Rug with Gold Filigree & Tassels!
      return `<g transform="translate(200, 219)">
        <ellipse cx="0" cy="6" rx="118" ry="30" fill="rgba(12,18,46,0.38)"/>
        <!-- Silky Gold Fringe Tassels on Left & Right Ends -->
        <path d="M-114 -5 L-100 -5 M-118 1 L-102 1 M-114 7 L-100 7 M100 -5 L114 -5 M102 1 L118 1 M100 7 L114 7" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
        <!-- Deep Royal Twilight Velvet Runner -->
        <rect x="-106" y="-22" width="212" height="46" rx="22" fill="url(#fm-pal-velvet-night)" ${S}/>
        <!-- Double Metallic Gold Filigree Border -->
        <rect x="-98" y="-16" width="196" height="34" rx="16" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.6"/>
        <rect x="-91" y="-11" width="182" height="24" rx="11" fill="none" stroke="#FFF4B8" stroke-width="1.3" stroke-dasharray="5 4"/>
        <!-- Golden Embroidered Corner Stars & Crescents -->
        ${sparkle(-82, 1, 5.5, '#FFE68F')}${sparkle(82, 1, 5.5, '#FFE68F')}
        ${sparkle(-58, 16, 4, '#FFF8D0')}${sparkle(58, 16, 4, '#FFF8D0')}${sparkle(0, 18, 4.5, '#FFE68F')}
      </g>`;

    case 'rug_woven':
    default: // Luxury Braided Coastal Rug with Turquoise Chevron & Golden Tassels
      return `<g transform="translate(200, 219)">
        <ellipse cx="0" cy="6" rx="108" ry="27" fill="rgba(26,46,24,0.28)"/>
        <path d="M-108 -3 L-96 -3 M-111 2 L-97 2 M-108 7 L-96 7 M96 -3 L108 -3 M97 2 L111 2 M96 7 L108 7" stroke="#FFF5D6" stroke-width="3"/>
        <ellipse cx="0" cy="1" rx="102" ry="24.5" fill="url(#fm-pal-biscuit)" ${S}/>
        <!-- Woven Turquoise Coastal Ring -->
        <ellipse cx="0" cy="1" rx="88" ry="19.5" fill="none" stroke="url(#fm-pal-turquoise)" stroke-width="5"/>
        <ellipse cx="0" cy="1" rx="88" ry="19.5" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="4 5"/>
        <ellipse cx="0" cy="1" rx="74" ry="15" fill="none" stroke="#BA7224" stroke-width="2" stroke-dasharray="6 4"/>
      </g>`;
  }
}

function renderBed(bedId) {
  switch (bedId) {
    case 'bed_donut': // Glamorous Swirled Cloud-Sherpa Luxury Bolster Nest!
      return `<g transform="translate(200, 206)">
        <ellipse cx="0" cy="9" rx="74" ry="23" fill="rgba(34,20,12,0.26)"/>
        <!-- Fluffy Scalloped Cloud Sherpa Bolster Puffs -->
        <circle cx="-54" cy="2" r="18" fill="url(#fm-pal-sherpa)" ${S}/>
        <circle cx="54" cy="2" r="18" fill="url(#fm-pal-sherpa)" ${S}/>
        <circle cx="-36" cy="-8" r="19" fill="url(#fm-pal-sherpa)" ${S}/>
        <circle cx="36" cy="-8" r="19" fill="url(#fm-pal-sherpa)" ${S}/>
        <circle cx="0" cy="-12" r="20" fill="#FFFFFF" ${S}/>
        <!-- Front Plush Bolster Rim -->
        <ellipse cx="0" cy="7" rx="68" ry="19" fill="url(#fm-pal-sherpa)" ${S}/>
        <!-- Warm Peach-Rose Satin Inner Cushion -->
        <ellipse cx="0" cy="4" rx="48" ry="12.5" fill="url(#fm-pal-rose-soft)" ${S_THIN}/>
        <path d="M-40 -2 Q0 -11 40 -2" stroke="#FFFFFF" stroke-width="2.8" opacity="0.85"/>
        <!-- Tiny Golden Embroidered Bow Tag on Front -->
        <circle cx="0" cy="21" r="4.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>`;

    case 'bed_plaid': // Designer Tartan Quilted Bolster Lounge Sofa with Gold Piping!
      return `<g transform="translate(200, 205)">
        <ellipse cx="0" cy="11" rx="74" ry="18" fill="rgba(34,20,12,0.28)"/>
        <!-- Raised Back & Side Bolster Sofa Frame -->
        <rect x="-72" y="-17" width="144" height="39" rx="18" fill="url(#fm-pal-coral)" ${S}/>
        <!-- Crisp Designer Tartan Plaid Weave -->
        <path d="M-44 -16 L-44 21 M-15 -16 L-15 21 M15 -16 L15 21 M44 -16 L44 21" stroke="#3E2518" stroke-width="2.4" opacity="0.28"/>
        <path d="M-70 3 L70 3 M-68 -6 L68 -6" stroke="#FFE68F" stroke-width="2.8" opacity="0.65"/>
        <!-- Plush Cream Inner Lounge Seat -->
        <rect x="-54" y="-8" width="108" height="23" rx="11" fill="url(#fm-pal-cream)" ${S_THIN}/>
        <!-- Sculpted Padded Side Armrests with Gold Trim Piping -->
        <ellipse cx="-62" cy="4" rx="12" ry="15" fill="#C93B28" ${S}/>
        <ellipse cx="62" cy="4" rx="12" ry="15" fill="#C93B28" ${S}/>
        <ellipse cx="-62" cy="4" rx="7" ry="10" fill="none" stroke="url(#fm-pal-gold)" stroke-width="1.8"/>
        <ellipse cx="62" cy="4" rx="7" ry="10" fill="none" stroke="url(#fm-pal-gold)" stroke-width="1.8"/>
        <!-- Front Golden Piping Accent -->
        <path d="M-50 20 L50 20" stroke="url(#fm-pal-gold)" stroke-width="3"/>
      </g>`;

    case 'bed_velvet': // Royal Tufted Velvet Chaise/Throne with Gold Legs & Silky Tassels!
      return `<g transform="translate(200, 205)">
        <ellipse cx="0" cy="13" rx="76" ry="19" fill="rgba(42,14,24,0.34)"/>
        <!-- Carved Golden Ball Throne Legs -->
        <circle cx="-56" cy="20" r="6.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <circle cx="56" cy="20" r="6.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <!-- Scalloped Royal Tufted Velvet Backrest Crown -->
        <path d="M-66 4 C-70 -18 -46 -26 -24 -20 C-12 -30 12 -30 24 -20 C46 -26 70 -18 66 4 Z" fill="url(#fm-pal-velvet-royal)" ${S}/>
        <path d="M-61 -1 C-63 -14 -44 -20 -24 -15 C-11 -24 11 -24 24 -15 C44 -20 63 -14 61 -1" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.4"/>
        <!-- Diamond Tufted Golden Buttons on Backrest -->
        <circle cx="-38" cy="-10" r="2.2" fill="url(#fm-pal-gold)"/>
        <circle cx="0" cy="-15" r="2.6" fill="url(#fm-pal-gold)"/>
        <circle cx="38" cy="-10" r="2.2" fill="url(#fm-pal-gold)"/>
        <!-- Opulent Velvet Plump Cushion Base + Gold Braided Rim -->
        <ellipse cx="0" cy="6" rx="72" ry="19" fill="url(#fm-pal-velvet-royal)" ${S}/>
        <ellipse cx="0" cy="6" rx="68" ry="16.5" fill="none" stroke="url(#fm-pal-gold)" stroke-width="2.2"/>
        <ellipse cx="0" cy="3" rx="48" ry="11" fill="#FF92B2" opacity="0.38"/>
        <!-- Dangling Golden Corner Tassels -->
        <circle cx="-69" cy="10" r="5.5" fill="url(#fm-pal-gold-rad)" ${S_THIN}/>
        <path d="M-71 14 L-73 21 M-69 14 L-69 22 M-67 14 L-65 21" stroke="url(#fm-pal-gold)" stroke-width="1.8"/>
        <circle cx="69" cy="10" r="5.5" fill="url(#fm-pal-gold-rad)" ${S_THIN}/>
        <path d="M67 14 L65 21 M69 14 L69 22 M71 14 L73 21" stroke="url(#fm-pal-gold)" stroke-width="1.8"/>
      </g>`;

    case 'bed_patchwork':
    default: // Scalloped Coastal Quilted Bolster Cushion with Gold Tufted Buttons!
      return `<g transform="translate(200, 206)">
        <ellipse cx="0" cy="9" rx="68" ry="20" fill="rgba(22,52,46,0.26)"/>
        <ellipse cx="0" cy="5" rx="66" ry="20" fill="url(#fm-pal-turquoise)" ${S}/>
        <!-- Contrast Cream Scalloped Piping Rim -->
        <ellipse cx="0" cy="4" rx="61" ry="17" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6 4"/>
        <!-- Quilted Patchwork Center Pillow -->
        <ellipse cx="0" cy="2" rx="47" ry="12.5" fill="url(#fm-pal-cream)" ${S_THIN}/>
        <path d="M-30 2 L30 2 M-18 -8 L-18 12 M18 -8 L18 12" stroke="url(#fm-pal-coral)" stroke-width="1.6" opacity="0.5"/>
        <!-- Cute Golden Tufted Buttons -->
        <circle cx="-48" cy="8" r="3" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <circle cx="48" cy="8" r="3" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <circle cx="0" cy="19" r="3.4" fill="url(#fm-pal-coral)" ${S_THIN}/>
      </g>`;
  }
}

/* ==========================================================================
   BOUTIQUE-QUALITY ON-FARRAH WEARABLE LAYERS (20 Items!)
   ========================================================================== */

function renderOutfitLayer(outfitId) {
  switch (outfitId) {
    case 'outfit_sweater': // Plush Berry Cable-Knit Turtleneck Sweater
      return `<g>
        <path d="M164 172 C161 193 171 206 200 206 C229 206 239 193 236 172 C222 179 178 179 164 172 Z" fill="url(#fm-pal-berry)" ${S}/>
        <!-- Folded Cozy Ribbed Turtleneck -->
        <path d="M174 166 Q200 175 226 166 L224 175 Q200 183 176 175 Z" fill="#C22D54" ${S_THIN}/>
        <!-- Braided Cable-Knit Yarn Columns -->
        <path d="M180 179 Q184 186 180 193 Q184 199 180 202 M193 180 Q197 187 193 194 Q197 200 193 203 M207 180 Q211 187 207 194 Q211 200 207 203 M220 179 Q224 186 220 193 Q224 199 220 202" stroke="#FFE0E9" stroke-width="2" opacity="0.82"/>
        <!-- Ribbed Bottom Cuff -->
        <path d="M170 198 Q200 206 230 198" stroke="#9E1E3F" stroke-width="3.2"/>
      </g>`;

    case 'outfit_raincoat': // Glossy Sunshine Slicker with Lapels, Turquoise Trim & Pockets
      return `<g>
        <path d="M163 170 C159 195 170 207 200 207 C230 207 241 195 237 170 C222 177 178 177 163 170 Z" fill="url(#fm-pal-gold)" ${S}/>
        <!-- Turquoise Storm Trim Hem -->
        <path d="M166 198 Q200 207 234 198" stroke="url(#fm-pal-turquoise)" stroke-width="4.5"/>
        <!-- Center Storm Placket & Coral Buttons -->
        <rect x="196" y="175" width="8" height="30" fill="#FFEB8C" ${S_THIN}/>
        <circle cx="200" cy="183" r="2.2" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <circle cx="200" cy="192" r="2.2" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <circle cx="200" cy="200" r="2.2" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <!-- Cute Flapped Raincoat Pockets -->
        <rect x="171" y="185" width="15" height="11" rx="3" fill="#FFDB59" ${S_THIN}/>
        <path d="M171 189 L186 189" ${S_THIN}/>
        <rect x="214" y="185" width="15" height="11" rx="3" fill="#FFDB59" ${S_THIN}/>
        <path d="M214 189 L229 189" ${S_THIN}/>
        <!-- Glossy Wet-Look Sheen -->
        <ellipse cx="177" cy="179" rx="6" ry="2.2" transform="rotate(-16 177 179)" fill="rgba(255,255,255,0.68)"/>
      </g>`;

    case 'outfit_overalls': // NEW SHOWSTOPPER: Striped Tee + Stitched Denim Overalls + Gold Buttons!
      return `<g>
        <!-- Striped Coral & Cream Under-Tee -->
        <path d="M164 171 C161 193 171 205 200 205 C229 205 239 193 236 171 C222 178 178 178 164 171 Z" fill="url(#fm-pal-cream)" ${S}/>
        <path d="M165 180 Q200 187 235 180 M166 189 Q200 196 234 189" stroke="url(#fm-pal-coral)" stroke-width="3.2"/>
        <!-- Stitched Ocean-Blue Denim Bib & Straps -->
        <path d="M177 172 L185 174 L186 186 L214 186 L215 174 L223 172 L225 202 Q200 208 175 202 Z" fill="url(#fm-pal-blue)" ${S}/>
        <!-- Contrast Yellow Denim Stitching -->
        <path d="M180 189 L220 189 M179 200 Q200 205 221 200" stroke="#FFE68F" stroke-width="1.4" stroke-dasharray="3 3"/>
        <!-- Shiny Brass Overall Buttons -->
        <circle cx="182" cy="184" r="3.2" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <circle cx="218" cy="184" r="3.2" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <!-- Cute Front Chest Pocket -->
        <rect x="190" y="189" width="20" height="11" rx="3.5" fill="#1A6BAE" ${S_THIN}/>
        <circle cx="200" cy="195" r="2.2" fill="#FFF2C4"/>
      </g>`;

    case 'outfit_hoodie': // Plush Coastal Turquoise Fleece Hoodie with Drawstrings & Pocket
      return `<g>
        <path d="M164 171 C161 193 171 206 200 206 C229 206 239 193 236 171 C222 178 178 178 164 171 Z" fill="url(#fm-pal-turquoise)" ${S}/>
        <path d="M173 169 Q200 179 227 169" stroke="#0C767E" stroke-width="3.5"/>
        <!-- White Hood Drawstrings + Gold Aglets -->
        <path d="M192 175 L191 188 M208 175 L209 188" stroke="#FFFFFF" stroke-width="2.4"/>
        <circle cx="191" cy="189" r="1.8" fill="url(#fm-pal-gold)"/>
        <circle cx="209" cy="189" r="1.8" fill="url(#fm-pal-gold)"/>
        <!-- Cozy Kangaroo Front Pocket -->
        <path d="M184 189 L216 189 L219 202 Q200 206 181 202 Z" fill="url(#fm-pal-teal-deep)" ${S_THIN}/>
        <ellipse cx="176" cy="180" rx="5" ry="2" transform="rotate(-18 176 180)" fill="rgba(255,255,255,0.45)"/>
      </g>`;

    case 'outfit_sparobe': // Velvety Resort Cream Terrycloth Robe + Turquoise Satin Bow Sash
      return `<g>
        <path d="M163 170 C159 194 170 207 200 207 C230 207 241 194 237 170 Z" fill="url(#fm-pal-cream)" ${S}/>
        <!-- Folded Plush Shawl Lapels -->
        <path d="M176 171 L200 192 L224 171" stroke="#FFFFFF" stroke-width="6.5"/>
        <path d="M176 171 L200 192 L224 171" stroke="${INK}" stroke-width="1.6"/>
        <!-- Turquoise Satin Waist Sash + Bow + Gold Tassels -->
        <rect x="166" y="188" width="68" height="7" rx="3.5" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <path d="M198 194 L193 204 M202 194 L207 204" stroke="url(#fm-pal-turquoise)" stroke-width="3.6"/>
        <circle cx="200" cy="191.5" r="4" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>`;

    case 'outfit_tuxedo': // XP Prize: Tailored Sapphire Velvet Tuxedo Jacket + Satin Lapels
      return `<g>
        <path d="M164 170 C160 193 170 206 200 206 C230 206 240 193 236 170 Z" fill="url(#fm-pal-velvet-night)" ${S}/>
        <polygon points="187,172 200,196 213,172" fill="#FFFFFF" ${S_THIN}/>
        <path d="M180 171 L195 194 M220 171 L205 194" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
        <circle cx="200" cy="186" r="2.3" fill="url(#fm-pal-gold)"/>
        <circle cx="200" cy="194" r="2.3" fill="url(#fm-pal-gold)"/>
      </g>`;

    case 'outfit_gala_cape': // XP Prize: Starlight Royal Velvet Gala Cape + Gold Clasp
      return `<g>
        <path d="M162 170 C154 192 164 208 200 208 C236 208 246 192 238 170 Q200 184 162 170 Z" fill="url(#fm-pal-lavender)" ${S}/>
        <path d="M164 198 Q200 207 236 198" stroke="url(#fm-pal-gold)" stroke-width="3"/>
        <circle cx="200" cy="176" r="5" fill="url(#fm-pal-gold)" ${S_THIN}/>
        ${sparkle(177, 192, 4, '#FFF8D0')}${sparkle(223, 192, 4, '#FFF8D0')}
      </g>`;

    case 'outfit_tweed_vest': // Ch.1 Café Couture: Parisian Bouclé Tweed Vest + Gold Buttons
      return `<g>
        <path d="M164 171 C160 194 171 206 200 206 C229 206 240 194 236 171 Q200 179 164 171 Z" fill="url(#fm-3d-blush)" ${S}/>
        <path d="M164 171 C160 194 171 206 200 206 C229 206 240 194 236 171 Q200 179 164 171 Z" fill="url(#fm-pat-tweed)"/>
        <path d="M166 198 Q200 206 234 198" stroke="url(#fm-3d-gold)" stroke-width="3"/>
        <line x1="200" y1="176" x2="200" y2="205" stroke="url(#fm-3d-gold)" stroke-width="2.2"/>
        <circle cx="192" cy="184" r="2.6" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <circle cx="208" cy="184" r="2.6" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <circle cx="192" cy="195" r="2.6" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <circle cx="208" cy="195" r="2.6" fill="url(#fm-3d-gold)" ${S_THIN}/>
      </g>`;

    case 'outfit_duck_poncho': // Ch.2 Puddle Glam: Glossy Turquoise Rain Poncho + Rubber Duck Crest
      return `<g>
        <path d="M160 170 C152 195 166 208 200 208 C234 208 248 195 240 170 Q200 180 160 170 Z" fill="url(#fm-3d-turq)" ${S}/>
        <path d="M162 199 Q200 208 238 199" stroke="url(#fm-3d-gold)" stroke-width="3.6"/>
        <circle cx="200" cy="190" r="6.5" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <polygon points="205,189 211,191 205,193" fill="url(#fm-pal-coral)"/>
        <circle cx="202" cy="188" r="1.2" fill="${INK}"/>
        <ellipse cx="176" cy="181" rx="6" ry="2.2" transform="rotate(-16 176 181)" fill="rgba(255,255,255,0.62)"/>
      </g>`;

    case 'outfit_picnic_dress': // Ch.3 Picnic Soirée: Coral Gingham Ruffle Dress + Lace Hem
      return `<g>
        <path d="M162 170 C156 196 168 208 200 208 C232 208 244 196 238 170 Q200 178 162 170 Z" fill="url(#fm-3d-coral)" ${S}/>
        <path d="M162 170 C156 196 168 208 200 208 C232 208 244 196 238 170 Q200 178 162 170 Z" fill="url(#fm-pat-gingham)"/>
        <path d="M163 200 Q175 207 187 201 Q200 208 213 201 Q225 207 237 200" stroke="#FFFDF8" stroke-width="4" fill="none"/>
        <rect x="172" y="180" width="56" height="5" rx="2.5" fill="#FFFDF8" ${S_THIN}/>
        <circle cx="200" cy="182.5" r="4" fill="url(#fm-pal-berry)" ${S_THIN}/>
      </g>`;

    case 'outfit_shearling_parka': // Ch.4 Lodge Luxury: Warm Suede Coat + Plush Cream Fleece Trim
      return `<g>
        <path d="M162 170 C158 194 170 207 200 207 C230 207 242 194 238 170 Z" fill="url(#fm-3d-leather)" ${S}/>
        <path d="M168 169 Q200 180 232 169 C234 176 230 181 224 182 Q200 189 176 182 C170 181 166 176 168 169 Z" fill="url(#fm-3d-shearling)" ${S_THIN}/>
        <path d="M165 199 Q200 208 235 199" stroke="url(#fm-3d-shearling)" stroke-width="6"/>
        <line x1="196" y1="186" x2="204" y2="186" stroke="url(#fm-3d-gold)" stroke-width="2.6"/>
        <line x1="196" y1="194" x2="204" y2="194" stroke="url(#fm-3d-gold)" stroke-width="2.6"/>
      </g>`;

    case 'outfit_silk_kimono': // Ch.5 Salon Atelier: Lavender Resort Silk Kimono + Rose-Gold Obi Sash
      return `<g>
        <path d="M162 170 C157 195 169 207 200 207 C231 207 243 195 238 170 Z" fill="url(#fm-3d-lavender)" ${S}/>
        <path d="M174 170 L200 194 L226 170" stroke="url(#fm-3d-rosegold)" stroke-width="4" fill="none"/>
        <rect x="166" y="187" width="68" height="8" rx="3.5" fill="url(#fm-3d-rosegold)" ${S_THIN}/>
        <circle cx="200" cy="191" r="4.5" fill="url(#fm-pal-pearl)"/>
        <circle cx="179" cy="182" r="3" fill="#FFFDF8" opacity="0.85"/><circle cx="221" cy="182" r="3" fill="#FFFDF8" opacity="0.85"/>
      </g>`;

    case 'outfit_varsity': // Ch.6 Runway Rebel: Teal Varsity Bomber + Cream Sleeves & Gold F-Patch
      return `<g>
        <path d="M163 170 C159 193 170 206 200 206 C230 206 241 193 237 170 Z" fill="url(#fm-3d-turq)" ${S}/>
        <path d="M163 172 C158 184 162 196 174 198 L176 175 Z" fill="url(#fm-3d-ivory)" ${S_THIN}/>
        <path d="M237 172 C242 184 238 196 226 198 L224 175 Z" fill="url(#fm-3d-ivory)" ${S_THIN}/>
        <path d="M168 198 Q200 206 232 198" stroke="#FFFDF8" stroke-width="3.5"/>
        <circle cx="212" cy="187" r="6" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <circle cx="212" cy="187" r="2.6" fill="url(#fm-3d-turq)"/>
      </g>`;

    case 'outfit_cupcake_cape': // Ch.7 Bake-Off Couture: Berry Velvet Cupcake Cape + Frosting Scallops
      return `<g>
        <path d="M160 170 C153 194 165 208 200 208 C235 208 247 194 240 170 Q200 182 160 170 Z" fill="url(#fm-3d-berry)" ${S}/>
        <path d="M162 197 Q172 206 182 199 Q191 207 200 200 Q209 207 218 199 Q228 206 238 197" stroke="#FFF8EC" stroke-width="4.5" fill="none"/>
        <circle cx="184" cy="187" r="2.3" fill="#FFE675"/><circle cx="216" cy="187" r="2.3" fill="#7BF0F2"/><circle cx="200" cy="193" r="2.5" fill="#FF9EB5"/>
        <circle cx="200" cy="176" r="4.5" fill="url(#fm-3d-gold)" ${S_THIN}/>
      </g>`;

    case 'outfit_coronation': // Ch.8 Moonlight Gala: Royal Crimson Velvet Coronation Robe + Ermine Fur
      return `<g>
        <path d="M159 170 C152 195 166 209 200 209 C234 209 248 195 241 170 Q200 183 159 170 Z" fill="url(#fm-3d-crimson)" ${S}/>
        <path d="M162 198 Q200 209 238 198" stroke="url(#fm-3d-shearling)" stroke-width="7"/>
        <circle cx="178" cy="201" r="1.6" fill="#2A1812"/><circle cx="200" cy="203" r="1.6" fill="#2A1812"/><circle cx="222" cy="201" r="1.6" fill="#2A1812"/>
        <circle cx="200" cy="176" r="5.5" fill="url(#fm-3d-gold)" ${S_THIN}/>
        ${sparkle(178, 187, 4.5, '#FFF8D0')}${sparkle(222, 187, 4.5, '#FFF8D0')}
      </g>`;

    case 'outfit_gold_varsity': // Lv.17 XP Exclusive: Black & Metallic Gold Champion Bomber
      return `<g>
        <path d="M163 170 C159 194 170 207 200 207 C230 207 241 194 237 170 Z" fill="url(#fm-3d-blackleather)" ${S}/>
        <path d="M163 172 C158 184 162 196 174 198 L176 175 Z" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <path d="M237 172 C242 184 238 196 226 198 L224 175 Z" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <path d="M168 199 Q200 207 232 199" stroke="url(#fm-3d-gold)" stroke-width="3.6"/>
        <polygon points="200,179 203,186 210,186 205,190 207,197 200,193 193,197 195,190 190,186 197,186" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'outfit_fur_mantle': // Lv.21 XP Exclusive: Midnight Velvet Imperial Fur Mantle + Diamond Clasp
      return `<g>
        <path d="M159 170 C152 195 166 209 200 209 C234 209 248 195 241 170 Q200 183 159 170 Z" fill="url(#fm-3d-midnight)" ${S}/>
        <path d="M159 170 C152 195 166 209 200 209 C234 209 248 195 241 170 Q200 183 159 170 Z" fill="url(#fm-pat-sequin)"/>
        <path d="M166 168 Q200 181 234 168 C236 176 231 182 224 183 Q200 190 176 183 C169 182 164 176 166 168 Z" fill="url(#fm-3d-shearling)" ${S_THIN}/>
        <polygon points="200,173 206,180 200,187 194,180" fill="#FFFFFF" stroke="url(#fm-3d-gold)" stroke-width="1.6"/>
        ${sparkle(178, 194, 4.5, '#FFFFFF')}${sparkle(222, 194, 4.5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

function renderNeckLayer(neckId) {
  switch (neckId) {
    case 'neck_bandana':
      return `<g>
        <path d="M171 169 Q200 175 229 169 L200 200 Z" fill="rgba(46,24,12,0.18)" transform="translate(0,2)"/>
        <path d="M171 168 Q200 174 229 168 L200 199 Z" fill="url(#fm-pal-coral)" ${S}/>
        <path d="M177 172 L200 194 L223 172" stroke="rgba(255,255,255,0.58)" stroke-width="1.6" stroke-dasharray="3 3"/>
        <path d="M170 166 Q200 173 230 166 L228 173 Q200 179 172 173 Z" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <circle cx="192" cy="180" r="2.2" fill="#FFFDF8"/>
        <circle cx="208" cy="180" r="2.2" fill="#FFFDF8"/>
        <circle cx="200" cy="188" r="2.4" fill="#FFFDF8"/>
      </g>`;

    case 'neck_bowtie': // Crisp Tartan Plaid Bowtie + Collar Band
      return `<g>
        <path d="M172 167 Q200 176 228 167 L226 173 Q200 182 174 173 Z" fill="url(#fm-pal-teal-deep)" ${S_THIN}/>
        <g transform="translate(200, 176)">
          <path d="M-21 -9 C-24 0 -21 10 -3 3 L3 3 C21 10 24 0 21 -9 C14 -13 4 -5 0 -2 C-4 -5 -14 -13 -21 -9 Z" fill="url(#fm-pal-coral)" ${S}/>
          <path d="M-12 -8 L-12 7 M12 -8 L12 7 M-19 0 L19 0" stroke="#FFE68F" stroke-width="1.8" opacity="0.85"/>
          <rect x="-5" y="-5" width="10" height="11" rx="4" fill="url(#fm-pal-gold)" ${S_THIN}/>
        </g>
      </g>`;

    case 'neck_scarf': // Chunky Striped Knit Wrap Scarf + Tasseled Tail
      return `<g>
        <rect x="208" y="176" width="15" height="26" rx="5" fill="url(#fm-pal-teal-deep)" ${S}/>
        <path d="M210 187 L221 187 M210 194 L221 194" stroke="#FFE68F" stroke-width="2.6"/>
        <path d="M211 202 L211 207 M215.5 202 L215.5 207 M220 202 L220 207" stroke="#FFF8E0" stroke-width="2"/>
        <path d="M170 165 Q200 175 230 165 C233 171 232 178 228 180 Q200 189 172 180 C168 178 167 171 170 165 Z" fill="url(#fm-pal-turquoise)" ${S}/>
        <path d="M182 170 L180 180 M198 173 L198 183 M214 171 L216 181" stroke="#FFFFFF" stroke-width="2.4" opacity="0.65"/>
      </g>`;

    case 'neck_bell': // NEW SHOWSTOPPER: Stitched Teal Collar + Coral Bow + 3D Gleaming Golden Jingle Bell!
      return `<g>
        <path d="M171 167 Q200 177 229 167 L227 175 Q200 185 173 175 Z" fill="url(#fm-pal-turquoise)" ${S}/>
        <path d="M175 171 Q200 180 225 171" stroke="#C7FCFD" stroke-width="1.3" stroke-dasharray="3 3"/>
        <g transform="translate(200, 178)">
          <path d="M-15 -5 C-18 2 -14 8 -2 2 L2 2 C14 8 18 2 15 -5 C9 -8 3 -3 0 -1 C-3 -3 -9 -8 -15 -5 Z" fill="url(#fm-pal-coral)" ${S_THIN}/>
          <!-- 3D Golden Bell -->
          <circle cx="0" cy="10" r="8.5" fill="url(#fm-pal-gold-rad)" ${S}/>
          <path d="M-6 11 Q0 15 6 11" stroke="${INK}" stroke-width="1.6"/>
          <circle cx="0" cy="12.5" r="2" fill="${INK}"/>
          <ellipse cx="-3" cy="6.5" rx="2.6" ry="1.3" transform="rotate(-25 -3 6.5)" fill="rgba(255,255,255,0.8)"/>
        </g>
      </g>`;

    case 'neck_pearls': // Pure Luminous White Double-Strand Pearls + Golden Heart Locket!
      return `<g>
        <g fill="url(#fm-pal-pearl)" stroke="#8FA1B8" stroke-width="1.35">
          ${[174, 182.5, 191, 200, 209, 217.5, 226]
            .map((x, i) => {
              const drop = [0, 3, 5.5, 6.8, 5.5, 3, 0][i];
              return `<circle cx="${x}" cy="${169 + drop}" r="4.8"/><circle cx="${x - 1.4}" cy="${167.5 + drop}" r="1.6" fill="#FFFFFF" stroke="none"/>`;
            })
            .join('')}
        </g>
        <!-- Golden Heart Locket Pendant -->
        <path d="M200 191.5 C193 186.5 192 180.5 195.5 178.5 C197.8 177.2 199.5 179.5 200 181 C200.5 179.5 202.2 177.2 204.5 178.5 C208 180.5 207 186.5 200 191.5 Z" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>`;

    case 'neck_ribbon_gold': // XP Prize: Sunburst Satin Gold Ribbon + Turquoise Gem
      return `<g>
        <path d="M172 167 Q200 176 228 167 L226 173 Q200 182 174 173 Z" fill="url(#fm-pal-gold)" ${S_THIN}/>
        <g transform="translate(200, 178)">
          <path d="M-19 -6 C-22 2 -18 9 -2 3 L2 3 C18 9 22 2 19 -6 C12 -10 3 -4 0 -1 C-3 -4 -12 -10 -19 -6 Z" fill="url(#fm-pal-gold)" ${S}/>
          <path d="M-4 4 L-11 16 M4 4 L11 16" stroke="url(#fm-pal-gold)" stroke-width="3.6"/>
          <circle cx="0" cy="0" r="4.5" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        </g>
      </g>`;

    case 'neck_espresso_scarf': // Ch.1 Café Couture: Espresso Silk Ascot Knot
      return `<g>
        <path d="M171 166 Q200 176 229 166 L227 174 Q200 184 173 174 Z" fill="url(#fm-3d-espresso)" ${S}/>
        <path d="M196 178 L188 197 L198 195 L202 180 Z" fill="url(#fm-3d-espresso)" ${S_THIN}/>
        <path d="M204 178 L213 196 L203 194 L199 180 Z" fill="url(#fm-3d-champagne)" ${S_THIN}/>
        <circle cx="200" cy="179" r="5" fill="url(#fm-3d-gold)" ${S_THIN}/>
      </g>`;

    case 'neck_gingham_bow': // Ch.3 Picnic Soirée: Coral Check Satin Bow
      return `<g>
        <path d="M172 167 Q200 176 228 167 L226 173 Q200 182 174 173 Z" fill="url(#fm-3d-coral)" ${S_THIN}/>
        <g transform="translate(200, 177)">
          <path d="M-21 -8 C-24 1 -20 10 -3 3 L3 3 C20 10 24 1 21 -8 C14 -12 4 -4 0 -1 C-4 -4 -14 -12 -21 -8 Z" fill="url(#fm-3d-coral)" ${S}/>
          <path d="M-21 -8 C-24 1 -20 10 -3 3 L3 3 C20 10 24 1 21 -8 C14 -12 4 -4 0 -1 C-4 -4 -14 -12 -21 -8 Z" fill="url(#fm-pat-gingham)"/>
          <circle cx="0" cy="0" r="4.5" fill="#FFFDF8" ${S_THIN}/>
        </g>
      </g>`;

    case 'neck_diamond_choker': // Ch.5 Salon Atelier: Sparkling Baguette Diamond Choker
      return `<g>
        <path d="M171 167 Q200 177 229 167 L227 174 Q200 184 173 174 Z" fill="url(#fm-3d-silver)" ${S_THIN}/>
        ${[179, 189, 200, 211, 221]
          .map((x, i) => {
            const dy = [2, 4.5, 5.5, 4.5, 2][i];
            return `<polygon points="${x},${167 + dy} ${x + 3.6},${171 + dy} ${x},${175 + dy} ${x - 3.6},${171 + dy}" fill="#FFFFFF" stroke="#8CA6C8" stroke-width="1.2"/>`;
          })
          .join('')}
        ${sparkle(200, 178, 5.5, '#FFFFFF')}
      </g>`;

    case 'neck_gold_chain': // Ch.6 Runway Rebel: Chunky Cuban-Link Gold Chain + Paw Charm
      return `<g>
        <path d="M172 168 Q200 181 228 168" stroke="url(#fm-3d-gold)" stroke-width="6.5" stroke-dasharray="6 3" fill="none"/>
        <path d="M172 168 Q200 181 228 168" stroke="${INK}" stroke-width="1.4" stroke-dasharray="6 3" fill="none"/>
        <circle cx="200" cy="187" r="7.5" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <circle cx="200" cy="188" r="2.6" fill="#5A3008"/><circle cx="197" cy="184.5" r="1.3" fill="#5A3008"/><circle cx="203" cy="184.5" r="1.3" fill="#5A3008"/>
      </g>`;

    case 'neck_crystal_bow': // Ch.8 Moonlight Gala: Midnight Satin Tuxedo Bow + Diamond Center
      return `<g>
        <path d="M172 167 Q200 176 228 167 L226 173 Q200 182 174 173 Z" fill="url(#fm-3d-midnight)" ${S_THIN}/>
        <g transform="translate(200, 176)">
          <path d="M-22 -8 C-25 1 -21 10 -3 3 L3 3 C21 10 25 1 22 -8 C14 -12 4 -4 0 -1 C-4 -4 -14 -12 -22 -8 Z" fill="url(#fm-3d-midnight)" ${S}/>
          <polygon points="0,-6 5,0 0,6 -5,0" fill="#FFFFFF" stroke="url(#fm-3d-silver)" stroke-width="1.4"/>
          ${sparkle(0, 0, 5.5, '#FFFFFF')}
        </g>
      </g>`;

    case 'neck_ruby_locket': // Lv.15 XP Exclusive: Gold Velvet Collar + Glowing Ruby Heart Pendant
      return `<g>
        <path d="M171 167 Q200 177 229 167 L227 174 Q200 184 173 174 Z" fill="url(#fm-3d-crimson)" ${S}/>
        <path d="M174 171 Q200 180 226 171" stroke="url(#fm-3d-gold)" stroke-width="2" fill="none"/>
        <path d="M200 194 C191 188 190 180 195 178 C197.8 176.8 199.5 179.5 200 181 C200.5 179.5 202.2 176.8 205 178 C210 180 209 188 200 194 Z" fill="url(#fm-3d-crimson)" stroke="url(#fm-3d-gold)" stroke-width="2"/>
        ${sparkle(200, 184, 5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

function renderEyewearLayer(eyeId) {
  switch (eyeId) {
    case 'eye_round': // Rose-Gold Wireframe Round Glasses with Translucent Glass Glare
      return `<g>
        <circle cx="185" cy="143" r="11" fill="rgba(166,242,248,0.34)" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
        <circle cx="215" cy="143" r="11" fill="rgba(166,242,248,0.34)" stroke="url(#fm-pal-gold)" stroke-width="3.2"/>
        <path d="M196 142 Q200 139 204 142" stroke="url(#fm-pal-gold)" stroke-width="2.8"/>
        <path d="M179 138 L185 135 M209 138 L215 135" stroke="rgba(255,255,255,0.85)" stroke-width="2.2"/>
      </g>`;

    case 'eye_coastal': // Coastal Turquoise Retro Wayfarer Shades
      return `<g>
        <rect x="172" y="135" width="24" height="16" rx="5" fill="#1C3F4D" stroke="url(#fm-pal-turquoise)" stroke-width="3.4"/>
        <rect x="204" y="135" width="24" height="16" rx="5" fill="#1C3F4D" stroke="url(#fm-pal-turquoise)" stroke-width="3.4"/>
        <line x1="196" y1="140" x2="204" y2="140" stroke="url(#fm-pal-turquoise)" stroke-width="3.2"/>
        <path d="M177 146 L186 139 M209 146 L218 139" stroke="rgba(190,252,255,0.75)" stroke-width="2.2"/>
      </g>`;

    case 'eye_hearts': // Plump Glossy Ruby Heart Shades with Glass Highlights
      return `<g>
        <path d="M185 153 C174 146 172 137 179 134 C182.8 132.8 185 136 185 138.2 C185 136 187.2 132.8 191 134 C198 137 196 146 185 153 Z" fill="url(#fm-pal-berry)" ${S}/>
        <path d="M215 153 C204 146 202 137 209 134 C212.8 132.8 215 136 215 138.2 C215 136 217.2 132.8 221 134 C228 137 226 146 215 153 Z" fill="url(#fm-pal-berry)" ${S}/>
        <line x1="195" y1="141" x2="205" y2="141" stroke="url(#fm-pal-gold)" stroke-width="2.8"/>
        <ellipse cx="180" cy="139" rx="2.6" ry="1.3" transform="rotate(-25 180 139)" fill="rgba(255,255,255,0.75)"/>
        <ellipse cx="210" cy="139" rx="2.6" ry="1.3" transform="rotate(-25 210 139)" fill="rgba(255,255,255,0.75)"/>
      </g>`;

    case 'eye_aviators': // NEW SHOWSTOPPER: Rose-Gold Sunset Mirrored Aviators!
      return `<g>
        <line x1="173" y1="135" x2="227" y2="135" stroke="url(#fm-pal-gold)" stroke-width="2.6"/>
        <path d="M173 136 L197 136 C198 150 191 157 183 156 C174 155 171 146 173 136 Z" fill="url(#fm-pal-turquoise)" stroke="url(#fm-pal-gold)" stroke-width="2.8"/>
        <path d="M227 136 L203 136 C202 150 209 157 217 156 C226 155 229 146 227 136 Z" fill="url(#fm-pal-turquoise)" stroke="url(#fm-pal-gold)" stroke-width="2.8"/>
        <path d="M176 149 L192 138 M206 149 L222 138" stroke="rgba(255,255,255,0.78)" stroke-width="2.4"/>
      </g>`;

    case 'eye_stars': // Hollywood Golden Star Shades with Sparkling Amethyst Lenses
      return `<g>
        <polygon points="185,130 189,138.5 198,138.5 191,144 193.5,153 185,147.8 176.5,153 179,144 172,138.5 181,138.5" fill="url(#fm-pal-gold)" ${S}/>
        <polygon points="215,130 219,138.5 228,138.5 221,144 223.5,153 215,147.8 206.5,153 209,144 202,138.5 211,138.5" fill="url(#fm-pal-gold)" ${S}/>
        <polygon points="185,135 187.5,140.5 193,140.5 188.8,144 190.2,149 185,146 179.8,149 181.2,144 177,140.5 182.5,140.5" fill="url(#fm-pal-lavender)"/>
        <polygon points="215,135 217.5,140.5 223,140.5 218.8,144 220.2,149 215,146 209.8,149 211.2,144 207,140.5 212.5,140.5" fill="url(#fm-pal-lavender)"/>
        <line x1="195" y1="141" x2="205" y2="141" stroke="url(#fm-pal-gold)" stroke-width="2.6"/>
      </g>`;

    case 'eye_splash_goggles': // Ch.2 Puddle Glam: Aqua Puddle-Proof Swim Goggles
      return `<g>
        <line x1="168" y1="142" x2="232" y2="142" stroke="url(#fm-3d-gold)" stroke-width="3.6"/>
        <ellipse cx="185" cy="143" rx="12" ry="9" fill="rgba(54,232,238,0.68)" stroke="url(#fm-3d-turq)" stroke-width="3.6"/>
        <ellipse cx="215" cy="143" rx="12" ry="9" fill="rgba(54,232,238,0.68)" stroke="url(#fm-3d-turq)" stroke-width="3.6"/>
        <path d="M179 139 L187 137 M209 139 L217 137" stroke="#FFFFFF" stroke-width="2.2"/>
      </g>`;

    case 'eye_mirror_visor': // Ch.6 Runway Rebel: Iridescent Futuristic Shield Visor
      return `<g>
        <path d="M170 135 Q200 131 230 135 L226 150 Q212 154 202 147 L198 147 Q188 154 174 150 Z" fill="url(#fm-3d-lavender)" stroke="url(#fm-3d-turq)" stroke-width="2.8"/>
        <path d="M177 146 L195 136 M206 146 L224 136" stroke="rgba(255,255,255,0.75)" stroke-width="2.4"/>
        ${sparkle(226, 136, 4.2, '#FFFFFF')}
      </g>`;

    case 'eye_diamond_shades': // Lv.19 XP Exclusive: Rose-Gold Crystal Butterfly Shades
      return `<g>
        <path d="M168 133 C178 130 193 135 196 143 C194 153 185 156 177 151 C170 147 167 140 168 133 Z" fill="url(#fm-3d-rosegold)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <path d="M232 133 C222 130 207 135 204 143 C206 153 215 156 223 151 C230 147 233 140 232 133 Z" fill="url(#fm-3d-rosegold)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <line x1="196" y1="143" x2="204" y2="143" stroke="url(#fm-3d-gold)" stroke-width="2.6"/>
        ${sparkle(170, 134, 4.5, '#FFFFFF')}${sparkle(230, 134, 4.5, '#FFFFFF')}
      </g>`;

    default:
      return '';
  }
}

function renderHatLayer(hatId) {
  switch (hatId) {
    case 'hat_beanie': // Cable-Knit Coral Beanie + Ribbed Folded Cuff + Fluffy Pom
      return `<g>
        <ellipse cx="200" cy="121" rx="26" ry="4" fill="rgba(30,16,8,0.22)"/>
        <circle cx="200" cy="94" r="8.5" fill="url(#fm-pal-cream)" ${S}/>
        <path d="M196 91 Q200 88 204 91" stroke="#D9BFA0" stroke-width="1.6"/>
        <path d="M177 119 C177 96 223 96 223 119 Z" fill="url(#fm-pal-coral)" ${S}/>
        <path d="M189 101 Q187 110 187 116 M200 99 L200 116 M211 101 Q213 110 213 116" stroke="rgba(148,26,14,0.34)" stroke-width="2"/>
        <rect x="174" y="113" width="52" height="11" rx="5.5" fill="#C43825" ${S}/>
        <path d="M182 114 L182 123 M191 114 L191 123 M200 114 L200 123 M209 114 L209 123 M218 114 L218 123" stroke="rgba(255,220,210,0.38)" stroke-width="1.6"/>
      </g>`;

    case 'hat_sunhat': // Woven Straw Sunhat + Turquoise Silk Band + Coral Bow
      return `<g>
        <ellipse cx="200" cy="120" rx="37" ry="8.5" fill="url(#fm-pal-biscuit)" ${S}/>
        <ellipse cx="200" cy="120" rx="30" ry="6" fill="none" stroke="#C47E2B" stroke-width="1.4" stroke-dasharray="4 3"/>
        <path d="M178 118 C178 99 222 99 222 118 Z" fill="#FFE8A8" ${S}/>
        <path d="M179 112 Q200 118 221 112 L221 118 Q200 124 179 118 Z" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <path d="M214 112 C222 106 227 112 220 116 C227 120 222 125 215 119 Z" fill="url(#fm-pal-coral)" ${S_THIN}/>
        <circle cx="215" cy="116" r="3" fill="url(#fm-pal-gold)"/>
      </g>`;

    case 'hat_beret': // NEW SHOWSTOPPER: Tilted Velvet Strawberry Beret with Seeds & Green Leaf Stem!
      return `<g transform="translate(200, 111) rotate(-9)">
        <ellipse cx="0" cy="9" rx="22" ry="5" fill="#9E1E3C" ${S_THIN}/>
        <path d="M-27 3 C-29 -14 -10 -18 2 -18 C18 -18 29 -10 27 3 C25 12 13 14 0 14 C-14 14 -25 12 -27 3 Z" fill="url(#fm-pal-berry)" ${S}/>
        <ellipse cx="-12" cy="-2" rx="1.6" ry="2.6" fill="#FFF2A8"/>
        <ellipse cx="-1" cy="4" rx="1.6" ry="2.6" fill="#FFF2A8"/>
        <ellipse cx="11" cy="-2" rx="1.6" ry="2.6" fill="#FFF2A8"/>
        <ellipse cx="17" cy="6" rx="1.5" ry="2.4" fill="#FFF2A8"/>
        <path d="M-11 -16 L0 -12 L11 -16 L6 -9 L0 -11 L-6 -9 Z" fill="url(#fm-pal-sage)" ${S_THIN}/>
        <path d="M0 -14 Q3 -23 9 -22" stroke="#1C8544" stroke-width="3.2"/>
        <ellipse cx="-10" cy="-10" rx="6" ry="2.2" transform="rotate(-18 -10 -10)" fill="rgba(255,255,255,0.45)"/>
      </g>`;

    case 'hat_detective': // Checkered Tweed Deerstalker + Ribbon Bow
      return `<g>
        <ellipse cx="200" cy="119" rx="31" ry="6.5" fill="url(#fm-pal-leather)" ${S}/>
        <path d="M176 118 C177 97 223 97 224 118 Z" fill="url(#fm-pal-wood)" ${S}/>
        <path d="M188 101 L187 118 M200 99 L200 118 M212 101 L213 118 M179 110 L221 110" stroke="rgba(90,48,18,0.34)" stroke-width="1.6"/>
        <path d="M193 99 C190 93 198 94 200 99 C202 94 210 93 207 99 Z" fill="url(#fm-pal-turquoise)" ${S_THIN}/>
        <circle cx="200" cy="100" r="3" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>`;

    case 'hat_flowers': // Lush Woven Emerald Vine + 5 Multi-Petal Blossoms
      return `<g>
        <path d="M173 118 Q200 107 227 118" stroke="#1E8C49" stroke-width="5.5" fill="none"/>
        <ellipse cx="174" cy="119" rx="5.5" ry="3" transform="rotate(-25 174 119)" fill="url(#fm-pal-sage)" ${S_THIN}/>
        <ellipse cx="226" cy="119" rx="5.5" ry="3" transform="rotate(25 226 119)" fill="url(#fm-pal-sage)" ${S_THIN}/>
        <g transform="translate(182, 114)">
          <circle cx="0" cy="-4.5" r="3.8" fill="#FFF" ${S_THIN}/><circle cx="4.5" cy="0" r="3.8" fill="#FFF" ${S_THIN}/>
          <circle cx="0" cy="4.5" r="3.8" fill="#FFF" ${S_THIN}/><circle cx="-4.5" cy="0" r="3.8" fill="#FFF" ${S_THIN}/>
          <circle cx="0" cy="0" r="3.2" fill="url(#fm-pal-gold)"/>
        </g>
        <g transform="translate(218, 114)">
          <circle cx="0" cy="-4.5" r="3.8" fill="#FFF" ${S_THIN}/><circle cx="4.5" cy="0" r="3.8" fill="#FFF" ${S_THIN}/>
          <circle cx="0" cy="4.5" r="3.8" fill="#FFF" ${S_THIN}/><circle cx="-4.5" cy="0" r="3.8" fill="#FFF" ${S_THIN}/>
          <circle cx="0" cy="0" r="3.2" fill="url(#fm-pal-turquoise)"/>
        </g>
        <g transform="translate(200, 109)">
          <circle cx="0" cy="-5.5" r="4.6" fill="url(#fm-pal-berry)" ${S_THIN}/><circle cx="5.5" cy="-1" r="4.6" fill="url(#fm-pal-berry)" ${S_THIN}/>
          <circle cx="3.5" cy="5" r="4.6" fill="url(#fm-pal-berry)" ${S_THIN}/><circle cx="-3.5" cy="5" r="4.6" fill="url(#fm-pal-berry)" ${S_THIN}/>
          <circle cx="-5.5" cy="-1" r="4.6" fill="url(#fm-pal-berry)" ${S_THIN}/>
          <circle cx="0" cy="0.5" r="4" fill="url(#fm-pal-gold-rad)"/>
        </g>
      </g>`;

    case 'hat_crown': // Crimson Velvet Lined Sculpted Jeweled Golden Crown!
      return `<g>
        <path d="M185 117 C187 99 213 99 215 117 Z" fill="url(#fm-pal-berry)" ${S_THIN}/>
        <polygon points="181,120 184,98 193,109 200,92 207,109 216,98 219,120" fill="url(#fm-pal-gold)" ${S}/>
        <rect x="181" y="115" width="38" height="7" rx="3" fill="url(#fm-pal-gold-rad)" ${S_THIN}/>
        <circle cx="184" cy="97" r="2.6" fill="#FFF8D4" ${S_THIN}/>
        <circle cx="200" cy="91" r="3.2" fill="#FFF8D4" ${S_THIN}/>
        <circle cx="216" cy="97" r="2.6" fill="#FFF8D4" ${S_THIN}/>
        <circle cx="200" cy="111" r="3.5" fill="url(#fm-pal-berry)" ${S_THIN}/>
        <circle cx="190" cy="113" r="2.3" fill="url(#fm-pal-turquoise)"/>
        <circle cx="210" cy="113" r="2.3" fill="url(#fm-pal-turquoise)"/>
      </g>`;

    case 'hat_explorer': // XP Prize: Trailblazer Safari Adventure Hat + Paw Compass Badge
      return `<g>
        <ellipse cx="200" cy="119" rx="35" ry="7.5" fill="url(#fm-pal-wood)" ${S}/>
        <path d="M177 117 C178 96 222 96 223 117 Z" fill="url(#fm-pal-biscuit)" ${S}/>
        <path d="M178 111 Q200 117 222 111 L222 116 Q200 122 178 116 Z" fill="url(#fm-pal-sage)" ${S_THIN}/>
        <circle cx="200" cy="112" r="4.8" fill="url(#fm-pal-gold)" ${S_THIN}/>
      </g>`;

    case 'hat_croissant': // Ch.1 Café Couture: Flaky Golden Croissant Plush Beret
      return `<g transform="translate(200, 112) rotate(-6)">
        <path d="M-28 6 C-26 -14 -8 -18 0 -18 C8 -18 26 -14 28 6 C22 12 16 6 12 9 C6 13 -6 13 -12 9 C-16 6 -22 12 -28 6 Z" fill="url(#fm-pal-biscuit)" ${S}/>
        <path d="M-14 -14 Q-12 0 -11 9 M0 -18 L0 11 M14 -14 Q12 0 11 9" stroke="#A65E18" stroke-width="2"/>
        <ellipse cx="-6" cy="-9" rx="6" ry="2.2" fill="rgba(255,255,255,0.48)"/>
      </g>`;

    case 'hat_daisy_visor': // Ch.3 Picnic Soirée: Woven Straw Visor + Daisy Trim
      return `<g>
        <path d="M174 117 Q200 109 226 117 L232 124 Q200 118 168 124 Z" fill="url(#fm-pal-biscuit)" ${S}/>
        <path d="M175 113 Q200 107 225 113 L225 118 Q200 112 175 118 Z" fill="url(#fm-3d-blush)" ${S_THIN}/>
        <circle cx="187" cy="113" r="4.5" fill="#FFFFFF" ${S_THIN}/><circle cx="187" cy="113" r="2" fill="url(#fm-pal-gold)"/>
        <circle cx="213" cy="113" r="4.5" fill="#FFFFFF" ${S_THIN}/><circle cx="213" cy="113" r="2" fill="url(#fm-pal-gold)"/>
      </g>`;

    case 'hat_trapper': // Ch.4 Lodge Luxury: Plaid Trapper Hat + Fluffy Faux-Fur Earflaps
      return `<g>
        <path d="M174 118 C174 96 226 96 226 118 Z" fill="url(#fm-3d-crimson)" ${S}/>
        <path d="M174 118 C174 96 226 96 226 118 Z" fill="url(#fm-pat-plaid)"/>
        <rect x="176" y="109" width="48" height="11" rx="5.5" fill="url(#fm-3d-shearling)" ${S_THIN}/>
        <ellipse cx="173" cy="122" rx="6" ry="11" fill="url(#fm-3d-shearling)" ${S_THIN}/>
        <ellipse cx="227" cy="122" rx="6" ry="11" fill="url(#fm-3d-shearling)" ${S_THIN}/>
      </g>`;

    case 'hat_salon_turban': // Ch.5 Salon Atelier: Rose-Gold Satin Turban + Pearl Brooch
      return `<g>
        <path d="M175 119 C173 95 227 95 225 119 Q200 124 175 119 Z" fill="url(#fm-3d-rosegold)" ${S}/>
        <path d="M177 107 Q200 118 223 107 M182 100 Q200 111 218 100" stroke="rgba(255,255,255,0.45)" stroke-width="2" fill="none"/>
        <circle cx="200" cy="111" r="5" fill="url(#fm-pal-pearl)" ${S_THIN}/>
        ${sparkle(200, 102, 4.5, '#FFF8D0')}
      </g>`;

    case 'hat_chef_toque': // Ch.7 Bake-Off Couture: Puffy Patisserie Chef Toque + Gold Band
      return `<g>
        <circle cx="187" cy="98" r="11" fill="#FFFFFF" ${S}/>
        <circle cx="213" cy="98" r="11" fill="#FFFFFF" ${S}/>
        <circle cx="200" cy="92" r="12.5" fill="#FFFFFF" ${S}/>
        <rect x="180" y="102" width="40" height="17" rx="3" fill="#FFFDF8" ${S}/>
        <rect x="180" y="113" width="40" height="6" rx="2" fill="url(#fm-3d-gold)" ${S_THIN}/>
      </g>`;

    case 'hat_diamond_tiara': // Ch.8 Moonlight Gala: Crystalline Diamond Star Tiara
      return `<g>
        <path d="M179 119 Q200 113 221 119" stroke="url(#fm-3d-silver)" stroke-width="4" fill="none"/>
        <polygon points="181,118 187,104 194,112 200,95 206,112 213,104 219,118" fill="url(#fm-3d-silver)" ${S_THIN}/>
        <polygon points="200,91 203.5,97 200,103 196.5,97" fill="#FFFFFF"/>
        ${sparkle(200, 91, 5.5, '#FFFFFF')}${sparkle(186, 103, 4, '#C8FCFD')}${sparkle(214, 103, 4, '#C8FCFD')}
      </g>`;

    case 'hat_emerald_crown': // Lv.13 XP Exclusive: Emerald Imperial Velvet Crown
      return `<g>
        <path d="M185 117 C187 99 213 99 215 117 Z" fill="url(#fm-3d-emerald)" ${S_THIN}/>
        <polygon points="180,120 183,97 193,109 200,90 207,109 217,97 220,120" fill="url(#fm-3d-gold)" ${S}/>
        <rect x="180" y="114" width="40" height="7" rx="3" fill="url(#fm-3d-gold)" ${S_THIN}/>
        <polygon points="200,106 204,111 200,116 196,111" fill="url(#fm-3d-emerald)" ${S_THIN}/>
        ${sparkle(200, 88, 5, '#FFF8D0')}
      </g>`;

    case 'hat_celestial_halo': // Lv.23 XP Exclusive: Radiant Diamond Celestial Star Halo
      return `<g transform="translate(200, 114)">
        <path d="M-24 4 Q0 -4 24 4" stroke="url(#fm-3d-gold)" stroke-width="3.6" fill="none"/>
        <path d="M-20 1 L-26 -11 M-10 -2 L-13 -17 M0 -3 L0 -22 M10 -2 L13 -17 M20 1 L26 -11" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <circle cx="0" cy="-22" r="3.4" fill="#FFFFFF"/>
        ${sparkle(0, -23, 6, '#FFFFFF')}${sparkle(-18, -12, 4.5, '#FFF8D0')}${sparkle(18, -12, 4.5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

/** Determine whether Farrah has earned her Boutique Styled Sparkle Aura */
function hasStyledAura(dressEquip) {
  const slots = [dressEquip.hat, dressEquip.neck, dressEquip.outfit, dressEquip.eyewear];
  let equippedCount = 0;
  let hasRareOrRoyal = false;
  for (const id of slots) {
    if (!id || id.endsWith('_none')) continue;
    equippedCount += 1;
    const r = RARITY_BY_ID[id];
    if (r === 'rare' || r === 'royal') hasRareOrRoyal = true;
  }
  return equippedCount >= 2 || hasRareOrRoyal;
}

/** Render Farrah's interactive Woven Toy Basket beside her bed (fills up visually as you add toys!) */
function renderToyBasketProp(toyBasket = []) {
  const count = toyBasket.length;
  const maxTier = count > 0 ? Math.max(...toyBasket.map((t) => t.tier || 1)) : 0;

  let peekingToys = '';
  if (count >= 1) {
    peekingToys += `
      <circle cx="62" cy="186" r="9.5" fill="url(#fm-pal-lime)" ${S_THIN}/>
      <path d="M56 180 Q62 186 56 192" stroke="#FFFFFF" stroke-width="1.8"/>
    `;
  }
  if (count >= 2 || maxTier >= 2) {
    peekingToys += `
      <circle cx="84" cy="184" r="9" fill="url(#fm-pal-gold-rad)" ${S_THIN}/>
      <path d="M91 184 C97 184 97 189 90 190 Z" fill="url(#fm-pal-coral)" ${S_THIN}/>
      <circle cx="86" cy="182" r="1.6" fill="${INK}"/>
    `;
  }
  if (count >= 3 || maxTier >= 3) {
    peekingToys += `
      <circle cx="73" cy="179" r="8" fill="url(#fm-pal-berry)" ${S_THIN}/>
      <circle cx="73" cy="179" r="3.8" fill="#FFD6E2"/>
    `;
  }

  return `<g class="fm-home-toy-basket" transform="translate(0, 8)">
    <ellipse cx="73" cy="222" rx="28" ry="6.5" fill="rgba(46,24,12,0.25)"/>
    ${peekingToys}
    <path d="M46 192 L100 192 L93 218 C92 221 86 223 73 223 C60 223 54 221 53 218 Z" fill="url(#fm-pal-wood)" ${S}/>
    <path d="M50 202 L96 202 M52 211 L94 211 M62 194 L63 220 M73 194 L73 221 M84 194 L83 220" stroke="#7A4418" stroke-width="1.6"/>
    <path d="M44 190 L102 190 L100 198 Q93 202 86 198 Q79 202 73 198 Q67 202 60 198 Q53 202 46 198 Z" fill="url(#fm-pal-coral)" ${S_THIN}/>
    <rect x="43" y="186" width="60" height="7" rx="3.5" fill="#FCE0B4" ${S_THIN}/>
    <circle cx="73" cy="209" r="7" fill="url(#fm-pal-gold-rad)" ${S_THIN}/>
    <circle cx="73" cy="211" r="2.2" fill="${INK}"/>
    <circle cx="70" cy="208" r="1.2" fill="${INK}"/><circle cx="73" cy="206.8" r="1.2" fill="${INK}"/><circle cx="76" cy="208" r="1.2" fill="${INK}"/>
    ${count > 0 ? sparkle(96, 178, 5, '#FFF5B0') : ''}
  </g>`;
}

/**
 * Render the complete boutique layered Home Stage SVG overlay.
 * @param {{ house: string, bed: string, rug: string, yard: string }} homeEquip
 * @param {{ hat: string, neck: string, outfit: string, eyewear: string }} dressEquip
 * @param {'idle' | 'happy' | 'munch'} mood
 * @param {Array<{ chain: string, tier: number }>} [toyBasket=[]]
 */
export function renderHomeSceneSvg(homeEquip, dressEquip, mood = 'idle', toyBasket = []) {
  const toyCount = Math.min(3, toyBasket.length);
  const maxToyTier = toyCount > 0 ? Math.min(3, Math.max(...toyBasket.map((t) => t.tier || 1))) : 0;
  const key = `home_scene:${homeEquip.house}:${homeEquip.bed}:${homeEquip.rug}:${homeEquip.yard}|${dressEquip.hat}:${dressEquip.neck}:${dressEquip.outfit}:${dressEquip.eyewear}|${mood}|${toyCount}:${maxToyTier}`;
  return cachedSvg(key, () => {
    const eyes =
    mood === 'happy' || mood === 'munch'
      ? `<path d="M180 143 Q185.5 136.5 191 143" ${S}/><path d="M209 143 Q214.5 136.5 220 143" ${S}/>`
      : `<circle cx="185.5" cy="143" r="5.3" fill="#462413"/><circle cx="214.5" cy="143" r="5.3" fill="#462413"/>
         <circle cx="185.5" cy="143" r="3.4" fill="${INK}"/><circle cx="214.5" cy="143" r="3.4" fill="${INK}"/>
         <circle cx="183.4" cy="140.8" r="2.1" fill="#FFF"/><circle cx="187.3" cy="145" r="1" fill="#FFF"/>
         <circle cx="212.4" cy="140.8" r="2.1" fill="#FFF"/><circle cx="216.3" cy="145" r="1" fill="#FFF"/>`;

  const mouth =
    mood === 'munch'
      ? `<ellipse cx="200" cy="158.5" rx="6.2" ry="5" fill="#F27289" ${S}/>`
      : `<path d="M192.5 156 Q200 161.5 207.5 156" ${S}/><path d="M196 158 Q200 166.8 204 158" fill="#FF8599" ${S_THIN}/>`;

  const auraSvg = hasStyledAura(dressEquip)
    ? `<g class="fm-style-aura">
        ${sparkle(154, 128, 6.5, '#FFF8C4')}
        ${sparkle(248, 122, 7.5, '#FFF2A8')}
        ${sparkle(156, 176, 5, '#C8FCFD')}
        ${sparkle(246, 174, 5.5, '#FFD4E2')}
      </g>`
    : '';

  return `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${homeEquip.house === 'house_tent' ? renderTentBackdropSvg() : ''}
    ${renderYardOverlay(homeEquip.yard)}
    ${renderRug(homeEquip.rug)}
    ${renderToyBasketProp(toyBasket)}
    ${renderBed(homeEquip.bed)}

    <!-- Ultra-Detailed Boutique Tri-Color Farrah the Corgi -->
    <g class="fm-farrah-root">
      ${auraSvg}
      <!-- Soft contact shadow on bed -->
      <ellipse cx="200" cy="209" rx="42" ry="9.5" fill="rgba(46,24,12,0.28)"/>
      <!-- Fluffy tan & white bobtail tuft -->
      <ellipse cx="238" cy="189" rx="11.5" ry="8.5" transform="rotate(-18 238 189)" fill="url(#fm-pal-corgi-tan)" ${S}/>
      <ellipse cx="241" cy="187" rx="5.5" ry="3.8" fill="#FFFFFF"/>
      <!-- Sitting Tri-Color Body (sleek black saddle + warm tan flanks + fluffy scalloped chest ruff) -->
      <ellipse cx="200" cy="187" rx="35.5" ry="27.5" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <ellipse cx="200" cy="190" rx="29.5" ry="22.5" fill="url(#fm-pal-corgi-tan)"/>
      <!-- Fluffy Scalloped Snow-White Chest Ruff -->
      <path d="M179 173 C176 191 183 206 200 207 C217 206 224 191 221 173 Q211 183 206 179 Q200 187 194 179 Q189 183 179 173 Z" fill="#FFFFFF"/>
      <!-- Outfit Layer hugs Farrah's torso -->
      ${renderOutfitLayer(dressEquip.outfit)}
      <!-- Adorable white corgi paws with soft toe seams -->
      <ellipse cx="182" cy="207.5" rx="11.5" ry="7.2" fill="#FFFFFF" ${S}/>
      <path d="M179 208 L179 213.5 M185 208 L185 213.5" stroke="#CBB7A4" stroke-width="1.5"/>
      <ellipse cx="218" cy="207.5" rx="11.5" ry="7.2" fill="#FFFFFF" ${S}/>
      <path d="M215 208 L215 213.5 M221 208 L221 213.5" stroke="#CBB7A4" stroke-width="1.5"/>
      <!-- Neckwear Layer sits naturally over ruff/outfit -->
      ${renderNeckLayer(dressEquip.neck)}
      <!-- Big Iconic Upright Tri-Color Corgi Ears with Fluffy Inner Ear Tufts -->
      <path d="M171 134 L158 95 C158 90 175 93 189 114 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M173 127 L165 103 L182 116 Z" fill="#FFAAB5"/>
      <path d="M170 119 L176 121 M168 113 L174 116" stroke="#FFF4F6" stroke-width="1.6"/>
      <path d="M229 134 L242 95 C242 90 225 93 211 114 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M227 127 L235 103 L218 116 Z" fill="#FFAAB5"/>
      <path d="M230 119 L224 121 M232 113 L226 116" stroke="#FFF4F6" stroke-width="1.6"/>
      <!-- Fluffy Cheek Fur Tufts + Head Base -->
      <path d="M167 146 L163 149 L169 152 M233 146 L237 149 L231 152" fill="url(#fm-pal-corgi-tan)" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="200" cy="145" rx="32" ry="26.5" fill="url(#fm-pal-corgi-tan)" ${S}/>
      <!-- Glossy Tri-Color Black Head Cap -->
      <path d="M168.5 142 C168.5 119 183 114 200 114 C217 114 231.5 119 231.5 142 C223 133 214 128.5 205 133 L200 123.5 L195 133 C186 128.5 177 133 168.5 142 Z" fill="url(#fm-pal-corgi-dark)" ${S}/>
      <path d="M179 121 Q190 117 197 119" stroke="rgba(255,255,255,0.3)" stroke-width="2.4"/>
      <!-- Snow-White Forehead Blaze & Contoured Fluffy Muzzle -->
      <path d="M194.5 118.5 L205.5 118.5 L208 144 C220 147 221 165.5 200 168.5 C179 165.5 180 147 192 144 Z" fill="#FFFFFF"/>
      <!-- Iconic Expressive Tan Eyebrows -->
      <ellipse cx="185.5" cy="132.5" rx="5.8" ry="3.4" transform="rotate(-12 185.5 132.5)" fill="#FFBA6B"/>
      <ellipse cx="214.5" cy="132.5" rx="5.8" ry="3.4" transform="rotate(12 214.5 132.5)" fill="#FFBA6B"/>
      <!-- Soft Warm Rosy Cheeks -->
      <ellipse cx="174.5" cy="151.5" rx="5.4" ry="3.8" fill="#FF8E9E" opacity="0.6"/>
      <ellipse cx="225.5" cy="151.5" rx="5.4" ry="3.8" fill="#FF8E9E" opacity="0.6"/>
      <!-- Layered Chestnut Eyes, Glossy Nose & Happy Expression -->
      ${eyes}
      <ellipse cx="200" cy="151.5" rx="6" ry="4.1" fill="${INK}"/>
      <ellipse cx="198" cy="150" rx="2.2" ry="1" fill="rgba(255,255,255,0.6)"/>
      ${mouth}
      <!-- Eyewear & Hat Layers -->
      ${renderEyewearLayer(dressEquip.eyewear)}
      ${renderHatLayer(dressEquip.hat)}
    </g>
  </svg>`;
  });
}
