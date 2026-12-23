// Stores optional user-uploaded full audio files inside the existing IndexedDB
// 'settings' store (no DB version bump required). Files stay strictly local on device.
import { getDB } from '../db';

export const MAX_LOCAL_AUDIO_BYTES = 40 * 1024 * 1024; // 40 MB safety cap
const KEY_PREFIX = 'music_local_';
const AUDIO_EXT_RE = /\.(mp3|m4a|wav|ogg|opus|flac|aac|webm)$/i;

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function guessMimeType(file) {
  if (file?.type && file.type.startsWith('audio/')) return file.type;
  const name = (file?.name || '').toLowerCase();
  if (name.endsWith('.mp3')) return 'audio/mpeg';
  if (name.endsWith('.m4a') || name.endsWith('.aac')) return 'audio/mp4';
  if (name.endsWith('.wav')) return 'audio/wav';
  if (name.endsWith('.ogg') || name.endsWith('.opus')) return 'audio/ogg';
  if (name.endsWith('.flac')) return 'audio/flac';
  if (name.endsWith('.webm')) return 'audio/webm';
  return 'audio/mpeg';
}

export function validateLocalAudioFile(file) {
  if (!file) return 'No file selected.';
  const isAudio = (file.type && file.type.startsWith('audio/')) || AUDIO_EXT_RE.test(file.name || '');
  if (!isAudio) return 'Pick an audio file (.mp3, .m4a, .wav, .ogg, .flac, or .aac).';
  if (file.size > MAX_LOCAL_AUDIO_BYTES) {
    return `File must be smaller than ${Math.round(MAX_LOCAL_AUDIO_BYTES / (1024 * 1024))} MB.`;
  }
  return null;
}

export async function saveLocalAudio(trackId, file) {
  const err = validateLocalAudioFile(file);
  if (err) throw new Error(err);

  const buffer = await file.arrayBuffer();
  const mimeType = guessMimeType(file);
  const meta = {
    name: file.name,
    mimeType,
    size: file.size,
    updatedAt: new Date().toISOString(),
  };

  const db = await getDB();
  await db.put('settings', {
    key: `${KEY_PREFIX}${trackId}`,
    ...meta,
    buffer,
  });

  return meta;
}

export async function getLocalAudioUrl(trackId) {
  if (!trackId) return null;
  try {
    const db = await getDB();
    const record = await db.get('settings', `${KEY_PREFIX}${trackId}`);
    if (!record || !record.buffer) return null;
    const blob = new Blob([record.buffer], { type: record.mimeType || 'audio/mpeg' });
    return {
      url: URL.createObjectURL(blob),
      name: record.name || 'Local audio',
      size: record.size || record.buffer.byteLength || 0,
      mimeType: record.mimeType || 'audio/mpeg',
    };
  } catch (err) {
    console.error('Failed to read local audio:', err);
    return null;
  }
}

export async function deleteLocalAudio(trackId) {
  if (!trackId) return;
  try {
    const db = await getDB();
    await db.delete('settings', `${KEY_PREFIX}${trackId}`);
  } catch {
    // Ignore cleanup errors.
  }
}
