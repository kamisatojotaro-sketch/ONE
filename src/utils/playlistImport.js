// Multi-format client-side playlist parser for:
// - Spotify (CSV export e.g. Exportify, JSON privacy export)
// - YouTube Music / Google Takeout (CSV with Video Id)
// - iTunes / Apple Music (Library XML plist, Tab-Separated .txt export)
// - M3U / M3U8 / Plain text ("Artist - Title" or URLs)

import { parseMusicLink } from './musicEmbeds.js';

function parseDelimited(text, delimiter = ',') {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
  }
  return rows;
}

function spotifyUriToUrl(uri) {
  if (!uri) return '';
  const m = /^spotify:(track|album|playlist|episode):([A-Za-z0-9]+)$/i.exec(uri.trim());
  if (m) return `https://open.spotify.com/${m[1].toLowerCase()}/${m[2]}`;
  if (/^https?:\/\/open\.spotify\.com\//i.test(uri.trim())) return uri.trim();
  return '';
}

function headerIndex(headers, candidates) {
  const lower = headers.map((h) => h.replace(/^\uFEFF/, '').trim().toLowerCase());
  for (const c of candidates) {
    const idx = lower.indexOf(c.toLowerCase());
    if (idx >= 0) return idx;
  }
  for (const c of candidates) {
    const idx = lower.findIndex((h) => h.includes(c.toLowerCase()));
    if (idx >= 0) return idx;
  }
  return -1;
}

function parseItunesXml(text) {
  if (typeof DOMParser === 'undefined') {
    throw new Error('XML parsing requires a browser environment.');
  }
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('Invalid iTunes XML file.');
  }

  const readDict = (dictEl) => {
    const obj = {};
    const children = Array.from(dictEl.children);
    for (let i = 0; i < children.length - 1; i += 2) {
      if (children[i].tagName !== 'key') continue;
      const key = children[i].textContent || '';
      const valEl = children[i + 1];
      if (!valEl) continue;
      if (valEl.tagName === 'integer' || valEl.tagName === 'real') obj[key] = Number(valEl.textContent) || 0;
      else if (valEl.tagName === 'true') obj[key] = true;
      else if (valEl.tagName === 'false') obj[key] = false;
      else obj[key] = valEl.textContent || '';
    }
    return obj;
  };

  // Find Tracks dict inside root plist dict
  const rootDict = doc.querySelector('plist > dict');
  if (!rootDict) throw new Error('Could not find plist Tracks dictionary.');
  const rootChildren = Array.from(rootDict.children);
  let tracksDict = null;
  let playlistName = '';

  for (let i = 0; i < rootChildren.length - 1; i += 2) {
    const k = rootChildren[i].textContent;
    if (k === 'Tracks' && rootChildren[i + 1].tagName === 'dict') {
      tracksDict = rootChildren[i + 1];
    }
    if (k === 'Playlists' && rootChildren[i + 1].tagName === 'array') {
      const firstPl = rootChildren[i + 1].querySelector('dict');
      if (firstPl) {
        const plObj = readDict(firstPl);
        if (plObj.Name && plObj.Name !== 'Library') playlistName = plObj.Name;
      }
    }
  }

  if (!tracksDict) return { formatLabel: 'iTunes / Apple Music XML', playlistName, tracks: [] };

  const tracks = [];
  const tChildren = Array.from(tracksDict.children);
  for (let i = 0; i < tChildren.length - 1; i += 2) {
    if (tChildren[i + 1].tagName !== 'dict') continue;
    const item = readDict(tChildren[i + 1]);
    const title = String(item.Name || '').trim();
    if (!title) continue;
    const rating100 = Number(item.Rating || item['Album Rating'] || 0);
    tracks.push({
      title,
      artist: String(item.Artist || item['Album Artist'] || 'Unknown Artist').trim(),
      album: String(item.Album || '').trim(),
      genres: item.Genre ? [String(item.Genre).trim()] : [],
      playCount: Number(item['Play Count'] || 0),
      rating: rating100 > 0 ? Math.round((rating100 / 10) * 2) / 2 : 0,
      platform: 'apple_music',
      externalUrl: '',
      coverUrl: '',
    });
  }

  return { formatLabel: 'iTunes / Apple Music XML', playlistName, tracks };
}

