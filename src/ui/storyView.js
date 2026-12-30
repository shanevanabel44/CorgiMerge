/**
 * FarrahMerge — Story Chapter List & Comic-Panel Choice Viewer
 * Sequential Dog Treat unlocks, 2-option comedic branches, replayable anytime.
 */

import { STORY_CHAPTERS } from '../data/story.js';
import { createSpeakerPortraitNode } from '../art/svgCharacters.js';
import { getStoryPanelSvg } from '../art/svgStoryPanels.js';
import { getUiIconSvg } from '../art/svgIcons.js';
import { completeStoryChapter, unlockStoryChapter } from '../engine/mergeEngine.js';
import { audio } from '../engine/audio.js';

export class StoryView {
  constructor(store, uiHooks) {
    this.store = store;
    this.uiHooks = uiHooks;

    this.listEl = document.getElementById('story-list');
    this.progressEl = document.getElementById('story-progress-pill');
    this.modalBackdrop = document.getElementById('story-modal');
    this.modalBody = document.getElementById('story-modal-body');

    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.closeModal();
    });

    this.activeReader = null;
    this.render();
  }

  render() {
    const state = this.store.getState();
    this.progressEl.textContent = `${state.completedChapters.length} / ${STORY_CHAPTERS.length}`;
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
      desc.textContent = ch.subtitle;

      info.append(tag, title, desc);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'story-action-btn';

      if (isUnlocked) {
        btn.classList.add('play');
        btn.textContent = isCompleted ? 'Replay' : 'Read!';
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

  openChapter(chapter) {
    this.activeReader = {
      chapter,
      phase: 'intro', // 'intro' | 'choice' | 'outcome'
      beatIdx: 0,
      chosen: null,
    };
    this.modalBackdrop.classList.remove('hidden');
    this.renderReader();
  }

  closeModal() {
    this.modalBackdrop.classList.add('hidden');
    this.activeReader = null;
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
          ['story', 'economy']
        );
        if (res.firstTime) {
          audio.playMilestone();
          this.uiHooks.showToast(
            `Chapter ${ch.number} Complete! +${res.bonesGained} Golden Bones & +${res.xpGained} XP!`,
            'milestone'
          );
          for (const lu of res.levelUps) {
            this.uiHooks.showToast(`Level ${lu.level}! +${lu.bones} Golden Bones!`, 'milestone');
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
