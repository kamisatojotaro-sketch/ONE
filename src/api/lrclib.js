// Free, zero-key synced lyrics lookup via LRCLIB (https://lrclib.net).
// Supports duration-aware matching so Music Video cuts (e.g. 190s) don't drift
// against shorter Album cuts (e.g. 184s).

const LRCLIB_BASE = 'https://lrclib.net/api';
const LRC_LINE_RE = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;

export function parseLrc(lrc) {
  if (!lrc || typeof lrc !== 'string') return [];
  const lines = [];
  lrc.split(/\r?\n/).forEach((raw) => {
    const matches = [...raw.matchAll(LRC_LINE_RE)];
    if (matches.length === 0) return;
    const text = raw.replace(LRC_LINE_RE, '').trim();
    matches.forEach((m) => {
      const mins = parseInt(m[1], 10) || 0;
      const secs = parseInt(m[2], 10) || 0;
      const fracRaw = m[3] || '0';
      const frac = parseInt(fracRaw, 10) / (10 ** fracRaw.length);
      lines.push({
        time: mins * 60 + secs + frac,
        text,
      });
    });
  });
  return lines.sort((a, b) => a.time - b.time);
}

function normalizeResult(item) {
  if (!item) return null;
  const synced = typeof item.syncedLyrics === 'string' && item.syncedLyrics.trim() ? item.syncedLyrics : '';
  const plain = typeof item.plainLyrics === 'string' && item.plainLyrics.trim() ? item.plainLyrics : '';
  if (!synced && !plain && !item.instrumental) return null;
  return {
    id: item.id,
    trackName: item.trackName || '',
    artistName: item.artistName || '',
    albumName: item.albumName || '',
    duration: Number(item.duration) || 0,
    instrumental: Boolean(item.instrumental),
    synced,
    plain,
    parsedLines: synced ? parseLrc(synced) : [],
  };
}

function pickBestCandidate(results, targetDuration, targetTitle) {
  if (!results.length) return null;
  const syncedOnly = results.filter((r) => r.parsedLines.length > 0);
  const pool = syncedOnly.length > 0 ? syncedOnly : results;

  const cleanTitle = (targetTitle || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

  if (targetDuration && targetDuration > 10) {
    // Rank primarily by closest duration so video intros match video LRC timestamps
    const scored = pool.map((r) => {
      const durDiff = r.duration > 0 ? Math.abs(r.duration - targetDuration) : 999;
      const titleMatch = cleanTitle && (r.trackName || '').toLowerCase().includes(cleanTitle) ? 0 : 1;
      const isMusicVideo = /official|music video/i.test(r.trackName) ? 0 : 1;
      // Prefer exact duration (<= 2s diff), break ties by music-video label when track is longer cut
      return { r, score: durDiff * 10 + titleMatch * 3 + (durDiff <= 2 ? isMusicVideo * 0.2 : 0) };
    });
    scored.sort((a, b) => a.score - b.score);
    return scored[0].r;
  }

  return pool[0];
}

export async function fetchLyrics({ title, artist, album, duration }, signal) {
  const cleanTitle = (title || '').trim();
  const cleanArtist = (artist || '').trim();
  const cleanDur = Number.isFinite(duration) && duration > 10 ? Math.round(duration) : 0;
  if (!cleanTitle) return null;

  // 1) If we know exact playback duration, try LRCLIB exact /get with duration first
  if (cleanArtist && cleanDur > 0) {
    try {
      const params = new URLSearchParams({
        track_name: cleanTitle,
        artist_name: cleanArtist,
        duration: String(cleanDur),
      });
      if (album?.trim()) params.set('album_name', album.trim());
      const res = await fetch(`${LRCLIB_BASE}/get?${params.toString()}`, { signal });
      if (res.ok) {
        const data = await res.json();
        const normalized = normalizeResult(data);
        if (normalized && normalized.parsedLines.length > 0 && Math.abs(normalized.duration - cleanDur) <= 2) {
          return normalized;
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') throw err;
    }
  }

  // 2) Search all cuts and pick closest duration match (prioritizes synced)
  const q = [cleanTitle, cleanArtist].filter(Boolean).join(' ');
  const results = await searchLyricsOptions(q, signal);
  const best = pickBestCandidate(results, cleanDur, cleanTitle);
  if (best) return best;

  // 3) Fallback exact match without duration
  if (cleanArtist) {
    try {
      const params = new URLSearchParams({
        track_name: cleanTitle,
        artist_name: cleanArtist,
      });
      const res = await fetch(`${LRCLIB_BASE}/get?${params.toString()}`, { signal });
      if (res.ok) {
        const data = await res.json();
        return normalizeResult(data);
      }
    } catch (err) {
      if (err.name === 'AbortError') throw err;
    }
  }

  return null;
}

export async function searchLyricsOptions(query, signal) {
  const clean = (query || '').trim();
  if (clean.length < 2) return [];
  const res = await fetch(`${LRCLIB_BASE}/search?q=${encodeURIComponent(clean)}`, { signal });
  if (!res.ok) return [];
  const list = await res.json();
  if (!Array.isArray(list)) return [];
  return list.map(normalizeResult).filter(Boolean);
}
