import React, { useEffect, useRef } from 'react';
import { loadYouTubeIframeApi } from '../../utils/ytIframeApi';

export function YouTubeSyncEmbed({
  videoId,
  title,
  onTimeUpdate,
  onDurationChange,
  onPlayingChange,
  controllerRef,
}) {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const timerRef = useRef(null);
  const onTimeRef = useRef(onTimeUpdate);
  const onDurRef = useRef(onDurationChange);
  const onPlayRef = useRef(onPlayingChange);

  onTimeRef.current = onTimeUpdate;
  onDurRef.current = onDurationChange;
  onPlayRef.current = onPlayingChange;

  useEffect(() => {
    let cancelled = false;
    const stopTimer = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    const reportNow = () => {
      const p = playerRef.current;
      if (!p) return;
      if (typeof p.getCurrentTime === 'function') {
        const t = p.getCurrentTime();
        if (Number.isFinite(t)) onTimeRef.current?.(t);
      }
      if (typeof p.getDuration === 'function') {
        const d = p.getDuration();
        if (Number.isFinite(d) && d > 0) onDurRef.current?.(d);
      }
    };

    const startTimer = () => {
      stopTimer();
      timerRef.current = setInterval(reportNow, 150);
    };

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return;
        const mountNode = document.createElement('div');
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(mountNode);

        playerRef.current = new YT.Player(mountNode, {
          videoId,
          width: '100%',
          height: '210',
          playerVars: {
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              const d = ev.target?.getDuration?.();
              if (Number.isFinite(d) && d > 0) onDurRef.current?.(d);
              if (controllerRef) {
                controllerRef.current = {
                  seekTo: (sec) => {
                    const p = playerRef.current;
                    if (!p || typeof p.seekTo !== 'function') return;
                    const safeSec = Math.max(0, sec);
                    p.seekTo(safeSec, true);
                    p.playVideo?.();
                    onTimeRef.current?.(safeSec);
                    onPlayRef.current?.(true);
                    startTimer();
                  },
                  pause: () => playerRef.current?.pauseVideo?.(),
                };
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              reportNow();
              if (event.data === YT.PlayerState.PLAYING) {
                onPlayRef.current?.(true);
                startTimer();
              } else {
                onPlayRef.current?.(false);
                stopTimer();
              }
            },
          },
        });
      })
      .catch(() => {
        if (cancelled || !hostRef.current) return;
        hostRef.current.innerHTML = `<iframe title="${(title || 'YouTube').replace(/"/g, '')}" src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?rel=0" width="100%" height="210" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" style="border:0;border-radius:12px;"></iframe>`;
      });

    return () => {
      cancelled = true;
      stopTimer();
      if (controllerRef) controllerRef.current = null;
      if (playerRef.current?.destroy) {
        try { playerRef.current.destroy(); } catch { /* ignore */ }
      }
      playerRef.current = null;
    };
  }, [videoId, controllerRef]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={hostRef}
      className="w-full min-h-[210px] rounded-xl overflow-hidden border border-white/10 bg-black"
    />
  );
}
