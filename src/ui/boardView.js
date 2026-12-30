/**
 * FarrahMerge — Board View
 * - 3 Tall Hero Dog Portrait Order Cards (Gossip Harbor style — dog fills backdrop behind order!)
 * - Minimal Floating Name Pill on Hover (Board tiles, Order chips, & Parcel Queue; hides during drag)
 * - Targeted 63-cell DOM diffing + hardened Pointer Events drag-and-drop
 */

import {
  BOARD_COLS,
  BOARD_SIZE,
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
  getProducerSvg,
  getTreatIconSvg,
} from '../art/svgItems.js';
import { createDogPortraitNode } from '../art/svgCharacters.js';
import { getUiIconSvg } from '../art/svgIcons.js';
import {
  claimParcel,
  completeOrder,
  findMergeHint,
  matchOrderOnBoard,
  moveOrMerge,
  recycleTile,
  stashSnackFromBoard,
  tapProducer,
} from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

export class BoardView {
  /**
   * @param {import('../engine/state.js').GameStore} store
   * @param {{ showToast: (msg: string, type?: string) => void }} uiHooks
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

    /** @type {HTMLElement[]} */
    this.tileEls = [];
    /** @type {string[]} */
    this.tileSigs = new Array(BOARD_SIZE).fill('');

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
      return `${chain.producerName} · ∞`;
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
    if (this.drag.pointerId !== null) return;
    const tileEl = e.target.closest('.tile');
    if (!tileEl) return;

    const idx = Number(tileEl.dataset.idx);
    if (!Number.isInteger(idx)) return;

    this.clearHint();
    this.resetIdleTimer();

    const state = this.store.getState();
    const cell = state.board[idx];
    if (!cell) return;

    if (cell.locked || !cell.item) {
      this.selectTile(idx);
      return;
    }

    // Producers are locked in place: tap immediately with zero drag delay!
    if (cell.item.kind === 'producer') {
      this.handleTileTap(idx);
      return;
    }

    this.drag.pointerId = e.pointerId;
    this.drag.fromIdx = idx;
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
      if (dist < DRAG_THRESHOLD_PX) return;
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

    const svg =
      cell.item.kind === 'producer'
        ? getProducerSvg(cell.item.chain)
        : getItemSvg(cell.item.chain, cell.item.tier);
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
        if (targetCell && !targetCell.locked && targetCell.item?.kind !== 'producer' && fromItem) {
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

    this.selectTile(idx);

    if (!cell.locked && cell.item && cell.item.kind === 'producer') {
      const res = this.store.mutate((s) => tapProducer(s, idx), ['board', 'orders']);
      if (res.ok) {
        audio.playTap();
        this.pulseTileAnim(idx, 'anim-tap');
        this.pulseTileAnim(res.spawnedAt, 'anim-spawn');
      } else if (res.reason === 'board_full') {
        audio.playSoftThud();
        this.uiHooks.showToast('Board is full! Merge pairs, serve a dog, or recycle an item.');
      }
    }
  }

