import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X, Search, ArrowLeft, Disc3, Play, Pause, ListPlus, Plus, Check,
  Loader2, Mic2, ExternalLink, Library, Music, WifiOff
} from 'lucide-react';
import CoverImage from '../shared/CoverImage';
import { CustomSelect } from '../shared/CustomSelect';
import { useFeedback } from '../../context/FeedbackContext';
import { usePlayer, resolvePlayableTrack } from '../../context/PlayerContext';
import { findDuplicateInList } from '../../utils/trackDedupe';
import {
  searchArtists,
  fetchArtistAlbums,
  fetchAlbumTracks,
  resolveArtistByName,
  formatDurationMs,
  normalizeName,
  stripFeaturedArtists,
} from '../../api/artists';

const RELEASE_TABS = [
  { id: 'all', label: 'All' },
  { id: 'album', label: 'Albums' },
  { id: 'ep', label: 'EPs' },
  { id: 'single', label: 'Singles' },
  { id: 'library', label: 'In Library' },
];

export function ArtistDiscographyModal({
  isOpen,
  onClose,
  initialArtist = '',
  hintTrack = null,
  tracks = [],
  playlists = [],
  defaultPlaylist = '',
  onAddTrack,
  onAddTracksBulk,
  onOpenLibraryTrack,
}) {
  const { toast } = useFeedback();
  const { playTrack, addToQueue, togglePlay, currentTrack, isPlaying } = usePlayer();

  const [searchText, setSearchText] = useState('');
  const [artistResults, setArtistResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [activeArtist, setActiveArtist] = useState(null); // { artistId?, name, genre?, artistLinkUrl? }
  const [candidates, setCandidates] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loadingArtist, setLoadingArtist] = useState(false);
  const [artistError, setArtistError] = useState('');

  const [releaseFilter, setReleaseFilter] = useState('all');
  const [albumQuery, setAlbumQuery] = useState('');

  const [activeAlbum, setActiveAlbum] = useState(null);
  const [albumTracks, setAlbumTracks] = useState([]);
  const [loadingAlbum, setLoadingAlbum] = useState(false);
  const [albumError, setAlbumError] = useState('');

  const [savePlaylist, setSavePlaylist] = useState('');
  const [savingAlbum, setSavingAlbum] = useState(false);
  const [savingTrackId, setSavingTrackId] = useState(null);

  const bodyScrollRef = useRef(null);

  // Artists already in the user's library (great for instant offline discovery)
  const libraryArtists = useMemo(() => {
    const map = new Map();
    tracks.forEach((t) => {
      const raw = (t.artist || '').trim();
      if (!raw) return;
      const key = normalizeName(stripFeaturedArtists(raw)) || raw.toLowerCase();
      const prev = map.get(key) || { name: stripFeaturedArtists(raw) || raw, count: 0, coverUrl: '' };
      prev.count += 1;
      if (!prev.coverUrl && t.coverUrl) prev.coverUrl = t.coverUrl;
      map.set(key, prev);
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [tracks]);

  // Tracks in the user's library belonging to the currently active artist
  const artistLibraryTracks = useMemo(() => {
    if (!activeArtist?.name) return [];
    const target = normalizeName(stripFeaturedArtists(activeArtist.name));
    if (!target) return [];
    return tracks.filter((t) => {
      const ta = normalizeName(stripFeaturedArtists(t.artist || ''));
      return ta === target || (target.length >= 3 && ta.includes(target));
    });
  }, [tracks, activeArtist?.name]);

  // Reset & optionally resolve initial artist when opened
  useEffect(() => {
    if (!isOpen) return undefined;
    setSavePlaylist(defaultPlaylist || '');
    setReleaseFilter('all');
    setAlbumQuery('');
    setActiveAlbum(null);
    setAlbumTracks([]);
    setAlbumError('');
    setArtistError('');
    setArtistResults([]);

    const cleaned = (initialArtist || '').trim();
    if (!cleaned) {
      setSearchText('');
      setActiveArtist(null);
      setCandidates([]);
      setAlbums([]);
      return undefined;
    }

    const controller = new AbortController();
    setSearchText(stripFeaturedArtists(cleaned) || cleaned);
    setActiveArtist({ name: stripFeaturedArtists(cleaned) || cleaned, genre: '' });
    setAlbums([]);
    setCandidates([]);
    setLoadingArtist(true);

    resolveArtistByName(cleaned, hintTrack, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (res.artist) {
          setActiveArtist(res.artist);
          setAlbums(res.albums || []);
          setCandidates(res.candidates || []);
        } else {
          setArtistError(`Couldn't find "${cleaned}" on iTunes — showing matching tracks from your library.`);
          setAlbums([]);
          setCandidates([]);
        }
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setArtistError(
          !navigator.onLine
            ? 'You are offline — showing saved tracks from your library.'
            : (err?.message || 'Could not load discography right now.')
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingArtist(false);
      });

    return () => controller.abort();
  }, [isOpen, initialArtist, hintTrack, defaultPlaylist]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Debounced live artist search inside the modal
  useEffect(() => {
    if (!isOpen) return undefined;
    const q = searchText.trim();
    // Skip auto-searching when searchText merely reflects the active artist just loaded
    if (
      q.length < 2 ||
      (activeArtist && normalizeName(q) === normalizeName(activeArtist.name) && !artistError)
    ) {
      setArtistResults([]);
      setIsSearching(false);
      return undefined;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await searchArtists(q, controller.signal);
        if (!controller.signal.aborted) setArtistResults(res);
      } catch {
        if (!controller.signal.aborted) setArtistResults([]);
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isOpen, searchText, activeArtist, artistError]);

  const loadArtistById = async (artistObj) => {
    if (!artistObj?.artistId) return;
    setArtistResults([]);
    setActiveAlbum(null);
    setAlbumTracks([]);
    setAlbumError('');
    setArtistError('');
    setReleaseFilter('all');
    setAlbumQuery('');
    setSearchText(artistObj.name);
    setActiveArtist(artistObj);
    setLoadingArtist(true);
    bodyScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const data = await fetchArtistAlbums(artistObj.artistId);
      setActiveArtist(data.artist || artistObj);
      setAlbums(data.albums || []);
      // Keep candidates if switching among identical-name results, else reset
      setCandidates((prev) => (prev.some((c) => c.artistId === artistObj.artistId) ? prev : []));
    } catch (err) {
      setArtistError(
        !navigator.onLine
          ? 'You are offline — showing saved tracks from your library.'
          : (err?.message || 'Failed to load artist albums.')
      );
      setAlbums([]);
    } finally {
      setLoadingArtist(false);
    }
  };

  const handleOpenArtistName = (name) => {
    const clean = stripFeaturedArtists(name) || name;
    if (!clean) return;
    setArtistResults([]);
    setActiveAlbum(null);
    setAlbumTracks([]);
    setArtistError('');
    setReleaseFilter('all');
    setAlbumQuery('');
    setSearchText(clean);
    setActiveArtist({ name: clean, genre: '' });
    setLoadingArtist(true);
    bodyScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });

    resolveArtistByName(clean, null)
      .then((res) => {
        if (res.artist) {
          setActiveArtist(res.artist);
          setAlbums(res.albums || []);
          setCandidates(res.candidates || []);
        } else {
          setArtistError(`Couldn't find "${clean}" on iTunes — showing matching tracks from your library.`);
          setAlbums([]);
          setCandidates([]);
        }
      })
      .catch((err) => {
        setArtistError(
          !navigator.onLine
            ? 'You are offline — showing saved tracks from your library.'
            : (err?.message || 'Could not load discography right now.')
        );
      })
      .finally(() => setLoadingArtist(false));
  };

  const handleOpenAlbum = async (album) => {
    setActiveAlbum(album);
    setAlbumTracks([]);
    setAlbumError('');
    setLoadingAlbum(true);
    bodyScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const data = await fetchAlbumTracks(album.collectionId);
      if (data.album) setActiveAlbum((prev) => ({ ...prev, ...data.album }));
      setAlbumTracks(data.tracks || []);
    } catch (err) {
      setAlbumError(err?.message || 'Could not load tracklist.');
    } finally {
      setLoadingAlbum(false);
    }
  };

  const resolveForPlayback = (item) => {
    const libMatch = findDuplicateInList(item, tracks);
    if (libMatch) {
      const libPlayable = resolvePlayableTrack(libMatch);
      if (libPlayable) return { playable: libPlayable, fromLibrary: true, libMatch };
    }
    if (item.previewUrl) {
      return {
        playable: {
          id: item.id,
          title: item.title,
          artist: item.artist,
          album: item.album,
          coverUrl: item.coverUrl,
          previewUrl: item.previewUrl,
          source: 'preview',
        },
        fromLibrary: false,
        libMatch,
      };
    }
    return { playable: null, fromLibrary: false, libMatch };
  };

  const handlePlayTrack = async (item) => {
    const { playable } = resolveForPlayback(item);
    if (!playable) {
      toast('No audio preview available for this track.', 'info');
      return;
    }
    if (currentTrack?.id === playable.id) {
      togglePlay();
      return;
    }
    const ok = await playTrack(playable);
    if (ok && playable.source === 'preview') {
      toast(`Playing 30s preview of "${playable.title}"`);
    }
  };

  const handleQueueTrack = async (item) => {
    const { playable } = resolveForPlayback(item);
    if (!playable) {
      toast('No audio preview available for this track.', 'info');
      return;
    }
    const res = await addToQueue(playable);
    if (res === 'playing') toast(`Playing "${playable.title}"`);
    else if (res === 'added') toast(`Added "${playable.title}" to queue`);
    else if (res === 'exists') toast('Already in queue', 'info');
  };

  const handlePlayAlbum = () => {
    const queueable = albumTracks
      .map((item) => resolveForPlayback(item).playable)
      .filter(Boolean);
    if (queueable.length === 0) {
      toast('No playable tracks or previews found for this release.', 'info');
      return;
    }
    playTrack(queueable[0], queueable);
    toast(`Playing "${activeAlbum?.title}" (${queueable.length} tracks in mini player)!`);
  };

  const toLibraryPayload = (item) => ({
    title: item.title,
    artist: item.artist || activeArtist?.name || 'Unknown Artist',
    album: item.album || activeAlbum?.title || '',
    coverUrl: item.coverUrl || activeAlbum?.coverUrl || '',
    previewUrl: item.previewUrl || '',
    externalUrl: '',
    genres: item.genre ? [item.genre] : activeArtist?.genre ? [activeArtist.genre] : [],
    platform: 'apple_music',
    status: 'listening',
    playlist: savePlaylist || '',
    rating: 0,
    playCount: 0,
    notes: '',
    hasLocalAudio: false,
    localAudioName: '',
    localAudioSize: 0,
  });

  const handleSaveSingle = async (item) => {
    if (!onAddTrack) return;
    setSavingTrackId(item.id);
    try {
      const res = await onAddTrack(toLibraryPayload(item), null);
      if (res?._status === 'duplicate') {
        toast(`"${item.title}" is already in your library.`, 'info');
      } else if (res?._status === 'moved_to_playlist') {
        toast(`Moved "${item.title}" to "${savePlaylist}"!`);
      } else {
        toast(`Saved "${item.title}"${savePlaylist ? ` to "${savePlaylist}"` : ''}!`);
      }
    } catch (err) {
      toast(err?.message || 'Failed to save track.', 'error');
    } finally {
      setSavingTrackId(null);
    }
  };

  const handleSaveAlbum = async () => {
    if (!onAddTracksBulk || albumTracks.length === 0) return;
    setSavingAlbum(true);
    try {
      const payloads = albumTracks.map(toLibraryPayload);
      const created = await onAddTracksBulk(payloads);
      if (created.length === 0) {
        toast('All tracks from this release are already in your library.', 'info');
      } else {
        toast(
          `Added ${created.length} track${created.length === 1 ? '' : 's'} from "${activeAlbum?.title}"${savePlaylist ? ` to "${savePlaylist}"` : ''}!`
        );
      }
    } catch (err) {
      toast(err?.message || 'Failed to save album.', 'error');
    } finally {
      setSavingAlbum(false);
    }
  };

  const releaseCounts = useMemo(() => {
    const counts = { all: albums.length, album: 0, ep: 0, single: 0, library: artistLibraryTracks.length };
    albums.forEach((a) => {
      if (a.type === 'album') counts.album += 1;
      else if (a.type === 'ep') counts.ep += 1;
      else counts.single += 1;
    });
    return counts;
  }, [albums, artistLibraryTracks.length]);

  const filteredAlbums = useMemo(() => {
    const q = albumQuery.trim().toLowerCase();
    return albums.filter((a) => {
      if (releaseFilter !== 'all' && releaseFilter !== 'library' && a.type !== releaseFilter) return false;
      if (q && !a.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [albums, releaseFilter, albumQuery]);

  const totalAlbumRuntimeMs = useMemo(
    () => albumTracks.reduce((sum, t) => sum + (t.durationMs || 0), 0),
    [albumTracks]
  );

  const heroArt = activeAlbum?.coverUrl || albums[0]?.coverUrl || artistLibraryTracks.find((t) => t.coverUrl)?.coverUrl || '';

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Artist Discography"
        onClick={(e) => e.stopPropagation()}
        className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl w-full max-w-5xl max-h-[92dvh] md:h-[86vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Sticky Search Header */}
        <div className="p-3.5 sm:p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] shrink-0 space-y-2.5">
          <div className="flex items-center gap-2">
            {activeAlbum ? (
              <button
                type="button"
                onClick={() => {
                  setActiveAlbum(null);
                  setAlbumTracks([]);
                  setAlbumError('');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer shrink-0 touch-manipulation"
              >
                <ArrowLeft size={13} /> Albums
              </button>
            ) : activeArtist ? (
              <button
                type="button"
                onClick={() => {
                  setActiveArtist(null);
                  setAlbums([]);
                  setCandidates([]);
                  setArtistError('');
                  setSearchText('');
                }}
                className="p-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer shrink-0 touch-manipulation"
                aria-label="Browse all artists"
                title="Browse all artists"
              >
                <ArrowLeft size={14} />
              </button>
            ) : (
              <div className="p-2 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] shrink-0">
                <Mic2 size={15} />
              </div>
            )}

            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  if (artistError) setArtistError('');
                }}
                placeholder="Search any artist (e.g. The Weeknd, A. R. Rahman, Sub Urban)…"
                className="w-full bg-[var(--bg-base)] text-xs sm:text-sm border border-[var(--border-default)] rounded-full py-2 pl-9 pr-8 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
              {isSearching ? (
                <Loader2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[var(--accent-primary)]" />
              ) : searchText && (
                <button
                  type="button"
                  onClick={() => { setSearchText(''); setArtistResults([]); }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Clear artist search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <button
              type="button"
              data-sfx="close"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0 touch-manipulation"
            >
              <X size={16} />
            </button>
          </div>

          {/* Live Artist Search Dropdown Strip */}
          {artistResults.length > 0 && (
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pt-1">
              {artistResults.map((a) => (
                <button
                  key={a.artistId}
                  type="button"
                  onClick={() => loadArtistById(a)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] hover:border-[var(--accent-primary)] text-xs text-[var(--text-primary)] cursor-pointer transition-colors touch-manipulation"
                >
                  <Mic2 size={11} className="text-[var(--accent-primary)] shrink-0" />
                  <span className="font-serif font-medium truncate max-w-[160px]">{a.name}</span>
                  {a.genre && (
                    <span className="text-[10px] text-[var(--text-muted)] truncate max-w-[90px]">· {a.genre}</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scrollable Body */}
        <div ref={bodyScrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 overscroll-contain">
          {/* Mode 1: Home / Search Prompt + Library Artists */}
          {!activeArtist && (
            <div className="space-y-6">
              <div className="text-center py-4 space-y-1.5">
                <h2 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)]">
                  Explore Artists &amp; Discographies
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Search any artist above or tap one from your library to browse albums, EPs, singles, and full tracklists.
                </p>
              </div>

              {libraryArtists.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                    <Library size={13} /> Artists in Your Library ({libraryArtists.length})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {libraryArtists.slice(0, 24).map((la) => (
                      <button
                        key={la.name}
                        type="button"
                        onClick={() => handleOpenArtistName(la.name)}
                        className="group flex items-center gap-2.5 p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-left transition-all cursor-pointer touch-manipulation"
                      >
                        <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[var(--border-default)] bg-[var(--bg-surface)]">
                          <CoverImage src={la.coverUrl} alt={la.name} fallbackIcon={Mic2} fallbackText="" iconSize={16} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate">
                            {la.name}
                          </div>
                          <div className="text-[10px] font-mono text-[var(--text-muted)]">
                            {la.count} saved
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mode 2: Album Tracklist View */}
          {activeArtist && activeAlbum && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shrink-0 border border-[var(--border-default)] shadow-md bg-[var(--bg-elevated)]">
                  <CoverImage src={activeAlbum.coverUrl} alt={activeAlbum.title} fallbackIcon={Disc3} fallbackText="" iconSize={40} />
                </div>

                <div className="flex-1 min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-semibold border border-[var(--accent-primary)]/30">
                      {activeAlbum.type}
                    </span>
                    {activeAlbum.releaseYear && (
                      <span className="text-[var(--text-muted)] font-mono">{activeAlbum.releaseYear}</span>
                    )}
                    {activeAlbum.genre && (
                      <span className="text-[var(--text-muted)]">· {activeAlbum.genre}</span>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)] font-medium leading-tight">
                    {activeAlbum.title}
                  </h2>

                  <div className="text-sm text-[var(--text-secondary)]">
                    <span className="font-serif">{activeAlbum.artistName || activeArtist.name}</span>
                    <span className="text-[var(--text-muted)] text-xs font-mono ml-2">
                      {albumTracks.length || activeAlbum.trackCount} track{(albumTracks.length || activeAlbum.trackCount) === 1 ? '' : 's'}
                      {totalAlbumRuntimeMs > 0 ? ` · ${Math.round(totalAlbumRuntimeMs / 60000)} min` : ''}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={loadingAlbum || albumTracks.length === 0}
                      onClick={handlePlayAlbum}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 touch-manipulation"
                    >
                      <Play size={13} /> Play Release
                    </button>

                    <button
                      type="button"
                      disabled={loadingAlbum || albumTracks.length === 0 || savingAlbum}
                      onClick={handleSaveAlbum}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-primary)] cursor-pointer disabled:opacity-50 touch-manipulation"
                    >
                      {savingAlbum ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
                      Save All Tracks
                    </button>

                    {playlists.length > 0 && (
                      <CustomSelect
                        value={savePlaylist}
                        onChange={(e) => setSavePlaylist(e.target.value)}
                        aria-label="Destination playlist"
                        className="bg-[var(--bg-base)] border border-[var(--border-default)] rounded-full py-1.5 px-3 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
                      >
                        <option value="">Save to Library</option>
                        {playlists.map((pl) => (
                          <option key={pl} value={pl}>Playlist: {pl}</option>
                        ))}
                      </CustomSelect>
                    )}

                    {activeAlbum.collectionViewUrl && (
                      <a
                        href={activeAlbum.collectionViewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                      >
                        <ExternalLink size={12} /> Apple Music
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {loadingAlbum ? (
                <div className="flex items-center justify-center py-12 gap-2 text-sm text-[var(--text-muted)]">
                  <Loader2 size={18} className="animate-spin text-[var(--accent-primary)]" /> Loading tracklist...
                </div>
              ) : albumError ? (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400">
                  {albumError}
                </div>
              ) : albumTracks.length === 0 ? (
                <div className="text-center py-10 text-sm text-[var(--text-muted)] font-serif italic">
                  No tracks returned for this release.
                </div>
              ) : (
                <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-base)]/40 overflow-hidden">
                  {albumTracks.map((item) => {
                    const { playable, fromLibrary, libMatch } = resolveForPlayback(item);
                    const isPlayingThis = Boolean(playable && currentTrack?.id === playable.id && isPlaying);
                    const saved = Boolean(libMatch);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-2.5 px-3 sm:px-4 py-2.5 hover:bg-[var(--bg-elevated)]/70 transition-colors"
                      >
                        <span className="w-6 text-center font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                          {item.trackNumber || '·'}
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-serif text-sm text-[var(--text-primary)] truncate">
                              {item.title}
                            </span>
                            {item.explicit && (
                              <span className="text-[9px] px-1 py-0 rounded bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-muted)] shrink-0">
                                E
                              </span>
                            )}
                            {saved && (
                              <span className="inline-flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] shrink-0">
                                <Check size={9} /> Saved
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate flex items-center gap-2">
                            <span className="truncate">{item.artist}</span>
                            {item.durationMs > 0 && (
                              <span className="font-mono shrink-0">{formatDurationMs(item.durationMs)}</span>
                            )}
                            {fromLibrary ? (
                              <span className="text-[10px] text-[var(--accent-primary)] shrink-0">Full</span>
                            ) : item.previewUrl ? (
                              <span className="text-[10px] opacity-75 shrink-0">30s preview</span>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {playable && (
                            <>
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => handleQueueTrack(item)}
                                title="Add to queue"
                                aria-label={`Queue ${item.title}`}
                                className="p-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer touch-manipulation"
                              >
                                <ListPlus size={13} />
                              </button>
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => handlePlayTrack(item)}
                                title={isPlayingThis ? 'Pause' : fromLibrary ? 'Play full track' : 'Play 30s preview'}
                                aria-label={`${isPlayingThis ? 'Pause' : 'Play'} ${item.title}`}
                                className={`p-2 rounded-full border cursor-pointer touch-manipulation transition-colors ${
                                  isPlayingThis
                                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                                    : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:text-white'
                                }`}
                              >
                                {isPlayingThis ? <Pause size={13} /> : <Play size={13} />}
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            disabled={savingTrackId === item.id}
                            onClick={() => handleSaveSingle(item)}
                            title={saved ? 'Already in library (click to assign playlist)' : 'Save to library'}
                            aria-label={`Save ${item.title}`}
                            className={`p-2 rounded-full border cursor-pointer touch-manipulation disabled:opacity-50 ${
                              saved && (!savePlaylist || libMatch?.playlist === savePlaylist)
                                ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]'
                                : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]'
                            }`}
                          >
                            {savingTrackId === item.id ? (
                              <Loader2 size={13} className="animate-spin" />
                            ) : saved && (!savePlaylist || libMatch?.playlist === savePlaylist) ? (
                              <Check size={13} />
                            ) : (
                              <Plus size={13} />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Mode 3: Artist Discography View */}
          {activeArtist && !activeAlbum && (
            <div className="space-y-5">
              {/* Hero */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-[var(--border-subtle)]">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 border-2 border-[var(--accent-primary)]/40 bg-[var(--bg-elevated)] shadow-md">
                  <CoverImage src={heroArt} alt={activeArtist.name} fallbackIcon={Mic2} fallbackText="" iconSize={30} />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)] font-medium leading-tight">
                    {activeArtist.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                    {activeArtist.genre && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)]">
                        {activeArtist.genre}
                      </span>
                    )}
                    {!loadingArtist && (
                      <span className="font-mono text-[var(--text-muted)]">
                        {releaseCounts.album} Album{releaseCounts.album === 1 ? '' : 's'}
                        {releaseCounts.ep > 0 ? ` · ${releaseCounts.ep} EP${releaseCounts.ep === 1 ? '' : 's'}` : ''}
                        {releaseCounts.single > 0 ? ` · ${releaseCounts.single} Single${releaseCounts.single === 1 ? '' : 's'}` : ''}
                        {releaseCounts.library > 0 ? ` · ${releaseCounts.library} Saved` : ''}
                      </span>
                    )}
                  </div>

                  {/* Alternate matching artist switcher when names collide */}
                  {candidates.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Matches:
                      </span>
                      {candidates.slice(0, 5).map((c) => {
                        const isSelected = c.artistId === activeArtist.artistId;
                        return (
                          <button
                            key={c.artistId}
                            type="button"
                            onClick={() => loadArtistById(c)}
                            className={`text-[10px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[var(--accent-primary)]/15 border-[var(--accent-primary)] text-[var(--accent-primary)]'
                                : 'border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {c.name}{c.genre ? ` (${c.genre})` : ''}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {activeArtist.artistLinkUrl && (
                  <a
                    href={activeArtist.artistLinkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] shrink-0 self-start sm:self-center"
                  >
                    <ExternalLink size={12} /> Apple Music
                  </a>
                )}
              </div>

              {artistError && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
                  {!navigator.onLine ? <WifiOff size={14} className="shrink-0" /> : <Disc3 size={14} className="shrink-0" />}
                  <span>{artistError}</span>
                </div>
              )}

              {/* Release Type Filter Tabs + Album Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none touch-pan-x pb-0.5">
                  {RELEASE_TABS.map((tab) => {
                    const count = releaseCounts[tab.id];
                    if (tab.id !== 'all' && tab.id !== 'library' && count === 0) return null;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setReleaseFilter(tab.id)}
                        className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap border cursor-pointer transition-colors touch-manipulation ${
                          releaseFilter === tab.id
                            ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-default)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {tab.label} <span className="font-mono opacity-80">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {releaseFilter !== 'library' && albums.length > 8 && (
                  <div className="relative sm:w-52">
                    <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={albumQuery}
                      onChange={(e) => setAlbumQuery(e.target.value)}
                      placeholder="Filter releases…"
                      className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-full py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                )}
              </div>

              {loadingArtist ? (
                <div className="flex items-center justify-center py-16 gap-2 text-sm text-[var(--text-muted)]">
                  <Loader2 size={20} className="animate-spin text-[var(--accent-primary)]" /> Loading discography...
                </div>
              ) : releaseFilter === 'library' ? (
                artistLibraryTracks.length > 0 ? (
                  <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-base)]/40 overflow-hidden">
                    {artistLibraryTracks.map((t) => {
                      const playable = resolvePlayableTrack(t);
                      const isPlayingThis = Boolean(playable && currentTrack?.id === playable.id && isPlaying);
                      return (
                        <div key={t.id} className="flex items-center gap-3 px-3 sm:px-4 py-2.5 hover:bg-[var(--bg-elevated)]/70">
                          <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[var(--border-default)] bg-[var(--bg-elevated)]">
                            <CoverImage src={t.coverUrl} alt={t.title} fallbackIcon={Music} fallbackText="" iconSize={16} />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenLibraryTrack?.(t);
                            }}
                            className="flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <div className="font-serif text-sm text-[var(--text-primary)] truncate">{t.title}</div>
                            <div className="text-[11px] text-[var(--text-muted)] truncate">
                              {t.album || 'Single'}{t.playlist ? ` · ${t.playlist}` : ''}
                            </div>
                          </button>
                          {playable && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => addToQueue(playable).then((r) => {
                                  if (r === 'added') toast(`Added "${t.title}" to queue`);
                                  else if (r === 'playing') toast(`Playing "${t.title}"`);
                                  else if (r === 'exists') toast('Already in queue', 'info');
                                })}
                                className="p-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] cursor-pointer touch-manipulation"
                                aria-label={`Queue ${t.title}`}
                              >
                                <ListPlus size={13} />
                              </button>
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => (currentTrack?.id === playable.id ? togglePlay() : playTrack(playable))}
                                className={`p-2 rounded-full border cursor-pointer touch-manipulation ${
                                  isPlayingThis
                                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                                    : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
                                }`}
                                aria-label={`${isPlayingThis ? 'Pause' : 'Play'} ${t.title}`}
                              >
                                {isPlayingThis ? <Pause size={13} /> : <Play size={13} />}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-sm text-[var(--text-muted)] font-serif italic">
                    No saved songs by {activeArtist.name} in your library yet. Open any release to save tracks!
                  </div>
                )
              ) : filteredAlbums.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {filteredAlbums.map((alb) => (
                    <button
                      key={alb.collectionId}
                      type="button"
                      onClick={() => handleOpenAlbum(alb)}
                      className="group flex flex-col text-left rounded-xl p-2.5 bg-[var(--bg-elevated)]/60 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:-translate-y-0.5 transition-all cursor-pointer touch-manipulation"
                    >
                      <div className="w-full aspect-square rounded-lg overflow-hidden border border-[var(--border-default)] bg-[var(--bg-surface)] mb-2.5">
                        <CoverImage src={alb.thumbUrl || alb.coverUrl} alt={alb.title} fallbackIcon={Disc3} fallbackText="" iconSize={30} />
                      </div>
                      <div className="font-serif text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] line-clamp-2 leading-snug">
                        {alb.title}
                      </div>
                      <div className="mt-auto pt-1.5 flex items-center justify-between gap-1 text-[10px] text-[var(--text-muted)]">
                        <span className="font-mono">
                          {alb.releaseYear || '—'} · {alb.trackCount}t
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] uppercase tracking-wide text-[9px]">
                          {alb.type}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-sm text-[var(--text-muted)] font-serif italic">
                  {albumQuery
                    ? `No releases matching "${albumQuery}".`
                    : artistLibraryTracks.length > 0
                      ? 'No online discography found — check the "In Library" tab above for your saved songs.'
                      : 'No albums found for this artist.'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
