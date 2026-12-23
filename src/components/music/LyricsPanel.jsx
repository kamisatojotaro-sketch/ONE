import React, { useState, useEffect, useRef } from 'react';
import { Loader2, Search, RefreshCw, AlignLeft } from 'lucide-react';
import { fetchLyrics, searchLyricsOptions } from '../../api/lrclib';

const lyricsCache = new Map();

function formatTimestamp(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function LyricsPanel({
  track,
  currentTime = 0,
  duration = 0,
  isPlaying = false,
  canSeek = false,
  syncMode = 'none',
  hasYouTubeLink = false,
  onOpenYouTube,
  onSeek,
}) {
  const durBucket = duration > 10 && (syncMode === 'local' || syncMode === 'youtube') ? Math.round(duration) : 0;
  const cacheKey = `${(track?.title || '').trim().toLowerCase()}|${(track?.artist || '').trim().toLowerCase()}|${durBucket}`;
  const baseKey = `${(track?.title || '').trim().toLowerCase()}|${(track?.artist || '').trim().toLowerCase()}|0`;
  const initialCached = lyricsCache.get(cacheKey) ?? (durBucket === 0 ? lyricsCache.get(baseKey) : undefined);

  const [lyrics, setLyrics] = useState(() => initialCached || null);
  const [status, setStatus] = useState(() => (initialCached !== undefined ? (initialCached ? 'ready' : 'missing') : 'idle'));
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [offsetSec, setOffsetSec] = useState(0);
  const listRef = useRef(null);
  const activeLineRef = useRef(null);

  useEffect(() => {
    setOffsetSec(0);
  }, [track?.title, track?.artist]);

  useEffect(() => {
    if (!track?.title) return undefined;
    // Reuse cache only when its duration closely matches the active video/audio (within 2s)
    const cached = lyricsCache.get(cacheKey) ?? (durBucket === 0 ? lyricsCache.get(baseKey) : undefined);
    if (cached !== undefined) {
      const durOk = !durBucket || !cached?.duration || Math.abs(cached.duration - durBucket) <= 2;
      if (durOk) {
        setLyrics(cached);
        setStatus(cached ? 'ready' : 'missing');
        return undefined;
      }
    }

    const controller = new AbortController();
    setStatus('loading');
    fetchLyrics(
      { title: track.title, artist: track.artist, album: track.album, duration: durBucket || undefined },
      controller.signal
    )
      .then((res) => {
        lyricsCache.set(cacheKey, res);
        setLyrics(res);
        setStatus(res ? 'ready' : 'missing');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, [cacheKey, baseKey, durBucket, track?.title, track?.artist, track?.album]);

  const parsedLines = lyrics?.parsedLines || [];
  const adjustedTime = currentTime + offsetSec;
  let activeIdx = -1;
  if (parsedLines.length > 0 && (syncMode === 'local' || syncMode === 'youtube') && (isPlaying || currentTime > 0)) {
    for (let i = 0; i < parsedLines.length; i++) {
      if (adjustedTime >= parsedLines[i].time) activeIdx = i;
      else break;
    }
  }

  useEffect(() => {
    if (!isPlaying || activeIdx < 0 || !activeLineRef.current || !listRef.current) return;
    const container = listRef.current;
    const el = activeLineRef.current;
    const targetTop = el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeIdx, isPlaying]);

  const handleManualSearch = async (e) => {
    e?.preventDefault();
    const q = searchText.trim();
    if (q.length < 2) return;
    setSearching(true);
    try {
      const res = await searchLyricsOptions(q);
      setSearchResults(res.slice(0, 8));
    } catch {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handlePickResult = (item) => {
    lyricsCache.set(cacheKey, item);
    setLyrics(item);
    setStatus('ready');
    setShowSearch(false);
  };

  const handleRetry = () => {
    lyricsCache.delete(cacheKey);
    lyricsCache.delete(baseKey);
    setStatus('loading');
    fetchLyrics({ title: track.title, artist: track.artist, album: track.album, duration: durBucket || undefined })
      .then((res) => {
        lyricsCache.set(cacheKey, res);
        setLyrics(res);
        setStatus(res ? 'ready' : 'missing');
      })
      .catch(() => setStatus('error'));
  };

  return (
    <div className="flex flex-col flex-1 min-h-[220px] gap-3">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-medium">
            LRCLIB Lyrics
          </span>
          {lyrics?.parsedLines?.length > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-semibold">
              Synced
            </span>
          )}
          {(syncMode === 'local' || syncMode === 'youtube') && (currentTime > 0 || duration > 0) && (
            <span className="text-[10px] font-mono text-[var(--text-muted)] tabular-nums">
              {formatTimestamp(currentTime)}{duration > 0 ? ` / ${formatTimestamp(duration)}` : ''}
            </span>
          )}
          {lyrics?.instrumental && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
              Instrumental
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setShowSearch((v) => !v);
              if (!searchText) setSearchText(`${track?.title || ''} ${track?.artist || ''}`.trim());
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Search size={12} /> {showSearch ? 'Hide' : 'Change'}
          </button>
          <button
            type="button"
            onClick={handleRetry}
            title="Refresh lyrics"
            className="p-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RefreshCw size={12} />
          </button>
        </div>
      </div>

      {/* Manual search picker */}
      {showSearch && (
        <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] space-y-2.5">
          <form onSubmit={handleManualSearch} className="flex gap-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search song & artist on LRCLIB…"
              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-default)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
            <button
              type="submit"
              disabled={searching}
              className="px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer disabled:opacity-60"
            >
              {searching ? <Loader2 size={13} className="animate-spin" /> : 'Search'}
            </button>
          </form>
          {searchResults.length > 0 && (
            <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
              {searchResults.map((item) => (
                <button
                  key={item.id || `${item.trackName}-${item.duration}`}
                  type="button"
                  onClick={() => handlePickResult(item)}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--text-primary)] truncate">{item.trackName}</div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">
                      {item.artistName}{item.albumName ? ` · ${item.albumName}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.parsedLines.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
                        Synced
                      </span>
                    )}
                    {item.duration > 0 && (
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">
                        {formatTimestamp(item.duration)}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      <div
        ref={listRef}
        className="relative flex-1 min-h-[180px] max-h-[340px] md:max-h-none overflow-y-auto rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] p-4"
      >
        {status === 'loading' && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-[var(--text-muted)] py-12">
            <Loader2 size={18} className="animate-spin text-[var(--accent-primary)]" />
            Fetching lyrics…
          </div>
        )}

        {status === 'error' && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-[var(--text-muted)] py-12 text-center">
            <AlignLeft size={20} className="opacity-50" />
            Could not reach LRCLIB right now.
            <button type="button" onClick={handleRetry} className="text-[var(--accent-primary)] hover:underline cursor-pointer">
              Try again
            </button>
          </div>
        )}

        {status === 'missing' && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-[var(--text-muted)] py-12 text-center">
            <AlignLeft size={20} className="opacity-50" />
            No lyrics found automatically.
            <button
              type="button"
              onClick={() => {
                setShowSearch(true);
                if (!searchText) setSearchText(`${track?.title || ''} ${track?.artist || ''}`.trim());
              }}
              className="text-[var(--accent-primary)] hover:underline cursor-pointer"
            >
              Search manually
            </button>
          </div>
        )}

        {status === 'ready' && lyrics?.instrumental && (
          <div className="h-full flex items-center justify-center text-sm font-serif italic text-[var(--text-muted)] py-12">
            Instrumental track
          </div>
        )}

        {status === 'ready' && parsedLines.length > 0 && (
          <div className="space-y-2">
            {parsedLines.map((line, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={`${idx}-${line.time}`}
                  ref={isActive ? activeLineRef : undefined}
                  type="button"
                  onClick={() => canSeek && onSeek?.(Math.max(0, line.time - offsetSec))}
                  className={`w-full text-left flex items-baseline gap-3 px-2 py-1 rounded-lg transition-all ${
                    canSeek ? 'cursor-pointer hover:bg-[var(--bg-elevated)]' : 'cursor-default'
                  } ${
                    isActive
                      ? 'bg-[var(--accent-primary)]/15 text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0 tabular-nums">
                    {formatTimestamp(line.time)}
                  </span>
                  <span className={`font-serif text-sm sm:text-base leading-relaxed ${isActive ? 'text-[var(--accent-primary)]' : ''}`}>
                    {line.text || '♪'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {status === 'ready' && parsedLines.length === 0 && lyrics?.plain && (
          <pre className="whitespace-pre-wrap font-serif text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {lyrics.plain}
          </pre>
        )}
      </div>

      {status === 'ready' && (
        <div className="space-y-1.5">
          {(syncMode === 'local' || syncMode === 'youtube') && parsedLines.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <span>Live sync · tap any line to jump</span>
              <div className="flex items-center gap-1 font-mono">
                <button
                  type="button"
                  onClick={() => setOffsetSec((o) => Math.round((o - 0.5) * 10) / 10)}
                  className="px-1.5 py-0.5 rounded border border-[var(--border-default)] bg-[var(--bg-base)] hover:text-[var(--text-primary)] cursor-pointer"
                  title="Delay lyrics by 0.5s"
                >
                  −0.5s
                </button>
                <button
                  type="button"
                  onClick={() => setOffsetSec(0)}
                  className="min-w-[42px] px-1.5 py-0.5 text-center rounded border border-transparent hover:border-[var(--border-default)] cursor-pointer"
                  title="Reset sync offset"
                >
                  {offsetSec > 0 ? `+${offsetSec}s` : `${offsetSec}s`}
                </button>
                <button
                  type="button"
                  onClick={() => setOffsetSec((o) => Math.round((o + 0.5) * 10) / 10)}
                  className="px-1.5 py-0.5 rounded border border-[var(--border-default)] bg-[var(--bg-base)] hover:text-[var(--text-primary)] cursor-pointer"
                  title="Advance lyrics by 0.5s"
                >
                  +0.5s
                </button>
              </div>
            </div>
          )}

          {durBucket > 0 && lyrics?.duration > 0 && Math.abs(lyrics.duration - durBucket) > 2 && (
            <p className="text-[11px] text-amber-400">
              Lyrics cut is {formatTimestamp(lyrics.duration)} vs track {formatTimestamp(durBucket)} — use −/+ offset or tap Change to pick the matching cut.
            </p>
          )}

          {syncMode === 'preview' && parsedLines.length > 0 && (
            <p className="text-[11px] text-[var(--text-muted)]">
              30s previews start mid-song, so timestamps won&apos;t match full lyrics.{' '}
              {hasYouTubeLink ? (
                <button type="button" onClick={onOpenYouTube} className="text-[var(--accent-primary)] hover:underline cursor-pointer">
                  Open YouTube player to sync →
                </button>
              ) : (
                'Add a YouTube link or local audio file for full sync.'
              )}
            </p>
          )}

          {syncMode === 'embed_nosync' && (
            <p className="text-[11px] text-[var(--text-muted)]">
              Spotify and SoundCloud embeds don&apos;t share timestamps with websites, so live sync &amp; tap-to-jump require a YouTube link or local file.
            </p>
          )}

          {syncMode === 'none' && parsedLines.length > 0 && (
            <p className="text-[11px] text-[var(--text-muted)]">
              {hasYouTubeLink ? (
                <button type="button" onClick={onOpenYouTube} className="text-[var(--accent-primary)] hover:underline cursor-pointer">
                  Open YouTube player to sync &amp; tap-to-jump →
                </button>
              ) : (
                'Attach a YouTube link or local audio file in Details to sync & tap-to-jump.'
              )}
            </p>
          )}

          <div className="text-[11px] text-[var(--text-muted)] truncate">
            {lyrics?.trackName} — {lyrics?.artistName}
          </div>
        </div>
      )}
    </div>
  );
}
