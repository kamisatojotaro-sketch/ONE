import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, Layers, Check, BookOpen } from 'lucide-react';
import { useStudySession } from '../hooks/useStudySession';
import SubjectGrid from '../components/study/SubjectGrid';
import StudyHeader from '../components/study/StudyHeader';
import StudySidebar from '../components/study/StudySidebar';
import ChapterList from '../components/study/ChapterList';
import ChapterDrillDown from '../components/study/ChapterDrillDown';
import PortionsTabContent from '../components/study/PortionsTabContent';
import PyqTabContent from '../components/study/PyqTabContent';
import McqTabContent from '../components/study/McqTabContent';
import TestMakerTabContent from '../components/study/TestMakerTabContent';
import ChemistrySahodayaGuideTab from '../components/study/ChemistrySahodayaGuideTab';
import BiologySahodayaGuideTab from '../components/study/BiologySahodayaGuideTab';
import SubjectBlueprintGuideTab from '../components/study/SubjectBlueprintGuideTab';
import {
  PHYSICS_EXAM_BLUEPRINT,
  PHYSICS_CHAPTER_INDEX,
  PHYSICS_SAHODAYA_SECTIONS,
  PHYSICS_MCQ_TRAPS
} from '../data/physicsSahodayaGuideData';
import { PhysicsItemVisualDiagram } from '../components/study/PhysicsSahodayaVisuals';
import PhysicsDerivationCardBlock from '../components/study/PhysicsDerivationCardBlock';
import {
  PSYCHOLOGY_EXAM_BLUEPRINT,
  PSYCHOLOGY_CHAPTER_INDEX,
  PSYCHOLOGY_SAHODAYA_SECTIONS,
  PSYCHOLOGY_MCQ_TRAPS
} from '../data/psychologySahodayaGuideData';
import { PsychologyItemVisualDiagram } from '../components/study/PsychologySahodayaVisuals';
import { getSubjectSyllabus } from '../data/ncertSyllabus';
import StudySearchModal from '../components/study/StudySearchModal';
import PhysicsImportantQuestionsModal from '../components/study/PhysicsImportantQuestionsModal';
import BiologyImportantQuestionsModal from '../components/study/BiologyImportantQuestionsModal';
import WolframEngine from '../components/calculator/WolframEngine';

