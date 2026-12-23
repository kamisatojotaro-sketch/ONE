// ============================================================================
// UI Sound Effects Engine (PS2/PS5 defaults + Presets + Custom Uploads)
// Persists preferences in localStorage ('one_sfx_prefs_v1') and custom audio
// files in IndexedDB ('settings' store) — Part of "revert 2".
// ============================================================================
import { getDB } from '../db/index.js';

export const SFX_PREFS_KEY = 'one_sfx_prefs_v1';
export const SFX_INTRO_FLAG_KEY = 'one_sfx_intro_enabled';
export const SFX_INTRO_SEEN_KEY = 'one_sfx_intro_seen_v1';
export const SFX_PREFS_CHANGED_EVENT = 'one-sfx-prefs-changed';

const SOUND_PATHS = {
  open: '/sfx-open.wav',
  close: '/sfx-close.wav',
  scroll: '/sfx-scroll.mp3',
};

const MIN_INTERVAL_MS = {
  open: 180,
  close: 180,
  scroll: 55,
};

export const SFX_PRESETS = [
  { id: 'default', label: 'Default (PS2 / PS5)' },
  { id: 'chime', label: 'Soft Chime' },
  { id: 'click', label: 'Crisp Click' },
  { id: 'pop', label: 'Minimal Pop' },
  { id: 'mute', label: 'Muted' },
];

export const DEFAULT_SFX_PREFS = {
  enabled: true,
  masterVolume: 1,
  slots: {
    open: { mode: 'default', preset: 'default', volume: 0.3, customName: '' },
    close: { mode: 'default', preset: 'default', volume: 0.3, customName: '' },
    scroll: { mode: 'default', preset: 'default', volume: 0.22, customName: '' },
  },
  intro: {
    mode: 'first', // 'first' (default) | 'always' | 'off'
    splashEnabled: true,
    enabled: true,
    volume: 1.0,
  },
};

let audioCtx = null;
let loadingStarted = false;
const defaultBuffers = new Map();
const customBuffers = new Map();
const customBlobUrls = new Map();
const lastPlayedAt = { open: 0, close: 0, scroll: 0 };

function cloneDefaults() {
  return {
    enabled: DEFAULT_SFX_PREFS.enabled,
    masterVolume: DEFAULT_SFX_PREFS.masterVolume,
    slots: {
      open: { ...DEFAULT_SFX_PREFS.slots.open },
      close: { ...DEFAULT_SFX_PREFS.slots.close },
      scroll: { ...DEFAULT_SFX_PREFS.slots.scroll },
    },
    intro: { ...DEFAULT_SFX_PREFS.intro },
  };
}

function normalizeIntroMode(introObj, introFlag) {
  if (introObj && ['first', 'always', 'off'].includes(introObj.mode)) {
    return introObj.mode;
  }
  if (introObj?.splashEnabled === false || introFlag === '0') {
    return 'off';
  }
  return 'first';
}

export function getSfxSettings() {
  const base = cloneDefaults();
  if (typeof window === 'undefined') return base;
  try {
    const raw = localStorage.getItem(SFX_PREFS_KEY);
    const introFlag = localStorage.getItem(SFX_INTRO_FLAG_KEY);
    if (!raw) {
      if (introFlag === '0') {
        base.intro.mode = 'off';
        base.intro.splashEnabled = false;
      }
      return base;
    }
    const parsed = JSON.parse(raw);
    const introMerged = { ...base.intro, ...(parsed.intro || {}) };
    introMerged.mode = normalizeIntroMode(parsed.intro, introFlag);
    introMerged.splashEnabled = introMerged.mode !== 'off';
    return {
      enabled: parsed.enabled !== undefined ? Boolean(parsed.enabled) : base.enabled,
      masterVolume:
        typeof parsed.masterVolume === 'number'
          ? Math.min(1, Math.max(0, parsed.masterVolume))
          : base.masterVolume,
      slots: {
        open: { ...base.slots.open, ...(parsed.slots?.open || {}) },
        close: { ...base.slots.close, ...(parsed.slots?.close || {}) },
        scroll: { ...base.slots.scroll, ...(parsed.slots?.scroll || {}) },
      },
      intro: introMerged,
    };
  } catch {
    try {
      if (localStorage.getItem(SFX_INTRO_FLAG_KEY) === '0') {
        base.intro.mode = 'off';
        base.intro.splashEnabled = false;
      }
    } catch {
      // Ignore storage errors.
    }
    return base;
  }
}

