import React, { useState, useEffect, useRef } from 'react';
import { Radio, Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Loader2, X } from 'lucide-react';

// All streams verified HTTP 200 (audio/mpeg) from SomaFM (listener-supported free radio).
const STATIONS = [
  { id: 'groovesalad', name: 'Groove Salad', tag: 'Ambient · Downtempo', url: 'https://ice1.somafm.com/groovesalad-128-mp3' },
  { id: 'fluid', name: 'Fluid', tag: 'Instrumental Beats', url: 'https://ice1.somafm.com/fluid-128-mp3' },
  { id: 'dronezone', name: 'Drone Zone', tag: 'Deep Focus Ambient', url: 'https://ice1.somafm.com/dronezone-128-mp3' },
  { id: 'lush', name: 'Lush', tag: 'Dreamy Electronic', url: 'https://ice1.somafm.com/lush-128-mp3' },
  { id: 'beatblender', name: 'Beat Blender', tag: 'Chill Electronic', url: 'https://ice1.somafm.com/beatblender-128-mp3' },
  { id: 'spacestation', name: 'Space Station', tag: 'Space Ambient', url: 'https://ice1.somafm.com/spacestation-128-mp3' },
  { id: 'deepspaceone', name: 'Deep Space One', tag: 'Atmospheres', url: 'https://ice1.somafm.com/deepspaceone-128-mp3' },
  { id: 'vaporwaves', name: 'Vaporwaves', tag: 'Vaporwave · Synth', url: 'https://ice1.somafm.com/vaporwaves-128-mp3' },
];

const PREF_KEY = 'one_music_radio_v1';

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    const idx = STATIONS.findIndex((s) => s.id === raw.stationId);
    return {
      stationIdx: idx >= 0 ? idx : 0,
      volume: typeof raw.volume === 'number' ? Math.min(1, Math.max(0, raw.volume)) : 0.65,
    };
  } catch {
    return { stationIdx: 0, volume: 0.65 };
  }
}

export function RadioBar({ onClose }) {
  const initial = loadPrefs();
  const [stationIdx, setStationIdx] = useState(initial.stationIdx);
  const [volume, setVolume] = useState(initial.volume);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [error, setError] = useState('');
  const audioRef = useRef(null);

  const station = STATIONS[stationIdx];

  useEffect(() => {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ stationId: station.id, volume }));
    } catch {
      // Ignore storage errors.
    }
  }, [station.id, volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.load();
      }
    };
  }, []);

  const playStation = async (idx) => {
    const target = STATIONS[idx];
    const el = audioRef.current;
    if (!el || !target) return;
    setError('');
    setIsBuffering(true);
    setStationIdx(idx);
    try {
      el.src = target.url;
      el.volume = muted ? 0 : volume;
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setError('Stream unavailable right now.');
    } finally {
      setIsBuffering(false);
    }
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    } else {
      await playStation(stationIdx);
    }
  };

  const stepStation = (delta) => {
    const next = (stationIdx + delta + STATIONS.length) % STATIONS.length;
    if (isPlaying) {
      playStation(next);
    } else {
      setStationIdx(next);
      setError('');
    }
  };

  return (
    <div className="mb-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] p-4 shadow-sm space-y-3">
      <audio
        ref={audioRef}
        preload="none"
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
          setError('');
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsBuffering(false);
          setIsPlaying(false);
          setError('Could not connect to radio stream.');
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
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
            onClick={() => stepStation(-1)}
            aria-label="Previous station"
            className="p-1.5 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipBack size={14} />
          </button>
          <button
            type="button"
            onClick={() => stepStation(1)}
            aria-label="Next station"
            className="p-1.5 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <SkipForward size={14} />
          </button>

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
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
              onChange={(e) => {
                setMuted(false);
                setVolume(parseFloat(e.target.value));
              }}
              aria-label="Radio volume"
              className="w-20 accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          {onClose && (
            <button
              type="button"
              data-sfx="close"
              onClick={onClose}
              aria-label="Close radio"
              className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer ml-1"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Station pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
        {STATIONS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => (isPlaying ? playStation(idx) : setStationIdx(idx))}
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