function parseSpotifyJson(json) {
  let rawItems = [];
  let playlistName = '';

  if (Array.isArray(json?.playlists) && json.playlists.length > 0) {
    playlistName = json.playlists.length === 1 ? (json.playlists[0].name || '') : '';
    json.playlists.forEach((pl) => {
      const plName = pl.name || '';
      (pl.items || []).forEach((entry) => {
        if (entry?.track) rawItems.push({ ...entry.track, _playlist: plName });
      });
    });
  } else if (Array.isArray(json?.tracks)) {
    rawItems = json.tracks;
  } else if (Array.isArray(json)) {
    rawItems = json;
  }

  const tracks = rawItems
    .map((item) => {
      const title = (item.trackName || item.track || item.name || item.title || '').trim();
      const artist = (item.artistName || item.artist || item.artists?.[0]?.name || '').trim();
      if (!title) return null;
      const uri = item.trackUri || item.uri || '';
      return {
        title,
        artist: artist || 'Unknown Artist',
        album: (item.albumName || item.album || '').trim(),
        genres: Array.isArray(item.genres) ? item.genres : [],
        externalUrl: spotifyUriToUrl(uri) || item.externalUrl || '',
        coverUrl: item.coverUrl || '',
        playCount: Number(item.playCount || 0),
        rating: Number(item.rating || 0),
        platform: 'spotify',
        playlist: item._playlist || '',
      };
    })
    .filter(Boolean);

  return { formatLabel: 'Spotify JSON', playlistName, tracks };
}

function parseTableRows(rows, isTsv) {
  if (rows.length < 2) return null;
  const headers = rows[0];

  const titleIdx = headerIndex(headers, ['track name', 'song title', 'video title', 'title', 'name']);
  const artistIdx = headerIndex(headers, ['artist name(s)', 'artist name 1', 'artist name', 'artist']);
  const albumIdx = headerIndex(headers, ['album name', 'album title', 'album']);
  const genreIdx = headerIndex(headers, ['genres', 'genre']);
  const uriIdx = headerIndex(headers, ['track uri', 'spotify uri', 'uri', 'track url']);
  const videoIdIdx = headerIndex(headers, ['video id', 'youtube id']);
  const playsIdx = headerIndex(headers, ['plays', 'play count']);
  const ratingIdx = headerIndex(headers, ['my rating', 'rating']);

  if (titleIdx < 0) return null;

  const isYtTakeout = videoIdIdx >= 0;
  const isSpotify = uriIdx >= 0 || headers.some((h) => /spotify|track uri|artist name\(s\)/i.test(h));
  const isItunesTxt = isTsv && headers.some((h) => /composer|album artist|my rating|plays/i.test(h));

  const formatLabel = isYtTakeout
    ? 'YouTube Music CSV'
    : isSpotify
      ? 'Spotify CSV'
      : isItunesTxt
        ? 'iTunes Playlist TXT'
        : isTsv
          ? 'Tab-Separated Playlist'
          : 'CSV Playlist';

  const platform = isYtTakeout ? 'youtube_music' : isSpotify ? 'spotify' : isItunesTxt ? 'apple_music' : 'other';

  const tracks = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const title = (r[titleIdx] || '').trim();
    if (!title) continue;

    const videoId = videoIdIdx >= 0 ? (r[videoIdIdx] || '').trim() : '';
    const uri = uriIdx >= 0 ? (r[uriIdx] || '').trim() : '';
    const externalUrl = videoId
      ? `https://music.youtube.com/watch?v=${videoId}`
      : spotifyUriToUrl(uri);
    const coverUrl = videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : '';
    const rawGenres = genreIdx >= 0 ? (r[genreIdx] || '') : '';
    const genres = rawGenres
      .split(/[,;/]/)
      .map((g) => g.trim())
      .filter(Boolean)
      .slice(0, 4);
    const rawRating = ratingIdx >= 0 ? Number(r[ratingIdx] || 0) : 0;
    const rating = rawRating > 10 ? Math.round((rawRating / 10) * 2) / 2 : rawRating;

    tracks.push({
      title,
      artist: (artistIdx >= 0 ? (r[artistIdx] || '') : '').replace(/;\s*/g, ', ').trim() || 'Unknown Artist',
      album: albumIdx >= 0 ? (r[albumIdx] || '').trim() : '',
      genres,
      externalUrl,
      coverUrl,
      playCount: playsIdx >= 0 ? (parseInt(r[playsIdx], 10) || 0) : 0,
      rating: Math.min(10, Math.max(0, rating || 0)),
      platform,
    });
  }

  return { formatLabel, playlistName: '', tracks };
}

