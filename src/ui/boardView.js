/**
 * FarrahMerge — Board View (v2)
 * - 3 Tall Hero Dog Portrait Order Cards rotating across 25 dogs with 1, 2, or 3 item orders
 * - Movable VIP Pedestal Producers (tap freely ∞ OR drag/swap anywhere!)
 * - Rapid-Merge Combo Meter (4.5s window: 2× -> 3× -> 4× -> 5× FEVER!)
 * - Physical Lucky Dog Bowl discovery tiles -> 3-Card Rip-Open mini-game
 * - "For Farrah" inspector action on BOTH Snacks (Snack Pouch) & Toys (Home Toy Basket!)
 */

import {
  BOARD_COLS,
  BOARD_SIZE,
  COMBO_WINDOW_MS,
  DRAG_THRESHOLD_PX,
  IDLE_HINT_MS,
  LOCKED_TILE_MILESTONES,
  MAX_CONCURRENT_PARTICLES,
  PRODUCER_UPGRADES,
  RECYCLE_TREATS_BY_TIER,
} from '../data/balance.js';
import { CHAINS, MAX_TIER, getChainItem } from '../data/chains.js';
import { DOG_MAP } from '../data/dogs.js';
import {
  getItemSvg,
  getLockedTileSvg,
  getLuckyBowlSvg,
  getProducerSvg,
  getTreatIconSvg,
} from '../art/svgItems.js';
import { createDogPortraitNode } from '../art/svgCharacters.js';
import { getUiIconSvg } from '../art/svgIcons.js';
import {
  claimParcel,
  completeOrder,
  findMergeHint,
  matchAllOrdersOnBoard,
  moveOrMerge,
  recycleTile,
  stashSnackFromBoard,
  stashToyFromBoard,
  tapProducer,
} from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

export class BoardView {
  /**
   * @param {import('../engine/state.js').GameStore} store
   * @param {{
   *   showToast: (msg: string, type?: string) => void,
   *   openLuckyBowlModal: (tileIdx: number) => void,
   *   showLevelUpModal: (lu: any) => void
   * }} uiHooks
   */
  constructor(store, uiHooks) {
    this.store = store;
    this.uiHooks = uiHooks;

    this.ordersEl = document.getElementById('orders-strip');
    this.parcelEl = document.getElementById('parcel-tray');
    this.boardEl = document.getElementById('merge-board');
    this.fxEl = document.getElementById('fx-layer');
    this.inspectorEl = document.getElementById('inspector-bar');
    this.ghostEl = document.getElementById('drag-ghost');
    this.hoverLabelEl = document.getElementById('hover-label');

    // Rapid-merge Combo Meter elements & state (4.5s rolling window)
    this.comboPillEl = document.getElementById('combo-pill');
    this.comboLabelEl = document.getElementById('combo-label');
    this.comboFillEl = document.getElementById('combo-timer-fill');
    this.comboCount = 0;
    this.comboExpiresAt = 0;
    this.comboRafId = null;

    /** @type {HTMLElement[]} */
    this.tileEls = [];
    /** @type {HTMLElement[]} */
    this.tileContentEls = [];
    /** @type {(HTMLElement | null)[]} */
    this.tileBadgeEls = new Array(BOARD_SIZE).fill(null);
    /** @type {string[]} */
    this.tileSigs = new Array(BOARD_SIZE).fill('');
    /** @type {string[]} */
    this.orderSigs = [];
    /** @type {HTMLElement[]} */
    this.orderCardEls = [];
    this.lastParcelSig = '';
    this.lastInspectorSig = '';

    this.selectedIdx = null;
    this.pendingRecycleIdx = null;
    this.hintPair = null;
    this.idleTimer = null;
    this.isActiveTab = true;
    this.hoveredTileIdx = null;
    this.touchPeekTimer = null;

    // Pointer drag state (single active pointer)
    this.drag = {
      pointerId: null,
      fromIdx: null,
      startX: 0,
      startY: 0,
      curX: 0,
      curY: 0,
      active: false,
      hoverIdx: null,
      rafId: null,
    };

    this.buildGridDom();
    this.bindEvents();
    this.renderAll();
    this.resetIdleTimer();
  }

  setTabActive(active) {
    this.isActiveTab = active;
    if (active) {
      this.resetIdleTimer();
    } else {
      this.clearHint();
      this.hideHoverLabel();
      if (this.idleTimer) clearTimeout(this.idleTimer);
      this.abortDrag();
    }
  }

  /** Advance or reset the 4.5s rapid-merge combo streak */
  bumpCombo() {
    const now = performance.now();
    if (now <= this.comboExpiresAt) {
      this.comboCount = Math.min(5, this.comboCount + 1);
    } else {
      this.comboCount = 1;
    }
    this.comboExpiresAt = now + COMBO_WINDOW_MS;
    this.startComboTicker();
    return this.comboCount;
  }

