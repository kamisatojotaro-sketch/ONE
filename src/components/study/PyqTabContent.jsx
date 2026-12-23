import { useState, useMemo, useEffect } from 'react';
import { ChevronDown, ChevronUp, Award, Filter, Sparkles, RotateCw, BookOpen, CheckCircle2, Copy, Check } from 'lucide-react';
import { getGeneratedPYQs } from '../../data/questionEngine';
import { NCERT_SYLLABUS } from '../../data/ncertSyllabus';
import { formatMathString } from './FormulaCard';
import CustomSelect from '../shared/CustomSelect';

export default function PyqTabContent({
  selectedSubject,
  selectedChapter,
  selectedSubchapter,
  onSelectChapter
}) {
  const [seed, setSeed] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [chapterFilter, setChapterFilter] = useState(selectedChapter || 'ALL');
  const [subchapterFilter, setSubchapterFilter] = useState(selectedSubchapter || 'ALL');
  const [marksFilter, setMarksFilter] = useState('ALL'); // 'ALL' | '1' | '2' | '3' | '4' | '5'

  // Sync when selectedChapter or selectedSubchapter changes from parent
  useEffect(() => {
    if (selectedChapter) {
      setChapterFilter(selectedChapter);
    } else {
      setChapterFilter('ALL');
    }
    setSubchapterFilter(selectedSubchapter || 'ALL');
    setExpandedId(null);
  }, [selectedChapter, selectedSubchapter]);

  // Extract chapters for this subject
  const subject = NCERT_SYLLABUS[selectedSubject];
  const availableChapters = useMemo(() => {
    if (!subject) return [];
    const list = [];
    subject.volumes.forEach(vol => {
      vol.chapters.forEach(ch => {
        list.push({ id: ch.id, title: `Ch ${ch.number}: ${ch.title}` });
      });
    });
    return list;
  }, [subject]);

  // Extract subchapters when a specific chapter is selected
  const availableSubchapters = useMemo(() => {
    if (!subject || chapterFilter === 'ALL') return [];
    for (const vol of subject.volumes) {
      const ch = vol.chapters.find(c => c.id === chapterFilter);
      if (ch && ch.subchapters) return ch.subchapters;
    }
    return [];
  }, [subject, chapterFilter]);

  // Fetch PYQs dynamically from engine with strict scoping & marks filter
  const pyqs = useMemo(() => {
    const chId = chapterFilter === 'ALL' ? null : chapterFilter;
    const subId = subchapterFilter === 'ALL' ? null : subchapterFilter;
    return getGeneratedPYQs(selectedSubject, chId, subId, 25, seed, marksFilter);
  }, [selectedSubject, chapterFilter, subchapterFilter, seed, marksFilter]);

  const [copiedId, setCopiedId] = useState(null);

  const handleCopyAnswer = (text, id) => {
    if (!text) return;
    const plain = text.replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
    navigator.clipboard.writeText(plain).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }).catch(() => {});
  };

  const handleRefresh = () => {
    setSeed(prev => prev + 1);
    setExpandedId(null);
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 p-4 sm:p-6 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-default)]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[11px] font-mono text-[var(--accent-primary)] font-semibold uppercase tracking-wider mb-1.5 border border-[var(--border-subtle)]">
            <Sparkles size={11} />
            <span>CBSE 2022–26 & SQP 2026-27 Board Bank</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Award size={20} className="text-[var(--accent-primary)] shrink-0" />
            Previous Year Questions (PYQs)
          </h3>
          <p className="font-sans text-xs text-[var(--text-secondary)] mt-1">
            {chapterFilter === 'ALL'
              ? 'Displaying handpicked board exam questions across all syllabus chapters.'
              : subchapterFilter === 'ALL'
              ? `Scoped specifically to ${availableChapters.find(c => c.id === chapterFilter)?.title || 'this chapter'}.`
              : `Curated exclusively for subchapter: ${availableSubchapters.find(s => s.id === subchapterFilter)?.title || subchapterFilter}.`}
          </p>
        </div>

        {/* Filter & Refresh Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Chapter Filter Selector */}
          <div className="flex items-center gap-1.5">
            <Filter size={13} className="text-[var(--text-muted)] shrink-0" />
            <div className="relative w-full sm:w-52">
              <CustomSelect
                value={chapterFilter}
                onChange={(e) => {
                  const val = e.target.value;
                  setChapterFilter(val);
                  setSubchapterFilter('ALL');
                  setExpandedId(null);
                  if (onSelectChapter && val !== 'ALL') {
                    onSelectChapter(val);
                  }
                }}
                className="w-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] px-3 py-1.5 rounded-xl font-medium text-xs hover:border-[var(--accent-primary)] shadow-xs"
              >
                <option value="ALL">All Syllabus Chapters</option>
                {availableChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.title}
                  </option>
                ))}
              </CustomSelect>
            </div>
          </div>

          {/* Subchapter Filter Selector */}
          {chapterFilter !== 'ALL' && availableSubchapters.length > 0 && (
            <div className="relative w-full sm:w-56">
              <CustomSelect
                value={subchapterFilter}
                onChange={(e) => {
                  setSubchapterFilter(e.target.value);
                  setExpandedId(null);
                }}
                className="w-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] px-3 py-1.5 rounded-xl font-medium text-xs hover:border-[var(--accent-primary)] shadow-xs"
              >
                <option value="ALL">All Subchapters in Ch</option>
                {availableSubchapters.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.title}
                  </option>
                ))}
              </CustomSelect>
            </div>
          )}

          <button
            onClick={handleRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-default)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shadow-xs"
            title="Load different questions from 1000+ pool"
          >
            <RotateCw size={13} />
            Refresh
          </button>
        </div>
      </div>

      {/* Marks Filter & Scope Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 sm:px-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ALL', label: 'All Marks' },
            { id: '1', label: '1M' },
            { id: '2', label: '2M' },
            { id: '3', label: '3M' },
            { id: '4', label: '4M Case Study' },
            { id: '5', label: '5M' }
          ].map(mk => (
            <button
              key={mk.id}
              type="button"
              onClick={() => {
                setMarksFilter(mk.id);
                setExpandedId(null);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                marksFilter === mk.id
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-2xs'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {mk.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-[var(--text-muted)] font-mono">
          Showing {pyqs.length} Board Qs ({chapterFilter === 'ALL' ? 'All Chapters' : 'Active Chapter'})
        </span>
      </div>

      {/* Question Cards List */}
      <div className="space-y-3 sm:space-y-4">
        {pyqs.map((item, idx) => {
          const isExpanded = expandedId === item.id || (idx === 0 && expandedId === null);

          return (
            <div
              key={item.id || idx}
              className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-4 sm:p-6 transition-all shadow-sm hover:border-[var(--border-default)]"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span className="inline-block text-[11px] sm:text-xs font-mono font-bold text-[var(--text-accent)] bg-[var(--badge-recommended-bg)]/10 border border-[var(--badge-recommended-bg)]/20 px-2.5 py-0.5 rounded-full">
                      {item.year || 'CBSE Board Standard'}
                    </span>
                    {item.chapterName && (
                      <span className="inline-block text-[10px] sm:text-[11px] font-mono text-[var(--text-secondary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-md">
                        {item.chapterName}
                      </span>
                    )}
                  </div>
                  <p 
                    className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: formatMathString(item.question) }}
                  />
                </div>

                <button
                  onClick={() => setExpandedId(isExpanded ? 'NONE' : item.id)}
                  className="p-1.5 sm:p-2 rounded-xl border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors shrink-0 cursor-pointer shadow-xs"
                  title={isExpanded ? "Hide answer" : "View verified model answer"}
                >
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-[var(--border-subtle)] space-y-2.5 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                      Verified Board Model Answer:
                    </span>
                    <button
                      onClick={() => handleCopyAnswer(item.solution, item.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-default)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                      title="Copy model answer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={12} className="text-emerald-500 shrink-0" />
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} className="shrink-0" />
                          <span>Copy Answer</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div 
                    className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap bg-[var(--bg-elevated)] p-3.5 sm:p-4 rounded-xl border border-[var(--border-subtle)] break-words"
                    dangerouslySetInnerHTML={{ __html: formatMathString(item.solution) }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
