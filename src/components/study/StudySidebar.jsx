import { BookOpen, FileQuestion, CheckSquare, Target, Sliders, FileText, Calculator, Sparkles } from 'lucide-react';

export default function StudySidebar({ activeTab, onTabChange, selectedSubject }) {
  const tabs = [
    { id: 'NOTES', label: 'Notes', icon: BookOpen, desc: 'Chapter theory' },
    ...(selectedSubject === 'chemistry' || selectedSubject === 'biology'
      ? [{ id: 'SAHODAYA_GUIDE', label: 'Important', icon: Sparkles, desc: '5M–2M & Traps' }]
      : []),
    { id: 'PYQ', label: 'PYQs', icon: FileQuestion, desc: 'Past board Qs' },
    { id: 'MCQ', label: 'MCQs', icon: CheckSquare, desc: 'Board practice' },
    { id: 'SAMPLE_PAPER', label: 'Sample Paper', icon: FileText, desc: '2026–27 SQP' },
    { id: 'TEST_MAKER', label: 'Test Maker', icon: Sliders, desc: 'Custom mock' },
    { id: 'PORTIONS', label: 'Portions', icon: Target, desc: 'Exam tracker' },
    { id: 'WOLFRAM_ENGINE', label: 'Wolfram Solver', icon: Calculator, desc: 'Science calc' }
  ];

  return (
    <aside className="w-full lg:w-52 shrink-0 flex flex-row lg:flex-col gap-1 bg-[var(--bg-surface)] border border-[var(--border-default)] p-1.5 lg:p-2 rounded-2xl shadow-2xs overflow-x-auto scrollbar-none touch-pan-x">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`shrink-0 lg:shrink flex-1 lg:flex-none flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 px-2.5 py-2 lg:px-3 lg:py-2.5 rounded-xl transition-all duration-200 text-center lg:text-left font-medium cursor-pointer touch-manipulation min-w-[68px] sm:min-w-0 ${
              isActive
                ? 'bg-[var(--accent-primary)] text-white shadow-2xs'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon size={15} className={`shrink-0 ${isActive ? 'text-white' : 'text-[var(--text-muted)]'}`} />
            <div className="hidden sm:block min-w-0">
              <span className="block text-xs font-semibold whitespace-nowrap">{tab.label}</span>
              <span className={`block text-[10px] hidden lg:block truncate ${isActive ? 'text-white/80' : 'text-[var(--text-muted)]'}`}>
                {tab.desc}
              </span>
            </div>
            <span className="sm:hidden text-[11px] font-semibold whitespace-nowrap">
              {tab.id === 'WOLFRAM_ENGINE' ? 'Solver' : tab.id === 'SAHODAYA_GUIDE' ? 'Important' : tab.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
