// Optional YouTube Data API v3 helper (uses user's free API key from Settings).
export const YOUTUBE_API_KEY_STORAGE = 'youtube_api_key';

const YT_SEARCH_BASE = 'https://www.googleapis.com/youtube/v3/search';

export function getYoutubeKey() {
  if (typeof window === 'undefined') return '';
  try {
    const personal = (localStorage.getItem(YOUTUBE_API_KEY_STORAGE) || '').trim();
    if (personal) return personal;
  } catch {
    // Ignore storage errors.
  }
  return (import.meta.env?.VITE_YOUTUBE_API_KEY || '').trim();
}

export function isUsingSharedEnvYoutubeKey() {
  if (typeof window === 'undefined') return false;
  try {
    if ((localStorage.getItem(YOUTUBE_API_KEY_STORAGE) || '').trim()) return false;
  } catch {
    // Ignore storage errors.
  }
  return Boolean((import.meta.env?.VITE_YOUTUBE_API_KEY || '').trim());
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function mapSearchItem(item) {
  const videoId = item?.id?.videoId;
  const snippet = item?.snippet;
  if (!videoId || !snippet) return null;
  const title = decodeHtmlEntities(snippet.title || 'Untitled');
  const channel = decodeHtmlEntities(snippet.channelTitle || 'YouTube').replace(/\s*-\s*Topic$/i, '').trim();
  const coverUrl =
    snippet.thumbnails?.high?.url ||
    snippet.thumbnails?.medium?.url ||
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    id: `yt-${videoId}`,
    videoId,
    title,
    artist: channel,
    album: '',
    coverUrl,
    source: 'youtube',
    externalUrl: `https://music.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    platform: 'youtube_music',
  };
}

async function runSearch(key, query, maxResults, categoryId, signal) {
  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    videoEmbeddable: 'true',
    maxResults: String(maxResults),
    q: query,
    key,
  });
  if (categoryId) params.set('videoCategoryId', categoryId);

  const res = await fetch(`${YT_SEARCH_BASE}?${params.toString()}`, { signal });
  if (!res.ok) {
    let message = `YouTube API error (${res.status})`;
    try {
      const errData = await res.json();
      const apiMsg = errData?.error?.message;
      if (apiMsg) message = apiMsg;
    } catch {
      // keep default error
    }
    throw new Error(message);
  }
  const data = await res.json();
  return (data.items || []).map(mapSearchItem).filter(Boolean);
}

export async function searchYoutubeMusic(query, { maxResults = 8, signal, keyOverride } = {}) {
  const key = (keyOverride ?? getYoutubeKey()).trim();
  const clean = (query || '').trim();
  if (!key) throw new Error('No YouTube API key configured in Settings.');
  if (clean.length < 2) return [];

  // Try Music category first (category 10), fall back to all embeddable videos if empty
  const musicResults = await runSearch(key, clean, maxResults, '10', signal);
  if (musicResults.length > 0) return musicResults;
  return runSearch(key, clean, maxResults, '', signal);
}

export async function findFirstYoutubeEmbed(query, signal) {
  const key = getYoutubeKey();
  if (!key) return null;
  const results = await searchYoutubeMusic(query, { maxResults: 3, signal });
  return results[0] || null;
}

export function extractYoutubePlaylistId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (/^(PL|OLAK5uy_|UU|FL|RD)[A-Za-z0-9_-]{8,}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    if (!/youtube\.com$/i.test(url.hostname)) return null;
    const list = url.searchParams.get('list');
    return list && /^[A-Za-z0-9_-]{8,}$/.test(list) ? list : null;
  } catch {
    return null;
  }
}

// Uses playlistItems (1 quota unit per 50 tracks — much cheaper than search!).
export async function fetchYoutubePlaylistItems(playlistId, { maxTracks = 1000, signal } = {}) {
  const key = getYoutubeKey();
  if (!key) throw new Error('Add a YouTube Data API v3 key in Settings first.');
  if (!playlistId) throw new Error('Invalid YouTube playlist URL.');

  const tracks = [];
  let pageToken = '';

  while (tracks.length < maxTracks) {
    const params = new URLSearchParams({
      part: 'snippet',
      maxResults: '50',
      playlistId,
      key,
    });
    if (pageToken) params.set('pageToken', pageToken);

    const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${params.toString()}`, { signal });
    if (!res.ok) {
      let msg = `YouTube API error (${res.status})`;
      try {
        const err = await res.json();
        if (err?.error?.message) msg = err.error.message;
      } catch { /* ignore */ }
      throw new Error(msg);
    }

    const data = await res.json();
    (data.items || []).forEach((item) => {
      const sn = item?.snippet;
      const vid = sn?.resourceId?.videoId;
      if (!vid || sn?.title === 'Deleted video' || sn?.title === 'Private video') return;
      tracks.push({
        title: decodeHtmlEntities(sn.title || 'Untitled'),
        artist: decodeHtmlEntities(sn.videoOwnerChannelTitle || sn.channelTitle || 'YouTube').replace(/\s*-\s*Topic$/i, '').trim(),
        album: '',
        genres: [],
        externalUrl: `https://music.youtube.com/watch?v=${vid}`,
        coverUrl: sn.thumbnails?.high?.url || sn.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
        playCount: 0,
        rating: 0,
        platform: 'youtube_music',
      });
    });

    if (!data.nextPageToken || tracks.length >= maxTracks) break;
    pageToken = data.nextPageToken;
  }

  return tracks.slice(0, maxTracks);
}

export async function testYoutubeKey(rawKey) {
  const key = (rawKey || '').trim();
  if (!key) return { ok: false, error: 'Enter a YouTube API key first.' };
  try {
    const items = await runSearch(key, 'lofi music', 1, '10');
    if (items.length > 0) return { ok: true };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Validation failed.' };
  }
}
