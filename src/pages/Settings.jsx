import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Key, Moon, Sun, Download, Upload, AlertTriangle, CheckCircle2,
  Film, Database, Loader2, XCircle
} from 'lucide-react';
import { getDB } from '../db';
import { useTheme } from '../context/ThemeContext';
import { useFeedback } from '../context/FeedbackContext';
import { isOwnerDevice } from '../hooks/useMovies';
import { testTmdbKey } from '../api/tmdb';
import { testRawgKey } from '../api/rawg';
import { testYoutubeKey, YOUTUBE_API_KEY_STORAGE, isUsingSharedEnvYoutubeKey } from '../api/youtube';
import SoundSettingsSection from '../components/settings/SoundSettingsSection';

const STORE_LABELS = {
  games: 'Games',
  movies: 'Movies',
  anime: 'Anime',
  music_events: 'Music',
  notes: 'Notes',
};

const BACKUP_LOCAL_STORAGE_PREFIXES = ['one_tracker_', 'one-tracker', 'one_sfx_', 'theme', 'study_'];
const EXCLUDED_LOCAL_KEYS = new Set(['rawg_api_key', 'tmdb_api_key', YOUTUBE_API_KEY_STORAGE]);

function collectLocalStorageSnapshot() {
  const snap = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k || EXCLUDED_LOCAL_KEYS.has(k)) continue;
    if (
      BACKUP_LOCAL_STORAGE_PREFIXES.some((p) => k.startsWith(p)) ||
      k === 'darkMode'
    ) {
      snap[k] = localStorage.getItem(k);
    }
  }
  return snap;
}

