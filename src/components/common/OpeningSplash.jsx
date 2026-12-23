import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  SFX_INTRO_FLAG_KEY,
  SFX_PREFS_CHANGED_EVENT,
  SFX_PREFS_KEY,
  getSfxSettings,
  markIntroSeen,
  shouldPlayIntroOnLoad,
} from '../../utils/uiSounds';

const AUDIO_SRC = '/one-intro.wav';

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
  const [introEnabled, setIntroEnabled] = useState(() => shouldPlayIntroOnLoad());
  const [overlayVisible, setOverlayVisible] = useState(() => introEnabled);
  const [audioDone, setAudioDone] = useState(() => !introEnabled);
  // Phases: 'enter' -> 'reveal' -> 'move' -> 'fade' -> 'done'
  const [phase, setPhase] = useState('enter');
  const [moveStyle, setMoveStyle] = useState(null);
  const [soundBlocked, setSoundBlocked] = useState(false);

  const wordmarkRef = useRef(null);
  const audioRef = useRef(null);
  const startedRef = useRef(false);
  const finishedRef = useRef(false);
  const gestureCleanupRef = useRef(null);

  const removeGestureListeners = () => {
    if (gestureCleanupRef.current) {
      gestureCleanupRef.current();
      gestureCleanupRef.current = null;
    }
  };

  const playIntroAudio = () => {
    const audio = audioRef.current;
    if (!audio || startedRef.current || finishedRef.current) return;
    const introCfg = getSfxSettings().intro;
    const splashOn = introCfg?.mode !== 'off' && introCfg?.splashEnabled !== false;
    const soundOn = introCfg?.enabled !== false;
    const introVolume =
      typeof introCfg?.volume === 'number'
        ? Math.min(1, Math.max(0, introCfg.volume))
        : 1.0;

    if (!splashOn || !soundOn || introVolume <= 0) {
      handleAudioEnded();
      return;
    }
    audio.volume = introVolume;
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata loads.
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          startedRef.current = true;
          setSoundBlocked(false);
          removeGestureListeners();
        })
        .catch(() => {
          // Browser blocked unmuted autoplay until first user gesture.
          setSoundBlocked(true);
        });
    } else {
      startedRef.current = true;
      setSoundBlocked(false);
      removeGestureListeners();
    }
  };

  const handleAudioEnded = () => {
    finishedRef.current = true;
    startedRef.current = true;
    removeGestureListeners();
    setAudioDone(true);
  };

  // Stop immediately if the user disables Intro (or mutes it) while it is active or waiting.
  useEffect(() => {
    const syncPrefs = () => {
      const introCfg = getSfxSettings().intro;
      if (introCfg.mode === 'off' || introCfg.splashEnabled === false) {
        finishedRef.current = true;
        startedRef.current = true;
        removeGestureListeners();
        if (audioRef.current) {
          audioRef.current.pause();
        }
        setOverlayVisible(false);
        setAudioDone(true);
        setIntroEnabled(false);
      } else if (introCfg.enabled === false) {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        handleAudioEnded();
      }
    };

    const onStorage = (e) => {
      if (e.key === SFX_PREFS_KEY || e.key === SFX_INTRO_FLAG_KEY) {
        syncPrefs();
      }
    };

    window.addEventListener(SFX_PREFS_CHANGED_EVENT, syncPrefs);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SFX_PREFS_CHANGED_EVENT, syncPrefs);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Dedicated unmount-only cleanup so hiding the visual overlay NEVER cuts off playing audio.
  useEffect(() => {
    return () => {
      removeGestureListeners();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      startedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!introEnabled) return undefined;
    // Mark first-visit intro as seen so future loads stay quiet under the default 'first' mode.
    markIntroSeen();
    const timers = [];
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Attempt autoplay immediately on mount.
    playIntroAudio();

    const handleFirstGesture = () => {
      playIntroAudio();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });
    gestureCleanupRef.current = () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    const finishOverlay = () => {
      setPhase('done');
      setOverlayVisible(false);
      // If autoplay never started before the splash finished, stop listening so later clicks don't trigger intro audio.
      if (!startedRef.current) {
        removeGestureListeners();
        setAudioDone(true);
      }
    };

    if (prefersReduced) {
      timers.push(setTimeout(() => setPhase('reveal'), 40));
      timers.push(setTimeout(() => setPhase('fade'), 900));
      timers.push(setTimeout(finishOverlay, 1450));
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

      // 4) Remove only the visual overlay so clicks work immediately while audio rings out naturally to its end.
      timers.push(setTimeout(finishOverlay, 5200));
    }

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [introEnabled]);

  if (!introEnabled || (!overlayVisible && audioDone)) return null;

  const isBlack = phase === 'enter';
  const isWordmarkVisible = phase === 'reveal' || phase === 'move' || phase === 'fade';
  const isMoving = phase === 'move' || phase === 'fade';
  const isFadingOut = phase === 'fade';

  return (
    <>
      {/* Kept mounted outside the overlay until natural playback ends (6.33s) so sound never cuts off at 5.2s */}
      {!audioDone && (
        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          preload="auto"
          playsInline
          onEnded={handleAudioEnded}
        />
      )}

      {overlayVisible && phase !== 'done' && (
        <div
          data-opening-splash
          data-phase={phase}
          onClick={playIntroAudio}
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

          {/* Subtle hint shown ONLY if browser autoplay policy blocks sound */}
          {soundBlocked && phase === 'reveal' && (
            <div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#8B9F7E]/40 bg-[#2A3325]/80 text-[#E8E0D4]/85 text-[11px] font-mono tracking-wide backdrop-blur-sm animate-pulse"
            >
              <Volume2 size={13} className="text-[#8B9F7E]" />
              <span>Tap for sound</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
