import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Star, Play, Pause, Trash2, Music } from 'lucide-react';
import { CustomSelect } from '../shared/CustomSelect';
import CoverImage from '../shared/CoverImage';
import { useFeedback } from '../../context/FeedbackContext';

const STATUSES = ['listening', 'loved', 'on_repeat', 'archived'];

const getStatusStyles = (status) => {
  switch (status) {
    case 'listening': return 'bg-[var(--accent-primary)] text-white';
    case 'loved': return 'bg-[var(--badge-recommended-bg)] text-white';
    case 'on_repeat': return 'bg-[var(--badge-highly-rec-bg)] text-[var(--badge-highly-rec-text)]';
    case 'archived': return 'bg-[var(--badge-not-rec-bg)] text-[var(--badge-not-rec-text)]';
    default: return 'bg-[var(--border-default)] text-[var(--text-secondary)]';
  }
};

export function MusicDetail({ track, isOpen, onClose, onUpdate, onDelete }) {
  const [formData, setFormData] = useState({});
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const dirtyRef = useRef(false);
  const latestRef = useRef({});
  const previewRef = useRef(null);
  const { confirm, toast } = useFeedback();

  useEffect(() => {
    if (track) {
      setFormData(track);
      latestRef.current = track;
      dirtyRef.current = false;
      setIsPlayingPreview(false);
    }
  }, [track]);

  const flushAndClose = useCallback(() => {
    if (previewRef.current) {
      previewRef.current.pause();
    }
    setIsPlayingPreview(false);
    if (dirtyRef.current && track?.id) {
      onUpdate(track.id, latestRef.current);
      dirtyRef.current = false;
    }
    onClose();
  }, [track?.id, onUpdate, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') flushAndClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, flushAndClose]);

  if (!isOpen || !track) return null;

  const handleChange = (field, value, immediate = false) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      latestRef.current = next;
      if (immediate) {
        dirtyRef.current = false;
        onUpdate(track.id, next);
      } else {
        dirtyRef.current = true;
      }
      return next;
    });
  };

  const handleBlur = () => {
    if (dirtyRef.current) {
      onUpdate(track.id, latestRef.current);
      dirtyRef.current = false;
    }
  };

  const togglePreview = () => {
    const el = previewRef.current;
    if (!el) return;
    if (isPlayingPreview) {
      el.pause();
      setIsPlayingPreview(false);
    } else {
      el.volume = 0.7;
      el.play().then(() => setIsPlayingPreview(true)).catch(() => toast('Preview unavailable.', 'error'));
    }
  };

  const handleDelete = async () => {
    const ok = await confirm({
      title: `Remove "${track.title}"?`,
      message: 'This track will be permanently removed from your music archive.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    dirtyRef.current = false;
    if (previewRef.current) previewRef.current.pause();
    await onDelete(track.id);
    toast(`Removed "${track.title}".`, 'info');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/50 backdrop-blur-sm"
      onClick={flushAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col md:flex-row overflow-hidden shadow-2xl relative"
      >
        <button
          type="button"
          onClick={flushAndClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Left column - Cover */}
        <div className="w-full md:w-2/5 h-56 md:h-full relative bg-[var(--bg-elevated)] flex-shrink-0">
          <CoverImage
            src={formData.coverUrl}
            alt={formData.title}
            fallbackIcon={Music}
            fallbackText="No Artwork"
            iconSize={48}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col justify-end p-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-1 drop-shadow-lg leading-tight">{formData.title}</h2>
            <p className="text-white/90 text-base sm:text-lg mb-0.5 drop-shadow-md">{formData.artist}</p>
            <p className="text-white/70 text-xs sm:text-sm font-serif italic drop-shadow-md">{formData.album}</p>
            {formData.previewUrl && (
              <div className="mt-3">
                <audio
                  ref={previewRef}
                  src={formData.previewUrl}
                  onEnded={() => setIsPlayingPreview(false)}
                />
                <button
                  type="button"
                  onClick={togglePreview}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-[#1E2619] text-xs font-semibold hover:bg-white transition-colors cursor-pointer shadow"
                >
                  {isPlayingPreview ? <Pause size={13} /> : <Play size={13} />}
                  {isPlayingPreview ? 'Pause Preview' : 'Play 30s Preview'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right column - Details & Edit */}
        <div className="w-full md:w-3/5 p-5 sm:p-6 overflow-y-auto flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex-1 min-w-[125px]">
              <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Status</label>
              <CustomSelect
                value={formData.status || 'listening'}
                onChange={(e) => handleChange('status', e.target.value, true)}
                className={`text-sm px-3 py-1.5 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] font-medium appearance-none cursor-pointer w-full ${getStatusStyles(formData.status)}`}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                    {s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                  </option>
                ))}
              </CustomSelect>
            </div>

            <div className="flex-1 min-w-[105px]">
              <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Rating</label>
              <div className="flex items-center gap-1 bg-[var(--bg-base)] px-3 py-1.5 rounded-lg border border-[var(--border-default)]">
                <Star size={14} className="text-[var(--badge-highly-rec-bg)]" />
                <input
                  type="number" min="0" max="10" step="0.5"
                  value={formData.rating ?? 0}
                  onChange={(e) => handleChange('rating', Math.min(10, Math.max(0, parseFloat(e.target.value) || 0)))}
                  onBlur={handleBlur}
                  className="w-12 bg-transparent text-sm font-medium focus:outline-none"
                />
                <span className="text-sm text-[var(--text-muted)]">/ 10</span>
              </div>
            </div>

            <div className="flex-1 min-w-[105px]">
              <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Plays</label>
              <div className="flex items-center gap-1 bg-[var(--bg-base)] px-3 py-1.5 rounded-lg border border-[var(--border-default)]">
                <Play size={14} className="text-[var(--text-muted)]" />
                <input
                  type="number" min="0"
                  value={formData.playCount ?? 0}
                  onChange={(e) => handleChange('playCount', Math.max(0, parseInt(e.target.value, 10) || 0))}
                  onBlur={handleBlur}
                  className="w-16 bg-transparent text-sm font-medium focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-[140px] flex flex-col">
            <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-2">Notes & Thoughts</label>
            <textarea
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              onBlur={handleBlur}
              placeholder="What do you feel when listening to this?"
              className="flex-1 w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-xl p-4 text-[var(--text-primary)] font-serif italic text-base leading-relaxed focus:outline-none focus:border-[var(--accent-primary)] resize-none"
            />
          </div>

          {formData.genres?.length > 0 && (
            <div>
              <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-2">Genres</label>
              <div className="flex flex-wrap gap-2">
                {formData.genres.map((g) => (
                  <span key={g} className="text-xs px-2.5 py-1 rounded-full border border-[var(--tag-border)] text-[var(--tag-text)]">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[var(--border-subtle)] flex justify-between items-center mt-auto">
            <div className="text-xs text-[var(--text-muted)] italic font-serif">
              Added {formData.createdAt ? new Date(formData.createdAt).toLocaleDateString() : '—'}
            </div>
            <button
              type="button"
              onClick={handleDelete}
              className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors cursor-pointer"
              title="Delete Track"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
