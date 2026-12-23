import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Link2, Loader2, CheckCircle2, FileSpreadsheet, AlertCircle } from 'lucide-react';
import Modal from '../shared/Modal';
import { CustomSelect } from '../shared/CustomSelect';
import { parsePlaylistContent } from '../../utils/playlistImport';
import { getYoutubeKey, extractYoutubePlaylistId, fetchYoutubePlaylistItems } from '../../api/youtube';
import { useFeedback } from '../../context/FeedbackContext';

function trackKey(t) {
  return `${(t.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()}|${(t.artist || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()}`;
}

export function ImportPlaylistModal({ isOpen, onClose, existingTracks = [], existingPlaylists = [], onImportBulk }) {
  const { toast } = useFeedback();
  const [tab, setTab] = useState('file'); // 'file' | 'url'
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [parsed, setParsed] = useState(null); // { formatLabel, playlistName, tracks }
  const [destMode, setDestMode] = useState('new'); // 'new' | 'existing'
  const [selectedExistingPlaylist, setSelectedExistingPlaylist] = useState('');
  const [playlistName, setPlaylistName] = useState('');
  const [defaultStatus, setDefaultStatus] = useState('listening');
  const [skipDupes, setSkipDupes] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setTab('file');
      setPlaylistUrl('');
      setFetchingUrl(false);
      setParsed(null);
      setDestMode('new');
      setSelectedExistingPlaylist(existingPlaylists[0] || '');
      setPlaylistName('');
      setError('');
      setImporting(false);
      setDragOver(false);
    }
  }, [isOpen, existingPlaylists]);

  const playlistCounts = useMemo(() => {
    const map = {};
    existingTracks.forEach((t) => {
      const name = (t.playlist || '').trim();
      if (name) map[name] = (map[name] || 0) + 1;
    });
    return map;
  }, [existingTracks]);

  const existingSet = useMemo(() => new Set(existingTracks.map(trackKey)), [existingTracks]);

  const previewStats = useMemo(() => {
    if (!parsed) return { total: 0, dupes: 0, fresh: [] };
    const seenBatch = new Set();
    const fresh = [];
    let dupes = 0;

    for (const t of parsed.tracks) {
      const k = trackKey(t);
      if (skipDupes && (existingSet.has(k) || seenBatch.has(k))) {
        dupes++;
        continue;
      }
      seenBatch.add(k);
      fresh.push(t);
    }
    return { total: parsed.tracks.length, dupes, fresh };
  }, [parsed, skipDupes, existingSet]);

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    try {
      const text = await file.text();
      const result = parsePlaylistContent(text, file.name);
      setParsed(result);
      setPlaylistName(result.playlistName || '');
    } catch (err) {
      setParsed(null);
      setError(err?.message || 'Could not parse this playlist file.');
    }
  };

  const handleFetchUrl = async (e) => {
    e?.preventDefault();
    setError('');
    const raw = playlistUrl.trim();
    if (!raw) return;

    if (/open\.spotify\.com\/playlist/i.test(raw)) {
      setError('Spotify blocks reading full playlist tracklists without OAuth. Export the playlist as CSV or JSON and drop it in the File Upload tab.');
      return;
    }

    const listId = extractYoutubePlaylistId(raw);
    if (!listId) {
      setError('Paste a valid YouTube or YouTube Music playlist URL (containing ?list=...).');
      return;
    }

    if (!getYoutubeKey()) {
      setError('Add a free YouTube Data API v3 key in Settings to import YouTube playlists directly (or upload a Google Takeout CSV).');
      return;
    }

    setFetchingUrl(true);
    try {
      const tracks = await fetchYoutubePlaylistItems(listId, { maxTracks: 1000 });
      if (tracks.length === 0) throw new Error('No playable videos found in this playlist.');
      setParsed({
        formatLabel: 'YouTube Music Playlist',
        playlistName: `YT Playlist (${tracks.length})`,
        tracks,
      });
      setPlaylistName('Imported YouTube Playlist');
    } catch (err) {
      setError(err?.message || 'Failed to fetch YouTube playlist.');
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleConfirmImport = async () => {
    if (!parsed || previewStats.fresh.length === 0 || importing) return;
    setImporting(true);
    try {
      const isExisting = destMode === 'existing' && selectedExistingPlaylist;
      const targetName = isExisting ? selectedExistingPlaylist : playlistName.trim();
      const payload = previewStats.fresh.map((t) => ({
        title: t.title,
        artist: t.artist || 'Unknown Artist',
        album: t.album || '',
        genres: Array.isArray(t.genres) ? t.genres : [],
        coverUrl: t.coverUrl || '',
        previewUrl: '',
        externalUrl: t.externalUrl || '',
        platform: t.platform || 'other',
        status: defaultStatus,
        rating: Number(t.rating) || 0,
        playCount: Number(t.playCount) || 0,
        notes: '',
        // Always route into the chosen existing playlist when selected; otherwise keep JSON playlist name or typed name.
        playlist: isExisting ? targetName : (t.playlist || targetName || ''),
        hasLocalAudio: false,
        localAudioName: '',
        localAudioSize: 0,
      }));
      await onImportBulk(payload);
      toast(
        targetName
          ? `Imported ${payload.length} track${payload.length === 1 ? '' : 's'} into "${targetName}"!`
          : `Imported ${payload.length} track${payload.length === 1 ? '' : 's'}!`
      );
      onClose();
    } catch (err) {
      toast(err?.message || 'Import failed.', 'error');
    } finally {
      setImporting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Import Playlist" maxWidth="max-w-2xl">
      <div className="space-y-5">
        {!parsed ? (
          <>
            <div className="flex gap-2 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] w-fit">
              <button
                type="button"
                onClick={() => { setTab('file'); setError(''); }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  tab === 'file' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
                }`}
              >
                <FileSpreadsheet size={13} /> Upload File
              </button>
              <button
                type="button"
                onClick={() => { setTab('url'); setError(''); }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  tab === 'url' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
                }`}
              >
                <Link2 size={13} /> YouTube Playlist URL
              </button>
            </div>

            {tab === 'file' ? (
              <div className="space-y-3">
                <label
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    handleFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
                    dragOver
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10'
                      : 'border-[var(--border-default)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)]/60'
                  }`}
                >
                  <Upload size={26} className="text-[var(--accent-primary)]" />
                  <div className="font-serif text-base text-[var(--text-primary)]">
                    Drop a playlist export or click to browse
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Spotify (`.csv`, `.json`) · YouTube Music Takeout (`.csv`) · iTunes / Apple Music (`.xml`, `.txt`) · `.m3u`
                  </div>
                  <input
                    type="file"
                    accept=".csv,.json,.xml,.txt,.tsv,.m3u,.m3u8"
                    onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ''; }}
                    className="hidden"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-[var(--text-secondary)]">
                  <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2.5">
                    <div className="font-semibold text-[var(--text-primary)] mb-0.5">Spotify</div>
                    Export CSV (Exportify) or privacy JSON (`Playlist*.json`). Preserves Spotify embed links.
                  </div>
                  <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2.5">
                    <div className="font-semibold text-[var(--text-primary)] mb-0.5">YouTube Music</div>
                    Google Takeout CSV (`Video Id`) — every track plays immediately with 0 API quota.
                  </div>
                  <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2.5">
                    <div className="font-semibold text-[var(--text-primary)] mb-0.5">iTunes / Apple</div>
                    File → Library → Export Playlist (`.xml` or `.txt`). Imports play counts &amp; ratings!
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFetchUrl} className="space-y-3">
                <input
                  type="url"
                  value={playlistUrl}
                  onChange={(e) => setPlaylistUrl(e.target.value)}
                  placeholder="https://music.youtube.com/playlist?list=PL..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>
                    Imports up to 1,000 playable tracks (costs only ~1 quota unit per 50 songs).
                    {!getYoutubeKey() && (
                      <> <Link to="/settings" onClick={onClose} className="text-[var(--accent-primary)] hover:underline">Add YouTube API key →</Link></>
                    )}
                  </span>
                  <button
                    type="submit"
                    disabled={fetchingUrl || !playlistUrl.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer disabled:opacity-60"
                  >
                    {fetchingUrl && <Loader2 size={13} className="animate-spin" />}
                    Load Playlist
                  </button>
                </div>
              </form>
            )}

            {error && (
              <div className="flex items-start gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 size={15} className="text-[var(--accent-primary)] shrink-0" />
                <span className="font-semibold text-[var(--text-primary)]">{parsed.formatLabel}</span>
                <span className="text-[var(--text-muted)]">· {previewStats.total} tracks detected</span>
              </div>
              <button
                type="button"
                onClick={() => { setParsed(null); setError(''); }}
                className="text-xs text-[var(--accent-primary)] hover:underline cursor-pointer"
              >
                Choose another file
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs text-[var(--text-secondary)]">Destination Playlist</label>
                  {existingPlaylists.length > 0 && (
                    <div className="inline-flex rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-0.5 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setDestMode('new')}
                        className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                          destMode === 'new' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        New
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDestMode('existing');
                          if (!selectedExistingPlaylist && existingPlaylists[0]) {
                            setSelectedExistingPlaylist(existingPlaylists[0]);
                          }
                        }}
                        className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                          destMode === 'existing' ? 'bg-[var(--accent-primary)] text-white' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        Existing
                      </button>
                    </div>
                  )}
                </div>

                {destMode === 'existing' && existingPlaylists.length > 0 ? (
                  <CustomSelect
                    value={selectedExistingPlaylist}
                    onChange={(e) => setSelectedExistingPlaylist(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  >
                    {existingPlaylists.map((name) => (
                      <option key={name} value={name}>
                        {name} ({playlistCounts[name] || 0})
                      </option>
                    ))}
                  </CustomSelect>
                ) : (
                  <input
                    type="text"
                    value={playlistName}
                    onChange={(e) => setPlaylistName(e.target.value)}
                    placeholder="e.g. Late Night Study"
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                )}
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">Default Status</label>
                <CustomSelect
                  value={defaultStatus}
                  onChange={(e) => setDefaultStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border-default)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                >
                  <option value="listening">Listening</option>
                  <option value="loved">Loved</option>
                  <option value="on_repeat">On Repeat</option>
                  <option value="archived">Archived</option>
                </CustomSelect>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={skipDupes}
                onChange={(e) => setSkipDupes(e.target.checked)}
                className="accent-[var(--accent-primary)]"
              />
              Skip duplicates already in library ({previewStats.dupes} skipped)
            </label>

            <div className="max-h-56 overflow-y-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] divide-y divide-[var(--border-subtle)]">
              {previewStats.fresh.slice(0, 25).map((t, i) => (
                <div key={`${t.title}-${i}`} className="px-3 py-2 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-serif font-medium text-[var(--text-primary)] truncate">{t.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">
                      {t.artist}{t.album ? ` · ${t.album}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-[10px] text-[var(--text-muted)] font-mono">
                    {t.playCount > 0 && <span>{t.playCount} plays</span>}
                    {t.externalUrl && <span className="text-[var(--accent-primary)]">link</span>}
                  </div>
                </div>
              ))}
              {previewStats.fresh.length > 25 && (
                <div className="px-3 py-2 text-[11px] text-center text-[var(--text-muted)] italic">
                  + {previewStats.fresh.length - 25} more tracks
                </div>
              )}
              {previewStats.fresh.length === 0 && (
                <div className="px-3 py-6 text-xs text-center text-[var(--text-muted)]">
                  All tracks already exist in your library.
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                data-sfx="close"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={importing || previewStats.fresh.length === 0}
                onClick={handleConfirmImport}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-xs font-medium cursor-pointer disabled:opacity-50"
              >
                {importing && <Loader2 size={13} className="animate-spin" />}
                Import {previewStats.fresh.length} Track{previewStats.fresh.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
