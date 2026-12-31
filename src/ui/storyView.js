/**
 * FarrahMerge — Story Chapter List, Contextual Dress-Up Phase & Dog Show Sub-Tab Controller
 * - Clean `Chapters | Dog Show` sub-tabs inside the Story tab (keeps strictly 3 bottom tabs!)
 * - Every Story chapter starts with an Occasion Dress-Up step for Lily (3D) & Farrah using Dog Treats;
 *   every purchased piece saves permanently into the Locker!
 */

import { STORY_CHAPTERS } from '../data/story.js';
import {
  DRESSUP_CATEGORIES,
  DRESSUP_ITEMS,
  LILY_CATEGORIES,
  LILY_DRESSUP_ITEMS,
} from '../data/home.js';
import { DOG_SHOW_EVENTS } from '../data/dogShow.js';
import { createSpeakerPortraitNode } from '../art/svgCharacters.js';
import { getStoryPanelSvg } from '../art/svgStoryPanels.js';
import { renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { createLilyStageNode } from '../art/svgLilyScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';
import {
  buyOrEquipCosmetic,
  completeStoryChapter,
  unlockStoryChapter,
} from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';
import { DogShowView } from './dogShowView.js';

export class StoryView {
  constructor(store, uiHooks) {
    this.store = store;
    this.uiHooks = uiHooks;

    this.listEl = document.getElementById('story-list');
    this.dogShowEl = document.getElementById('dogshow-panel');
    this.subtabsEl = document.getElementById('story-subtabs');
    this.bannerTitleEl = document.getElementById('story-banner-title');
    this.bannerSubEl = document.getElementById('story-banner-sub');
    this.progressEl = document.getElementById('story-progress-pill');
    this.modalBackdrop = document.getElementById('story-modal');
    this.modalBody = document.getElementById('story-modal-body');

    this.subTab = 'chapters'; // 'chapters' | 'dogshow'
    this.dogShowView = new DogShowView(store, uiHooks, this.dogShowEl);

    if (this.subtabsEl) {
      this.subtabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-story-tab]');
        if (!btn) return;
        const next = btn.dataset.storyTab;
        if (next === this.subTab) return;
        this.subTab = next;
        audio.playTap();
        this.render();
      });
    }

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.closeModal();
    });

    this.activeReader = null;
    this.lastListSig = '';
    this.render();
  }

  render() {
    const state = this.store.getState();

    // Update sub-tab pills
    if (this.subtabsEl) {
      for (const btn of this.subtabsEl.querySelectorAll('[data-story-tab]')) {
        const active = btn.dataset.storyTab === this.subTab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      }
    }

    const isDogShow = this.subTab === 'dogshow';
    this.listEl.classList.toggle('hidden', isDogShow);
    if (this.dogShowEl) this.dogShowEl.classList.toggle('hidden', !isDogShow);

    if (isDogShow) {
      const wonBestCount = DOG_SHOW_EVENTS.filter((e) =>
        (state.dogShowClaimedTiers?.[e.id] || []).includes('best')
      ).length;
      if (this.bannerTitleEl) this.bannerTitleEl.textContent = 'Maple Lane Dog Show';
      if (this.bannerSubEl) {
        this.bannerSubEl.textContent =
          'Mix & match Farrah and Lily’s Locker items to impress our 3-Dog Judging Panel!';
      }
      this.progressEl.textContent = `${wonBestCount} / ${DOG_SHOW_EVENTS.length} Crowns`;
      this.dogShowView.render();
      return;
    }

    if (this.bannerTitleEl) this.bannerTitleEl.textContent = 'Farrah & Lily’s Scrapbook';
    if (this.bannerSubEl) {
      this.bannerSubEl.textContent =
        'Dress Lily & Farrah for each story occasion — every outfit saves permanently to your Locker!';
    }
    this.progressEl.textContent = `${state.completedChapters.length} / ${STORY_CHAPTERS.length}`;
    const listSig = [
      state.unlockedChapters.join(','),
      state.completedChapters.join(','),
      STORY_CHAPTERS.map((c) => (state.treats >= c.treatCost ? 1 : 0)).join(''),
    ].join('|');
    if (listSig !== this.lastListSig) {
      this.lastListSig = listSig;
      this.listEl.textContent = '';

      STORY_CHAPTERS.forEach((ch, idx) => {
      const isUnlocked = state.unlockedChapters.includes(ch.id);
      const isCompleted = state.completedChapters.includes(ch.id);
      const prevUnlocked = idx === 0 || state.unlockedChapters.includes(STORY_CHAPTERS[idx - 1].id);
      const canAfford = state.treats >= ch.treatCost;

      const card = document.createElement('article');
      card.className = 'story-card';
      if (isCompleted) card.classList.add('completed');
      else if (!isUnlocked && !prevUnlocked) card.classList.add('locked-future');

      const thumb = document.createElement('div');
      thumb.className = 'story-thumb';
      thumb.innerHTML = getStoryPanelSvg(ch.scene);

      const info = document.createElement('div');
      info.className = 'story-info';

      const tag = document.createElement('div');
      tag.className = 'story-ch-tag';
      tag.textContent = `Chapter ${ch.number}${isCompleted ? ' · Completed' : ` · +${ch.rewardBones} Golden Bones`}`;

      const title = document.createElement('div');
      title.className = 'story-ch-title';
      title.textContent = ch.title;

      const desc = document.createElement('div');
      desc.className = 'story-ch-desc';
      desc.textContent = ch.dressupChallenge
        ? `${ch.subtitle} · Style: ${ch.dressupChallenge.occasion}`
        : ch.subtitle;

      info.append(tag, title, desc);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'story-action-btn';

      if (isUnlocked) {
        btn.classList.add('play');
        btn.textContent = isCompleted ? 'Replay' : 'Style & Read!';
        btn.addEventListener('click', () => this.openChapter(ch));
      } else if (prevUnlocked) {
        btn.classList.add('unlockable');
        btn.disabled = !canAfford;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('treat');
        const tx = document.createElement('span');
        tx.textContent = String(ch.treatCost);
        btn.append(ic, tx);
        btn.title = canAfford ? `Unlock for ${ch.treatCost} Dog Treats` : `Need ${ch.treatCost} Dog Treats`;
        btn.addEventListener('click', () => {
          const res = this.store.mutate((s) => unlockStoryChapter(s, ch.id), ['story', 'economy']);
          if (res.ok) {
            audio.playUnlock();
            this.openChapter(ch);
          } else {
            audio.playSoftThud();
          }
        });
      } else {
        btn.disabled = true;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg('lock');
        const tx = document.createElement('span');
        tx.textContent = 'Locked';
        btn.append(ic, tx);
      }

      card.append(thumb, info, btn);
      this.listEl.appendChild(card);
      });
    }

    // Live-refresh Story modal if open during dress-up purchases
    if (this.activeReader && !this.modalBackdrop.classList.contains('hidden')) {
      this.renderReader();
    }
  }

  openChapter(chapter) {
    this.activeReader = {
      chapter,
      phase: chapter.dressupChallenge ? 'dressup' : 'intro', // 'dressup' | 'intro' | 'choice' | 'outcome'
      beatIdx: 0,
      chosen: null,
      dressChar: 'lily', // 'lily' | 'farrah'
      dressSlot: 'tops',
    };
    this.modalBackdrop.classList.remove('hidden');
    this.renderReader();
  }

  closeModal() {
    this.modalBackdrop.classList.add('hidden');
    this.activeReader = null;
  }

  renderDressupPhase(ch) {
    const r = this.activeReader;
    const state = this.store.getState();
    const challenge = ch.dressupChallenge;
    const sceneTags = new Set(challenge.tags || []);
    const recLilySet = new Set(challenge.lilyOptions || []);
    const recFarrahSet = new Set(challenge.farrahOptions || []);

    const lilyStyled = Object.values(state.equippedLily || {}).some((id) => id && !id.endsWith('_none'));
    const farrahStyled = Object.values(state.equippedDressup || {}).some((id) => id && !id.endsWith('_none'));
    const bothReady = lilyStyled && farrahStyled;

    const banner = document.createElement('div');
    banner.className = 'story-dressup-brief';
    const bTitle = document.createElement('div');
    bTitle.className = 'story-dressup-title';
    bTitle.textContent = `Occasion Style: ${challenge.occasion}`;
    const bSub = document.createElement('div');
    bSub.className = 'story-dressup-sub';
    bSub.textContent = challenge.prompt;
    banner.append(bTitle, bSub);
    this.modalBody.appendChild(banner);

    // Side-by-side Live Full-Body Duo Preview (3D Lily + Farrah)
    const duo = document.createElement('div');
    duo.className = 'duo-preview-card story-fullbody-duo';

    const lilyWrap = createLilyStageNode(state.equippedLily, 'duo-preview-slot duo-lily fullbody');
    const lilyStatus = document.createElement('span');
    lilyStatus.className = lilyStyled ? 'duo-name-badge ready' : 'duo-name-badge';
    lilyStatus.textContent = lilyStyled ? 'Lily Styled ✓' : 'Style Lily';
    lilyWrap.appendChild(lilyStatus);

    const farrahWrap = document.createElement('div');
    farrahWrap.className = 'duo-preview-slot duo-farrah';
    farrahWrap.innerHTML = renderHomeSceneSvg(
      { house: 'house_starter', bed: state.equippedHouse.bed, rug: state.equippedHouse.rug, yard: 'yard_daisies' },
      state.equippedDressup,
      'happy',
      []
    );
    const farrahStatus = document.createElement('span');
    farrahStatus.className = farrahStyled ? 'duo-name-badge ready' : 'duo-name-badge';
    farrahStatus.textContent = farrahStyled ? 'Farrah Styled ✓' : 'Style Farrah';
    farrahWrap.appendChild(farrahStatus);

    duo.append(lilyWrap, farrahWrap);
    this.modalBody.appendChild(duo);

    // Character Switcher (`Lily` | `Farrah`)
    const charBar = document.createElement('div');
    charBar.className = 'locker-char-bar';
    for (const [charId, label] of [
      ['lily', 'Style Lily (6 Menus)'],
      ['farrah', 'Style Farrah (4 Menus)'],
    ]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = r.dressChar === charId ? 'char-pill active' : 'char-pill';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        audio.playTap();
        r.dressChar = charId;
        r.dressSlot = charId === 'lily' ? 'tops' : 'hat';
        this.renderReader();
      });
      charBar.appendChild(btn);
    }
    this.modalBody.appendChild(charBar);

    // Category Sub-Menu (Tops / Bottoms / Jackets / Hats / Glasses / Shoes for Lily; 4 Menus for Farrah)
    const isLily = r.dressChar === 'lily';
    const categories = isLily ? LILY_CATEGORIES : DRESSUP_CATEGORIES;
    if (!categories.some((c) => c.id === r.dressSlot)) {
      r.dressSlot = categories[0].id;
    }

    const catalogType = isLily ? 'lily' : 'dressup';
    const catalog = isLily ? LILY_DRESSUP_ITEMS : DRESSUP_ITEMS;
    const ownedList = isLily ? state.ownedLily : state.ownedDressup;
    const equipMap = isLily ? state.equippedLily : state.equippedDressup;
    const recSet = isLily ? recLilySet : recFarrahSet;
    const unlockedChapters = state.unlockedChapters || [];

    const subtabs = document.createElement('div');
    subtabs.className = 'home-subtabs story-dressup-subtabs';
    for (const cat of categories) {
      const hasNewDrop = catalog.some(
        (it) => it.slot === cat.id && it.storyChapter === ch.id && !ownedList.includes(it.id)
      );
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = cat.id === r.dressSlot ? 'subtab-pill active' : 'subtab-pill';
      pill.textContent = cat.label;
      if (hasNewDrop) {
        const dot = document.createElement('span');
        dot.className = 'subtab-new-dot';
        dot.setAttribute('aria-hidden', 'true');
        pill.appendChild(dot);
      }
      pill.addEventListener('click', () => {
        audio.playTap();
        r.dressSlot = cat.id;
        this.renderReader();
      });
      subtabs.appendChild(pill);
    }
    this.modalBody.appendChild(subtabs);

    // Full Category Rack — THIS chapter's brand-new couture drop pinned FIRST with a gleaming NEW badge!
    const slotItems = catalog
      .filter((item) => {
        if (item.slot !== r.dressSlot || item.id.endsWith('_none')) return false;
        const owned = ownedList.includes(item.id);
        if (owned) return true;
        if (item.source === 'xp') return false;
        if (item.storyChapter && item.storyChapter !== ch.id && !unlockedChapters.includes(item.storyChapter)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const aNew = a.storyChapter === ch.id ? 1 : 0;
        const bNew = b.storyChapter === ch.id ? 1 : 0;
        if (bNew !== aNew) return bNew - aNew;
        const aHit = recSet.has(a.id) || (a.tags || []).some((t) => sceneTags.has(t)) ? 1 : 0;
        const bHit = recSet.has(b.id) || (b.tags || []).some((t) => sceneTags.has(t)) ? 1 : 0;
        if (bHit !== aHit) return bHit - aHit;
        return a.cost - b.cost;
      });

    const row = document.createElement('div');
    row.className = 'story-rack-grid story-rack-scroll';

    for (const item of slotItems) {
      const isOwned = ownedList.includes(item.id);
      const isEquipped = equipMap[item.slot] === item.id;
      const isNewDrop = item.storyChapter === ch.id;
      const isSceneFit = isNewDrop || recSet.has(item.id) || (item.tags || []).some((t) => sceneTags.has(t));
      const canAfford =
        item.currency === 'bones' ? state.bones >= item.cost : state.treats >= item.cost;

      const card = document.createElement('div');
      card.className = `story-rack-card rarity-${item.rarity || 'basic'}`;
      if (isEquipped) card.classList.add('equipped');
      if (isNewDrop) card.classList.add('is-new-drop');
      else if (isSceneFit) card.classList.add('scene-fit');

      if (isNewDrop) {
        const newBadge = document.createElement('span');
        newBadge.className = 'new-drop-pill';
        newBadge.textContent = 'NEW';
        card.appendChild(newBadge);
      } else if (isSceneFit) {
        const fitBadge = document.createElement('span');
        fitBadge.className = 'scene-fit-pill';
        fitBadge.textContent = 'Fits Scene';
        card.appendChild(fitBadge);
      }

      const sw = document.createElement('div');
      sw.className = 'story-rack-swatch';
      sw.innerHTML = getCatalogSwatchSvg(item.id);

      const nm = document.createElement('div');
      nm.className = 'story-rack-name';
      nm.textContent = item.name;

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
        tx.textContent = 'Wearing';
        btn.append(ic, tx);
      } else if (isOwned) {
        btn.classList.add('is-owned');
        btn.textContent = 'Wear Free';
        btn.addEventListener('click', () => {
          this.store.mutate((s) => buyOrEquipCosmetic(s, catalogType, item.id), ['home', 'story']);
          audio.playTap();
        });
      } else {
        btn.classList.add('is-buy');
        btn.disabled = !canAfford;
        const ic = document.createElement('span');
        ic.className = 'ui-icon xs';
        ic.innerHTML = getUiIconSvg(item.currency === 'bones' ? 'bone' : 'treat');
        const tx = document.createElement('span');
        tx.textContent = String(item.cost);
        btn.append(ic, tx);
        btn.addEventListener('click', () => {
          const res = this.store.mutate(
            (s) => buyOrEquipCosmetic(s, catalogType, item.id),
            ['home', 'economy', 'story']
          );
          if (res.ok) {
            audio.playMilestone();
            this.uiHooks.showToast(`Bought ${item.name} & saved permanently to Locker!`, 'milestone');
          } else {
            audio.playSoftThud();
          }
        });
      }

      card.append(sw, nm, btn);
      row.appendChild(card);
    }
    this.modalBody.appendChild(row);

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'story-next-btn';
    startBtn.disabled = !bothReady;
    startBtn.textContent = bothReady
      ? `Start Chapter ${ch.number} in Style! →`
      : 'Style Lily & Farrah (1+ each) to Start';
    startBtn.addEventListener('click', () => {
      audio.playYip();
      this.activeReader.phase = 'intro';
      this.activeReader.beatIdx = 0;
      this.renderReader();
    });
    this.modalBody.appendChild(startBtn);
  }

  renderReader() {
    const r = this.activeReader;
    if (!r) return;
    const ch = r.chapter;

    this.modalBody.textContent = '';

    // Header
    const header = document.createElement('div');
    header.className = 'modal-header';
    const title = document.createElement('h2');
    title.className = 'modal-title';
    title.textContent = `Ch. ${ch.number}: ${ch.title}`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = getUiIconSvg('close');
    closeBtn.addEventListener('click', () => this.closeModal());
    header.append(title, closeBtn);
    this.modalBody.appendChild(header);

    // Phase 0: Required Story Contextual Dress-Up!
    if (r.phase === 'dressup' && ch.dressupChallenge) {
      this.renderDressupPhase(ch);
      return;
    }

    // Determine current comic beat
    let beat = null;
    if (r.phase === 'intro') {
      beat = ch.intro[r.beatIdx];
    } else if (r.phase === 'choice') {
      beat = ch.intro[ch.intro.length - 1];
    } else if (r.phase === 'outcome' && r.chosen) {
      beat = r.chosen.outcome[r.beatIdx];
    }

    if (beat) {
      const panel = document.createElement('div');
      panel.className = 'comic-panel-frame';
      panel.innerHTML = getStoryPanelSvg(beat.scene);
      this.modalBody.appendChild(panel);

      const box = document.createElement('div');
      box.className = 'dialogue-box';

      const portrait = document.createElement('div');
      portrait.className = 'dialogue-portrait';
      portrait.appendChild(createSpeakerPortraitNode(beat.portrait, beat.speaker));

      const copy = document.createElement('div');
      const spk = document.createElement('div');
      spk.className = 'dialogue-speaker';
      spk.textContent = beat.speaker;
      const txt = document.createElement('div');
      txt.className = 'dialogue-text';
      txt.textContent = r.phase === 'choice' ? ch.choicePrompt : beat.text;

      copy.append(spk, txt);
      box.append(portrait, copy);
      this.modalBody.appendChild(box);
    }

    // Controls
    if (r.phase === 'intro') {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'story-next-btn';
      nextBtn.textContent = r.beatIdx < ch.intro.length - 1 ? 'Next Panel →' : 'What does Farrah do?!';
      nextBtn.addEventListener('click', () => {
        audio.playTap();
        if (r.beatIdx < ch.intro.length - 1) {
          r.beatIdx += 1;
        } else {
          r.phase = 'choice';
        }
        this.renderReader();
      });
      this.modalBody.appendChild(nextBtn);
    } else if (r.phase === 'choice') {
      const stack = document.createElement('div');
      stack.className = 'choice-stack';
      for (const choice of ch.choices) {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = 'choice-btn';
        const cIcon = document.createElement('span');
        cIcon.className = 'ui-icon md choice-icon';
        cIcon.innerHTML = getUiIconSvg(choice.icon || 'sparkle');
        const cText = document.createElement('span');
        cText.textContent = choice.label;
        cBtn.append(cIcon, cText);
        cBtn.addEventListener('click', () => {
          audio.playYip();
          r.chosen = choice;
          r.phase = 'outcome';
          r.beatIdx = 0;
          this.renderReader();
        });
        stack.appendChild(cBtn);
      }
      this.modalBody.appendChild(stack);
    } else if (r.phase === 'outcome' && r.chosen) {
      const isLast = r.beatIdx >= r.chosen.outcome.length - 1;
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'story-next-btn';
      const alreadyDone = this.store.getState().completedChapters.includes(ch.id);
      nextBtn.textContent = isLast
        ? alreadyDone
          ? 'Finish Replay'
          : `Complete Chapter (+${ch.rewardBones} Golden Bones!)`
        : 'Continue →';
      nextBtn.addEventListener('click', () => {
        if (!isLast) {
          audio.playTap();
          r.beatIdx += 1;
          this.renderReader();
          return;
        }
        const res = this.store.mutate(
          (s) => completeStoryChapter(s, ch.id, r.chosen.id),
          ['story', 'economy', 'home']
        );
        if (res.firstTime) {
          audio.playMilestone();
          this.uiHooks.showToast(
            `Chapter ${ch.number} Complete! +${res.bonesGained} Golden Bones & +${res.xpGained} XP!`,
            'milestone'
          );
          for (const lu of res.levelUps) {
            if (this.uiHooks.showLevelUpModal) {
              this.uiHooks.showLevelUpModal(lu);
            } else {
              this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
            }
          }
        } else {
          audio.playOrder();
        }
        this.closeModal();
      });
      this.modalBody.appendChild(nextBtn);
    }
  }
}
