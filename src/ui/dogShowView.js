/**
 * FarrahMerge — Dog Show Judging Panel Sidequest View (lives inside Story -> Dog Show sub-tab)
 * - 6 themed Dog Show competitions
 * - Style Farrah + 3D Lily using owned Locker items with live duo preview
 * - Walk the Runway before a 3-Dog Judging Panel (Colette, Barnaby & Sunny) with 1–10 score paddles!
 */

import { DOG_SHOW_EVENTS } from '../data/dogShow.js';
import { DRESSUP_ITEMS, LILY_DRESSUP_ITEMS } from '../data/home.js';
import { createDogPortraitNode } from '../art/svgCharacters.js';
import { renderHomeSceneSvg } from '../art/svgHomeScene.js';
import { createLilyStageNode } from '../art/svgLilyScene.js';
import { getCatalogSwatchSvg, getUiIconSvg } from '../art/svgIcons.js';
import { buyOrEquipCosmetic, submitDogShowEntry } from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

const RIBBON_BADGES = {
  bronze: { label: 'Bronze', cls: 'ribbon-bronze' },
  silver: { label: 'Silver', cls: 'ribbon-silver' },
  gold: { label: 'Gold', cls: 'ribbon-gold' },
  best: { label: 'Best in Show', cls: 'ribbon-best' },
};

export class DogShowView {
  constructor(store, uiHooks, rootEl) {
    this.store = store;
    this.uiHooks = uiHooks;
    this.rootEl = rootEl;

    this.selectedEvent = null;
    this.activeChar = 'farrah'; // 'farrah' | 'lily'
    this.lastJudgement = null;
  }

  render() {
    if (!this.rootEl) return;
    this.rootEl.textContent = '';

    if (this.lastJudgement) {
      this.renderJudgementStage();
    } else if (this.selectedEvent) {
      this.renderStylingStage();
    } else {
      this.renderEventList();
    }
  }

  renderEventList() {
    const state = this.store.getState();

    const intro = document.createElement('div');
    intro.className = 'dogshow-intro-card';
    const ic = document.createElement('span');
    ic.className = 'ui-icon lg';
    ic.innerHTML = getUiIconSvg('trophy');
    const copy = document.createElement('div');
    const h = document.createElement('div');
    h.className = 'dogshow-intro-title';
    h.textContent = 'Maple Lane Dog Show Circuit';
    const p = document.createElement('div');
    p.className = 'dogshow-intro-sub';
    p.textContent =
      'Combine outfits from Farrah & Lily’s Locker to match each show theme. Impress all 3 dog judges to win ribbons, Treats & Golden Bones!';
    copy.append(h, p);
    intro.append(ic, copy);
    this.rootEl.appendChild(intro);

    const grid = document.createElement('div');
    grid.className = 'dogshow-event-list';

    for (const ev of DOG_SHOW_EVENTS) {
      const best = state.dogShowBestScores?.[ev.id] || 0;
      const claimed = state.dogShowClaimedTiers?.[ev.id] || [];
      const topRibbon = claimed.includes('best')
        ? 'best'
        : claimed.includes('gold')
          ? 'gold'
          : claimed.includes('silver')
            ? 'silver'
            : claimed.includes('bronze')
              ? 'bronze'
              : null;

      const card = document.createElement('article');
      card.className = 'dogshow-event-card';
      card.style.setProperty('--show-accent', ev.accent);

      const left = document.createElement('div');
      left.className = 'dogshow-event-info';

      const tagRow = document.createElement('div');
      tagRow.className = 'dogshow-tag-row';
      for (const lbl of ev.tagLabels) {
        const tag = document.createElement('span');
        tag.className = 'dogshow-tag-pill';
        tag.textContent = lbl;
        tagRow.appendChild(tag);
      }
      if (topRibbon) {
        const rb = document.createElement('span');
        rb.className = `dogshow-ribbon-pill ${RIBBON_BADGES[topRibbon].cls}`;
        rb.textContent = RIBBON_BADGES[topRibbon].label;
        tagRow.appendChild(rb);
      }

      const name = document.createElement('div');
      name.className = 'dogshow-event-name';
      name.textContent = ev.name;

      const sub = document.createElement('div');
      sub.className = 'dogshow-event-sub';
      sub.textContent = ev.subtitle;

      const meta = document.createElement('div');
      meta.className = 'dogshow-event-meta';
      meta.textContent =
        best > 0
          ? `Best Score: ${best} / 30 · Top Prize: +${ev.rewards.best.bones} Bones`
          : `Unplayed · Best-in-Show Prize: +${ev.rewards.best.treats} Treats & +${ev.rewards.best.bones} Bones`;

      left.append(tagRow, name, sub, meta);

      const enterBtn = document.createElement('button');
      enterBtn.type = 'button';
      enterBtn.className = 'story-action-btn play';
      enterBtn.textContent = best > 0 ? 'Compete' : 'Enter!';
      enterBtn.addEventListener('click', () => {
        audio.playTap();
        this.selectedEvent = ev;
        this.lastJudgement = null;
        this.render();
      });

      card.append(left, enterBtn);
      grid.appendChild(card);
    }

    this.rootEl.appendChild(grid);
  }