export default function Settings() {
  const [rawgKey, setRawgKey] = useState(() => localStorage.getItem('rawg_api_key') || '');
  const [tmdbKey, setTmdbKey] = useState(() => localStorage.getItem('tmdb_api_key') || '');
  const [youtubeKey, setYoutubeKey] = useState(() => localStorage.getItem(YOUTUBE_API_KEY_STORAGE) || '');
  const [showRawg, setShowRawg] = useState(false);
  const [showTmdb, setShowTmdb] = useState(false);
  const [showYoutube, setShowYoutube] = useState(false);
  const [rawgTest, setRawgTest] = useState({ state: 'idle', msg: '' });
  const [tmdbTest, setTmdbTest] = useState({ state: 'idle', msg: '' });
  const [youtubeTest, setYoutubeTest] = useState({ state: 'idle', msg: '' });

  const { isDark, toggleTheme } = useTheme();
  const { toast, confirm } = useFeedback();
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [ownerKeyInput, setOwnerKeyInput] = useState('');
  const [showOwnerPrompt, setShowOwnerPrompt] = useState(false);

  const [storeCounts, setStoreCounts] = useState({});
  const [pendingImport, setPendingImport] = useState(null); // { data, summary, mode }
  const fileInputRef = useRef(null);

  const refreshCounts = useCallback(async () => {
    try {
      const db = await getDB();
      const counts = {};
      for (const store of Array.from(db.objectStoreNames)) {
        if (store === 'settings') continue;
        counts[store] = await db.count(store);
      }
      setStoreCounts(counts);
    } catch (err) {
      console.error('Failed to read store counts', err);
    }
  }, []);

  useEffect(() => {
    refreshCounts();
  }, [refreshCounts]);

  const saveApiKeys = () => {
    const cleanRawg = rawgKey.trim();
    const cleanTmdb = tmdbKey.trim();
    const cleanYoutube = youtubeKey.trim();
    if (cleanRawg) localStorage.setItem('rawg_api_key', cleanRawg);
    else localStorage.removeItem('rawg_api_key');
    if (cleanTmdb) localStorage.setItem('tmdb_api_key', cleanTmdb);
    else localStorage.removeItem('tmdb_api_key');
    if (cleanYoutube) localStorage.setItem(YOUTUBE_API_KEY_STORAGE, cleanYoutube);
    else localStorage.removeItem(YOUTUBE_API_KEY_STORAGE);
    setRawgKey(cleanRawg);
    setTmdbKey(cleanTmdb);
    setYoutubeKey(cleanYoutube);
    toast('API keys saved!');
  };

  const handleTestYoutube = async () => {
    setYoutubeTest({ state: 'loading', msg: 'Testing…' });
    const res = await testYoutubeKey(youtubeKey);
    if (res.ok) setYoutubeTest({ state: 'ok', msg: 'Valid ✓' });
    else setYoutubeTest({ state: 'err', msg: res.error || 'Failed' });
  };

  const handleTestRawg = async () => {
    setRawgTest({ state: 'loading', msg: 'Testing…' });
    const res = await testRawgKey(rawgKey);
    if (res.ok) setRawgTest({ state: 'ok', msg: 'Valid ✓' });
    else setRawgTest({ state: 'err', msg: res.error || 'Failed' });
  };

  const handleTestTmdb = async () => {
    setTmdbTest({ state: 'loading', msg: 'Testing…' });
    const res = await testTmdbKey(tmdbKey);
    if (res.ok) setTmdbTest({ state: 'ok', msg: 'Valid ✓' });
    else setTmdbTest({ state: 'err', msg: res.error || 'Failed' });
  };

  const exportData = async () => {
    try {
      const db = await getDB();
      const stores = Array.from(db.objectStoreNames);
      const exportObj = {
        version: 2,
        exportedAt: new Date().toISOString(),
        localStorage: collectLocalStorageSnapshot(),
      };

      for (const store of stores) {
        exportObj[store] = await db.getAll(store);
      }

      const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `one-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Full backup exported (including Music & study progress)!');
    } catch (err) {
      console.error('Export failed', err);
      toast('Failed to export backup.', 'error');
    }
  };

  const handleFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (!data.exportedAt) throw new Error('Invalid backup file (missing exportedAt).');
        const summary = Object.keys(STORE_LABELS).map((k) => ({
          key: k,
          label: STORE_LABELS[k],
          count: Array.isArray(data[k]) ? data[k].length : 0,
        }));
        const lsCount = data.localStorage && typeof data.localStorage === 'object'
          ? Object.keys(data.localStorage).length
          : 0;
        setPendingImport({ data, summary, lsCount, mode: 'merge', filename: file.name });
      } catch (err) {
        toast(`Invalid backup: ${err.message}`, 'error');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const executeImport = async () => {
    if (!pendingImport) return;
    const { data, mode } = pendingImport;
    try {
      const db = await getDB();
      const stores = Array.from(db.objectStoreNames);
      let totalImported = 0;

      for (const store of stores) {
        if (!Array.isArray(data[store])) continue;
        const tx = db.transaction(store, 'readwrite');
        if (mode === 'replace') {
          await tx.store.clear();
        }
        for (const item of data[store]) {
          await tx.store.put(item);
          totalImported++;
        }
        await tx.done;
      }

      if (data.localStorage && typeof data.localStorage === 'object') {
        Object.entries(data.localStorage).forEach(([k, v]) => {
          if (typeof v === 'string') localStorage.setItem(k, v);
        });
      }

      setPendingImport(null);
      await refreshCounts();
      toast(`Imported ${totalImported} items (${mode}). Reloading…`);
      setTimeout(() => window.location.reload(), 650);
    } catch (err) {
      console.error('Import failed', err);
      toast(`Import failed: ${err.message}`, 'error');
    }
  };

  const clearAllData = async () => {
    if (deleteConfirm !== 'DELETE') return;
    const ok = await confirm({
      title: 'Delete all local data?',
      message: 'This permanently clears every game, movie, anime, track, note, and saved preference from this browser.',
      confirmLabel: 'Delete Everything',
      danger: true,
    });
    if (!ok) return;

    try {
      const db = await getDB();
      for (const store of Array.from(db.objectStoreNames)) {
        const tx = db.transaction(store, 'readwrite');
        await tx.store.clear();
        await tx.done;
      }

      setDeleteConfirm('');
      localStorage.removeItem('one_tracker_owner_mode');
      localStorage.removeItem('one_tracker_movies_seeded_v1');
      localStorage.removeItem('one_tracker_test_guest');
      toast('All local data cleared. Reloading…', 'info');
      setTimeout(() => window.location.reload(), 600);
    } catch (err) {
      console.error('Clear failed', err);
      toast('Failed to clear data.', 'error');
    }
  };

  const isOwner = isOwnerDevice();

  const submitOwnerKey = (e) => {
    e.preventDefault();
    const pass = ownerKeyInput.trim();
    if (!pass) return;
    if (pass.toLowerCase() === 'jaasim' || pass.toLowerCase() === 'owner' || pass === '1') {
      localStorage.removeItem('one_tracker_test_guest');
      localStorage.setItem('one_tracker_owner_mode', 'true');
      localStorage.removeItem('one_tracker_movies_seeded_v1');
      setShowOwnerPrompt(false);
      setOwnerKeyInput('');
      toast('Owner profile activated! Reloading archive…');
      setTimeout(() => window.location.reload(), 600);
    } else {
      toast('Incorrect owner key.', 'error');
    }
  };

  const handleSyncOwnerMovies = () => {
    localStorage.removeItem('one_tracker_movies_seeded_v1');
    toast('Re-syncing personal archive…', 'info');
    setTimeout(() => window.location.reload(), 500);
  };

  const handleSwitchToGuest = async () => {
    const ok = await confirm({
      title: 'Switch to Guest Mode?',
      message: 'Auto-seeded owner movies will be hidden on this device so you can preview the clean guest view.',
      confirmLabel: 'Switch to Guest',
    });
    if (!ok) return;
    localStorage.removeItem('one_tracker_owner_mode');
    localStorage.removeItem('one_tracker_movies_seeded_v1');
    localStorage.setItem('one_tracker_test_guest', 'true');
    toast('Switched to guest mode. Reloading…', 'info');
    setTimeout(() => window.location.reload(), 500);
  };

  const totalItems = Object.values(storeCounts).reduce((a, b) => a + (b || 0), 0);

  return (
    <div className="max-w-4xl mx-auto px-2 sm:px-4 py-6 sm:py-8 pb-24 space-y-8">
      <header className="mb-8">
        <h1 className="text-4xl font-serif text-[var(--text-primary)]">Settings</h1>
        <p className="font-cursive text-xl text-[var(--text-secondary)] mt-2 italic">configure your space</p>
      </header>

      {/* Storage Overview */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-serif text-[var(--text-primary)] flex items-center gap-2">
            <Database className="text-[var(--accent-primary)]" size={18} />
            Local Archive Overview
          </h2>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {totalItems} total items stored offline
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Object.entries(STORE_LABELS).map(([key, label]) => (
            <div
              key={key}
              className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 py-2.5 text-center"
            >
              <div className="font-mono text-xl font-semibold text-[var(--text-primary)]">
                {storeCounts[key] ?? 0}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* API Keys Section */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[var(--border-default)]">
          <h2 className="text-2xl font-serif text-[var(--text-primary)] flex items-center gap-3">
            <Key className="text-[var(--accent-primary)]" size={24} /> API Keys
          </h2>
          <p className="text-[var(--text-secondary)] mt-1 text-sm">
            Games (RAWG) and Movies (TMDB) use your keys. Anime (Jikan) and Music search (iTunes/LRCLIB) work with zero keys — add an optional free YouTube Data API v3 key to search &amp; auto-embed full YouTube Music tracks.
          </p>
        </div>
        <div className="p-6 space-y-6">
          {/* RAWG Key */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="font-medium text-[var(--text-primary)]">RAWG API Key (Games)</label>
              <span className="text-xs text-[var(--text-muted)]">
                {rawgKey.trim() ? 'Configured' : 'Not configured'}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type={showRawg ? 'text' : 'password'}
                  value={rawgKey}
                  onChange={(e) => { setRawgKey(e.target.value); setRawgTest({ state: 'idle', msg: '' }); }}
                  className="w-full pl-4 pr-14 py-2 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none text-sm"
                  placeholder="Enter RAWG key"
                />
                <button
                  type="button"
                  onClick={() => setShowRawg(!showRawg)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-medium cursor-pointer"
                >
                  {showRawg ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              <button
                type="button"
                onClick={handleTestRawg}
                disabled={rawgTest.state === 'loading'}
                className="px-4 py-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                {rawgTest.state === 'loading' && <Loader2 size={13} className="animate-spin" />}
                Test Key
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5">
              <a href="https://rawg.io/apidocs" target="_blank" rel="noreferrer" className="text-xs text-[var(--accent-primary)] hover:underline">
                Get a RAWG key →
              </a>
              {rawgTest.msg && (
                <span className={`text-xs flex items-center gap-1 ${rawgTest.state === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : rawgTest.state === 'err' ? 'text-red-500' : 'text-[var(--text-muted)]'}`}>
                  {rawgTest.state === 'ok' && <CheckCircle2 size={13} />}
                  {rawgTest.state === 'err' && <XCircle size={13} />}
                  {rawgTest.msg}
                </span>
              )}
            </div>
          </div>

          {/* TMDB Key */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="font-medium text-[var(--text-primary)]">TMDB API Key or Read Access Token (Movies)</label>
              <span className="text-xs text-[var(--text-muted)]">
                {tmdbKey.trim() ? (tmdbKey.trim().startsWith('eyJ') ? 'Bearer v4 Token' : 'v3 API Key') : 'Not configured'}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type={showTmdb ? 'text' : 'password'}
                  value={tmdbKey}
                  onChange={(e) => { setTmdbKey(e.target.value); setTmdbTest({ state: 'idle', msg: '' }); }}
                  className="w-full pl-4 pr-14 py-2 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none text-sm"
                  placeholder="Enter TMDB v3 API Key or v4 Read Access Token"
                />
                <button
                  type="button"
                  onClick={() => setShowTmdb(!showTmdb)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-medium cursor-pointer"
                >
                  {showTmdb ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              <button
                type="button"
                onClick={handleTestTmdb}
                disabled={tmdbTest.state === 'loading'}
                className="px-4 py-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                {tmdbTest.state === 'loading' && <Loader2 size={13} className="animate-spin" />}
                Test Key
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5">
              <a href="https://developer.themoviedb.org/docs" target="_blank" rel="noreferrer" className="text-xs text-[var(--accent-primary)] hover:underline">
                Get a TMDB key →
              </a>
              {tmdbTest.msg && (
                <span className={`text-xs flex items-center gap-1 ${tmdbTest.state === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : tmdbTest.state === 'err' ? 'text-red-500' : 'text-[var(--text-muted)]'}`}>
                  {tmdbTest.state === 'ok' && <CheckCircle2 size={13} />}
                  {tmdbTest.state === 'err' && <XCircle size={13} />}
                  {tmdbTest.msg}
                </span>
              )}
            </div>
          </div>

          {/* YouTube Data API v3 Key */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="font-medium text-[var(--text-primary)]">YouTube Data API v3 Key (Music Auto-Embed &amp; Quick Play)</label>
              <span className="text-xs text-[var(--text-muted)]">
                {youtubeKey.trim()
                  ? 'Personal key configured'
                  : isUsingSharedEnvYoutubeKey()
                    ? 'Using site default key'
                    : 'Optional · Not configured'}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type={showYoutube ? 'text' : 'password'}
                  value={youtubeKey}
                  onChange={(e) => { setYoutubeKey(e.target.value); setYoutubeTest({ state: 'idle', msg: '' }); }}
                  className="w-full pl-4 pr-14 py-2 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-[var(--text-primary)] focus:border-[var(--accent-primary)] outline-none text-sm"
                  placeholder="Enter free YouTube Data API v3 key"
                />
                <button
                  type="button"
                  onClick={() => setShowYoutube(!showYoutube)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-medium cursor-pointer"
                >
                  {showYoutube ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              <button
                type="button"
                onClick={handleTestYoutube}
                disabled={youtubeTest.state === 'loading'}
                className="px-4 py-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                {youtubeTest.state === 'loading' && <Loader2 size={13} className="animate-spin" />}
                Test Key
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5">
              <a href="https://console.cloud.google.com/apis/library/youtube.googleapis.com" target="_blank" rel="noreferrer" className="text-xs text-[var(--accent-primary)] hover:underline">
                Enable YouTube Data API v3 (free) →
              </a>
              {youtubeTest.msg && (
                <span className={`text-xs flex items-center gap-1 ${youtubeTest.state === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : youtubeTest.state === 'err' ? 'text-red-500' : 'text-[var(--text-muted)]'}`}>
                  {youtubeTest.state === 'ok' && <CheckCircle2 size={13} />}
                  {youtubeTest.state === 'err' && <XCircle size={13} />}
                  {youtubeTest.msg}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={saveApiKeys}
            className="w-full md:w-auto px-6 py-2 bg-[var(--accent-primary)] text-white rounded-full hover:bg-[var(--accent-primary-hover)] transition-colors font-medium text-sm cursor-pointer"
          >
            Save API Keys
          </button>
        </div>
      </section>

      {/* Theme Section */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[var(--border-default)]">
          <h2 className="text-2xl font-serif text-[var(--text-primary)] flex items-center gap-3">
            <Sun className="text-[var(--accent-primary)]" size={24} /> Appearance
          </h2>
        </div>
        <div className="p-6 flex flex-wrap items-center gap-4">
          <p className="text-[var(--text-secondary)] flex-grow text-sm">Toggle between light and dark cozy aesthetics.</p>
          <div className="flex p-1 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-full">
            <button
              type="button"
              onClick={() => { if (isDark) toggleTheme(); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${!isDark ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
            >
              <Sun size={16} /> Light
            </button>
            <button
              type="button"
              onClick={() => { if (!isDark) toggleTheme(); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${isDark ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
            >
              <Moon size={16} /> Dark
            </button>
          </div>
        </div>
      </section>

      {/* Sound Effects Section */}
      <SoundSettingsSection />

      {/* Data Management Section */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[var(--border-default)]">
          <h2 className="text-2xl font-serif text-[var(--text-primary)] flex items-center gap-3">
            <Download className="text-[var(--accent-primary)]" size={24} /> Data Management
          </h2>
          <p className="text-[var(--text-secondary)] mt-1 text-sm">Your data stays in your browser. Back up, restore, or clear it anytime.</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[var(--bg-elevated)] p-5 rounded-xl border border-[var(--border-default)] flex flex-col">
              <Download className="text-[#8B9F7E] mb-3" size={24} />
              <h3 className="font-medium text-[var(--text-primary)] mb-1">Export Data</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4 flex-grow">
                Download a full JSON backup of games, movies, anime, music, notes, and saved study progress.
              </p>
              <button
                type="button"
                onClick={exportData}
                className="px-4 py-2 bg-[#8B9F7E] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity self-start cursor-pointer"
              >
                Export Backup
              </button>
            </div>

            <div className="bg-[var(--bg-elevated)] p-5 rounded-xl border border-[var(--border-default)] flex flex-col">
              <Upload className="text-[#C4A77D] mb-3" size={24} />
              <h3 className="font-medium text-[var(--text-primary)] mb-1">Import Data</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4 flex-grow">
                Preview backup counts first, then choose to Merge with existing data or Replace it completely.
              </p>
              <input
                type="file"
                accept=".json"
                ref={fileInputRef}
                onChange={handleFileSelected}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-[#C4A77D] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity self-start cursor-pointer"
              >
                Choose Backup File
              </button>
            </div>

            <div className="bg-[var(--bg-elevated)] p-5 rounded-xl border border-[var(--border-default)] flex flex-col">
              <Film className="text-[var(--accent-primary)] mb-3" size={24} />
              <h3 className="font-medium text-[var(--text-primary)] mb-1">Personal Watchlist</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4 flex-grow">
                {isOwner
                  ? 'Owner profile active on this device (17 curated titles synced).'
                  : 'Guest mode active. Guests fill tabs themselves; owner can load personal watchlist here.'}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {isOwner ? (
                  <>
                    <button
                      type="button"
                      onClick={handleSyncOwnerMovies}
                      className="px-3 py-2 bg-[var(--accent-primary)] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Re-sync Library
                    </button>
                    <button
                      type="button"
                      onClick={handleSwitchToGuest}
                      className="px-3 py-2 bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-default)] rounded-lg text-xs font-medium hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Guest View
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowOwnerPrompt((v) => !v)}
                    className="px-4 py-2 bg-[var(--accent-primary)] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Load My Watchlist
                  </button>
                )}
              </div>
              {showOwnerPrompt && !isOwner && (
                <form onSubmit={submitOwnerKey} className="flex gap-2 mt-3">
                  <input
                    type="password"
                    value={ownerKeyInput}
                    onChange={(e) => setOwnerKeyInput(e.target.value)}
                    placeholder="Owner key"
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-xs outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button type="submit" className="px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer">
                    Load
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Import Preview Panel */}
          {pendingImport && (
            <div className="rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/5 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-[var(--text-primary)]">
                    Import Preview: {pendingImport.filename}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    Exported {new Date(pendingImport.data.exportedAt).toLocaleString()}
                    {pendingImport.lsCount > 0 ? ` • ${pendingImport.lsCount} study/preference keys` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-1 text-xs">
                  {['merge', 'replace'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPendingImport((prev) => ({ ...prev, mode: m }))}
                      className={`px-3 py-1 rounded-md capitalize font-medium cursor-pointer ${
                        pendingImport.mode === m
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {pendingImport.summary.map((s) => (
                  <span
                    key={s.key}
                    className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-secondary)] font-mono"
                  >
                    {s.label}: {s.count}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={executeImport}
                  className="px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium cursor-pointer hover:opacity-90"
                >
                  Confirm {pendingImport.mode === 'replace' ? 'Replace' : 'Merge'} Import
                </button>
                <button
                  type="button"
                  data-sfx="close"
                  onClick={() => setPendingImport(null)}
                  className="px-4 py-2 rounded-lg border border-[var(--border-default)] text-xs font-medium text-[var(--text-secondary)] cursor-pointer hover:bg-[var(--bg-surface)]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 rounded-xl p-5">
            <h3 className="font-medium text-red-700 dark:text-red-400 flex items-center gap-2 mb-2">
              <AlertTriangle size={18} /> Danger Zone
            </h3>
            <p className="text-sm text-red-600/80 dark:text-red-400/80 mb-4">
              This will permanently delete all your data from this browser. This action cannot be undone.
            </p>
            <div className="flex flex-wrap gap-2 max-w-sm">
              <input
                type="text"
                placeholder="Type 'DELETE' to confirm"
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                className="flex-grow px-3 py-2 border border-red-300 dark:border-red-800 rounded-lg text-sm bg-white dark:bg-black/20 outline-none focus:border-red-500"
              />
              <button
                type="button"
                onClick={clearAllData}
                disabled={deleteConfirm !== 'DELETE'}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="text-center py-6">
        <h2 className="text-3xl font-serif text-[var(--text-primary)] mb-2">ONE</h2>
        <p className="font-cursive text-[var(--text-secondary)] italic mb-4">Your personal media archive — cozy, offline, yours.</p>
        <p className="text-sm text-[var(--text-muted)] font-mono">Version 1.1.0 • Built with React, Vite & Tailwind CSS</p>
      </section>
    </div>
  );
}
