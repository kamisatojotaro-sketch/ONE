import { useRef, useState } from 'react';
import { Volume2, VolumeX, Upload, RotateCcw, Play } from 'lucide-react';
import {
  SFX_PRESETS,
  getSfxSettings,
  saveSfxSettings,
  setCustomSlotSound,
  clearCustomSlotSound,
  resetAllSfxSettings,
  previewSfx,
} from '../../utils/uiSounds';
import { CustomSelect } from '../shared/CustomSelect';
import { useFeedback } from '../../context/FeedbackContext';

const SLOTS = [
  { key: 'open', label: 'Open Sound', desc: 'Opening chapters, modals, tabs, and cards' },
  { key: 'close', label: 'Close / Back Sound', desc: 'Closing modals, Escape, back buttons, and collapsing' },
  { key: 'scroll', label: 'Scroll Sound', desc: 'Hovering sidebar buttons and Up / Down arrow switching' },
];

export default function SoundSettingsSection() {
  const { toast } = useFeedback();
  const [prefs, setPrefs] = useState(() => getSfxSettings());
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const fileRefs = useRef({});

  const updatePrefs = (updater) => {
    const prev = prefsRef.current;
    const rawNext = typeof updater === 'function' ? updater(prev) : updater;
    const next = saveSfxSettings(rawNext);
    prefsRef.current = next;
    setPrefs(next);
    try {
      const stored = localStorage.getItem('one_sfx_prefs_v1');
      if (stored !== JSON.stringify(next)) {
        toast('Could not save sound setting — browser storage may be full or blocked.', 'error');
      }
    } catch {
      toast('Could not save sound setting — browser storage may be blocked.', 'error');
    }
    return next;
  };

  const handlePresetChange = (slot, value) => {
    if (value === 'custom') {
      if (prefs.slots[slot]?.customName) {
        updatePrefs((prev) => ({
          ...prev,
          slots: {
            ...prev.slots,
            [slot]: { ...prev.slots[slot], mode: 'custom', preset: 'custom' },
          },
        }));
        setTimeout(() => previewSfx(slot), 40);
      } else {
        fileRefs.current[slot]?.click();
      }
      return;
    }

    const mode = value === 'default' ? 'default' : value === 'mute' ? 'mute' : 'preset';
    updatePrefs((prev) => ({
      ...prev,
      slots: {
        ...prev.slots,
        [slot]: { ...prev.slots[slot], mode, preset: value },
      },
    }));
    if (mode !== 'mute') {
      setTimeout(() => previewSfx(slot), 40);
    }
  };

  const handleUpload = async (slot, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const updated = await setCustomSlotSound(slot, file);
      setPrefs(updated);
      toast(`Custom ${slot} sound saved: ${file.name}`);
      setTimeout(() => previewSfx(slot), 60);
    } catch (err) {
      toast(err.message || 'Could not load audio file.', 'error');
    } finally {
      if (fileRefs.current[slot]) fileRefs.current[slot].value = '';
    }
  };

  const handleResetSlot = async (slot) => {
    const updated = await clearCustomSlotSound(slot);
    setPrefs(updated);
    toast(`Reset ${slot} sound to default.`);
  };

  const handleResetAll = async () => {
    const updated = await resetAllSfxSettings();
    setPrefs(updated);
    toast('All sound effects reset to defaults.');
  };

  return (
    <section
      data-sfx="none"
      className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] overflow-hidden shadow-sm"
    >
      <div className="p-6 border-b border-[var(--border-default)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-serif text-[var(--text-primary)] flex items-center gap-3">
            {prefs.enabled ? (
              <Volume2 className="text-[var(--accent-primary)]" size={24} />
            ) : (
              <VolumeX className="text-[var(--text-muted)]" size={24} />
            )}
            Sound Effects
          </h2>
          <p className="text-[var(--text-secondary)] mt-1 text-sm">
            Pick built-in presets, adjust volumes, or upload your own MP3 / WAV / OGG files (stored offline).
          </p>
        </div>

        <button
          type="button"
          data-sfx="none"
          onClick={() => updatePrefs((p) => ({ ...p, enabled: !p.enabled }))}
          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
            prefs.enabled
              ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
              : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-default)]'
          }`}
        >
          {prefs.enabled ? 'SFX On' : 'SFX Muted'}
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Master Volume */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <label className="text-sm font-medium text-[var(--text-primary)] sm:w-40 shrink-0">
            Master Volume
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={prefs.masterVolume}
            onChange={(e) =>
              updatePrefs((p) => ({ ...p, masterVolume: parseFloat(e.target.value) }))
            }
            className="flex-1 accent-[var(--accent-primary)] cursor-pointer"
          />
          <span className="font-mono text-xs text-[var(--text-secondary)] w-10 text-right shrink-0">
            {Math.round(prefs.masterVolume * 100)}%
          </span>
        </div>

        {/* 3 Customizable UI Sound Slots */}
        <div className="space-y-4">
          {SLOTS.map(({ key, label, desc }) => {
            const slot = prefs.slots[key];
            const selectValue = slot.mode === 'custom' ? 'custom' : slot.preset;

            return (
              <div
                key={key}
                className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-default)] space-y-3"
              >
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-sm text-[var(--text-primary)]">{label}</h3>
                    <p className="text-xs text-[var(--text-muted)]">{desc}</p>
                    {slot.mode === 'custom' && slot.customName && (
                      <p className="text-[11px] font-mono text-[var(--accent-primary)] mt-1 truncate">
                        Custom file: {slot.customName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <div className="w-full sm:w-48">
                      <CustomSelect
                        value={selectValue}
                        onChange={(e) => handlePresetChange(key, e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-primary)]"
                      >
                        {SFX_PRESETS.map((pr) => (
                          <option key={pr.id} value={pr.id}>
                            {pr.label}
                          </option>
                        ))}
                        <option value="custom">
                          {slot.customName ? `Custom (${slot.customName.slice(0, 14)})` : 'Custom Upload…'}
                        </option>
                      </CustomSelect>
                    </div>

                    <input
                      ref={(el) => {
                        fileRefs.current[key] = el;
                      }}
                      type="file"
                      accept="audio/*,.wav,.mp3,.ogg,.m4a"
                      onChange={(e) => handleUpload(key, e)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => fileRefs.current[key]?.click()}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                      title="Upload custom audio file"
                    >
                      <Upload size={12} /> Upload
                    </button>

                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => previewSfx(key)}
                      disabled={slot.mode === 'mute'}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-xs font-medium hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
                      title="Preview sound"
                    >
                      <Play size={11} /> Test
                    </button>

                    <button
                      type="button"
                      data-sfx="none"
                      onClick={() => handleResetSlot(key)}
                      className="p-1.5 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      title="Reset to default"
                    >
                      <RotateCcw size={13} />
                    </button>
                  </div>
                </div>

                {/* Per-slot Volume */}
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] w-14 shrink-0">
                    Volume
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={slot.volume}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      updatePrefs((prev) => ({
                        ...prev,
                        slots: {
                          ...prev.slots,
                          [key]: { ...prev.slots[key], volume: val },
                        },
                      }));
                    }}
                    className="flex-1 accent-[var(--accent-primary)] cursor-pointer"
                  />
                  <span className="font-mono text-xs text-[var(--text-secondary)] w-10 text-right shrink-0">
                    {Math.round(slot.volume * 100)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Opening Intro Animation & Sound Controls */}
        <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-medium text-sm text-[var(--text-primary)]">Opening Intro (ONE.)</h3>
              <p className="text-xs text-[var(--text-muted)]">
                Plays once on first visit by default. Switch to Always or Off anytime.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Opening intro mode"
                className="inline-flex p-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)]"
              >
                {[
                  { id: 'first', label: 'First Time', msg: 'Intro set to first visit only.' },
                  { id: 'always', label: 'Always', msg: 'Intro will play every time you open ONE.' },
                  { id: 'off', label: 'Off', msg: 'Opening intro turned off.' },
                ].map((opt) => {
                  const active = (prefs.intro.mode || 'first') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-sfx="none"
                      aria-pressed={active}
                      onClick={() => {
                        updatePrefs((p) => ({
                          ...p,
                          intro: {
                            ...p.intro,
                            mode: opt.id,
                            splashEnabled: opt.id !== 'off',
                          },
                        }));
                        toast(opt.msg);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                data-sfx="none"
                disabled={prefs.intro.mode === 'off'}
                aria-pressed={prefs.intro.enabled}
                onClick={() =>
                  updatePrefs((p) => ({
                    ...p,
                    intro: { ...p.intro, enabled: !p.intro.enabled },
                  }))
                }
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  prefs.intro.enabled
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)]'
                }`}
              >
                {prefs.intro.enabled ? 'Sound: On' : 'Sound: Muted'}
              </button>
            </div>
          </div>
          <div className={`flex items-center gap-3 ${prefs.intro.mode === 'off' ? 'opacity-40 pointer-events-none' : ''}`}>
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] w-14 shrink-0">
              Volume
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={prefs.intro.volume}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                updatePrefs((p) => ({
                  ...p,
                  intro: { ...p.intro, volume: val },
                }));
              }}
              className="flex-1 accent-[var(--accent-primary)] cursor-pointer"
            />
            <span className="font-mono text-xs text-[var(--text-secondary)] w-10 text-right shrink-0">
              {Math.round(prefs.intro.volume * 100)}%
            </span>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            data-sfx="none"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-default)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <RotateCcw size={13} /> Reset All Sounds to Default
          </button>
        </div>
      </div>
    </section>
  );
}