export default function Notes() {
  const session = useStudySession();

  // Notes Version Prompt State ('D' = Clean UI, 'NON_D' = Full UI)
  // Remembers the user's chosen version across visits in localStorage so it only prompts if no version has been chosen yet
  // (or when the user clicks "Choose Version" in the top bar).
  const [isVersionPromptOpen, setIsVersionPromptOpen] = useState(() => {
    try {
      sessionStorage.removeItem('notes-ask-version');
    } catch { /* ignore */ }
    return !session.notesVersion;
  });

  useEffect(() => {
    const handleOpenPrompt = () => {
      try { sessionStorage.removeItem('notes-ask-version'); } catch { /* ignore */ }
      setIsVersionPromptOpen(true);
    };
    window.addEventListener('open-notes-version-prompt', handleOpenPrompt);
    return () => window.removeEventListener('open-notes-version-prompt', handleOpenPrompt);
  }, []);

  const isCleanMode = session.notesVersion === 'D';
  const hasImportantGuide = ['chemistry', 'biology', 'physics', 'psychology'].includes(session.selectedSubject);
  const effectiveSidebarTab =
    session.activeSidebarTab === 'SAMPLE_PAPER'
      ? 'NOTES'
      : isCleanMode
        ? session.activeSidebarTab === 'SAHODAYA_GUIDE' && hasImportantGuide
          ? 'SAHODAYA_GUIDE'
          : 'NOTES'
        : session.activeSidebarTab === 'SAHODAYA_GUIDE' && !hasImportantGuide
          ? 'NOTES'
          : session.activeSidebarTab;
  const showVersionPrompt = isVersionPromptOpen || !session.notesVersion;

  const handleChooseVersion = (version) => {
    session.setNotesVersion(version);
    setIsVersionPromptOpen(false);
  };

  // Allow Escape to dismiss the prompt when a version is already chosen
  useEffect(() => {
    if (!showVersionPrompt || !session.notesVersion) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsVersionPromptOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showVersionPrompt, session.notesVersion]);

  // Search Modal State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchScope, setSearchScope] = useState('all');
  const [autoPrintChapterId, setAutoPrintChapterId] = useState(null);
  const [autoOpenCustomPdfModal, setAutoOpenCustomPdfModal] = useState(false);

  const handleDownloadChapterPdf = useCallback((chapterId) => {
    session.setSelectedChapter(chapterId, 'GENERAL');
    setAutoPrintChapterId(chapterId);
  }, [session]);

  const handleOpenCustomPdfFromChapterList = useCallback((chapterId) => {
    const targetChapter = chapterId || session.selectedChapter || 'chem-ch-1';
    session.setSelectedChapter(targetChapter, 'GENERAL');
    setAutoOpenCustomPdfModal(true);
  }, [session]);

  // Physics Important Questions Clean Pop-up State (for D Version Physics)
  const [physicsImpModal, setPhysicsImpModal] = useState({
    open: false,
    filter: 'THEORY_DERIVATIONS',
    chapter: 'ALL',
  });

  const handleOpenPhysicsImpModal = useCallback((filter = 'THEORY_DERIVATIONS', chapter = 'ALL') => {
    setPhysicsImpModal({ open: true, filter, chapter });
  }, []);

  // Biology Important & Repeated Past Board Questions Pop-up State (Ch 9–13)
  const [biologyImpModal, setBiologyImpModal] = useState({
    open: false,
    chapter: 'ALL',
  });

  const handleOpenBiologyImpModal = useCallback((chapter = 'ALL') => {
    setBiologyImpModal({ open: true, chapter });
  }, []);

  const handleOpenUniversalSearch = useCallback(() => {
    setSearchScope('all');
    setIsSearchOpen(true);
  }, []);

  const handleOpenSubjectSearch = useCallback((subjKey) => {
    setSearchScope(subjKey || session.selectedSubject || 'all');
    setIsSearchOpen(true);
  }, [session.selectedSubject]);

  // Global Keyboard Shortcuts (Ctrl+K or ⌘K for Universal, Ctrl+Shift+F for Subject Search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Avoid capturing when user is typing in form controls outside modal
      const targetTag = e.target?.tagName?.toLowerCase();
      const isInput = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleOpenUniversalSearch();
      } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleOpenSubjectSearch(session.selectedSubject);
      } else if (e.key === '/' && !isInput && !isSearchOpen) {
        e.preventDefault();
        handleOpenUniversalSearch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleOpenUniversalSearch, handleOpenSubjectSearch, session.selectedSubject, isSearchOpen]);

  const handleNavigateSearchResult = useCallback((item) => {
    session.jumpToLocation({
      subjectId: item.subjectId,
      volumeId: item.volumeId,
      chapterId: item.chapterId,
      subchapterId: item.subchapterId,
      tab: item.tab || 'NOTES'
    });

    const targetId = item.sectionId || item.rawItem?.id;
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 350);
    }
  }, [session]);

  const handleJumpToChapter = (subjKey, volumeId, chapterId) => {
    session.setSelectedSubject(subjKey);
    session.setSelectedVolume(volumeId);
    session.setSelectedChapter(chapterId);
    session.setActiveSidebarTab('NOTES');
  };

  const handleJumpFromImportantGuide = (subjKey, chapterId) => {
    const syllabus = getSubjectSyllabus(subjKey, isCleanMode);
    const matchedVol = syllabus?.volumes?.find((v) =>
      v.chapters?.some((c) => c.id === chapterId)
    );
    const volId = matchedVol?.id || syllabus?.volumes?.[0]?.id;
    handleJumpToChapter(subjKey, volId, chapterId);
  };

  return (
    <div className="min-h-full flex flex-col animate-in fade-in duration-300">
      {/* Top Version Bar (Always accessible D / Non-D toggle) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-6 px-3.5 py-2 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xs">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono font-semibold text-[11px] bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
            <BookOpen size={12} className="text-[var(--accent-primary)]" />
            <span>{isCleanMode ? 'D Version • Clean UI' : 'Non-D Version • Full UI'}</span>
          </span>
          <span className="hidden sm:inline text-[var(--text-muted)] text-[11px]">
            {isCleanMode
              ? 'Exam-focused clean notes & key questions'
              : 'Full NCERT syllabus, PYQs, MCQs & tools'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex items-center p-0.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => handleChooseVersion('D')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                isCleanMode
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs border border-[var(--border-default)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              D Version
            </button>
            <button
              type="button"
              onClick={() => handleChooseVersion('NON_D')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                !isCleanMode && session.notesVersion === 'NON_D'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xs border border-[var(--border-default)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Non-D
            </button>
          </div>
        </div>
      </div>

      {/* 1. Subject Grid View (Initial View when no subject is selected) */}
      {!session.selectedSubject ? (
        <SubjectGrid
          isCleanMode={isCleanMode}
          onSelectSubject={session.setSelectedSubject}
          onSelectSubjectAndTab={(subjKey, tab) => {
            session.setSelectedSubject(subjKey);
            const normalizedTab = tab === 'SAMPLE_PAPER' ? 'NOTES' : tab;
            if (isCleanMode) {
              const canOpenImportant =
                normalizedTab === 'SAHODAYA_GUIDE' &&
                ['chemistry', 'biology', 'physics', 'psychology'].includes(subjKey);
              session.setActiveSidebarTab(canOpenImportant ? 'SAHODAYA_GUIDE' : 'NOTES');
            } else {
              session.setActiveSidebarTab(normalizedTab);
            }
          }}
          completedSections={session.completedSections}
          completedPortionChapters={session.completedPortionChapters}
          onOpenUniversalSearch={handleOpenUniversalSearch}
          onOpenSubjectSearch={handleOpenSubjectSearch}
        />
      ) : (
        /* 2. Subject View Layout */
        <div className="flex-1 flex flex-col">
          {/* Top Header Bar */}
          <StudyHeader
            isCleanMode={isCleanMode}
            selectedSubject={session.selectedSubject}
            selectedVolume={session.selectedVolume}
            onSelectVolume={(volId) => {
              session.setSelectedVolume(volId);
              if (effectiveSidebarTab === 'SAHODAYA_GUIDE') {
                session.setActiveSidebarTab('NOTES');
              }
            }}
            onBackToSubjects={() => {
              session.setActiveSidebarTab('NOTES');
              session.setSelectedSubject(null);
            }}
            volumeProgress={session.volumeProgress}
            onOpenUniversalSearch={handleOpenUniversalSearch}
            onOpenSubjectSearch={handleOpenSubjectSearch}
            onOpenPhysicsImportantQuestions={() => handleOpenPhysicsImpModal('THEORY_DERIVATIONS', 'ALL')}
            isImportantGuideOpen={effectiveSidebarTab === 'SAHODAYA_GUIDE'}
            onToggleImportantGuide={
              hasImportantGuide
                ? () =>
                    session.setActiveSidebarTab(
                      effectiveSidebarTab === 'SAHODAYA_GUIDE' ? 'NOTES' : 'SAHODAYA_GUIDE'
                    )
                : undefined
            }
          />

          {/* Body: Left Sidebar (Non-D only) + Main Content Area */}
          <div className={`flex flex-col lg:flex-row items-start gap-8 flex-1 ${isCleanMode ? 'justify-center' : ''}`}>
            {/* Left Vertical Menu (Hidden in D Version for clean calm reading) */}
            {!isCleanMode && (
              <StudySidebar
                activeTab={effectiveSidebarTab}
                onTabChange={session.setActiveSidebarTab}
                selectedSubject={session.selectedSubject}
              />
            )}

            {/* Main Content Area */}
            <div className={`flex-1 w-full min-w-0 ${isCleanMode ? 'max-w-4xl mx-auto' : ''}`}>
              {/* Chemistry Important High-Yield Visual Guide (D & Non-D) */}
              {effectiveSidebarTab === 'SAHODAYA_GUIDE' && session.selectedSubject === 'chemistry' && (
                <ChemistrySahodayaGuideTab
                  onJumpToChapter={(chapterId) => handleJumpFromImportantGuide('chemistry', chapterId)}
                  onBackToNotes={isCleanMode ? () => session.setActiveSidebarTab('NOTES') : undefined}
                />
              )}

              {/* Biology Important High-Yield Visual Guide (D & Non-D) */}
              {effectiveSidebarTab === 'SAHODAYA_GUIDE' && session.selectedSubject === 'biology' && (
                <BiologySahodayaGuideTab
                  onJumpToChapter={(chapterId) => handleJumpFromImportantGuide('biology', chapterId)}
                  onBackToNotes={isCleanMode ? () => session.setActiveSidebarTab('NOTES') : undefined}
                />
              )}

              {/* Physics Important Questions & Blueprint Visual Guide (D & Non-D) */}
              {effectiveSidebarTab === 'SAHODAYA_GUIDE' && session.selectedSubject === 'physics' && (
                <SubjectBlueprintGuideTab
                  subjectName="Physics"
                  subjectCode="042"
                  storageKey="phy-blueprint-guide-completed-v1"
                  pdfIframeId="phy-blueprint-pdf-iframe"
                  headerTagline="Physics (042) • Sahodaya & CBSE High-Yield Blueprint"
                  headerTitle="5M, 4M Case Study, 3M, 2M & MCQ Traps — Predicted Visual Playbooks"
                  headerSubtitle="Predicted from CBSE unit weightages (Optics 18M, Mag/EMI/AC 17M, Elec/Current 16M, Modern 12M, Semi 7M), 2020–2025 PYQs, MLL & Sahodaya rotations."
                  blueprint={PHYSICS_EXAM_BLUEPRINT}
                  sections={PHYSICS_SAHODAYA_SECTIONS}
                  mcqTraps={PHYSICS_MCQ_TRAPS}
                  chapterIndex={PHYSICS_CHAPTER_INDEX}
                  defaultPdfChapters={['phy-ch-9', 'phy-ch-10', 'phy-ch-1']}
                  renderVisual={(id) => <PhysicsItemVisualDiagram itemId={id} />}
                  renderDerivations={(ids, pdfMode) => (
                    <PhysicsDerivationCardBlock
                      derivationIds={ids}
                      defaultExpanded={true}
                      pdfMode={pdfMode}
                    />
                  )}
                  onJumpToChapter={(chapterId) => handleJumpFromImportantGuide('physics', chapterId)}
                  onBackToNotes={isCleanMode ? () => session.setActiveSidebarTab('NOTES') : undefined}
                  extraHeaderAction={{
                    label: '33 Derivations & 53 NCERT Qs',
                    onClick: () => handleOpenPhysicsImpModal('THEORY_DERIVATIONS', 'ALL')
                  }}
                />
              )}

              {/* Psychology Important Questions & Blueprint Visual Guide (D & Non-D) */}
              {effectiveSidebarTab === 'SAHODAYA_GUIDE' && session.selectedSubject === 'psychology' && (
                <SubjectBlueprintGuideTab
                  subjectName="Psychology"
                  subjectCode="037"
                  storageKey="psy-blueprint-guide-completed-v1"
                  pdfIframeId="psy-blueprint-pdf-iframe"
                  headerTagline="Psychology (037) • Sahodaya & CBSE High-Yield Blueprint"
                  headerTitle="6M, 4M, 3M, 2M, Case Studies & MCQ Traps — Predicted Visual Playbooks"
                  headerSubtitle="Predicted from CBSE chapter weightages (Ch 1–2: 26M, Ch 4: 12M, Ch 3 & 5: 18M, Ch 6–7: 14M), multi-year CBSE PYQs & Sahodaya rotations."
                  blueprint={PSYCHOLOGY_EXAM_BLUEPRINT}
                  sections={PSYCHOLOGY_SAHODAYA_SECTIONS}
                  mcqTraps={PSYCHOLOGY_MCQ_TRAPS}
                  chapterIndex={PSYCHOLOGY_CHAPTER_INDEX}
                  defaultPdfChapters={['psy-ch-1', 'psy-ch-2', 'psy-ch-4']}
                  renderVisual={(id) => <PsychologyItemVisualDiagram itemId={id} />}
                  onJumpToChapter={(chapterId) => handleJumpFromImportantGuide('psychology', chapterId)}
                  onBackToNotes={isCleanMode ? () => session.setActiveSidebarTab('NOTES') : undefined}
                />
              )}

              {/* Tab 1: Exam Portions Tracker */}
              {effectiveSidebarTab === 'PORTIONS' && (
                <PortionsTabContent
                  completedPortionChapters={session.completedPortionChapters}
                  onTogglePortionChapter={session.togglePortionChapter}
                  onJumpToChapter={handleJumpToChapter}
                  portionsStats={session.portionsStats}
                  getPriority={session.getPriority}
                />
              )}

              {/* Tab 2: Wolfram Engine & Science Calculator */}
              {effectiveSidebarTab === 'WOLFRAM_ENGINE' && (
                <WolframEngine
                  initialSubject={session.selectedSubject || 'standard_maths'}
                />
              )}

              {/* Tab 3: Previous Year Questions */}
              {effectiveSidebarTab === 'PYQ' && (
                <PyqTabContent
                  selectedSubject={session.selectedSubject}
                  selectedChapter={session.selectedChapter}
                  selectedSubchapter={session.selectedSubchapter}
                  onSelectChapter={session.setSelectedChapter}
                />
              )}

              {/* Tab 3: Board MCQs Practice */}
              {effectiveSidebarTab === 'MCQ' && (
                <McqTabContent
                  selectedSubject={session.selectedSubject}
                  selectedChapter={session.selectedChapter}
                  selectedSubchapter={session.selectedSubchapter}
                  onSelectChapter={session.setSelectedChapter}
                />
              )}

              {/* Tab 4: Custom Test Maker */}
              {effectiveSidebarTab === 'TEST_MAKER' && (
                <TestMakerTabContent
                  selectedSubject={session.selectedSubject}
                  selectedChapter={session.selectedChapter}
                  onJumpToChapter={handleJumpToChapter}
                  getPriority={session.getPriority}
                  onSetPriority={session.setItemPriority}
                />
              )}

              {/* Tab 5: NOTES (Default NCERT Structured Notes) */}
              {effectiveSidebarTab === 'NOTES' && (
                <>
                  {/* Chapter List (when no chapter is selected) */}
                  {!session.selectedChapter ? (
                    <ChapterList
                      isCleanMode={isCleanMode}
                      selectedSubject={session.selectedSubject}
                      selectedVolume={session.selectedVolume}
                      onSelectChapter={session.setSelectedChapter}
                      onDownloadChapterPdf={handleDownloadChapterPdf}
                      onOpenImportantGuide={
                        hasImportantGuide ? () => session.setActiveSidebarTab('SAHODAYA_GUIDE') : undefined
                      }
                      onOpenCustomPdfModal={() => {
                        const syllabus = getSubjectSyllabus(session.selectedSubject, isCleanMode);
                        const activeVol =
                          syllabus?.volumes?.find((v) => v.id === session.selectedVolume) ||
                          syllabus?.volumes?.[0];
                        const firstCh = activeVol?.chapters?.[0]?.id || syllabus?.volumes?.[0]?.chapters?.[0]?.id;
                        handleOpenCustomPdfFromChapterList(firstCh);
                      }}
                      completedSections={session.completedSections}
                      completedPortionChapters={session.completedPortionChapters}
                      getPriority={session.getPriority}
                      onSetPriority={session.setItemPriority}
                      onResetPriority={session.resetItemPriority}
                    />
                  ) : (
                    /* Chapter Drill-down View */
                    <ChapterDrillDown
                      isCleanMode={isCleanMode}
                      selectedSubject={session.selectedSubject}
                      selectedVolume={session.selectedVolume}
                      selectedChapter={session.selectedChapter}
                      selectedSubchapter={session.selectedSubchapter}
                      chapterStudyMode={session.chapterStudyMode}
                      onSetChapterStudyMode={session.setChapterStudyMode}
                      onBackToChapters={() => session.setSelectedChapter(null)}
                      onSelectSubchapter={session.setSelectedSubchapter}
                      completedSections={session.completedSections}
                      completedSubchapters={session.completedSubchapters}
                      onToggleSection={session.toggleSection}
                      onToggleTopic={session.toggleTopic}
                      onToggleTopicGroup={session.toggleTopicGroup}
                      onMarkSubchapterCompleted={session.markSubchapterCompleted}
                      userNotes={session.userNotes}
                      onSaveUserNote={session.saveUserNote}
                      activeSubchapterStats={session.activeSubchapterStats}
                      getPriority={session.getPriority}
                      onSetPriority={session.setItemPriority}
                      onResetPriority={session.resetItemPriority}
                      onOpenWolframEngine={() => session.setActiveSidebarTab('WOLFRAM_ENGINE')}
                      autoPrintChapterId={autoPrintChapterId}
                      onClearAutoPrintChapter={() => setAutoPrintChapterId(null)}
                      autoOpenCustomPdfModal={autoOpenCustomPdfModal}
                      onClearAutoOpenCustomPdfModal={() => setAutoOpenCustomPdfModal(false)}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Version Prompt Modal: D vs Non-D */}
      {showVersionPrompt && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notes-version-prompt-title"
          onClick={() => {
            if (session.notesVersion) setIsVersionPromptOpen(false);
          }}
        >
          <div
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl p-4 sm:p-8 space-y-4 sm:space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center space-y-1.5 sm:space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono uppercase tracking-wider text-[var(--text-accent)] font-bold">
                <BookOpen size={13} />
                <span>Choose Notes Experience</span>
              </div>
              <h2
                id="notes-version-prompt-title"
                className="font-serif text-xl sm:text-3xl font-bold text-[var(--text-primary)]"
              >
                Which version would you like to open?
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
                You can switch anytime from the top bar in Notes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {/* D Version Card */}
              <button
                type="button"
                onClick={() => handleChooseVersion('D')}
                className={`group text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between space-y-3 sm:space-y-4 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                  session.notesVersion === 'D'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10'
                    : 'border-[var(--border-default)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] text-xs font-mono font-bold border border-[var(--accent-primary)]/30">
                      <BookOpen size={13} />
                      D Version
                    </span>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Clean &amp; Calm UI
                    </span>
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    Clean Study Interface
                  </h3>
                  <ul className="space-y-1 sm:space-y-1.5 text-xs text-[var(--text-secondary)]">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>Pure NCERT theory, definitions, formulas, diagrams &amp; derivations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>No Oswaal boxes, high-yield numericals, or priority scores</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>No Wolfram solver or extra sidebar clutter</span>
                    </li>
                  </ul>
                </div>

                <div className="w-full py-2 sm:py-2.5 px-4 rounded-xl bg-[var(--accent-primary)] group-hover:bg-[var(--accent-primary-hover)] text-white text-xs font-bold text-center transition-colors">
                  Open D Version (Clean)
                </div>
              </button>

              {/* Non-D Version Card */}
              <button
                type="button"
                onClick={() => handleChooseVersion('NON_D')}
                className={`group text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between space-y-3 sm:space-y-4 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                  session.notesVersion === 'NON_D'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10'
                    : 'border-[var(--border-default)] bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] text-xs font-mono font-bold border border-[var(--accent-primary)]/30">
                      <Layers size={13} />
                      Non-D Version
                    </span>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Full Version
                    </span>
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    Full Exam Interface
                  </h3>
                  <ul className="space-y-1 sm:space-y-1.5 text-xs text-[var(--text-secondary)]">
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>Includes Oswaal memory boosters, common errors &amp; exam trends</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>Priority ratings, filters, PYQs, MCQs &amp; Test Maker</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check size={14} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>Wolfram Engine, Sample Paper &amp; Exam Portraits</span>
                    </li>
                  </ul>
                </div>

                <div className="w-full py-2 sm:py-2.5 px-4 rounded-xl bg-[var(--accent-primary)] group-hover:bg-[var(--accent-primary-hover)] text-white text-xs font-bold text-center transition-colors">
                  Open Non-D Version (Full)
                </div>
              </button>
            </div>

            {session.notesVersion && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsVersionPromptOpen(false)}
                  className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer underline"
                >
                  Continue with {isCleanMode ? 'D Version' : 'Non-D Version'}
                </button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* Universal & Subject Knowledge Search Modal */}
      <StudySearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        initialScope={searchScope}
        onNavigate={handleNavigateSearchResult}
        currentSubject={session.selectedSubject}
        getPriority={isCleanMode ? undefined : session.getPriority}
        isCleanMode={isCleanMode}
      />

      {/* Clean UI Pop-up Modal for Physics Important Questions & Derivations */}
      <PhysicsImportantQuestionsModal
        isOpen={physicsImpModal.open}
        onClose={() => setPhysicsImpModal((prev) => ({ ...prev, open: false }))}
        initialFilter={physicsImpModal.filter}
        initialChapter={physicsImpModal.chapter}
        onJumpToSubtopic={(loc) => session.jumpToLocation(loc)}
      />

      {/* Pop-up Modal for Biology Important & Repeated Past Board Questions (Ch 9–13) */}
      <BiologyImportantQuestionsModal
        isOpen={biologyImpModal.open}
        onClose={() => setBiologyImpModal((prev) => ({ ...prev, open: false }))}
        initialChapter={biologyImpModal.chapter}
        onJumpToSubtopic={(loc) => session.jumpToLocation(loc)}
      />
    </div>
  );
}
