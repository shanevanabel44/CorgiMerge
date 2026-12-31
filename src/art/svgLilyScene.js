/**
 * FarrahMerge — Full-Body 3D-Animated Lily Boutique Garment Renderer (400×600)
 * Composites Pixar/3D-animation-style soft-lit garments directly onto Lily's
 * transparent full-body 3D render (`assets/chars/lily_3d_fullbody.png`).
 *
 * Anatomy measured pixel-by-pixel in 400×600 space:
 * - Hair crown: y=48..75 (x=161..238)
 * - Eyes center: y=104 (left x=182, right x=216)
 * - Shoulders/Straps: y=166..178 (x=144..256), tank torso x=158..242 -> waist x=164..235 (y=255) -> hem x=151..248 (y=302)
 * - Hips/Shorts: y=300..366 (x=145..254), thighs left 152..196 / right 203..248
 * - Calves/Ankles: y=415..530 (left 162..192 -> 170..186, right 207..238 -> 212..228)
 * - Feet/Shoes: y=536..571 (left 154..190, right 209..245)
 *
 * Zero harsh 2D comic outlines — uses cylindrical 3D gradients (`#fm-3d-*`),
 * soft ambient-occlusion contact shadows, and subtle fabric highlights!
 * Zero internal SVG id= attributes.
 */

import { cachedSvg, sparkle } from './svgPrimitives.js';
import { LILY_MAP } from '../data/home.js';

export const LILY_3D_BASE_URL = './assets/chars/lily_3d_fullbody.png';

const AO = 'rgba(54, 30, 16, 0.22)';
const EDGE = 'stroke="rgba(54, 30, 16, 0.24)" stroke-width="1.15"';
const SHEEN = 'rgba(255, 255, 255, 0.36)';

/** 1. SHOES (left foot 154..190, right foot 209..245, y=536..572) */
function renderLilyShoesLayer(shoeId) {
  switch (shoeId) {
    case 'lily_shoe_sneakers': // Crisp White Coastal Canvas Sneakers + Turquoise Sole
      return `<g>
        <!-- Left Sneaker -->
        <path d="M168 534 Q178 539 188 535 L191 554 C191 564 182 572 167 572 C154 572 151 564 155 554 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <path d="M153 561 Q172 567 190 559 L190 566 C188 571 178 573 166 573 C154 573 151 567 153 561 Z" fill="url(#fm-3d-turq)"/>
        <path d="M168 544 L181 545 M166 550 L179 551" stroke="#EE6450" stroke-width="2.2"/>
        <!-- Right Sneaker -->
        <path d="M211 535 Q221 539 231 534 L244 554 C248 564 245 572 232 572 C217 572 208 564 208 554 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <path d="M209 559 Q227 567 246 561 C248 567 245 573 233 573 C221 573 211 571 209 566 Z" fill="url(#fm-3d-turq)"/>
        <path d="M218 545 L231 544 M220 551 L233 550" stroke="#EE6450" stroke-width="2.2"/>
      </g>`;

    case 'lily_shoe_rainboots': // Glossy Sunny Yellow Puddle Wellies (mid-calf!)
      return `<g>
        <!-- Left Boot -->
        <path d="M163 476 Q177 480 191 476 L190 552 C190 564 182 572 167 572 C154 572 151 564 156 552 L166 520 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <path d="M153 563 Q172 569 190 562 L189 570 Q171 575 154 570 Z" fill="#4A2E1A"/>
        <path d="M170 486 L168 536" stroke="${SHEEN}" stroke-width="3.2"/>
        <ellipse cx="177" cy="477" rx="14" ry="3.2" fill="#B8710A" opacity="0.45"/>
        <!-- Right Boot -->
        <path d="M208 476 Q222 480 236 476 L233 520 L243 552 C248 564 245 572 232 572 C217 572 209 564 209 552 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <path d="M209 562 Q227 569 246 563 L245 570 Q228 575 210 570 Z" fill="#4A2E1A"/>
        <path d="M219 486 L221 536" stroke="${SHEEN}" stroke-width="3.2"/>
        <ellipse cx="222" cy="477" rx="14" ry="3.2" fill="#B8710A" opacity="0.45"/>
      </g>`;

    case 'lily_shoe_wedges': // Woven Coral Espadrille Wedges + Ankle Ties
      return `<g>
        <!-- Left Wedge -->
        <path d="M154 556 Q172 563 190 556 L189 569 C186 573 157 573 154 567 Z" fill="url(#fm-3d-khaki)" ${EDGE}/>
        <path d="M156 551 Q172 544 188 552 L187 560 Q172 556 155 560 Z" fill="url(#fm-3d-coral)"/>
        <path d="M168 530 L187 539 M187 530 L168 539" stroke="#EE6450" stroke-width="2.2"/>
        <!-- Right Wedge -->
        <path d="M209 556 Q227 563 245 556 L245 567 C242 573 213 573 210 569 Z" fill="url(#fm-3d-khaki)" ${EDGE}/>
        <path d="M211 552 Q227 544 243 551 L244 560 Q227 556 212 560 Z" fill="url(#fm-3d-coral)"/>
        <path d="M212 530 L231 539 M231 530 L212 539" stroke="#EE6450" stroke-width="2.2"/>
      </g>`;

    case 'lily_shoe_hiking': // Laced Chestnut Leather Trail Boots
      return `<g>
        <!-- Left Trail Boot -->
        <path d="M166 510 Q178 514 189 510 L191 555 C191 565 182 572 167 572 C154 572 151 564 155 553 L166 530 Z" fill="url(#fm-3d-leather)" ${EDGE}/>
        <path d="M166 510 Q178 514 189 510 L189 517 Q178 521 166 517 Z" fill="#E6CFA8"/>
        <path d="M153 564 Q172 570 190 563 L189 571 Q171 575 154 570 Z" fill="#2E180B"/>
        <path d="M170 526 L183 526 M169 534 L182 534 M168 542 L181 542" stroke="#F5D388" stroke-width="2"/>
        <!-- Right Trail Boot -->
        <path d="M210 510 Q221 514 233 510 L233 530 L244 553 C248 564 245 572 232 572 C217 572 208 565 208 555 Z" fill="url(#fm-3d-leather)" ${EDGE}/>
        <path d="M210 510 Q221 514 233 510 L233 517 Q221 521 210 517 Z" fill="#E6CFA8"/>
        <path d="M209 563 Q227 570 246 564 L245 570 Q228 575 210 571 Z" fill="#2E180B"/>
        <path d="M216 526 L229 526 M217 534 L230 534 M218 542 L231 542" stroke="#F5D388" stroke-width="2"/>
      </g>`;

    case 'lily_shoe_heels': // Strappy Golden Gala Heels
      return `<g>
        <!-- Left Heel -->
        <path d="M155 556 Q172 562 190 555 L188 568 C184 573 158 573 155 566 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <path d="M168 534 Q178 538 188 534" stroke="url(#fm-3d-gold)" stroke-width="3.2"/>
        <path d="M158 553 Q172 548 186 554" stroke="url(#fm-3d-gold)" stroke-width="4.2"/>
        <!-- Right Heel -->
        <path d="M209 555 Q227 562 244 556 L244 566 C241 573 215 573 211 568 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <path d="M211 534 Q221 538 231 534" stroke="url(#fm-3d-gold)" stroke-width="3.2"/>
        <path d="M213 554 Q227 548 241 553" stroke="url(#fm-3d-gold)" stroke-width="4.2"/>
      </g>`;

    default:
      return '';
  }
}

