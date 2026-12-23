import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ArrowLeft, ArrowRight, Play, RotateCw, CheckCircle2, XCircle,
  Copy, Check, Eye, EyeOff, Clock
} from 'lucide-react';
import { getTestMakerMCQs, getTestMakerPYQs } from '../../data/questionEngine';
import { getSubjectSyllabus } from '../../data/ncertSyllabus';
import { formatMathString } from './FormulaCard';

const STYLE_OPTIONS = [
  { id: 'ALL', label: 'All' },
  { id: 'conceptual', label: 'Conceptual' },
  { id: 'numerical', label: 'Numerical' },
  { id: 'assertion', label: 'A-R' },
];

const DIFF_OPTIONS = [
  { id: 'ALL', label: 'All' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Med' },
  { id: 'hard', label: 'Hard' },
];

const MARKS_OPTIONS = [
  { id: 'ALL', label: 'All Marks' },
  { id: '2', label: '2M' },
  { id: '3', label: '3M' },
  { id: '4', label: '4M Case Study' },
  { id: '5', label: '5M' },
];

export default function CleanTestMaker({ selectedSubject, onBackToNotes }) {
  const subject = getSubjectSyllabus(selectedSubject, true);
  const fullSubject = getSubjectSyllabus(selectedSubject, false);

  // Merge available chapters using canonical IDs so questionEngine subtopic lookup matches cleanly.
  const chapters = useMemo(() => {
    const src = fullSubject || subject;
    if (!src) return [];
    const list = [];
    src.volumes.forEach((vol) => {
      vol.chapters.forEach((ch) => {
        if (ch.available !== false) list.push(ch);
      });
    });
    return list;
  }, [fullSubject, subject]);

  const [selectedChapterIds, setSelectedChapterIds] = useState([]);
  const [mode, setMode] = useState('MCQ'); // 'MCQ' | 'PYQ'
  const [count, setCount] = useState(15);
  const [styleFilter, setStyleFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');
  const [marksFilter, setMarksFilter] = useState('ALL');
  const [includeExtraPrompts, setIncludeExtraPrompts] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState(true);
  const [seed, setSeed] = useState(1);

  // Session state
  const [stage, setStage] = useState('SETUP'); // 'SETUP' | 'ACTIVE' | 'DONE'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerOn, setTimerOn] = useState(false);
  const [revealedIds, setRevealedIds] = useState(() => new Set());
  const [copied, setCopied] = useState(false);

  // Default to first chapter on subject change
  useEffect(() => {
    if (chapters.length > 0) {
      setSelectedChapterIds((prev) => {
        const valid = prev.filter((id) => chapters.some((c) => c.id === id));
        return valid.length > 0 ? valid : [chapters[0].id];
      });
    } else {
      setSelectedChapterIds([]);
    }
    setStage('SETUP');
    setAnswers({});
    setCurrentIdx(0);
  }, [selectedSubject, chapters]);

  // Subtle stopwatch when quiz is active
  useEffect(() => {
    if (stage !== 'ACTIVE' || !timerOn) return undefined;
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [stage, timerOn]);

  const selectedSubtopicIds = useMemo(() => {
    const ids = [];
    chapters.forEach((ch) => {
      if (selectedChapterIds.includes(ch.id)) {
        (ch.subchapters || []).forEach((s) => ids.push(s.id));
      }
    });
    return ids;
  }, [chapters, selectedChapterIds]);

  const mcqs = useMemo(() => {
    if (selectedSubtopicIds.length === 0) return [];
    return getTestMakerMCQs(
      selectedSubject,
      selectedSubtopicIds,
      count,
      seed,
      difficultyFilter,
      styleFilter
    );
  }, [selectedSubject, selectedSubtopicIds, count, seed, difficultyFilter, styleFilter]);

  const rawPyqs = useMemo(() => {
    if (selectedSubtopicIds.length === 0) return [];
    return getTestMakerPYQs(
      selectedSubject,
      selectedSubtopicIds,
      selectedChapterIds.length > 1 ? 50 : 25,
      seed,
      marksFilter
    );
  }, [selectedSubject, selectedSubtopicIds, selectedChapterIds.length, seed, marksFilter]);

  // Default to real curated CBSE/Sahodaya PYQs (hide auto-synthesized note prompts unless toggled on).
  const pyqs = useMemo(() => {
    if (includeExtraPrompts) return rawPyqs;
    return rawPyqs.filter((p) => !String(p.id || '').startsWith('synth-pyq-'));
  }, [rawPyqs, includeExtraPrompts]);

  const synthHiddenCount = rawPyqs.length - rawPyqs.filter((p) => !String(p.id || '').startsWith('synth-pyq-')).length;

  const toggleChapter = (id) => {
    setSelectedChapterIds((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  };

  const handleStart = () => {
    if (mcqs.length === 0) return;
    setAnswers({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setTimerOn(true);
    setStage('ACTIVE');
  };

  const handleFinish = () => {
    setTimerOn(false);
    setStage('DONE');
  };

  const handleNewSet = () => {
    setSeed((s) => s + 1);
    setAnswers({});
    setCurrentIdx(0);
    setElapsedSec(0);
    setTimerOn(true);
    setStage('ACTIVE');
  };

  // Keyboard shortcuts in active quiz
  useEffect(() => {
    if (stage !== 'ACTIVE') return undefined;
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const q = mcqs[currentIdx];
      if (!q) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(mcqs.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.options?.[idx]) setAnswers((prev) => ({ ...prev, [q.id]: idx }));
      } else if (['a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(e.key)) {
        const idx = e.key.toUpperCase().charCodeAt(0) - 65;
        if (q.options?.[idx]) setAnswers((prev) => ({ ...prev, [q.id]: idx }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, currentIdx, mcqs]);

  const handleCopy = useCallback(() => {
    const chNames = chapters
      .filter((c) => selectedChapterIds.includes(c.id))
      .map((c) => `Ch ${c.number}`)
      .join(', ');
    let text = `${subject?.name || selectedSubject} Practice (${chNames})\n\n`;
    if (mode === 'MCQ') {
      mcqs.forEach((q, i) => {
        text += `Q${i + 1}. ${q.question}\n`;
        q.options.forEach((opt, oi) => {
          text += `  (${String.fromCharCode(65 + oi)}) ${opt}\n`;
        });
        text += '\n';
      });
      text += 'Answer Key: ' + mcqs.map((q, i) => `${i + 1}:${String.fromCharCode(65 + q.correct)}`).join('  ');
    } else {
      pyqs.forEach((p, i) => {
        text += `Q${i + 1}. [${p.year || p.marks}]\n${p.question}\n\nAnswer:\n${p.solution}\n\n`;
      });
    }
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  }, [chapters, selectedChapterIds, subject, selectedSubject, mode, mcqs, pyqs]);

  const score = useMemo(() => {
    let correct = 0;
    let answered = 0;
    const missed = [];
    mcqs.forEach((q, idx) => {
      const pick = answers[q.id];
      if (pick !== undefined) {
        answered++;
        if (pick === q.correct) correct++;
        else missed.push({ q, idx, pick });
      } else {
        missed.push({ q, idx, pick: undefined });
      }
    });
    const pct = mcqs.length > 0 ? Math.round((correct / mcqs.length) * 100) : 0;
    return { correct, answered, total: mcqs.length, pct, missed };
  }, [mcqs, answers]);

  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const allRevealed = pyqs.length > 0 && pyqs.every((p) => revealedIds.has(p.id));

  const toggleReveal = (id) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      {/* Minimal Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] pb-4">
        <div className="flex items-center gap-3 min-w-0">
          {onBackToNotes && (
            <button
              type="button"
              onClick={onBackToNotes}
              className="p-2 rounded-xl border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer shrink-0"
              title="Back to notes"
            >
              <ArrowLeft size={16} />
            </button>
          )}
          <div className="min-w-0">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              Test Maker
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              {subject?.name || selectedSubject} · pick chapters and practice calmly
            </p>
          </div>
        </div>

        {/* Mode Toggle */}
        {stage === 'SETUP' && (
          <div className="flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)]">
            {['MCQ', 'PYQ'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  mode === m
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m === 'MCQ' ? 'MCQs' : 'PYQs'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ========================= STAGE 1: SETUP ========================= */}
      {stage === 'SETUP' && (
        <div className="space-y-6">
          {/* Step 1: Chapters */}
          <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Chapters ({selectedChapterIds.length}/{chapters.length})
              </span>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds(chapters.map((c) => c.id))}
                  className="text-[var(--accent-primary)] hover:underline cursor-pointer"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => chapters[0] && setSelectedChapterIds([chapters[0].id])}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {chapters.map((ch) => {
                const active = selectedChapterIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChapter(ch.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--accent-primary)]/60'
                    }`}
                  >
                    Ch {ch.number}: {ch.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Clean Controls */}
          {mode === 'MCQ' ? (
            <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1.55fr_1fr] gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] block">
                    Questions
                  </span>
                  <div className="flex gap-1.5">
                    {[10, 15, 20, 30].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCount(n)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer transition-colors ${
                          count === n
                            ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-default)]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] block">
                    Style
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {STYLE_OPTIONS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setStyleFilter(st.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                          styleFilter === st.id
                            ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-default)]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] block">
                    Difficulty
                  </span>
                  <div className="flex gap-1.5">
                    {DIFF_OPTIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDifficultyFilter(d.id)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                          difficultyFilter === d.id
                            ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-default)]'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={instantFeedback}
                    onChange={(e) => setInstantFeedback(e.target.checked)}
                    className="accent-[var(--accent-primary)]"
                  />
                  Show answer right away
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={mcqs.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-default)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-40"
                  >
                    {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handleStart}
                    disabled={mcqs.length === 0}
                    className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <Play size={14} fill="currentColor" />
                    Start ({mcqs.length} Qs)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* PYQs Mode (Clean: shows real CBSE / Sahodaya PYQs by default) */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)]">
                <div className="flex flex-wrap gap-1.5">
                  {MARKS_OPTIONS.map((mk) => (
                    <button
                      key={mk.id}
                      type="button"
                      onClick={() => setMarksFilter(mk.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                        marksFilter === mk.id
                          ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                          : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-default)]'
                      }`}
                    >
                      {mk.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds(allRevealed ? new Set() : new Set(pyqs.map((p) => p.id)))
                    }
                    disabled={pyqs.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-40"
                  >
                    {allRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                    {allRevealed ? 'Hide Answers' : 'Show Answers'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={pyqs.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-default)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer disabled:opacity-40"
                  >
                    {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {synthHiddenCount > 0 && (
                <label className="flex items-center gap-2 px-1 text-xs text-[var(--text-muted)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeExtraPrompts}
                    onChange={(e) => setIncludeExtraPrompts(e.target.checked)}
                    className="accent-[var(--accent-primary)]"
                  />
                  Include {synthHiddenCount} extra note-generated practice {synthHiddenCount === 1 ? 'prompt' : 'prompts'}
                </label>
              )}

              {pyqs.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-sm text-[var(--text-muted)] font-serif italic">
                  No real PYQs match this marks filter for the selected chapters.
                </div>
              ) : (
                <div className="space-y-3">
                  {pyqs.map((pyq, i) => {
                    const isOpen = revealedIds.has(pyq.id);
                    return (
                      <div
                        key={pyq.id}
                        className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                          <span>Q{i + 1} · {pyq.year || pyq.marks}</span>
                          <span>{pyq.chapterName}</span>
                        </div>
                        <p
                          className="font-serif text-base font-semibold text-[var(--text-primary)] leading-relaxed whitespace-pre-line"
                          dangerouslySetInnerHTML={{ __html: formatMathString(pyq.question) }}
                        />
                        <button
                          type="button"
                          onClick={() => toggleReveal(pyq.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
                        >
                          {isOpen ? <EyeOff size={13} /> : <Eye size={13} />}
                          {isOpen ? 'Hide Answer' : 'Show Answer'}
                        </button>
                        {isOpen && (
                          <div
                            className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] whitespace-pre-wrap leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: formatMathString(pyq.solution) }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ========================= STAGE 2: ACTIVE QUIZ ========================= */}
      {stage === 'ACTIVE' && mcqs[currentIdx] && (
        <div className="space-y-5">
          {/* Progress row */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
              <span>Question {currentIdx + 1} of {mcqs.length}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTimerOn((v) => !v)}
                  className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Clock size={12} /> {fmtTime(elapsedSec)}
                </button>
                <button
                  type="button"
                  onClick={() => setStage('SETUP')}
                  className="hover:text-[var(--text-primary)] underline cursor-pointer"
                >
                  Exit
                </button>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--border-default)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent-primary)] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / mcqs.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          {(() => {
            const q = mcqs[currentIdx];
            const picked = answers[q.id];
            const answered = picked !== undefined;

            return (
              <div className="p-5 sm:p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                  <span>{q.chapterName}</span>
                  {q.year && (
                    <span className="px-2 py-0.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                      {q.year}
                    </span>
                  )}
                </div>

                <div
                  className="font-serif text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: formatMathString(q.question) }}
                />

                <div className="space-y-2.5">
                  {q.options.map((opt, i) => {
                    const isPicked = picked === i;
                    const isRight = i === q.correct;
                    let cls = 'bg-[var(--bg-base)] border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]';
                    if (instantFeedback && answered) {
                      if (isRight) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-semibold';
                      else if (isPicked) cls = 'bg-red-500/15 border-red-500 text-red-700 dark:text-red-300';
                      else cls = 'bg-[var(--bg-base)] border-[var(--border-subtle)] opacity-60';
                    } else if (isPicked) {
                      cls = 'bg-[var(--accent-primary)]/15 border-[var(--accent-primary)] font-semibold';
                    }

                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                        className={`w-full p-3.5 rounded-xl border text-left text-sm flex items-start gap-3 transition-colors cursor-pointer ${cls}`}
                      >
                        <span className="font-mono text-xs font-bold text-[var(--accent-primary)] mt-0.5 shrink-0">
                          {String.fromCharCode(65 + i)}.
                        </span>
                        <span
                          className="flex-1 leading-relaxed break-words"
                          dangerouslySetInnerHTML={{ __html: formatMathString(opt) }}
                        />
                        {instantFeedback && answered && isRight && <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />}
                        {instantFeedback && answered && isPicked && !isRight && <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {instantFeedback && answered && q.explanation && (
                  <div className="p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--accent-primary)] mr-1">Explanation:</span>
                    <span dangerouslySetInnerHTML={{ __html: formatMathString(q.explanation) }} />
                  </div>
                )}
              </div>
            );
          })()}

          {/* Navigation row */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-default)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft size={14} /> Prev
            </button>

            <span className="hidden sm:inline text-[11px] font-mono text-[var(--text-muted)]">
              1–4 / A–D to answer · ← → to move
            </span>

            {currentIdx < mcqs.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(mcqs.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 cursor-pointer"
              >
                Next <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 cursor-pointer"
              >
                Finish Test
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================= STAGE 3: DONE ========================= */}
      {stage === 'DONE' && (
        <div className="space-y-6">
          <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-center space-y-3">
            <div className="font-mono text-4xl sm:text-5xl font-bold text-[var(--accent-primary)]">
              {score.correct} / {score.total}
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {score.pct}% accuracy · {fmtTime(elapsedSec)} elapsed · {score.answered} answered
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
              <button
                type="button"
                onClick={handleNewSet}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 cursor-pointer"
              >
                <RotateCw size={14} /> New Set
              </button>
              <button
                type="button"
                onClick={() => setStage('SETUP')}
                className="px-5 py-2 rounded-full border border-[var(--border-default)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Back to Setup
              </button>
            </div>
          </div>

          {score.missed.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Review ({score.missed.length})
              </h3>
              {score.missed.map(({ q, idx, pick }) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-2 text-sm"
                >
                  <p
                    className="font-serif font-semibold text-[var(--text-primary)] whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: formatMathString(`Q${idx + 1}. ${q.question}`) }}
                  />
                  <div className="text-xs flex flex-wrap gap-3">
                    {pick !== undefined ? (
                      <span className="text-red-500">Your answer: ({String.fromCharCode(65 + pick)}) {q.options[pick]}</span>
                    ) : (
                      <span className="text-[var(--text-muted)]">Skipped</span>
                    )}
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Correct: ({String.fromCharCode(65 + q.correct)}) {q.options[q.correct]}
                    </span>
                  </div>
                  {q.explanation && (
                    <p
                      className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1"
                      dangerouslySetInnerHTML={{ __html: formatMathString(q.explanation) }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
