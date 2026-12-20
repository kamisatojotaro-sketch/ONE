import { useState, useMemo, useEffect } from 'react';
import { CheckCircle2, Circle, Sparkles, BookOpen, ArrowUpRight, AlertCircle, Filter, FileQuestion, PenLine, Compass } from 'lucide-react';
import { CHEMISTRY_SAHODAYA_SECTIONS, CHEMISTRY_MCQ_TRAPS } from '../../data/chemistrySahodayaGuideData';

const STORAGE_KEY = 'chem-sahodaya-guide-completed-v1';

export default function ChemistrySahodayaGuideTab({ onJumpToChapter }) {
  const [activeSection, setActiveSection] = useState('ALL'); // 'ALL' | '5m' | '4m' | '3m' | '2m' | 'mcq'
  const [showBackups, setShowBackups] = useState(true);
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch { /* ignore */ }
  }, [completedIds]);

  const toggleItem = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compute progress across currently visible checklist items (respecting showBackups)
  const progressStats = useMemo(() => {
    let total = 0;
    let done = 0;
    const completedSet = new Set(completedIds);

    CHEMISTRY_SAHODAYA_SECTIONS.forEach((sec) => {
      sec.chapters.forEach((ch) => {
        if (!showBackups && ch.isBackup) return;
        ch.items.forEach((item) => {
          if (!showBackups && item.isBackup) return;
          total += 1;
          if (completedSet.has(item.id)) done += 1;
        });
      });
    });

    return {
      total,
      done,
      pct: total > 0 ? Math.round((done / total) * 100) : 0
    };
  }, [completedIds, showBackups]);

  const visibleSections = useMemo(() => {
    if (activeSection === 'mcq') return [];
    const base =
      activeSection === 'ALL'
        ? CHEMISTRY_SAHODAYA_SECTIONS
        : CHEMISTRY_SAHODAYA_SECTIONS.filter((s) => s.id === activeSection);

    return base
      .map((sec) => ({
        ...sec,
        chapters: sec.chapters
          .filter((ch) => showBackups || !ch.isBackup)
          .map((ch) => ({
            ...ch,
            items: ch.items.filter((it) => showBackups || !it.isBackup)
          }))
          .filter((ch) => ch.items.length > 0)
      }))
      .filter((sec) => sec.chapters.length > 0);
  }, [activeSection, showBackups]);

  const showMcqs = activeSection === 'ALL' || activeSection === 'mcq';

  const filterPills = [
    { id: 'ALL', label: 'All Sections' },
    { id: '5m', label: '5 Marks' },
    { id: '4m', label: '4M Case Study' },
    { id: '3m', label: '3 Marks' },
    { id: '2m', label: '2 Marks' },
    { id: 'mcq', label: 'MCQ Traps (10)' }
  ];

  return (
    <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-default)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--text-accent)]">
              <Sparkles size={13} />
              <span>Chemistry (043) • Sahodaya &amp; CBSE High-Yield Guide</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              5M, 4M Case Study, 3M, 2M &amp; MCQ Traps — Explained Simply
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Every predicted high-yield question with plain-English explanations, key equations, and exact exam answers. Toggle backups off for the bare-minimum core list.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
            <span className="text-xs font-mono font-bold text-[var(--accent-primary)]">
              {progressStats.done} / {progressStats.total} Covered ({progressStats.pct}%)
            </span>
            <div className="w-44 h-1.5 rounded-full bg-[var(--border-default)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
                style={{ width: `${progressStats.pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filter Bar + Backup Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {filterPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActiveSection(pill.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer touch-manipulation ${
                  activeSection === pill.id
                    ? 'bg-[var(--accent-primary)] text-white shadow-2xs'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowBackups((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
              showBackups
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-default)] hover:border-[var(--accent-primary)]'
                : 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-2xs'
            }`}
            title="Hide or show backup rotations to switch between Bare-Minimum Core and Full Guide"
          >
            <Filter size={13} />
            <span>{showBackups ? 'Backups: On' : 'Core Only'}</span>
          </button>
        </div>
      </div>

      {/* Sections: 5M, 4M Case Study, 3M, 2M */}
      {visibleSections.map((section) => (
        <section key={section.id} className="space-y-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {section.fullTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{section.subtitle}</p>
            </div>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-accent)] border border-[var(--border-subtle)]">
              {section.label}
            </span>
          </div>

          <div className="space-y-4">
            {section.chapters.map((chapter) => (
              <div
                key={`${section.id}-${chapter.chapterId}-${chapter.num}`}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] overflow-hidden shadow-2xs"
              >
                {/* Chapter Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-subtle)]">
                      {chapter.num}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {chapter.chapterName}
                    </h4>
                    {chapter.isBackup && (
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-default)]">
                        Backup
                      </span>
                    )}
                  </div>

                  {onJumpToChapter && (
                    <button
                      type="button"
                      onClick={() => onJumpToChapter(chapter.chapterId)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                    >
                      <BookOpen size={12} />
                      <span>Open Chapter Notes</span>
                      <ArrowUpRight size={12} />
                    </button>
                  )}
                </div>

                {/* Chapter Question Items */}
                <div className="divide-y divide-[var(--border-subtle)]">
                  {chapter.items.map((item) => {
                    const isDone = completedIds.includes(item.id);
                    return (
                      <div key={item.id} className="p-4 sm:p-5 space-y-3">
                        {/* Title Row + Checkbox */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[var(--bg-elevated)] text-[var(--text-accent)] border border-[var(--border-subtle)] shrink-0 mt-0.5">
                              {item.code}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h5 className={`font-serif text-sm sm:text-base font-bold leading-snug ${isDone ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                                  {item.title}
                                </h5>
                                {item.isBackup && (
                                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                                    Backup
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            className={`p-1 rounded-full transition-all cursor-pointer shrink-0 ${
                              isDone
                                ? 'bg-[var(--accent-primary)] text-white'
                                : 'text-[var(--text-muted)] hover:text-[var(--accent-primary)]'
                            }`}
                            title={isDone ? 'Mark as not studied' : 'Mark as studied'}
                          >
                            {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                          </button>
                        </div>

                        {/* Plain-English Explanation */}
                        {item.simpleExplain && (
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-3 border-l-2 border-[var(--accent-primary)]/50">
                            {item.simpleExplain}
                          </p>
                        )}

                        {/* Universal Step-by-Step Playbook (works on ANY question of this type) */}
                        {item.howToSolve && item.howToSolve.length > 0 && (
                          <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-default)] space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                              <Compass size={12} className="shrink-0" />
                              <span>How to Solve ANY Question Like This</span>
                            </div>
                            <ol className="space-y-2">
                              {item.howToSolve.map((step, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]/95 leading-relaxed"
                                >
                                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[10px] font-mono font-bold text-[var(--accent-primary)] shrink-0 mt-0.5">
                                    {sIdx + 1}
                                  </span>
                                  <span className="flex-1">{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {/* General Equations / Formulas Box */}
                        {item.equations && item.equations.length > 0 && (
                          <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-subtle)] space-y-1.5">
                            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                              General Equations &amp; Templates
                            </span>
                            <div className="space-y-1.5">
                              {item.equations.map((eq, idx) => (
                                <div
                                  key={idx}
                                  className="font-mono text-xs sm:text-[13px] text-[var(--text-primary)] leading-relaxed break-words"
                                >
                                  {eq}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Exam Points */}
                        {item.points && item.points.length > 0 && (
                          <ul className="space-y-1.5 pl-1">
                            {item.points.map((pt, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2" />
                                <span className="flex-1 text-[var(--text-primary)]/90">{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Quick Example Callout */}
                        {item.example && (
                          <div className="p-3 rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                            <span className="font-mono font-bold text-[var(--text-accent)] mr-1.5">Example:</span>
                            <span>{item.example}</span>
                          </div>
                        )}

                        {/* Practice Block: Sample Question + Past Paper PYQs to Solve */}
                        {(item.sampleQuestion || (item.pyqs && item.pyqs.length > 0)) && (
                          <div className="pt-2 space-y-2.5">
                            {item.sampleQuestion && (
                              <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-default)] space-y-2">
                                <div className="flex items-center justify-between gap-2 flex-wrap">
                                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                                    <PenLine size={12} className="shrink-0" />
                                    <span>Sample Question ({item.code})</span>
                                  </span>
                                  {item.sampleQuestion.marks && (
                                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                                      {item.sampleQuestion.marks}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                                  {item.sampleQuestion.prompt}
                                </p>
                                <details className="group">
                                  <summary className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--accent-primary)] cursor-pointer select-none list-none hover:underline">
                                    <span className="group-open:hidden">Show Answer</span>
                                    <span className="hidden group-open:inline">Hide Answer</span>
                                  </summary>
                                  <div className="mt-2 p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                                    {item.sampleQuestion.answer}
                                  </div>
                                </details>
                              </div>
                            )}

                            {item.pyqs && item.pyqs.length > 0 && (
                              <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-2.5">
                                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                  <FileQuestion size={12} className="text-[var(--accent-primary)] shrink-0" />
                                  <span>PYQs to Practice ({item.pyqs.length})</span>
                                </div>
                                <div className="space-y-2.5 divide-y divide-[var(--border-subtle)]">
                                  {item.pyqs.map((pyq, pIdx) => (
                                    <div key={pIdx} className={pIdx > 0 ? 'pt-2.5 space-y-1.5' : 'space-y-1.5'}>
                                      <div className="flex items-start justify-between gap-2">
                                        <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed flex-1">
                                          {pyq.prompt}
                                        </p>
                                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-accent)] border border-[var(--border-subtle)] shrink-0 mt-0.5">
                                          {pyq.year}
                                        </span>
                                      </div>
                                      <details className="group">
                                        <summary className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--text-accent)] cursor-pointer select-none list-none hover:underline">
                                          <span className="group-open:hidden">Check Solution</span>
                                          <span className="hidden group-open:inline">Hide Solution</span>
                                        </summary>
                                        <div className="mt-1.5 p-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                                          {pyq.answer}
                                        </div>
                                      </details>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Must-Know MCQ Traps Section */}
      {showMcqs && (
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Must-Know MCQ &amp; Assertion–Reason Traps
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                10 classic 1-mark tricks and the simple reason behind each one.
              </p>
            </div>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-accent)] border border-[var(--border-subtle)]">
              Section A • 1 Mark
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CHEMISTRY_MCQ_TRAPS.map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-2 shadow-2xs"
              >
                <div className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono font-bold text-[var(--accent-primary)] shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <p className="font-serif text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {item.trap}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed pl-8">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-[var(--text-accent)] mr-1">
                    <AlertCircle size={11} />
                    Why:
                  </span>
                  {item.why}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
