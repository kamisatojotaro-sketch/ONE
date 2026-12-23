// Free zero-key Artist Search & Discography helper powered by iTunes Search/Lookup API (CORS: *).

const artistSearchCache = new Map();
const artistAlbumsCache = new Map();
const albumTracksCache = new Map();

export function upgradeArtwork(url, size = 600) {
  if (!url || typeof url !== 'string') return '';
  return url.replace(/\/\d+x\d+bb\./i, `/${size}x${size}bb.`);
}

export function normalizeName(str) {
  return (str || '')
    .toLowerCase()
    .replace(/\s*[\[(].*?[\])]\s*/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function stripFeaturedArtists(rawName) {
  if (!rawName || typeof rawName !== 'string') return '';
  return rawName
    .replace(/\s+(?:feat\.?|ft\.?|featuring)\s+.+$/i, '')
    .replace(/\s*[\[(](?:feat\.?|ft\.?|featuring)\s+[^\])]+[\])]/gi, '')
    .trim();
}

export function formatDurationMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return '';
  const totalSec = Math.round(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function classifyRelease(collection) {
  const name = collection?.collectionName || '';
  const count = Number(collection?.trackCount) || 0;
  if (/\s-\s*Single$/i.test(name) || (count > 0 && count <= 3)) return 'single';
  if (/\s-\s*EP$/i.test(name) || (count >= 4 && count <= 6)) return 'ep';
  return 'album';
}

function cleanReleaseTitle(name) {
  return (name || 'Untitled')
    .replace(/\s*-\s*(?:Single|EP)$/i, '')
    .trim() || 'Untitled';
}

function mapArtist(raw) {
  if (!raw?.artistId || !raw?.artistName) return null;
  return {
    artistId: raw.artistId,
    name: raw.artistName,
    genre: raw.primaryGenreName || '',
    artistLinkUrl: raw.artistLinkUrl || '',
  };
}

function mapAlbum(raw) {
  if (!raw?.collectionId || raw.wrapperType !== 'collection') return null;
  const releaseDate = raw.releaseDate || '';
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 0;
  return {
    collectionId: raw.collectionId,
    artistId: raw.artistId,
    artistName: raw.artistName || '',
    title: cleanReleaseTitle(raw.collectionName),
    rawTitle: raw.collectionName || '',
    coverUrl: upgradeArtwork(raw.artworkUrl100, 600),
    thumbUrl: upgradeArtwork(raw.artworkUrl100, 300),
    releaseDate,
    releaseYear: Number.isFinite(year) && year > 1900 ? year : null,
    trackCount: Number(raw.trackCount) || 0,
    genre: raw.primaryGenreName || '',
    type: classifyRelease(raw), // 'album' | 'ep' | 'single'
    explicit: raw.collectionExplicitness === 'explicit',
    collectionViewUrl: raw.collectionViewUrl || '',
  };
}

export async function searchArtists(query, signal) {
  const clean = stripFeaturedArtists(query);
  if (clean.length < 2) return [];
  const cacheKey = clean.toLowerCase();
  if (artistSearchCache.has(cacheKey)) {
    return artistSearchCache.get(cacheKey);
  }

  const res = await fetch(
    `https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&entity=musicArtist&limit=12`,
    { signal }
  );
  if (!res.ok) throw new Error(`Artist search failed (${res.status})`);
  const data = await res.json();
  const list = (data.results || []).map(mapArtist).filter(Boolean);
  artistSearchCache.set(cacheKey, list);
  return list;
}

export async function fetchArtistAlbums(artistId, signal) {
  if (!artistId) return { artist: null, albums: [] };
  if (artistAlbumsCache.has(artistId)) {
    return artistAlbumsCache.get(artistId);
  }

  const res = await fetch(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(artistId)}&entity=album&limit=200`,
    { signal }
  );
  if (!res.ok) throw new Error(`Failed to load discography (${res.status})`);
  const data = await res.json();
  const items = data.results || [];
  const artistRaw = items.find((r) => r.wrapperType === 'artist');
  const artist = mapArtist(artistRaw);

  const rawAlbums = items.map(mapAlbum).filter(Boolean);
  // Dedupe exact same title + year + trackCount (keeps Deluxe/alternate editions)
  const seen = new Map();
  for (const alb of rawAlbums) {
    const key = `${normalizeName(alb.title)}|${alb.releaseYear || 0}|${alb.trackCount}`;
    const existing = seen.get(key);
    if (!existing || (alb.explicit && !existing.explicit)) {
      seen.set(key, alb);
    }
  }

  const albums = Array.from(seen.values()).sort((a, b) => {
    const ta = a.releaseDate ? Date.parse(a.releaseDate) : 0;
    const tb = b.releaseDate ? Date.parse(b.releaseDate) : 0;
    return tb - ta;
  });

  const payload = { artist, albums };
  artistAlbumsCache.set(artistId, payload);
  return payload;
}

export async function fetchAlbumTracks(collectionId, signal) {
  if (!collectionId) return { album: null, tracks: [] };
  if (albumTracksCache.has(collectionId)) {
    return albumTracksCache.get(collectionId);
  }

  const res = await fetch(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(collectionId)}&entity=song&limit=200`,
    { signal }
  );
  if (!res.ok) throw new Error(`Failed to load album tracks (${res.status})`);
  const data = await res.json();
  const items = data.results || [];
  const albumRaw = items.find((r) => r.wrapperType === 'collection');
  const album = mapAlbum(albumRaw);

  const tracks = items
    .filter((r) => r.wrapperType === 'track' && r.trackName)
    .sort((a, b) => (a.discNumber || 1) - (b.discNumber || 1) || (a.trackNumber || 0) - (b.trackNumber || 0))
    .map((t) => ({
      id: `itunes-${t.trackId}`,
      trackId: t.trackId,
      title: t.trackName,
      artist: t.artistName || album?.artistName || '',
      album: cleanReleaseTitle(t.collectionName || album?.title || ''),
      coverUrl: upgradeArtwork(t.artworkUrl100 || album?.coverUrl, 600),
      previewUrl: t.previewUrl || '',
      durationMs: Number(t.trackTimeMillis) || 0,
      trackNumber: Number(t.trackNumber) || 0,
      discNumber: Number(t.discNumber) || 1,
      genre: t.primaryGenreName || album?.genre || '',
      releaseYear: t.releaseDate ? new Date(t.releaseDate).getFullYear() : album?.releaseYear || null,
      itunesUrl: t.trackViewUrl || '',
      explicit: t.trackExplicitness === 'explicit',
    }));

  const payload = { album, tracks };
  albumTracksCache.set(collectionId, payload);
  return payload;
}

