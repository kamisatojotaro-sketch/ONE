// Free, zero-key synced lyrics lookup via LRCLIB (https://lrclib.net).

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
    duration: item.duration || 0,
    instrumental: Boolean(item.instrumental),
    synced,
    plain,
    parsedLines: synced ? parseLrc(synced) : [],
  };
}

export async function fetchLyrics({ title, artist, album }, signal) {
  const cleanTitle = (title || '').trim();
  const cleanArtist = (artist || '').trim();
  if (!cleanTitle) return null;

  // 1) Try exact match first
  if (cleanArtist) {
    try {
      const params = new URLSearchParams({
        track_name: cleanTitle,
        artist_name: cleanArtist,
      });
      if (album?.trim()) params.set('album_name', album.trim());
      const res = await fetch(`${LRCLIB_BASE}/get?${params.toString()}`, { signal });
      if (res.ok) {
        const data = await res.json();
        const normalized = normalizeResult(data);
        if (normalized) return normalized;
      }
    } catch (err) {
      if (err.name === 'AbortError') throw err;
    }
  }

  // 2) Fallback search (prioritize synced lyrics)
  const q = [cleanTitle, cleanArtist].filter(Boolean).join(' ');
  const results = await searchLyricsOptions(q, signal);
  return results.find((r) => r.parsedLines.length > 0) || results[0] || null;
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
