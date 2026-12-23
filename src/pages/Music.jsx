import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Music, Plus, Search, Filter, Play, Upload, ListMusic, Trash2, X, CheckSquare, Mic2 } from 'lucide-react';
import { useMusic } from '../hooks/useMusic';
import { useFeedback } from '../context/FeedbackContext';
import { usePlayer, resolvePlayableTrack } from '../context/PlayerContext';
import { MusicCard } from '../components/music/MusicCard';
import { AddMusicModal } from '../components/music/AddMusicModal';
import { ImportPlaylistModal } from '../components/music/ImportPlaylistModal';
import { AddToPlaylistModal } from '../components/music/AddToPlaylistModal';
import { ArtistDiscographyModal } from '../components/music/ArtistDiscographyModal';
import { MusicDetail } from '../components/music/MusicDetail';
import { MusicStats } from '../components/music/MusicStats';
import { QuickPlayBar } from '../components/music/QuickPlayBar';
import { CustomSelect } from '../components/shared/CustomSelect';
import { saveLocalAudio } from '../utils/localAudioStore';
import { findDuplicateIdsToRemove } from '../utils/trackDedupe';

const CUSTOM_PLAYLISTS_KEY = 'one_music_playlists_v1';

function loadCustomPlaylists() {
  try {
    const raw = JSON.parse(localStorage.getItem(CUSTOM_PLAYLISTS_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((s) => typeof s === 'string' && s.trim()) : [];
  } catch {
    return [];
  }
}

const FILTER_TABS = ['All', 'Listening', 'Loved', 'On Repeat', 'Archived'];

export default function MusicPage() {
  const { tracks, loading, addTrack, addTracksBulk, updateTrack, updateTracksBulk, deleteTrack, deleteTracksBulk } = useMusic();
  const { toast, confirm } = useFeedback();
  const { playTrack, addToQueue, togglePlay, currentTrack, isPlaying } = usePlayer();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [showQuickPlay, setShowQuickPlay] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [artistModalState, setArtistModalState] = useState({ open: false, artist: '', hintTrack: null });

  const openArtistDiscography = (artistName = '', hintTrack = null) => {
    setArtistModalState({ open: true, artist: (artistName || '').trim(), hintTrack });
  };

  const [customPlaylists, setCustomPlaylists] = useState(loadCustomPlaylists);
  const [creatingPlaylist, setCreatingPlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [isAddSongsOpen, setIsAddSongsOpen] = useState(false);

  const [filter, setFilter] = useState('All');
  const [playlistFilter, setPlaylistFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PLAYLISTS_KEY, JSON.stringify(customPlaylists));
    } catch {
      // Ignore storage errors.
    }
  }, [customPlaylists]);

  // Deep-link support: /music?add=1, /music?open=<id>, or /music?artist=<name>
  useEffect(() => {
    const artistParam = searchParams.get('artist');
    if (artistParam) {
      openArtistDiscography(artistParam, null);
      const next = new URLSearchParams(searchParams);
      next.delete('artist');
      setSearchParams(next, { replace: true });
      return;
    }
    if (searchParams.get('add') === '1') {
      setIsAddModalOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete('add');
      setSearchParams(next, { replace: true });
    }
    const openId = searchParams.get('open');
    if (openId && tracks.length > 0) {
      const found = tracks.find((t) => t.id === openId);
      if (found) {
        setSelectedTrack(found);
        const next = new URLSearchParams(searchParams);
        next.delete('open');
        setSearchParams(next, { replace: true });
      }
    }
  }, [searchParams, setSearchParams, tracks]);

  const handleAddTrack = async (trackData, localFile) => {
    const created = await addTrack({
      ...trackData,
      hasLocalAudio: false,
      localAudioName: '',
      localAudioSize: 0,
    });
    if (localFile && created?.id && created._status === 'added') {
      const meta = await saveLocalAudio(created.id, localFile);
      await updateTrack(created.id, {
        hasLocalAudio: true,
        localAudioName: meta.name,
        localAudioSize: meta.size,
      });
    }
    return created;
  };

  const duplicateIds = useMemo(() => findDuplicateIdsToRemove(tracks), [tracks]);

  const handleCleanDuplicates = async () => {
    if (duplicateIds.length === 0) return;
    const ok = await confirm({
      title: `Remove ${duplicateIds.length} duplicate song${duplicateIds.length === 1 ? '' : 's'}?`,
      message: 'We keep the best copy of each track (local audio, embeds, covers, notes & plays) and delete extra duplicates.',
      confirmLabel: 'Remove Duplicates',
      danger: true,
    });
    if (!ok) return;
    await deleteTracksBulk(duplicateIds);
    toast(`Removed ${duplicateIds.length} duplicate${duplicateIds.length === 1 ? '' : 's'}!`);
  };

  const handlePlayCard = async (track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
      return;
    }
    const playable = resolvePlayableTrack(track);
    if (!playable) {
      toast('Add a YouTube link or local audio file in Details to play this track.', 'info');
      return;
    }
    const ok = await playTrack(playable);
    if (ok) {
      const nextPlays = (parseInt(track.playCount, 10) || 0) + 1;
      updateTrack(track.id, { playCount: nextPlays }).catch(() => {});
    }
  };

  const handleQueueCard = async (track) => {
    const playable = resolvePlayableTrack(track);
    if (!playable) {
      toast('Add a YouTube link or local audio file in Details to queue this track.', 'info');
      return;
    }
    const res = await addToQueue(playable);
    if (res === 'playing') toast(`Playing "${track.title}"`);
    else if (res === 'added') toast(`Added "${track.title}" to queue`);
    else if (res === 'exists') toast('Already in queue', 'info');
  };

  const playlistNames = useMemo(() => {
    const names = new Set(customPlaylists.map((n) => n.trim()).filter(Boolean));
    tracks.forEach((t) => {
      if (t.playlist && t.playlist.trim()) names.add(t.playlist.trim());
    });
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [tracks, customPlaylists]);

  const handleCreatePlaylist = (e) => {
    e?.preventDefault();
    const name = newPlaylistName.trim();
    if (!name) return;
    if (!playlistNames.some((n) => n.toLowerCase() === name.toLowerCase())) {
      setCustomPlaylists((prev) => [...prev, name]);
      toast(`Created playlist "${name}"!`);
    } else {
      toast(`Playlist "${name}" already exists.`, 'info');
    }
    setPlaylistFilter(playlistNames.find((n) => n.toLowerCase() === name.toLowerCase()) || name);
    setNewPlaylistName('');
    setCreatingPlaylist(false);
  };

  const handleDeletePlaylist = async () => {
    if (playlistFilter === 'ALL') return;
    const target = playlistFilter;
    const ok = await confirm({
      title: `Delete playlist "${target}"?`,
      message: 'The playlist group will be removed, but all songs stay safely in your Music library.',
      confirmLabel: 'Delete Playlist',
      danger: true,
    });
    if (!ok) return;
    const ids = tracks.filter((t) => (t.playlist || '').trim() === target).map((t) => t.id);
    if (ids.length > 0) {
      await updateTracksBulk(ids, { playlist: '' });
    }
    setCustomPlaylists((prev) => prev.filter((n) => n.trim() !== target));
    setPlaylistFilter('ALL');
    toast(`Deleted playlist "${target}".`, 'info');
  };

  const handleAssignSongsToPlaylist = async (ids, targetPlaylist) => {
    if (!targetPlaylist || ids.length === 0) return;
    await updateTracksBulk(ids, { playlist: targetPlaylist });
    toast(`Added ${ids.length} song${ids.length === 1 ? '' : 's'} to "${targetPlaylist}"!`);
  };

  const filteredAndSortedTracks = useMemo(() => {
    let result = [...tracks];

    if (filter !== 'All') {
      const statusKey = filter.toLowerCase().replace(' ', '_');
      result = result.filter((t) => t.status === statusKey);
    }

    if (playlistFilter !== 'ALL') {
      result = result.filter((t) => (t.playlist || '').trim() === playlistFilter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || 
        t.artist.toLowerCase().includes(q) ||
        (t.album && t.album.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'title_asc': return a.title.localeCompare(b.title);
        case 'artist_asc': return a.artist.localeCompare(b.artist);
        case 'rating_desc': return (b.rating || 0) - (a.rating || 0);
        case 'plays_desc': return (b.playCount || 0) - (a.playCount || 0);
        case 'date_desc': return new Date(b.createdAt) - new Date(a.createdAt);
        case 'date_asc': return new Date(a.createdAt) - new Date(b.createdAt);
        default: return 0;
      }
    });

    return result;
  }, [tracks, filter, playlistFilter, searchQuery, sortBy]);

  const toggleSelectTrack = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllVisible = () => {
    setSelectedIds(new Set(filteredAndSortedTracks.map((t) => t.id)));
  };

  const clearSelection = () => setSelectedIds(new Set());

  const handleBulkDelete = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;

    if (playlistFilter !== 'ALL') {
      const target = playlistFilter;
      const ok = await confirm({
        title: `Remove ${ids.length} track${ids.length === 1 ? '' : 's'} from "${target}"?`,
        message: 'They will be removed from this playlist and kept safely in your library.',
        confirmLabel: 'Remove',
        danger: true,
      });
      if (!ok) return;
      await updateTracksBulk(ids, { playlist: '' });
      clearSelection();
      toast(`Removed ${ids.length} track${ids.length === 1 ? '' : 's'} from "${target}".`, 'info');
      return;
    }

    const ok = await confirm({
      title: `Delete ${ids.length} selected track${ids.length === 1 ? '' : 's'} from library?`,
      message: 'Selected tracks and any attached local audio files will be permanently deleted.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    await deleteTracksBulk(ids);
    clearSelection();
    toast(`Deleted ${ids.length} track${ids.length === 1 ? '' : 's'} from library.`, 'info');
  };

  const handlePlayFilteredPlaylist = () => {
    const queueable = filteredAndSortedTracks.map(resolvePlayableTrack).filter(Boolean);
    if (queueable.length === 0) {
      toast('No playable tracks in this playlist yet (needs YouTube link, local file, or preview).', 'info');
      return;
    }
    playTrack(queueable[0], queueable);
    toast(`Playing ${queueable.length} tracks in mini player!`);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full text-[var(--text-muted)] font-serif italic">Loading your library...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto pb-24">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-[var(--text-primary)] flex items-center gap-3 mb-2">
            <Music className="text-[var(--accent-primary)]" size={40} />
            Music
          </h1>
          <p className="font-cursive text-2xl text-[var(--text-accent)] pl-12 opacity-90">
            softly heard
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openArtistDiscography('', null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer touch-manipulation"
          >
            <Mic2 size={14} /> Artists
          </button>
          <button
            type="button"
            onClick={() => setIsImportOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer touch-manipulation"
          >
            <Upload size={14} /> Import
          </button>
          <button
            type="button"
            onClick={() => setShowQuickPlay((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer touch-manipulation ${
              showQuickPlay
                ? 'bg-[var(--bg-elevated)] border-[var(--accent-primary)] text-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Play size={14} /> Quick Play
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="hidden md:flex items-center gap-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm cursor-pointer"
          >
            <Plus size={18} /> Add Track
          </button>
        </div>
      </div>

      {showQuickPlay && (
        <QuickPlayBar
          tracks={tracks}
          onSaveTrack={(data) => handleAddTrack(data, null)}
          onClose={() => setShowQuickPlay(false)}
        />
      )}

      <MusicStats tracks={tracks} onOpenTrack={setSelectedTrack} onArtistClick={(name) => openArtistDiscography(name, null)} />

      {/* Playlist Strip (create, filter, add songs, delete, or play playlist) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <ListMusic size={14} className="text-[var(--text-muted)] shrink-0 mr-0.5" />
          <button
            type="button"
            onClick={() => setPlaylistFilter('ALL')}
            className={`px-3 py-1 rounded-full text-xs border whitespace-nowrap cursor-pointer transition-colors touch-manipulation ${
              playlistFilter === 'ALL'
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Playlists
          </button>
          {playlistNames.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setPlaylistFilter(name)}
              className={`px-3 py-1 rounded-full text-xs border whitespace-nowrap cursor-pointer transition-colors touch-manipulation ${
                playlistFilter === name
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:text-[var(--text-primary)]'
              }`}
            >
              {name}
            </button>
          ))}

          {creatingPlaylist ? (
            <form onSubmit={handleCreatePlaylist} className="inline-flex items-center gap-1 shrink-0">
              <input
                type="text"
                autoFocus
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') { setCreatingPlaylist(false); setNewPlaylistName(''); } }}
                placeholder="Playlist name…"
                className="w-36 px-2.5 py-1 rounded-full bg-[var(--bg-base)] border border-[var(--accent-primary)] text-xs text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => { setCreatingPlaylist(false); setNewPlaylistName(''); }}
                className="px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setCreatingPlaylist(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border border-dashed border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] whitespace-nowrap cursor-pointer transition-colors touch-manipulation"
            >
              <Plus size={11} /> New Playlist
            </button>
          )}
        </div>

        {duplicateIds.length > 0 && playlistFilter === 'ALL' && (
          <button
            type="button"
            onClick={handleCleanDuplicates}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-medium cursor-pointer hover:bg-amber-500/25 touch-manipulation shrink-0"
          >
            <Trash2 size={11} /> Remove {duplicateIds.length} Duplicate{duplicateIds.length === 1 ? '' : 's'}
          </button>
        )}

        {playlistFilter !== 'ALL' && (
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddSongsOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] text-xs font-medium cursor-pointer touch-manipulation"
            >
              <Plus size={11} /> Add Songs
            </button>
            <button
              type="button"
              onClick={handlePlayFilteredPlaylist}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer hover:bg-[var(--accent-primary-hover)] touch-manipulation"
            >
              <Play size={11} /> Play Playlist
            </button>
            <button
              type="button"
              onClick={handleDeletePlaylist}
              title={`Delete playlist "${playlistFilter}"`}
              aria-label={`Delete playlist ${playlistFilter}`}
              className="p-1.5 rounded-full border border-[var(--border-default)] text-[var(--text-muted)] hover:text-red-400 hover:border-red-400/50 cursor-pointer touch-manipulation"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-8 bg-[var(--bg-surface)] p-2 rounded-2xl border border-[var(--border-default)] shadow-sm">
        
        {/* Tabs */}
        <div className="flex overflow-x-auto w-full lg:w-auto gap-1 scrollbar-none touch-pan-x p-1">
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                filter === tab 
                  ? 'bg-[var(--accent-primary)] text-white' 
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex items-center gap-3 w-full lg:w-auto px-2 lg:px-0">
          <div className="relative flex-1 lg:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--bg-base)] text-sm border border-[var(--border-default)] rounded-full py-1.5 pl-9 pr-4 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-[var(--text-muted)] hidden sm:block" />
            <CustomSelect
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-[var(--bg-base)] text-sm border border-[var(--border-default)] rounded-full py-1.5 px-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
            >
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="title_asc">Title A-Z</option>
              <option value="artist_asc">Artist A-Z</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="plays_desc">Most Played</option>
            </CustomSelect>
          </div>
        </div>
      </div>

      {/* Quick shortcut to search artist discography when typing in the search bar */}
      {searchQuery.trim().length >= 2 && (
        <div className="-mt-5 mb-5 flex justify-end px-1">
          <button
            type="button"
            onClick={() => openArtistDiscography(searchQuery.trim(), null)}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-primary)] hover:underline cursor-pointer touch-manipulation"
          >
            <Mic2 size={12} /> Search full discography for &ldquo;{searchQuery.trim()}&rdquo;
          </button>
        </div>
      )}

      {/* Bulk Selection Action Bar */}
      {selectedIds.size > 0 && (
        <div className="mb-4 sticky top-2 z-30 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--accent-primary)]/50 shadow-lg">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-[var(--accent-primary)]">
              {selectedIds.size} selected
            </span>
            <button
              type="button"
              onClick={selectAllVisible}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <CheckSquare size={12} /> All ({filteredAndSortedTracks.length})
            </button>
            <button
              type="button"
              onClick={clearSelection}
              className="inline-flex items-center gap-1 px-2 py-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X size={12} /> Clear
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBulkDelete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-xs font-medium text-red-400 hover:bg-red-500/25 cursor-pointer touch-manipulation"
            >
              <Trash2 size={13} />
              {playlistFilter !== 'ALL' ? 'Remove from Playlist' : 'Delete from Library'}
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      {filteredAndSortedTracks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedTracks.map(track => (
            <MusicCard
              key={track.id}
              track={track}
              onClick={setSelectedTrack}
              onPlay={handlePlayCard}
              onAddToQueue={handleQueueCard}
              onArtistClick={openArtistDiscography}
              isCurrentPlaying={Boolean(currentTrack?.id === track.id && isPlaying)}
              isSelected={selectedIds.has(track.id)}
              onToggleSelect={toggleSelectTrack}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl border-dashed">
          <Music size={48} className="text-[var(--text-muted)] mb-4 opacity-50" />
          <h3 className="font-serif text-xl text-[var(--text-primary)] mb-2">
            {playlistFilter !== 'ALL' ? `"${playlistFilter}" has no songs yet` : 'No music found'}
          </h3>
          <p className="text-[var(--text-secondary)] mb-6">
            {playlistFilter !== 'ALL'
              ? 'Add songs from your library or search online straight into this playlist.'
              : searchQuery || filter !== 'All'
                ? 'Try adjusting your filters or search terms.'
                : "Your music library is empty. Let's add your first track."}
          </p>
          {playlistFilter !== 'ALL' ? (
            <button
              type="button"
              onClick={() => setIsAddSongsOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[var(--accent-primary)] text-white px-6 py-2 rounded-full shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <Plus size={15} /> Add Songs to Playlist
            </button>
          ) : (searchQuery || filter !== 'All') ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {searchQuery.trim().length >= 2 && (
                <button
                  type="button"
                  onClick={() => openArtistDiscography(searchQuery.trim(), null)}
                  className="inline-flex items-center gap-1.5 bg-[var(--accent-primary)] text-white px-5 py-2 rounded-full text-sm shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  <Mic2 size={14} /> Search artist &ldquo;{searchQuery.trim()}&rdquo;
                </button>
              )}
              <button onClick={() => { setFilter('All'); setSearchQuery(''); }} className="text-[var(--accent-primary)] hover:underline cursor-pointer">
                Clear filters
              </button>
            </div>
          ) : (
            <button onClick={() => setIsAddModalOpen(true)} className="bg-[var(--accent-primary)] text-white px-6 py-2 rounded-full shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer">
              Add your first track
            </button>
          )}
        </div>
      )}

      {/* Mobile FAB (cleared above fixed bottom nav) */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        aria-label="Add Track"
        className="md:hidden fixed bottom-20 right-4 z-40 bg-[var(--accent-primary)] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-[var(--accent-primary-hover)] active:scale-95 transition-all cursor-pointer"
      >
        <Plus size={24} />
      </button>

      {/* Modals */}
      <AddMusicModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTrack}
        playlists={playlistNames}
        defaultPlaylist={playlistFilter !== 'ALL' ? playlistFilter : ''}
      />

      <ImportPlaylistModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        existingTracks={tracks}
        existingPlaylists={playlistNames}
        onImportBulk={addTracksBulk}
      />

      <AddToPlaylistModal
        isOpen={isAddSongsOpen && playlistFilter !== 'ALL'}
        onClose={() => setIsAddSongsOpen(false)}
        playlistName={playlistFilter !== 'ALL' ? playlistFilter : ''}
        tracks={tracks}
        onAssignExisting={handleAssignSongsToPlaylist}
        onAddNewTrack={(data) => handleAddTrack(data, null)}
      />
      
      <ArtistDiscographyModal
        isOpen={artistModalState.open}
        onClose={() => setArtistModalState((s) => ({ ...s, open: false }))}
        initialArtist={artistModalState.artist}
        hintTrack={artistModalState.hintTrack}
        tracks={tracks}
        playlists={playlistNames}
        defaultPlaylist={playlistFilter !== 'ALL' ? playlistFilter : ''}
        onAddTrack={handleAddTrack}
        onAddTracksBulk={addTracksBulk}
        onOpenLibraryTrack={setSelectedTrack}
      />

      <MusicDetail 
        track={selectedTrack ? (tracks.find((t) => t.id === selectedTrack.id) || selectedTrack) : null}
        isOpen={!!selectedTrack} 
        onClose={() => setSelectedTrack(null)}
        onUpdate={updateTrack}
        onDelete={deleteTrack}
        onArtistClick={openArtistDiscography}
        playlists={playlistNames}
      />
    </div>
  );
}
