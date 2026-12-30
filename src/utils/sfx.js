/**
 * Nothing-OS inspired Web Audio API synthesizer.
 * Each interaction type has a distinct acoustic signature.
 * Muted by default; enabled via the Navbar [SFX: ON/OFF] toggle.
 */

const SFX_STORAGE_KEY = 'arjid_sfx_enabled';

let audioCtx = null;
let sfxEnabled = false;
const listeners = new Set();
const activityListeners = new Set();

try {
  sfxEnabled = localStorage.getItem(SFX_STORAGE_KEY) === 'true';
} catch {
  sfxEnabled = false;
}

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSfxEnabled() {
  return sfxEnabled;
}

export function subscribeSfx(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function subscribeSfxActivity(cb) {
  activityListeners.add(cb);
  return () => activityListeners.delete(cb);
}

function emitSfxActivity() {
  activityListeners.forEach((cb) => cb());
}

export function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  try {
    localStorage.setItem(SFX_STORAGE_KEY, String(sfxEnabled));
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((cb) => cb(sfxEnabled));
  if (sfxEnabled) {
    playPowerOn();
  }
  return sfxEnabled;
}

/** Play a single envelope-shaped tone */
function tone(ctx, { type = 'sine', freqStart, freqEnd, startOffset = 0, duration = 0.05, gainPeak = 0.04 }) {
  const start = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, start);
  if (freqEnd && freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 20), start + duration);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.01);
  emitSfxActivity();
}

/** 1. Futuristic 3-step boot chirp when turning SFX ON */
export function playPowerOn() {
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 360, freqEnd: 520, startOffset: 0, duration: 0.055, gainPeak: 0.04 });
  tone(ctx, { type: 'triangle', freqStart: 620, freqEnd: 880, startOffset: 0.05, duration: 0.06, gainPeak: 0.045 });
  tone(ctx, { type: 'sine', freqStart: 1040, freqEnd: 1240, startOffset: 0.1, duration: 0.08, gainPeak: 0.04 });
}

/** 2. Ultra-light piezo micro-tick for small nav links, badges, and skill pills */
export function playTick() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'triangle', freqStart: 1900, freqEnd: 950, duration: 0.018, gainPeak: 0.018 });
}

/** 3. Deeper resonant sub-pulse for hovering large Bento cards & tickets */
export function playCardHover() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 210, freqEnd: 115, duration: 0.045, gainPeak: 0.032 });
  tone(ctx, { type: 'triangle', freqStart: 1250, freqEnd: 800, duration: 0.02, gainPeak: 0.012 });
}

/** 4. Crisp tactile mechanical switch click */
export function playClick() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'square', freqStart: 780, freqEnd: 240, duration: 0.028, gainPeak: 0.024 });
  tone(ctx, { type: 'sine', freqStart: 320, freqEnd: 140, duration: 0.04, gainPeak: 0.04 });
}

/** 5. Snappy dual-pitch telemetry blip for filter tabs & topic toggles */
export function playTabSwitch() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'triangle', freqStart: 580, freqEnd: 740, startOffset: 0, duration: 0.03, gainPeak: 0.03 });
  tone(ctx, { type: 'sine', freqStart: 880, freqEnd: 960, startOffset: 0.025, duration: 0.035, gainPeak: 0.025 });
}

/** 6. Rising dual-harmonic shimmer when opening a modal */
export function playModalOpen() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 420, freqEnd: 680, startOffset: 0, duration: 0.075, gainPeak: 0.04 });
  tone(ctx, { type: 'triangle', freqStart: 630, freqEnd: 1020, startOffset: 0.03, duration: 0.08, gainPeak: 0.03 });
}

/** 7. Descending shutter sweep when closing a modal */
export function playModalClose() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 660, freqEnd: 310, startOffset: 0, duration: 0.065, gainPeak: 0.035 });
}

/** 8. Mobile drawer slide open / close */
export function playDrawerToggle(opening) {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  if (opening) {
    tone(ctx, { type: 'triangle', freqStart: 300, freqEnd: 640, duration: 0.06, gainPeak: 0.035 });
  } else {
    tone(ctx, { type: 'triangle', freqStart: 540, freqEnd: 240, duration: 0.055, gainPeak: 0.03 });
  }
}

/** 9. 3-note descending data-transfer cascade for Resume PDF download */
export function playDownload() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 920, freqEnd: 820, startOffset: 0, duration: 0.045, gainPeak: 0.035 });
  tone(ctx, { type: 'sine', freqStart: 690, freqEnd: 610, startOffset: 0.045, duration: 0.045, gainPeak: 0.035 });
  tone(ctx, { type: 'triangle', freqStart: 520, freqEnd: 440, startOffset: 0.09, duration: 0.08, gainPeak: 0.04 });
}

/** 10. Soft terminal cursor blip on form field focus */
export function playInputFocus() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 520, freqEnd: 610, duration: 0.028, gainPeak: 0.018 });
}

/** 11. Rapid upward data-burst when submitting the form */
export function playTransmit() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  [360, 520, 740, 1020].forEach((freq, i) => {
    tone(ctx, {
      type: 'triangle',
      freqStart: freq,
      freqEnd: freq * 1.12,
      startOffset: i * 0.032,
      duration: 0.04,
      gainPeak: 0.03,
    });
  });
}

/** 12. Clean major-fifth confirmation chime for copy email & form success */
export function playSuccess() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 587.33, freqEnd: 587.33, startOffset: 0, duration: 0.08, gainPeak: 0.04 });
  tone(ctx, { type: 'sine', freqStart: 880, freqEnd: 880, startOffset: 0.06, duration: 0.1, gainPeak: 0.04 });
  tone(ctx, { type: 'triangle', freqStart: 1174.66, freqEnd: 1174.66, startOffset: 0.12, duration: 0.12, gainPeak: 0.03 });
}

/** 13. Sonar sub-drop + harmonic ping for Hero dot-matrix click shockwave */
export function playRipple() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 185, freqEnd: 62, startOffset: 0, duration: 0.18, gainPeak: 0.055 });
  tone(ctx, { type: 'triangle', freqStart: 920, freqEnd: 1420, startOffset: 0.02, duration: 0.14, gainPeak: 0.022 });
}

/** 14. Cute two-note chirp when PeekCat pops in */
export function playCatHi() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;
  tone(ctx, { type: 'sine', freqStart: 780, freqEnd: 1040, startOffset: 0, duration: 0.06, gainPeak: 0.03 });
  tone(ctx, { type: 'sine', freqStart: 1040, freqEnd: 1320, startOffset: 0.07, duration: 0.08, gainPeak: 0.03 });
}
