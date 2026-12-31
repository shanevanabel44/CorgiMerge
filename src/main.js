/**
 * FarrahMerge — Main App Bootstrap, 3-Tab Router, HUD Sync,
 * Golden Bone Shop Modal & Settings Modal (with "Recommend a Feature" Email Composer!)
 */

import {
  FEEDBACK_EMAIL,
  MYSTERY_CHESTS,
  PRODUCER_UPGRADES,
  xpRequiredForLevel,
} from './data/balance.js';
import { CHAINS, CHAIN_IDS } from './data/chains.js';
import { STORY_CHAPTERS } from './data/story.js';
import { validateCatalog } from './data/validate.js';
import { mountGlobalSvgDefs } from './art/svgPrimitives.js';
import {
  getBoneIconSvg,
  getChestSvg,
  getItemSvg,
  getLuckyBowlSvg,
  getProducerSvg,
  getTreatIconSvg,
} from './art/svgItems.js';
import { getCatalogSwatchSvg, getUiIconSvg } from './art/svgIcons.js';
import { GameStore } from './engine/state.js';
import {
  buyOrEquipCosmetic,
  getUnlockedChains,
  matchAllOrdersOnBoard,
  openLuckyBowl,
  openMysteryChest,
  upgradeProducer,
} from './engine/mergeEngine.js';
import { audio } from './engine/audio.js';
import { BoardView } from './ui/boardView.js';
import { StoryView } from './ui/storyView.js';
import { HomeView } from './ui/homeView.js';

function createIconTextSpan(iconName, text, size = 'xs') {
  const frag = document.createDocumentFragment();
  const ic = document.createElement('span');
  ic.className = `ui-icon ${size}`;
  ic.innerHTML = getUiIconSvg(iconName);
  const tx = document.createElement('span');
  tx.textContent = text;
  frag.append(ic, tx);
  return frag;
}

function mountStaticUiIcons() {
  for (const el of document.querySelectorAll('[data-ui-icon]')) {
    const key = el.getAttribute('data-ui-icon');
    if (key) el.innerHTML = getUiIconSvg(key);
  }
}

function mountMobileZoomGuard() {
  // Prevent browser double-tap zoom & iOS pinch gestures without blocking normal button taps or text inputs
  document.addEventListener('dblclick', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault();
  }, { passive: false });

  for (const evt of ['gesturestart', 'gesturechange', 'gestureend']) {
    document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  }

  // Fallback for older iOS Safari rapid double-taps on non-interactive background surfaces
  // (board tiles handle zero-zoom natively via touch-action: none + pointerdown preventDefault)
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    if (e.touches && e.touches.length > 0) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('#merge-board, button, input, textarea, select, a')) return;

    const now = performance.now();
    const isRapid = now - lastTouchEnd <= 320;
    lastTouchEnd = now;
    if (isRapid) {
      e.preventDefault();
    }
  }, { passive: false });
}

