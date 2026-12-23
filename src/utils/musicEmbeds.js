// Helpers for parsing YouTube / YouTube Music, Spotify, and SoundCloud URLs
// into safe official HTTPS iframe embeds and Aeri-compatible share URLs.

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const SPOTIFY_ID_RE = /^[A-Za-z0-9]{15,30}$/;

function ensureHttpUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function parseMusicLink(raw) {
  const url = ensureHttpUrl(raw);
  if (!url) return null;

  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '');
  const parts = url.pathname.split('/').filter(Boolean);

  // 1) YouTube / YouTube Music
  if (host === 'youtu.be') {
    const id = parts[0];
    if (YOUTUBE_ID_RE.test(id || '')) {
      return {
        kind: 'youtube',
        platform: 'youtube_music',
        label: 'YouTube Embed',
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        openUrl: `https://music.youtube.com/watch?v=${id}`,
        copyUrl: `https://music.youtube.com/watch?v=${id}`,
      };
    }
  }

  if (host === 'youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
    let id = null;
    if (parts[0] === 'watch') id = url.searchParams.get('v');
    else if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) id = parts[1];

    if (YOUTUBE_ID_RE.test(id || '')) {
      return {
        kind: 'youtube',
        platform: 'youtube_music',
        label: host === 'music.youtube.com' ? 'YouTube Music Embed' : 'YouTube Embed',
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        openUrl: host === 'music.youtube.com'
          ? `https://music.youtube.com/watch?v=${id}`
          : `https://www.youtube.com/watch?v=${id}`,
        copyUrl: `https://music.youtube.com/watch?v=${id}`,
      };
    }
  }

  // 2) Spotify (track / album / playlist / episode)
  if (host === 'open.spotify.com') {
    const cleanParts = parts[0]?.startsWith('intl-') ? parts.slice(1) : parts;
    const isEmbed = cleanParts[0] === 'embed';
    const type = isEmbed ? cleanParts[1] : cleanParts[0];
    const id = isEmbed ? cleanParts[2] : cleanParts[1];
    if (['track', 'album', 'playlist', 'episode'].includes(type) && SPOTIFY_ID_RE.test(id || '')) {
      return {
        kind: 'spotify',
        platform: 'spotify',
        label: `Spotify ${type.charAt(0).toUpperCase() + type.slice(1)} Embed`,
        id,
        spotifyType: type,
        embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
        openUrl: `https://open.spotify.com/${type}/${id}`,
        copyUrl: `https://open.spotify.com/${type}/${id}`,
      };
    }
  }

  // 3) SoundCloud track / playlist URL
  if (host === 'soundcloud.com' || host === 'on.soundcloud.com') {
    const reserved = new Set(['discover', 'stream', 'feed', 'upload', 'search', 'you', 'settings', 'pages']);
    if (parts.length >= 2 && !reserved.has(parts[0].toLowerCase())) {
      const cleanOpen = `https://${host}/${parts.join('/')}`;
      return {
        kind: 'soundcloud',
        platform: 'soundcloud',
        label: 'SoundCloud Embed',
        embedUrl: `https://w.soundcloud.com/player/?url=${encodeURIComponent(cleanOpen)}&color=%236f8f6b&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`,
        openUrl: cleanOpen,
        copyUrl: cleanOpen,
      };
    }
  }

  // Fallback external link (no iframe embed)
  return {
    kind: 'link',
    platform: null,
    label: 'External Link',
    embedUrl: null,
    openUrl: url.toString(),
    copyUrl: url.toString(),
  };
}

export function getEmbedHeight(kind) {
  if (kind === 'spotify') return 152;
  if (kind === 'soundcloud') return 166;
  return 210;
}