function parsePlainOrM3u(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const tracks = [];
  let pendingExtinf = false;

  for (const line of lines) {
    if (line.startsWith('#EXTINF')) {
      const label = line.split(',').slice(1).join(',').trim();
      if (!label) continue;
      const [artist, ...rest] = label.split(/\s+[-–—]\s+/);
      tracks.push({
        title: rest.length > 0 ? rest.join(' - ').trim() : label,
        artist: rest.length > 0 ? artist.trim() : 'Unknown Artist',
        album: '',
        genres: [],
        externalUrl: '',
        coverUrl: '',
        playCount: 0,
        rating: 0,
        platform: 'other',
      });
      pendingExtinf = true;
      continue;
    }
    if (line.startsWith('#')) continue;

    if (pendingExtinf) {
      pendingExtinf = false;
      if (/^https?:\/\//i.test(line)) {
        const info = parseMusicLink(line);
        if (info && tracks.length > 0) {
          const prev = tracks[tracks.length - 1];
          prev.externalUrl = info.openUrl;
          prev.platform = info.platform || prev.platform;
          if (info.kind === 'youtube') prev.coverUrl = `https://i.ytimg.com/vi/${info.id}/hqdefault.jpg`;
        }
      }
      // Always skip the file path line belonging to the preceding #EXTINF entry
      continue;
    }

    if (/^https?:\/\//i.test(line)) {
      const info = parseMusicLink(line);
      if (info) {
        tracks.push({
          title: info.kind === 'youtube' ? `YouTube Track (${info.id})` : info.label,
          artist: info.platform === 'spotify' ? 'Spotify' : info.platform === 'youtube_music' ? 'YouTube Music' : 'External',
          album: '',
          genres: [],
          externalUrl: info.openUrl,
          coverUrl: info.kind === 'youtube' ? `https://i.ytimg.com/vi/${info.id}/hqdefault.jpg` : '',
          playCount: 0,
          rating: 0,
          platform: info.platform || 'other',
        });
      }
      continue;
    }

    const parts = line.split(/\s+[-–—]\s+/);
    tracks.push({
      title: parts.length > 1 ? parts.slice(1).join(' - ').trim() : line,
      artist: parts.length > 1 ? parts[0].trim() : 'Unknown Artist',
      album: '',
      genres: [],
      externalUrl: '',
      coverUrl: '',
      playCount: 0,
      rating: 0,
      platform: 'other',
    });
  }

  return { formatLabel: text.includes('#EXTM3U') ? 'M3U Playlist' : 'Text List', playlistName: '', tracks };
}

export function parsePlaylistContent(text, filename = '') {
  const clean = (text || '').replace(/^\uFEFF/, '').trim();
  if (!clean) throw new Error('The file is empty.');
  const ext = (filename.split('.').pop() || '').toLowerCase();
  const baseName = filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();

  let result = null;
  if (ext === 'xml' || clean.startsWith('<?xml') || clean.includes('<plist')) {
    result = parseItunesXml(clean);
  } else if (ext === 'json' || clean.startsWith('{') || clean.startsWith('[')) {
    result = parseSpotifyJson(JSON.parse(clean));
  } else {
    const firstLine = clean.split(/\r?\n/)[0] || '';
    const isTsv = ext === 'tsv' || (firstLine.includes('\t') && firstLine.split('\t').length >= 3);
    if (isTsv) {
      result = parseTableRows(parseDelimited(clean, '\t'), true);
    } else if (ext === 'csv' || (firstLine.includes(',') && /title|name|artist|video id/i.test(firstLine))) {
      result = parseTableRows(parseDelimited(clean, ','), false);
    }
    if (!result) {
      result = parsePlainOrM3u(clean);
    }
  }

  if (!result || result.tracks.length === 0) {
    throw new Error('No tracks detected in this file. Check that it is a Spotify CSV/JSON, YouTube Music CSV, iTunes XML/TXT, or M3U list.');
  }

  return {
    ...result,
    playlistName: result.playlistName || baseName || 'Imported Playlist',
  };
}
