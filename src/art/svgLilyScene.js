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

const paint = (v) => (v && v.startsWith('fm-') ? `url(#${v})` : v || 'url(#fm-3d-ivory)');
const patPath = (d, pat) =>
  pat ? `<path d="${d}" fill="url(#${pat})"/><path d="${d}" fill="url(#fm-3d-volume)"/>` : '';

function renderCoutureShoes(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'maryjanes':
      return `<g>
        <!-- Left Glossy Mary Jane + Strap & Gold Buckle -->
        <path d="M155 554 Q172 562 190 554 L190 568 C186 573 157 573 154 567 Z" fill="${fill}" ${EDGE}/>
        <path d="M158 552 Q172 544 188 552" stroke="${fill}" stroke-width="4.5" fill="none"/>
        <path d="M167 540 Q178 544 189 540" stroke="${fill}" stroke-width="3.4" fill="none"/>
        <circle cx="178" cy="542" r="2.6" fill="${trim}"/>
        <ellipse cx="164" cy="563" rx="4.5" ry="1.8" fill="rgba(255,255,255,0.45)"/>
        <!-- Right Glossy Mary Jane -->
        <path d="M209 554 Q227 562 244 554 L245 567 C242 573 213 573 209 568 Z" fill="${fill}" ${EDGE}/>
        <path d="M211 552 Q227 544 241 552" stroke="${fill}" stroke-width="4.5" fill="none"/>
        <path d="M210 540 Q221 544 232 540" stroke="${fill}" stroke-width="3.4" fill="none"/>
        <circle cx="221" cy="542" r="2.6" fill="${trim}"/>
        <ellipse cx="235" cy="563" rx="4.5" ry="1.8" fill="rgba(255,255,255,0.45)"/>
      </g>`;

    case 'tall_boots':
      return `<g>
        <!-- Left Designer Tall Boot -->
        <path d="M162 466 Q177 471 192 466 L190 552 C190 564 182 572 167 572 C154 572 151 564 156 552 L165 516 Z" fill="${fill}" ${EDGE}/>
        <path d="M153 563 Q172 569 190 562 L189 572 Q171 577 153 571 Z" fill="#1C1414"/>
        <path d="M162 474 Q177 479 192 474" stroke="${trim}" stroke-width="3.6"/>
        <rect x="172" y="471" width="9" height="7" rx="2" fill="${trim}"/>
        <path d="M169 484 L167 542" stroke="${SHEEN}" stroke-width="3"/>
        ${vis.hardware === 'chain' ? `<path d="M164 522 Q177 528 190 522" stroke="${trim}" stroke-width="2.4" stroke-dasharray="3 2"/>` : ''}
        <!-- Right Designer Tall Boot -->
        <path d="M207 466 Q222 471 237 466 L234 516 L243 552 C248 564 245 572 232 572 C217 572 209 564 209 552 Z" fill="${fill}" ${EDGE}/>
        <path d="M209 562 Q227 569 246 563 L246 571 Q228 577 210 572 Z" fill="#1C1414"/>
        <path d="M207 474 Q222 479 237 474" stroke="${trim}" stroke-width="3.6"/>
        <rect x="218" y="471" width="9" height="7" rx="2" fill="${trim}"/>
        <path d="M220 484 L222 542" stroke="${SHEEN}" stroke-width="3"/>
        ${vis.hardware === 'chain' ? `<path d="M209 522 Q222 528 235 522" stroke="${trim}" stroke-width="2.4" stroke-dasharray="3 2"/>` : ''}
      </g>`;

    case 'ribbon_wedges':
      return `<g>
        <!-- Left Ribbon-Lace Espadrille Wedge -->
        <path d="M154 556 Q172 564 190 556 L189 570 C185 574 157 574 154 567 Z" fill="${trim}" ${EDGE}/>
        <path d="M156 551 Q172 543 188 552 L187 560 Q172 556 155 560 Z" fill="${fill}"/>
        <path d="M167 516 L188 527 M188 516 L167 527 M167 529 L188 540 M188 529 L167 540" stroke="${fill}" stroke-width="2.4"/>
        <!-- Right Ribbon-Lace Espadrille Wedge -->
        <path d="M209 556 Q227 564 245 556 L245 567 C242 574 214 574 210 570 Z" fill="${trim}" ${EDGE}/>
        <path d="M211 552 Q227 543 243 551 L244 560 Q227 556 212 560 Z" fill="${fill}"/>
        <path d="M211 516 L232 527 M232 516 L211 527 M211 529 L232 540 M232 529 L211 540" stroke="${fill}" stroke-width="2.4"/>
      </g>`;

    case 'fur_boots':
      return `<g>
        <!-- Left Shearling-Cuffed Snow Boot -->
        <path d="M163 488 Q177 492 191 488 L190 554 C190 565 182 572 167 572 C154 572 151 564 155 553 L165 524 Z" fill="${fill}" ${EDGE}/>
        <path d="M160 484 C166 477 188 477 194 484 C196 494 191 502 177 503 C163 502 158 494 160 484 Z" fill="${trim}" ${EDGE}/>
        <path d="M153 564 Q172 570 190 563 L189 572 Q171 576 154 571 Z" fill="#2E180B"/>
        <path d="M169 514 L184 514 M168 525 L183 525 M167 536 L182 536" stroke="#FFF4DC" stroke-width="2"/>
        <!-- Right Shearling-Cuffed Snow Boot -->
        <path d="M208 488 Q222 492 236 488 L234 524 L244 553 C248 564 245 572 232 572 C217 572 209 565 209 554 Z" fill="${fill}" ${EDGE}/>
        <path d="M205 484 C211 477 233 477 239 484 C241 494 236 502 222 503 C208 502 203 494 205 484 Z" fill="${trim}" ${EDGE}/>
        <path d="M209 563 Q227 570 246 564 L245 571 Q228 576 210 572 Z" fill="#2E180B"/>
        <path d="M215 514 L230 514 M216 525 L231 525 M217 536 L232 536" stroke="#FFF4DC" stroke-width="2"/>
      </g>`;

    case 'stilettos': {
      const jewel =
        vis.hardware === 'crystal'
          ? sparkle(172, 553, 5, '#FFFFFF') + sparkle(227, 553, 5, '#FFFFFF')
          : vis.hardware === 'pearl'
            ? `<circle cx="172" cy="536" r="2.6" fill="url(#fm-pal-pearl)"/><circle cx="178" cy="537" r="2.6" fill="url(#fm-pal-pearl)"/><circle cx="221" cy="537" r="2.6" fill="url(#fm-pal-pearl)"/><circle cx="227" cy="536" r="2.6" fill="url(#fm-pal-pearl)"/>`
            : vis.hardware === 'bow'
              ? `<path d="M167 549 L177 555 M177 549 L167 555 M222 549 L232 555 M232 549 L222 555" stroke="${trim}" stroke-width="3.2"/>`
              : '';
      return `<g>
        <path d="M155 556 Q172 563 190 555 L188 569 C184 574 158 574 155 567 Z" fill="${fill}" ${EDGE}/>
        <path d="M167 534 Q178 539 189 534" stroke="${trim}" stroke-width="3.2"/>
        <path d="M158 553 Q172 547 187 554" stroke="${fill}" stroke-width="4.6"/>
        <path d="M209 555 Q227 563 244 556 L244 567 C241 574 215 574 211 569 Z" fill="${fill}" ${EDGE}/>
        <path d="M210 534 Q221 539 232 534" stroke="${trim}" stroke-width="3.2"/>
        <path d="M212 554 Q227 547 241 553" stroke="${fill}" stroke-width="4.6"/>
        ${jewel}
      </g>`;
    }

    case 'overknee_boots':
      return `<g>
        <!-- Left Sculpted Over-the-Knee Velvet Couture Boot -->
        <path d="M156 396 Q176 404 196 396 L191 554 C190 565 182 573 167 573 C154 573 151 564 156 552 L162 478 Z" fill="${fill}" ${EDGE}/>
        <path d="M156 400 Q176 408 196 400" stroke="${trim}" stroke-width="3.2"/>
        <path d="M167 416 L167 544" stroke="${SHEEN}" stroke-width="3.2"/>
        <!-- Right Sculpted Over-the-Knee Velvet Couture Boot -->
        <path d="M203 396 Q223 404 243 396 L237 478 L243 552 C248 564 245 573 232 573 C217 573 209 565 208 554 Z" fill="${fill}" ${EDGE}/>
        <path d="M203 400 Q223 408 243 400" stroke="${trim}" stroke-width="3.2"/>
        <path d="M231 416 L232 544" stroke="${SHEEN}" stroke-width="3.2"/>
        ${sparkle(176, 404, 5, '#FFF8D0')}${sparkle(223, 404, 5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

function renderCoutureBottoms(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'mini_skirt': {
      const d = 'M148 298 Q200 305 251 298 C259 332 263 360 262 384 Q200 396 138 384 C137 360 141 332 148 298 Z';
      const hw =
        vis.hardware === 'gold'
          ? `<circle cx="176" cy="326" r="3.4" fill="${trim}"/><circle cx="174" cy="354" r="3.4" fill="${trim}"/><circle cx="224" cy="326" r="3.4" fill="${trim}"/><circle cx="226" cy="354" r="3.4" fill="${trim}"/>`
          : vis.hardware === 'chain'
            ? `<path d="M148 312 Q178 326 200 314 Q222 326 251 312" stroke="${trim}" stroke-width="2.4" stroke-dasharray="4 3" fill="none"/><path d="M168 312 L162 384 M192 313 L190 388 M214 313 L216 388 M234 312 L240 384" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>`
            : '';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <path d="M148 298 Q200 305 251 298 L252 309 Q200 316 147 309 Z" fill="${trim}" ${EDGE}/>
        <path d="M139 378 Q200 390 261 378" stroke="${trim}" stroke-width="2.6" fill="none"/>
        ${hw}
      </g>`;
    }

    case 'sleek_pants':
      return `<g>
        <path d="M148 298 Q200 305 251 298 C256 326 255 356 248 384 L238 462 L232 534 Q221 538 209 534 L204 452 L200 364 L195 452 L190 534 Q178 538 167 534 L161 462 L151 384 C144 356 143 326 148 298 Z" fill="${fill}" ${EDGE}/>
        <path d="M166 336 L172 522 M233 336 L227 522" stroke="rgba(255,255,255,0.34)" stroke-width="5.5"/>
        <path d="M148 299 Q200 306 251 299 L252 307 Q200 314 147 307 Z" fill="${trim}"/>
      </g>`;

    case 'ruffle_skirt': {
      const d = 'M148 298 Q200 305 251 298 C266 346 273 398 274 446 Q200 462 126 446 C127 398 134 346 148 298 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <!-- Layered Tiered Ruffle Seams + Ivory Lace Hem -->
        <path d="M135 372 Q152 380 168 372 Q184 380 200 372 Q216 380 232 372 Q248 380 265 372" stroke="${trim}" stroke-width="3" fill="none"/>
        <path d="M126 442 Q144 453 163 444 Q182 454 200 446 Q218 454 237 444 Q256 453 274 442" stroke="${trim}" stroke-width="4.5" fill="none"/>
        <path d="M148 298 Q200 305 251 298 L252 309 Q200 316 147 309 Z" fill="${trim}"/>
      </g>`;
    }

    case 'flare_pants': {
      const d = 'M148 298 Q200 305 251 298 C256 328 255 360 247 396 L241 452 L254 536 Q226 544 201 536 L203 448 L200 364 L196 448 L198 536 Q173 544 145 536 L158 452 L152 396 C144 360 143 328 148 298 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <path d="M172 340 L169 528 M227 340 L230 528" stroke="rgba(255,255,255,0.22)" stroke-width="4"/>
        <path d="M148 299 Q200 306 251 299 L252 309 Q200 316 147 309 Z" fill="${trim}"/>
        ${vis.hardware === 'gold' ? `<rect x="193" y="300" width="14" height="10" rx="2.5" fill="${trim}" ${EDGE}/>` : ''}
      </g>`;
    }

    case 'palazzo':
      return `<g>
        <path d="M147 298 Q200 305 252 298 C260 342 262 418 256 540 Q228 548 202 540 L201 372 L198 372 L197 540 Q171 548 143 540 C137 418 139 342 147 298 Z" fill="${fill}" ${EDGE}/>
        <path d="M150 314 L146 536 M249 314 L253 536" stroke="${trim}" stroke-width="3.6"/>
        <path d="M172 324 L170 536 M228 324 L230 536" stroke="rgba(255,255,255,0.22)" stroke-width="5"/>
        <path d="M147 298 Q200 305 252 298 L253 310 Q200 317 146 310 Z" fill="${trim}"/>
      </g>`;

    case 'tulle_skirt': {
      const d = 'M148 298 Q200 305 251 298 C272 350 282 408 282 466 Q200 486 118 466 C118 408 128 350 148 298 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <path d="M130 398 Q200 416 270 398" stroke="rgba(255,255,255,0.58)" stroke-width="3.2" fill="none"/>
        <path d="M119 462 Q158 478 200 468 Q242 478 281 462" stroke="${trim}" stroke-width="3.2" fill="none"/>
        <path d="M148 298 Q200 305 251 298 L252 310 Q200 317 147 310 Z" fill="${trim}"/>
        <circle cx="200" cy="306" r="5" fill="#FFFDF8" stroke="${trim}" stroke-width="1.6"/>
      </g>`;
    }

    default:
      return '';
  }
}

function renderCoutureTops(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'silk_blouse':
      return `<g>
        <path d="M141 174 C150 163 168 162 178 167 Q200 182 222 167 C232 162 250 163 259 174 C270 212 272 268 274 318 L255 320 C250 276 244 236 239 208 C237 236 238 258 248 302 Q200 310 152 302 C162 258 163 236 161 208 C156 236 150 276 145 320 L126 318 C128 268 130 212 141 174 Z" fill="${fill}" ${EDGE}/>
        <!-- Parisian Pussy-Bow Neck Ribbon -->
        <path d="M178 168 Q200 182 222 168" stroke="${trim}" stroke-width="5" fill="none"/>
        <path d="M200 179 C185 170 182 186 196 184 L191 218 M200 179 C215 170 218 186 204 184 L209 218" stroke="${trim}" stroke-width="4.2" fill="none"/>
        <circle cx="200" cy="182" r="4.5" fill="${trim}"/>
        <circle cx="200" cy="236" r="2.8" fill="url(#fm-pal-pearl)"/>
        <circle cx="200" cy="264" r="2.8" fill="url(#fm-pal-pearl)"/>
        <circle cx="200" cy="290" r="2.8" fill="url(#fm-pal-pearl)"/>
      </g>`;

    case 'turtleneck':
      return `<g>
        <path d="M141 174 C150 163 166 160 178 158 L222 158 C234 160 250 163 259 174 C269 218 273 272 276 322 L256 324 C251 280 245 236 239 208 C237 234 238 258 248 303 Q200 312 152 303 C162 258 163 234 161 208 C155 236 149 280 144 324 L124 322 C127 272 131 218 141 174 Z" fill="${fill}" ${EDGE}/>
        <!-- Folded Nautical Turtleneck + Crisp Ivory Stripes -->
        <rect x="177" y="148" width="46" height="17" rx="7" fill="${fill}" ${EDGE}/>
        <path d="M160 216 L240 216 M161 240 L239 240 M158 264 L242 264 M154 288 L246 288" stroke="${trim}" stroke-width="4" opacity="0.88"/>
        <circle cx="163" cy="174" r="3" fill="url(#fm-3d-gold)"/><circle cx="171" cy="171" r="3" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'corset_dress': {
      const d = 'M154 166 L173 166 Q186 196 200 185 Q214 196 227 166 L246 166 C248 206 238 242 246 286 C268 338 278 396 278 456 Q200 474 122 456 C122 396 132 338 154 286 C162 242 152 206 154 166 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <!-- Sculpted Corset Boning & Sweetheart Lace Trim -->
        <path d="M172 172 Q186 198 200 186 Q214 198 228 172" stroke="${trim}" stroke-width="3.6" fill="none"/>
        <path d="M180 198 L176 282 M200 192 L200 286 M220 198 L224 282" stroke="rgba(255,255,255,0.42)" stroke-width="2.2"/>
        <path d="M158 282 Q200 294 242 282 L244 294 Q200 306 156 294 Z" fill="${trim}"/>
        <circle cx="200" cy="292" r="4.5" fill="url(#fm-pal-pearl)"/>
        <path d="M123 452 Q160 468 200 460 Q240 468 277 452" stroke="${trim}" stroke-width="4.2" fill="none"/>
      </g>`;
    }

    case 'sweater': {
      const d = 'M141 174 C150 163 166 162 176 166 Q200 183 224 166 C234 162 250 163 259 174 C269 218 273 272 276 322 L256 324 C251 280 245 236 239 208 C237 234 238 258 248 303 Q200 312 152 303 C162 258 163 234 161 208 C155 236 149 280 144 324 L124 322 C127 272 131 218 141 174 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <path d="M172 167 Q200 186 228 167" stroke="${trim}" stroke-width="6" fill="none"/>
        <path d="M152 295 Q200 304 248 295 L249 305 Q200 314 151 305 Z" fill="${trim}"/>
        <rect x="123" y="315" width="22" height="9" rx="4" fill="${trim}"/>
        <rect x="255" y="315" width="22" height="9" rx="4" fill="${trim}"/>
      </g>`;
    }

    case 'slip_dress':
      return `<g>
        <!-- Liquid-Satin Cowl Bias Slip Gown -->
        <path d="M161 166 L166 166 L172 192 Q200 212 228 192 L234 166 L239 166 L242 204 C239 242 241 268 251 300 C266 362 272 436 270 518 Q200 536 130 518 C128 436 134 362 149 300 C159 268 161 242 158 204 Z" fill="${fill}" ${EDGE}/>
        <path d="M172 194 Q200 216 228 194" stroke="${trim}" stroke-width="2.6" fill="none"/>
        <path d="M178 214 Q200 228 222 214" stroke="rgba(255,255,255,0.58)" stroke-width="2.4" fill="none"/>
        <!-- Liquid Satin Bias Specular Drape -->
        <path d="M168 302 Q178 408 160 512 M226 302 Q218 408 238 512" stroke="rgba(255,255,255,0.42)" stroke-width="6"/>
        <circle cx="200" cy="202" r="4.5" fill="url(#fm-pal-pearl)"/>
        ${sparkle(234, 340, 5.5, '#FFF8D0')}${sparkle(164, 444, 5, '#FFF8D0')}
      </g>`;

    case 'crop_top':
      return `<g>
        <path d="M142 174 C150 164 166 164 176 167 Q200 185 224 167 C234 164 250 164 258 174 L265 218 L244 222 L240 202 C239 224 238 248 242 276 Q200 284 158 276 C162 248 161 224 160 202 L156 222 L135 218 Z" fill="${fill}" ${EDGE}/>
        <path d="M174 168 Q200 187 226 168" stroke="${trim}" stroke-width="4.2" fill="none"/>
        <path d="M158 270 Q200 278 242 270 L243 278 Q200 286 157 278 Z" fill="${trim}"/>
        <!-- Coastal Runway Crest -->
        <polygon points="200,204 214,218 200,236 186,218" fill="${trim}" ${EDGE}/>
        <circle cx="200" cy="219" r="5" fill="url(#fm-3d-gold)"/>
      </g>`;

    case 'peplum_top':
      return `<g>
        <path d="M144 174 C152 164 166 164 176 168 Q200 192 224 168 C234 164 248 164 256 174 L262 220 L242 223 L238 204 C236 228 234 252 240 276 C254 294 260 314 258 330 Q230 340 200 328 Q170 340 142 330 C140 314 146 294 160 276 C166 252 164 228 162 204 L158 223 L138 220 Z" fill="${fill}" ${EDGE}/>
        <path d="M160 274 Q200 284 240 274 L242 284 Q200 294 158 284 Z" fill="${trim}"/>
        <circle cx="200" cy="282" r="5" fill="#FFF8D0" stroke="${trim}" stroke-width="1.6"/>
        <path d="M174 292 L162 330 M200 292 L200 328 M226 292 L238 330" stroke="rgba(255,255,255,0.28)" stroke-width="3"/>
      </g>`;

    case 'ballgown': {
      const d = 'M154 166 L172 166 Q186 196 200 184 Q214 196 228 166 L246 166 C248 204 238 242 247 284 C276 356 294 452 296 554 Q200 578 104 554 C106 452 124 356 153 284 C162 242 152 204 154 166 Z';
      return `<g>
        <path d="${d}" fill="${fill}" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <!-- Sculpted Sweetheart Couture Piping & Jeweled Waist -->
        <path d="M168 172 Q184 198 200 185 Q216 198 232 172" stroke="${trim}" stroke-width="3.6" fill="none"/>
        <path d="M156 280 Q200 294 244 280 L247 293 Q200 307 153 293 Z" fill="${trim}"/>
        <polygon points="200,282 207,292 200,302 193,292" fill="#FFFFFF" ${EDGE}/>
        <!-- Sweeping Red-Carpet Satin Drapes -->
        <path d="M166 308 Q154 428 134 552 M200 308 L200 562 M234 308 Q246 428 266 552" stroke="rgba(255,255,255,0.24)" stroke-width="6"/>
        ${sparkle(178, 228, 5, '#FFFFFF')}${sparkle(224, 242, 4.5, '#FFF8D0')}
        ${sparkle(154, 386, 6, '#FFFFFF')}${sparkle(246, 418, 6.5, '#FFF8D0')}
        ${sparkle(190, 502, 7, '#FFFFFF')}
      </g>`;
    }

    default:
      return '';
  }
}

