import React from 'react';
import { Star, Play, Pause, Music, ListPlus, Check } from 'lucide-react';
import CoverImage from '../shared/CoverImage';

const getStatusStyles = (status) => {
  switch (status) {
    case 'listening': return 'bg-[var(--accent-primary)] text-white';
    case 'loved': return 'bg-[var(--badge-recommended-bg)] text-white';
    case 'on_repeat': return 'bg-[var(--badge-highly-rec-bg)] text-[var(--badge-highly-rec-text)]';
    case 'archived': return 'bg-[var(--badge-not-rec-bg)] text-[var(--badge-not-rec-text)]';
    default: return 'bg-[var(--border-default)] text-[var(--text-secondary)]';
  }
};

const getPlatformStyles = (platform) => {
  switch (platform) {
    case 'spotify': return 'text-[#1DB954] border-[#1DB954] bg-[#1DB954]/10';
    case 'youtube_music': return 'text-[#FF0000] border-[#FF0000] bg-[#FF0000]/10';
    case 'apple_music': return 'text-[#FA243C] border-[#FA243C] bg-[#FA243C]/10';
    case 'soundcloud': return 'text-[#FF5500] border-[#FF5500] bg-[#FF5500]/10';
    case 'local': return 'text-[var(--accent-primary)] border-[var(--accent-primary)] bg-[var(--accent-primary)]/10';
    default: return 'text-[var(--text-muted)] border-[var(--border-default)] bg-[var(--bg-elevated)]';
  }
};

const formatLabel = (str) => {
  if (!str) return 'Unknown';
  return str.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export function MusicCard({
  track,
  onClick,
  onPlay,
  onAddToQueue,
  onArtistClick,
  isCurrentPlaying = false,
  isSelected = false,
  onToggleSelect,
}) {
  return (
    <div
      onClick={() => onClick(track)}
      data-sfx="open"
      className={`group relative flex flex-col cursor-pointer border bg-[var(--bg-surface)] rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md p-4 ${
        isSelected
          ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/30'
          : 'border-[var(--border-default)]'
      }`}
    >
      <div className="flex gap-4">
        {/* Cover + Top-Left Select Circle */}
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden border border-[var(--border-default)] shadow-sm bg-[var(--bg-elevated)]">
          <CoverImage src={track.coverUrl} alt={track.title} fallbackIcon={Music} fallbackText="" iconSize={26} />
          {onToggleSelect && (
            <button
              type="button"
              data-sfx="none"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSelect(track.id);
              }}
              aria-label={isSelected ? `Deselect ${track.title}` : `Select ${track.title}`}
              aria-pressed={isSelected}
              title={isSelected ? 'Deselect' : 'Select track'}
              className={`absolute top-1.5 left-1.5 z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer touch-manipulation ${
                isSelected
                  ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white shadow'
                  : 'bg-black/45 border-white/80 hover:border-white hover:bg-black/65 backdrop-blur-xs'
              }`}
            >
              {isSelected && <Check size={13} strokeWidth={3} />}
            </button>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-serif text-lg text-[var(--text-primary)] font-medium leading-tight truncate">
              {track.title}
            </h3>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap shrink-0 ${getStatusStyles(track.status)}`}>
              {formatLabel(track.status)}
            </span>
          </div>

          {onArtistClick && track.artist ? (
            <button
              type="button"
              data-sfx="none"
              onClick={(e) => {
                e.stopPropagation();
                onArtistClick(track.artist, track);
              }}
              title={`View ${track.artist}'s discography`}
              className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:underline truncate mt-1 text-left w-fit max-w-full cursor-pointer touch-manipulation"
            >
              {track.artist}
            </button>
          ) : (
            <div className="text-sm text-[var(--text-secondary)] truncate mt-1">
              {track.artist}
            </div>
          )}

          <div className="text-xs text-[var(--text-muted)] italic font-serif truncate mt-0.5">
            {track.album || 'Single'}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-2">
            <span className={`text-[9px] px-1.5 py-0.5 rounded border uppercase tracking-wide font-medium ${getPlatformStyles(track.platform)}`}>
              {formatLabel(track.platform)}
            </span>
            {track.hasLocalAudio && (
              <span className="text-[9px] px-1.5 py-0.5 rounded border border-[var(--accent-primary)]/40 text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 uppercase tracking-wide font-medium">
                Local
              </span>
            )}
            {track.externalUrl && (
              <span className="text-[9px] px-1.5 py-0.5 rounded border border-[var(--border-default)] text-[var(--text-muted)] bg-[var(--bg-elevated)] uppercase tracking-wide font-medium">
                Embed
              </span>
            )}
          </div>
        </div>
      </div>

      {track.genres?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {track.genres.slice(0, 3).map(genre => (
            <span key={genre} className="text-[10px] px-2 py-0.5 rounded-full border border-[var(--tag-border)] text-[var(--tag-text)] bg-[var(--tag-bg)]">
              {genre}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)] mt-3 pt-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 font-mono">
            <Play size={12} className="opacity-70" />
            <span>{track.playCount || 0} plays</span>
          </div>
          {track.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-[var(--badge-highly-rec-bg)] text-[var(--badge-highly-rec-bg)] opacity-90" />
              <span>{track.rating}/10</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {onAddToQueue && (
            <button
              type="button"
              data-sfx="none"
              onClick={(e) => {
                e.stopPropagation();
                onAddToQueue(track);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer touch-manipulation"
              title="Add to queue"
              aria-label={`Add ${track.title} to queue`}
            >
              <ListPlus size={12} /> Queue
            </button>
          )}
          {onPlay && (
            <button
              type="button"
              data-sfx="none"
              onClick={(e) => {
                e.stopPropagation();
                onPlay(track);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer touch-manipulation ${
                isCurrentPlaying
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white hover:border-[var(--accent-primary)]'
              }`}
              title={isCurrentPlaying ? 'Pause' : 'Play in mini player'}
              aria-label={isCurrentPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
            >
              {isCurrentPlaying ? <Pause size={11} /> : <Play size={11} />}
              {isCurrentPlaying ? 'Pause' : 'Play'}
            </button>
          )}
        </div>
      </div>

      {track.notes && (
        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-3 italic opacity-80 border-t border-[var(--border-subtle)] pt-3">
          "{track.notes}"
        </p>
      )}
    </div>
  );
}
