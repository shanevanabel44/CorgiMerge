/**
 * FarrahMerge — Home & Boutique Dress-Up View
 * - Smooth Boutique Close-Up Zoom when in Dress-Up mode (zooms back out for Dog House!)
 * - Live Mix-and-Match Try-On Preview for unowned cosmetics before buying
 * - Lush vertical Boutique Showcase Cards with 96×96 painterly art & rarity badges
 */

import {
  HOME_TREAT_FEED_COST,
  MAX_CONCURRENT_PARTICLES,
  affinityXpForLevel,
} from '../data/balance.js';
import { getChainItem } from '../data/chains.js';
import {
  DRESSUP_CATEGORIES,
  DRESSUP_ITEMS,
  FARRAH_MUNCH_QUIPS,
  FARRAH_PET_QUIPS,
  HOUSE_CATEGORIES,
  HOUSE_ITEMS,
} from '../data/home.js';
import { HOUSE_BG_MAP, renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';
import {
  buyOrEquipCosmetic,
  feedPouchSnackToFarrah,
  feedTreatToFarrah,
} from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

const RARITY_LABELS = {
  cozy: 'Cozy',
  chic: 'Chic',
  rare: 'Rare',
  royal: 'Royal',
};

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
    this.modeTabsEl = document.getElementById('home-mode-tabs');
    this.subtabsEl = document.getElementById('home-subtabs');
    this.catalogEl = document.getElementById('home-catalog');

    this.mode = 'dressup'; // 'dressup' | 'house'
    this.activeSlot = 'hat';
    this.mood = 'idle';
    this.moodTimer = null;
    this.speechTimer = null;
    this.currentBgUrl = null;

    /** @type {Record<string, string>} Live Try-On Preview overrides per slot */
    this.previewDressup = {};

    // Persistent camera + stage layers (zero flicker on pet/feed + smooth zoom!)
    this.stageEl.textContent = '';
    this.cameraEl = document.createElement('div');
    this.cameraEl.className = 'home-camera';

    this.bgImgEl = document.createElement('img');
    this.bgImgEl.className = 'home-bg-img hidden';
    this.bgImgEl.alt = 'Farrah’s customizable dog house yard';
    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'home-overlay-svg';

    this.cameraEl.append(this.bgImgEl, this.overlayEl);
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

  bindEvents() {
    const petAction = () => {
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

    this.modeTabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mode]');
      if (!btn) return;
      const nextMode = btn.dataset.mode;
      if (nextMode === this.mode) return;
      this.mode = nextMode;
      this.activeSlot = nextMode === 'dressup' ? 'hat' : 'house';
      if (nextMode === 'house') {
        this.previewDressup = {};
      }
      audio.playTap();
      this.renderStage();
      this.renderDrawer();
    });
  }

  getActiveDressup(state) {
    return {
      ...state.equippedDressup,
      ...this.previewDressup,
    };
  }

  togglePreviewItem(item) {
    if (this.previewDressup[item.slot] === item.id) {
      delete this.previewDressup[item.slot];
      audio.playTap();
    } else {
      this.previewDressup[item.slot] = item.id;
      audio.playTap();
      // Bounce Farrah happily with sparkles without covering her hat/ears with a speech bubble
      this.mood = 'happy';
      this.speechEl.classList.add('hidden');
      this.stageEl.classList.remove('petted', 'munching');
      void this.stageEl.offsetWidth;
      this.stageEl.classList.add('petted');
      this.spawnHeartParticles(['sparkle', 'star'], 5);
      if (this.moodTimer) clearTimeout(this.moodTimer);
      this.moodTimer = setTimeout(() => {
        this.mood = 'idle';
        this.stageEl.classList.remove('petted', 'munching');
        this.renderStage();
      }, 950);
    }
    this.renderStage();
    this.renderDrawer();
  }

  clearPreviews() {
    this.previewDressup = {};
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
    const previewIds = Object.values(this.previewDressup);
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

    const label = document.createElement('span');
    if (previewIds.length === 1) {
      const def = DRESSUP_ITEMS.find((x) => x.id === previewIds[0]);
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
    const bgUrl = HOUSE_BG_MAP[state.equippedHouse.house] || null;

    // Smooth Boutique Close-Up Zoom in Dress-Up mode, Full Yard in Dog House mode!
    this.stageEl.classList.toggle('boutique-zoom', this.mode === 'dressup');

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

    this.overlayEl.innerHTML = renderHomeSceneSvg(
      state.equippedHouse,
      this.getActiveDressup(state),
      this.mood
    );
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
    const pouchLen = state.snackPouch.length;
    this.pantryCountEl.textContent = String(pouchLen);
    this.pantryBtn.disabled = pouchLen === 0;
  }

  renderDrawer() {
    const state = this.store.getState();

    for (const btn of this.modeTabsEl.querySelectorAll('[data-mode]')) {
      const active = btn.dataset.mode === this.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    }

    const categories = this.mode === 'dressup' ? DRESSUP_CATEGORIES : HOUSE_CATEGORIES;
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

    const catalog = this.mode === 'dressup' ? DRESSUP_ITEMS : HOUSE_ITEMS;
    const owned = this.mode === 'dressup' ? state.ownedDressup : state.ownedHouse;
    const equipped = this.mode === 'dressup' ? state.equippedDressup : state.equippedHouse;

    const filtered = catalog.filter((item) => item.slot === this.activeSlot);
    this.catalogEl.textContent = '';

    for (const item of filtered) {
      const isOwned = owned.includes(item.id);
      const isEquipped = equipped[item.slot] === item.id;
      const isPreviewing = this.mode === 'dressup' && this.previewDressup[item.slot] === item.id;
      const canAfford =
        item.currency === 'bones' ? state.bones >= item.cost : state.treats >= item.cost;

      const card = document.createElement('div');
      card.className = `catalog-card boutique-card rarity-${item.rarity || 'basic'}`;
      if (isEquipped) card.classList.add('equipped');
      if (isPreviewing) card.classList.add('previewing');

      // Top Rarity Ribbon Pill
      if (item.rarity && RARITY_LABELS[item.rarity]) {
        const badge = document.createElement('span');
        badge.className = `rarity-pill rarity-${item.rarity}`;
        badge.textContent = RARITY_LABELS[item.rarity];
        card.appendChild(badge);
      }

      // Big Centered Boutique Showcase Medallion (tap to Live Try-On for unowned Dress-Up!)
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
      } else if (isOwned && !isEquipped) {
        showcaseBtn.addEventListener('click', () => {
          delete this.previewDressup[item.slot];
          this.store.mutate((s) => buyOrEquipCosmetic(s, this.mode, item.id), ['home', 'economy']);
          audio.playTap();
        });
      }

      // Item Name + Note
      const meta = document.createElement('div');
      meta.className = 'boutique-meta';
      const name = document.createElement('div');
      name.className = 'catalog-name';
      name.textContent = item.name;
      const note = document.createElement('div');
      note.className = 'catalog-note';
      note.textContent = item.note;
      meta.append(name, note);

      // Action Button (Equipped / Equip / Buy)
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog-btn';

      if (isEquipped) {
        btn.classList.add('equipped');
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('check');
        const tx = document.createElement('span');
        tx.textContent = 'Equipped';
        btn.append(ic, tx);
        btn.disabled = true;
      } else if (isOwned) {
        btn.classList.add('equip');
        btn.textContent = 'Equip';
      } else {
        btn.classList.add(item.currency === 'bones' ? 'buy-bone' : 'buy');
        btn.disabled = !canAfford;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg(item.currency === 'bones' ? 'bone' : 'treat');
        const tx = document.createElement('span');
        tx.textContent = `${item.cost} ${item.currency === 'bones' ? 'Bones' : 'Treats'}`;
        btn.append(ic, tx);
      }

      btn.addEventListener('click', () => {
        delete this.previewDressup[item.slot];
        const res = this.store.mutate(
          (s) => buyOrEquipCosmetic(s, this.mode, item.id),
          ['home', 'economy']
        );
        if (!res.ok) {
          audio.playSoftThud();
          return;
        }
        if (res.purchased) {
          audio.playUnlock();
          this.triggerReaction('happy', 'petted', [`Ooh, ${item.name}! Looking fabulous!`], ['sparkle', 'heart', 'star']);
        } else {
          audio.playTap();
        }
      });

      card.append(showcaseBtn, meta, btn);
      this.catalogEl.appendChild(card);
    }
  }

  render() {
    this.renderStage();
    this.renderAffinityAndCare();
    this.renderDrawer();
  }
}