function renderCoutureOuterwear(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'trench':
      return `<g>
        <path d="M139 170 C149 161 166 162 177 168 L185 436 L136 428 L158 210 L143 324 L123 320 C126 264 130 206 139 170 Z" fill="${fill}" ${EDGE}/>
        <path d="M261 170 C251 161 234 162 223 168 L215 436 L264 428 L242 210 L257 324 L277 320 C274 264 270 206 261 170 Z" fill="${fill}" ${EDGE}/>
        <polygon points="158,166 181,169 176,222 151,200" fill="${fill}" stroke="${trim}" stroke-width="1.8"/>
        <polygon points="242,166 219,169 224,222 249,200" fill="${fill}" stroke="${trim}" stroke-width="1.8"/>
        <!-- Belted Trench Waist & Double-Breasted Gold Hardware -->
        <path d="M148 282 L183 286 M217 286 L252 282" stroke="${trim}" stroke-width="6.5"/>
        <circle cx="174" cy="236" r="3.6" fill="${trim}"/><circle cx="176" cy="268" r="3.6" fill="${trim}"/><circle cx="178" cy="316" r="3.6" fill="${trim}"/>
        <circle cx="226" cy="236" r="3.6" fill="${trim}"/><circle cx="224" cy="268" r="3.6" fill="${trim}"/><circle cx="222" cy="316" r="3.6" fill="${trim}"/>
      </g>`;

    case 'cape':
      return `<g>
        <path d="M148 168 Q200 184 252 168 C272 212 284 278 286 352 Q242 368 214 356 L216 196 L184 196 L186 356 Q158 368 114 352 C116 278 128 212 148 168 Z" fill="${fill}" opacity="0.92" ${EDGE}/>
        <path d="M116 346 Q158 362 186 350 M214 350 Q242 362 284 346" stroke="${trim}" stroke-width="3.6"/>
        <path d="M150 186 L132 320 M250 186 L268 320" stroke="${SHEEN}" stroke-width="4.5"/>
        <circle cx="186" cy="186" r="4.5" fill="${trim}"/><circle cx="214" cy="186" r="4.5" fill="${trim}"/>
        <line x1="190" y1="186" x2="210" y2="186" stroke="${trim}" stroke-width="2.6"/>
      </g>`;

    case 'bolero':
      return `<g>
        <path d="M141 171 C151 163 166 163 177 168 L180 232 C168 238 158 234 156 210 L146 286 L127 282 C129 242 133 202 141 171 Z" fill="${fill}" ${EDGE}/>
        <path d="M259 171 C249 163 234 163 223 168 L220 232 C232 238 242 234 244 210 L254 286 L273 282 C271 242 267 202 259 171 Z" fill="${fill}" ${EDGE}/>
        <circle cx="166" cy="204" r="4.2" fill="${trim}"/><circle cx="166" cy="204" r="1.8" fill="#FFF8D0"/>
        <circle cx="234" cy="204" r="4.2" fill="${trim}"/><circle cx="234" cy="204" r="1.8" fill="#FFF8D0"/>
      </g>`;

    case 'shearling_jacket':
      return `<g>
        <path d="M138 170 C148 160 166 161 178 167 L184 352 L144 346 L158 210 L143 324 L122 320 C125 262 130 206 138 170 Z" fill="${fill}" ${EDGE}/>
        <path d="M262 170 C252 160 234 161 222 167 L216 352 L256 346 L242 210 L257 324 L278 320 C275 262 270 206 262 170 Z" fill="${fill}" ${EDGE}/>
        <!-- Plush Oversized Shearling/Fur Collar, Cuffs & Hem -->
        <path d="M150 162 C164 156 184 164 185 204 C172 214 152 204 146 184 Z" fill="${trim}" ${EDGE}/>
        <path d="M250 162 C236 156 216 164 215 204 C228 214 248 204 254 184 Z" fill="${trim}" ${EDGE}/>
        <rect x="120" y="314" width="25" height="12" rx="6" fill="${trim}" ${EDGE}/>
        <rect x="255" y="314" width="25" height="12" rx="6" fill="${trim}" ${EDGE}/>
        <path d="M144 342 L185 348 M215 348 L256 342" stroke="${trim}" stroke-width="8"/>
        ${vis.hardware === 'crystal' ? sparkle(166, 186, 5.5, '#FFFFFF') + sparkle(234, 186, 5.5, '#FFFFFF') : ''}
      </g>`;

    case 'fur_stole':
      return `<g>
        <!-- Opulent Draped Couture Fur Stole Around Shoulders & Elbows -->
        <path d="M142 168 C166 156 234 156 258 168 C276 184 278 216 262 232 C244 244 224 232 216 210 Q200 198 184 210 C176 232 156 244 138 232 C122 216 124 184 142 168 Z" fill="${fill}" ${EDGE}/>
        <path d="M146 184 Q200 202 254 184" stroke="rgba(255,255,255,0.5)" stroke-width="3" fill="none"/>
        <!-- Rose-Gold Pearl Brooch Clasp -->
        <circle cx="200" cy="196" r="8" fill="${trim}" ${EDGE}/>
        <circle cx="200" cy="196" r="4.5" fill="url(#fm-pal-pearl)"/>
        ${sparkle(200, 196, 6, '#FFF8D0')}
      </g>`;

    case 'varsity_jacket':
      return `<g>
        <!-- Wool Teal Body + Crisp Cream Contrast Leather Sleeves -->
        <path d="M142 172 C152 163 166 163 177 168 L184 316 L150 310 L158 208 Z" fill="${fill}" ${EDGE}/>
        <path d="M258 172 C248 163 234 163 223 168 L216 316 L250 310 L242 208 Z" fill="${fill}" ${EDGE}/>
        <path d="M142 172 L158 208 L143 320 L123 316 C126 262 132 208 142 172 Z" fill="${trim}" ${EDGE}/>
        <path d="M258 172 L242 208 L257 320 L277 316 C274 262 268 208 258 172 Z" fill="${trim}" ${EDGE}/>
        <!-- Striped Varsity Cuffs, Hem & Golden Letterman Crest -->
        <rect x="122" y="311" width="22" height="9" rx="3" fill="${fill}"/>
        <rect x="256" y="311" width="22" height="9" rx="3" fill="${fill}"/>
        <path d="M150 306 L184 312 M216 312 L250 306" stroke="${trim}" stroke-width="5.5"/>
        <circle cx="234" cy="224" r="9.5" fill="url(#fm-3d-gold)" ${EDGE}/>
        <circle cx="234" cy="224" r="5" fill="${fill}"/>
      </g>`;

    case 'cardigan':
      return `<g>
        <path d="M141 172 C151 163 166 163 177 168 L184 344 L146 338 L158 210 L143 322 L124 318 C127 262 132 208 141 172 Z" fill="${fill}" ${EDGE}/>
        <path d="M259 172 C249 163 234 163 223 168 L216 344 L254 338 L242 210 L257 322 L276 318 C273 262 268 208 259 172 Z" fill="${fill}" ${EDGE}/>
        <path d="M178 170 L183 342 M222 170 L217 342" stroke="${trim}" stroke-width="4.5"/>
        <circle cx="176" cy="224" r="3.6" fill="url(#fm-pal-pearl)"/>
        <circle cx="177" cy="260" r="3.6" fill="url(#fm-pal-pearl)"/>
        <circle cx="178" cy="296" r="3.6" fill="url(#fm-pal-pearl)"/>
      </g>`;

    case 'capelet': {
      const d = 'M144 168 Q200 184 256 168 C274 196 280 232 274 260 Q238 274 214 256 L216 188 L184 188 L186 256 Q162 274 126 260 C120 232 126 196 144 168 Z';
      return `<g>
        <path d="${d}" fill="${fill}" opacity="0.88" ${EDGE}/>
        ${patPath(d, vis.pattern)}
        <path d="M126 256 Q158 272 186 254 M214 254 Q242 272 274 256" stroke="${trim}" stroke-width="3.6"/>
        <circle cx="200" cy="186" r="6" fill="${trim}"/>
        ${sparkle(148, 224, 5.5, '#FFFFFF')}${sparkle(252, 224, 5.5, '#FFFFFF')}
      </g>`;
    }

    default:
      return '';
  }
}

