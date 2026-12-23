import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

// All streams verified HTTP 200 (audio/mpeg) from SomaFM (listener-supported free radio).
export const RADIO_STATIONS = [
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
    const idx = RADIO_STATIONS.findIndex((s) => s.id === raw.stationId);
    return {
      stationIdx: idx >= 0 ? idx : 0,
      volume: typeof raw.volume === 'number' ? Math.min(1, Math.max(0, raw.volume)) : 0.65,
    };
  } catch {
    return { stationIdx: 0, volume: 0.65 };
  }
}

const RadioContext = createContext(null);

export function RadioProvider({ children }) {
  const initial = loadPrefs();
  const [stationIdx, setStationIdx] = useState(initial.stationIdx);
  const [volume, setVolumeState] = useState(initial.volume);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [error, setError] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isInlineBarOpen, setInlineBarOpen] = useState(false);
  const audioRef = useRef(null);

  const station = RADIO_STATIONS[stationIdx];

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

  const setVolume = useCallback((v) => {
    const clamped = Math.min(1, Math.max(0, v));
    setMuted(false);
    setVolumeState(clamped);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  const playStation = useCallback(async (idx) => {
    const target = RADIO_STATIONS[idx];
    const el = audioRef.current;
    if (!el || !target) return;
    setError('');
    setIsBuffering(true);
    setStationIdx(idx);
    setHasStarted(true);
    setDismissed(false);
    try {
      if (el.src !== target.url) {
        el.src = target.url;
      }
      el.volume = muted ? 0 : volume;
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setError('Stream unavailable right now.');
    } finally {
      setIsBuffering(false);
    }
  }, [muted, volume]);

  const selectStation = useCallback((idx) => {
    if (isPlaying) {
      playStation(idx);
    } else {
      setStationIdx(idx);
      setError('');
    }
  }, [isPlaying, playStation]);

  const togglePlay = useCallback(async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    } else {
      await playStation(stationIdx);
    }
  }, [isPlaying, playStation, stationIdx]);

  const stepStation = useCallback((delta) => {
    const next = (stationIdx + delta + RADIO_STATIONS.length) % RADIO_STATIONS.length;
    if (isPlaying) {
      playStation(next);
    } else {
      setStationIdx(next);
      setError('');
    }
  }, [stationIdx, isPlaying, playStation]);

  const dismissPlayer = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
    setIsPlaying(false);
    setIsBuffering(false);
    setError('');
    setDismissed(true);
    setHasStarted(false);
  }, []);

  const value = {
    stations: RADIO_STATIONS,
    stationIdx,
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
    playStation,
    selectStation,
    togglePlay,
    stepStation,
    dismissPlayer,
    setInlineBarOpen,
  };

  return (
    <RadioContext.Provider value={value}>
      {/* Single persistent audio element mounted above all routes */}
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
      {children}
    </RadioContext.Provider>
  );
}

export function useRadio() {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error('useRadio must be used inside RadioProvider');
  return ctx;
}
