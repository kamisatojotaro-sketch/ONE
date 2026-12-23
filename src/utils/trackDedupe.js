// Shared duplicate detection helpers for Music tracks & playlists.
import { parseMusicLink } from './musicEmbeds.js';

export function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .replace(/\s*[\[(](?:official|music video|lyrics?|audio|visualizer|hd|4k|remaster(?:ed)?|feat\.?|ft\.?)[^\])]*[\])]\s*/gi, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function getYoutubeIdFromTrack(track) {
  if (!track) return '';
  if (track.videoId) return String(track.videoId).trim();
  const parsed = parseMusicLink(track.externalUrl);
  return parsed?.kind === 'youtube' && parsed.id ? parsed.id : '';
}

export function getTrackTitleArtistKey(track) {
  const t = normalizeText(track?.title);
  const a = normalizeText(track?.artist);
  if (!t) return '';
  return `${t}|${a}`;
}

export function isDuplicateTrack(a, b) {
  if (!a || !b) return false;
  const ytA = getYoutubeIdFromTrack(a);
  const ytB = getYoutubeIdFromTrack(b);
  if (ytA && ytB && ytA === ytB) return true;
  const keyA = getTrackTitleArtistKey(a);
  const keyB = getTrackTitleArtistKey(b);
  return Boolean(keyA && keyB && keyA === keyB);
}

export function findDuplicateInList(candidate, list = []) {
  return list.find((item) => isDuplicateTrack(candidate, item)) || null;
}

// Keeps the richest copy of each track (prefer higher playCount, rating, local audio, externalUrl, coverUrl).
export function findDuplicateIdsToRemove(tracks = []) {
  const scoreTrack = (t) =>
    (t.hasLocalAudio ? 50 : 0) +
    (t.externalUrl ? 20 : 0) +
    (t.coverUrl ? 10 : 0) +
    (t.notes ? 5 : 0) +
    (Number(t.rating) > 0 ? 5 : 0) +
    (parseInt(t.playCount, 10) || 0);

  const sorted = [...tracks].sort((a, b) => scoreTrack(b) - scoreTrack(a));
  const kept = [];
  const removeIds = [];

  for (const t of sorted) {
    if (kept.some((k) => isDuplicateTrack(k, t))) {
      removeIds.push(t.id);
    } else {
      kept.push(t);
    }
  }
  return removeIds;
}
