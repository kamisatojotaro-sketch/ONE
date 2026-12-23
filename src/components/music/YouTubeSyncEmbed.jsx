import React, { useEffect, useRef } from 'react';

let ytApiPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export function YouTubeSyncEmbed({ videoId, title, onTimeUpdate, onPlayingChange, controllerRef }) {
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const timerRef = useRef(null);
  const onTimeRef = useRef(onTimeUpdate);
  const onPlayRef = useRef(onPlayingChange);

  onTimeRef.current = onTimeUpdate;
  onPlayRef.current = onPlayingChange;

  useEffect(() => {
    let cancelled = false;
    const stopTimer = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      timerRef.current = setInterval(() => {
        const p = playerRef.current;
        if (!p || typeof p.getCurrentTime !== 'function') return;
        const t = p.getCurrentTime();
        if (Number.isFinite(t)) onTimeRef.current?.(t);
      }, 200);
    };

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return;
        const mountNode = document.createElement('div');
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(mountNode);

        playerRef.current = new YT.Player(mountNode, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '210',
          playerVars: {
            rel: 0,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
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
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
              if (event.data === YT.PlayerState.PLAYING) {
                onPlayRef.current?.(true);
                startTimer();
              } else {
                onPlayRef.current?.(false);
                stopTimer();
                if (typeof playerRef.current?.getCurrentTime === 'function') {
                  const t = playerRef.current.getCurrentTime();
                  if (Number.isFinite(t)) onTimeRef.current?.(t);
                }
              }
            },
          },
        });
      })
      .catch(() => {
        // Fallback plain iframe if script blocked
        if (cancelled || !hostRef.current) return;
        hostRef.current.innerHTML = `<iframe title="${(title || 'YouTube').replace(/"/g, '')}" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0" width="100%" height="210" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" style="border:0;border-radius:12px;"></iframe>`;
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
  }, [videoId, title, controllerRef]);

  return (
    <div
      ref={hostRef}
      className="w-full min-h-[210px] rounded-xl overflow-hidden border border-white/10 bg-black"
    />
  );
}
