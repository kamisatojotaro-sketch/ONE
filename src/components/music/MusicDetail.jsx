import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  X, Star, Play, Pause, Trash2, Music, Upload, Link2, ExternalLink,
  Copy, Check, AlignLeft, FileText, Disc3, Sparkles, Loader2, Minimize2, ListPlus
} from 'lucide-react';
import { CustomSelect } from '../shared/CustomSelect';
import CoverImage from '../shared/CoverImage';
import { useFeedback } from '../../context/FeedbackContext';
import { usePlayer, resolvePlayableTrack } from '../../context/PlayerContext';
import { parseMusicLink, getEmbedHeight } from '../../utils/musicEmbeds';
import { saveLocalAudio, getLocalAudioUrl, deleteLocalAudio, formatBytes } from '../../utils/localAudioStore';
import { getYoutubeKey, findFirstYoutubeEmbed } from '../../api/youtube';
import { LyricsPanel } from './LyricsPanel';
import { YouTubeSyncEmbed } from './YouTubeSyncEmbed';
import { WaveformSeekBar } from './WaveformSeekBar';

const STATUSES = ['listening', 'loved', 'on_repeat', 'archived'];

const getStatusStyles = (status) => {
  switch (status) {
    case 'listening': return 'bg-[var(--accent-primary)] text-white';
    case 'loved': return 'bg-[var(--badge-recommended-bg)] text-white';
    case 'on_repeat': return 'bg-[var(--badge-highly-rec-bg)] text-[var(--badge-highly-rec-text)]';
    case 'archived': return 'bg-[var(--badge-not-rec-bg)] text-[var(--badge-not-rec-text)]';
    default: return 'bg-[var(--border-default)] text-[var(--text-secondary)]';
  }
};

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function MusicDetail({ track, isOpen, onClose, onUpdate, onDelete, onArtistClick, playlists = [] }) {
  const [formData, setFormData] = useState({});
  const [rightTab, setRightTab] = useState('details'); // 'details' | 'lyrics'
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [localAudio, setLocalAudio] = useState(null); // { url, name, size }
  const [showEmbed, setShowEmbed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [findingYt, setFindingYt] = useState(false);
  const dirtyRef = useRef(false);
  const latestRef = useRef({});
  const prevTrackIdRef = useRef(null);
  const audioRef = useRef(null);
  const localUrlRef = useRef(null);
  const ytControlRef = useRef(null);
  const { confirm, toast } = useFeedback();
  const { playTrack, addToQueue, pauseGlobal, currentTrack: miniTrack, currentTime: miniTime, duration: miniDuration, isPlaying: miniPlaying, seekTo: miniSeek } = usePlayer();

  // Reset UI only when opening/switching to a different track
  useEffect(() => {
    if (!isOpen || !track) {
      prevTrackIdRef.current = null;
      return;
    }
    if (prevTrackIdRef.current !== track.id) {
      prevTrackIdRef.current = track.id;
      setFormData(track);
      latestRef.current = track;
      dirtyRef.current = false;
      setIsPlayingAudio(false);
      setAudioTime(0);
      setAudioDuration(0);
      setShowEmbed(false);
      setRightTab('details');
      setCopiedLink(false);
    }
  }, [isOpen, track]);

  // Load local IndexedDB audio blob URL if present (and revoke on cleanup)
  useEffect(() => {
    let active = true;
    const revokeCurrent = () => {
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current);
        localUrlRef.current = null;
      }
    };

    if (!isOpen || !track?.id || !track?.hasLocalAudio) {
      revokeCurrent();
      setLocalAudio(null);
      return undefined;
    }

    getLocalAudioUrl(track.id).then((res) => {
      if (!active) {
        if (res?.url) URL.revokeObjectURL(res.url);
        return;
      }
      revokeCurrent();
      if (res?.url) localUrlRef.current = res.url;
      setLocalAudio(res);
    });

    return () => {
      active = false;
      revokeCurrent();
    };
  }, [isOpen, track?.id, track?.hasLocalAudio]);

  const isPlayingInMini = Boolean(miniTrack && miniTrack.id === track?.id);
  const parsedLink = useMemo(() => parseMusicLink(formData.externalUrl), [formData.externalUrl]);
  const activeAudioSrc = localAudio?.url || formData.previewUrl || '';
  const isLocalSource = Boolean(localAudio?.url);
  const isYouTubeEmbedActive = Boolean(showEmbed && parsedLink?.kind === 'youtube');
  const syncMode = isYouTubeEmbedActive
    ? 'youtube'
    : isPlayingInMini && miniTrack.source === 'youtube'
      ? 'youtube'
      : isPlayingInMini && miniTrack.source === 'local'
        ? 'local'
        : showEmbed && parsedLink?.embedUrl
          ? 'embed_nosync'
          : isLocalSource
            ? 'local'
            : activeAudioSrc
              ? 'preview'
              : 'none';
  const effectiveTime = isYouTubeEmbedActive ? audioTime : isPlayingInMini ? miniTime : audioTime;
  const effectiveDuration = isYouTubeEmbedActive ? audioDuration : isPlayingInMini ? miniDuration : audioDuration;
  const effectivePlaying = isYouTubeEmbedActive ? isPlayingAudio : isPlayingInMini ? miniPlaying : isPlayingAudio;
  const canSeekLyrics = syncMode === 'youtube' || syncMode === 'local' || syncMode === 'preview';

  const flushAndClose = useCallback(() => {
    if (audioRef.current) audioRef.current.pause();
    ytControlRef.current?.pause?.();
    setIsPlayingAudio(false);
    if (dirtyRef.current && track?.id) {
      onUpdate(track.id, latestRef.current);
      dirtyRef.current = false;
    }
    onClose();
  }, [track?.id, onUpdate, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') flushAndClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, flushAndClose]);

  if (!isOpen || !track) return null;

  const handleChange = (field, value, immediate = false) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      latestRef.current = next;
      if (immediate) {
        dirtyRef.current = false;
        onUpdate(track.id, next);
      } else {
        dirtyRef.current = true;
      }
      return next;
    });
  };

  const handleBlur = () => {
    if (dirtyRef.current) {
      onUpdate(track.id, latestRef.current);
      dirtyRef.current = false;
    }
  };

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el || !activeAudioSrc) return;
    if (isPlayingAudio) {
      el.pause();
      setIsPlayingAudio(false);
    } else {
      pauseGlobal();
      el.volume = 0.75;
      el.play().then(() => setIsPlayingAudio(true)).catch(() => toast('Playback unavailable.', 'error'));
    }
  };

  const handleAddToQueue = async () => {
    const playable = resolvePlayableTrack({ ...latestRef.current, hasLocalAudio: formData.hasLocalAudio });
    if (!playable) {
      toast('Add a YouTube link or upload a local audio file first.', 'info');
      return;
    }
    const res = await addToQueue(playable);
    if (res === 'playing') toast(`Playing "${playable.title}" in mini player!`);
    else if (res === 'added') toast(`Added "${playable.title}" to queue!`);
    else if (res === 'exists') toast('Already in queue.', 'info');
  };

  const handlePlayInMiniBar = async () => {
    if (audioRef.current) audioRef.current.pause();
    ytControlRef.current?.pause?.();
    setIsPlayingAudio(false);
    setShowEmbed(false);
    const playable = resolvePlayableTrack({ ...latestRef.current, hasLocalAudio: formData.hasLocalAudio });
    if (!playable) {
      toast('Add a YouTube link or upload a local audio file first.', 'info');
      return;
    }
    const ok = await playTrack(playable);
    if (ok) toast('Playing in bottom-left mini player!');
  };

  const handleAutoFindYoutube = async () => {
    if (!getYoutubeKey()) {
      toast('Add a free YouTube API key in Settings first.', 'info');
      return;
    }
    const q = `${formData.title} ${formData.artist}`.trim();
    if (q.length < 2) return;
    setFindingYt(true);
    try {
      const match = await findFirstYoutubeEmbed(`${q} official audio`);
      if (match?.externalUrl) {
        const patch = {
          externalUrl: match.externalUrl,
          coverUrl: formData.coverUrl || match.coverUrl,
          platform: 'youtube_music',
        };
        setFormData((prev) => {
          const next = { ...prev, ...patch };
          latestRef.current = next;
          return next;
        });
        await onUpdate(track.id, { ...latestRef.current, ...patch });
        toast(`Saved YouTube embed: ${match.title}`);
      } else {
        toast('No embeddable YouTube video found.', 'info');
      }
    } catch (err) {
      toast(err?.message || 'YouTube lookup failed.', 'error');
    } finally {
      setFindingYt(false);
    }
  };

  const handleSeek = (timeSec) => {
    if (isYouTubeEmbedActive && ytControlRef.current) {
      ytControlRef.current.seekTo(timeSec);
      return;
    }
    if (isPlayingInMini && !isYouTubeEmbedActive) {
      miniSeek(timeSec);
      return;
    }
    const el = audioRef.current;
    if (!el || !activeAudioSrc) return;
    if (!isLocalSource && audioDuration > 0 && timeSec > audioDuration) {
      toast('30s preview ends at 0:30 — attach a YouTube link or local file for full seek.', 'info');
      return;
    }
    el.currentTime = Math.max(0, Math.min(audioDuration || timeSec, timeSec));
    setAudioTime(el.currentTime);
    if (!isPlayingAudio) {
      el.volume = 0.75;
      el.play().then(() => setIsPlayingAudio(true)).catch(() => {});
    }
  };

  const handleUploadLocalAudio = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const meta = await saveLocalAudio(track.id, file);
      if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
      const loaded = await getLocalAudioUrl(track.id);
      if (loaded?.url) localUrlRef.current = loaded.url;
      setLocalAudio(loaded);
      setAudioTime(0);
      setAudioDuration(0);
      setIsPlayingAudio(false);
      const patch = {
        hasLocalAudio: true,
        localAudioName: meta.name,
        localAudioSize: meta.size,
      };
      setFormData((prev) => {
        const next = { ...prev, ...patch };
        latestRef.current = next;
        return next;
      });
      await onUpdate(track.id, { ...latestRef.current, ...patch });
      toast('Local audio saved on this device!');
    } catch (err) {
      toast(err?.message || 'Failed to attach audio file.', 'error');
    }
  };

  const handleRemoveLocalAudio = async () => {
    if (audioRef.current) audioRef.current.pause();
    setIsPlayingAudio(false);
    await deleteLocalAudio(track.id);
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = null;
    }
    setLocalAudio(null);
    const patch = { hasLocalAudio: false, localAudioName: '', localAudioSize: 0 };
    setFormData((prev) => {
      const next = { ...prev, ...patch };
      latestRef.current = next;
      return next;
    });
    await onUpdate(track.id, { ...latestRef.current, ...patch });
    toast('Local audio removed.', 'info');
  };

  const handleCopyForAeri = () => {
    if (!parsedLink?.copyUrl) return;
    navigator.clipboard?.writeText(parsedLink.copyUrl).then(() => {
      setCopiedLink(true);
      toast('Link copied — paste it into Aeri or YTM.');
      setTimeout(() => setCopiedLink(false), 2000);
    }).catch(() => toast('Could not copy link.', 'error'));
  };

  const handleDelete = async () => {
    const ok = await confirm({
      title: `Remove "${track.title}"?`,
      message: 'This track and any attached local audio will be permanently removed.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    dirtyRef.current = false;
    if (audioRef.current) audioRef.current.pause();
    await onDelete(track.id);
    toast(`Removed "${track.title}".`, 'info');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8 bg-black/50 backdrop-blur-sm"
      onClick={flushAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl w-full max-w-4xl max-h-[92vh] md:h-[85vh] flex flex-col md:flex-row overflow-y-auto md:overflow-hidden shadow-2xl relative"
      >
        <button
          type="button"
          onClick={flushAndClose}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 z-20 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Left column - Cover, Local/Preview Player & Embed Toggle */}
        <div className="w-full md:w-2/5 min-h-[240px] md:h-full relative bg-[var(--bg-elevated)] flex-shrink-0">
          {showEmbed && parsedLink?.embedUrl ? (
            <div className="w-full h-full flex flex-col bg-[#121610] p-4 pt-12 md:pt-6 justify-center gap-3">
              <div className="flex items-center justify-between gap-2 text-white/80 text-xs">
                <span className="truncate font-serif">{formData.title} · {parsedLink.label}</span>
                <button
                  type="button"
                  onClick={() => setShowEmbed(false)}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] shrink-0 cursor-pointer"
                >
                  Show Cover
                </button>
              </div>
              {parsedLink.kind === 'youtube' && parsedLink.id ? (
                <>
                  <YouTubeSyncEmbed
                    videoId={parsedLink.id}
                    title={formData.title}
                    onTimeUpdate={setAudioTime}
                    onDurationChange={setAudioDuration}
                    onPlayingChange={setIsPlayingAudio}
                    controllerRef={ytControlRef}
                  />
                  <WaveformSeekBar
                    seed={`${formData.id || parsedLink.id}-${formData.title}`}
                    barCount={44}
                    currentTime={audioTime}
                    duration={audioDuration}
                    isPlaying={isPlayingAudio}
                    onSeek={handleSeek}
                    variant="dark"
                    height={32}
                  />
                </>
              ) : (
                <iframe
                  title={`${formData.title} player`}
                  src={parsedLink.embedUrl}
                  width="100%"
                  height={getEmbedHeight(parsedLink.kind)}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-xl border border-white/10 bg-black"
                />
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {parsedLink.openUrl && (
                  <a
                    href={parsedLink.openUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs transition-colors"
                  >
                    <ExternalLink size={12} /> Open Source
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleCopyForAeri}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check size={12} /> : <Copy size={12} />}
                  {copiedLink ? 'Copied!' : 'Copy for Aeri'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <CoverImage
                src={formData.coverUrl}
                alt={formData.title}
                fallbackIcon={Music}
                fallbackText="No Artwork"
                iconSize={48}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-5 sm:p-6">
                <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-1 drop-shadow-lg leading-tight">{formData.title}</h2>
                {onArtistClick && formData.artist ? (
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={() => {
                      flushAndClose();
                      onArtistClick(formData.artist, formData);
                    }}
                    title={`View ${formData.artist}'s discography`}
                    className="text-white/90 hover:text-[var(--accent-primary)] hover:underline text-sm sm:text-base mb-0.5 drop-shadow-md text-left w-fit cursor-pointer"
                  >
                    {formData.artist}
                  </button>
                ) : (
                  <p className="text-white/90 text-sm sm:text-base mb-0.5 drop-shadow-md">{formData.artist}</p>
                )}
                {formData.album && (
                  <p className="text-white/70 text-xs sm:text-sm font-serif italic drop-shadow-md">{formData.album}</p>
                )}

                {activeAudioSrc && (
                  <div className="mt-3 space-y-1.5">
                    <audio
                      ref={audioRef}
                      src={activeAudioSrc}
                      onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
                      onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration || 0)}
                      onEnded={() => {
                        setIsPlayingAudio(false);
                        setAudioTime(0);
                      }}
                    />
                    <WaveformSeekBar
                      audioUrl={isLocalSource ? localAudio.url : (formData.previewUrl || '')}
                      seed={`${formData.id}-${formData.title}-${formData.artist}`}
                      barCount={44}
                      currentTime={audioTime}
                      duration={audioDuration}
                      isPlaying={isPlayingAudio}
                      onSeek={handleSeek}
                      variant="dark"
                      height={36}
                    />
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {activeAudioSrc && (
                    <button
                      type="button"
                      onClick={toggleAudio}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1E2619] text-xs font-semibold hover:bg-white transition-colors cursor-pointer shadow"
                    >
                      {isPlayingAudio ? <Pause size={13} /> : <Play size={13} />}
                      {isPlayingAudio
                        ? 'Pause'
                        : isLocalSource
                          ? 'Play Full Track'
                          : 'Play 30s Preview'}
                    </button>
                  )}

                  {parsedLink?.embedUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        pauseGlobal();
                        if (audioRef.current) audioRef.current.pause();
                        setIsPlayingAudio(false);
                        setAudioTime(0);
                        setShowEmbed(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent-primary)] text-white text-xs font-semibold hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer shadow"
                    >
                      <Disc3 size={13} /> Embed Player
                    </button>
                  )}

                  {(isLocalSource || parsedLink?.kind === 'youtube' || Boolean(formData.previewUrl)) && (
                    <>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={handlePlayInMiniBar}
                        title="Keep playing in floating mini player while studying Notes"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 text-white text-xs backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        <Minimize2 size={12} /> Mini Bar
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={handleAddToQueue}
                        title="Add song to Up Next queue"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 text-white text-xs backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        <ListPlus size={12} /> Queue
                      </button>
                    </>
                  )}

                  {parsedLink?.openUrl && (
                    <a
                      href={parsedLink.openUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Open in source app"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 text-white text-xs backdrop-blur-xs transition-colors"
                    >
                      <ExternalLink size={12} /> Open
                    </a>
                  )}

                  {parsedLink?.copyUrl && (
                    <button
                      type="button"
                      onClick={handleCopyForAeri}
                      title="Copy link to paste into Aeri / YouTube Music"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 border border-white/20 text-white text-xs backdrop-blur-xs transition-colors cursor-pointer"
                    >
                      {copiedLink ? <Check size={12} /> : <Copy size={12} />}
                      {copiedLink ? 'Copied' : 'Aeri'}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right column - Details & Lyrics tabs */}
        <div className="w-full md:w-3/5 p-5 sm:p-6 md:overflow-y-auto flex flex-col gap-5">
          {/* Tab Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] w-fit">
            <button
              type="button"
              onClick={() => setRightTab('details')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                rightTab === 'details' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <FileText size={13} /> Details &amp; Notes
            </button>
            <button
              type="button"
              onClick={() => setRightTab('lyrics')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                rightTab === 'lyrics' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <AlignLeft size={13} /> Lyrics
            </button>
          </div>

          {rightTab === 'details' ? (
            <>
              <div className="flex flex-wrap items-center gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex-1 min-w-[125px]">
                  <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Status</label>
                  <CustomSelect
                    value={formData.status || 'listening'}
                    onChange={(e) => handleChange('status', e.target.value, true)}
                    className={`text-sm px-3 py-1.5 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] font-medium appearance-none cursor-pointer w-full ${getStatusStyles(formData.status)}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="bg-[var(--bg-surface)] text-[var(--text-primary)]">
                        {s.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                      </option>
                    ))}
                  </CustomSelect>
                </div>

                <div className="flex-1 min-w-[105px]">
                  <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Rating</label>
                  <div className="flex items-center gap-1 bg-[var(--bg-base)] px-3 py-1.5 rounded-lg border border-[var(--border-default)]">
                    <Star size={14} className="text-[var(--badge-highly-rec-bg)]" />
                    <input
                      type="number" min="0" max="10" step="0.5"
                      value={formData.rating ?? 0}
                      onChange={(e) => handleChange('rating', Math.min(10, Math.max(0, parseFloat(e.target.value) || 0)))}
                      onBlur={handleBlur}
                      className="w-12 bg-transparent text-sm font-medium focus:outline-none"
                    />
                    <span className="text-sm text-[var(--text-muted)]">/ 10</span>
                  </div>
                </div>

                <div className="flex-1 min-w-[105px]">
                  <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Plays</label>
                  <div className="flex items-center gap-1 bg-[var(--bg-base)] px-3 py-1.5 rounded-lg border border-[var(--border-default)]">
                    <Play size={14} className="text-[var(--text-muted)]" />
                    <input
                      type="number" min="0"
                      value={formData.playCount ?? 0}
                      onChange={(e) => handleChange('playCount', Math.max(0, parseInt(e.target.value, 10) || 0))}
                      onBlur={handleBlur}
                      className="w-16 bg-transparent text-sm font-medium focus:outline-none"
                    />
                  </div>
                </div>

                {playlists.length > 0 && (
                  <div className="flex-1 min-w-[130px]">
                    <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-1">Playlist</label>
                    <CustomSelect
                      value={formData.playlist || ''}
                      onChange={(e) => handleChange('playlist', e.target.value, true)}
                      className="text-sm px-3 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] w-full cursor-pointer"
                    >
                      <option value="">None</option>
                      {playlists.map((pl) => (
                        <option key={pl} value={pl}>{pl}</option>
                      ))}
                    </CustomSelect>
                  </div>
                )}
              </div>

              {/* Source link & local audio attachment */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Link2 size={11} /> YouTube / Spotify / SoundCloud URL
                    </label>
                    {parsedLink && (
                      <span className="text-[10px] text-[var(--accent-primary)] font-medium">
                        {parsedLink.label}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formData.externalUrl || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        const info = parseMusicLink(val);
                        setFormData((prev) => {
                          const next = {
                            ...prev,
                            externalUrl: val,
                            platform: info?.platform || prev.platform,
                          };
                          latestRef.current = next;
                          dirtyRef.current = true;
                          return next;
                        });
                      }}
                      onBlur={handleBlur}
                      placeholder="Paste link for embedded full-song player…"
                      className="flex-1 min-w-0 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-lg px-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                    {getYoutubeKey() ? (
                      <button
                        type="button"
                        onClick={handleAutoFindYoutube}
                        disabled={findingYt}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[11px] font-medium text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer shrink-0 disabled:opacity-50"
                        title="Auto-find & save YouTube Music embed"
                      >
                        {findingYt ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
                        Find YT
                      </button>
                    ) : (
                      <a
                        href={`https://music.youtube.com/search?q=${encodeURIComponent(`${formData.title || ''} ${formData.artist || ''}`.trim())}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] shrink-0"
                        title="Search YouTube Music in new tab"
                      >
                        <ExternalLink size={11} /> YTM
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Local Audio File</div>
                    <div className="text-xs text-[var(--text-secondary)] truncate">
                      {formData.hasLocalAudio
                        ? `${formData.localAudioName || 'Attached audio'}${formData.localAudioSize ? ` (${formatBytes(formData.localAudioSize)})` : ''}`
                        : 'None — attach .mp3/.m4a/.wav for offline full playback'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {formData.hasLocalAudio && (
                      <button
                        type="button"
                        onClick={handleRemoveLocalAudio}
                        className="px-2.5 py-1 rounded-lg border border-[var(--border-default)] text-[11px] text-red-400 hover:bg-red-500/10 cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer">
                      <Upload size={11} /> {formData.hasLocalAudio ? 'Replace' : 'Upload'}
                      <input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.opus,.flac,.aac" onChange={handleUploadLocalAudio} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-[120px] flex flex-col">
                <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-2">Notes &amp; Thoughts</label>
                <textarea
                  value={formData.notes || ''}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  onBlur={handleBlur}
                  placeholder="What do you feel when listening to this?"
                  className="flex-1 w-full bg-[var(--bg-base)] border border-[var(--border-default)] rounded-xl p-4 text-[var(--text-primary)] font-serif italic text-base leading-relaxed focus:outline-none focus:border-[var(--accent-primary)] resize-none"
                />
              </div>

              {formData.genres?.length > 0 && (
                <div>
                  <label className="text-xs text-[var(--text-muted)] uppercase tracking-wider block mb-2">Genres</label>
                  <div className="flex flex-wrap gap-2">
                    {formData.genres.map((g) => (
                      <span key={g} className="text-xs px-2.5 py-1 rounded-full border border-[var(--tag-border)] text-[var(--tag-text)]">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <LyricsPanel
              track={formData}
              currentTime={effectiveTime}
              duration={effectiveDuration}
              isPlaying={effectivePlaying}
              canSeek={canSeekLyrics}
              syncMode={syncMode}
              hasYouTubeLink={parsedLink?.kind === 'youtube' && !showEmbed}
              onOpenYouTube={() => {
                pauseGlobal();
                if (audioRef.current) audioRef.current.pause();
                setIsPlayingAudio(false);
                setAudioTime(0);
                setShowEmbed(true);
              }}
              onSeek={handleSeek}
            />
          )}

          <div className="pt-4 border-t border-[var(--border-subtle)] flex justify-between items-center mt-auto">
            <div className="text-xs text-[var(--text-muted)] italic font-serif">
              Added {formData.createdAt ? new Date(formData.createdAt).toLocaleDateString() : '—'}
            </div>
            <button
              type="button"
              onClick={handleDelete}
              className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors cursor-pointer"
              title="Delete Track"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
