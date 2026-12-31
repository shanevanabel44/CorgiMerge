/**
 * FarrahMerge — Procedural Cozy Web Audio SFX Engine
 * - ON by default (synced with state.soundEnabled)
 * - Lazy AudioContext resume on first user gesture
 * - Routed through DynamicsCompressorNode + capped at 6 concurrent voices (prevents rapid-tap clipping)
 * - Gentle mobile haptic feedback via navigator.vibrate
 */

const MAX_VOICES = 6;
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

class CozyAudio {
  constructor() {
    /** @type {AudioContext | null} */
    this.ctx = null;
    /** @type {GainNode | null} */
    this.master = null;
    this.enabled = true;
    this.activeVoices = 0;
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.ratio.value = 6;
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.24;
        this.master.connect(compressor);
        compressor.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  haptic(pattern = 10) {
    if (!this.enabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore unsupported environments
      }
    }
  }

  playTone(freq, { type = 'sine', duration = 0.14, gain = 0.26, delay = 0, slideTo = null } = {}) {
    const ctx = this.ensureContext();
    if (!ctx || !this.master || this.activeVoices >= MAX_VOICES) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.master);

    this.activeVoices += 1;
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
      osc.disconnect();
      env.disconnect();
    };

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.playTone(390, { type: 'triangle', duration: 0.08, gain: 0.22, slideTo: 520 });
    this.haptic(8);
  }

  playMerge(resultingTier = 2) {
    const idx = Math.min(PENTATONIC.length - 2, Math.max(0, resultingTier - 2));
    const root = PENTATONIC[idx];
    const fifth = PENTATONIC[idx + 1];
    this.playTone(root, { type: 'triangle', duration: 0.16, gain: 0.28 });
    this.playTone(fifth, { type: 'sine', duration: 0.22, gain: 0.24, delay: 0.045 });
    this.haptic(14);
  }

  playUnlock() {
    this.playTone(659.25, { type: 'triangle', duration: 0.14, gain: 0.24 });
    this.playTone(880.0, { type: 'sine', duration: 0.18, gain: 0.24, delay: 0.06 });
    this.playTone(1046.5, { type: 'sine', duration: 0.24, gain: 0.22, delay: 0.12 });
    this.haptic([12, 24, 14]);
  }

  playOrder() {
    this.playTone(523.25, { type: 'triangle', duration: 0.12, gain: 0.25 });
    this.playTone(659.25, { type: 'triangle', duration: 0.14, gain: 0.25, delay: 0.07 });
    this.playTone(783.99, { type: 'sine', duration: 0.24, gain: 0.28, delay: 0.14 });
    this.haptic([15, 25, 20]);
  }

  playMilestone() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, { type: 'sine', duration: 0.24, gain: 0.24, delay: i * 0.075 });
    });
    this.haptic([18, 30, 18]);
  }

  playYip() {
    this.playTone(520, { type: 'triangle', duration: 0.09, gain: 0.22, slideTo: 820 });
    this.playTone(580, { type: 'triangle', duration: 0.1, gain: 0.22, delay: 0.11, slideTo: 920 });
    this.haptic(12);
  }

  playSoftThud() {
    this.playTone(180, { type: 'sine', duration: 0.09, gain: 0.18, slideTo: 120 });
  }

  playComboChime(step = 2) {
    const idx = Math.min(PENTATONIC.length - 1, Math.max(1, step));
    const freq = PENTATONIC[idx];
    this.playTone(freq, { type: 'triangle', duration: 0.14, gain: 0.25 });
    this.playTone(freq * 1.25, { type: 'sine', duration: 0.18, gain: 0.22, delay: 0.05 });
    if (step >= 5) {
      this.playTone(1318.5, { type: 'sine', duration: 0.26, gain: 0.26, delay: 0.1 });
    }
    this.haptic(step >= 5 ? [14, 24, 18] : 10);
  }

  playBowlRip() {
    this.playTone(440, { type: 'triangle', duration: 0.09, gain: 0.22, slideTo: 740 });
    this.playTone(880, { type: 'sine', duration: 0.18, gain: 0.25, delay: 0.06 });
    this.haptic([10, 18, 12]);
  }

  playJudgePaddle(score = 8) {
    const base = 360 + Math.min(10, Math.max(1, score)) * 58;
    this.playTone(base, { type: 'triangle', duration: 0.15, gain: 0.25 });
    if (score >= 8) {
      this.playTone(base * 1.25, { type: 'sine', duration: 0.2, gain: 0.22, delay: 0.06 });
    }
    this.haptic(score >= 8 ? 14 : 8);
  }
}

export const audio = new CozyAudio();