  handleDrop(fromIdx, toIdx) {
    const res = this.store.mutate(
      (s) => moveOrMerge(s, fromIdx, toIdx),
      ['board', 'orders', 'economy']
    );
    if (!res.ok) return;

    if (res.type === 'merge') {
      this.selectTile(toIdx);
      audio.playMerge(res.newItem.tier);
      this.pulseTileAnim(toIdx, 'anim-merge');
      this.spawnTileParticles(toIdx, ['sparkle', 'star', 'heart', 'paw'], 7);
      this.spawnFloatText(toIdx, `+${res.xpGained} XP`, 'xp');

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

      for (const ms of res.milestones) {
        audio.playMilestone();
        this.uiHooks.showToast(`${ms.title} +${ms.bones} Golden Bones!`, 'milestone');
      }
      for (const lu of res.levelUps) {
        audio.playMilestone();
        this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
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
    const cy = tileRect.top - fxRect.top + 4;

    const node = document.createElement('div');
    node.className = `fx-float-text ${variant}`.trim();
    node.textContent = text;
    node.style.left = `${cx}px`;
    node.style.top = `${cy}px`;
    this.fxEl.appendChild(node);
    setTimeout(() => node.remove(), 960);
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

  /** Targeted 63-cell diff render */
  renderBoardTiles() {
    const state = this.store.getState();

    const orderNeededSet = new Set();
    for (const order of state.orders) {
      const m = matchOrderOnBoard(state.board, order);
      for (const idx of m.matchedIndices) orderNeededSet.add(idx);
    }

    const hintSet = this.hintPair ? new Set(this.hintPair) : null;

    for (let i = 0; i < BOARD_SIZE; i++) {
      const cell = state.board[i];
      const isSelected = this.selectedIdx === i;
      const isHinted = hintSet ? hintSet.has(i) : false;
      const isNeeded = !cell.locked && orderNeededSet.has(i);
      const itemSig = cell.item
        ? `${cell.item.kind}:${cell.item.chain}:${cell.item.tier || 0}:${
            cell.item.kind === 'producer' ? state.producerLevels[cell.item.chain] || 1 : 0
          }`
        : 'empty';
      const sig = `${cell.locked}|${itemSig}|${isSelected}|${isHinted}|${isNeeded}`;

      if (sig === this.tileSigs[i]) continue;
      this.tileSigs[i] = sig;

      const tileEl = this.tileEls[i];
      const r = Math.floor(i / BOARD_COLS);
      const c = i % BOARD_COLS;

      tileEl.classList.toggle('alt', (r + c) % 2 === 1);
      tileEl.classList.toggle('locked-box', cell.locked === 'box');
      tileEl.classList.toggle('locked-fog', cell.locked === 'fog');
      tileEl.classList.toggle('is-producer', !cell.locked && cell.item?.kind === 'producer');
      tileEl.classList.toggle('selected', isSelected);
      tileEl.classList.toggle('hint-pulse', isHinted);
      tileEl.classList.toggle('order-needed', isNeeded);

      const content = tileEl.querySelector('.tile-content');
      for (const extra of tileEl.querySelectorAll('.producer-spark, .producer-pin, .tier-dot')) {
        extra.remove();
      }

      if (cell.locked) {
        const hasProd = Boolean(cell.item && cell.item.kind === 'producer');
        content.innerHTML = getLockedTileSvg(cell.locked, hasProd);
      } else if (!cell.item) {
        content.innerHTML = '';
      } else if (cell.item.kind === 'producer') {
        content.innerHTML = getProducerSvg(cell.item.chain);
        const pin = document.createElement('span');
        pin.className = 'producer-pin';
        pin.innerHTML = getUiIconSvg('lock');
        pin.title = 'Anchored Producer';
        tileEl.appendChild(pin);
        const spark = document.createElement('span');
        spark.className = 'producer-spark';
        const boltSpan = document.createElement('span');
        boltSpan.className = 'ui-icon xs';
        boltSpan.innerHTML = getUiIconSvg('bolt');
        const infSpan = document.createElement('span');
        infSpan.textContent = '∞';
        spark.append(boltSpan, infSpan);
        tileEl.appendChild(spark);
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
      }

      // Refresh hover pill live if the currently hovered tile changed
      if (this.hoveredTileIdx === i && !this.drag.active) {
        const label = this.getCellHoverLabel(cell);
        if (label) this.showHoverLabel(label, tileEl);
        else this.hideHoverLabel();
      }
    }
  }

  /** Render the 3 Tall Hero Dog Portrait Order Cards (Gossip Harbor style!) */
  renderOrders() {
    const state = this.store.getState();
    this.ordersEl.textContent = '';

    state.orders.forEach((order, orderIdx) => {
      const dog = DOG_MAP[order.dogId];
      const match = matchOrderOnBoard(state.board, order);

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

      // Layer 3: Ultra-Compact Single-Row Bottom Ledge (Item Bubbles while waiting -> Glossy Serve! when ready)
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
            ['board', 'orders', 'economy']
          );
          if (!res.ok) return;
          this.hideHoverLabel();
          audio.playOrder();
          this.uiHooks.showToast(
            `${dog.name} loved it! +${res.treatsGained} Dog Treats & +${res.xpGained} XP`
          );
          for (const lu of res.levelUps) {
            audio.playMilestone();
            this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
          }
        });
        bottomTray.appendChild(serveBtn);
      } else {
        const reqsWrap = document.createElement('div');
        reqsWrap.className = 'order-reqs';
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
          // Mobile tap-to-peek item name pill on touchscreens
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
      this.ordersEl.appendChild(card);
    });
  }

