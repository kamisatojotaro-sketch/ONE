// ============================================================================
// UI Sound Effects Engine (PS2 open/close + PS5 scroll) — Part of "revert 2"
// Preloads audio buffers via Web Audio API for zero-latency overlapping playback,
// with automatic HTMLAudio fallback if AudioContext is unavailable.
// ============================================================================

const SOUND_PATHS = {
  open: '/sfx-open.wav',
  close: '/sfx-close.wav',
  scroll: '/sfx-scroll.mp3',
};

const SOUND_VOLUMES = {
  open: 0.72,
  close: 0.72,
  scroll: 0.6,
};

const MIN_INTERVAL_MS = {
  open: 180,
  close: 180,
  scroll: 55,
};

let audioCtx = null;
let loadingStarted = false;
const bufferCache = new Map();
const lastPlayedAt = { open: 0, close: 0, scroll: 0 };

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

async function loadBuffer(key) {
  const ctx = getAudioContext();
  if (!ctx || bufferCache.has(key)) return;
  try {
    const res = await fetch(SOUND_PATHS[key]);
    if (!res.ok) return;
    const arrayBuf = await res.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrayBuf);
    bufferCache.set(key, decoded);
  } catch {
    // Fallback HTMLAudio will handle playback if decode fails.
  }
}

export function preloadUiSounds() {
  if (loadingStarted || typeof window === 'undefined') return;
  loadingStarted = true;
  Object.keys(SOUND_PATHS).forEach((key) => {
    loadBuffer(key);
  });
}

export function unlockUiSounds() {
  preloadUiSounds();
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

function playFallbackAudio(key) {
  try {
    const el = new Audio(SOUND_PATHS[key]);
    el.volume = SOUND_VOLUMES[key];
    el.play().catch(() => {});
  } catch {
    // Ignore playback errors (e.g., autoplay policy before first gesture).
  }
}

function playSound(key) {
  if (typeof window === 'undefined') return;
  const now = performance.now();
  if (now - (lastPlayedAt[key] || 0) < MIN_INTERVAL_MS[key]) return;
  lastPlayedAt[key] = now;

  const ctx = getAudioContext();
  const buffer = bufferCache.get(key);

  if (ctx && buffer) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      gain.gain.value = SOUND_VOLUMES[key];
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
      return;
    } catch {
      // Fall through to HTMLAudio fallback.
    }
  }

  preloadUiSounds();
  playFallbackAudio(key);
}

export const playOpenSound = () => playSound('open');
export const playCloseSound = () => playSound('close');
export const playScrollSound = () => playSound('scroll');
