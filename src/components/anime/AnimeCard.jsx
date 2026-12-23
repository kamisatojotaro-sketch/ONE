import React from 'react';
import { Tv, Plus, Star } from 'lucide-react';
import CoverImage from '../shared/CoverImage';

const STATUS_COLORS = {
  watching: 'bg-[#6B7F5E]/15 text-[#6B7F5E] border-[#6B7F5E]/25',
  completed: 'bg-[#D4A373]/15 text-[#D4A373] border-[#D4A373]/25',
  dropped: 'bg-[#C75B3B]/15 text-[#C75B3B] border-[#C75B3B]/25',
  plan_to_watch: 'bg-[#8A8A8A]/15 text-[#8A8A8A] border-[#8A8A8A]/25',
  on_hold: 'bg-[#8B7355]/15 text-[#8B7355] border-[#8B7355]/25'
};

const STATUS_LABELS = {
  watching: 'Watching',
  completed: 'Completed',
  dropped: 'Dropped',
  plan_to_watch: 'Plan to Watch',
  on_hold: 'On Hold'
};

export default function AnimeCard({ anime, onClick, onIncrementEp }) {
  const {
    title,
    coverUrl,
    season,
    status,
    genres = [],
    episodesWatched = 0,
    totalEpisodes,
    rating,
    synopsis,
    updatedAt
  } = anime;

  const yearMatch = season ? season.match(/\d{4}/) : null;
  const yearStr = yearMatch ? ` (${yearMatch[0]})` : '';
  const progressText = totalEpisodes
    ? `${episodesWatched}/${totalEpisodes} eps`
    : `${episodesWatched} eps`;
  const pct = totalEpisodes ? Math.min(100, Math.round((episodesWatched / totalEpisodes) * 100)) : 0;
  const canIncrement = !totalEpisodes || episodesWatched < totalEpisodes;

  const dateStr = updatedAt
    ? new Date(updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : '—';

  return (
    <div
      onClick={onClick}
      data-sfx="open"
      className="flex flex-col bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex p-4 gap-4 flex-1">
        {/* Thumbnail */}
        <div className="w-24 h-36 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <CoverImage src={coverUrl} alt={title} fallbackIcon={Tv} fallbackText="No Image" iconSize={24} />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-serif text-[var(--text-primary)] text-lg font-medium leading-tight line-clamp-2">
              <span className="text-sm mr-1 text-[var(--accent-primary)]">◯</span>
              {title}
              <span className="text-xs text-[var(--text-muted)] font-sans">{yearStr}</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-1 mb-2">
            <span className={`text-[11px] px-2 py-0.5 rounded-full border ${STATUS_COLORS[status] || STATUS_COLORS.plan_to_watch}`}>
              {STATUS_LABELS[status] || 'Unknown'}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] font-mono">
              {progressText}
            </span>
            {rating > 0 && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-mono text-[var(--text-secondary)]">
                <Star size={11} className="fill-[#D4A843] text-[#D4A843]" />
                {rating}
              </span>
            )}
          </div>

          {totalEpisodes > 0 && (
            <div className="h-1.5 w-full bg-[var(--bg-elevated)] rounded-full overflow-hidden mb-2">
              <div className="h-full bg-[var(--accent-primary)] transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
          )}

          <div className="flex flex-wrap gap-1 mb-2">
            {genres.slice(0, 3).map((g, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]">
                {g}
              </span>
            ))}
            {genres.length > 3 && (
              <span className="text-[10px] px-1 py-0.5 text-[var(--text-muted)]">+{genres.length - 3}</span>
            )}
          </div>

          {synopsis && (
            <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-auto">
              {synopsis}
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-[var(--bg-base)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <span className="text-[11px] font-serif italic text-[var(--text-muted)] truncate">
          Updated {dateStr}
        </span>
        {onIncrementEp && canIncrement && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIncrementEp(anime);
            }}
            className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--accent-primary)] hover:text-white hover:border-[var(--accent-primary)] transition-colors cursor-pointer shrink-0"
            title="Watch +1 episode"
          >
            <Plus size={11} /> 1 Ep
          </button>
        )}
      </div>
    </div>
  );
}