// Smartly resolves an artist name (e.g. clicking "Sub Urban" on "Freak / Thrill Seeker")
// by disambiguating identical artist names via album/track overlap or discography size.
export async function resolveArtistByName(rawName, hintTrack = null, signal) {
  const clean = stripFeaturedArtists(rawName);
  if (!clean) return { artist: null, albums: [], candidates: [] };

  let candidates = await searchArtists(clean, signal);
  if (candidates.length === 0 && /[,&]/.test(clean)) {
    const first = clean.split(/\s*[,&]\s*/)[0]?.trim();
    if (first && first.length >= 2) {
      candidates = await searchArtists(first, signal);
    }
  }
  if (candidates.length === 0) {
    return { artist: null, albums: [], candidates: [] };
  }

  const targetNorm = normalizeName(clean);
  const exact = candidates.filter((c) => normalizeName(c.name) === targetNorm);
  const pool = exact.length > 0 ? exact : candidates;
  const topProbe = pool.slice(0, 3);

  if (topProbe.length === 1) {
    const data = await fetchArtistAlbums(topProbe[0].artistId, signal);
    return {
      artist: data.artist || topProbe[0],
      albums: data.albums,
      candidates: pool,
    };
  }

  const settled = await Promise.allSettled(
    topProbe.map((c) => fetchArtistAlbums(c.artistId, signal))
  );

  const hintAlbum = normalizeName(hintTrack?.album && hintTrack.album.toLowerCase() !== 'single' ? hintTrack.album : '');
  const hintTitle = normalizeName(hintTrack?.title || '');

  let best = null;
  let bestScore = -1;

  settled.forEach((res, idx) => {
    if (res.status !== 'fulfilled') return;
    const albums = res.value.albums || [];
    let score = Math.min(albums.length, 150);
    if (hintAlbum && albums.some((a) => normalizeName(a.title) === hintAlbum || normalizeName(a.title).includes(hintAlbum))) {
      score += 1000;
    }
    if (hintTitle && albums.some((a) => normalizeName(a.title) === hintTitle || normalizeName(a.title).includes(hintTitle))) {
      score += 400;
    }
    if (score > bestScore) {
      bestScore = score;
      best = {
        artist: res.value.artist || topProbe[idx],
        albums,
      };
    }
  });

  if (!best) {
    const fallback = await fetchArtistAlbums(topProbe[0].artistId, signal);
    best = { artist: fallback.artist || topProbe[0], albums: fallback.albums };
  }

  return {
    artist: best.artist,
    albums: best.albums,
    candidates: pool,
  };
}
