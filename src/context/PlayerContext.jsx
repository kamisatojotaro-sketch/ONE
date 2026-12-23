import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { parseMusicLink } from '../utils/musicEmbeds';
import { getLocalAudioUrl } from '../utils/localAudioStore';

const PREF_KEY = 'one_music_player_v1';

function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    return {
      volume: typeof raw.volume === 'number' ? Math.min(1, Math.max(0, raw.volume)) : 0.75,
      position: raw.position && typeof raw.position.x === 'number' && typeof raw.position.y === 'number'
        ? raw.position
        : null,
      videoVisible: typeof raw.videoVisible === 'boolean' ? raw.videoVisible : true,
    };
  } catch {
    return { volume: 0.75, position: null, videoVisible: true };
  }
}

export function resolvePlayableTrack(raw) {
  if (!raw) return null;
  if (raw.source === 'youtube' && raw.videoId) {
    return {
      ...raw,
      id: raw.id || `yt-${raw.videoId}`,
      source: 'youtube',
    };
  }
  if (raw.hasLocalAudio) {
    return { ...raw, source: 'local' };
  }
  const parsed = parseMusicLink(raw.externalUrl);
  if (parsed?.kind === 'youtube' && parsed.id) {
    return {
      ...raw,
      source: 'youtube',
      videoId: parsed.id,
      coverUrl: raw.coverUrl || `https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg`,
    };
  }
  if (raw.previewUrl) {
    return { ...raw, source: 'preview' };
  }
  return null;
}

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const initial = loadPrefs();
  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [volume, setVolumeState] = useState(initial.volume);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const [videoVisible, setVideoVisible] = useState(initial.videoVisible);
  const [minimized, setMinimized] = useState(false);
  const [position, setPosition] = useState(initial.position);
  const [activeLocalUrl, setActiveLocalUrl] = useState('');

  const audioRef = useRef(null);
  const localUrlRef = useRef(null);
  const ytControllerRef = useRef(null);
  const currentTrackRef = useRef(null);
  const queueRef = useRef([]);
  const mediaHandlersRef = useRef({});

  currentTrackRef.current = currentTrack;
  queueRef.current = queue;

  useEffect(() => {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ volume, position, videoVisible }));
    } catch {
      // Ignore storage errors.
    }
  }, [volume, position, videoVisible]);

  const revokeLocalUrl = useCallback(() => {
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = null;
    }
    setActiveLocalUrl('');
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
    if (ytControllerRef.current?.setVolume) {
      ytControllerRef.current.setVolume(muted ? 0 : Math.round(volume * 100));
    }
  }, [volume, muted]);

  useEffect(() => () => revokeLocalUrl(), [revokeLocalUrl]);

  const stopAudioEl = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
  }, []);

  const setVolume = useCallback((v) => {
    const clamped = Math.min(1, Math.max(0, v));
    setMuted(false);
    setVolumeState(clamped);
  }, []);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  const playTrack = useCallback(async (rawTrack, queueList) => {
    const resolved = resolvePlayableTrack(rawTrack);
    if (!resolved) {
      setError('This track has no YouTube link, local file, or preview.');
      return false;
    }

    if (Array.isArray(queueList) && queueList.length > 0) {
      const cleanQueue = queueList.map(resolvePlayableTrack).filter(Boolean);
      setQueue(cleanQueue);
      queueRef.current = cleanQueue;
    } else if (!queueRef.current.some((t) => t.id === resolved.id)) {
      const nextQueue = [...queueRef.current, resolved];
      setQueue(nextQueue);
      queueRef.current = nextQueue;
    }

    setError('');
    setCurrentTime(0);
    setDuration(0);
    setIsBuffering(true);

    if (resolved.source === 'youtube') {
      stopAudioEl();
      revokeLocalUrl();
      setCurrentTrack(resolved);
      setIsPlaying(true);
      setIsBuffering(false);
      return true;
    }

    ytControllerRef.current?.pause?.();
    let src = resolved.previewUrl || '';
    if (resolved.source === 'local') {
      const loaded = await getLocalAudioUrl(resolved.id);
      if (!loaded?.url) {
        setIsBuffering(false);
        setIsPlaying(false);
        setError('Local audio file missing on this device.');
        return false;
      }
      revokeLocalUrl();
      localUrlRef.current = loaded.url;
      setActiveLocalUrl(loaded.url);
      src = loaded.url;
    } else {
      revokeLocalUrl();
    }

    setCurrentTrack(resolved);
    const el = audioRef.current;
    if (!el || !src) return false;
    try {
      el.src = src;
      el.volume = muted ? 0 : volume;
      await el.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      setError('Could not play audio stream.');
      return false;
    } finally {
      setIsBuffering(false);
    }
  }, [muted, volume, revokeLocalUrl, stopAudioEl]);

  const addToQueue = useCallback(async (rawTrack) => {
    const resolved = resolvePlayableTrack(rawTrack);
    if (!resolved) return 'invalid';

    if (!currentTrackRef.current) {
      const ok = await playTrack(resolved, [resolved]);
      return ok ? 'playing' : 'invalid';
    }

    if (queueRef.current.some((t) => t.id === resolved.id)) {
      return 'exists';
    }

    const nextQueue = [...queueRef.current, resolved];
    setQueue(nextQueue);
    queueRef.current = nextQueue;
    return 'added';
  }, [playTrack]);

  const removeFromQueue = useCallback((index) => {
    setQueue((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const next = prev.filter((_, i) => i !== index);
      queueRef.current = next;
      return next;
    });
  }, []);

  const clearQueue = useCallback(() => {
    const cur = currentTrackRef.current;
    const next = cur ? [cur] : [];
    setQueue(next);
    queueRef.current = next;
  }, []);

  const jumpToQueueIndex = useCallback((index) => {
    const target = queueRef.current[index];
    if (target) playTrack(target);
  }, [playTrack]);

  const moveQueueItem = useCallback((fromIndex, toIndex) => {
    if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
    setQueue((prev) => {
      if (fromIndex >= prev.length || toIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      queueRef.current = next;
      return next;
    });
  }, []);

  const togglePlay = useCallback(async () => {
    const track = currentTrackRef.current;
    if (!track) return;
    if (track.source === 'youtube') {
      if (isPlaying) {
        ytControllerRef.current?.pause?.();
        setIsPlaying(false);
      } else {
        ytControllerRef.current?.play?.();
        setIsPlaying(true);
      }
      return;
    }

    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        el.volume = muted ? 0 : volume;
        await el.play();
        setIsPlaying(true);
      } catch {
        setError('Could not resume playback.');
      }
    }
  }, [isPlaying, muted, volume]);

  const pauseGlobal = useCallback(() => {
    const track = currentTrackRef.current;
    if (track?.source === 'youtube') {
      ytControllerRef.current?.pause?.();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const seekTo = useCallback((sec) => {
    const safe = Math.max(0, sec);
    const track = currentTrackRef.current;
    if (!track) return;
    if (track.source === 'youtube') {
      ytControllerRef.current?.seekTo?.(safe);
      setCurrentTime(safe);
      return;
    }
    const el = audioRef.current;
    if (el) {
      el.currentTime = Math.min(el.duration || safe, safe);
      setCurrentTime(el.currentTime);
    }
  }, []);

  const stepTrack = useCallback((delta) => {
    const list = queueRef.current;
    const cur = currentTrackRef.current;
    if (!list.length || !cur) return;
    const idx = list.findIndex((t) => t.id === cur.id);
    const nextIdx = ((idx >= 0 ? idx : 0) + delta + list.length) % list.length;
    playTrack(list[nextIdx]);
  }, [playTrack]);

  const dismissPlayer = useCallback(() => {
    ytControllerRef.current?.pause?.();
    stopAudioEl();
    revokeLocalUrl();
    setCurrentTrack(null);
    setQueue([]);
    queueRef.current = [];
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setError('');
    setMinimized(false);
  }, [stopAudioEl, revokeLocalUrl]);

  // Keep latest callbacks accessible to Media Session handlers without re-registering every frame
  mediaHandlersRef.current = {
    play: async () => {
      const track = currentTrackRef.current;
      if (!track) return;
      if (track.source === 'youtube') {
        ytControllerRef.current?.play?.();
        setIsPlaying(true);
        return;
      }
      const el = audioRef.current;
      if (!el) return;
      try {
        el.volume = muted ? 0 : volume;
        await el.play();
        setIsPlaying(true);
      } catch {
        setError('Could not resume playback.');
      }
    },
    pause: () => pauseGlobal(),
    prev: () => stepTrack(-1),
    next: () => stepTrack(1),
    seek: (time) => seekTo(time),
    stop: () => dismissPlayer(),
  };

  // Standard W3C Media Session API: enables OS/lock-screen controls and reliable
  // background playback for HTML5 local audio & previews on mobile browsers.
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return undefined;
    const ms = navigator.mediaSession;

    if (!currentTrack) {
      try {
        ms.metadata = null;
        ms.playbackState = 'none';
      } catch { /* ignore */ }
      return undefined;
    }

    if (typeof MediaMetadata !== 'undefined') {
      const artwork =
        currentTrack.coverUrl && /^https?:\/\//i.test(currentTrack.coverUrl)
          ? [{ src: currentTrack.coverUrl }]
          : [];
      try {
        ms.metadata = new MediaMetadata({
          title: currentTrack.title || 'Untitled',
          artist: currentTrack.artist || '',
          album: currentTrack.album || '',
          artwork,
        });
      } catch { /* ignore */ }
    }

    const bind = (action, handler) => {
      try { ms.setActionHandler(action, handler); } catch { /* unsupported action */ }
    };

    bind('play', () => mediaHandlersRef.current.play?.());
    bind('pause', () => mediaHandlersRef.current.pause?.());
    bind('previoustrack', () => mediaHandlersRef.current.prev?.());
    bind('nexttrack', () => mediaHandlersRef.current.next?.());
    bind('stop', () => mediaHandlersRef.current.stop?.());
    bind('seekto', (details) => {
      if (typeof details?.seekTime === 'number') {
        mediaHandlersRef.current.seek?.(details.seekTime);
      }
    });

    return () => {
      ['play', 'pause', 'previoustrack', 'nexttrack', 'stop', 'seekto'].forEach((action) => {
        try { ms.setActionHandler(action, null); } catch { /* ignore */ }
      });
    };
  }, [currentTrack?.id, currentTrack?.title, currentTrack?.artist, currentTrack?.album, currentTrack?.coverUrl]);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = currentTrack
        ? (isPlaying ? 'playing' : 'paused')
        : 'none';
    } catch { /* ignore */ }
  }, [currentTrack, isPlaying]);

  const roundedPos = Math.floor(currentTime || 0);
  useEffect(() => {
    if (
      typeof navigator === 'undefined' ||
      !('mediaSession' in navigator) ||
      typeof navigator.mediaSession.setPositionState !== 'function' ||
      !currentTrack ||
      !(duration > 0)
    ) {
      return;
    }
    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: 1,
        position: Math.min(duration, Math.max(0, roundedPos)),
      });
    } catch { /* ignore */ }
  }, [currentTrack, roundedPos, duration]);

  const value = {
    currentTrack,
    queue,
    volume,
    muted,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    error,
    videoVisible,
    setVideoVisible,
    minimized,
    setMinimized,
    position,
    setPosition,
    activeLocalUrl,
    setVolume,
    toggleMute,
    playTrack,
    addToQueue,
    removeFromQueue,
    clearQueue,
    jumpToQueueIndex,
    moveQueueItem,
    togglePlay,
    pauseGlobal,
    seekTo,
    playNext: () => stepTrack(1),
    playPrev: () => stepTrack(-1),
    dismissPlayer,
    ytControllerRef,
    reportYtState: ({ playing, buffering, time, dur, err }) => {
      if (playing !== undefined) setIsPlaying(playing);
      if (buffering !== undefined) setIsBuffering(buffering);
      if (time !== undefined && Number.isFinite(time)) setCurrentTime(time);
      if (dur !== undefined && Number.isFinite(dur) && dur > 0) setDuration(dur);
      if (err !== undefined) setError(err);
    },
  };

  return (
    <PlayerContext.Provider value={value}>
      {/* Single persistent HTML5 audio element for local uploads & previews */}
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
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => {
          if (queueRef.current.length > 1) {
            stepTrack(1);
          } else {
            setIsPlaying(false);
            setCurrentTime(0);
          }
        }}
        onError={() => {
          setIsBuffering(false);
          setIsPlaying(false);
          setError('Could not play audio.');
        }}
      />
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
