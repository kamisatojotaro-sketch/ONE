import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Play, Plus, Loader2, X, Music, Key, ExternalLink, ListPlus, ListMusic } from 'lucide-react';
import { getYoutubeKey, searchYoutubeMusic, extractYoutubePlaylistId, fetchYoutubePlaylistItems } from '../../api/youtube';
import { parseMusicLink } from '../../utils/musicEmbeds';
import { usePlayer, resolvePlayableTrack } from '../../context/PlayerContext';
import { useFeedback } from '../../context/FeedbackContext';
import { findDuplicateInList } from '../../utils/trackDedupe';
import CoverImage from '../shared/CoverImage';

export function QuickPlayBar({ tracks = [], onSaveTrack, onClose }) {
  const { playTrack, addToQueue, currentTrack } = usePlayer();
  const { toast } = useFeedback();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [loadingYtPlaylist, setLoadingYtPlaylist] = useState(false);
  const [searchError, setSearchError] = useState('');
  const hasYtKey = Boolean(getYoutubeKey());

  const pastedPlaylistId = useMemo(() => extractYoutubePlaylistId(query), [query]);

  const parsedLink = useMemo(() => {
    if (pastedPlaylistId) return null;
    const q = query.trim();
    if (!/^https?:\/\//i.test(q) && !/^(music\.youtube\.com|www\.youtube\.com|youtu\.be|youtube\.com)\//i.test(q)) {
      return null;
    }
    return parseMusicLink(q);
  }, [query, pastedPlaylistId]);

  const playablePlaylists = useMemo(() => {
    const map = new Map();
    tracks.forEach((t) => {
      const name = (t.playlist || '').trim();
      if (!name) return;
      const resolved = resolvePlayableTrack(t);
      if (!resolved) return;
      const list = map.get(name) || [];
      list.push(resolved);
      map.set(name, list);
    });
    return Array.from(map.entries())
      .map(([name, items]) => ({ name, items }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tracks]);

  const playableLibrary = useMemo(() => {
    return tracks.map(resolvePlayableTrack).filter(Boolean).slice(0, 12);
  }, [tracks]);

  useEffect(() => {
    if (!hasYtKey || parsedLink || pastedPlaylistId) {
      setResults([]);
      setSearchError('');
      return undefined;
    }
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchError('');
      try {
        const items = await searchYoutubeMusic(trimmed, { maxResults: 8, signal: controller.signal });
        setResults(items);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setResults([]);
        setSearchError(err?.message || 'YouTube search failed.');
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 450);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, hasYtKey, parsedLink, pastedPlaylistId]);

  const handlePlayPastedPlaylist = async () => {
    if (!pastedPlaylistId) return;
    if (!hasYtKey) {
      toast('Add a free YouTube API key in Settings to play YouTube playlist URLs.', 'info');
      return;
    }
    setLoadingYtPlaylist(true);
    setSearchError('');
    try {
      const items = await fetchYoutubePlaylistItems(pastedPlaylistId, { maxTracks: 200 });
      const playable = items.map(resolvePlayableTrack).filter(Boolean);
      if (playable.length === 0) {
        setSearchError('No playable tracks found in this playlist.');
        return;
      }
      playTrack(playable[0], playable);
      toast(`Playing playlist (${playable.length} tracks) in mini player!`);
    } catch (err) {
      setSearchError(err?.message || 'Could not load YouTube playlist.');
    } finally {
      setLoadingYtPlaylist(false);
    }
  };

  const handlePlaySavedPlaylist = (pl) => {
    if (!pl?.items?.length) return;
    playTrack(pl.items[0], pl.items);
    toast(`Playing "${pl.name}" (${pl.items.length} tracks)!`);
  };

  const handlePlayPastedLink = () => {
    if (!parsedLink || parsedLink.kind !== 'youtube' || !parsedLink.id) return;
    playTrack({
      id: `yt-${parsedLink.id}`,
      videoId: parsedLink.id,
      title: 'YouTube Track',
      artist: 'YT Music Embed',
      coverUrl: `https://i.ytimg.com/vi/${parsedLink.id}/hqdefault.jpg`,
      source: 'youtube',
      externalUrl: parsedLink.openUrl,
    });
    toast('Playing in bottom-left mini player!');
  };

  const handleQueue = async (item) => {
    const res = await addToQueue(item);
    if (res === 'playing') toast(`Playing "${item.title}"`);
    else if (res === 'added') toast(`Added "${item.title}" to queue`);
    else if (res === 'exists') toast('Already in queue', 'info');
  };

  const handleSave = async (item) => {
    if (!onSaveTrack) return;
    if (findDuplicateInList(item, tracks)) {
      toast(`"${item.title}" is already in your library.`, 'info');
      return;
    }
    try {
      const saved = await onSaveTrack({
        title: item.title,
        artist: item.artist,
        album: '',
        coverUrl: item.coverUrl,
        previewUrl: '',
        externalUrl: item.externalUrl,
        genres: [],
        platform: 'youtube_music',
        status: 'listening',
        rating: 0,
        playCount: 1,
        notes: '',
      });
      if (saved?._status === 'duplicate') {
        toast(`"${item.title}" is already in your library.`, 'info');
      } else {
        toast(`Saved "${item.title}" to Music!`);
      }
    } catch {
      toast('Could not save track.', 'error');
    }
  };

  return (
    <div className="mb-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-serif font-semibold text-base text-[var(--text-primary)] leading-tight">
            Play Any Song
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Plays via YouTube Music embed and follows you to Notes in the bottom-left bar.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            data-sfx="close"
            onClick={onClose}
            aria-label="Hide quick play"
            className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Search / Paste YT Link Input */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            hasYtKey
              ? 'Search any song on YouTube Music or paste a link…'
              : 'Paste a YouTube / YT Music link (or add a free YouTube key in Settings to search)…'
          }
          className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
        />
        {searching && (
          <Loader2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 animate-spin text-[var(--accent-primary)]" />
        )}
      </div>

      {/* Zero-key setup hint when no YT key */}
      {!hasYtKey && !parsedLink && !pastedPlaylistId && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Key size={13} className="text-[var(--accent-primary)] shrink-0" />
            Add a free YouTube Data API v3 key to search songs by name and auto-embed tracks.
          </span>
          <Link to="/settings" className="text-[var(--accent-primary)] font-medium hover:underline shrink-0">
            Open Settings →
          </Link>
        </div>
      )}

      {/* Pasted YouTube Playlist URL action */}
      {pastedPlaylistId && (
        <button
          type="button"
          data-sfx="none"
          disabled={loadingYtPlaylist}
          onClick={handlePlayPastedPlaylist}
          className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--accent-primary)]/50 hover:border-[var(--accent-primary)] text-left cursor-pointer transition-colors disabled:opacity-60"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
              <ListMusic size={18} />
            </div>
            <div className="min-w-0">
              <div className="font-serif text-sm font-semibold text-[var(--text-primary)] truncate">
                Play YouTube Playlist in Mini Bar
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">{query.trim()}</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium shrink-0">
            {loadingYtPlaylist ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />}
            {loadingYtPlaylist ? 'Loading…' : 'Play All'}
          </span>
        </button>
      )}

      {/* Pasted YouTube link action */}
      {parsedLink?.kind === 'youtube' && parsedLink.id && (
        <button
          type="button"
          data-sfx="none"
          onClick={handlePlayPastedLink}
          className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--accent-primary)]/50 hover:border-[var(--accent-primary)] text-left cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={`https://i.ytimg.com/vi/${parsedLink.id}/hqdefault.jpg`}
              alt="YouTube thumbnail"
              className="w-12 h-9 rounded-md object-cover shrink-0 bg-black"
            />
            <div className="min-w-0">
              <div className="font-serif text-sm font-semibold text-[var(--text-primary)] truncate">
                Play YouTube Track in Mini Bar
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">{query.trim()}</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium shrink-0">
            <Play size={12} /> Play
          </span>
        </button>
      )}

      {/* Error */}
      {searchError && (
        <div className="text-xs text-red-400 px-1 flex items-center justify-between gap-2">
          <span>{searchError}</span>
          {query.trim() && (
            <a
              href={`https://music.youtube.com/search?q=${encodeURIComponent(query.trim())}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline shrink-0"
            >
              Search YTM <ExternalLink size={11} />
            </a>
          )}
        </div>
      )}

      {/* YouTube search results */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[280px] overflow-y-auto pr-1">
          {results.map((item) => {
            const active = currentTrack?.id === item.id;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors ${
                  active
                    ? 'bg-[var(--accent-primary)]/15 border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/60'
                }`}
              >
                <button
                  type="button"
                  data-sfx="none"
                  onClick={() => playTrack(item, results)}
                  className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-black relative">
                    <CoverImage src={item.coverUrl} alt={item.title} fallbackIcon={Music} fallbackText="" iconSize={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-serif text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">
                      {item.artist}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={() => handleQueue(item)}
                  title="Add to queue"
                  aria-label="Add to queue"
                  className="p-2 sm:p-1.5 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer shrink-0 touch-manipulation"
                >
                  <ListPlus size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(item)}
                  title="Save to Music library"
                  aria-label="Save to Music library"
                  className="p-2 sm:p-1.5 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer shrink-0 touch-manipulation"
                >
                  <Plus size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Playable Saved Playlists strip */}
      {playablePlaylists.length > 0 && results.length === 0 && !parsedLink && !pastedPlaylistId && (
        <div className="space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-medium">
            Play a playlist
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {playablePlaylists.map((pl) => (
              <button
                key={pl.name}
                type="button"
                data-sfx="none"
                onClick={() => handlePlaySavedPlaylist(pl)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--accent-primary)]/12 border border-[var(--accent-primary)]/35 text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white cursor-pointer transition-colors touch-manipulation"
              >
                <ListMusic size={12} />
                <span>{pl.name}</span>
                <span className="text-[10px] font-mono opacity-75">({pl.items.length})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick strip of playable saved tracks */}
      {playableLibrary.length > 0 && results.length === 0 && !parsedLink && !pastedPlaylistId && (
        <div className="space-y-1.5">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-medium">
            Play from your library
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            {playableLibrary.map((t) => {
              const active = currentTrack?.id === t.id;
              return (
                <div
                  key={t.id}
                  className={`inline-flex items-center rounded-full text-xs whitespace-nowrap shrink-0 border overflow-hidden ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => playTrack(t, playableLibrary)}
                    className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <Play size={10} /> {t.title}
                    <span className="text-[9px] opacity-75 uppercase">
                      {t.source === 'youtube' ? 'YT' : t.source === 'local' ? 'Local' : '30s'}
                    </span>
                  </button>
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => handleQueue(t)}
                    title={`Queue "${t.title}"`}
                    aria-label={`Queue ${t.title}`}
                    className={`pr-2.5 pl-1 py-1 border-l cursor-pointer ${
                      active
                        ? 'border-white/25 hover:bg-white/10'
                        : 'border-[var(--border-subtle)] hover:text-[var(--accent-primary)]'
                    }`}
                  >
                    <ListPlus size={11} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
