import React, { useState, useEffect, useMemo, useRef } from 'react';

const peakCache = new Map();

// Deterministic song-seeded bar heights (0.2..0.95) for YouTube embeds or CORS-blocked audio.
function generateSeededBars(seed, count) {
  let h = 2166136261;
  const str = String(seed || 'one-track');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bars = [];
  for (let i = 0; i < count; i++) {
    h = Math.imul(h ^ (i + 17), 2654435761);
    const n = ((h >>> 0) % 1000) / 1000;
    // Gentle song-like envelope (softer intro/outro, richer middle)
    const pos = i / Math.max(1, count - 1);
    const env = 0.55 + 0.45 * Math.sin(pos * Math.PI);
    const wave = 0.22 + (0.68 * n * env) + (0.14 * Math.sin(i * 0.55) * 0.5 + 0.07);
    bars.push(Math.min(0.96, Math.max(0.18, wave)));
  }
  return bars;
}

async function decodePeaksFromUrl(url, barCount) {
  const key = `${url}|${barCount}`;
  if (peakCache.has(key)) return peakCache.get(key);

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const res = await fetch(url);
  if (!res.ok) return null;
  const arr = await res.arrayBuffer();
  const ctx = new AudioCtx();
  try {
    const audioBuf = await ctx.decodeAudioData(arr);
    const channel = audioBuf.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(channel.length / barCount));
    const raw = [];
    let maxPeak = 0.01;
    for (let i = 0; i < barCount; i++) {
      const start = i * blockSize;
      let sum = 0;
      const step = Math.max(1, Math.floor(blockSize / 120));
      let samples = 0;
      for (let j = 0; j < blockSize && start + j < channel.length; j += step) {
        sum += Math.abs(channel[start + j]);
        samples++;
      }
      const rms = samples > 0 ? sum / samples : 0;
      raw.push(rms);
      if (rms > maxPeak) maxPeak = rms;
    }
    const normalized = raw.map((v) => Math.min(1, Math.max(0.12, v / maxPeak)));
    peakCache.set(key, normalized);
    return normalized;
  } finally {
    ctx.close?.().catch(() => {});
  }
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function WaveformSeekBar({
  audioUrl = '',
  seed = 'track',
  barCount = 46,
  currentTime = 0,
  duration = 0,
  isPlaying = false,
  onSeek,
  variant = 'theme', // 'theme' | 'dark'
  height = 36,
  compact = false,
  showTimes = true,
}) {
  const [decodedBars, setDecodedBars] = useState(null);
  const [isRealWaveform, setIsRealWaveform] = useState(false);
  const [scrubPct, setScrubPct] = useState(null);
  const trackRef = useRef(null);
  const scrubbingRef = useRef(false);

  const fallbackBars = useMemo(() => generateSeededBars(seed, barCount), [seed, barCount]);

  useEffect(() => {
    let active = true;
    setDecodedBars(null);
    setIsRealWaveform(false);

    if (!audioUrl || typeof window === 'undefined') return undefined;
    // Decode local blob URLs always; attempt external preview URLs gracefully (falls back on CORS)
    decodePeaksFromUrl(audioUrl, barCount)
      .then((peaks) => {
        if (active && peaks && peaks.length > 0) {
          setDecodedBars(peaks);
          setIsRealWaveform(true);
        }
      })
      .catch(() => {
        // CORS or decode failure — keep deterministic fallback bars silently
      });

    return () => { active = false; };
  }, [audioUrl, barCount]);

  const bars = decodedBars || fallbackBars;
  const progressPct = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const displayPct = scrubPct !== null ? scrubPct : progressPct;

  const pctFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const handlePointerDown = (e) => {
    if (!onSeek || duration <= 0) return;
    e.stopPropagation();
    scrubbingRef.current = true;
    const pct = pctFromClientX(e.clientX);
    setScrubPct(pct);
    trackRef.current?.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!scrubbingRef.current) return;
    e.stopPropagation();
    setScrubPct(pctFromClientX(e.clientX));
  };

  const handlePointerUp = (e) => {
    if (!scrubbingRef.current) return;
    e.stopPropagation();
    scrubbingRef.current = false;
    const pct = pctFromClientX(e.clientX);
    setScrubPct(null);
    if (onSeek && duration > 0) onSeek(pct * duration);
    try { trackRef.current?.releasePointerCapture?.(e.pointerId); } catch { /* ignore */ }
  };

  const handleKeyDown = (e) => {
    if (!onSeek || duration <= 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSeek(Math.min(duration, currentTime + 5));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSeek(Math.max(0, currentTime - 5));
    }
  };

  const playedColor = variant === 'dark' ? '#FFFFFF' : 'var(--accent-primary)';
  const idleColor = variant === 'dark' ? 'rgba(255,255,255,0.34)' : 'var(--border-default)';
  const timeColor = variant === 'dark' ? 'text-white/80' : 'text-[var(--text-muted)]';

  return (
    <div className="flex items-center gap-2 w-full shrink-0" style={{ minHeight: `${height}px` }}>
      {showTimes && (
        <span className={`${compact ? 'text-[9px] w-6' : 'text-[10px] w-8'} font-mono tabular-nums shrink-0 ${timeColor}`}>
          {fmtTime(scrubPct !== null ? scrubPct * duration : currentTime)}
        </span>
      )}

      <div
        ref={trackRef}
        role="slider"
        tabIndex={duration > 0 ? 0 : -1}
        aria-label={isRealWaveform ? 'Audio waveform seek bar' : 'Track waveform seek bar'}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration || 100)}
        aria-valuenow={Math.round(currentTime)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        title={isRealWaveform ? 'Real waveform · tap or drag to seek' : 'Tap or drag to seek'}
        style={{ height: `${height}px` }}
        className={`flex-1 flex items-center gap-[2px] touch-none select-none ${
          duration > 0 && onSeek ? 'cursor-pointer' : 'cursor-default opacity-80'
        }`}
      >
        {bars.map((amp, idx) => {
          const barPct = idx / Math.max(1, bars.length - 1);
          const isPlayed = duration > 0 && barPct <= displayPct;
          const isActiveEdge = isPlaying && duration > 0 && Math.abs(barPct - displayPct) < (1.5 / bars.length);
          const scaledHeight = Math.max(18, Math.round(amp * (isActiveEdge ? 104 : 100)));
          return (
            <span
              key={idx}
              style={{
                height: `${Math.min(100, scaledHeight)}%`,
                backgroundColor: isPlayed ? playedColor : idleColor,
              }}
              className="flex-1 rounded-full transition-[background-color,height] duration-150"
            />
          );
        })}
      </div>

      {showTimes && (
        <span className={`${compact ? 'text-[9px] w-6' : 'text-[10px] w-8'} font-mono tabular-nums text-right shrink-0 ${timeColor}`}>
          {fmtTime(duration)}
        </span>
      )}
    </div>
  );
}