  startComboTicker() {
    if (this.comboRafId) cancelAnimationFrame(this.comboRafId);
    const tick = () => {
      const remaining = this.comboExpiresAt - performance.now();
      if (remaining <= 0) {
        this.comboCount = 0;
        this.comboExpiresAt = 0;
        this.comboRafId = null;
        if (this.comboPillEl) this.comboPillEl.classList.add('hidden');
        return;
      }
      if (this.comboPillEl && this.comboCount >= 2) {
        this.comboPillEl.classList.remove('hidden');
        this.comboPillEl.classList.toggle('fever', this.comboCount >= 5);
        if (this.comboFillEl) {
          this.comboFillEl.style.width = `${Math.max(0, Math.min(100, (remaining / COMBO_WINDOW_MS) * 100))}%`;
        }
      }
      this.comboRafId = requestAnimationFrame(tick);
    };
    this.comboRafId = requestAnimationFrame(tick);
  }

  /** Format compact minimal hover label text for any cell */
  getCellHoverLabel(cell) {
    if (!cell) return null;
    if (cell.locked) {
      const hasProd = Boolean(cell.item && cell.item.kind === 'producer');
      return hasProd ? 'Mystery Producer' : cell.locked === 'fog' ? 'Locked Cloud' : 'Locked Box';
    }
    if (!cell.item) return null;
    if (cell.item.kind === 'producer') {
      const chain = CHAINS[cell.item.chain];
      return `${chain.producerName} · Tap ∞ or Drag`;
    }
    if (cell.item.kind === 'bowl') {
      return 'Lucky Dog Bowl · Tap to Rip 3 Prizes!';
    }
    const def = getChainItem(cell.item.chain, cell.item.tier);
    return def ? `${def.name} · Lv ${cell.item.tier}` : null;
  }