function renderCoutureEyewear(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'oval_shades':
      return `<g>
        <ellipse cx="182" cy="104" rx="15" ry="9.5" fill="${fill}" stroke="${trim}" stroke-width="2.6"/>
        <ellipse cx="218" cy="104" rx="15" ry="9.5" fill="${fill}" stroke="${trim}" stroke-width="2.6"/>
        <line x1="197" y1="103" x2="203" y2="103" stroke="${trim}" stroke-width="2.4"/>
        <path d="M174 101 L184 99 M210 101 L220 99" stroke="rgba(255,255,255,0.68)" stroke-width="1.8"/>
      </g>`;

    case 'shield_shades':
      return `<g>
        <path d="M161 95 Q200 91 239 95 L235 114 Q216 119 203 111 L197 111 Q184 119 165 114 Z" fill="${fill}" stroke="${trim}" stroke-width="2.8"/>
        <path d="M170 109 L194 97 M208 109 L232 97" stroke="rgba(255,255,255,0.66)" stroke-width="2.6"/>
        ${sparkle(237, 94, 4.5, '#FFFFFF')}
      </g>`;

    case 'cateye':
      return `<g>
        <path d="M160 94 L196 100 C195 113 187 119 177 117 C167 115 162 105 160 94 Z" fill="${fill}" stroke="${trim}" stroke-width="2.8"/>
        <path d="M240 94 L204 100 C205 113 213 119 223 117 C233 115 238 105 240 94 Z" fill="${fill}" stroke="${trim}" stroke-width="2.8"/>
        <line x1="196" y1="102" x2="204" y2="102" stroke="${trim}" stroke-width="2.4"/>
        <path d="M169 109 L185 102 M215 109 L231 102" stroke="rgba(255,255,255,0.72)" stroke-width="2"/>
      </g>`;

    case 'aviator':
      return `<g>
        <line x1="165" y1="94" x2="235" y2="94" stroke="${trim}" stroke-width="2.4"/>
        <path d="M166 96 L196 96 C197 112 189 120 179 119 C168 118 164 107 166 96 Z" fill="${fill}" stroke="${trim}" stroke-width="2.4"/>
        <path d="M234 96 L204 96 C203 112 211 120 221 119 C232 118 236 107 234 96 Z" fill="${fill}" stroke="${trim}" stroke-width="2.4"/>
        <path d="M172 112 L189 100 M210 112 L227 100" stroke="rgba(255,255,255,0.7)" stroke-width="2.2"/>
      </g>`;

    case 'oversized_shades':
      return `<g>
        <rect x="162" y="92" width="34" height="25" rx="10" fill="${fill}" stroke="${trim}" stroke-width="2.8"/>
        <rect x="204" y="92" width="34" height="25" rx="10" fill="${fill}" stroke="${trim}" stroke-width="2.8"/>
        <line x1="196" y1="101" x2="204" y2="101" stroke="${trim}" stroke-width="2.6"/>
        <path d="M169 108 L184 97 M211 108 L226 97" stroke="rgba(255,255,255,0.62)" stroke-width="2.2"/>
        ${vis.hardware === 'crystal' ? sparkle(164, 94, 4.8, '#FFFFFF') + sparkle(236, 94, 4.8, '#FFFFFF') : ''}
      </g>`;

    case 'heart_shades':
      return `<g>
        <path d="M181 119 C167 110 165 98 173 94 C178 92 181 96 181 99 C181 96 184 92 189 94 C197 98 195 110 181 119 Z" fill="${fill}" stroke="${trim}" stroke-width="2.4"/>
        <path d="M219 119 C205 110 203 98 211 94 C216 92 219 96 219 99 C219 96 222 92 227 94 C235 98 233 110 219 119 Z" fill="${fill}" stroke="${trim}" stroke-width="2.4"/>
        <line x1="194" y1="103" x2="206" y2="103" stroke="${trim}" stroke-width="2.4"/>
      </g>`;

    case 'butterfly_shades':
      return `<g>
        <path d="M158 91 C172 87 192 94 196 104 C193 118 181 122 170 116 C161 111 156 100 158 91 Z" fill="${fill}" stroke="${trim}" stroke-width="2.6"/>
        <path d="M242 91 C228 87 208 94 204 104 C207 118 219 122 230 116 C239 111 244 100 242 91 Z" fill="${fill}" stroke="${trim}" stroke-width="2.6"/>
        <line x1="196" y1="104" x2="204" y2="104" stroke="${trim}" stroke-width="2.6"/>
        ${sparkle(160, 92, 5.2, '#FFFFFF')}${sparkle(240, 92, 5.2, '#FFFFFF')}
      </g>`;

    default:
      return '';
  }
}

