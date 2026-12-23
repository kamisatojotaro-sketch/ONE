import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  Loader2, X, ChevronDown, ChevronUp, Music
} from 'lucide-react';
import { usePlayer } from '../../context/PlayerContext';
import { loadYouTubeIframeApi } from '../../utils/ytIframeApi';
import CoverImage from '../shared/CoverImage';

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function FloatingMiniPlayer() {
  const {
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
    setVolume,
    toggleMute,
    togglePlay,
    seekTo,
    playNext,
    playPrev,
    dismissPlayer,
    ytControllerRef,
    reportYtState,
  } = usePlayer();

  const ytHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytTimerRef = useRef(null);
  const mountedVideoIdRef = useRef(null);
  const reportRef = useRef(reportYtState);
  const nextRef = useRef(playNext);
  const volRef = useRef({ volume, muted });

  reportRef.current = reportYtState;
  nextRef.current = playNext;
  volRef.current = { volume, muted };

  const videoId = currentTrack?.source === 'youtube' ? currentTrack.videoId : null;

  useEffect(() => {
    const stopTimer = () => {
      if (ytTimerRef.current) {
        clearInterval(ytTimerRef.current);
        ytTimerRef.current = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      ytTimerRef.current = setInterval(() => {
        const p = ytPlayerRef.current;
        if (!p || typeof p.getCurrentTime !== 'function') return;
        const time = p.getCurrentTime();
        const dur = typeof p.getDuration === 'function' ? p.getDuration() : 0;
        reportRef.current({ time, dur });
      }, 400);
    };

    if (!videoId) {
      stopTimer();
      mountedVideoIdRef.current = null;
      ytControllerRef.current = null;
      if (ytPlayerRef.current?.destroy) {
        try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
      }
      ytPlayerRef.current = null;
      return undefined;
    }

    // Reuse existing YT.Player instance when switching songs so it feels instant
    if (ytPlayerRef.current && typeof ytPlayerRef.current.loadVideoById === 'function') {
      if (mountedVideoIdRef.current !== videoId) {
        mountedVideoIdRef.current = videoId;
        ytPlayerRef.current.loadVideoById(videoId);
        reportRef.current({ time: 0, dur: 0, err: '', buffering: true });
      }
      return undefined;
    }

    let cancelled = false;
    mountedVideoIdRef.current = videoId;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !ytHostRef.current) return;
        const node = document.createElement('div');
        ytHostRef.current.innerHTML = '';
        ytHostRef.current.appendChild(node);

        ytPlayerRef.current = new YT.Player(node, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '126',
          playerVars: {
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              const v = volRef.current;
              ev.target.setVolume(v.muted ? 0 : Math.round(v.volume * 100));
              ytControllerRef.current = {
                play: () => ytPlayerRef.current?.playVideo?.(),
                pause: () => ytPlayerRef.current?.pauseVideo?.(),
                seekTo: (sec) => ytPlayerRef.current?.seekTo?.(sec, true),
                setVolume: (pct) => {
                  const p = ytPlayerRef.current;
                  if (!p?.setVolume) return;
                  if (pct === 0) p.mute?.();
                  else {
                    p.unMute?.();
                    p.setVolume(pct);
                  }
                },
              };
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const S = YT.PlayerState;
              if (ev.data === S.PLAYING) {
                reportRef.current({ playing: true, buffering: false, err: '' });
                startTimer();
              } else if (ev.data === S.BUFFERING) {
                reportRef.current({ buffering: true });
              } else if (ev.data === S.PAUSED) {
                reportRef.current({ playing: false, buffering: false });
                stopTimer();
              } else if (ev.data === S.ENDED) {
                stopTimer();
                if (queue.length > 1) {
                  nextRef.current();
                } else {
                  reportRef.current({ playing: false, buffering: false, time: 0 });
                }
              }
            },
            onError: () => {
              if (cancelled) return;
              stopTimer();
              reportRef.current({
                playing: false,
                buffering: false,
                err: 'Video blocks embeds — try another result.',
              });
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          reportRef.current({ playing: false, buffering: false, err: 'YouTube player failed to load.' });
        }
      });

    return () => {
      cancelled = true;
      stopTimer();
    };
  }, [videoId, ytControllerRef]); // eslint-disable-line react-hooks/exhaustive-deps

  // Destroy player only on full unmount
  useEffect(() => () => {
    if (ytTimerRef.current) clearInterval(ytTimerRef.current);
    ytControllerRef.current = null;
    if (ytPlayerRef.current?.destroy) {
      try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
    }
    ytPlayerRef.current = null;
  }, [ytControllerRef]);

  if (!currentTrack) return null;

  const isYoutube = currentTrack.source === 'youtube';
  const sourceLabel =
    currentTrack.source === 'youtube'
      ? 'YT Music Embed'
      : currentTrack.source === 'local'
        ? 'Local Audio'
        : '30s Preview';

  return (
    <div
      role="region"
      aria-label="Floating music mini player"
      className="fixed bottom-[68px] left-3 right-20 md:bottom-[76px] md:left-4 md:right-auto md:w-56 z-40 rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-default)] shadow-xl overflow-hidden transition-all duration-200"
    >
      {/* Keep the live YouTube iframe mounted continuously so audio never skips across routes */}
      {isYoutube && (
        <div
          className={
            videoVisible
              ? 'w-full h-[126px] bg-black overflow-hidden border-b border-[var(--border-subtle)]'
              : 'w-px h-px overflow-hidden opacity-0 pointer-events-none absolute -left-96'
          }
        >
          <div ref={ytHostRef} className="w-full h-[126px]" />
        </div>
      )}

      <div className="p-2.5 flex flex-col gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!isYoutube && (
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-[var(--border-default)] bg-[var(--bg-elevated)]">
              <CoverImage src={currentTrack.coverUrl} alt={currentTrack.title} fallbackIcon={Music} fallbackText="" iconSize={14} />
            </div>
          )}

          <button
            type="button"
            data-sfx="none"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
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
            <div className="font-serif text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors leading-tight">
              {currentTrack.title}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] truncate leading-tight">
              {error ? (
                <span className="text-red-400">{error}</span>
              ) : (
                `${currentTrack.artist || sourceLabel}`
              )}
            </div>
          </Link>

          <div className="flex items-center shrink-0">
            {isYoutube && (
              <button
                type="button"
                data-sfx="none"
                onClick={() => setVideoVisible((v) => !v)}
                aria-label={videoVisible ? 'Hide video' : 'Show video'}
                title={videoVisible ? 'Minimize video' : 'Show video'}
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                {videoVisible ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
              </button>
            )}
            <button
              type="button"
              data-sfx="close"
              onClick={dismissPlayer}
              aria-label="Stop and close mini player"
              className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        {/* Tiny seek bar */}
        {duration > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono text-[var(--text-muted)] tabular-nums">{fmtTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              step="0.5"
              value={Math.min(currentTime, duration)}
              onChange={(e) => seekTo(parseFloat(e.target.value))}
              aria-label="Seek"
              className="flex-1 h-1 accent-[var(--accent-primary)] cursor-pointer"
            />
            <span className="text-[9px] font-mono text-[var(--text-muted)] tabular-nums">{fmtTime(duration)}</span>
          </div>
        )}

        {/* Transport + Volume row */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-sfx="none"
              disabled={queue.length < 2}
              onClick={playPrev}
              aria-label="Previous track"
              className="p-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer disabled:opacity-35 disabled:cursor-default"
            >
              <SkipBack size={12} />
            </button>
            <button
              type="button"
              data-sfx="none"
              disabled={queue.length < 2}
              onClick={playNext}
              aria-label="Next track"
              className="p-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer disabled:opacity-35 disabled:cursor-default"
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
              aria-label="Volume"
              className="w-full max-w-[82px] h-1 accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
