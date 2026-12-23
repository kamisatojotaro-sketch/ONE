import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  Loader2, X, Minus, Maximize2, Video, VideoOff,
  ListMusic, AlignLeft, GripHorizontal, GripVertical, Music, Trash2, ChevronUp, ChevronDown
} from 'lucide-react';
import { usePlayer } from '../../context/PlayerContext';
import { loadYouTubeIframeApi } from '../../utils/ytIframeApi';
import CoverImage from '../shared/CoverImage';
import { WaveformSeekBar } from './WaveformSeekBar';
import { LyricsPanel } from './LyricsPanel';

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
    minimized,
    setMinimized,
    position,
    setPosition,
    activeLocalUrl,
    setVolume,
    toggleMute,
    togglePlay,
    seekTo,
    playNext,
    playPrev,
    removeFromQueue,
    clearQueue,
    jumpToQueueIndex,
    moveQueueItem,
    dismissPlayer,
    ytControllerRef,
    reportYtState,
  } = usePlayer();

  const [showQueue, setShowQueue] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [queueDrag, setQueueDrag] = useState(null); // { fromIdx, overIdx } | null
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const boxRef = useRef(null);
  const queueListRef = useRef(null);
  const queueDragRef = useRef(null);
  const dragStateRef = useRef(null);
  const ytHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytTimerRef = useRef(null);
  const bufferTimeoutRef = useRef(null);
  const mountedVideoIdRef = useRef(null);
  const reportRef = useRef(reportYtState);
  const nextRef = useRef(playNext);
  const volRef = useRef({ volume, muted });

  reportRef.current = reportYtState;
  nextRef.current = playNext;
  volRef.current = { volume, muted };

  const videoId = currentTrack?.source === 'youtube' ? currentTrack.videoId : null;

  // Keep player clamped within viewport on resize
  useEffect(() => {
    const onResize = () => {
      if (!position || !boxRef.current) return;
      const rect = boxRef.current.getBoundingClientRect();
      const maxX = Math.max(8, window.innerWidth - rect.width - 8);
      const maxY = Math.max(8, window.innerHeight - rect.height - 8);
      const clampedX = Math.min(maxX, Math.max(8, position.x));
      const clampedY = Math.min(maxY, Math.max(8, position.y));
      if (clampedX !== position.x || clampedY !== position.y) {
        setPosition({ x: clampedX, y: clampedY });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [position, setPosition]);

  // Global pointer drag handling
  useEffect(() => {
    if (!dragging) return undefined;
    const onMove = (e) => {
      const ds = dragStateRef.current;
      if (!ds || !boxRef.current) return;
      const rect = boxRef.current.getBoundingClientRect();
      const maxX = Math.max(8, window.innerWidth - rect.width - 8);
      const maxY = Math.max(8, window.innerHeight - rect.height - 8);
      const nextX = Math.min(maxX, Math.max(8, e.clientX - ds.offsetX));
      const nextY = Math.min(maxY, Math.max(8, e.clientY - ds.offsetY));
      setPosition({ x: nextX, y: nextY });
    };
    const onUp = () => {
      dragStateRef.current = null;
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [dragging, setPosition]);

  const startDrag = (e) => {
    if (e.target.closest('button, input, a')) return;
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragStateRef.current = {
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    setDragging(true);
  };

  // Persistent YouTube IFrame Player API lifecycle
  useEffect(() => {
    const clearBufferGuard = () => {
      if (bufferTimeoutRef.current) {
        clearTimeout(bufferTimeoutRef.current);
        bufferTimeoutRef.current = null;
      }
    };

    const armBufferGuard = () => {
      clearBufferGuard();
      // Never leave the spinner stuck forever if a stream stalls or autoplay is blocked
      bufferTimeoutRef.current = setTimeout(() => {
        reportRef.current({ buffering: false });
      }, 6000);
    };

    const stopTimer = () => {
      if (ytTimerRef.current) {
        clearInterval(ytTimerRef.current);
        ytTimerRef.current = null;
      }
    };

    const reportNow = () => {
      const p = ytPlayerRef.current;
      if (!p) return;
      const time = typeof p.getCurrentTime === 'function' ? p.getCurrentTime() : undefined;
      const dur = typeof p.getDuration === 'function' ? p.getDuration() : undefined;
      reportRef.current({ time, dur });
    };

    const startTimer = () => {
      stopTimer();
      reportNow();
      ytTimerRef.current = setInterval(reportNow, 350);
    };

    if (!videoId) {
      stopTimer();
      clearBufferGuard();
      mountedVideoIdRef.current = null;
      ytControllerRef.current = null;
      if (ytPlayerRef.current?.destroy) {
        try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
      }
      ytPlayerRef.current = null;
      return undefined;
    }

    if (ytPlayerRef.current && typeof ytPlayerRef.current.loadVideoById === 'function') {
      if (mountedVideoIdRef.current !== videoId) {
        mountedVideoIdRef.current = videoId;
        reportRef.current({ time: 0, dur: 0, err: '', buffering: true });
        armBufferGuard();
        ytPlayerRef.current.loadVideoById(videoId);
        ytPlayerRef.current.playVideo?.();
      }
      return undefined;
    }

    let cancelled = false;
    mountedVideoIdRef.current = videoId;
    reportRef.current({ buffering: true, err: '' });
    armBufferGuard();

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !ytHostRef.current) return;
        const node = document.createElement('div');
        ytHostRef.current.innerHTML = '';
        ytHostRef.current.appendChild(node);

        ytPlayerRef.current = new YT.Player(node, {
          videoId,
          width: '240',
          height: '135',
          playerVars: {
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              clearBufferGuard();
              const d = ev.target?.getDuration?.();
              reportRef.current({ buffering: false, dur: d > 0 ? d : undefined });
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
              try {
                ev.target.playVideo?.();
              } catch {
                // Ignore autoplay refusal; Play button stays clickable
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const S = YT.PlayerState;
              if (ev.data === S.PLAYING) {
                clearBufferGuard();
                reportRef.current({ playing: true, buffering: false, err: '' });
                startTimer();
              } else if (ev.data === S.BUFFERING) {
                reportRef.current({ buffering: true });
                armBufferGuard();
              } else if (ev.data === S.PAUSED || ev.data === S.CUED || ev.data === -1) {
                clearBufferGuard();
                reportRef.current({ playing: false, buffering: false });
                stopTimer();
              } else if (ev.data === S.ENDED) {
                clearBufferGuard();
                stopTimer();
                if (queue.length > 1) {
                  nextRef.current();
                } else {
                  reportRef.current({ playing: false, buffering: false, time: 0 });
                }
              }
            },
            onError: (ev) => {
              if (cancelled) return;
              clearBufferGuard();
              stopTimer();
              const code = ev?.data;
              const msg =
                code === 101 || code === 150
                  ? 'Embed blocked by owner — pick an audio/lyric video.'
                  : code === 100
                    ? 'Video unavailable — try another result.'
                    : 'Embed failed — try another result.';
              reportRef.current({
                playing: false,
                buffering: false,
                err: msg,
              });
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          clearBufferGuard();
          reportRef.current({ playing: false, buffering: false, err: 'YouTube player failed to load.' });
        }
      });

    return () => {
      cancelled = true;
      stopTimer();
      clearBufferGuard();
    };
  }, [videoId, ytControllerRef]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => {
    if (ytTimerRef.current) clearInterval(ytTimerRef.current);
    if (bufferTimeoutRef.current) clearTimeout(bufferTimeoutRef.current);
    ytControllerRef.current = null;
    if (ytPlayerRef.current?.destroy) {
      try { ytPlayerRef.current.destroy(); } catch { /* ignore */ }
    }
    ytPlayerRef.current = null;
  }, [ytControllerRef]);

  // Track mobile breakpoint so the queue renders as a full-width viewport sheet on small screens
  // (avoids clipping inside the narrow mini player and backdrop-blur containing block).
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Reset queue & lyrics UI if player is dismissed
  useEffect(() => {
    if (!currentTrack) {
      setShowQueue(false);
      setShowLyrics(false);
      queueDragRef.current = null;
      setQueueDrag(null);
    }
  }, [currentTrack]);

  // Scroll the active track into view when opening the queue and close panels on Escape
  useEffect(() => {
    if ((!showQueue && !showLyrics) || !currentTrack) return undefined;
    if (showQueue) {
      const activeEl = queueListRef.current?.querySelector('[data-queue-current="true"]');
      activeEl?.scrollIntoView({ block: 'nearest' });
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowQueue(false);
        setShowLyrics(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showQueue, showLyrics, currentTrack]);

  // Pointer-based queue reordering (works on both touchscreens and mouse; HTML5 DnD does not fire on mobile)
  useEffect(() => {
    if (!queueDrag) return undefined;

    const findTargetIndex = (clientY) => {
      const container = queueListRef.current;
      if (!container) return queueDragRef.current?.overIdx ?? queueDragRef.current?.fromIdx ?? 0;
      const rows = container.querySelectorAll('[data-queue-row-idx]');
      if (!rows.length) return 0;

      const listRect = container.getBoundingClientRect();
      // Auto-scroll when dragging near top/bottom edge of the list
      if (clientY < listRect.top + 36) {
        container.scrollTop -= 10;
      } else if (clientY > listRect.bottom - 36) {
        container.scrollTop += 10;
      }

      for (let i = 0; i < rows.length; i += 1) {
        const rect = rows[i].getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        if (clientY < mid) {
          return Number(rows[i].dataset.queueRowIdx);
        }
      }
      return Number(rows[rows.length - 1].dataset.queueRowIdx);
    };

    const onMove = (e) => {
      const current = queueDragRef.current;
      if (!current) return;
      const overIdx = findTargetIndex(e.clientY);
      if (overIdx !== current.overIdx) {
        queueDragRef.current = { ...current, overIdx };
        setQueueDrag({ ...current, overIdx });
      }
    };

    const preventTouchScroll = (e) => {
      e.preventDefault();
    };

    const finishDrag = (commit) => {
      const current = queueDragRef.current;
      queueDragRef.current = null;
      setQueueDrag(null);
      if (commit && current && current.overIdx !== null && current.overIdx !== current.fromIdx) {
        moveQueueItem(current.fromIdx, current.overIdx);
      }
    };

    const onUp = () => finishDrag(true);
    const onCancel = () => finishDrag(false);

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('touchmove', preventTouchScroll, { passive: false });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('touchmove', preventTouchScroll);
    };
  }, [Boolean(queueDrag), moveQueueItem]); // eslint-disable-line react-hooks/exhaustive-deps

  const startQueueDrag = (e, idx) => {
    if (queue.length < 2) return;
    e.preventDefault();
    e.stopPropagation();
    const state = { fromIdx: idx, overIdx: idx };
    queueDragRef.current = state;
    setQueueDrag(state);
  };

  if (!currentTrack) return null;

  const isYoutube = currentTrack.source === 'youtube';
  const showVideoFrame = isYoutube && videoVisible && !minimized;
  const sourceLabel =
    currentTrack.source === 'youtube'
      ? 'YT Music Embed'
      : currentTrack.source === 'local'
        ? 'Local Audio'
        : '30s Preview';

  const posStyle = position
    ? { left: `${position.x}px`, top: `${position.y}px`, bottom: 'auto', right: 'auto' }
    : undefined;
  const defaultAnchorClass = position
    ? ''
    : 'bottom-[68px] left-3 right-20 md:bottom-[76px] md:left-4 md:right-auto';

  const queueOpenDown = Boolean(position && position.y < 220);
  const panelAlignClass =
    position && typeof window !== 'undefined' && window.innerWidth - position.x < 400
      ? 'right-0'
      : 'left-0';
  const lyricsSyncMode =
    currentTrack.source === 'youtube'
      ? 'youtube'
      : currentTrack.source === 'local'
        ? 'local'
        : 'preview';

  const queuePanelContent = showQueue ? (
    <div
      role="dialog"
      aria-label="Playback queue"
      onPointerDown={(e) => e.stopPropagation()}
      className={
        isMobile
          ? 'fixed inset-x-3 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] max-h-[62dvh] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl p-3 flex flex-col gap-2 z-[60]'
          : `absolute ${panelAlignClass} ${queueOpenDown ? 'top-full mt-2' : 'bottom-full mb-2'} w-80 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl p-2.5 max-h-72 flex flex-col gap-2 z-50`
      }
    >
      <div className="flex items-center justify-between gap-2 px-1 shrink-0">
        <div className="min-w-0">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-[var(--text-muted)]">
            Queue ({queue.length})
          </span>
          {queue.length > 1 && (
            <span className="ml-2 text-[10px] text-[var(--text-muted)]/80">
              Drag handle or tap arrows
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {queue.length > 1 && (
            <button
              type="button"
              data-sfx="none"
              onClick={clearQueue}
              className="inline-flex items-center gap-1 px-1.5 py-1 rounded-md text-[10px] text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-elevated)] cursor-pointer touch-manipulation"
            >
              <Trash2 size={11} /> Clear
            </button>
          )}
          <button
            type="button"
            data-sfx="close"
            onClick={() => setShowQueue(false)}
            aria-label="Close queue"
            className="p-1.5 md:p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer touch-manipulation"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div
        ref={queueListRef}
        className="overflow-y-auto overscroll-contain space-y-1 pr-0.5 flex-1 min-h-0"
      >
        {queue.map((item, idx) => {
          const isCurrent = item.id === currentTrack.id;
          const isDragged = queueDrag?.fromIdx === idx;
          const isDropBefore =
            queueDrag && queueDrag.overIdx === idx && queueDrag.fromIdx > idx;
          const isDropAfter =
            queueDrag && queueDrag.overIdx === idx && queueDrag.fromIdx < idx;
          return (
            <div
              key={`${item.id}-${idx}`}
              data-queue-row-idx={idx}
              data-queue-current={isCurrent ? 'true' : undefined}
              className={`flex items-center gap-1.5 px-1.5 py-1.5 rounded-lg text-xs transition-colors border-y-2 ${
                isDropBefore
                  ? 'border-t-[var(--accent-primary)] border-b-transparent'
                  : isDropAfter
                    ? 'border-b-[var(--accent-primary)] border-t-transparent'
                    : 'border-transparent'
              } ${
                isDragged
                  ? 'opacity-55 bg-[var(--bg-elevated)] ring-1 ring-[var(--accent-primary)]'
                  : isCurrent
                    ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
                    : 'hover:bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              {queue.length > 1 && (
                <button
                  type="button"
                  data-sfx="none"
                  onPointerDown={(e) => startQueueDrag(e, idx)}
                  aria-label={`Drag to reorder ${item.title}`}
                  title="Drag to reorder"
                  className="p-2 -ml-1 md:p-1 md:ml-0 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-grab active:cursor-grabbing shrink-0 touch-none select-none"
                >
                  <GripVertical size={15} className="md:w-3.5 md:h-3.5" />
                </button>
              )}
              <button
                type="button"
                data-sfx="none"
                onClick={() => jumpToQueueIndex(idx)}
                className="flex-1 min-w-0 text-left cursor-pointer py-0.5 touch-manipulation"
              >
                <div className="font-serif truncate font-medium leading-tight">{item.title}</div>
                <div className="text-[10px] text-[var(--text-muted)] truncate leading-tight">{item.artist}</div>
              </button>
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  data-sfx="none"
                  disabled={idx === 0}
                  onClick={() => moveQueueItem(idx, idx - 1)}
                  aria-label="Move up in queue"
                  title="Move up"
                  className="min-w-8 min-h-8 md:min-w-6 md:min-h-6 flex items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-base)] cursor-pointer disabled:opacity-25 disabled:cursor-default touch-manipulation"
                >
                  <ChevronUp size={15} className="md:w-3.5 md:h-3.5" />
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  disabled={idx === queue.length - 1}
                  onClick={() => moveQueueItem(idx, idx + 1)}
                  aria-label="Move down in queue"
                  title="Move down"
                  className="min-w-8 min-h-8 md:min-w-6 md:min-h-6 flex items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-base)] cursor-pointer disabled:opacity-25 disabled:cursor-default touch-manipulation"
                >
                  <ChevronDown size={15} className="md:w-3.5 md:h-3.5" />
                </button>
                {!isCurrent && (
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => removeFromQueue(idx)}
                    aria-label="Remove from queue"
                    title="Remove"
                    className="min-w-8 min-h-8 md:min-w-6 md:min-h-6 flex items-center justify-center rounded-md text-[var(--text-muted)] hover:text-red-400 hover:bg-[var(--bg-base)] cursor-pointer shrink-0 touch-manipulation"
                  >
                    <X size={13} className="md:w-3 md:h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  ) : null;

  const lyricsPanelContent = showLyrics ? (
    <div
      role="dialog"
      aria-label="Synced lyrics"
      onPointerDown={(e) => e.stopPropagation()}
      className={
        isMobile
          ? 'fixed inset-x-3 bottom-[calc(4rem+env(safe-area-inset-bottom)+0.5rem)] h-[65dvh] max-h-[68dvh] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl p-3 flex flex-col gap-2 z-[60] overflow-hidden'
          : `absolute ${panelAlignClass} ${queueOpenDown ? 'top-full mt-2' : 'bottom-full mb-2'} w-80 sm:w-96 h-[400px] max-h-[70vh] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl p-3 flex flex-col gap-2 z-50 overflow-hidden`
      }
    >
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border-subtle)] shrink-0">
        <div className="min-w-0 flex items-center gap-1.5">
          <AlignLeft size={13} className="text-[var(--accent-primary)] shrink-0" />
          <span className="font-serif text-xs font-semibold text-[var(--text-primary)] truncate">
            {currentTrack.title}
          </span>
        </div>
        <button
          type="button"
          data-sfx="close"
          onClick={() => setShowLyrics(false)}
          aria-label="Close lyrics"
          className="p-1.5 md:p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0 touch-manipulation"
        >
          <X size={14} />
        </button>
      </div>
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <LyricsPanel
          track={currentTrack}
          currentTime={currentTime}
          duration={duration}
          isPlaying={isPlaying}
          canSeek={duration > 0}
          syncMode={lyricsSyncMode}
          onSeek={seekTo}
        />
      </div>
    </div>
  ) : null;

  return (
    <div
      ref={boxRef}
      style={posStyle}
      role="region"
      aria-label="Floating music mini player"
      className={`fixed ${defaultAnchorClass} ${minimized ? 'w-auto max-w-[230px]' : 'md:w-64'} z-40 rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-default)] shadow-xl select-none ${dragging ? 'opacity-90 cursor-grabbing' : ''}`}
    >
      {/* Persistent YouTube iframe host — kept at real 240×135 viewport size (never 1px/offscreen)
          so browsers & YouTube don't stall BUFFERING when video is hidden or minimized */}
      {isYoutube && (
        <div
          className={
            showVideoFrame
              ? 'w-full h-[135px] bg-black overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] [&_iframe]:w-full [&_iframe]:h-full'
              : 'w-[240px] h-[135px] fixed bottom-0 left-0 opacity-0 pointer-events-none -z-10 overflow-hidden'
          }
        >
          <div ref={ytHostRef} className="w-full h-[135px]" />
        </div>
      )}

      {/* Minimized compact pill */}
      {minimized ? (
        <div
          onPointerDown={startDrag}
          onDoubleClick={() => setPosition(null)}
          title="Drag to move · Double-click to reset"
          className="flex items-center gap-1.5 px-2.5 py-2 cursor-grab active:cursor-grabbing touch-none"
        >
          <GripHorizontal size={12} className="text-[var(--text-muted)] shrink-0" />
          <button
            type="button"
            data-sfx="none"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-7 h-7 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            {isBuffering ? (
              <Loader2 size={12} className="animate-spin" />
            ) : isPlaying ? (
              <Pause size={12} />
            ) : (
              <Play size={12} className="ml-0.5" />
            )}
          </button>
          <span className="font-serif text-xs font-medium text-[var(--text-primary)] truncate max-w-[92px]">
            {currentTrack.title}
          </span>
          <button
            type="button"
            data-sfx="none"
            onClick={() => setMinimized(false)}
            aria-label="Expand player"
            title="Expand"
            className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
          >
            <Maximize2 size={12} />
          </button>
          <button
            type="button"
            data-sfx="close"
            onClick={dismissPlayer}
            aria-label="Close player"
            title="Close"
            className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
          >
            <X size={12} />
          </button>
        </div>
      ) : (
        <div className="p-2.5 flex flex-col gap-2">
          {/* Drag header strip + Video / Minimise / Close buttons */}
          <div
            onPointerDown={startDrag}
            onDoubleClick={() => setPosition(null)}
            title="Drag to move · Double-click to reset position"
            className="flex items-center justify-between gap-1 cursor-grab active:cursor-grabbing touch-none border-b border-[var(--border-subtle)] pb-1.5"
          >
            <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)] min-w-0">
              <GripHorizontal size={13} className="shrink-0" />
              <span className="truncate uppercase tracking-wider">{sourceLabel}</span>
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              {isYoutube && (
                <button
                  type="button"
                  data-sfx="none"
                  onClick={() => setVideoVisible((v) => !v)}
                  aria-label={videoVisible ? 'Hide video (audio only)' : 'Show video'}
                  title={videoVisible ? 'Hide video (audio only)' : 'Show video'}
                  className={`p-1 rounded-full hover:bg-[var(--bg-elevated)] cursor-pointer ${
                    videoVisible ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {videoVisible ? <Video size={12} /> : <VideoOff size={12} />}
                </button>
              )}
              <button
                type="button"
                data-sfx="none"
                onClick={() => { setShowQueue(false); setShowLyrics(false); setMinimized(true); }}
                aria-label="Minimise player"
                title="Minimise"
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <Minus size={12} />
              </button>
              <button
                type="button"
                data-sfx="close"
                onClick={dismissPlayer}
                aria-label="Stop and close mini player"
                title="Close"
                className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          {/* Track info + Play button */}
          <div className="flex items-center gap-2 min-w-0">
            {(!isYoutube || !videoVisible) && (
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

            <div className="min-w-0 flex-1">
              <Link to="/music" className="block group">
                <div className="font-serif text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] truncate transition-colors leading-tight">
                  {currentTrack.title}
                </div>
              </Link>
              {error ? (
                <div className="text-[10px] text-red-400 truncate leading-tight">{error}</div>
              ) : currentTrack.artist ? (
                <Link
                  to={`/music?artist=${encodeURIComponent(currentTrack.artist)}`}
                  title={`View ${currentTrack.artist}'s discography`}
                  className="block text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:underline truncate leading-tight"
                >
                  {currentTrack.artist}
                </Link>
              ) : (
                <div className="text-[10px] text-[var(--text-muted)] truncate leading-tight">{sourceLabel}</div>
              )}
            </div>
          </div>

          {/* Waveform Seek Bar — always visible (don't hide while duration is loading) */}
          <WaveformSeekBar
            audioUrl={currentTrack.source === 'local' ? activeLocalUrl : (currentTrack.source === 'preview' ? currentTrack.previewUrl : '')}
            seed={`${currentTrack.id}-${currentTrack.title}`}
            barCount={30}
            currentTime={currentTime}
            duration={duration}
            isPlaying={isPlaying}
            onSeek={duration > 0 ? seekTo : undefined}
            variant="theme"
            height={24}
            compact
          />

          {/* Transport + Queue + Volume row */}
          <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-0.5">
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
              <button
                type="button"
                data-sfx="none"
                onClick={() => {
                  setShowLyrics(false);
                  setShowQueue((q) => !q);
                }}
                aria-label="Toggle queue"
                title={`Queue (${queue.length})`}
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] cursor-pointer transition-colors touch-manipulation ${
                  showQueue
                    ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <ListMusic size={12} />
                {queue.length > 0 && <span className="font-mono">{queue.length}</span>}
              </button>
              <button
                type="button"
                data-sfx="none"
                onClick={() => {
                  setShowQueue(false);
                  setShowLyrics((l) => !l);
                }}
                aria-label="Toggle lyrics"
                aria-pressed={showLyrics}
                title="Synced lyrics"
                className={`inline-flex items-center gap-0.5 p-1 rounded-full text-[10px] cursor-pointer transition-colors touch-manipulation ${
                  showLyrics
                    ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <AlignLeft size={12} />
              </button>
            </div>

            <div className="flex items-center gap-1 flex-1 min-w-0 justify-end">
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
                className="w-full max-w-[68px] h-1 accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          {/* Queue & Lyrics Popovers (desktop inline; mobile viewport-portaled bottom sheets) */}
          {showQueue && !isMobile && queuePanelContent}
          {showLyrics && !isMobile && lyricsPanelContent}
        </div>
      )}
      {(showQueue || showLyrics) && isMobile && typeof document !== 'undefined' && createPortal(
        <>
          <div
            aria-hidden="true"
            onClick={() => { setShowQueue(false); setShowLyrics(false); }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px] z-[55]"
          />
          {showQueue ? queuePanelContent : lyricsPanelContent}
        </>,
        document.body
      )}
    </div>
  );
}
