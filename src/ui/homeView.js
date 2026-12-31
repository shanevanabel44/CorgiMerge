/**
 * FarrahMerge — Home, Dual Full-Body Boutique Locker (Farrah & 3D Lily Side-by-Side!) & Toy Basket View
 * - Lily stands right NEXT to Farrah on the Home page in her full-body 3D animated avatar!
 * - Separate `Farrah` | `Lily` Locker tabs edit each individually:
 *   - `Farrah`: focuses cleanly on Farrah (with Lily standing right beside her in the yard)
 *   - `Lily`: frames Lily's COMPLETE full body head-to-shoes clearly in the styling window
 *     (with Farrah happily sitting right next to her!)
 * - Full 6-category full-body styling for Lily (Tops, Bottoms, Jackets, Hats, Glasses, Shoes)
 */

import {
  HOME_TREAT_FEED_COST,
  MAX_CONCURRENT_PARTICLES,
  affinityXpForLevel,
} from '../data/balance.js';
import { getChainItem } from '../data/chains.js';
import {
  COUTURE_SETS,
  DRESSUP_CATEGORIES,
  DRESSUP_ITEMS,
  DRESSUP_MAP,
  FARRAH_MUNCH_QUIPS,
  FARRAH_PET_QUIPS,
  FARRAH_PLAY_QUIPS,
  HOUSE_CATEGORIES,
  HOUSE_ITEMS,
  LILY_CATEGORIES,
  LILY_DRESSUP_ITEMS,
  LILY_MAP,
} from '../data/home.js';
import { STORY_CHAPTERS } from '../data/story.js';
import { HOUSE_BG_MAP, renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { LILY_3D_BASE_URL, renderLilyOverlaySvg } from '../art/svgLilyScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';
import {
  buyOrEquipCosmetic,
  feedPouchSnackToFarrah,
  feedTreatToFarrah,
  playToyFromBasket,
} from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

const RARITY_LABELS = {
  cozy: 'Cozy',
  chic: 'Chic',
  rare: 'Rare',
  royal: 'Royal',
};

const CHAPTER_NUM_BY_ID = Object.fromEntries(STORY_CHAPTERS.map((c) => [c.id, c.number]));

export class HomeView {
  constructor(store, uiHooks) {
    this.store = store;
    this.uiHooks = uiHooks;

    this.stageCardEl = document.querySelector('.home-stage-card');
    this.stageEl = document.getElementById('home-stage');
    this.speechEl = document.getElementById('farrah-speech');
    this.fxEl = document.getElementById('home-fx-layer');
    this.affinityLabelEl = document.getElementById('home-affinity-label');
    this.affinityBarEl = document.getElementById('home-affinity-bar');
    this.affinityXpEl = document.getElementById('home-affinity-xp');
    this.feedBtn = document.getElementById('home-feed-btn');
    this.feedCostEl = document.getElementById('home-feed-cost');
    this.pantryBtn = document.getElementById('home-pantry-btn');
    this.pantryCountEl = document.getElementById('home-pantry-count');
    this.toysBtn = document.getElementById('home-toys-btn');
    this.toysCountEl = document.getElementById('home-toys-count');
    this.modeTabsEl = document.getElementById('home-mode-tabs');
    this.charBarEl = document.getElementById('locker-char-bar');
    this.subtabsEl = document.getElementById('home-subtabs');
    this.catalogEl = document.getElementById('home-catalog');

    this.mode = 'dressup'; // 'dressup' (Locker) | 'house'
    this.lockerChar = 'farrah'; // 'farrah' | 'lily'
    this.activeSlot = 'hat';
    this.mood = 'idle';
    this.moodTimer = null;
    this.speechTimer = null;
    this.currentBgUrl = null;
    this.lastHomeSvg = '';
    this.lastLilySvg = '';
    this.lastDrawerSig = '';

    /** @type {Record<string, string>} Live Try-On Preview overrides for Farrah */
    this.previewDressup = {};
    /** @type {Record<string, string>} Live Try-On Preview overrides for Lily */
    this.previewLily = {};

    // Persistent unified stage: Dog House Yard + Farrah + Full-Body 3D Lily standing right beside her!
    this.stageEl.textContent = '';
    this.cameraEl = document.createElement('div');
    this.cameraEl.className = 'home-camera';

    this.bgImgEl = document.createElement('img');
    this.bgImgEl.className = 'home-bg-img hidden';
    this.bgImgEl.alt = 'Farrah’s customizable dog house yard';

    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'home-overlay-svg';

    // Lily stands right NEXT to Farrah on the yard lawn (and centers full-body in Lily Locker mode!)
    this.lilyCompanionEl = document.createElement('div');
    this.lilyCompanionEl.className = 'home-lily-companion';
    const shadow = document.createElement('div');
    shadow.className = 'lily-ground-shadow';
    const figBox = document.createElement('div');
    figBox.className = 'lily-figure-box';
    this.lilyImgEl = document.createElement('img');
    this.lilyImgEl.src = LILY_3D_BASE_URL;
    this.lilyImgEl.alt = 'Lily standing next to Farrah';
    this.lilyImgEl.className = 'lily-stage-img';
    this.lilyOverlayEl = document.createElement('div');
    this.lilyOverlayEl.className = 'lily-stage-overlay';
    figBox.append(this.lilyImgEl, this.lilyOverlayEl);
    this.lilyCompanionEl.append(shadow, figBox);

    this.cameraEl.append(this.bgImgEl, this.overlayEl, this.lilyCompanionEl);
    this.stageEl.appendChild(this.cameraEl);

    // Floating Live Try-On Preview Banner
    this.previewPillEl = document.createElement('div');
    this.previewPillEl.className = 'preview-pill hidden';
    if (this.stageCardEl) {
      this.stageCardEl.appendChild(this.previewPillEl);
    }

    this.feedCostEl.textContent = String(HOME_TREAT_FEED_COST);
    this.bindEvents();
    this.render();
  }

  isShowingLily() {
    return this.mode === 'dressup' && this.lockerChar === 'lily';
  }

  bindEvents() {
    const petAction = () => {
      if (this.isShowingLily()) {
        audio.playTap();
        this.spawnHeartParticles(['sparkle', 'star', 'heart'], 5);
        return;
      }
      audio.playYip();
      this.triggerReaction('happy', 'petted', FARRAH_PET_QUIPS, ['heart', 'paw', 'sparkle']);
    };
    this.stageEl.addEventListener('click', petAction);
    this.stageEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        petAction();
      }
    });

    this.feedBtn.addEventListener('click', () => {
      const res = this.store.mutate((s) => feedTreatToFarrah(s), ['home', 'economy']);
      if (!res.ok) {
        audio.playSoftThud();
        this.uiHooks.showToast(`Need ${HOME_TREAT_FEED_COST} Dog Treats to feed Farrah!`);
        return;
      }
      audio.playYip();
      this.triggerReaction('munch', 'munching', FARRAH_MUNCH_QUIPS, ['heart', 'treat', 'sparkle']);
      this.notifyAffinityLevelUps(res.levelUps);
    });

    this.pantryBtn.addEventListener('click', () => {
      const res = this.store.mutate((s) => feedPouchSnackToFarrah(s), ['home', 'economy']);
      if (!res.ok) {
        audio.playSoftThud();
        this.uiHooks.showToast('Tap any Snack on the Board and choose "For Farrah" to fill her pouch!');
        return;
      }
      const def = getChainItem('snack', res.snack.tier);
      audio.playOrder();
      this.triggerReaction(
        'munch',
        'munching',
        [`YUM!! ${def ? def.name : 'Snack'} is my favorite!! +${res.affinityGain} Affinity`],
        ['heart', 'cupcake', 'sparkle', 'star']
      );
      this.notifyAffinityLevelUps(res.levelUps);
    });

    if (this.toysBtn) {
      this.toysBtn.addEventListener('click', () => {
        const res = this.store.mutate((s) => playToyFromBasket(s), ['home', 'economy']);
        if (!res.ok) {
          audio.playSoftThud();
          this.uiHooks.showToast('Tap any Toy on the Board and choose "For Farrah" to fill her Toy Basket!');
          return;
        }
        const def = getChainItem('toy', res.toy.tier);
        const baseQuip = FARRAH_PLAY_QUIPS[Math.floor(Math.random() * FARRAH_PLAY_QUIPS.length)];
        audio.playOrder();
        this.triggerReaction(
          'happy',
          'petted',
          [`${def ? def.name : 'Toy'}!! ${baseQuip} (+${res.affinityGain} Affinity)`],
          ['paw', 'star', 'sparkle', 'confetti']
        );
        this.notifyAffinityLevelUps(res.levelUps);
      });
    }

    this.modeTabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mode]');
      if (!btn) return;
      const nextMode = btn.dataset.mode;
      if (nextMode === this.mode) return;
      this.mode = nextMode;
      this.activeSlot =
        nextMode === 'house' ? 'house' : this.lockerChar === 'lily' ? 'tops' : 'hat';
      if (nextMode === 'house') {
        this.previewDressup = {};
        this.previewLily = {};
      }
      audio.playTap();
      this.renderStage();
      this.renderDrawer();
    });

    if (this.charBarEl) {
      this.charBarEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-char]');
        if (!btn) return;
        const nextChar = btn.dataset.char;
        if (nextChar === this.lockerChar) return;
        this.lockerChar = nextChar;
        this.activeSlot = nextChar === 'lily' ? 'tops' : 'hat';
        audio.playTap();
        this.renderStage();
        this.renderDrawer();
      });
    }
  }

  getActiveDressup(state) {
    return {
      ...state.equippedDressup,
      ...this.previewDressup,
    };
  }

  getActiveLily(state) {
    return {
      ...state.equippedLily,
      ...this.previewLily,
    };
  }

  togglePreviewItem(item) {
    const map = this.isShowingLily() ? this.previewLily : this.previewDressup;
    if (map[item.slot] === item.id) {
      delete map[item.slot];
      audio.playTap();
    } else {
      map[item.slot] = item.id;
      audio.playTap();
      this.speechEl.classList.add('hidden');
      this.spawnHeartParticles(['sparkle', 'star'], 5);
      if (!this.isShowingLily()) {
        this.mood = 'happy';
        this.stageEl.classList.remove('petted', 'munching');
        void this.stageEl.offsetWidth;
        this.stageEl.classList.add('petted');
        if (this.moodTimer) clearTimeout(this.moodTimer);
        this.moodTimer = setTimeout(() => {
          this.mood = 'idle';
          this.stageEl.classList.remove('petted', 'munching');
          this.renderStage();
        }, 950);
      }
    }
    this.renderStage();
    this.renderDrawer();
  }

  clearPreviews() {
    this.previewDressup = {};
    this.previewLily = {};
    audio.playTap();
    this.renderStage();
    this.renderDrawer();
  }

  notifyAffinityLevelUps(levelUps) {
    for (const lu of levelUps) {
      audio.playMilestone();
      this.uiHooks.showToast(
        `Farrah Bestie Lv. ${lu.affinityLevel}! +${lu.bones} Golden Bones!`,
        'milestone'
      );
    }
  }

  triggerReaction(mood, animClass, quipPool, iconNames) {
    this.mood = mood;
    this.renderStage();
    this.stageEl.classList.remove('petted', 'munching');
    void this.stageEl.offsetWidth;
    this.stageEl.classList.add(animClass);

    const quip = quipPool[Math.floor(Math.random() * quipPool.length)];
    this.speechEl.textContent = quip;
    this.speechEl.classList.remove('hidden');

    this.spawnHeartParticles(iconNames, 7);

    if (this.moodTimer) clearTimeout(this.moodTimer);
    this.moodTimer = setTimeout(() => {
      this.mood = 'idle';
      this.stageEl.classList.remove('petted', 'munching');
      this.renderStage();
    }, 1100);

    if (this.speechTimer) clearTimeout(this.speechTimer);
    this.speechTimer = setTimeout(() => {
      this.speechEl.classList.add('hidden');
    }, 2400);
  }

  spawnHeartParticles(iconNames, count = 6) {
    for (let i = 0; i < count; i++) {
      if (this.fxEl.childElementCount >= MAX_CONCURRENT_PARTICLES) {
        this.fxEl.firstElementChild?.remove();
      }
      const p = document.createElement('span');
      p.className = 'fx-particle fx-particle-svg';
      p.innerHTML = getUiIconSvg(iconNames[i % iconNames.length]);
      p.style.left = `${44 + (Math.random() - 0.5) * 26}%`;
      p.style.top = `${52 + (Math.random() - 0.5) * 16}%`;
      p.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 70)}px`);
      p.style.setProperty('--dy', `${-35 - Math.round(Math.random() * 45)}px`);
      this.fxEl.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
  }

  renderPreviewBanner() {
    const activeMap = this.isShowingLily() ? this.previewLily : this.previewDressup;
    const previewIds = Object.values(activeMap);
    if (previewIds.length === 0 || this.mode !== 'dressup') {
      this.previewPillEl.classList.add('hidden');
      this.previewPillEl.textContent = '';
      return;
    }

    this.previewPillEl.classList.remove('hidden');
    this.previewPillEl.textContent = '';

    const ic = document.createElement('span');
    ic.className = 'ui-icon xs';
    ic.innerHTML = getUiIconSvg('sparkle');

    const catalog = this.isShowingLily() ? LILY_DRESSUP_ITEMS : DRESSUP_ITEMS;
    const label = document.createElement('span');
    if (previewIds.length === 1) {
      const def = catalog.find((x) => x.id === previewIds[0]);
      label.textContent = `Try-On: ${def ? def.name : 'Preview'}`;
    } else {
      label.textContent = `Try-On: ${previewIds.length} items`;
    }

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'preview-reset-btn';
    resetBtn.setAttribute('aria-label', 'Reset Try-On Preview');
    resetBtn.innerHTML = getUiIconSvg('close');
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.clearPreviews();
    });

    this.previewPillEl.append(ic, label, resetBtn);
  }

  renderStage() {
    const state = this.store.getState();
    const showingLily = this.isShowingLily();

    this.stageEl.classList.toggle('farrah-focus', this.mode === 'dressup' && !showingLily);
    this.stageEl.classList.toggle('lily-fullbody-focus', showingLily);

    const bgUrl = HOUSE_BG_MAP[state.equippedHouse.house] || null;
    if (bgUrl !== this.currentBgUrl) {
      this.currentBgUrl = bgUrl;
      if (bgUrl) {
        this.bgImgEl.src = bgUrl;
        this.bgImgEl.classList.remove('hidden');
      } else {
        this.bgImgEl.removeAttribute('src');
        this.bgImgEl.classList.add('hidden');
      }
    }

    const nextHomeSvg = renderHomeSceneSvg(
      state.equippedHouse,
      this.getActiveDressup(state),
      this.mood,
      state.toyBasket || []
    );
    if (nextHomeSvg !== this.lastHomeSvg) {
      this.lastHomeSvg = nextHomeSvg;
      this.overlayEl.innerHTML = nextHomeSvg;
    }

    const nextLilySvg = renderLilyOverlaySvg(this.getActiveLily(state));
    if (nextLilySvg !== this.lastLilySvg) {
      this.lastLilySvg = nextLilySvg;
      this.lilyOverlayEl.innerHTML = nextLilySvg;
    }
    this.renderPreviewBanner();
  }

  renderAffinityAndCare() {
    const state = this.store.getState();
    const needed = affinityXpForLevel(state.affinityLevel);
    const pct = Math.min(100, Math.round((state.affinityXp / needed) * 100));

    this.affinityLabelEl.textContent = `Bestie Lv. ${state.affinityLevel}`;
    this.affinityBarEl.style.width = `${pct}%`;
    this.affinityXpEl.textContent = `${state.affinityXp} / ${needed}`;

    this.feedBtn.disabled = state.treats < HOME_TREAT_FEED_COST;

    const pouchLen = (state.snackPouch || []).length;
    this.pantryCountEl.textContent = String(pouchLen);
    this.pantryBtn.disabled = pouchLen === 0;

    if (this.toysBtn && this.toysCountEl) {
      const toyLen = (state.toyBasket || []).length;
      this.toysCountEl.textContent = String(toyLen);
      this.toysBtn.disabled = toyLen === 0;
    }
  }

  renderDrawer() {
    const state = this.store.getState();
    const showingLily = this.isShowingLily();

    for (const btn of this.modeTabsEl.querySelectorAll('[data-mode]')) {
      const active = btn.dataset.mode === this.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    }

    if (this.charBarEl) {
      this.charBarEl.classList.toggle('hidden', this.mode !== 'dressup');
      for (const btn of this.charBarEl.querySelectorAll('[data-char]')) {
        btn.classList.toggle('active', btn.dataset.char === this.lockerChar);
      }
    }

    const categories =
      this.mode === 'house'
        ? HOUSE_CATEGORIES
        : showingLily
          ? LILY_CATEGORIES
          : DRESSUP_CATEGORIES;

    if (!categories.some((c) => c.id === this.activeSlot)) {
      this.activeSlot = categories[0].id;
    }

    this.subtabsEl.textContent = '';
    for (const cat of categories) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = cat.id === this.activeSlot ? 'subtab-pill active' : 'subtab-pill';
      pill.textContent = cat.label;
      pill.addEventListener('click', () => {
        this.activeSlot = cat.id;
        audio.playTap();
        this.renderDrawer();
      });
      this.subtabsEl.appendChild(pill);
    }

    const catalogType =
      this.mode === 'house' ? 'house' : showingLily ? 'lily' : 'dressup';
    const catalog =
      catalogType === 'house'
        ? HOUSE_ITEMS
        : catalogType === 'lily'
          ? LILY_DRESSUP_ITEMS
          : DRESSUP_ITEMS;
    const owned =
      catalogType === 'house'
        ? state.ownedHouse
        : catalogType === 'lily'
          ? state.ownedLily
          : state.ownedDressup;
    const equipped =
      catalogType === 'house'
        ? state.equippedHouse
        : catalogType === 'lily'
          ? state.equippedLily
          : state.equippedDressup;
    const previewMap = showingLily ? this.previewLily : this.previewDressup;

    const unlockedChapters = state.unlockedChapters || [];
    const partnerSets = new Set();
    if (this.mode === 'dressup') {
      const partnerEquip = showingLily ? this.getActiveDressup(state) : this.getActiveLily(state);
      const partnerMap = showingLily ? DRESSUP_MAP : LILY_MAP;
      for (const pid of Object.values(partnerEquip)) {
        const pDef = partnerMap[pid];
        if (pDef && pDef.set) partnerSets.add(pDef.set);
      }
    }

    const filtered = catalog.filter((item) => item.slot === this.activeSlot);
    const drawerSig = [
      this.mode,
      this.lockerChar,
      this.activeSlot,
      state.level,
      unlockedChapters.join(','),
      [...partnerSets].sort().join(','),
      equipped[this.activeSlot] || '',
      previewMap[this.activeSlot] || '',
      filtered.map((it) => `${owned.includes(it.id) ? 1 : 0}:${(it.currency === 'bones' ? state.bones : state.treats) >= it.cost ? 1 : 0}`).join(','),
    ].join('|');
    if (drawerSig === this.lastDrawerSig) return;
    this.lastDrawerSig = drawerSig;

    this.catalogEl.textContent = '';

    for (const item of filtered) {
      const isOwned = owned.includes(item.id);
      const isEquipped = equipped[item.slot] === item.id;
      const isPreviewing = this.mode === 'dressup' && previewMap[item.slot] === item.id;
      const isXpLocked = !isOwned && item.source === 'xp';
      const isStoryLocked =
        !isOwned && Boolean(item.storyChapter) && !unlockedChapters.includes(item.storyChapter);
      const canAfford =
        item.currency === 'bones' ? state.bones >= item.cost : state.treats >= item.cost;

      const card = document.createElement('div');
      card.className = `catalog-card boutique-card rarity-${item.rarity || 'basic'}`;
      if (item.source === 'xp') card.classList.add('is-xp-card');
      if (item.storyChapter) card.classList.add('is-story-drop');
      if (isEquipped) card.classList.add('equipped');
      if (isPreviewing) card.classList.add('previewing');

      if (item.source === 'xp' && !isOwned) {
        const badge = document.createElement('span');
        badge.className = 'rarity-pill rarity-xp';
        badge.textContent = `Lv.${item.unlockLevel} Prize`;
        card.appendChild(badge);
      } else if (item.rarity && RARITY_LABELS[item.rarity]) {
        const badge = document.createElement('span');
        badge.className = `rarity-pill rarity-${item.rarity}`;
        badge.textContent = RARITY_LABELS[item.rarity];
        card.appendChild(badge);
      }

      const showcaseBtn = document.createElement('button');
      showcaseBtn.type = 'button';
      showcaseBtn.className = 'boutique-showcase';
      showcaseBtn.title = !isOwned && this.mode === 'dressup' ? `Tap to try on ${item.name}` : item.name;
      showcaseBtn.innerHTML = getCatalogSwatchSvg(item.id);

      if (!isOwned && this.mode === 'dressup') {
        const tryTag = document.createElement('span');
        tryTag.className = isPreviewing ? 'tryon-tag active' : 'tryon-tag';
        tryTag.textContent = isPreviewing ? 'Trying On' : 'Try On';
        showcaseBtn.appendChild(tryTag);
        showcaseBtn.addEventListener('click', () => this.togglePreviewItem(item));
      } else {
        showcaseBtn.addEventListener('click', () => {
          if (isOwned && !isEquipped) {
            this.handleBuyOrEquip(catalogType, item);
          }
        });
      }

      const nameEl = document.createElement('div');
      nameEl.className = 'catalog-name';
      nameEl.textContent = item.name;

      const noteEl = document.createElement('div');
      noteEl.className = 'catalog-note';
      noteEl.textContent = item.note;

      let setPill = null;
      if (item.set && COUTURE_SETS[item.set]) {
        const isTwinning = partnerSets.has(item.set);
        setPill = document.createElement('div');
        setPill.className = isTwinning ? 'duo-set-pill twinning' : 'duo-set-pill';
        setPill.textContent = isTwinning
          ? `Twinning · ${COUTURE_SETS[item.set].name}`
          : COUTURE_SETS[item.set].name;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog-btn';

      if (isEquipped) {
        btn.classList.add('is-equipped');
        btn.disabled = true;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('check');
        const tx = document.createElement('span');
        tx.textContent = 'Equipped';
        btn.append(ic, tx);
      } else if (isOwned) {
        btn.classList.add('is-owned');
        btn.textContent = 'Wear';
        btn.addEventListener('click', () => this.handleBuyOrEquip(catalogType, item));
      } else if (isXpLocked) {
        btn.classList.add('is-xp-locked');
        btn.disabled = true;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('lock');
        const tx = document.createElement('span');
        tx.textContent = `Lv. ${item.unlockLevel} Only`;
        btn.append(ic, tx);
      } else if (isStoryLocked) {
        const chNum = CHAPTER_NUM_BY_ID[item.storyChapter] || '?';
        btn.classList.add('is-story-locked');
        btn.disabled = true;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('lock');
        const tx = document.createElement('span');
        tx.textContent = `Unlock Ch. ${chNum}`;
        btn.append(ic, tx);
      } else {
        btn.classList.add('is-buy');
        btn.disabled = !canAfford;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg(item.currency === 'bones' ? 'bone' : 'treat');
        const tx = document.createElement('span');
        tx.textContent = String(item.cost);
        btn.append(ic, tx);
        btn.addEventListener('click', () => this.handleBuyOrEquip(catalogType, item));
      }

      if (setPill) {
        card.append(showcaseBtn, nameEl, noteEl, setPill, btn);
      } else {
        card.append(showcaseBtn, nameEl, noteEl, btn);
      }
      this.catalogEl.appendChild(card);
    }
  }

  handleBuyOrEquip(catalogType, item) {
    const res = this.store.mutate(
      (s) => buyOrEquipCosmetic(s, catalogType, item.id),
      ['home', 'economy', 'story']
    );
    if (!res.ok) {
      audio.playSoftThud();
      return;
    }
    if (catalogType === 'dressup') delete this.previewDressup[item.slot];
    if (catalogType === 'lily') delete this.previewLily[item.slot];

    if (res.purchased) {
      audio.playMilestone();
      this.uiHooks.showToast(`Saved ${item.name} to Locker & equipped!`, 'milestone');
      this.spawnHeartParticles(['sparkle', 'star', 'heart', 'confetti'], 9);
    } else {
      audio.playTap();
      this.spawnHeartParticles(['sparkle', 'star'], 5);
    }
  }

  render() {
    this.renderStage();
    this.renderAffinityAndCare();
    this.renderDrawer();
  }
}
