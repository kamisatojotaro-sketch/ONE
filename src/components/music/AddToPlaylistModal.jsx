import React, { useState, useEffect, useMemo } from 'react';
import { Search, Check, Plus, Loader2, Music, Globe, Library } from 'lucide-react';
import Modal from '../shared/Modal';
import CoverImage from '../shared/CoverImage';
import { useFeedback } from '../../context/FeedbackContext';
import { getYoutubeKey, searchYoutubeMusic } from '../../api/youtube';
import { searchLyricsOptions } from '../../api/lrclib';
import { findDuplicateInList } from '../../utils/trackDedupe';

export function AddToPlaylistModal({
  isOpen,
  onClose,
  playlistName,
  tracks = [],
  onAssignExisting,
  onAddNewTrack,
}) {
  const { toast } = useFeedback();
  const [tab, setTab] = useState('library'); // 'library' | 'online'
  const [libSearch, setLibSearch] = useState('');
  const [pickedIds, setPickedIds] = useState(() => new Set());
  const [onlineQuery, setOnlineQuery] = useState('');
  const [onlineResults, setOnlineResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [addedKeys, setAddedKeys] = useState(() => new Set());
  const [onlineError, setOnlineError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setTab('library');
      setLibSearch('');
      setPickedIds(new Set());
      setOnlineQuery('');
      setOnlineResults([]);
      setSearching(false);
      setAddedKeys(new Set());
      setOnlineError('');
    }
  }, [isOpen]);

  const availableSongs = useMemo(() => {
    if (!playlistName) return [];
    const q = libSearch.trim().toLowerCase();
    return tracks.filter((t) => {
      if ((t.playlist || '').trim() === playlistName) return false;
      if (!q) return true;
      return (t.title || '').toLowerCase().includes(q) || (t.artist || '').toLowerCase().includes(q);
    });
  }, [tracks, playlistName, libSearch]);

  // Online search: YouTube Data API v3 first (instant playable embeds!), else iTunes + LRCLIB fallback
  useEffect(() => {
    if (!isOpen || tab !== 'online') return undefined;
    const q = onlineQuery.trim();
    if (q.length < 2) {
      setOnlineResults([]);
      setOnlineError('');
      return undefined;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      setOnlineError('');
      try {
        if (getYoutubeKey()) {
          const ytItems = await searchYoutubeMusic(q, { maxResults: 10, signal: controller.signal });
          setOnlineResults(ytItems.map((i) => ({ ...i, key: i.id, kindLabel: 'YT Embed' })));
          return;
        }

        // Zero-key fallback: iTunes then LRCLIB
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=8`,
          { signal: controller.signal }
        );
        let items = [];
        if (res.ok) {
          const data = await res.json();
          items = (data.results || []).map((i) => ({
            key: `it-${i.trackId}`,
            title: i.trackName || '',
            artist: i.artistName || '',
            album: i.collectionName || '',
            coverUrl: i.artworkUrl100 ? i.artworkUrl100.replace('100x100bb', '600x600bb') : '',
            previewUrl: i.previewUrl || '',
            externalUrl: '',
            genres: i.primaryGenreName ? [i.primaryGenreName] : [],
            platform: 'apple_music',
            kindLabel: 'iTunes 30s',
          }));
        }
        if (items.length < 2) {
          const lrc = await searchLyricsOptions(q, controller.signal);
          const seen = new Set(items.map((x) => `${x.title.toLowerCase()}|${x.artist.toLowerCase()}`));
          for (const entry of lrc.slice(0, 6)) {
            const k = `${(entry.trackName || '').toLowerCase()}|${(entry.artistName || '').toLowerCase()}`;
            if (seen.has(k) || !entry.trackName) continue;
            seen.add(k);
            items.push({
              key: `lrc-${entry.id || k}`,
              title: entry.trackName,
              artist: entry.artistName || 'Unknown Artist',
              album: entry.albumName || '',
              coverUrl: '',
              previewUrl: '',
              externalUrl: '',
              genres: [],
              platform: 'youtube_music',
              kindLabel: 'LRCLIB',
            });
          }
        }
        setOnlineResults(items);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setOnlineResults([]);
        setOnlineError(err?.message || 'Search failed.');
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isOpen, tab, onlineQuery]);

  const handleConfirmLibrary = async () => {
    if (pickedIds.size === 0) return;
    await onAssignExisting(Array.from(pickedIds), playlistName);
    onClose();
  };

  const handleAddOnlineItem = async (item) => {
    if (addedKeys.has(item.key)) return;
    const existingDup = findDuplicateInList(item, tracks);
    if (existingDup && (existingDup.playlist || '').trim() === playlistName) {
      setAddedKeys((prev) => new Set(prev).add(item.key));
      toast(`"${item.title}" is already in "${playlistName}".`, 'info');
      return;
    }
    try {
      const res = await onAddNewTrack({
        title: item.title,
        artist: item.artist || 'Unknown Artist',
        album: item.album || '',
        coverUrl: item.coverUrl || '',
        previewUrl: item.previewUrl || '',
        externalUrl: item.externalUrl || '',
        genres: item.genres || [],
        platform: item.platform || 'youtube_music',
        status: 'listening',
        playlist: playlistName,
        rating: 0,
        playCount: 0,
        notes: '',
      });
      setAddedKeys((prev) => new Set(prev).add(item.key));
      if (res?._status === 'duplicate') {
        toast(`"${item.title}" is already in "${playlistName}".`, 'info');
      } else if (res?._status === 'moved_to_playlist') {
        toast(`Moved "${item.title}" into "${playlistName}" (no duplicate created)!`);
      } else {
        toast(`Added "${item.title}" to "${playlistName}"!`);
      }
    } catch (err) {
      toast(err?.message || 'Could not add track.', 'error');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Add Songs to "${playlistName}"`} maxWidth="max-w-lg">
      <div className="space-y-3">
        {/* Mode Switcher */}
        <div className="flex gap-1.5 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] w-fit">
          <button
            type="button"
            onClick={() => setTab('library')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              tab === 'library' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Library size={13} /> From Library
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('online');
              if (!onlineQuery && libSearch.trim()) setOnlineQuery(libSearch.trim());
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              tab === 'online' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Globe size={13} /> Search Online
          </button>
        </div>

        {tab === 'library' ? (
          <>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={libSearch}
                onChange={(e) => setLibSearch(e.target.value)}
                placeholder="Filter songs in your library…"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div className="max-h-72 overflow-y-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] divide-y divide-[var(--border-subtle)]">
              {availableSongs.length > 0 ? availableSongs.map((t) => {
                const checked = pickedIds.has(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setPickedIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(t.id)) next.delete(t.id);
                        else next.add(t.id);
                        return next;
                      });
                    }}
                    className="w-full px-3 py-2 flex items-center gap-3 text-left hover:bg-[var(--bg-elevated)] cursor-pointer transition-colors"
                  >
                    <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      checked ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white' : 'border-[var(--border-default)]'
                    }`}>
                      {checked && <Check size={11} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-sm text-[var(--text-primary)] truncate">{t.title}</div>
                      <div className="text-xs text-[var(--text-muted)] truncate">
                        {t.artist}{t.playlist ? ` · in ${t.playlist}` : ''}
                      </div>
                    </div>
                  </button>
                );
              }) : (
                <div className="py-8 px-4 text-xs text-center text-[var(--text-muted)] space-y-2">
                  <p>Not found in your library.</p>
                  <button
                    type="button"
                    onClick={() => { setOnlineQuery(libSearch.trim()); setTab('online'); }}
                    className="text-[var(--accent-primary)] font-medium hover:underline cursor-pointer"
                  >
                    Search online for &ldquo;{libSearch.trim() || 'new song'}&rdquo; →
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                data-sfx="close"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={pickedIds.size === 0}
                onClick={handleConfirmLibrary}
                className="px-5 py-2 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer disabled:opacity-50"
              >
                Add {pickedIds.size || ''} Song{pickedIds.size === 1 ? '' : 's'}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={onlineQuery}
                onChange={(e) => setOnlineQuery(e.target.value)}
                placeholder={getYoutubeKey() ? 'Search YouTube Music to add straight to playlist…' : 'Search iTunes / LRCLIB to add to playlist…'}
                className="w-full pl-9 pr-9 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
              {searching && (
                <Loader2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[var(--accent-primary)]" />
              )}
            </div>

            {onlineError && <p className="text-xs text-red-400">{onlineError}</p>}

            <div className="max-h-72 overflow-y-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] divide-y divide-[var(--border-subtle)]">
              {onlineResults.length > 0 ? onlineResults.map((item) => {
                const existingDup = findDuplicateInList(item, tracks);
                const alreadyInThisPlaylist = Boolean(existingDup && (existingDup.playlist || '').trim() === playlistName);
                const isAdded = addedKeys.has(item.key) || alreadyInThisPlaylist;
                return (
                  <div key={item.key} className="px-3 py-2 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                      <CoverImage src={item.coverUrl} alt={item.title} fallbackIcon={Music} fallbackText="" iconSize={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-sm text-[var(--text-primary)] truncate">{item.title}</div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {item.artist} · {item.kindLabel}
                        {existingDup && !alreadyInThisPlaylist ? ' · in library' : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isAdded}
                      onClick={() => handleAddOnlineItem(item)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 cursor-pointer transition-colors touch-manipulation ${
                        isAdded
                          ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] cursor-default'
                          : 'bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white'
                      }`}
                    >
                      {isAdded ? <><Check size={12} /> {alreadyInThisPlaylist ? 'In List' : 'Added'}</> : <><Plus size={12} /> {existingDup ? 'Move' : 'Add'}</>}
                    </button>
                  </div>
                );
              }) : (
                <div className="py-10 text-xs text-center text-[var(--text-muted)]">
                  {onlineQuery.trim().length >= 2 && !searching
                    ? 'No matches found.'
                    : 'Type any song or artist name to add it directly into this playlist.'}
                </div>
              )}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                data-sfx="close"
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] text-xs text-[var(--text-primary)] cursor-pointer"
              >
                Done
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