function renderCoutureHeadwear(vis) {
  const fill = paint(vis.fill);
  const trim = paint(vis.trim);
  switch (vis.sil) {
    case 'beret':
      return `<g transform="translate(202, 54) rotate(-8)">
        <ellipse cx="0" cy="14" rx="44" ry="8" fill="${AO}"/>
        <path d="M-48 8 C-52 -16 -20 -24 6 -24 C34 -24 54 -13 50 8 C46 19 24 21 0 21 C-24 21 -44 19 -48 8 Z" fill="${fill}" ${EDGE}/>
        <path d="M-24 -10 Q-6 -18 14 -14" stroke="${SHEEN}" stroke-width="4"/>
        <path d="M0 -23 Q4 -32 10 -30" stroke="${trim}" stroke-width="3.6"/>
        ${vis.hardware === 'pearl'
          ? `<circle cx="20" cy="4" r="3.4" fill="url(#fm-pal-pearl)"/><circle cx="30" cy="0" r="2.8" fill="url(#fm-pal-pearl)"/><circle cx="26" cy="9" r="2.6" fill="url(#fm-pal-pearl)"/>`
          : `<polygon points="18,8 21,-3 26,3 31,-5 36,8" fill="${trim}" ${EDGE}/>`}
      </g>`;

    case 'bucket':
      return `<g transform="translate(200, 56)">
        <path d="M-54 14 Q0 24 54 14 L44 0 L-44 0 Z" fill="${fill}" ${EDGE}/>
        <path d="M-39 2 L-34 -22 Q0 -26 34 -22 L39 2 Z" fill="${fill}" ${EDGE}/>
        <path d="M-39 -2 Q0 6 39 -2 L40 4 Q0 12 -40 4 Z" fill="${trim}"/>
        <path d="M-22 -14 L-18 -2" stroke="${SHEEN}" stroke-width="3.5"/>
      </g>`;

    case 'wide_sunhat':
      return `<g transform="translate(200, 56)">
        <ellipse cx="0" cy="16" rx="90" ry="18" fill="${AO}" opacity="0.52"/>
        <ellipse cx="0" cy="10" rx="88" ry="17" fill="${fill}" ${EDGE}/>
        <ellipse cx="0" cy="10" rx="72" ry="11" fill="none" stroke="rgba(164,116,58,0.34)" stroke-width="1.6" stroke-dasharray="6 4"/>
        <path d="M-40 6 C-38 -22 38 -22 40 6 Z" fill="${fill}" ${EDGE}/>
        <path d="M-39 -2 Q0 8 39 -2 L40 6 Q0 16 -40 6 Z" fill="${trim}"/>
        <path d="M28 -2 C44 -12 56 -1 40 6 C56 12 46 21 31 9 Z" fill="${trim}" ${EDGE}/>
        <circle cx="32" cy="4" r="3.8" fill="url(#fm-pal-pearl)"/>
      </g>`;

    case 'beanie':
      return `<g transform="translate(200, 58)">
        <circle cx="0" cy="-32" r="12" fill="${trim}" ${EDGE}/>
        <path d="M-40 8 C-40 -26 40 -26 40 8 Z" fill="${fill}" ${EDGE}/>
        <path d="M-20 -18 L-24 6 M0 -22 L0 6 M20 -18 L24 6" stroke="rgba(255,255,255,0.28)" stroke-width="2.6"/>
        <rect x="-44" y="2" width="88" height="16" rx="8" fill="${trim}" ${EDGE}/>
      </g>`;

    case 'fascinator':
      return `<g transform="translate(226, 52) rotate(14)">
        <ellipse cx="0" cy="12" rx="28" ry="10" fill="${fill}" ${EDGE}/>
        <path d="M-24 6 C-34 -10 -12 -18 0 -6 C12 -18 34 -10 24 6 C14 14 4 4 0 2 C-4 4 -14 14 -24 6 Z" fill="${fill}" stroke="${trim}" stroke-width="1.6"/>
        <path d="M-28 14 Q0 30 28 14" stroke="rgba(255,255,255,0.52)" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>
        <circle cx="0" cy="2" r="5" fill="url(#fm-pal-pearl)"/>
        ${sparkle(14, -10, 5.5, '#FFF8D0')}
      </g>`;

    case 'street_cap': {
      const crown = 'M-38 8 C-38 -22 38 -22 38 8 Z';
      return `<g transform="translate(200, 58)">
        <path d="${crown}" fill="${fill}" ${EDGE}/>
        ${patPath(crown, vis.pattern)}
        <path d="M-38 6 Q0 24 52 10 C42 -2 12 0 -38 6 Z" fill="${trim}" ${EDGE}/>
        <circle cx="0" cy="-20" r="3.4" fill="${trim}"/>
      </g>`;
    }

    case 'halo_crown':
      return `<g transform="translate(200, 54)">
        <!-- Radiant Couture Starlight Halo Diadem -->
        <path d="M-40 12 Q0 -4 40 12" stroke="${fill}" stroke-width="5.5" fill="none"/>
        <path d="M-36 8 L-48 -14 M-24 2 L-30 -24 M-12 -1 L-14 -30 M0 -3 L0 -36 M12 -1 L14 -30 M24 2 L30 -24 M36 8 L48 -14" stroke="${fill}" stroke-width="3.2"/>
        <circle cx="0" cy="-36" r="4.5" fill="#FFFFFF" stroke="${trim}" stroke-width="1.4"/>
        <circle cx="-24" cy="-22" r="3.2" fill="#FFFFFF"/><circle cx="24" cy="-22" r="3.2" fill="#FFFFFF"/>
        <polygon points="0,-10 5,-2 0,6 -5,-2" fill="#FFFFFF" stroke="${trim}" stroke-width="1.2"/>
        ${sparkle(0, -40, 6.5, '#FFFFFF')}${sparkle(-34, -20, 5, '#FFF8D0')}${sparkle(34, -20, 5, '#FFF8D0')}
      </g>`;

    default:
      return '';
  }
}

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

    default: {
      const def = LILY_MAP[shoeId];
      return def?.vis ? renderCoutureShoes(def.vis) : '';
    }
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

    default: {
      const def = LILY_MAP[botId];
      return def?.vis ? renderCoutureBottoms(def.vis) : '';
    }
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

    default: {
      const def = LILY_MAP[topId];
      return def?.vis ? renderCoutureTops(def.vis) : '';
    }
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

    default: {
      const def = LILY_MAP[outerId];
      return def?.vis ? renderCoutureOuterwear(def.vis) : '';
    }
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

    default: {
      const def = LILY_MAP[eyeId];
      return def?.vis ? renderCoutureEyewear(def.vis) : '';
    }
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

    default: {
      const def = LILY_MAP[headId];
      return def?.vis ? renderCoutureHeadwear(def.vis) : '';
    }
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
