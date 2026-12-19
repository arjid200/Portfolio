/**
 * Minimal Nothing-OS style Web Audio API sound synthesizer.
 * Muted by default; enabled via the Navbar [SFX: ON/OFF] toggle.
 */

const SFX_STORAGE_KEY = 'arjid_sfx_enabled';

let audioCtx = null;
let sfxEnabled = false;
const listeners = new Set();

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

export function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  try {
    localStorage.setItem(SFX_STORAGE_KEY, String(sfxEnabled));
  } catch {
    // Ignore storage errors
  }
  listeners.forEach((cb) => cb(sfxEnabled));
  if (sfxEnabled) {
    playClick(true);
  }
  return sfxEnabled;
}

/** Ultra-subtle mechanical hover tick */
export function playTick() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1400, now);
  osc.frequency.exponentialRampToValueAtTime(600, now + 0.022);

  gain.gain.setValueAtTime(0.025, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.025);
}

/** Crisp tactile click */
export function playClick(force = false) {
  if (!sfxEnabled && !force) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.038);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.042);
}

/** Clean two-tone blip for opening modals/drawers */
export function playModalOpen() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(480, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

/** Confirming double-chime for copy email & form transmission */
export function playSuccess() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [587.33, 880].forEach((freq, i) => {
    const start = now + i * 0.06;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.045, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.095);
  });
}