/** 2. BOTTOMS (waist y=298 x=147..252, hips y=340 x=144..255, legs down to y=532) */
function renderLilyBottomsLayer(botId) {
  switch (botId) {
    case 'lily_bot_jeans': // High-Waist Sculpted 3D Coastal Denim Jeans
      return `<g>
        <!-- Main Denim Pants Silhouette hugging both legs cleanly to ankles -->
        <path d="M148 298 Q200 305 251 298 C256 326 256 356 249 384 L240 462 L233 534 Q221 539 209 534 L204 452 L200 364 L195 452 L190 534 Q178 539 166 534 L159 462 L150 384 C143 356 143 326 148 298 Z" fill="url(#fm-3d-denim)" ${EDGE}/>
        <!-- Soft 3D Thigh Highlights & Inner Seam Shading -->
        <path d="M170 366 L174 512 M224 366 L220 512" stroke="rgba(255,255,255,0.2)" stroke-width="8"/>
        <path d="M199 306 L199 362" stroke="${AO}" stroke-width="1.6"/>
        <path d="M150 310 Q200 317 249 310" stroke="#F5D388" stroke-width="1.2" stroke-dasharray="3 3"/>
        <circle cx="200" cy="306" r="3" fill="url(#fm-3d-gold)"/>
        <!-- Rolled Ankle Cuffs -->
        <path d="M165 526 Q178 531 190 526 L190 535 Q178 540 166 535 Z" fill="#88B6E6"/>
        <path d="M209 526 Q221 531 234 526 L233 535 Q221 540 209 535 Z" fill="#88B6E6"/>
      </g>`;

    case 'lily_bot_trail': // Belted Khaki Adventure Trail Shorts
      return `<g>
        <path d="M147 298 Q200 305 252 298 C257 325 257 352 252 374 Q227 380 203 374 L200 358 L197 374 Q172 380 147 374 C142 352 142 325 147 298 Z" fill="url(#fm-3d-khaki)" ${EDGE}/>
        <!-- Leather Trail Belt & Brass Buckle -->
        <path d="M147 300 Q200 307 252 300 L253 310 Q200 317 146 310 Z" fill="url(#fm-3d-leather)"/>
        <rect x="193" y="301" width="14" height="11" rx="2.5" fill="url(#fm-3d-gold)" ${EDGE}/>
        <!-- Stitched Pocket Flaps & Cuffs -->
        <path d="M150 364 Q174 370 197 364 M203 364 Q226 370 250 364" stroke="${AO}" stroke-width="1.4"/>
      </g>`;

    case 'lily_bot_skirt': // Flowy 3D Pleated Cream Midi Skirt
      return `<g>
        <!-- Soft Ground Contact Shadow Under Skirt Hem -->
        <path d="M148 298 Q200 305 251 298 C264 345 271 404 272 456 Q200 472 128 456 C129 404 136 345 148 298 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <!-- Sculpted 3D Vertical Knife Pleats -->
        <path d="M164 310 L148 456 M182 312 L175 461 M200 313 L200 464 M218 312 L225 461 M236 310 L252 456" stroke="rgba(130,104,78,0.22)" stroke-width="2.4"/>
        <path d="M172 312 L162 458 M191 313 L188 463 M209 313 L212 463 M228 312 L238 458" stroke="rgba(255,255,255,0.52)" stroke-width="2.4"/>
        <!-- Tailored Waistband -->
        <path d="M148 298 Q200 305 251 298 L253 311 Q200 318 146 311 Z" fill="#EFE4D6" ${EDGE}/>
      </g>`;

    case 'lily_bot_trousers': // Tailored Navy Café Ankle Trousers + Gold Belt
      return `<g>
        <path d="M148 298 Q200 305 251 298 C257 328 256 360 250 392 L241 464 L234 532 Q221 537 208 532 L203 448 L200 364 L196 448 L191 532 Q178 537 165 532 L158 464 L149 392 C143 360 142 328 148 298 Z" fill="url(#fm-3d-navy)" ${EDGE}/>
        <path d="M173 330 L175 524 M226 330 L224 524" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
        <path d="M148 299 Q200 306 251 299 L252 308 Q200 315 147 308 Z" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'lily_bot_polka': // Playful Coral A-Line Polka Skirt
      return `<g>
        <path d="M148 298 Q200 305 251 298 C264 342 269 384 268 424 Q200 438 132 424 C131 384 136 342 148 298 Z" fill="url(#fm-3d-coral)" ${EDGE}/>
        <path d="M148 298 Q200 305 251 298 C264 342 269 384 268 424 Q200 438 132 424 C131 384 136 342 148 298 Z" fill="url(#fm-3d-volume)"/>
        <!-- Soft 3D Polka Dots -->
        ${[
          [164, 338], [198, 332], [232, 340],
          [150, 378], [182, 372], [216, 376], [248, 378],
          [166, 412], [200, 416], [234, 412],
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#FFFDF8" opacity="0.88"/>`)
          .join('')}
        <path d="M148 298 Q200 305 251 298 L252 309 Q200 316 147 309 Z" fill="#C43D2C"/>
      </g>`;

    default:
      return '';
  }
}

/** 3. TOPS & FULL-LENGTH DRESSES (straps 158..242 y=166, waist 164..235 y=255, hem 151..248 y=304) */
function renderLilyTopsLayer(topId) {
  switch (topId) {
    case 'lily_top_cafe': // Breton Navy-Striped Coastal Tee (short sleeves + 3D cylindrical volume)
      return `<g>
        <!-- Soft Short Sleeves hugging upper arms -->
        <path d="M142 174 C150 164 166 164 176 167 Q200 186 224 167 C234 164 250 164 258 174 L265 220 L244 224 L240 202 C238 228 237 254 248 302 Q200 310 152 302 C163 254 162 228 160 202 L156 224 L135 220 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <!-- Crisp Navy Breton Stripes -->
        <path d="M141 194 L259 194 M138 208 L262 208 M161 224 L239 224 M163 239 L237 239 M162 254 L238 254 M159 269 L241 269 M156 284 L244 284 M153 297 L247 297" stroke="#1E3F66" stroke-width="4.4" opacity="0.9"/>
        <!-- Soft 3D Volumetric Torso Shading Overlay -->
        <path d="M142 174 C150 164 166 164 176 167 Q200 186 224 167 C234 164 250 164 258 174 L265 220 L244 224 L240 202 C238 228 237 254 248 302 Q200 310 152 302 C163 254 162 228 160 202 L156 224 L135 220 Z" fill="url(#fm-3d-volume)"/>
        <!-- Soft Collar Ribbing -->
        <path d="M174 168 Q200 189 226 168" stroke="#1E3F66" stroke-width="3.2" fill="none"/>
      </g>`;

    case 'lily_top_blouse': // Breezy Sunlit Coral Wrap Linen Blouse
      return `<g>
        <path d="M143 174 C152 164 166 164 175 168 L200 208 L225 168 C234 164 248 164 257 174 L264 224 L243 226 L239 206 C237 230 237 256 248 302 Q200 312 152 302 C163 256 163 230 161 206 L157 226 L136 224 Z" fill="url(#fm-3d-coral)" ${EDGE}/>
        <!-- Surplice Wrap Drape & Waist Bow -->
        <path d="M175 169 L232 294" stroke="rgba(128,28,16,0.28)" stroke-width="2.4"/>
        <path d="M225 169 L194 218" stroke="rgba(255,230,220,0.45)" stroke-width="2"/>
        <path d="M156 286 Q200 296 244 286" stroke="rgba(128,28,16,0.24)" stroke-width="3"/>
        <circle cx="228" cy="292" r="5" fill="url(#fm-3d-gold)"/>
        <path d="M227 296 L221 314 M229 296 L236 312" stroke="url(#fm-3d-coral)" stroke-width="4.2"/>
      </g>`;

    case 'lily_top_sweater': // Plush Berry Cashmere Long-Sleeve Crewneck
      return `<g>
        <!-- Full Sculpted Sleeves + Cozy Torso -->
        <path d="M141 174 C150 163 166 162 176 166 Q200 183 224 166 C234 162 250 163 259 174 C269 218 273 272 276 322 L256 324 C251 280 245 236 239 208 C237 234 238 258 248 303 Q200 312 152 303 C162 258 163 234 161 208 C155 236 149 280 144 324 L124 322 C127 272 131 218 141 174 Z" fill="url(#fm-3d-berry)" ${EDGE}/>
        <!-- Soft Ribbed Collar, Cuffs & Cable Texture -->
        <path d="M172 167 Q200 186 228 167" stroke="#8C1E3E" stroke-width="5.5" fill="none"/>
        <path d="M175 167 Q200 183 225 167" stroke="rgba(255,204,218,0.45)" stroke-width="1.8" fill="none"/>
        <path d="M180 198 L178 292 M200 192 L200 296 M220 198 L222 292" stroke="rgba(255,214,226,0.28)" stroke-width="3" stroke-dasharray="6 5"/>
        <path d="M152 295 Q200 304 248 295 L249 305 Q200 314 151 305 Z" fill="#9A2044"/>
      </g>`;

    case 'lily_top_floral': // Full-Body Coral Blossom Sweetheart Sundress (knee-length A-line!)
      return `<g>
        <path d="M154 166 L173 166 Q186 196 200 186 Q214 196 227 166 L246 166 C249 204 240 242 248 286 C264 332 271 384 270 432 Q200 448 130 432 C129 384 136 332 152 286 C160 242 151 204 154 166 Z" fill="url(#fm-3d-coral)" ${EDGE}/>
        <!-- Soft Drape Folds & Cream Empire Waist Sash -->
        <path d="M161 282 Q200 292 239 282 L242 294 Q200 304 158 294 Z" fill="url(#fm-3d-ivory)"/>
        <path d="M174 302 L162 432 M226 302 L238 432" stroke="rgba(128,26,16,0.16)" stroke-width="4"/>
        <!-- Dainty Painted 3D Blossoms -->
        ${[
          [178, 228], [220, 222], [198, 256],
          [166, 336], [202, 326], [234, 342],
          [154, 392], [192, 386], [228, 394], [248, 412], [174, 418],
        ]
          .map(
            ([x, y]) =>
              `<circle cx="${x}" cy="${y}" r="4.6" fill="#FFFDF8" opacity="0.92"/><circle cx="${x}" cy="${y}" r="1.9" fill="#F5B82E"/>`
          )
          .join('')}
      </g>`;

    case 'lily_top_riviera': // Full-Body Turquoise Silk Riviera Wrap Dress (midi-length!)
      return `<g>
        <path d="M154 166 L174 166 L200 212 L226 166 L246 166 C249 204 240 242 248 286 C266 342 274 406 272 468 Q200 484 128 468 C126 406 134 342 152 286 C160 242 151 204 154 166 Z" fill="url(#fm-3d-turq)" ${EDGE}/>
        <!-- Surplice Wrap Fold + Golden Waist Clasp -->
        <path d="M174 169 L226 284" stroke="rgba(10,82,88,0.28)" stroke-width="2.6"/>
        <path d="M226 169 L194 222" stroke="${SHEEN}" stroke-width="2.4"/>
        <path d="M158 282 Q200 292 242 282 L244 294 Q200 304 156 294 Z" fill="url(#fm-3d-gold)"/>
        <circle cx="200" cy="292" r="5.5" fill="#FFF8D0" ${EDGE}/>
        <!-- Flowing Silk Sheen Folds -->
        <path d="M168 308 Q176 384 164 466 M232 308 Q224 384 236 466" stroke="rgba(255,255,255,0.22)" stroke-width="4.5"/>
      </g>`;

    case 'lily_top_gala': // Full-Body Floor-Length Starlight Midnight Satin Gown!
      return `<g>
        <path d="M154 166 L174 166 Q200 202 226 166 L246 166 C249 204 240 242 248 286 C268 364 278 456 280 552 Q200 568 120 552 C122 456 132 364 152 286 C160 242 151 204 154 166 Z" fill="url(#fm-3d-midnight)" ${EDGE}/>
        <!-- Golden Sweetheart Piping & Shimmering Satin Waistband -->
        <path d="M170 172 Q200 206 230 172" stroke="url(#fm-3d-gold)" stroke-width="3" fill="none"/>
        <path d="M158 282 Q200 293 242 282 L244 293 Q200 304 156 293 Z" fill="url(#fm-3d-gold)"/>
        <!-- Silky Gown Drape Highlights -->
        <path d="M168 310 Q174 426 154 548 M200 308 L200 554 M232 310 Q226 426 246 548" stroke="rgba(255,255,255,0.12)" stroke-width="5"/>
        ${sparkle(182, 232, 4.5, '#FFF5B0')}
        ${sparkle(220, 250, 4, '#FFF5B0')}
        ${sparkle(170, 366, 5.5, '#FFF5B0')}
        ${sparkle(232, 412, 5, '#C8FCFD')}
        ${sparkle(188, 496, 6, '#FFF5B0')}
      </g>`;

    default:
      return '';
  }
}

/** 4. JACKETS / OUTERWEAR (hugs shoulders 140..260 & both arms while framing torso!) */
function renderLilyOuterwearLayer(outerId) {
  switch (outerId) {
    case 'lily_outer_denim': // Cropped 3D Coastal Denim Jacket
      return `<g>
        <!-- Left Jacket Half & Sleeve -->
        <path d="M142 172 C152 163 166 163 176 168 L182 284 L152 282 L158 208 L143 320 L124 316 C127 262 132 208 142 172 Z" fill="url(#fm-3d-denim)" ${EDGE}/>
        <!-- Right Jacket Half & Sleeve -->
        <path d="M258 172 C248 163 234 163 224 168 L218 284 L248 282 L242 208 L257 320 L276 316 C273 262 268 208 258 172 Z" fill="url(#fm-3d-denim)" ${EDGE}/>
        <!-- Sculpted Lapels & Brass Buttons -->
        <polygon points="164,166 181,169 175,204 156,192" fill="#7AB0E2" ${EDGE}/>
        <polygon points="236,166 219,169 225,204 244,192" fill="#7AB0E2" ${EDGE}/>
        <path d="M175 206 L178 280 M225 206 L222 280" stroke="#F5D388" stroke-width="1.3" stroke-dasharray="3 3"/>
        <circle cx="174" cy="222" r="2.8" fill="url(#fm-3d-gold)"/><circle cx="175" cy="252" r="2.8" fill="url(#fm-3d-gold)"/>
        <circle cx="226" cy="222" r="2.8" fill="url(#fm-3d-gold)"/><circle cx="225" cy="252" r="2.8" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'lily_outer_rain': // Sunny Yellow 3D Rain Trench
      return `<g>
        <path d="M140 171 C150 162 166 162 177 168 L184 396 L142 390 L158 210 L143 324 L123 320 C126 264 131 208 140 171 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <path d="M260 171 C250 162 234 162 223 168 L216 396 L258 390 L242 210 L257 324 L277 320 C274 264 269 208 260 171 Z" fill="url(#fm-3d-gold)" ${EDGE}/>
        <polygon points="160,166 181,169 175,212 153,196" fill="#FFEC94" ${EDGE}/>
        <polygon points="240,166 219,169 225,212 247,196" fill="#FFEC94" ${EDGE}/>
        <!-- Glossy Raincoat Specular Highlights & Tortoise Buttons -->
        <path d="M136 206 L128 296 M264 206 L272 296" stroke="${SHEEN}" stroke-width="3.2"/>
        <circle cx="174" cy="232" r="3.4" fill="#5E351B"/><circle cx="176" cy="272" r="3.4" fill="#5E351B"/>
        <circle cx="226" cy="232" r="3.4" fill="#5E351B"/><circle cx="224" cy="272" r="3.4" fill="#5E351B"/>
      </g>`;

    case 'lily_outer_cardigan': // Chunky Cream Cable-Knit Coastal Cardigan
      return `<g>
        <path d="M141 172 C151 163 166 163 177 168 L184 352 L146 346 L158 210 L143 322 L124 318 C127 262 132 208 141 172 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <path d="M259 172 C249 163 234 163 223 168 L216 352 L254 346 L242 210 L257 322 L276 318 C273 262 268 208 259 172 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <path d="M164 198 L164 342 M236 198 L236 342" stroke="#D5C0A6" stroke-width="2.8" stroke-dasharray="6 5"/>
        <circle cx="176" cy="236" r="3.4" fill="url(#fm-3d-leather)"/>
        <circle cx="177" cy="276" r="3.4" fill="url(#fm-3d-leather)"/>
        <circle cx="178" cy="314" r="3.4" fill="url(#fm-3d-leather)"/>
      </g>`;

    case 'lily_outer_flannel': // Cozy Coral-Plaid Campfire Shacket
      return `<g>
        <path d="M140 171 C150 162 166 163 177 168 L184 356 L144 350 L158 210 L143 322 L123 318 C126 262 131 208 140 171 Z" fill="url(#fm-3d-coral)" ${EDGE}/>
        <path d="M260 171 C250 162 234 163 223 168 L216 356 L256 350 L242 210 L257 322 L277 318 C274 262 269 208 260 171 Z" fill="url(#fm-3d-coral)" ${EDGE}/>
        <path d="M148 218 L182 218 M148 258 L182 258 M146 298 L182 298 M218 218 L252 218 M218 258 L252 258 M218 298 L254 298" stroke="#421C12" stroke-width="3" opacity="0.38"/>
        <path d="M164 176 L164 348 M236 176 L236 348" stroke="#FFF2D6" stroke-width="2" opacity="0.45"/>
        <rect x="155" y="226" width="20" height="19" rx="2.5" fill="#C93E2B" ${EDGE}/>
        <rect x="225" y="226" width="20" height="19" rx="2.5" fill="#C93E2B" ${EDGE}/>
      </g>`;

    case 'lily_outer_blazer': // Tailored Ivory Boutique Blazer + Gold Peak Lapels
      return `<g>
        <path d="M138 170 C149 161 166 162 177 168 L186 364 L144 358 L158 210 L143 324 L123 320 C126 264 130 206 138 170 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <path d="M262 170 C251 161 234 162 223 168 L214 364 L256 358 L242 210 L257 324 L277 320 C274 264 270 206 262 170 Z" fill="url(#fm-3d-ivory)" ${EDGE}/>
        <polygon points="164,167 182,170 185,244 162,216" fill="#F2E9DC" stroke="url(#fm-3d-gold)" stroke-width="1.8"/>
        <polygon points="236,167 218,170 215,244 238,216" fill="#F2E9DC" stroke="url(#fm-3d-gold)" stroke-width="1.8"/>
        <circle cx="176" cy="256" r="3.8" fill="url(#fm-3d-gold)"/><circle cx="178" cy="292" r="3.8" fill="url(#fm-3d-gold)"/>
        <circle cx="224" cy="256" r="3.8" fill="url(#fm-3d-gold)"/><circle cx="222" cy="292" r="3.8" fill="url(#fm-3d-gold)"/>
      </g>`;

    default:
      return '';
  }
}

/** 5. GLASSES / EYEWEAR (centered on Lily's measured 3D eyes: left x=182, right x=216, y=104) */
function renderLilyEyewearLayer(eyeId) {
  switch (eyeId) {
    case 'lily_eye_tortoise': // Amber Tortoiseshell Café Readers
      return `<g>
        <ellipse cx="182" cy="108" rx="14" ry="8" fill="${AO}" opacity="0.28"/>
        <ellipse cx="218" cy="108" rx="14" ry="8" fill="${AO}" opacity="0.28"/>
        <rect x="167" y="95" width="28" height="19" rx="8" fill="rgba(255,248,236,0.16)" stroke="#7D4216" stroke-width="2.8"/>
        <rect x="205" y="95" width="28" height="19" rx="8" fill="rgba(255,248,236,0.16)" stroke="#7D4216" stroke-width="2.8"/>
        <path d="M195 102 Q200 99 205 102" stroke="#7D4216" stroke-width="2.4"/>
        <path d="M172 100 L180 98 M210 100 L218 98" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
      </g>`;

    case 'lily_eye_round': // Delicate Rose-Gold Round Wire Frames
      return `<g>
        <circle cx="182" cy="104" r="13.5" fill="rgba(255,244,232,0.18)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <circle cx="218" cy="104" r="13.5" fill="rgba(255,244,232,0.18)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <path d="M195.5 103 Q200 99 204.5 103" stroke="url(#fm-3d-gold)" stroke-width="2.2"/>
        <path d="M174 98 L180 95 M210 98 L216 95" stroke="rgba(255,255,255,0.8)" stroke-width="1.8"/>
      </g>`;

    case 'lily_eye_aviator': // Boardwalk Golden Mirrored Aviator Shades
      return `<g>
        <line x1="166" y1="95" x2="234" y2="95" stroke="url(#fm-3d-gold)" stroke-width="2.2"/>
        <path d="M166 97 L196 97 C197 112 189 120 179 119 C168 118 164 108 166 97 Z" fill="rgba(27,188,194,0.72)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <path d="M234 97 L204 97 C203 112 211 120 221 119 C232 118 236 108 234 97 Z" fill="rgba(27,188,194,0.72)" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <path d="M172 112 L189 100 M210 112 L227 100" stroke="rgba(255,255,255,0.74)" stroke-width="2.2"/>
      </g>`;

    case 'lily_eye_hearts': // Glossy Ruby 3D Heart Sunglasses
      return `<g>
        <path d="M181 119 C167 110 165 98 173 94 C178 92 181 96 181 99 C181 96 184 92 189 94 C197 98 195 110 181 119 Z" fill="url(#fm-3d-berry)" stroke="url(#fm-3d-gold)" stroke-width="2"/>
        <path d="M219 119 C205 110 203 98 211 94 C216 92 219 96 219 99 C219 96 222 92 227 94 C235 98 233 110 219 119 Z" fill="url(#fm-3d-berry)" stroke="url(#fm-3d-gold)" stroke-width="2"/>
        <line x1="194" y1="103" x2="206" y2="103" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <ellipse cx="174" cy="101" rx="3.4" ry="1.6" transform="rotate(-24 174 101)" fill="rgba(255,255,255,0.72)"/>
        <ellipse cx="212" cy="101" rx="3.4" ry="1.6" transform="rotate(-24 212 101)" fill="rgba(255,255,255,0.72)"/>
      </g>`;

    case 'lily_eye_cat': // Glamorous Champagne Cat-Eye Sunglasses
      return `<g>
        <path d="M161 95 L196 100 C195 113 187 119 177 117 C167 115 163 105 161 95 Z" fill="rgba(34,20,44,0.84)" stroke="url(#fm-3d-gold)" stroke-width="2.6"/>
        <path d="M239 95 L204 100 C205 113 213 119 223 117 C233 115 237 105 239 95 Z" fill="rgba(34,20,44,0.84)" stroke="url(#fm-3d-gold)" stroke-width="2.6"/>
        <line x1="196" y1="102" x2="204" y2="102" stroke="url(#fm-3d-gold)" stroke-width="2.4"/>
        <path d="M170 109 L186 102 M214 109 L230 102" stroke="rgba(255,238,200,0.74)" stroke-width="2"/>
        ${sparkle(239, 92, 4.5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

/** 6. HAIR & HATS (nestled cleanly onto Lily's golden hair crown: y=48..76, x=156..244) */
function renderLilyHeadwearLayer(headId) {
  switch (headId) {
    case 'lily_head_pearls': // Lustrous Twin White Pearl Hair Clips
      return `<g>
        <g transform="translate(232, 74) rotate(24)">
          <rect x="-12" y="-3.5" width="24" height="7" rx="3.5" fill="url(#fm-3d-gold)" ${EDGE}/>
          <circle cx="-7" cy="0" r="3.6" fill="url(#fm-pal-pearl)"/>
          <circle cx="0" cy="0" r="4" fill="url(#fm-pal-pearl)"/>
          <circle cx="7" cy="0" r="3.6" fill="url(#fm-pal-pearl)"/>
        </g>
        <g transform="translate(238, 88) rotate(28)">
          <rect x="-10" y="-3" width="20" height="6" rx="3" fill="url(#fm-3d-gold)" ${EDGE}/>
          <circle cx="-5" cy="0" r="3" fill="url(#fm-pal-pearl)"/>
          <circle cx="0" cy="0" r="3.4" fill="url(#fm-pal-pearl)"/>
          <circle cx="5" cy="0" r="3" fill="url(#fm-pal-pearl)"/>
        </g>
        ${sparkle(248, 70, 5, '#FFF8D0')}
      </g>`;

    case 'lily_head_beret': // Chic Tilted 3D Velvet Berry Parisian Beret
      return `<g transform="translate(202, 54) rotate(-8)">
        <ellipse cx="0" cy="14" rx="44" ry="8" fill="${AO}"/>
        <path d="M-48 8 C-52 -16 -20 -24 6 -24 C34 -24 54 -13 50 8 C46 19 24 21 0 21 C-24 21 -44 19 -48 8 Z" fill="url(#fm-3d-berry)" ${EDGE}/>
        <path d="M-24 -10 Q-6 -18 14 -14" stroke="${SHEEN}" stroke-width="4"/>
        <path d="M0 -23 Q4 -32 10 -30" stroke="#7A1834" stroke-width="3.6"/>
      </g>`;

    case 'lily_head_sunhat': // Wide Woven Riviera Straw Sunhat + Turquoise Ribbon
      return `<g transform="translate(200, 56)">
        <ellipse cx="0" cy="15" rx="84" ry="17" fill="${AO}" opacity="0.55"/>
        <ellipse cx="0" cy="10" rx="82" ry="16" fill="url(#fm-3d-khaki)" ${EDGE}/>
        <ellipse cx="0" cy="10" rx="68" ry="11" fill="none" stroke="rgba(148,96,38,0.4)" stroke-width="1.6" stroke-dasharray="6 5"/>
        <path d="M-41 6 C-39 -22 39 -22 41 6 Z" fill="#F7DFAA" ${EDGE}/>
        <path d="M-40 -2 Q0 7 40 -2 L41 6 Q0 15 -41 6 Z" fill="url(#fm-3d-turq)"/>
        <path d="M30 -2 C44 -10 52 -1 39 5 C52 10 44 18 32 8 Z" fill="url(#fm-3d-coral)"/>
        <circle cx="33" cy="4" r="3.8" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'lily_head_floral': // Fresh Coastal Daisy & Blossom Headband
      return `<g>
        <path d="M158 76 Q200 40 242 76" stroke="#228C4A" stroke-width="5.5" fill="none"/>
        ${[
          [167, 65, '#FFFDF8', '#F5B82E'],
          [184, 54, '#FF8C78', '#FFF8D0'],
          [200, 50, '#FFFDF8', '#F5B82E'],
          [216, 54, '#E86284', '#FFF8D0'],
          [233, 65, '#FFFDF8', '#22B6BD'],
        ]
          .map(
            ([x, y, petal, center]) => `
            <g transform="translate(${x}, ${y})">
              <circle cx="0" cy="-4.8" r="4.3" fill="${petal}" ${EDGE}/>
              <circle cx="4.8" cy="0" r="4.3" fill="${petal}" ${EDGE}/>
              <circle cx="0" cy="4.8" r="4.3" fill="${petal}" ${EDGE}/>
              <circle cx="-4.8" cy="0" r="4.3" fill="${petal}" ${EDGE}/>
              <circle cx="0" cy="0" r="3.4" fill="${center}"/>
            </g>`
          )
          .join('')}
      </g>`;

    case 'lily_head_tiara': // Sculpted 3D Golden Sunburst Tiara with Pearls
      return `<g transform="translate(200, 52)">
        <path d="M-35 10 Q0 1 35 10" stroke="url(#fm-3d-gold)" stroke-width="5" fill="none"/>
        <polygon points="-31,9 -23,-7 -12,2 0,-17 12,2 23,-7 31,9" fill="url(#fm-3d-gold)" ${EDGE}/>
        <circle cx="0" cy="-18" r="3.6" fill="url(#fm-pal-pearl)"/>
        <circle cx="-23" cy="-8" r="2.8" fill="url(#fm-pal-pearl)"/>
        <circle cx="23" cy="-8" r="2.8" fill="url(#fm-pal-pearl)"/>
        <circle cx="0" cy="-1" r="3.8" fill="url(#fm-3d-turq)"/>
        ${sparkle(0, -24, 5.5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

function hasLilyStyledAura(equip) {
  const slots = ['tops', 'bottoms', 'outerwear', 'headwear', 'eyewear', 'shoes'];
  let count = 0;
  let hasHigh = false;
  for (const s of slots) {
    const id = equip?.[s];
    if (!id || id.endsWith('_none')) continue;
    count += 1;
    const r = LILY_MAP[id]?.rarity;
    if (r === 'rare' || r === 'royal') hasHigh = true;
  }
  return count >= 2 || hasHigh;
}

/** Render the transparent 400×600 full-body 3D-shaded SVG outfit overlay aligned to lily_3d_fullbody.png */
export function renderLilyOverlaySvg(equippedLily = {}) {
  const key = `lily_ov:${equippedLily.tops || ''}:${equippedLily.bottoms || ''}:${equippedLily.outerwear || ''}:${equippedLily.headwear || ''}:${equippedLily.eyewear || ''}:${equippedLily.shoes || ''}`;
  return cachedSvg(key, () => {
    const topDef = LILY_MAP[equippedLily.tops];
    const hideBottoms = Boolean(topDef && topDef.isFullDress);

    const aura = hasLilyStyledAura(equippedLily)
      ? `<g class="fm-style-aura">
          ${sparkle(114, 92, 6.5, '#FFF8C4')}
          ${sparkle(286, 86, 7.5, '#FFF2A8')}
          ${sparkle(102, 260, 5.5, '#C8FCFD')}
          ${sparkle(298, 280, 6, '#FFD4E2')}
        </g>`
      : '';

    return `<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${aura}
      ${renderLilyShoesLayer(equippedLily.shoes)}
      ${hideBottoms ? '' : renderLilyBottomsLayer(equippedLily.bottoms)}
      ${renderLilyTopsLayer(equippedLily.tops)}
      ${renderLilyOuterwearLayer(equippedLily.outerwear)}
      ${renderLilyEyewearLayer(equippedLily.eyewear)}
      ${renderLilyHeadwearLayer(equippedLily.headwear)}
    </svg>`;
  });
}

/** Create a complete self-contained full-body 3D animated Lily DOM figure (head to shoes!) */
export function createLilyStageNode(equippedLily = {}, className = 'lily-stage-mini fullbody') {
  const wrap = document.createElement('div');
  wrap.className = className;

  const fig = document.createElement('div');
  fig.className = 'lily-figure-box';

  const img = document.createElement('img');
  img.src = LILY_3D_BASE_URL;
  img.alt = 'Lily in her 3D animated outfit';
  img.className = 'lily-stage-img';

  const overlay = document.createElement('div');
  overlay.className = 'lily-stage-overlay';
  overlay.innerHTML = renderLilyOverlaySvg(equippedLily);

  fig.append(img, overlay);
  wrap.appendChild(fig);
  return wrap;
}