  /** Show the minimal floating name pill centered cleanly above a target element */
  showHoverLabel(text, anchorEl) {
    if (!this.hoverLabelEl || !text || !anchorEl || this.drag.active) return;
    this.hoverLabelEl.textContent = text;
    this.hoverLabelEl.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const pillW = this.hoverLabelEl.offsetWidth || 100;
    const rawX = rect.left + rect.width / 2;
    const clampedX = Math.max(pillW / 2 + 8, Math.min(window.innerWidth - pillW / 2 - 8, rawX));
    const y = Math.max(38, rect.top - 8);

    this.hoverLabelEl.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(y)}px, 0) translate(-50%, -100%)`;
  }

  hideHoverLabel() {
    this.hoveredTileIdx = null;
    if (this.hoverLabelEl) {
      this.hoverLabelEl.classList.add('hidden');
    }
  }

  buildGridDom() {
    this.boardEl.textContent = '';
    this.tileEls = [];
    this.tileContentEls = [];
    this.tileBadgeEls = new Array(BOARD_SIZE).fill(null);
    for (let i = 0; i < BOARD_SIZE; i++) {
      const r = Math.floor(i / BOARD_COLS);
      const c = i % BOARD_COLS;
      const tile = document.createElement('div');
      tile.className = (r + c) % 2 === 1 ? 'tile alt' : 'tile';
      tile.dataset.idx = String(i);
      tile.setAttribute('role', 'gridcell');

      const content = document.createElement('div');
      content.className = 'tile-content';
      tile.appendChild(content);

      this.boardEl.appendChild(tile);
      this.tileEls.push(tile);
      this.tileContentEls.push(content);
    }
  }

  bindEvents() {
    this.boardEl.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.boardEl.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse' || this.drag.active) return;
      const tileEl = e.target.closest('.tile');
      if (!tileEl) return;
      const idx = Number(tileEl.dataset.idx);
      if (!Number.isInteger(idx)) return;
      this.hoveredTileIdx = idx;
      const label = this.getCellHoverLabel(this.store.getState().board[idx]);
      if (label) this.showHoverLabel(label, tileEl);
      else this.hideHoverLabel();
    });
    this.boardEl.addEventListener('pointerleave', () => this.hideHoverLabel());

    window.addEventListener('pointermove', (e) => this.onPointerMove(e));
    window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    window.addEventListener('pointercancel', (e) => this.onPointerCancel(e));
    window.addEventListener('blur', () => {
      this.hideHoverLabel();
      this.abortDrag();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.hideHoverLabel();
        this.abortDrag();
        this.clearHint();
        if (this.idleTimer) clearTimeout(this.idleTimer);
      } else if (this.isActiveTab) {
        this.resetIdleTimer();
      }
    });
  }

  onPointerDown(e) {
    if (this.drag.pointerId !== null) {
      if (this.drag.active) return;
      // If spam-tapping a producer with two thumbs or rapid touches, don't drop the previous tap!
      const prevIdx = this.drag.isProducer ? this.drag.fromIdx : null;
      this.abortDrag();
      if (prevIdx !== null) this.handleTileTap(prevIdx);
    }
    const tileEl = e.target.closest('.tile');
    if (!tileEl) return;

    const idx = Number(tileEl.dataset.idx);
    if (!Number.isInteger(idx)) return;

    // Prevent mobile double-tap zoom & text-selection heuristics on board tiles
    if (e.cancelable) e.preventDefault();

    this.clearHint();
    this.resetIdleTimer();

    const state = this.store.getState();
    const cell = state.board[idx];
    if (!cell) return;

    if (cell.locked || !cell.item) {
      this.selectTile(idx);
      return;
    }

    // All unlocked tiles support rapid tap OR drag (higher threshold on producers so spam-taps never misfire as drags!)
    this.drag.pointerId = e.pointerId;
    this.drag.fromIdx = idx;
    this.drag.isProducer = cell.item.kind === 'producer';
    this.drag.startX = e.clientX;
    this.drag.startY = e.clientY;
    this.drag.curX = e.clientX;
    this.drag.curY = e.clientY;
    this.drag.active = false;
    this.drag.hoverIdx = null;
  }

  onPointerMove(e) {
    if (this.drag.pointerId === null || e.pointerId !== this.drag.pointerId) return;

    this.drag.curX = e.clientX;
    this.drag.curY = e.clientY;

    if (!this.drag.active) {
      const dist = Math.hypot(e.clientX - this.drag.startX, e.clientY - this.drag.startY);
      const threshold = this.drag.isProducer ? 18 : DRAG_THRESHOLD_PX;
      if (dist < threshold) return;
      this.beginDrag();
    }

    if (!this.drag.rafId) {
      this.drag.rafId = requestAnimationFrame(() => {
        this.drag.rafId = null;
        this.updateDragFrame();
      });
    }
  }

  beginDrag() {
    const state = this.store.getState();
    const cell = state.board[this.drag.fromIdx];
    if (!cell || !cell.item) {
      this.abortDrag();
      return;
    }
    this.hideHoverLabel();
    this.drag.active = true;
    this.pendingRecycleIdx = null;
    try {
      this.boardEl.setPointerCapture(this.drag.pointerId);
    } catch {
      // Ignore if pointer capture unavailable
    }

    let svg = '';
    if (cell.item.kind === 'producer') {
      svg = getProducerSvg(cell.item.chain);
    } else if (cell.item.kind === 'bowl') {
      svg = getLuckyBowlSvg(cell.item.tier);
    } else {
      svg = getItemSvg(cell.item.chain, cell.item.tier);
    }
    this.ghostEl.innerHTML = svg;
    this.ghostEl.classList.remove('hidden');

    const srcTile = this.tileEls[this.drag.fromIdx];
    if (srcTile) srcTile.classList.add('dragging-source');
    this.updateDragFrame();
  }

  updateDragFrame() {
    if (!this.drag.active) return;
    const x = this.drag.curX - 33;
    const y = this.drag.curY - 38;
    this.ghostEl.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.14)`;

    const hit = document.elementFromPoint(this.drag.curX, this.drag.curY);
    const tileEl = hit ? hit.closest('.tile') : null;
    const newHover = tileEl ? Number(tileEl.dataset.idx) : null;

    if (newHover !== this.drag.hoverIdx) {
      this.clearHoverHighlight();
      this.drag.hoverIdx = newHover;
      if (newHover !== null && newHover !== this.drag.fromIdx) {
        const state = this.store.getState();
        const fromItem = state.board[this.drag.fromIdx]?.item;
        const targetCell = state.board[newHover];
        if (targetCell && !targetCell.locked && fromItem) {
          const isMerge =
            fromItem.kind === 'item' &&
            targetCell.item &&
            targetCell.item.kind === 'item' &&
            fromItem.chain === targetCell.item.chain &&
            fromItem.tier === targetCell.item.tier &&
            fromItem.tier < MAX_TIER;
          this.tileEls[newHover].classList.add(isMerge ? 'drop-merge' : 'drop-move');
        }
      }
    }
  }

  onPointerUp(e) {
    if (this.drag.pointerId === null || e.pointerId !== this.drag.pointerId) return;

    const fromIdx = this.drag.fromIdx;
    const wasDragging = this.drag.active;
    const targetIdx = this.drag.hoverIdx;

    this.abortDrag();

    if (!wasDragging) {
      this.handleTileTap(fromIdx);
      return;
    }

    if (targetIdx !== null && targetIdx !== fromIdx) {
      this.handleDrop(fromIdx, targetIdx);
    }
  }

  onPointerCancel(e) {
    if (this.drag.pointerId !== null && e.pointerId === this.drag.pointerId) {
      this.abortDrag();
    }
  }

  clearHoverHighlight() {
    if (this.drag.hoverIdx !== null && this.tileEls[this.drag.hoverIdx]) {
      this.tileEls[this.drag.hoverIdx].classList.remove('drop-merge', 'drop-move');
    }
  }

  abortDrag() {
    if (this.drag.rafId) {
      cancelAnimationFrame(this.drag.rafId);
      this.drag.rafId = null;
    }
    this.clearHoverHighlight();
    if (this.drag.fromIdx !== null && this.tileEls[this.drag.fromIdx]) {
      this.tileEls[this.drag.fromIdx].classList.remove('dragging-source');
    }
    this.ghostEl.classList.add('hidden');
    this.drag.pointerId = null;
    this.drag.fromIdx = null;
    this.drag.active = false;
    this.drag.hoverIdx = null;
  }

  handleTileTap(idx) {
    const state = this.store.getState();
    const cell = state.board[idx];
    if (!cell) return;

    const alreadySelected = this.selectedIdx === idx;
    if (!alreadySelected || cell.item?.kind !== 'producer') {
      this.selectTile(idx);
    }

    if (!cell.locked && cell.item && cell.item.kind === 'bowl') {
      audio.playBowlRip();
      if (this.uiHooks.openLuckyBowlModal) {
        this.uiHooks.openLuckyBowlModal(idx);
      }
      return;
    }

    if (!cell.locked && cell.item && cell.item.kind === 'producer') {
      const res = this.store.mutate((s) => tapProducer(s, idx), ['board', 'orders']);
      if (res.ok) {
        audio.playTap();
        this.pulseTileAnim(idx, 'anim-tap');
        this.pulseTileAnim(res.spawnedAt, 'anim-spawn');
        if (res.discovery) {
          this.celebrateDiscovery(res.discovery);
        }
      } else if (res.reason === 'board_full') {
        audio.playSoftThud();
        this.uiHooks.showToast('Board is full! Merge pairs, serve a dog, or recycle an item.');
      }
    }
  }

  celebrateDiscovery(discovery) {
    audio.playUnlock();
    const def = getChainItem(discovery.chain, discovery.tier);
    if (!discovery.queued && discovery.bowlIdx >= 0) {
      this.pulseTileAnim(discovery.bowlIdx, 'anim-unlock');
      this.spawnTileParticles(discovery.bowlIdx, ['sparkle', 'star', 'confetti', 'bowl'], 8);
      this.uiHooks.showToast(
        `New Discovery: ${def ? def.name : 'Item'}! Tap the Lucky Dog Bowl to rip 3 prizes!`,
        'milestone'
      );
    } else {
      this.uiHooks.showToast(
        `New Discovery: ${def ? def.name : 'Item'}! Lucky Dog Bowl added to Parcel Queue!`,
        'milestone'
      );
    }
  }

  handleDrop(fromIdx, toIdx) {
    // Check if this drop will merge so we only bump combo on genuine merges
    const preState = this.store.getState();
    const fromItem = preState.board[fromIdx]?.item;
    const toItem = preState.board[toIdx]?.item;
    const willMerge =
      !preState.board[fromIdx]?.locked &&
      !preState.board[toIdx]?.locked &&
      fromItem?.kind === 'item' &&
      toItem?.kind === 'item' &&
      fromItem.chain === toItem.chain &&
      fromItem.tier === toItem.tier &&
      fromItem.tier < MAX_TIER;

    const comboStep = willMerge ? this.bumpCombo() : 1;

    const res = this.store.mutate(
      (s) => moveOrMerge(s, fromIdx, toIdx, comboStep),
      ['board', 'orders', 'economy', 'home']
    );
    if (!res.ok) return;

    if (res.type === 'merge') {
      this.selectTile(toIdx);
      audio.playMerge(res.newItem.tier);
      this.pulseTileAnim(toIdx, 'anim-merge');
      this.spawnTileParticles(toIdx, ['sparkle', 'star', 'heart', 'paw'], 7);
      this.spawnFloatText(toIdx, `+${res.xpGained} XP`, 'xp');

      if (res.comboBonus) {
        audio.playComboChime(res.comboBonus.step);
        if (this.comboLabelEl) {
          this.comboLabelEl.textContent = `${res.comboBonus.label} +${res.comboBonus.bonusTreats}`;
        }
        const feverTag = res.comboBonus.bonusBones > 0 ? ` +${res.comboBonus.bonusBones} Bone!` : '';
        this.spawnFloatText(
          toIdx,
          `${res.comboBonus.label} +${res.comboBonus.bonusTreats}${feverTag}`,
          'combo'
        );
        if (res.comboBonus.step >= 5) {
          this.spawnTileParticles(toIdx, ['confetti', 'star', 'sparkle', 'bone'], 10);
          this.uiHooks.showToast(
            `5× FEVER COMBO! +${res.comboBonus.bonusTreats} Treats & +${res.comboBonus.bonusBones} Golden Bone!`,
            'milestone'
          );
        }
      }

      if (res.unlockedTiles.length > 0) {
        audio.playUnlock();
        for (const u of res.unlockedTiles) {
          this.pulseTileAnim(u.idx, 'anim-unlock');
          this.spawnTileParticles(u.idx, ['confetti', 'star', 'sparkle'], 5);
          if (u.item && u.item.kind === 'producer') {
            const name = CHAINS[u.item.chain].producerName;
            this.uiHooks.showToast(`Unlocked Producer: ${name}! Tap it freely ∞`, 'milestone');
          }
        }
      }

      if (res.discovery) {
        this.celebrateDiscovery(res.discovery);
      }

      for (const ms of res.milestones) {
        audio.playMilestone();
        this.uiHooks.showToast(`${ms.title} +${ms.bones} Golden Bones!`, 'milestone');
      }
      for (const lu of res.levelUps) {
        audio.playMilestone();
        if (this.uiHooks.showLevelUpModal) {
          this.uiHooks.showLevelUpModal(lu);
        } else {
          this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
        }
      }
    } else {
      this.selectTile(toIdx);
      audio.playTap();
    }
  }

  selectTile(idx) {
    this.selectedIdx = idx;
    this.pendingRecycleIdx = null;
    this.renderBoardTiles();
    this.renderInspector();
  }

  pulseTileAnim(idx, className) {
    const el = this.tileEls[idx];
    if (!el) return;
    el.classList.remove('anim-spawn', 'anim-merge', 'anim-unlock', 'anim-tap');
    void el.offsetWidth;
    el.classList.add(className);
  }

  spawnTileParticles(idx, iconNames, count = 6) {
    const el = this.tileEls[idx];
    if (!el) return;
    const fxRect = this.fxEl.getBoundingClientRect();
    const tileRect = el.getBoundingClientRect();
    const cx = tileRect.left - fxRect.left + tileRect.width / 2;
    const cy = tileRect.top - fxRect.top + tileRect.height / 2;

    for (let i = 0; i < count; i++) {
      if (this.fxEl.childElementCount >= MAX_CONCURRENT_PARTICLES) {
        this.fxEl.firstElementChild?.remove();
      }
      const p = document.createElement('span');
      p.className = 'fx-particle fx-particle-svg';
      p.innerHTML = getUiIconSvg(iconNames[i % iconNames.length]);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 26 + Math.random() * 28;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
      p.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist - 14)}px`);
      this.fxEl.appendChild(p);
      setTimeout(() => p.remove(), 820);
    }
  }

  spawnFloatText(idx, text, variant = '') {
    const el = this.tileEls[idx];
    if (!el) return;
    const fxRect = this.fxEl.getBoundingClientRect();
    const tileRect = el.getBoundingClientRect();
    const cx = tileRect.left - fxRect.left + tileRect.width / 2;
    const cy = tileRect.top - fxRect.top + (variant === 'combo' ? -10 : 4);

    const node = document.createElement('div');
    node.className = `fx-float-text ${variant}`.trim();
    node.textContent = text;
    node.style.left = `${cx}px`;
    node.style.top = `${cy}px`;
    this.fxEl.appendChild(node);
    setTimeout(() => node.remove(), 1050);
  }

  resetIdleTimer() {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    if (!this.isActiveTab || document.hidden) return;
    this.idleTimer = setTimeout(() => {
      if (!this.isActiveTab || document.hidden) return;
      const pair = findMergeHint(this.store.getState().board);
      if (pair) {
        this.hintPair = pair;
        this.renderBoardTiles();
      }
    }, IDLE_HINT_MS);
  }

  clearHint() {
    if (this.hintPair) {
      this.hintPair = null;
      this.renderBoardTiles();
    }
  }

  /** Targeted 63-cell diff render (zero querySelector, shared single-pass order matches) */
  renderBoardTiles(precomputedMatches = null) {
    const state = this.store.getState();
    const matches = precomputedMatches || matchAllOrdersOnBoard(state.board, state.orders);

    const orderNeededSet = new Set();
    for (let mIdx = 0; mIdx < matches.length; mIdx++) {
      const list = matches[mIdx].matchedIndices;
      for (let j = 0; j < list.length; j++) orderNeededSet.add(list[j]);
    }

    const hintSet = this.hintPair ? new Set(this.hintPair) : null;

    for (let i = 0; i < BOARD_SIZE; i++) {
      const cell = state.board[i];
      const isSelected = this.selectedIdx === i;
      const isHinted = hintSet ? hintSet.has(i) : false;
      const isNeeded = !cell.locked && orderNeededSet.has(i);
      const itemSig = cell.item
        ? `${cell.item.kind}:${cell.item.chain || cell.item.sourceChain || ''}:${cell.item.tier || 0}:${
            cell.item.kind === 'producer' ? state.producerLevels[cell.item.chain] || 1 : 0
          }`
        : 'empty';
      const sig = `${cell.locked}|${itemSig}|${isSelected}|${isHinted}|${isNeeded}`;

      if (sig === this.tileSigs[i]) continue;
      this.tileSigs[i] = sig;

      const tileEl = this.tileEls[i];
      const content = this.tileContentEls[i];

      tileEl.classList.toggle('locked-box', cell.locked === 'box');
      tileEl.classList.toggle('locked-fog', cell.locked === 'fog');
      tileEl.classList.toggle('is-producer', !cell.locked && cell.item?.kind === 'producer');
      tileEl.classList.toggle('is-bowl', !cell.locked && cell.item?.kind === 'bowl');
      tileEl.classList.toggle('selected', isSelected);
      tileEl.classList.toggle('hint-pulse', isHinted);
      tileEl.classList.toggle('order-needed', isNeeded);

      if (this.tileBadgeEls[i]) {
        this.tileBadgeEls[i].remove();
        this.tileBadgeEls[i] = null;
      }

      if (cell.locked) {
        const hasProd = Boolean(cell.item && cell.item.kind === 'producer');
        content.innerHTML = getLockedTileSvg(cell.locked, hasProd);
      } else if (!cell.item) {
        content.innerHTML = '';
      } else if (cell.item.kind === 'producer') {
        content.innerHTML = getProducerSvg(cell.item.chain);
        const spark = document.createElement('span');
        spark.className = 'producer-spark';
        const boltSpan = document.createElement('span');
        boltSpan.className = 'ui-icon xs';
        boltSpan.innerHTML = getUiIconSvg('bolt');
        const infSpan = document.createElement('span');
        infSpan.textContent = '∞';
        spark.append(boltSpan, infSpan);
        tileEl.appendChild(spark);
        this.tileBadgeEls[i] = spark;
      } else if (cell.item.kind === 'bowl') {
        content.innerHTML = getLuckyBowlSvg(cell.item.tier);
        const badge = document.createElement('span');
        badge.className = 'bowl-badge';
        badge.textContent = 'RIP!';
        tileEl.appendChild(badge);
        this.tileBadgeEls[i] = badge;
      } else {
        content.innerHTML = getItemSvg(cell.item.chain, cell.item.tier);
        const dot = document.createElement('span');
        dot.className =
          cell.item.tier >= MAX_TIER
            ? 'tier-dot max-tier'
            : `tier-dot chain-${cell.item.chain}`;
        if (cell.item.tier >= MAX_TIER) {
          dot.innerHTML = getUiIconSvg('star');
        } else {
          dot.textContent = String(cell.item.tier);
        }
        tileEl.appendChild(dot);
        this.tileBadgeEls[i] = dot;
      }

      if (this.hoveredTileIdx === i && !this.drag.active) {
        const label = this.getCellHoverLabel(cell);
        if (label) this.showHoverLabel(label, tileEl);
        else this.hideHoverLabel();
      }
    }
  }

  /** Diff-rendered Hero Dog Portrait Order Cards (zero rebuild when card state unchanged!) */
  renderOrders(precomputedMatches = null) {
    const state = this.store.getState();
    const matches = precomputedMatches || matchAllOrdersOnBoard(state.board, state.orders);

    if (this.orderCardEls.length !== state.orders.length) {
      this.ordersEl.textContent = '';
      this.orderCardEls = [];
      this.orderSigs = [];
    }

    state.orders.forEach((order, orderIdx) => {
      const dog = DOG_MAP[order.dogId];
      if (!dog) return;
      const match = matches[orderIdx];
      const sig = `${order.id}|${order.dogId}|${order.rewardTreats}|${match.ready ? 1 : 0}|${match.reqStatus.join(',')}`;
      if (sig === this.orderSigs[orderIdx] && this.orderCardEls[orderIdx]) return;
      this.orderSigs[orderIdx] = sig;

      const card = document.createElement('div');
      card.className = match.ready ? 'order-card ready' : 'order-card';

      // Layer 1: Full-Bleed Large Dog Portrait Backdrop
      const heroBtn = document.createElement('button');
      heroBtn.type = 'button';
      heroBtn.className = 'order-hero-bg';
      heroBtn.setAttribute('aria-label', `${dog.name} the ${dog.breed}`);
      heroBtn.appendChild(createDogPortraitNode(dog.id, `${dog.name} (${dog.breed})`));
      heroBtn.addEventListener('click', () => {
        audio.playYip();
        const quip = dog.quips[Math.floor(Math.random() * dog.quips.length)];
        this.uiHooks.showToast(`${dog.name} (${dog.breed}): "${quip}"`);
      });

      const scrim = document.createElement('div');
      scrim.className = 'order-hero-scrim';

      // Layer 2: Top Floating Name + Glossy Treat Reward
      const topRow = document.createElement('div');
      topRow.className = 'order-top-row';

      const namePill = document.createElement('div');
      namePill.className = 'order-dog-name';
      namePill.textContent = dog.name;

      const rewardPill = document.createElement('div');
      rewardPill.className = 'order-reward';
      const rIcon = document.createElement('span');
      rIcon.className = 'order-reward-icon';
      rIcon.innerHTML = getTreatIconSvg();
      const rVal = document.createElement('span');
      rVal.textContent = `+${order.rewardTreats}`;
      rewardPill.append(rIcon, rVal);
      topRow.append(namePill, rewardPill);

      // Layer 3: Ultra-Compact Single-Row Bottom Ledge (scales cleanly for 1, 2, OR 3 bubbles!)
      const bottomTray = document.createElement('div');
      bottomTray.className = 'order-bottom-tray';

      if (match.ready) {
        const serveBtn = document.createElement('button');
        serveBtn.type = 'button';
        serveBtn.className = 'order-serve-btn';
        serveBtn.textContent = 'Serve!';
        serveBtn.addEventListener('click', () => {
          const res = this.store.mutate(
            (s) => completeOrder(s, orderIdx),
            ['board', 'orders', 'economy', 'home']
          );
          if (!res.ok) return;
          this.hideHoverLabel();
          audio.playOrder();
          this.uiHooks.showToast(
            `${dog.name} loved it! +${res.treatsGained} Dog Treats & +${res.xpGained} XP`
          );
          for (const lu of res.levelUps) {
            audio.playMilestone();
            if (this.uiHooks.showLevelUpModal) {
              this.uiHooks.showLevelUpModal(lu);
            } else {
              this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
            }
          }
        });
        bottomTray.appendChild(serveBtn);
      } else {
        const reqsWrap = document.createElement('div');
        reqsWrap.className = order.reqs.length >= 3 ? 'order-reqs reqs-3' : 'order-reqs';
        order.reqs.forEach((req, rIdx) => {
          const def = getChainItem(req.chain, req.tier);
          const chip = document.createElement('div');
          chip.className = match.reqStatus[rIdx] ? 'req-chip met' : 'req-chip';
          chip.innerHTML = getItemSvg(req.chain, req.tier);

          const label = def ? `${def.name} · Lv ${req.tier}` : '';
          chip.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'mouse' && label) this.showHoverLabel(label, chip);
          });
          chip.addEventListener('pointerleave', () => this.hideHoverLabel());
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!label) return;
            this.showHoverLabel(label, chip);
            if (this.touchPeekTimer) clearTimeout(this.touchPeekTimer);
            this.touchPeekTimer = setTimeout(() => this.hideHoverLabel(), 1800);
          });

          if (match.reqStatus[rIdx]) {
            const chk = document.createElement('span');
            chk.className = 'req-check';
            chk.innerHTML = getUiIconSvg('check');
            chip.appendChild(chk);
          }
          reqsWrap.appendChild(chip);
        });
        bottomTray.appendChild(reqsWrap);
      }

      card.append(heroBtn, scrim, topRow, bottomTray);
      if (this.orderCardEls[orderIdx]) {
        this.ordersEl.replaceChild(card, this.orderCardEls[orderIdx]);
      } else {
        this.ordersEl.appendChild(card);
      }
      this.orderCardEls[orderIdx] = card;
    });
  }

  /** Render the Parcel Queue overflow tray (signature-diffed!) */
  renderParcelTray() {
    const state = this.store.getState();
    const queue = state.parcelQueue || [];
    const nextItem = queue[0];
    const sig = queue.length === 0
      ? 'empty'
      : `${queue.length}|${nextItem.kind}|${nextItem.chain || ''}|${nextItem.tier || 0}`;
    if (sig === this.lastParcelSig) return;
    this.lastParcelSig = sig;

    if (queue.length === 0) {
      this.parcelEl.classList.add('hidden');
      this.parcelEl.textContent = '';
      return;
    }

    this.parcelEl.classList.remove('hidden');
    this.parcelEl.textContent = '';

    const isBowl = nextItem.kind === 'bowl';
    const def = !isBowl ? getChainItem(nextItem.chain, nextItem.tier) : null;

    const info = document.createElement('div');
    info.className = 'parcel-info';
    const preview = document.createElement('div');
    preview.className = 'parcel-preview';
    preview.innerHTML = isBowl
      ? getLuckyBowlSvg(nextItem.tier)
      : getItemSvg(nextItem.chain, nextItem.tier);
    const hoverText = isBowl ? 'Lucky Dog Bowl' : def ? `${def.name} · Lv ${nextItem.tier}` : '';
    preview.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && hoverText) this.showHoverLabel(hoverText, preview);
    });
    preview.addEventListener('pointerleave', () => this.hideHoverLabel());

    const label = document.createElement('span');
    label.textContent = `Parcel Queue (${queue.length}): ${isBowl ? 'Lucky Dog Bowl' : def ? def.name : 'Item'}`;
    info.append(preview, label);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'parcel-btn';
    btn.textContent = 'Place';
    btn.addEventListener('click', () => {
      const res = this.store.mutate((s) => claimParcel(s), ['board', 'orders']);
      if (res.ok) {
        audio.playTap();
        this.pulseTileAnim(res.idx, 'anim-spawn');
      } else {
        audio.playSoftThud();
        this.uiHooks.showToast('Free up 1 empty tile first to place this parcel!');
      }
    });

    this.parcelEl.append(info, btn);
  }

  /** Render the bottom Item Inspector & Board-Full Safety strip (signature-diffed!) */
  renderInspector() {
    const state = this.store.getState();
    const cell = this.selectedIdx !== null ? state.board[this.selectedIdx] : null;
    const isIdle = !cell || (!cell.locked && !cell.item);
    const inspSig = isIdle
      ? `idle|${state.clearedLockedCount}|${state.claimedMilestones.length}`
      : `${this.selectedIdx}|${cell.locked}|${cell.item?.kind}|${cell.item?.chain || ''}|${cell.item?.tier || 0}|${cell.item?.kind === 'producer' ? state.producerLevels[cell.item.chain] || 1 : 0}|${this.pendingRecycleIdx === this.selectedIdx ? 1 : 0}`;
    if (inspSig === this.lastInspectorSig) return;
    this.lastInspectorSig = inspSig;

    this.inspectorEl.textContent = '';
    this.inspectorEl.classList.toggle('is-idle', isIdle);

    if (isIdle) {
      const nextMs = LOCKED_TILE_MILESTONES.find((m) => !state.claimedMilestones.includes(m.cleared));
      const left = document.createElement('div');
      left.className = 'inspector-left';

      const textWrap = document.createElement('div');
      textWrap.className = 'inspector-text';
      const title = document.createElement('div');
      title.className = 'inspector-title';
      title.textContent = 'Chain fast merges for 5× FEVER & Lucky Bowls!';
      const sub = document.createElement('div');
      sub.className = 'inspector-sub';
      sub.textContent = nextMs
        ? `Locked tiles cleared: ${state.clearedLockedCount} · Next bonus at ${nextMs.cleared} (+${nextMs.bones} Bones)`
        : `All ${state.clearedLockedCount} yard milestones cleared! Cozy master!`;

      textWrap.append(title, sub);
      left.appendChild(textWrap);
      this.inspectorEl.appendChild(left);
      return;
    }

    const left = document.createElement('div');
    left.className = 'inspector-left';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'inspector-icon';

    const textWrap = document.createElement('div');
    textWrap.className = 'inspector-text';
    const title = document.createElement('div');
    title.className = 'inspector-title';
    const sub = document.createElement('div');
    sub.className = 'inspector-sub';

    const actions = document.createElement('div');
    actions.className = 'inspector-actions';

    if (cell.locked) {
      const hasProd = Boolean(cell.item && cell.item.kind === 'producer');
      iconWrap.innerHTML = getLockedTileSvg(cell.locked, hasProd);
      title.textContent = hasProd ? 'Mystery Producer Box' : cell.locked === 'fog' ? 'Cozy Cloud Tile' : 'Sealed Gift Box';
      sub.textContent = hasProd
        ? 'Merge a matching pair next to this box to unlock a new Producer!'
        : 'Merge matching pairs on any adjacent tile to pop this open!';
    } else if (cell.item.kind === 'producer') {
      const chain = CHAINS[cell.item.chain];
      const lv = state.producerLevels[cell.item.chain] || 1;
      iconWrap.innerHTML = getProducerSvg(cell.item.chain);
      title.textContent = `${chain.producerName} (${PRODUCER_UPGRADES[lv].label})`;
      sub.textContent = `Tap freely (∞) or drag to rearrange ${chain.label} producer!`;

      const spawnBtn = document.createElement('button');
      spawnBtn.type = 'button';
      spawnBtn.className = 'insp-btn primary';
      spawnBtn.textContent = 'Tap ∞';
      spawnBtn.addEventListener('click', () => this.handleTileTap(this.selectedIdx));
      actions.appendChild(spawnBtn);
    } else if (cell.item.kind === 'bowl') {
      iconWrap.innerHTML = getLuckyBowlSvg(cell.item.tier);
      title.textContent = 'Lucky Dog Bowl (Discovery Prize!)';
      sub.textContent = 'Tap to rip open 3 mystery cards with Treats, Bones & Items!';

      const ripBtn = document.createElement('button');
      ripBtn.type = 'button';
      ripBtn.className = 'insp-btn primary';
      ripBtn.textContent = 'Rip 3 Cards!';
      ripBtn.addEventListener('click', () => this.handleTileTap(this.selectedIdx));
      actions.appendChild(ripBtn);
    } else {
      const def = getChainItem(cell.item.chain, cell.item.tier);
      const nextDef = cell.item.tier < MAX_TIER ? getChainItem(cell.item.chain, cell.item.tier + 1) : null;
      iconWrap.innerHTML = getItemSvg(cell.item.chain, cell.item.tier);
      title.textContent = `${def.name} (Lv ${cell.item.tier}/${MAX_TIER})`;
      sub.textContent = nextDef ? `Merges into → ${nextDef.name}` : 'MAX Tier! Royal masterpiece';

      if (cell.item.chain === 'snack' || cell.item.chain === 'toy') {
        const isSnack = cell.item.chain === 'snack';
        const giftBtn = document.createElement('button');
        giftBtn.type = 'button';
        giftBtn.className = 'insp-btn feed';
        const gIcon = document.createElement('span');
        gIcon.className = 'ui-icon xs';
        gIcon.innerHTML = getUiIconSvg(isSnack ? 'cupcake' : 'toyBasket');
        const gText = document.createElement('span');
        gText.textContent = 'For Farrah';
        giftBtn.append(gIcon, gText);
        giftBtn.addEventListener('click', () => {
          const res = this.store.mutate(
            (s) => (isSnack ? stashSnackFromBoard(s, this.selectedIdx) : stashToyFromBoard(s, this.selectedIdx)),
            ['board', 'orders', 'home']
          );
          if (res.ok) {
            audio.playYip();
            this.uiHooks.showToast(
              `Added ${def.name} to Farrah’s ${isSnack ? 'Snack Pouch' : 'Home Toy Basket'}!`
            );
            this.selectedIdx = null;
            this.renderInspector();
          }
        });
        actions.appendChild(giftBtn);
      }

      const treatVal = RECYCLE_TREATS_BY_TIER[cell.item.tier] || 1;
      const isRare = cell.item.tier >= 4;
      const isConfirming = isRare && this.pendingRecycleIdx === this.selectedIdx;

      const recBtn = document.createElement('button');
      recBtn.type = 'button';
      recBtn.className = isConfirming ? 'insp-btn danger-confirm' : 'insp-btn';
      recBtn.textContent = isConfirming ? `Confirm (+${treatVal})` : `+${treatVal} Treat${treatVal > 1 ? 's' : ''}`;
      recBtn.title = 'Recycle item for Dog Treats';
      recBtn.addEventListener('click', () => {
        if (isRare && this.pendingRecycleIdx !== this.selectedIdx) {
          this.pendingRecycleIdx = this.selectedIdx;
          this.renderInspector();
          return;
        }
        const res = this.store.mutate(
          (s) => recycleTile(s, this.selectedIdx),
          ['board', 'orders', 'economy']
        );
        if (res.ok) {
          audio.playTap();
          this.pendingRecycleIdx = null;
          this.selectedIdx = null;
          this.renderInspector();
        }
      });
      actions.appendChild(recBtn);
    }

    textWrap.append(title, sub);
    left.append(iconWrap, textWrap);
    this.inspectorEl.append(left, actions);
  }

  renderAll() {
    const state = this.store.getState();
    const matches = matchAllOrdersOnBoard(state.board, state.orders);
    this.renderOrders(matches);
    this.renderParcelTray();
    this.renderBoardTiles(matches);
    this.renderInspector();
  }
}
