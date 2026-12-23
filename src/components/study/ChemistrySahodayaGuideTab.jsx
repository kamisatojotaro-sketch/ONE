import { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  ArrowLeft,
  AlertCircle,
  Filter,
  FileQuestion,
  PenLine,
  Compass,
  FileDown,
  X,
  SlidersHorizontal,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { CHEMISTRY_SAHODAYA_SECTIONS, CHEMISTRY_MCQ_TRAPS } from '../../data/chemistrySahodayaGuideData';
import { VisualEquationsList, ChemistryItemVisualDiagram } from './ChemistrySahodayaVisuals';
import { KeywordText, ComparisonTable, KeywordDisclaimerBar, KEYWORD_DISCLAIMER, GuideSearchBar, matchesGuideSearch } from './KeywordText';

const STORAGE_KEY = 'chem-sahodaya-guide-completed-v1';

const CHEMISTRY_CHAPTER_INDEX = [
  { id: 'chem-ch-1', num: 1, name: 'Solutions' },
  { id: 'chem-ch-2', num: 2, name: 'Electrochemistry' },
  { id: 'chem-ch-3', num: 3, name: 'Chemical Kinetics' },
  { id: 'chem-ch-4', num: 4, name: 'd- and f-Block Elements' },
  { id: 'chem-ch-5', num: 5, name: 'Coordination Compounds' },
  { id: 'chem-ch-6', num: 6, name: 'Haloalkanes & Haloarenes' },
  { id: 'chem-ch-7', num: 7, name: 'Alcohols, Phenols & Ethers' },
  { id: 'chem-ch-8', num: 8, name: 'Aldehydes, Ketones & Carboxylic Acids' },
  { id: 'chem-ch-9', num: 9, name: 'Amines' },
  { id: 'chem-ch-10', num: 10, name: 'Biomolecules' }
];

const PDF_SECTION_OPTIONS = [
  { id: '5m', label: '5-Mark Questions (Section E)' },
  { id: '4m', label: '4-Mark Case Studies (Section D)' },
  { id: '3m', label: '3-Mark Short Answers (Section C)' },
  { id: '2m', label: '2-Mark Very Short Answers (Section B)' },
  { id: 'mcq', label: 'Must-Know MCQ Traps (10)' }
];

export default function ChemistrySahodayaGuideTab({ onJumpToChapter, onBackToNotes }) {
  const [activeSection, setActiveSection] = useState('ALL'); // 'ALL' | '5m' | '4m' | '3m' | '2m' | 'mcq'
  const [showBackups, setShowBackups] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedChapters, setExpandedChapters] = useState({});
  const toggleChapterOpen = (chKey) => {
    setExpandedChapters((prev) => ({ ...prev, [chKey]: !prev[chKey] }));
  };
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // PDF Builder Modal & Print Engine State
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfPickMode, setPdfPickMode] = useState('SECTIONS'); // 'SECTIONS' | 'CHAPTERS'
  const [selectedPdfSections, setSelectedPdfSections] = useState(['5m']);
  const [selectedPdfChapters, setSelectedPdfChapters] = useState(['chem-ch-8', 'chem-ch-2', 'chem-ch-5']);
  const [pdfIncludeBackups, setPdfIncludeBackups] = useState(true);
  const [pdfIncludeAnswers, setPdfIncludeAnswers] = useState(true);
  const [pdfJob, setPdfJob] = useState(null); // { title, blocks, includeMcqs, includeAnswers }
  const pdfContainerRef = useRef(null);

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
            items: ch.items
              .filter((it) => showBackups || !it.isBackup)
              .filter((it) => matchesGuideSearch(it, ch.chapterName, searchQuery))
          }))
          .filter((ch) => ch.items.length > 0)
      }))
      .filter((sec) => sec.chapters.length > 0);
  }, [activeSection, showBackups, searchQuery]);

  const filteredMcqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CHEMISTRY_MCQ_TRAPS;
    return CHEMISTRY_MCQ_TRAPS.filter((m) => `${m.trap} ${m.why}`.toLowerCase().includes(q));
  }, [searchQuery]);

  const showMcqs = (activeSection === 'ALL' || activeSection === 'mcq') && filteredMcqs.length > 0;
  const allChapterKeys = useMemo(
    () =>
      visibleSections.flatMap((sec) =>
        sec.chapters.map((ch) => `${sec.id}-${ch.chapterId}-${ch.num}`)
      ),
    [visibleSections]
  );
  const allExpanded = allChapterKeys.length > 0 && allChapterKeys.every((k) => expandedChapters[k]);
  const toggleAllChapters = () => {
    if (allExpanded) {
      setExpandedChapters({});
    } else {
      const next = {};
      allChapterKeys.forEach((k) => { next[k] = true; });
      setExpandedChapters(next);
    }
  };

  // Build printable blocks either by Section order or by Chapter order
  const launchPdfPrint = ({ mode, sectionIds = [], chapterIds = [], includeBackups = true, includeAnswers = true, title }) => {
    const blocks = [];
    let includeMcqs = false;

    if (mode === 'SECTIONS') {
      sectionIds.forEach((secId) => {
        if (secId === 'mcq') {
          includeMcqs = true;
          return;
        }
        const sec = CHEMISTRY_SAHODAYA_SECTIONS.find((s) => s.id === secId);
        if (!sec) return;
        const chapters = sec.chapters
          .filter((ch) => includeBackups || !ch.isBackup)
          .map((ch) => ({
            ...ch,
            items: ch.items.filter((it) => includeBackups || !it.isBackup)
          }))
          .filter((ch) => ch.items.length > 0);
        if (chapters.length > 0) {
          blocks.push({ heading: sec.fullTitle, badge: sec.label, chapters });
        }
      });
    } else {
      // Group cleanly by each selected Chapter in user's exact selection order
      chapterIds.forEach((chId) => {
        const meta = CHEMISTRY_CHAPTER_INDEX.find((c) => c.id === chId);
        if (!meta) return;
        const matchedItems = [];
        CHEMISTRY_SAHODAYA_SECTIONS.forEach((sec) => {
          sec.chapters
            .filter((ch) => ch.chapterId === chId && (includeBackups || !ch.isBackup))
            .forEach((ch) => {
              ch.items
                .filter((it) => includeBackups || !it.isBackup)
                .forEach((it) => {
                  matchedItems.push({ ...it, markTag: sec.label });
                });
            });
        });
        if (matchedItems.length > 0) {
          blocks.push({
            heading: `Chapter ${meta.num}: ${meta.name}`,
            badge: `${matchedItems.length} High-Yield Topics`,
            chapters: [
              {
                num: String(meta.num),
                chapterId: chId,
                chapterName: `Ch ${meta.num}: ${meta.name} (All Mark Slots)`,
                isBackup: false,
                items: matchedItems
              }
            ]
          });
        }
      });
    }

    if (blocks.length === 0 && !includeMcqs) return;
    setPdfJob({ title, blocks, includeMcqs, includeAnswers });
  };

  // Trigger clean A4 iframe print once hidden printable DOM mounts
  useEffect(() => {
    if (!pdfJob || !pdfContainerRef.current) return;

    const timer = setTimeout(() => {
      const node = pdfContainerRef.current;
      if (!node) return;
      const htmlBody = node.innerHTML;

      const printHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${pdfJob.title}</title>
  <style>
    @page { size: A4 portrait; margin: 12mm 13mm 14mm 13mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1A2418;
      background: #FFFFFF;
      font-size: 11px;
      line-height: 1.45;
    }
    .pdf-header {
      border-bottom: 2px solid #556B45;
      padding-bottom: 8px;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .pdf-header h1 { margin: 0; font-size: 18px; font-family: Georgia, serif; color: #1A2418; }
    .pdf-header .meta { font-size: 10px; color: #556B45; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
    .pdf-section-title {
      margin: 16px 0 8px 0;
      padding: 5px 10px;
      background: #EFF3EB;
      border-left: 4px solid #556B45;
      font-family: Georgia, serif;
      font-size: 14px;
      font-weight: 700;
      color: #1A2418;
      page-break-after: avoid;
    }
    .pdf-chapter-card {
      border: 1px solid #D4DFC8;
      border-radius: 10px;
      margin-bottom: 12px;
      overflow: hidden;
    }
    .pdf-chapter-bar {
      background: #F6F8F3;
      padding: 6px 11px;
      border-bottom: 1px solid #D4DFC8;
      font-family: Georgia, serif;
      font-size: 12.5px;
      font-weight: 700;
      color: #1A2418;
      page-break-after: avoid;
    }
    .pdf-item {
      padding: 9px 11px;
      border-bottom: 1px solid #E5ECE0;
      break-inside: avoid;
    }
    .pdf-item:last-child { border-bottom: none; }
    .pdf-item-title {
      font-family: Georgia, serif;
      font-size: 12px;
      font-weight: 700;
      color: #1A2418;
      margin: 0 0 5px 0;
    }
    .pdf-code {
      display: inline-block;
      background: #EFF3EB;
      border: 1px solid #C8D6BA;
      color: #3F5432;
      font-family: monospace;
      font-size: 10px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 4px;
      margin-right: 6px;
    }
    .pdf-explain {
      margin: 0 0 6px 0;
      padding-left: 8px;
      border-left: 2px solid #7A916A;
      color: #374151;
      font-size: 10.5px;
    }
    .pdf-box {
      background: #F8FAF6;
      border: 1px solid #DCE5D4;
      border-radius: 7px;
      padding: 6px 8px;
      margin: 6px 0;
    }
    .pdf-box-label {
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #4A5D3F;
      margin-bottom: 4px;
      font-family: monospace;
    }
    .pdf-steps { margin: 0; padding-left: 16px; }
    .pdf-steps li { margin-bottom: 3px; font-size: 10.5px; color: #1F2937; }
    .kw-mark { background: #FEF08A; color: #1F2937; font-weight: 700; padding: 0 3px; border-radius: 3px; }
    .pdf-asked {
      font-size: 10.2px;
      color: #475569;
      background: #F6F8F3;
      border-left: 3px solid #6B7F5E;
      padding: 4px 8px;
      margin: 4px 0 6px 0;
      font-style: italic;
    }
    .pdf-comp-table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0;
      font-size: 10px;
    }
    .pdf-comp-table th, .pdf-comp-table td {
      border: 1px solid #94A3B8;
      padding: 5px 7px;
      vertical-align: top;
      text-align: left;
    }
    .pdf-comp-table th {
      background: #EFF3EB;
      font-weight: 700;
      text-align: center;
      color: #1A2418;
    }
    .pdf-comp-aspect { font-weight: 700; background: #F8FAF6; width: 22%; }
    .pdf-visual { margin: 6px 0; break-inside: avoid; }
    .pdf-visual > div { border: 1px solid #D4DFC8; border-radius: 8px; padding: 6px 8px; background: #FCFDFB; }
    .pdf-visual > div > div:first-child { display: flex; justify-content: space-between; align-items: center; font-size: 9px; font-weight: 700; color: #4A5D3F; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; font-family: monospace; }
    .pdf-visual svg { width: 100%; height: auto; max-height: 205px; display: block; }
    .pdf-eq-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      margin: 4px 0;
      font-family: monospace;
      font-size: 10px;
    }
    .pdf-pill {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      border-radius: 5px;
      padding: 2px 6px;
      color: #0F172A;
    }
    .pdf-pill-out {
      background: #EFF6EB;
      border-color: #7A916A;
      font-weight: 700;
    }
    .pdf-reagent {
      font-size: 9px;
      color: #3F5432;
      font-weight: 700;
      background: #EFF3EB;
      border: 1px solid #C8D6BA;
      border-radius: 4px;
      padding: 0 4px;
    }
    .pdf-qa {
      background: #FCFDFB;
      border: 1px dashed #B9C8AC;
      border-radius: 7px;
      padding: 6px 8px;
      margin-top: 6px;
      font-size: 10px;
    }
    .pdf-qa-ans {
      margin-top: 4px;
      padding: 4px 6px;
      background: #F4F7F1;
      border-radius: 5px;
      white-space: pre-line;
      color: #1F2937;
    }
    .pdf-mcq-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .pdf-mcq-card {
      border: 1px solid #D4DFC8;
      border-radius: 8px;
      padding: 7px 9px;
      background: #FCFDFB;
      break-inside: avoid;
    }
  </style>
</head>
<body>${htmlBody}</body>
</html>`;

      const prevIframe = document.getElementById('chem-sahodaya-pdf-iframe');
      if (prevIframe) prevIframe.remove();

      const iframe = document.createElement('iframe');
      iframe.id = 'chem-sahodaya-pdf-iframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document || iframe.contentDocument;
      if (!doc) {
        setPdfJob(null);
        return;
      }
      doc.open();
      doc.write(printHtml);
      doc.close();

      const prevTitle = document.title;
      document.title = pdfJob.title;
      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch {
          window.print();
        } finally {
          setTimeout(() => {
            document.title = prevTitle;
            setPdfJob(null);
          }, 900);
        }
      }, 150);
    }, 80);

    return () => clearTimeout(timer);
  }, [pdfJob]);

  const togglePdfSection = (id) => {
    setSelectedPdfSections((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const togglePdfChapter = (id) => {
    setSelectedPdfChapters((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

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
            {onBackToNotes && (
              <div className="mb-1.5">
                <button
                  type="button"
                  onClick={onBackToNotes}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={13} />
                  <span>Back to Chemistry Chapters</span>
                </button>
              </div>
            )}
            <div className="pt-0.5 pb-1">
              <GuideSearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search Chemistry chapters, topics..."
              />
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              5M, 4M Case Study, 3M, 2M &amp; MCQ Traps — Visual Playbooks
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Structured board answers with highlighted keywords, side-by-side comparison tables for differentiate questions, step-by-step methods for numericals &amp; identify problems, diagrams, and real PYQs.
            </p>
            <div className="pt-1">
              <KeywordDisclaimerBar compact />
            </div>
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

        {/* Compact 70-Mark Exam Blueprint Strip */}
        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span>Exam Blueprint (Chemistry 043)</span>
            <span className="text-[var(--accent-primary)] whitespace-nowrap">Total: 70 Marks • 33 Qs</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {[
              { sec: 'Sec A', detail: '12 MCQs + 4 A/R', marks: '16M' },
              { sec: 'Sec B', detail: '5 VSA (2M)', marks: '10M' },
              { sec: 'Sec C', detail: '7 SA (3M)', marks: '21M' },
              { sec: 'Sec D', detail: '2 Case Study', marks: '8M' },
              { sec: 'Sec E', detail: '3 Long Answer', marks: '15M' }
            ].map((b) => (
              <div
                key={b.sec}
                className="px-2.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-bold text-[var(--text-primary)]">{b.sec}</div>
                  <div className="text-[10px] text-[var(--text-muted)] truncate">{b.detail}</div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[var(--accent-primary)] shrink-0">
                  {b.marks}
                </span>
              </div>
            ))}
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

          <div className="flex items-center gap-2 shrink-0">
            {allChapterKeys.length > 0 && !searchQuery.trim() && (
              <button
                type="button"
                onClick={toggleAllChapters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
              >
                {allExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
              </button>
            )}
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
      </div>

      {/* Empty Search State */}
      {searchQuery.trim() && visibleSections.length === 0 && !showMcqs && (
        <div className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-center space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            No matching questions found for “{searchQuery}”.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--accent-primary)] text-white cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}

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
            {section.chapters.map((chapter) => {
              const chKey = `${section.id}-${chapter.chapterId}-${chapter.num}`;
              const isOpen = Boolean(searchQuery.trim()) || Boolean(expandedChapters[chKey]);
              return (
              <div
                key={chKey}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] overflow-hidden shadow-2xs"
              >
                {/* Chapter Header (Dropdown Barrier) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleChapterOpen(chKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleChapterOpen(chKey);
                    }
                  }}
                  aria-expanded={isOpen}
                  className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5 bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer select-none ${
                    isOpen ? 'border-b border-[var(--border-subtle)]' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 flex-wrap min-w-0">
                    <span className="text-[var(--accent-primary)] shrink-0">
                      {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-subtle)]">
                      {chapter.num}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {chapter.chapterName}
                    </h4>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                      {chapter.items.length} {chapter.items.length === 1 ? 'Q' : 'Qs'}
                    </span>
                    {chapter.isBackup && (
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-default)]">
                        Backup
                      </span>
                    )}
                  </div>

                  {onJumpToChapter && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToChapter(chapter.chapterId);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                    >
                      <BookOpen size={12} />
                      <span>Open Chapter Notes</span>
                      <ArrowUpRight size={12} />
                    </button>
                  )}
                </div>

                {/* Chapter Question Items */}
                {isOpen && (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {chapter.items.map((item) => {
                    const isDone = completedIds.includes(item.id);
                    return (
                      <div key={item.id} className="p-4 sm:p-5 space-y-3.5">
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

                        {/* Exact Board Phrasing ("How it will be asked") */}
                        {item.askedAs && (
                          <div className="px-3.5 py-2 rounded-lg bg-[var(--bg-elevated)]/65 border-l-3 border-[var(--accent-primary)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)] mr-2">
                              How it will be asked:
                            </span>
                            <span className="italic text-[var(--text-primary)]/95">“{item.askedAs}”</span>
                          </div>
                        )}

                        {/* Plain-English Explanation */}
                        {item.simpleExplain && (
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-3 border-l-2 border-[var(--accent-primary)]/50">
                            <KeywordText text={item.simpleExplain} />
                          </p>
                        )}

                        {/* Custom Visual Concept Diagram (SVG) */}
                        <ChemistryItemVisualDiagram itemId={item.id} />

                        {/* Clean Comparison Table for "Differentiate" questions */}
                        {item.comparisonTable && (
                          <div className="space-y-1.5">
                            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                              Comparison Table
                            </div>
                            <ComparisonTable table={item.comparisonTable} />
                          </div>
                        )}

                        {/* Point-wise Exam Answer (matched to marks) */}
                        {item.answerPoints && item.answerPoints.length > 0 && (
                          <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-default)] space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                                {item.answerLabel || `Answer (${item.answerPoints.length} Key Points)`}
                              </span>
                              {item.marksTag && (
                                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                                  {item.marksTag}
                                </span>
                              )}
                            </div>
                            <ol className="space-y-2">
                              {item.answerPoints.map((pt, pIdx) => (
                                <li
                                  key={pIdx}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]/95 leading-relaxed"
                                >
                                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[10px] font-mono font-bold text-[var(--accent-primary)] shrink-0 mt-0.5">
                                    {pIdx + 1}
                                  </span>
                                  <span className="flex-1">
                                    <KeywordText text={pt} />
                                  </span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {/* Universal Step-by-Step Playbook (Only for Identify / Solve ANY Numerical items) */}
                        {item.howToSolve && item.howToSolve.length > 0 && (
                          <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-default)] space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                              <Compass size={12} className="shrink-0" />
                              <span>{item.howToSolveLabel || 'How to Solve ANY Question Like This'}</span>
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
                                  <span className="flex-1">
                                    <KeywordText text={step} />
                                  </span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {/* Visual Equations, Reactions & Formulas */}
                        <VisualEquationsList equations={item.equations} />

                        {/* Exam Points */}
                        {item.points && item.points.length > 0 && (
                          <ul className="space-y-1.5 pl-1">
                            {item.points.map((pt, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2" />
                                <span className="flex-1 text-[var(--text-primary)]/90">
                                  <KeywordText text={pt} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Practice Block: Sample Question + Past Paper PYQs to Solve */}
                        {(item.sampleQuestion || (item.pyqs && item.pyqs.length > 0)) && (
                          <div className="pt-1 space-y-2.5">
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
                                    <KeywordText text={item.sampleQuestion.answer} />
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
                                          <KeywordText text={pyq.answer} />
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
                )}
              </div>
              );
            })}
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
            {filteredMcqs.map((item) => (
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

      {/* ==================================================================== */}
      {/* BOTTOM PDF EXPORT PANEL (Sections, 5-Mark Pack, or Custom Chapters)  */}
      {/* ==================================================================== */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-default)] shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-accent)]">
              A4 Print / Save as PDF (Includes All Diagrams &amp; Visual Equations)
            </span>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)]">
              Download Chemistry Sahodaya Guide PDF
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            {showBackups ? 'Includes Backups' : 'Core Only Mode'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={Boolean(pdfJob)}
            onClick={() =>
              launchPdfPrint({
                mode: 'SECTIONS',
                sectionIds: ['5m'],
                includeBackups: showBackups,
                includeAnswers: true,
                title: 'Class 12 Chemistry - 5-Mark Questions & Visual Playbooks'
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] transition-all cursor-pointer shadow-2xs"
          >
            <FileDown size={14} />
            <span>Download All 5-Mark Questions PDF</span>
          </button>

          <button
            type="button"
            disabled={Boolean(pdfJob)}
            onClick={() =>
              launchPdfPrint({
                mode: 'SECTIONS',
                sectionIds: ['4m'],
                includeBackups: showBackups,
                includeAnswers: true,
                title: 'Class 12 Chemistry - 4-Mark Case Studies & Visuals'
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] hover:border-[var(--accent-primary)] transition-all cursor-pointer"
          >
            <FileDown size={14} className="text-[var(--accent-primary)]" />
            <span>4M Case Studies PDF</span>
          </button>

          <button
            type="button"
            disabled={Boolean(pdfJob)}
            onClick={() =>
              launchPdfPrint({
                mode: 'SECTIONS',
                sectionIds: ['5m', '4m', '3m', '2m', 'mcq'],
                includeBackups: showBackups,
                includeAnswers: true,
                title: 'Class 12 Chemistry - Complete Sahodaya Guide (5M-2M & MCQs)'
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] hover:border-[var(--accent-primary)] transition-all cursor-pointer"
          >
            <FileDown size={14} className="text-[var(--accent-primary)]" />
            <span>Full Guide PDF</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPdfIncludeBackups(showBackups);
              setIsPdfModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/40 hover:bg-[var(--accent-primary)] hover:text-white transition-all cursor-pointer ml-auto"
          >
            <SlidersHorizontal size={14} />
            <span>Choose Chapters / Sections PDF</span>
          </button>
        </div>
      </div>

      {/* Custom Section / Chapter PDF Builder Modal (Portaled to document.body) */}
      {isPdfModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            onClick={() => setIsPdfModalOpen(false)}
          >
            <div
              className="w-full max-w-xl max-h-[86vh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-accent)]">
                    Custom A4 PDF Builder • Chemistry Sahodaya Guide
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[var(--text-primary)] mt-0.5">
                    Pick Exact Sections or Chapters to Download
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Downloaded in the exact order you select them, with all visual diagrams included.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(false)}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close PDF builder"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Mode Switch + Options */}
              <div className="px-4 sm:px-5 pt-3.5 pb-2 space-y-3 border-b border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPdfPickMode('SECTIONS')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      pdfPickMode === 'SECTIONS'
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    By Mark Section ({selectedPdfSections.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfPickMode('CHAPTERS')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      pdfPickMode === 'CHAPTERS'
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    By Chapter Ch 1–10 ({selectedPdfChapters.length})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pdfIncludeBackups}
                      onChange={(e) => setPdfIncludeBackups(e.target.checked)}
                      className="accent-[var(--accent-primary)]"
                    />
                    <span>Include Backup Topics</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pdfIncludeAnswers}
                      onChange={(e) => setPdfIncludeAnswers(e.target.checked)}
                      className="accent-[var(--accent-primary)]"
                    />
                    <span>Include Sample Q &amp; PYQ Solutions</span>
                  </label>
                </div>
              </div>

              {/* Scrollable Selection List */}
              <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-2">
                {pdfPickMode === 'SECTIONS'
                  ? PDF_SECTION_OPTIONS.map((opt) => {
                      const orderIdx = selectedPdfSections.indexOf(opt.id);
                      const isSel = orderIdx !== -1;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => togglePdfSection(opt.id)}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[var(--bg-elevated)] border-[var(--accent-primary)] text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-default)]'
                          }`}
                        >
                          <span className="text-xs sm:text-sm font-semibold">{opt.label}</span>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-bold border ${
                              isSel
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'border-[var(--border-default)] text-transparent'
                            }`}
                          >
                            {isSel ? orderIdx + 1 : '0'}
                          </span>
                        </button>
                      );
                    })
                  : CHEMISTRY_CHAPTER_INDEX.map((ch) => {
                      const orderIdx = selectedPdfChapters.indexOf(ch.id);
                      const isSel = orderIdx !== -1;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => togglePdfChapter(ch.id)}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[var(--bg-elevated)] border-[var(--accent-primary)] text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-default)]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-accent)] shrink-0">
                              Ch {ch.num}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold truncate">{ch.name}</span>
                          </div>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-bold border shrink-0 ${
                              isSel
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'border-[var(--border-default)] text-transparent'
                            }`}
                          >
                            {isSel ? orderIdx + 1 : '0'}
                          </span>
                        </button>
                      );
                    })}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-4 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <button
                  type="button"
                  onClick={() =>
                    pdfPickMode === 'SECTIONS'
                      ? setSelectedPdfSections(
                          selectedPdfSections.length === PDF_SECTION_OPTIONS.length
                            ? []
                            : PDF_SECTION_OPTIONS.map((o) => o.id)
                        )
                      : setSelectedPdfChapters(
                          selectedPdfChapters.length === CHEMISTRY_CHAPTER_INDEX.length
                            ? []
                            : CHEMISTRY_CHAPTER_INDEX.map((c) => c.id)
                        )
                  }
                  className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {pdfPickMode === 'SECTIONS'
                    ? selectedPdfSections.length === PDF_SECTION_OPTIONS.length
                      ? 'Clear All'
                      : 'Select All Sections'
                    : selectedPdfChapters.length === CHEMISTRY_CHAPTER_INDEX.length
                      ? 'Clear All'
                      : 'Select All 10 Chapters'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPdfModalOpen(false)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-secondary)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={
                      pdfPickMode === 'SECTIONS'
                        ? selectedPdfSections.length === 0
                        : selectedPdfChapters.length === 0
                    }
                    onClick={() => {
                      setIsPdfModalOpen(false);
                      launchPdfPrint({
                        mode: pdfPickMode,
                        sectionIds: selectedPdfSections,
                        chapterIds: selectedPdfChapters,
                        includeBackups: pdfIncludeBackups,
                        includeAnswers: pdfIncludeAnswers,
                        title:
                          pdfPickMode === 'SECTIONS'
                            ? `Class 12 Chemistry Sahodaya Guide (${selectedPdfSections.join(', ').toUpperCase()})`
                            : `Class 12 Chemistry Sahodaya Guide (${selectedPdfChapters.length} Selected Chapters)`
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] disabled:opacity-40 cursor-pointer"
                  >
                    <FileDown size={14} />
                    <span>
                      Download PDF (
                      {pdfPickMode === 'SECTIONS' ? selectedPdfSections.length : selectedPdfChapters.length})
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Hidden Off-screen Print Renderer for Crisp A4 PDF Generation */}
      {pdfJob && (
        <div ref={pdfContainerRef} style={{ position: 'fixed', left: '-99999px', top: 0, width: '760px' }} aria-hidden="true">
          <div className="pdf-header">
            <div>
              <div className="meta">Class 12 Chemistry (043) • Sahodaya &amp; CBSE Exam Playbook</div>
              <h1>{pdfJob.title}</h1>
              <div style={{ fontSize: '9.5px', color: '#475569', marginTop: '3px' }}>
                {KEYWORD_DISCLAIMER}
              </div>
            </div>
            <div className="meta">{pdfJob.includeAnswers ? 'With Solutions' : 'Practice Worksheet'}</div>
          </div>

          {pdfJob.blocks.map((block, bIdx) => (
            <div key={bIdx}>
              <div className="pdf-section-title">
                {block.heading} ({block.badge})
              </div>
              {block.chapters.map((ch, cIdx) => (
                <div key={cIdx} className="pdf-chapter-card">
                  <div className="pdf-chapter-bar">{ch.chapterName}</div>
                  {ch.items.map((item) => (
                    <div key={item.id} className="pdf-item">
                      <div className="pdf-item-title">
                        <span className="pdf-code">
                          {item.markTag ? `${item.markTag} • ${item.code}` : item.code}
                        </span>
                        {item.title}
                        {item.isBackup ? ' (Backup)' : ''}
                      </div>

                      {item.askedAs && (
                        <div className="pdf-asked">
                          <strong>How it will be asked:</strong> “{item.askedAs}”
                        </div>
                      )}

                      {item.simpleExplain && (
                        <p className="pdf-explain">
                          <KeywordText text={item.simpleExplain} />
                        </p>
                      )}

                      <div className="pdf-visual">
                        <ChemistryItemVisualDiagram itemId={item.id} />
                      </div>

                      {item.comparisonTable && (
                        <ComparisonTable table={item.comparisonTable} pdfMode />
                      )}

                      {item.answerPoints && item.answerPoints.length > 0 && (
                        <div className="pdf-box">
                          <div className="pdf-box-label">
                            {item.answerLabel || `Answer (${item.answerPoints.length} Key Points)`}
                          </div>
                          <ol className="pdf-steps">
                            {item.answerPoints.map((s, idx) => (
                              <li key={idx}>
                                <KeywordText text={s} />
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {item.howToSolve && item.howToSolve.length > 0 && (
                        <div className="pdf-box">
                          <div className="pdf-box-label">
                            {item.howToSolveLabel || 'How to Solve ANY Question Like This'}
                          </div>
                          <ol className="pdf-steps">
                            {item.howToSolve.map((s, idx) => (
                              <li key={idx}>
                                <KeywordText text={s} />
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {item.equations && item.equations.length > 0 && (
                        <div className="pdf-box">
                          <div className="pdf-box-label">General Equations &amp; Reactions</div>
                          {item.equations.map((eq, idx) => (
                            <div key={idx} className="pdf-eq-row">
                              <span className="pdf-pill pdf-pill-out">{eq}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.points && item.points.length > 0 && (
                        <ul className="pdf-steps">
                          {item.points.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      )}

                      {item.sampleQuestion && (
                        <div className="pdf-qa">
                          <strong>Sample Question ({item.code}): </strong>
                          {item.sampleQuestion.prompt}
                          {pdfJob.includeAnswers && (
                            <div className="pdf-qa-ans">
                              <strong>Answer:</strong> <KeywordText text={item.sampleQuestion.answer} />
                            </div>
                          )}
                        </div>
                      )}

                      {item.pyqs && item.pyqs.length > 0 && (
                        <div className="pdf-qa">
                          <strong>PYQs to Practice:</strong>
                          {item.pyqs.map((pyq, pIdx) => (
                            <div key={pIdx} style={{ marginTop: '4px' }}>
                              <span>
                                [{pyq.year}] {pyq.prompt}
                              </span>
                              {pdfJob.includeAnswers && (
                                <div className="pdf-qa-ans">
                                  <KeywordText text={pyq.answer} />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}

          {pdfJob.includeMcqs && (
            <div>
              <div className="pdf-section-title">Must-Know MCQ &amp; Assertion–Reason Traps (10)</div>
              <div className="pdf-mcq-grid">
                {CHEMISTRY_MCQ_TRAPS.map((m) => (
                  <div key={m.num} className="pdf-mcq-card">
                    <strong>
                      {m.num}. {m.trap}
                    </strong>
                    <div style={{ marginTop: '3px', color: '#475569', fontSize: '9.5px' }}>
                      Why: {m.why}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