function bootstrap() {
  mountGlobalSvgDefs();
  mountStaticUiIcons();
  mountMobileZoomGuard();

  // Boot-time catalog integrity check
  const check = validateCatalog();
  if (!check.ok) {
    console.warn('FarrahMerge catalog validation issues:', check.errors);
  }

  // Mount static HUD currency SVGs
  const treatIconEl = document.getElementById('hud-treat-icon');
  const boneIconEl = document.getElementById('hud-bone-icon');
  if (treatIconEl) treatIconEl.innerHTML = getTreatIconSvg();
  if (boneIconEl) boneIconEl.innerHTML = getBoneIconSvg();

  const store = new GameStore();
  audio.setEnabled(store.getState().soundEnabled);

  // Toast helper
  const toastContainer = document.getElementById('toast-container');
  function showToast(msg, variant = '') {
    if (!toastContainer) return;
    while (toastContainer.childElementCount >= 3) {
      toastContainer.firstElementChild?.remove();
    }
    const toast = document.createElement('div');
    toast.className = variant ? `toast ${variant}` : 'toast';
    toast.textContent = msg;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 2900);
  }

  // ==================== Lucky Dog Bowl 3-Card Rip-Open Modal ====================
  const bowlModal = document.getElementById('bowl-modal');
  const bowlBody = document.getElementById('bowl-modal-body');
  let activeBowlState = null;

  function closeBowlModal() {
    if (bowlModal) bowlModal.classList.add('hidden');
    activeBowlState = null;
  }

  function renderBowlModal() {
    if (!bowlBody || !activeBowlState) return;
    const { cards, revealed } = activeBowlState;
    const allRevealed = revealed.every(Boolean);

    bowlBody.textContent = '';

    const header = document.createElement('div');
    header.className = 'modal-header';
    const h2 = document.createElement('h2');
    h2.className = 'modal-title';
    h2.textContent = 'Lucky Dog Bowl — Rip 3 Prizes!';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = getUiIconSvg('close');
    closeBtn.addEventListener('click', closeBowlModal);
    header.append(h2, closeBtn);
    bowlBody.appendChild(header);

    const sub = document.createElement('p');
    sub.className = 'bowl-subtitle';
    sub.textContent = allRevealed
      ? 'Jackpot! Every reward has been delivered to your bank & board!'
      : 'Tap each foil card to rip it open—or smash "Rip All 3!" for an instant slot reveal!';
    bowlBody.appendChild(sub);

    const cardRow = document.createElement('div');
    cardRow.className = 'bowl-cards-grid';

    cards.forEach((card, idx) => {
      const isOpen = revealed[idx];
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = isOpen
        ? `bowl-prize-card revealed rarity-${card.rarity || 'cozy'}`
        : 'bowl-prize-card sealed';

      if (!isOpen) {
        const seal = document.createElement('div');
        seal.className = 'bowl-foil-seal';
        seal.innerHTML = getLuckyBowlSvg(3);
        const prompt = document.createElement('div');
        prompt.className = 'bowl-foil-cta';
        prompt.textContent = 'TAP TO RIP!';
        slot.append(seal, prompt);
        slot.addEventListener('click', () => {
          audio.playBowlRip();
          activeBowlState.revealed[idx] = true;
          if (activeBowlState.revealed.every(Boolean)) {
            audio.playMilestone();
          }
          renderBowlModal();
        });
      } else {
        const art = document.createElement('div');
        art.className = 'bowl-reward-art';
        if (card.type === 'treats') art.innerHTML = getTreatIconSvg();
        else if (card.type === 'bones') art.innerHTML = getBoneIconSvg();
        else art.innerHTML = getItemSvg(card.chain, card.tier);

        const lbl = document.createElement('div');
        lbl.className = 'bowl-reward-label';
        lbl.textContent = card.label;

        const desc = document.createElement('div');
        desc.className = 'bowl-reward-sub';
        desc.textContent = card.sub;

        slot.append(art, lbl, desc);
      }

      cardRow.appendChild(slot);
    });
    bowlBody.appendChild(cardRow);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'story-next-btn';
    if (!allRevealed) {
      cta.textContent = 'Rip All 3 Cards!';
      cta.addEventListener('click', () => {
        audio.playMilestone();
        activeBowlState.revealed = cards.map(() => true);
        renderBowlModal();
      });
    } else {
      cta.textContent = 'Awesome! Back to Board';
      cta.addEventListener('click', closeBowlModal);
    }
    bowlBody.appendChild(cta);
  }

  function openLuckyBowlModal(tileIdx) {
    const res = store.mutate(
      (s) => openLuckyBowl(s, tileIdx),
      ['board', 'orders', 'economy']
    );
    if (!res.ok) return;
    activeBowlState = {
      cards: res.cards,
      revealed: res.cards.map(() => false),
    };
    renderBowlModal();
    if (bowlModal) bowlModal.classList.remove('hidden');
  }

  if (bowlModal) {
    bowlModal.addEventListener('click', (e) => {
      if (e.target === bowlModal) closeBowlModal();
    });
  }

  // ==================== XP Level-Up Wearable Prize Modal ====================
  const levelupModal = document.getElementById('levelup-modal');
  const levelupBody = document.getElementById('levelup-modal-body');

  function closeLevelUpModal() {
    if (levelupModal) levelupModal.classList.add('hidden');
  }

  function showLevelUpModal(lu) {
    if (!lu || !levelupModal || !levelupBody) {
      if (lu) showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
      return;
    }

    levelupBody.textContent = '';

    const header = document.createElement('div');
    header.className = 'modal-header';
    const h2 = document.createElement('h2');
    h2.className = 'modal-title';
    h2.textContent = `Level ${lu.level} Reached!`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = getUiIconSvg('close');
    closeBtn.addEventListener('click', closeLevelUpModal);
    header.append(h2, closeBtn);
    levelupBody.appendChild(header);

    const bonesPill = document.createElement('div');
    bonesPill.className = 'levelup-bones-pill';
    bonesPill.appendChild(createIconTextSpan('bone', `+${lu.bones} Golden Bones Earned!`, 'sm'));
    levelupBody.appendChild(bonesPill);

    if (lu.wearable) {
      const box = document.createElement('div');
      box.className = 'levelup-prize-showcase';

      const sw = document.createElement('div');
      sw.className = 'levelup-prize-swatch';
      sw.innerHTML = getCatalogSwatchSvg(lu.wearable.itemId);

      const who = lu.wearable.target === 'lily' ? 'Lily (3D)' : 'Farrah';
      const title = document.createElement('div');
      title.className = 'levelup-prize-name';
      title.textContent = `${lu.wearable.title}`;

      const sub = document.createElement('div');
      sub.className = 'levelup-prize-sub';
      sub.textContent = `New Wearable Prize for ${who} · Saved to Locker!`;

      box.append(sw, title, sub);
      levelupBody.appendChild(box);

      const equipBtn = document.createElement('button');
      equipBtn.type = 'button';
      equipBtn.className = 'story-next-btn';
      equipBtn.textContent = `Equip on ${who} Now!`;
      equipBtn.addEventListener('click', () => {
        store.mutate(
          (s) =>
            buyOrEquipCosmetic(
              s,
              lu.wearable.target === 'lily' ? 'lily' : 'dressup',
              lu.wearable.itemId
            ),
          ['home', 'story']
        );
        audio.playOrder();
        showToast(`Equipped ${lu.wearable.title} on ${who}!`, 'milestone');
        closeLevelUpModal();
      });
      levelupBody.appendChild(equipBtn);
    } else {
      const okBtn = document.createElement('button');
      okBtn.type = 'button';
      okBtn.className = 'story-next-btn';
      okBtn.textContent = 'Keep Merging!';
      okBtn.addEventListener('click', closeLevelUpModal);
      levelupBody.appendChild(okBtn);
    }

    levelupModal.classList.remove('hidden');
  }

  if (levelupModal) {
    levelupModal.addEventListener('click', (e) => {
      if (e.target === levelupModal) closeLevelUpModal();
    });
  }

  const uiHooks = { showToast, openLuckyBowlModal, showLevelUpModal };

  // Instantiate the 3 tab views
  const boardView = new BoardView(store, uiHooks);
  const storyView = new StoryView(store, uiHooks);
  const homeView = new HomeView(store, uiHooks);

  // HUD elements
  const hudLevel = document.getElementById('hud-level');
  const hudXpBar = document.getElementById('hud-xp-bar');
  const hudTreats = document.getElementById('hud-treats');
  const hudBones = document.getElementById('hud-bones');
  const btnSound = document.getElementById('btn-sound');
  const btnShop = document.getElementById('btn-shop');
  const btnSettings = document.getElementById('btn-settings');

  const badgeBoard = document.getElementById('badge-board');
  const badgeStory = document.getElementById('badge-story');
  const badgeHome = document.getElementById('badge-home');

  const lastHud = {
    level: -1,
    xpPct: -1,
    treats: -1,
    bones: -1,
    sound: null,
    bBoard: null,
    bStory: null,
    bHome: null,
  };

  function renderHudAndBadges(state) {
    if (lastHud.level !== state.level) {
      lastHud.level = state.level;
      hudLevel.textContent = String(state.level);
    }
    const xpPct = Math.min(100, Math.round((state.xp / xpRequiredForLevel(state.level)) * 100));
    if (lastHud.xpPct !== xpPct) {
      lastHud.xpPct = xpPct;
      hudXpBar.style.width = `${xpPct}%`;
    }
    if (lastHud.treats !== state.treats) {
      lastHud.treats = state.treats;
      hudTreats.textContent = String(state.treats);
    }
    if (lastHud.bones !== state.bones) {
      lastHud.bones = state.bones;
      hudBones.textContent = String(state.bones);
    }
    if (lastHud.sound !== state.soundEnabled) {
      lastHud.sound = state.soundEnabled;
      btnSound.innerHTML = `<span class="ui-icon md">${getUiIconSvg(state.soundEnabled ? 'soundOn' : 'soundOff')}</span>`;
    }

    const anyOrderReady = matchAllOrdersOnBoard(state.board, state.orders).some((m) => m.ready);
    if (lastHud.bBoard !== anyOrderReady) {
      lastHud.bBoard = anyOrderReady;
      badgeBoard.classList.toggle('hidden', !anyOrderReady);
    }

    const nextLockedCh = STORY_CHAPTERS.find((c) => !state.unlockedChapters.includes(c.id));
    const canUnlockStory = Boolean(nextLockedCh && state.treats >= nextLockedCh.treatCost);
    if (lastHud.bStory !== canUnlockStory) {
      lastHud.bStory = canUnlockStory;
      badgeStory.classList.toggle('hidden', !canUnlockStory);
    }

    const homeReady =
      (state.snackPouch && state.snackPouch.length > 0) ||
      (state.toyBasket && state.toyBasket.length > 0);
    if (lastHud.bHome !== homeReady) {
      lastHud.bHome = homeReady;
      badgeHome.classList.toggle('hidden', !homeReady);
    }
  }

  // 3-Tab Navigation (Board, Story, Home) with Lazy Off-Screen Tab Rendering
  let currentTab = 'board';
  const dirtyTabs = { board: false, story: false, home: false };
  const navButtons = Array.from(document.querySelectorAll('.nav-btn[data-tab]'));
  const tabViews = {
    board: document.getElementById('view-board'),
    story: document.getElementById('view-story'),
    home: document.getElementById('view-home'),
  };

  // Subscribe views to sliced state updates (only render the visible tab immediately!)
  store.subscribe((slices, state) => {
    const all = slices.has('all');
    if (all || slices.has('economy') || slices.has('orders') || slices.has('story') || slices.has('home')) {
      renderHudAndBadges(state);
    }
    if (all || slices.has('board') || slices.has('orders')) {
      if (currentTab === 'board') boardView.renderAll();
      else dirtyTabs.board = true;
    }
    if (all || slices.has('story') || slices.has('economy')) {
      if (currentTab === 'story') storyView.render();
      else dirtyTabs.story = true;
    }
    if (all || slices.has('home') || slices.has('economy')) {
      if (currentTab === 'home') homeView.render();
      else dirtyTabs.home = true;
    }
  });

  renderHudAndBadges(store.getState());

  function switchTab(tabName) {
    if (!tabViews[tabName] || tabName === currentTab) return;
    currentTab = tabName;
    audio.playTap();
    for (const [key, el] of Object.entries(tabViews)) {
      el.classList.toggle('active', key === tabName);
    }
    for (const btn of navButtons) {
      const isCur = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isCur);
      if (isCur) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }
    if (dirtyTabs[tabName]) {
      dirtyTabs[tabName] = false;
      if (tabName === 'board') boardView.renderAll();
      else if (tabName === 'story') storyView.render();
      else if (tabName === 'home') homeView.render();
    }
    boardView.setTabActive(tabName === 'board');
  }

  for (const btn of navButtons) {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  }

  // Sound toggle
  btnSound.addEventListener('click', () => {
    store.mutate((s) => {
      s.soundEnabled = !s.soundEnabled;
      audio.setEnabled(s.soundEnabled);
    }, ['economy']);
    if (store.getState().soundEnabled) {
      audio.playTap();
      showToast('Cozy sound effects ON');
    } else {
      showToast('Sound muted');
    }
  });

  // ==================== Golden Bone Shop Modal ====================
  const shopModal = document.getElementById('shop-modal');
  const shopBody = document.getElementById('shop-modal-body');

  function openShopModal() {
    renderShopModal();
    shopModal.classList.remove('hidden');
  }

  function closeShopModal() {
    shopModal.classList.add('hidden');
  }

  function renderShopModal() {
    const state = store.getState();
    const unlockedChains = new Set(getUnlockedChains(state.board));
    shopBody.textContent = '';

    const header = document.createElement('div');
    header.className = 'modal-header';
    const h2 = document.createElement('h2');
    h2.className = 'modal-title';
    h2.textContent = `Golden Bone Shop (${state.bones} Bones)`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = getUiIconSvg('close');
    closeBtn.addEventListener('click', closeShopModal);
    header.append(h2, closeBtn);
    shopBody.appendChild(header);

    // Mystery Chests
    const chestHeading = document.createElement('div');
    chestHeading.className = 'shop-section-title';
    chestHeading.textContent = 'Mystery Chests';
    shopBody.appendChild(chestHeading);

    const chestGrid = document.createElement('div');
    chestGrid.className = 'shop-grid';
    MYSTERY_CHESTS.forEach((chest, i) => {
      const row = document.createElement('div');
      row.className = 'shop-item';

      const left = document.createElement('div');
      left.className = 'shop-item-left';
      const icon = document.createElement('div');
      icon.className = 'shop-item-icon';
      icon.innerHTML = getChestSvg(i === 1);

      const copy = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'catalog-name';
      name.textContent = chest.name;
      const desc = document.createElement('div');
      desc.className = 'catalog-note';
      desc.textContent = chest.desc;
      copy.append(name, desc);
      left.append(icon, copy);

      const buy = document.createElement('button');
      buy.type = 'button';
      buy.className = 'shop-buy-btn';
      buy.disabled = state.bones < chest.boneCost;
      buy.appendChild(createIconTextSpan('bone', String(chest.boneCost)));
      buy.addEventListener('click', () => {
        const res = store.mutate(
          (s) => openMysteryChest(s, chest.id),
          ['board', 'orders', 'economy']
        );
        if (!res.ok) {
          audio.playSoftThud();
          return;
        }
        audio.playMilestone();
        const extra = res.queued.length > 0 ? ` (${res.queued.length} queued in Parcel Tray!)` : '';
        showToast(`Opened ${chest.name}! +${res.bonusTreats} Treats & 4 items${extra}`, 'milestone');
        renderShopModal();
      });

      row.append(left, buy);
      chestGrid.appendChild(row);
    });
    shopBody.appendChild(chestGrid);

    // Producer Upgrades
    const prodHeading = document.createElement('div');
    prodHeading.className = 'shop-section-title';
    prodHeading.textContent = 'Producer Upgrades (Boost Tier 2 Spawns)';
    shopBody.appendChild(prodHeading);

    const prodGrid = document.createElement('div');
    prodGrid.className = 'shop-grid';
    for (const chainId of CHAIN_IDS) {
      const chain = CHAINS[chainId];
      const isUnlocked = unlockedChains.has(chainId);
      const lv = state.producerLevels[chainId] || 1;
      const info = PRODUCER_UPGRADES[lv];

      const row = document.createElement('div');
      row.className = 'shop-item';

      const left = document.createElement('div');
      left.className = 'shop-item-left';
      const icon = document.createElement('div');
      icon.className = 'shop-item-icon';
      icon.innerHTML = getProducerSvg(chainId);

      const copy = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'catalog-name';
      name.textContent = `${chain.producerName} · ${info.label}`;
      const desc = document.createElement('div');
      desc.className = 'catalog-note';
      desc.textContent = isUnlocked
        ? info.upgradeCost !== null
          ? `Upgrade to ${PRODUCER_UPGRADES[lv + 1].label}`
          : 'Maximum cozy efficiency reached!'
        : 'Unlock this producer on the Board first.';
      copy.append(name, desc);
      left.append(icon, copy);

      const buy = document.createElement('button');
      buy.type = 'button';
      buy.className = info.upgradeCost === null ? 'shop-buy-btn maxed' : 'shop-buy-btn';

      if (!isUnlocked) {
        buy.disabled = true;
        buy.appendChild(createIconTextSpan('lock', 'Board'));
      } else if (info.upgradeCost === null) {
        buy.disabled = true;
        buy.appendChild(createIconTextSpan('check', 'MAX'));
      } else {
        buy.disabled = state.bones < info.upgradeCost;
        buy.appendChild(createIconTextSpan('bone', String(info.upgradeCost)));
        buy.addEventListener('click', () => {
          const res = store.mutate(
            (s) => upgradeProducer(s, chainId),
            ['board', 'economy']
          );
          if (res.ok) {
            audio.playUnlock();
            showToast(`${chain.producerName} upgraded to Lv. ${res.newLevel}!`, 'milestone');
            renderShopModal();
          }
        });
      }

      row.append(left, buy);
      prodGrid.appendChild(row);
    }
    shopBody.appendChild(prodGrid);
  }

  btnShop.addEventListener('click', openShopModal);
  shopModal.addEventListener('click', (e) => {
    if (e.target === shopModal) closeShopModal();
  });

  // ==================== Settings & Recommend a Feature Modal ====================
  const settingsModal = document.getElementById('settings-modal');
  const settingsBody = document.getElementById('settings-modal-body');
  let confirmReset = false;
  let settingsTab = 'guide'; // 'guide' | 'recommend'
  let feedbackCategory = 'Gameplay';
  let feedbackDraft = '';

  const FEEDBACK_CATEGORIES = ['Gameplay', 'Art & Items', 'Story', 'Dress-Up & House', 'Other'];

  function buildEmailPayload(state) {
    const subject = `[FarrahMerge Idea] ${feedbackCategory}`;
    const body = [
      `Category: ${feedbackCategory}`,
      '',
      'Feature Recommendation:',
      feedbackDraft.trim(),
      '',
      `---`,
      `Player Lv. ${state.level} · Orders: ${state.ordersCompleted} · Chapters: ${state.completedChapters.length}/${STORY_CHAPTERS.length}`,
    ].join('\n');
    return { subject, body };
  }

  function renderSettingsModal() {
    const state = store.getState();
    settingsBody.textContent = '';

    const header = document.createElement('div');
    header.className = 'modal-header';
    const h2 = document.createElement('h2');
    h2.className = 'modal-title';
    h2.textContent = 'Settings';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = getUiIconSvg('close');
    closeBtn.addEventListener('click', () => {
      confirmReset = false;
      settingsModal.classList.add('hidden');
    });
    header.append(h2, closeBtn);
    settingsBody.appendChild(header);

    // Settings Modal Tabs: Guide & Save | Recommend a Feature
    const tabBar = document.createElement('div');
    tabBar.className = 'settings-tabs';
    tabBar.setAttribute('role', 'tablist');

    const guideTabBtn = document.createElement('button');
    guideTabBtn.type = 'button';
    guideTabBtn.className = settingsTab === 'guide' ? 'mode-pill active' : 'mode-pill';
    guideTabBtn.appendChild(createIconTextSpan('guide', 'Guide & Save', 'sm'));
    guideTabBtn.addEventListener('click', () => {
      settingsTab = 'guide';
      audio.playTap();
      renderSettingsModal();
    });

    const recTabBtn = document.createElement('button');
    recTabBtn.type = 'button';
    recTabBtn.className = settingsTab === 'recommend' ? 'mode-pill active' : 'mode-pill';
    recTabBtn.appendChild(createIconTextSpan('mail', 'Recommend Feature', 'sm'));
    recTabBtn.addEventListener('click', () => {
      settingsTab = 'recommend';
      audio.playTap();
      renderSettingsModal();
    });

    tabBar.append(guideTabBtn, recTabBtn);
    settingsBody.appendChild(tabBar);

    if (settingsTab === 'guide') {
      const howTo = document.createElement('div');
      howTo.className = 'settings-group';
      const hTitle = document.createElement('strong');
      hTitle.textContent = 'How to Play (Infinite Cozy Energy ∞)';
      const hList = document.createElement('p');
      hList.style.margin = '6px 0 0';
      hList.textContent =
        'Tap your Golden VIP Producers (Toy Basket, Snack Bag, Grooming Kit & Adventure Backpack) freely with zero wait timers. Drag identical items together to merge up 6 tiers, pop adjacent locked boxes/clouds, serve neighborhood dogs for Dog Treats, unlock Farrah & Lily’s comic chapters, and dress up Farrah in her custom Dog House!';
      howTo.append(hTitle, hList);
      settingsBody.appendChild(howTo);

      const stats = document.createElement('div');
      stats.className = 'settings-group';
      const sTitle = document.createElement('strong');
      sTitle.textContent = 'Your Cozy Stats';
      const sText = document.createElement('p');
      sText.style.margin = '6px 0 0';
      sText.textContent = `Merges: ${state.totalMerges} · Orders Served: ${state.ordersCompleted} · Tiles Unlocked: ${state.clearedLockedCount} · Chapters Read: ${state.completedChapters.length}/${STORY_CHAPTERS.length}`;
      stats.append(sTitle, sText);
      settingsBody.appendChild(stats);

      const resetBox = document.createElement('div');
      resetBox.className = 'settings-group';
      const rTitle = document.createElement('strong');
      rTitle.textContent = 'Save Data (Auto-Saved Locally)';
      const row = document.createElement('div');
      row.className = 'settings-row';
      const note = document.createElement('span');
      note.textContent = confirmReset ? 'Are you sure? This clears all progress!' : 'Start a fresh adventure from scratch.';
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn-danger';
      resetBtn.textContent = confirmReset ? 'Yes, Reset Save' : 'Reset Progress';
      resetBtn.addEventListener('click', () => {
        if (!confirmReset) {
          confirmReset = true;
          renderSettingsModal();
          return;
        }
        confirmReset = false;
        store.reset();
        settingsModal.classList.add('hidden');
        showToast('Fresh adventure started! Welcome back, Farrah & Lily!');
      });
      row.append(note, resetBtn);

      const keepRow = document.createElement('div');
      keepRow.className = 'settings-row';
      keepRow.style.marginTop = '8px';
      const keepNote = document.createElement('span');
      keepNote.className = 'catalog-note';
      keepNote.textContent = 'Reset Story, Locker & Board while keeping all Dog Treats & Golden Bones.';
      const keepBtn = document.createElement('button');
      keepBtn.type = 'button';
      keepBtn.className = 'insp-btn primary';
      keepBtn.textContent = 'Keep Coins Reset';
      keepBtn.addEventListener('click', () => {
        store.resetKeepCurrency();
        settingsModal.classList.add('hidden');
        audio.playOrder();
        showToast('Story, Locker & Board reset — all your Dog Treats & Golden Bones are safe!', 'milestone');
      });
      keepRow.append(keepNote, keepBtn);

      resetBox.append(rTitle, row, keepRow);
      settingsBody.appendChild(resetBox);
    } else {
      // RECOMMEND A FEATURE TAB
      const formBox = document.createElement('div');
      formBox.className = 'settings-group feedback-form';

      const fTitle = document.createElement('strong');
      fTitle.textContent = 'Share a Feature Idea for FarrahMerge';
      const fSub = document.createElement('p');
      fSub.className = 'feedback-sub';
      fSub.textContent = `Have an idea for a new dog, item chain, outfit, or story? Write it below and compose an email directly to ${FEEDBACK_EMAIL}.`;

      // Category pills
      const catWrap = document.createElement('div');
      catWrap.className = 'feedback-cats';
      for (const cat of FEEDBACK_CATEGORIES) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = cat === feedbackCategory ? 'subtab-pill active' : 'subtab-pill';
        pill.textContent = cat;
        pill.addEventListener('click', () => {
          feedbackCategory = cat;
          audio.playTap();
          renderSettingsModal();
        });
        catWrap.appendChild(pill);
      }

      // Text box
      const textarea = document.createElement('textarea');
      textarea.className = 'feedback-textarea';
      textarea.rows = 5;
      textarea.maxLength = 1500;
      textarea.placeholder = 'Tell us your feature recommendation (e.g., a new dog neighbor, a cozy corgi hat, or a new story adventure)...';
      textarea.value = feedbackDraft;

      // Action buttons
      const actions = document.createElement('div');
      actions.className = 'feedback-actions';

      const sendMailBtn = document.createElement('button');
      sendMailBtn.type = 'button';
      sendMailBtn.className = 'story-next-btn feedback-send-btn';
      sendMailBtn.disabled = feedbackDraft.trim().length === 0;
      sendMailBtn.appendChild(createIconTextSpan('mail', 'Send via Email App', 'sm'));

      const secondaryRow = document.createElement('div');
      secondaryRow.className = 'feedback-secondary';

      const gmailBtn = document.createElement('button');
      gmailBtn.type = 'button';
      gmailBtn.className = 'insp-btn primary feedback-sub-btn';
      gmailBtn.disabled = feedbackDraft.trim().length === 0;
      gmailBtn.appendChild(createIconTextSpan('mail', 'Open in Gmail', 'xs'));

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'insp-btn feedback-sub-btn';
      copyBtn.disabled = feedbackDraft.trim().length === 0;
      copyBtn.appendChild(createIconTextSpan('copy', 'Copy Idea', 'xs'));

      textarea.addEventListener('input', () => {
        feedbackDraft = textarea.value;
        const empty = feedbackDraft.trim().length === 0;
        sendMailBtn.disabled = empty;
        gmailBtn.disabled = empty;
        copyBtn.disabled = empty;
      });

      sendMailBtn.addEventListener('click', () => {
        if (!feedbackDraft.trim()) return;
        const { subject, body } = buildEmailPayload(state);
        const mailtoUrl = `mailto:${encodeURIComponent(FEEDBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        audio.playOrder();
        window.location.href = mailtoUrl;
        showToast('Opening your email app with your idea pre-filled!');
      });

      gmailBtn.addEventListener('click', () => {
        if (!feedbackDraft.trim()) return;
        const { subject, body } = buildEmailPayload(state);
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(FEEDBACK_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        audio.playOrder();
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        showToast('Opening Gmail compose with your idea pre-filled!');
      });

      copyBtn.addEventListener('click', async () => {
        if (!feedbackDraft.trim()) return;
        const { subject, body } = buildEmailPayload(state);
        const fullText = `To: ${FEEDBACK_EMAIL}\nSubject: ${subject}\n\n${body}`;
        try {
          await navigator.clipboard.writeText(fullText);
          audio.playTap();
          showToast('Idea copied! Paste into any email app.');
        } catch {
          textarea.select();
          showToast('Select and copy your text above.');
        }
      });

      secondaryRow.append(gmailBtn, copyBtn);
      actions.append(sendMailBtn, secondaryRow);
      formBox.append(fTitle, fSub, catWrap, textarea, actions);
      settingsBody.appendChild(formBox);
    }
  }

  btnSettings.addEventListener('click', () => {
    confirmReset = false;
    renderSettingsModal();
    settingsModal.classList.remove('hidden');
  });
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      confirmReset = false;
      settingsModal.classList.add('hidden');
    }
  });
}

bootstrap();