export function saveSfxSettings(next) {
  if (typeof window === 'undefined') return next;
  const mode = normalizeIntroMode(next?.intro, null);
  const normalized = {
    ...next,
    intro: {
      ...DEFAULT_SFX_PREFS.intro,
      ...(next?.intro || {}),
      mode,
      splashEnabled: mode !== 'off',
    },
  };
  try {
    localStorage.setItem(SFX_PREFS_KEY, JSON.stringify(normalized));
    localStorage.setItem(SFX_INTRO_FLAG_KEY, mode === 'off' ? '0' : '1');
  } catch {
    // Ignore storage errors.
  }
  try {
    window.dispatchEvent(new CustomEvent(SFX_PREFS_CHANGED_EVENT, { detail: normalized }));
  } catch {
    // Ignore event dispatch errors.
  }
  return normalized;
}

export function hasSeenIntro() {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(SFX_INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SFX_INTRO_SEEN_KEY, '1');
  } catch {
    // Ignore storage errors.
  }
}

export function isIntroSplashEnabled() {
  return getSfxSettings().intro.mode !== 'off';
}

export function shouldPlayIntroOnLoad() {
  const mode = getSfxSettings().intro.mode;
  if (mode === 'off') return false;
  if (mode === 'always') return true;
  return !hasSeenIntro();
}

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

async function decodeIntoCache(cache, key, arrayBuffer) {
  const ctx = getAudioContext();
  if (!ctx) return null;
  try {
    // Clone buffer because decodeAudioData detaches the original.
    const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
    cache.set(key, decoded);
    return decoded;
  } catch {
    return null;
  }
}

async function loadDefaultBuffer(key) {
  if (defaultBuffers.has(key)) return;
  try {
    const res = await fetch(SOUND_PATHS[key]);
    if (!res.ok) return;
    const arr = await res.arrayBuffer();
    await decodeIntoCache(defaultBuffers, key, arr);
  } catch {
    // Fallback HTMLAudio handles default sounds if decode fails.
  }
}

async function loadCustomBufferFromDB(key) {
  try {
    const db = await getDB();
    const record = await db.get('settings', `sfx_custom_${key}`);
    if (!record || !record.buffer) return;
    await decodeIntoCache(customBuffers, key, record.buffer);
    if (record.mimeType) {
      const oldUrl = customBlobUrls.get(key);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      customBlobUrls.set(key, URL.createObjectURL(new Blob([record.buffer], { type: record.mimeType })));
    }
  } catch {
    // Ignore IndexedDB read errors.
  }
}

export function preloadUiSounds() {
  if (loadingStarted || typeof window === 'undefined') return;
  loadingStarted = true;
  Object.keys(SOUND_PATHS).forEach((key) => {
    loadDefaultBuffer(key);
    loadCustomBufferFromDB(key);
  });
}

