import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'one_opening_seen_v1';
const AUDIO_SRC = '/one-intro.wav';

function hasSeenOpening() {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markOpeningSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors (private mode / quota).
  }
}

function findVisibleBrandLogo() {
  const candidates = document.querySelectorAll('[data-one-brand-logo]');
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return { el, rect };
    }
  }
  return null;
}

export default function OpeningSplash() {
  const [shouldRender, setShouldRender] = useState(() => !hasSeenOpening());
  // Phases: 'enter' -> 'reveal' -> 'move' -> 'fade' -> 'done'
  const [phase, setPhase] = useState('enter');
  const [moveStyle, setMoveStyle] = useState(null);

  const wordmarkRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) return undefined;

    markOpeningSeen();

    const timers = [];
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Prepare and play opening sound (gracefully ignore browser autoplay blocks).
    const audio = new Audio(AUDIO_SRC);
    audio.preload = 'auto';
    audio.volume = 0.85;
    audioRef.current = audio;

    let unlocked = false;
    const tryPlayAudio = () => {
      if (unlocked) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            unlocked = true;
          })
          .catch(() => {
            // Autoplay blocked until first user interaction; keep visual animation running.
          });
      } else {
        unlocked = true;
      }
    };

    tryPlayAudio();

    const handleFirstGesture = () => {
      tryPlayAudio();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });

    if (prefersReduced) {
      timers.push(setTimeout(() => setPhase('reveal'), 40));
      timers.push(setTimeout(() => setPhase('fade'), 900));
      timers.push(
        setTimeout(() => {
          setPhase('done');
          setShouldRender(false);
        }, 1450)
      );
    } else {
      // 1) Fade background from black (#000000) to app green (#1E2619) & reveal "ONE."
      timers.push(setTimeout(() => setPhase('reveal'), 120));

      // 2) Measure sidebar/header "ONE." target and glide wordmark directly into it.
      timers.push(
        setTimeout(() => {
          const target = findVisibleBrandLogo();
          const sourceEl = wordmarkRef.current;

          if (target && sourceEl) {
            const sourceRect = sourceEl.getBoundingClientRect();
            const targetStyle = window.getComputedStyle(target.el);
            const sourceStyle = window.getComputedStyle(sourceEl);

            const targetFontSize = parseFloat(targetStyle.fontSize) || 30;
            const sourceFontSize = parseFloat(sourceStyle.fontSize) || 96;
            const scale = targetFontSize / sourceFontSize;

            const dx = target.rect.left - sourceRect.left;
            const dy = target.rect.top - sourceRect.top;

            setMoveStyle({
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
            });
          } else {
            setMoveStyle({
              transform: 'translate3d(-38vw, -40vh, 0) scale(0.32)',
            });
          }

          setPhase('move');
        }, 3300)
      );

      // 3) Fade out the splash layer smoothly right as "ONE." arrives at top-left.
      timers.push(setTimeout(() => setPhase('fade'), 4550));

      // 4) Unmount completely so nothing blocks clicks or scrolling.
      timers.push(
        setTimeout(() => {
          setPhase('done');
          setShouldRender(false);
        }, 5200)
      );
    }

    return () => {
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [shouldRender]);

  if (!shouldRender || phase === 'done') return null;

  const isBlack = phase === 'enter';
  const isWordmarkVisible = phase === 'reveal' || phase === 'move' || phase === 'fade';
  const isMoving = phase === 'move' || phase === 'fade';
  const isFadingOut = phase === 'fade';

  return (
    <div
      data-opening-splash
      data-phase={phase}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none"
      style={{
        backgroundColor: isBlack ? '#000000' : '#1E2619',
        opacity: isFadingOut ? 0 : 1,
        pointerEvents: isFadingOut ? 'none' : 'auto',
        transition: isFadingOut
          ? 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'background-color 2300ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Subtle ambient green glow behind the centered wordmark */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(139, 159, 126, 0.16) 0%, rgba(42, 51, 37, 0.08) 38%, rgba(30, 38, 25, 0) 70%)',
          opacity: phase === 'reveal' ? 1 : 0,
          transition: 'opacity 1400ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Centered "ONE." wordmark that glides to the exact top-left logo position */}
      <div
        ref={wordmarkRef}
        data-opening-wordmark
        className="relative font-serif font-bold leading-none tracking-tight text-[#E8E0D4] whitespace-nowrap will-change-transform"
        style={{
          fontSize: 'clamp(4.25rem, 11vw, 7.5rem)',
          transformOrigin: 'top left',
          opacity: isWordmarkVisible ? 1 : 0,
          transform: isMoving && moveStyle
            ? moveStyle.transform
            : phase === 'enter'
              ? 'translate3d(0, 0, 0) scale(0.92)'
              : 'translate3d(0, 0, 0) scale(1)',
          transition: isMoving
            ? 'transform 1250ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease'
            : 'opacity 1600ms cubic-bezier(0.22, 1, 0.36, 1), transform 1800ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        ONE
        <span
          className="font-cursive leading-none text-[#D4A0A0]"
          style={{ fontSize: '1.22em' }}
        >
          .
        </span>
      </div>
    </div>
  );
}
