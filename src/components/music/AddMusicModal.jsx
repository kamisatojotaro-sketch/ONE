import React, { useState, useEffect } from 'react';
import { Search, Loader2, Music, Edit3 } from 'lucide-react';
import Modal from '../shared/Modal';
import { CustomSelect } from '../shared/CustomSelect';
import CoverImage from '../shared/CoverImage';
import { useFeedback } from '../../context/FeedbackContext';

const PLATFORMS = ['spotify', 'youtube_music', 'apple_music', 'other'];
const STATUSES = ['listening', 'loved', 'on_repeat', 'archived'];

export function AddMusicModal({ isOpen, onClose, onAdd }) {
  const { toast } = useFeedback();
  const [mode, setMode] = useState('search'); // 'search' | 'manual'
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    coverUrl: '',
    previewUrl: '',
    genres: [],
    platform: 'spotify',
    status: 'listening',
    rating: 0,
    playCount: 0,
    notes: ''
  });

  useEffect(() => {
    if (!isOpen) {
      setMode('search');
      setQuery('');
      setResults([]);
      setFormData({
        title: '', artist: '', album: '', coverUrl: '', previewUrl: '', genres: [],
        platform: 'spotify', status: 'listening', rating: 0, playCount: 0, notes: ''
      });
    }
  }, [isOpen]);

  // Free zero-key iTunes Search API for instant metadata, cover art & 30s previews
  useEffect(() => {
    if (!isOpen || mode !== 'search') return undefined;
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return undefined;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(trimmed)}&entity=song&limit=8`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Search failed');
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResults([]);
        }
      } finally {
        setIsSearching(false);
      }
    }, 320);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, mode, isOpen]);

  const handlePickTrack = (item) => {
    const hiResCover = item.artworkUrl100
      ? item.artworkUrl100.replace('100x100bb', '600x600bb')
      : '';
    setFormData((prev) => ({
      ...prev,
      title: item.trackName || '',
      artist: item.artistName || '',
      album: item.collectionName || '',
      coverUrl: hiResCover,
      previewUrl: item.previewUrl || '',
      genres: item.primaryGenreName ? [item.primaryGenreName] : [],
    }));
    setMode('manual');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.artist.trim()) return;
    onAdd({
      ...formData,
      title: formData.title.trim(),
      artist: formData.artist.trim(),
      album: formData.album.trim(),
      coverUrl: formData.coverUrl.trim(),
    });
    toast(`Added "${formData.title.trim()}"!`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Music" maxWidth="max-w-2xl">
      <div className="space-y-5">
        {/* Search vs Manual Toggle */}
        <div className="flex gap-2 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] w-fit">
          <button
            type="button"
            onClick={() => setMode('search')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              mode === 'search' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Search size={13} /> Quick Search
          </button>
          <button
            type="button"
            onClick={() => setMode('manual')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              mode === 'manual' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Edit3 size={13} /> Details / Manual
          </button>
        </div>

        {mode === 'search' ? (
          <div className="space-y-4">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any song or artist (no API key needed)…"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
              {isSearching && (
                <Loader2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 animate-spin text-[var(--accent-primary)]" />
              )}
            </div>

            {results.length > 0 ? (
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {results.map((item) => (
                  <button
                    key={item.trackId}
                    type="button"
                    data-sfx="open"
                    onClick={() => handlePickTrack(item)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[var(--border-default)] bg-[var(--bg-elevated)]">
                      <CoverImage src={item.artworkUrl100} alt={item.trackName} fallbackIcon={Music} fallbackText="" iconSize={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-sm font-semibold text-[var(--text-primary)] truncate">
                        {item.trackName}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] truncate">
                        {item.artistName}{item.collectionName ? ` · ${item.collectionName}` : ''}
                      </div>
                    </div>
                    {item.primaryGenreName && (
                      <span className="hidden sm:inline text-[10px] px-2 py-0.5 rounded-full border border-[var(--border-default)] text-[var(--text-muted)] shrink-0">
                        {item.primaryGenreName}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-xs text-[var(--text-muted)] font-serif italic">
                {query.trim().length >= 2 && !isSearching
                  ? 'No tracks found — try another query or switch to Manual.'
                  : 'Powered by iTunes Search — auto-fills cover art, album, genre & 30s preview.'}
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex gap-5">
              <div className="flex-1 space-y-3.5">
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Title *</label>
                  <input required type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Artist *</label>
                  <input required type="text" value={formData.artist} onChange={(e) => setFormData({ ...formData, artist: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Album</label>
                  <input type="text" value={formData.album} onChange={(e) => setFormData({ ...formData, album: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Cover URL</label>
                  <input type="text" value={formData.coverUrl} onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
              </div>
              {formData.coverUrl && (
                <div className="w-32 shrink-0 hidden sm:block">
                  <div className="w-full aspect-square rounded-xl overflow-hidden border border-[var(--border-default)] shadow-sm">
                    <CoverImage src={formData.coverUrl} alt="Cover preview" fallbackIcon={Music} fallbackText="" iconSize={24} />
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">Platform</label>
                <CustomSelect value={formData.platform} onChange={(e) => setFormData({ ...formData, platform: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]">
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>{p.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
                  ))}
                </CustomSelect>
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">Status</label>
                <CustomSelect value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]">
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</option>
                  ))}
                </CustomSelect>
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">Genres (comma separated)</label>
                <input type="text" value={formData.genres.join(', ')} onChange={(e) => setFormData({ ...formData, genres: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Rating (0-10)</label>
                  <input type="number" min="0" max="10" step="0.5" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">Plays</label>
                  <input type="number" min="0" value={formData.playCount} onChange={(e) => setFormData({ ...formData, playCount: parseInt(e.target.value, 10) || 0 })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--text-secondary)] mb-1">Notes</label>
              <textarea rows="3" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className="w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] resize-none" placeholder="What does this song remind you of?" />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" data-sfx="close" onClick={onClose} className="px-5 py-2 rounded-full border border-[var(--border-default)] text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-6 py-2 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium hover:bg-[var(--accent-primary-hover)] shadow-sm cursor-pointer">
                Save Track
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}