export function unlockUiSounds() {
  preloadUiSounds();
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export async function setCustomSlotSound(slot, file) {
  if (!['open', 'close', 'scroll'].includes(slot) || !file) {
    throw new Error('Invalid sound slot or file.');
  }
  const maxBytes = 5 * 1024 * 1024; // 5 MB safety limit
  if (file.size > maxBytes) {
    throw new Error('Audio file must be smaller than 5 MB.');
  }

  const buffer = await file.arrayBuffer();
  const mimeType = file.type || 'audio/mpeg';

  // Ensure it actually decodes as audio (in case a bad file is picked)
  const ctx = getAudioContext();
  if (ctx) {
    const decoded = await decodeIntoCache(customBuffers, slot, buffer);
    if (!decoded) {
      throw new Error('Could not decode this audio file. Try a WAV, MP3, or OGG file.');
    }
  }

  const db = await getDB();
  await db.put('settings', {
    key: `sfx_custom_${slot}`,
    name: file.name,
    mimeType,
    buffer,
    updatedAt: new Date().toISOString(),
  });

  const oldUrl = customBlobUrls.get(slot);
  if (oldUrl) URL.revokeObjectURL(oldUrl);
  customBlobUrls.set(slot, URL.createObjectURL(new Blob([buffer], { type: mimeType })));

  const current = getSfxSettings();
  const updated = {
    ...current,
    slots: {
      ...current.slots,
      [slot]: {
        ...current.slots[slot],
        mode: 'custom',
        preset: 'custom',
        customName: file.name,
      },
    },
  };
  return saveSfxSettings(updated);
}

export async function clearCustomSlotSound(slot) {
  if (!['open', 'close', 'scroll'].includes(slot)) return getSfxSettings();
  customBuffers.delete(slot);
  const oldUrl = customBlobUrls.get(slot);
  if (oldUrl) {
    URL.revokeObjectURL(oldUrl);
    customBlobUrls.delete(slot);
  }
  try {
    const db = await getDB();
    await db.delete('settings', `sfx_custom_${slot}`);
  } catch {
    // Ignore delete errors.
  }

  const current = getSfxSettings();
  const updated = {
    ...current,
    slots: {
      ...current.slots,
      [slot]: {
        ...DEFAULT_SFX_PREFS.slots[slot],
        volume: current.slots[slot].volume,
      },
    },
  };
  return saveSfxSettings(updated);
}

export async function resetAllSfxSettings() {
  for (const slot of ['open', 'close', 'scroll']) {
    customBuffers.delete(slot);
    const oldUrl = customBlobUrls.get(slot);
    if (oldUrl) {
      URL.revokeObjectURL(oldUrl);
      customBlobUrls.delete(slot);
    }
    try {
      const db = await getDB();
      await db.delete('settings', `sfx_custom_${slot}`);
    } catch {
      // Ignore delete errors.
    }
  }
  const current = getSfxSettings();
  const next = cloneDefaults();
  // Preserve explicit Intro Off preference when resetting SFX sounds.
  if (current.intro.mode === 'off') {
    next.intro.mode = 'off';
    next.intro.splashEnabled = false;
  }
  return saveSfxSettings(next);
}

function playSynthPreset(slot, preset, volume) {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  const v = Math.max(0.001, Math.min(1, volume));

  if (preset === 'chime') {
    osc.type = 'sine';
    const fStart = slot === 'open' ? 520 : slot === 'close' ? 420 : 660;
    const fEnd = slot === 'open' ? 780 : slot === 'close' ? 280 : 700;
    const dur = slot === 'scroll' ? 0.08 : 0.19;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(v * 0.45, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  } else if (preset === 'click') {
    osc.type = 'triangle';
    const fStart = slot === 'open' ? 920 : slot === 'close' ? 520 : 1200;
    const fEnd = slot === 'open' ? 480 : slot === 'close' ? 260 : 650;
    const dur = slot === 'scroll' ? 0.035 : 0.055;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
    gain.gain.setValueAtTime(v * 0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  } else if (preset === 'pop') {
    osc.type = 'sine';
    const fStart = slot === 'open' ? 280 : slot === 'close' ? 440 : 500;
    const fEnd = slot === 'open' ? 540 : slot === 'close' ? 190 : 380;
    const dur = slot === 'scroll' ? 0.05 : 0.095;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(v * 0.55, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.015);
  }
}

function playBuffer(buffer, volume) {
  const ctx = getAudioContext();
  if (!ctx || !buffer) return false;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  try {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    gain.gain.value = Math.min(1, Math.max(0, volume));
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(0);
    return true;
  } catch {
    return false;
  }
}

function playFallbackAudio(url, volume) {
  try {
    const el = new Audio(url);
    el.volume = Math.min(1, Math.max(0, volume));
    el.play().catch(() => {});
  } catch {
    // Ignore autoplay errors.
  }
}

function playSound(key, ignoreCooldown = false) {
  if (typeof window === 'undefined') return;
  const prefs = getSfxSettings();
  if (!prefs.enabled && !ignoreCooldown) return;

  const slotCfg = prefs.slots?.[key] || DEFAULT_SFX_PREFS.slots[key];
  if (!slotCfg || slotCfg.mode === 'mute' || slotCfg.preset === 'mute') return;

  const finalVolume = Math.min(1, Math.max(0, (slotCfg.volume ?? 0.3) * (ignoreCooldown ? 1 : prefs.masterVolume ?? 1)));
  if (finalVolume <= 0) return;

  if (!ignoreCooldown) {
    const now = performance.now();
    if (now - (lastPlayedAt[key] || 0) < MIN_INTERVAL_MS[key]) return;
    lastPlayedAt[key] = now;
  }

  unlockUiSounds();

  // 1) Synthesized preset
  if (slotCfg.mode === 'preset' && ['chime', 'click', 'pop'].includes(slotCfg.preset)) {
    playSynthPreset(key, slotCfg.preset, finalVolume);
    return;
  }

  // 2) Custom uploaded file
  if (slotCfg.mode === 'custom') {
    if (playBuffer(customBuffers.get(key), finalVolume)) return;
    const blobUrl = customBlobUrls.get(key);
    if (blobUrl) {
      playFallbackAudio(blobUrl, finalVolume);
      return;
    }
    // Load asynchronously from DB if not yet cached
    loadCustomBufferFromDB(key).then(() => {
      playBuffer(customBuffers.get(key), finalVolume);
    });
    return;
  }

  // 3) Default PS2 / PS5 audio file
  if (playBuffer(defaultBuffers.get(key), finalVolume)) return;
  playFallbackAudio(SOUND_PATHS[key], finalVolume);
}

export const playOpenSound = () => playSound('open', false);
export const playCloseSound = () => playSound('close', false);
export const playScrollSound = () => playSound('scroll', false);
export const previewSfx = (slot) => playSound(slot, true);