  /** Render the Parcel Queue overflow tray if Mystery Chest items are waiting */
  renderParcelTray() {
    const state = this.store.getState();
    const queue = state.parcelQueue || [];
    if (queue.length === 0) {
      this.parcelEl.classList.add('hidden');
      this.parcelEl.textContent = '';
      return;
    }

    this.parcelEl.classList.remove('hidden');
    this.parcelEl.textContent = '';

    const nextItem = queue[0];
    const def = getChainItem(nextItem.chain, nextItem.tier);

    const info = document.createElement('div');
    info.className = 'parcel-info';
    const preview = document.createElement('div');
    preview.className = 'parcel-preview';
    preview.innerHTML = getItemSvg(nextItem.chain, nextItem.tier);
    const hoverText = def ? `${def.name} · Lv ${nextItem.tier}` : '';
    preview.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && hoverText) this.showHoverLabel(hoverText, preview);
    });
    preview.addEventListener('pointerleave', () => this.hideHoverLabel());

    const label = document.createElement('span');
    label.textContent = `Parcel Queue (${queue.length}): ${def ? def.name : 'Item'}`;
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

  /** Render the bottom Item Inspector & Board-Full Safety strip */
  renderInspector() {
    const state = this.store.getState();
    this.inspectorEl.textContent = '';

    const cell = this.selectedIdx !== null ? state.board[this.selectedIdx] : null;
    const isIdle = !cell || (!cell.locked && !cell.item);
    this.inspectorEl.classList.toggle('is-idle', isIdle);

    if (isIdle) {
      const nextMs = LOCKED_TILE_MILESTONES.find((m) => !state.claimedMilestones.includes(m.cleared));
      const left = document.createElement('div');
      left.className = 'inspector-left';

      const textWrap = document.createElement('div');
      textWrap.className = 'inspector-text';
      const title = document.createElement('div');
      title.className = 'inspector-title';
      title.textContent = 'Tap producers freely (∞) & drag matching pairs to merge!';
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
      sub.textContent = `Pinned Producer · Spawns ${chain.label} freely (∞)`;

      const spawnBtn = document.createElement('button');
      spawnBtn.type = 'button';
      spawnBtn.className = 'insp-btn primary';
      spawnBtn.textContent = 'Tap ∞';
      spawnBtn.addEventListener('click', () => this.handleTileTap(this.selectedIdx));
      actions.appendChild(spawnBtn);
    } else {
      const def = getChainItem(cell.item.chain, cell.item.tier);
      const nextDef = cell.item.tier < MAX_TIER ? getChainItem(cell.item.chain, cell.item.tier + 1) : null;
      iconWrap.innerHTML = getItemSvg(cell.item.chain, cell.item.tier);
      title.textContent = `${def.name} (Lv ${cell.item.tier}/${MAX_TIER})`;
      sub.textContent = nextDef ? `Merges into → ${nextDef.name}` : 'MAX Tier! Royal masterpiece';

      if (cell.item.chain === 'snack') {
        const feedBtn = document.createElement('button');
        feedBtn.type = 'button';
        feedBtn.className = 'insp-btn feed';
        const cupIcon = document.createElement('span');
        cupIcon.className = 'ui-icon xs';
        cupIcon.innerHTML = getUiIconSvg('cupcake');
        const cupText = document.createElement('span');
        cupText.textContent = 'For Farrah';
        feedBtn.append(cupIcon, cupText);
        feedBtn.addEventListener('click', () => {
          const res = this.store.mutate(
            (s) => stashSnackFromBoard(s, this.selectedIdx),
            ['board', 'orders', 'home']
          );
          if (res.ok) {
            audio.playYip();
            this.uiHooks.showToast(`Added ${def.name} to Farrah’s Snack Pouch on Home!`);
            this.selectedIdx = null;
            this.renderInspector();
          }
        });
        actions.appendChild(feedBtn);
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
    this.renderOrders();
    this.renderParcelTray();
    this.renderBoardTiles();
    this.renderInspector();
  }
}
