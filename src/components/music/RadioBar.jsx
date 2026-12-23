import React, { useEffect } from 'react';
import { Radio, Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Loader2, X } from 'lucide-react';
import { useRadio } from '../../context/RadioContext';

export function RadioBar({ onClose }) {
  const {
    stations,
    stationIdx,
    station,
    volume,
    muted,
    isPlaying,
    isBuffering,
    error,
    setVolume,
    toggleMute,
    selectStation,
    togglePlay,
    stepStation,
    setInlineBarOpen,
  } = useRadio();

  // Hide the bottom-left mini popup while this inline bar is visible on /music.
  useEffect(() => {
    setInlineBarOpen(true);
    return () => setInlineBarOpen(false);
  }, [setInlineBarOpen]);

  return (
    <div className="mb-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] p-4 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            data-sfx="none"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause radio' : 'Play radio'}
            className="w-10 h-10 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-xs"
          >
            {isBuffering ? (
              <Loader2 size={17} className="animate-spin" />
            ) : isPlaying ? (
              <Pause size={17} />
            ) : (
              <Play size={17} className="ml-0.5" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Radio size={13} className={isPlaying ? 'text-[var(--accent-primary)] animate-pulse shrink-0' : 'text-[var(--text-muted)] shrink-0'} />
              <span className="font-serif font-semibold text-sm sm:text-base text-[var(--text-primary)] truncate">
                {station.name}
              </span>
              <span className="hidden sm:inline text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                SomaFM Live
              </span>
            </div>
            <div className="text-xs text-[var(--text-secondary)] truncate">
              {error ? <span className="text-red-400">{error}</span> : station.tag}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-sfx="none"
            onClick={() => stepStation(-1)}
            aria-label="Previous station"
            className="p-1.5 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            data-sfx="none"
            onClick={() => stepStation(1)}
            aria-label="Next station"
            className="p-1.5 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipForward size={14} />
          </button>

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[var(--border-subtle)]">
            <button
              type="button"
              data-sfx="none"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={muted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Radio volume"
              className="w-20 accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          {onClose && (
            <button
              type="button"
              data-sfx="close"
              onClick={onClose}
              aria-label="Hide radio bar"
              title="Minimize (keeps playing in bottom left)"
              className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer ml-1"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Station pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
        {stations.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            data-sfx="none"
            onClick={() => selectStation(idx)}
            className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0 border ${
              idx === stationIdx
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
