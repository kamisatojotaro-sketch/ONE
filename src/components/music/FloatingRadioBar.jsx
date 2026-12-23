import React from 'react';
import { Link } from 'react-router-dom';
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Radio, Loader2, X
} from 'lucide-react';
import { useRadio } from '../../context/RadioContext';

export function FloatingRadioBar() {
  const {
    station,
    volume,
    muted,
    isPlaying,
    isBuffering,
    error,
    hasStarted,
    dismissed,
    isInlineBarOpen,
    setVolume,
    toggleMute,
    togglePlay,
    stepStation,
    dismissPlayer,
  } = useRadio();

  // Only pop up after playback starts, and hide while the full inline RadioBar is open on /music.
  if (!hasStarted || dismissed || isInlineBarOpen) return null;

  return (
    <div
      role="region"
      aria-label="Study radio mini player"
      className="fixed bottom-[68px] left-3 right-20 md:bottom-[76px] md:left-4 md:right-auto md:w-56 z-40 rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-default)] shadow-xl p-2.5 flex flex-col gap-2 transition-all duration-200"
    >
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          data-sfx="none"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause radio' : 'Play radio'}
          className="w-8 h-8 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          {isBuffering ? (
            <Loader2 size={14} className="animate-spin" />
          ) : isPlaying ? (
            <Pause size={14} />
          ) : (
            <Play size={14} className="ml-0.5" />
          )}
        </button>

        <Link to="/music" className="min-w-0 flex-1 group">
          <div className="flex items-center gap-1.5">
            <Radio
              size={11}
              className={
                isPlaying
                  ? 'text-[var(--accent-primary)] animate-pulse shrink-0'
                  : 'text-[var(--text-muted)] shrink-0'
              }
            />
            <span className="font-serif text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors">
              {station.name}
            </span>
          </div>
          <div className="text-[10px] text-[var(--text-muted)] truncate leading-tight">
            {error ? (
              <span className="text-red-400">{error}</span>
            ) : isBuffering ? (
              'Buffering…'
            ) : isPlaying ? (
              'SomaFM Live'
            ) : (
              'Paused'
            )}
          </div>
        </Link>

        <button
          type="button"
          data-sfx="close"
          onClick={dismissPlayer}
          aria-label="Stop and close radio player"
          className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
        >
          <X size={13} />
        </button>
      </div>

      {/* Compact transport + volume row */}
      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-sfx="none"
            onClick={() => stepStation(-1)}
            aria-label="Previous station"
            className="p-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipBack size={12} />
          </button>
          <button
            type="button"
            data-sfx="none"
            onClick={() => stepStation(1)}
            aria-label="Next station"
            className="p-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipForward size={12} />
          </button>
        </div>

        <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
          <button
            type="button"
            data-sfx="none"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            {muted || volume === 0 ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={muted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Radio volume"
            className="w-full max-w-[84px] h-1 accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
