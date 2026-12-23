import React, { useState, useMemo } from 'react';
import {
  Music, Mic2, Star, Play, ChevronDown, ChevronUp,
  BarChart3, ListMusic, Disc3, Trophy
} from 'lucide-react';
import { resolvePlayableTrack } from '../../context/PlayerContext';

const PLATFORM_META = {
  spotify: { label: 'Spotify', color: '#1DB954' },
  youtube_music: { label: 'YouTube Music', color: '#E04848' },
  apple_music: { label: 'Apple Music', color: '#FA243C' },
  soundcloud: { label: 'SoundCloud', color: '#FF5500' },
  local: { label: 'Local Audio', color: 'var(--accent-primary)' },
  other: { label: 'Other', color: 'var(--text-muted)' },
};

export function MusicStats({ tracks, onOpenTrack, onArtistClick }) {
  const [expanded, setExpanded] = useState(false);

  const stats = useMemo(() => {
    if (!tracks || tracks.length === 0) return null;

    const total = tracks.length;
    const totalPlays = tracks.reduce((sum, t) => sum + (parseInt(t.playCount, 10) || 0), 0);
    const ratedTracks = tracks.filter((t) => (t.rating || 0) > 0);
    const avgRating = ratedTracks.length > 0
      ? (ratedTracks.reduce((sum, t) => sum + t.rating, 0) / ratedTracks.length).toFixed(1)
      : '—';

    const statusCounts = {};
    const artistMap = new Map();
    const genreMap = new Map();
    const platformMap = new Map();
    const playlistSet = new Set();
    const ratingBins = Array.from({ length: 10 }, (_, i) => ({ score: i + 1, count: 0 }));
    let playableCount = 0;

    tracks.forEach((t) => {
      statusCounts[t.status] = (statusCounts[t.status] || 0) + 1;
      const plays = parseInt(t.playCount, 10) || 0;

      if (resolvePlayableTrack(t)) playableCount++;
      if (t.playlist) playlistSet.add(t.playlist);

      const artist = (t.artist || 'Unknown Artist').trim();
      const prevA = artistMap.get(artist) || { name: artist, tracks: 0, plays: 0 };
      prevA.tracks += 1;
      prevA.plays += plays;
      artistMap.set(artist, prevA);

      (t.genres || []).forEach((g) => {
        const clean = g.trim();
        if (clean) genreMap.set(clean, (genreMap.get(clean) || 0) + 1);
      });

      const plat = PLATFORM_META[t.platform] ? t.platform : 'other';
      platformMap.set(plat, (platformMap.get(plat) || 0) + 1);

      if (t.rating > 0) {
        const bin = Math.min(10, Math.max(1, Math.round(t.rating)));
        ratingBins[bin - 1].count += 1;
      }
    });

    const sortByPlays = totalPlays > 0;
    const topArtists = Array.from(artistMap.values())
      .sort((a, b) => (sortByPlays ? b.plays - a.plays || b.tracks - a.tracks : b.tracks - a.tracks))
      .slice(0, 5);
    const maxArtistMetric = Math.max(1, ...topArtists.map((a) => (sortByPlays ? a.plays : a.tracks)));

    const topGenres = Array.from(genreMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const platforms = Array.from(platformMap.entries())
      .map(([key, count]) => ({ key, count, pct: (count / total) * 100, ...(PLATFORM_META[key] || PLATFORM_META.other) }))
      .sort((a, b) => b.count - a.count);

    const mostPlayed = [...tracks]
      .filter((t) => (parseInt(t.playCount, 10) || 0) > 0)
      .sort((a, b) => (parseInt(b.playCount, 10) || 0) - (parseInt(a.playCount, 10) || 0))
      .slice(0, 5);

    const maxBin = Math.max(1, ...ratingBins.map((b) => b.count));

    return {
      total,
      totalPlays,
      avgRating,
      statusCounts,
      uniqueArtists: artistMap.size,
      playlistCount: playlistSet.size,
      playableCount,
      topArtists,
      maxArtistMetric,
      sortByPlays,
      topGenres,
      platforms,
      mostPlayed,
      ratingBins,
      maxBin,
    };
  }, [tracks]);

  if (!stats) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'listening': return 'var(--accent-primary)';
      case 'loved': return 'var(--badge-recommended-bg)';
      case 'on_repeat': return 'var(--badge-highly-rec-bg)';
      case 'archived': return 'var(--badge-not-rec-bg)';
      default: return 'var(--border-default)';
    }
  };

  const statusBars = ['listening', 'loved', 'on_repeat', 'archived']
    .filter((s) => stats.statusCounts[s] > 0)
    .map((s) => ({
      status: s,
      count: stats.statusCounts[s],
      percent: (stats.statusCounts[s] / stats.total) * 100,
      color: getStatusColor(s),
    }));

  const topStatus = statusBars.length > 0
    ? [...statusBars].sort((a, b) => b.count - a.count)[0].status.replace('_', ' ')
    : 'N/A';

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 sm:p-6 mb-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-xl text-[var(--text-primary)]">Library Overview</h3>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
        >
          <BarChart3 size={13} />
          {expanded ? 'Hide Stats' : 'Detailed Stats'}
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      {/* Core 4 KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
            <Music size={15} className="shrink-0" />
            <span className="text-xs uppercase tracking-wider truncate">Total Tracks</span>
          </div>
          <span className="font-mono text-2xl sm:text-3xl font-light text-[var(--text-primary)]">{stats.total}</span>
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
            <Play size={15} className="shrink-0" />
            <span className="text-xs uppercase tracking-wider truncate">Total Plays</span>
          </div>
          <span className="font-mono text-2xl sm:text-3xl font-light text-[var(--text-primary)]">{stats.totalPlays.toLocaleString()}</span>
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
            <Star size={15} className="shrink-0" />
            <span className="text-xs uppercase tracking-wider truncate">Avg Rating</span>
          </div>
          <span className="font-mono text-2xl sm:text-3xl font-light text-[var(--text-primary)]">{stats.avgRating}</span>
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 text-[var(--text-muted)] mb-1">
            <Mic2 size={15} className="shrink-0" />
            <span className="text-xs uppercase tracking-wider truncate">Top Status</span>
          </div>
          <span className="font-serif text-xl sm:text-2xl font-light text-[var(--text-primary)] capitalize truncate">{topStatus}</span>
        </div>
      </div>

      {/* Status Distribution */}
      <div>
        <div className="flex justify-between text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
          <span>Status Distribution</span>
          <span className="font-mono normal-case">{stats.playableCount}/{stats.total} playable</span>
        </div>
        <div className="w-full h-3 flex rounded-full overflow-hidden mb-3 bg-[var(--bg-elevated)]">
          {statusBars.map((bar) => (
            <div
              key={bar.status}
              style={{ width: `${bar.percent}%`, backgroundColor: bar.color }}
              title={`${bar.status.replace('_', ' ')}: ${bar.count}`}
              className="h-full"
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          {statusBars.map((bar) => (
            <div key={bar.status} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: bar.color }} />
              <span className="text-[var(--text-secondary)] capitalize">{bar.status.replace('_', ' ')}</span>
              <span className="text-[var(--text-muted)]">({bar.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Statistics Panel */}
      {expanded && (
        <div className="pt-5 border-t border-[var(--border-subtle)] space-y-6">
          {/* Secondary summary strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-center">
              <div className="font-mono text-lg font-semibold text-[var(--text-primary)]">{stats.uniqueArtists}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] flex items-center justify-center gap-1">
                <Mic2 size={11} /> Artists
              </div>
            </div>
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-center">
              <div className="font-mono text-lg font-semibold text-[var(--text-primary)]">{stats.playlistCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] flex items-center justify-center gap-1">
                <ListMusic size={11} /> Playlists
              </div>
            </div>
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-center">
              <div className="font-mono text-lg font-semibold text-[var(--text-primary)]">{stats.playableCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] flex items-center justify-center gap-1">
                <Disc3 size={11} /> Playable
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Artists */}
            <div className="space-y-2.5">
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                Top Artists ({stats.sortByPlays ? 'by plays' : 'by tracks'})
              </div>
              <div className="space-y-2">
                {stats.topArtists.map((a) => {
                  const val = stats.sortByPlays ? a.plays : a.tracks;
                  return (
                    <div key={a.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs gap-2">
                        {onArtistClick ? (
                          <button
                            type="button"
                            onClick={() => onArtistClick(a.name)}
                            title={`View ${a.name}'s discography`}
                            className="font-serif text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:underline truncate text-left cursor-pointer"
                          >
                            {a.name}
                          </button>
                        ) : (
                          <span className="font-serif text-[var(--text-primary)] truncate">{a.name}</span>
                        )}
                        <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                          {stats.sortByPlays ? `${a.plays} plays · ${a.tracks}t` : `${a.tracks} track${a.tracks === 1 ? '' : 's'}`}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent-primary)]"
                          style={{ width: `${(val / stats.maxArtistMetric) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Platform Breakdown + Top Genres */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                  Sources &amp; Platforms
                </div>
                <div className="w-full h-2.5 flex rounded-full overflow-hidden bg-[var(--bg-elevated)]">
                  {stats.platforms.map((p) => (
                    <div
                      key={p.key}
                      style={{ width: `${p.pct}%`, backgroundColor: p.color }}
                      title={`${p.label}: ${p.count}`}
                      className="h-full"
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  {stats.platforms.map((p) => (
                    <span key={p.key} className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                      <span className="text-[var(--text-secondary)]">{p.label}</span>
                      <span className="text-[var(--text-muted)] font-mono">({p.count})</span>
                    </span>
                  ))}
                </div>
              </div>

              {stats.topGenres.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                    Top Genres
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stats.topGenres.map(([genre, count]) => (
                      <span
                        key={genre}
                        className="text-xs px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        {genre} <span className="font-mono text-[var(--text-muted)]">{count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Most Played Tracks */}
            {stats.mostPlayed.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium flex items-center gap-1.5">
                  <Trophy size={12} className="text-[var(--accent-primary)]" /> Most Played Tracks
                </div>
                <div className="space-y-1">
                  {stats.mostPlayed.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onOpenTrack?.(t)}
                      className="w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg hover:bg-[var(--bg-elevated)] text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[10px] text-[var(--text-muted)] w-4">{i + 1}.</span>
                        <span className="font-serif text-xs sm:text-sm text-[var(--text-primary)] truncate">{t.title}</span>
                        <span className="text-[11px] text-[var(--text-muted)] truncate hidden sm:inline">· {t.artist}</span>
                      </div>
                      <span className="font-mono text-xs text-[var(--accent-primary)] shrink-0">{t.playCount}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Rating Histogram */}
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                Rating Distribution (1–10)
              </div>
              <div className="flex items-end gap-1.5 h-20 pt-2">
                {stats.ratingBins.map((b) => (
                  <div key={b.score} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      title={`${b.score}/10: ${b.count} tracks`}
                      style={{ height: b.count > 0 ? `${Math.max(12, (b.count / stats.maxBin) * 100)}%` : '3px' }}
                      className={`w-full rounded-t-sm transition-all ${
                        b.count > 0 ? 'bg-[var(--accent-primary)]' : 'bg-[var(--bg-elevated)]'
                      }`}
                    />
                    <span className="text-[9px] font-mono text-[var(--text-muted)]">{b.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