  renderStylingStage() {
    const state = this.store.getState();
    const ev = this.selectedEvent;
    const themeSet = new Set(ev.tags);

    const header = document.createElement('div');
    header.className = 'dogshow-stage-header';
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'insp-btn';
    backBtn.textContent = '← All Shows';
    backBtn.addEventListener('click', () => {
      audio.playTap();
      this.selectedEvent = null;
      this.lastJudgement = null;
      this.render();
    });

    const titleWrap = document.createElement('div');
    titleWrap.className = 'dogshow-stage-titlewrap';
    const title = document.createElement('div');
    title.className = 'dogshow-stage-title';
    title.textContent = ev.name;
    const tags = document.createElement('div');
    tags.className = 'dogshow-stage-tags';
    tags.textContent = `Theme Tags: ${ev.tagLabels.join(' · ')}`;
    titleWrap.append(title, tags);

    header.append(backBtn, titleWrap);
    this.rootEl.appendChild(header);

    // Live Side-by-Side Runway Duo Preview (Farrah + 3D Lily)
    const duoCard = document.createElement('div');
    duoCard.className = 'duo-preview-card';

    const farrahBox = document.createElement('div');
    farrahBox.className = 'duo-preview-slot duo-farrah';
    farrahBox.innerHTML = renderHomeSceneSvg(
      { house: 'house_starter', bed: state.equippedHouse.bed, rug: state.equippedHouse.rug, yard: 'yard_daisies' },
      state.equippedDressup,
      'happy',
      []
    );
    const farrahLabel = document.createElement('span');
    farrahLabel.className = 'duo-name-badge';
    farrahLabel.textContent = 'Farrah';
    farrahBox.appendChild(farrahLabel);

    const lilyBox = createLilyStageNode(state.equippedLily, 'duo-preview-slot duo-lily fullbody');
    const lilyLabel = document.createElement('span');
    lilyLabel.className = 'duo-name-badge';
    lilyLabel.textContent = 'Lily (3D)';
    lilyBox.appendChild(lilyLabel);

    duoCard.append(farrahBox, lilyBox);
    this.rootEl.appendChild(duoCard);

    // Locker Picker Switcher (Farrah | Lily)
    const charBar = document.createElement('div');
    charBar.className = 'locker-char-bar';
    for (const [id, label] of [
      ['farrah', 'Farrah’s Locker'],
      ['lily', 'Lily’s Locker (3D)'],
    ]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = this.activeChar === id ? 'char-pill active' : 'char-pill';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        audio.playTap();
        this.activeChar = id;
        this.render();
      });
      charBar.appendChild(btn);
    }
    this.rootEl.appendChild(charBar);

    // Owned Locker Items Grid (highlights Theme-Matching items with a star badge!)
    const isLily = this.activeChar === 'lily';
    const catalog = isLily ? LILY_DRESSUP_ITEMS : DRESSUP_ITEMS;
    const owned = isLily ? state.ownedLily : state.ownedDressup;
    const equipped = isLily ? state.equippedLily : state.equippedDressup;

    const ownedItems = catalog.filter((item) => owned.includes(item.id));
    // Sort matching theme tags first, then non-basic, then defaults
    ownedItems.sort((a, b) => {
      const aMatch = (a.tags || []).some((t) => themeSet.has(t)) && !a.id.endsWith('_none') ? 1 : 0;
      const bMatch = (b.tags || []).some((t) => themeSet.has(t)) && !b.id.endsWith('_none') ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      const aBasic = a.id.endsWith('_none') ? 0 : 1;
      const bBasic = b.id.endsWith('_none') ? 0 : 1;
      return bBasic - aBasic;
    });

    const grid = document.createElement('div');
    grid.className = 'dogshow-locker-grid';

    for (const item of ownedItems) {
      const isEq = equipped[item.slot] === item.id;
      const isMatch = !item.id.endsWith('_none') && (item.tags || []).some((t) => themeSet.has(t));

      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'dogshow-item-chip';
      if (isEq) chip.classList.add('equipped');
      if (isMatch) chip.classList.add('theme-match');

      if (isMatch) {
        const star = document.createElement('span');
        star.className = 'match-star-badge';
        star.title = 'Matches show theme!';
        star.innerHTML = getUiIconSvg('star');
        chip.appendChild(star);
      }

      const sw = document.createElement('div');
      sw.className = 'dogshow-item-swatch';
      sw.innerHTML = getCatalogSwatchSvg(item.id);

      const nm = document.createElement('div');
      nm.className = 'dogshow-item-name';
      nm.textContent = item.name;

      chip.append(sw, nm);
      chip.addEventListener('click', () => {
        const res = this.store.mutate(
          (s) => buyOrEquipCosmetic(s, isLily ? 'lily' : 'dressup', item.id),
          ['home', 'story']
        );
        if (res.ok) {
          audio.playTap();
          this.render();
        }
      });
      grid.appendChild(chip);
    }
    this.rootEl.appendChild(grid);

    // Hint to get more Locker items if player has few owned
    if (ownedItems.length <= 5) {
      const tip = document.createElement('div');
      tip.className = 'dogshow-tip';
      tip.textContent =
        'Tip: Unlock more wearables by leveling up XP, dressing up in Story Chapters, or visiting the Home Locker!';
      this.rootEl.appendChild(tip);
    }

    // Walk the Runway CTA
    const walkBtn = document.createElement('button');
    walkBtn.type = 'button';
    walkBtn.className = 'story-next-btn runway-go-btn';
    const rIcon = document.createElement('span');
    rIcon.className = 'ui-icon sm';
    rIcon.innerHTML = getUiIconSvg('ribbon');
    const rTx = document.createElement('span');
    rTx.textContent = 'Walk the Runway & Meet the Judges!';
    walkBtn.append(rIcon, rTx);
    walkBtn.addEventListener('click', () => {
      const res = this.store.mutate(
        (s) => submitDogShowEntry(s, ev.id),
        ['story', 'economy', 'home']
      );
      if (!res.ok) return;
      this.lastJudgement = res;
      audio.playMilestone();
      res.result.judgeCards.forEach((jc, idx) => {
        setTimeout(() => audio.playJudgePaddle(jc.score), 180 + idx * 240);
      });
      if (res.levelUps && res.levelUps.length > 0 && this.uiHooks.showLevelUpModal) {
        setTimeout(() => {
          for (const lu of res.levelUps) this.uiHooks.showLevelUpModal(lu);
        }, 900);
      }
      this.render();
    });
    this.rootEl.appendChild(walkBtn);
  }

  renderJudgementStage() {
    const j = this.lastJudgement;
    const ev = j.event;
    const res = j.result;
    const ribbonInfo = RIBBON_BADGES[res.ribbon] || RIBBON_BADGES.bronze;

    const banner = document.createElement('div');
    banner.className = `judgement-hero-banner ${ribbonInfo.cls}`;

    const trophy = document.createElement('div');
    trophy.className = 'judgement-ribbon-icon';
    trophy.innerHTML = getUiIconSvg(res.ribbon === 'best' ? 'trophy' : 'ribbon');

    const title = document.createElement('div');
    title.className = 'judgement-ribbon-title';
    title.textContent = res.ribbonLabel;

    const scoreLine = document.createElement('div');
    scoreLine.className = 'judgement-total-score';
    scoreLine.textContent = `${res.totalScore} / ${res.maxScore} Points${j.isNewRecord ? ' · NEW RECORD!' : ''}`;

    const rewardLine = document.createElement('div');
    rewardLine.className = 'judgement-reward-line';
    const boneBit = j.bonesGained > 0 ? ` & +${j.bonesGained} Golden Bones` : '';
    rewardLine.textContent = `Won +${j.treatsGained} Dog Treats${boneBit} (+${j.xpGained} XP)`;

    banner.append(trophy, title, scoreLine, rewardLine);
    this.rootEl.appendChild(banner);

    // 3-Dog Judging Panel Cards with Animated Score Paddles!
    const panel = document.createElement('div');
    panel.className = 'judge-panel-grid';

    res.judgeCards.forEach((jc, idx) => {
      const card = document.createElement('div');
      card.className = 'judge-card';
      card.style.animationDelay = `${idx * 140}ms`;

      const avatar = document.createElement('div');
      avatar.className = 'judge-avatar';
      avatar.appendChild(createDogPortraitNode(jc.judge.id, jc.judge.name));

      const paddle = document.createElement('div');
      paddle.className = jc.score >= 8 ? 'judge-paddle high' : jc.score >= 5 ? 'judge-paddle mid' : 'judge-paddle low';
      paddle.textContent = String(jc.score);

      const meta = document.createElement('div');
      meta.className = 'judge-copy';
      const jName = document.createElement('div');
      jName.className = 'judge-name';
      jName.textContent = `${jc.judge.name} · ${jc.judge.title}`;
      const jQuip = document.createElement('div');
      jQuip.className = 'judge-quip';
      jQuip.textContent = `"${jc.quip}"`;
      meta.append(jName, jQuip);

      card.append(avatar, meta, paddle);
      panel.appendChild(card);
    });
    this.rootEl.appendChild(panel);

    // Action Buttons
    const actions = document.createElement('div');
    actions.className = 'judgement-actions';

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'story-next-btn';
    retryBtn.textContent = 'Restyle & Compete Again';
    retryBtn.addEventListener('click', () => {
      audio.playTap();
      this.lastJudgement = null;
      this.render();
    });

    const listBtn = document.createElement('button');
    listBtn.type = 'button';
    listBtn.className = 'insp-btn';
    listBtn.textContent = 'All Shows';
    listBtn.addEventListener('click', () => {
      audio.playTap();
      this.lastJudgement = null;
      this.selectedEvent = null;
      this.render();
    });

    actions.append(listBtn, retryBtn);
    this.rootEl.appendChild(actions);
  }
}
