import React from 'react';
import { Search, X } from 'lucide-react';

export const KEYWORD_DISCLAIMER =
  'Disclaimer: All highlighted words are keywords — use them in your answers.';

/**
 * Renders text with inline ==keyword== markers highlighted cleanly
 * using the soft marker-style .kw-mark class (works in light, dark & print).
 */
export function KeywordText({ text, className = '' }) {
  if (text == null || text === '') return null;
  const str = String(text);
  const parts = str.split(/(==.+?==)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
          return (
            <mark key={idx} className="kw-mark">
              {part.slice(2, -2)}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

/**
 * Clean 3-column (or N-column) textbook comparison table for "Differentiate" questions:
 *   Aspect | Heading A | Heading B
 * Crisp borders splitting every column and row, bold Aspect column, keyword highlights.
 */
export function ComparisonTable({ table, pdfMode = false }) {
  if (!table || !table.headers || !table.rows || table.rows.length === 0) return null;

  if (pdfMode) {
    return (
      <table className="pdf-comp-table">
        <thead>
          <tr>
            {table.headers.map((h, idx) => (
              <th key={idx}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className={cIdx === 0 ? 'pdf-comp-aspect' : ''}>
                  <KeywordText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className="w-full overflow-x-auto scrollbar-none rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
      <table className="w-full border-collapse text-left text-[11.5px] sm:text-sm">
        <thead>
          <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-default)]">
            {table.headers.map((header, idx) => (
              <th
                key={idx}
                className={`px-2.5 py-2 sm:px-3.5 sm:py-2.5 font-serif font-bold text-[var(--text-primary)] ${
                  idx < table.headers.length - 1 ? 'border-r border-[var(--border-default)]' : ''
                } ${idx === 0 ? 'w-[22%] min-w-[78px] sm:min-w-[100px] text-center' : 'text-center'}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className={rIdx < table.rows.length - 1 ? 'border-b border-[var(--border-default)]' : ''}
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-2.5 py-2 sm:px-3.5 sm:py-2.5 align-top leading-relaxed ${
                    cIdx < row.length - 1 ? 'border-r border-[var(--border-default)]' : ''
                  } ${
                    cIdx === 0
                      ? 'font-semibold text-[var(--text-primary)] bg-[var(--bg-elevated)]/40'
                      : 'text-[var(--text-primary)]/90'
                  }`}
                >
                  <KeywordText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Small, clean disclaimer shown once at the top of each subject's Important Questions page.
 */
export function KeywordDisclaimerBar({ compact = false }) {
  return (
    <div
      className={`inline-flex items-start sm:items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] ${
        compact ? 'px-2.5 py-1.5 text-[10.5px]' : 'px-3 py-1.5 text-[11px] sm:text-xs'
      }`}
    >
      <mark className="kw-mark text-[10px] sm:text-[11px] shrink-0">keyword</mark>
      <span className="leading-snug">{KEYWORD_DISCLAIMER}</span>
    </div>
  );
}

/**
 * Replaces the tagline text at the top of each Important Questions & Blueprint page
 * with a clean inline search bar.
 */
export function GuideSearchBar({ value, onChange, placeholder = 'Search chapters, topics...' }) {
  return (
    <div className="relative flex items-center w-full max-w-md">
      <Search
        size={14}
        className="absolute left-3 text-[var(--text-muted)] pointer-events-none shrink-0"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 p-0.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

/**
 * Returns true if an item (or its chapter name) matches a case-insensitive search query.
 */
export function matchesGuideSearch(item, chapterName, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return true;
  const hay = [
    chapterName,
    item.code,
    item.title,
    item.askedAs,
    item.simpleExplain,
    ...(Array.isArray(item.answerPoints) ? item.answerPoints : []),
    ...(Array.isArray(item.howToSolve) ? item.howToSolve : []),
    ...(Array.isArray(item.points) ? item.points : []),
    ...(Array.isArray(item.equations) ? item.equations : []),
    item.sampleQuestion?.prompt,
    item.sampleQuestion?.answer,
    ...(Array.isArray(item.pyqs) ? item.pyqs.flatMap((p) => [p.year, p.prompt, p.answer]) : []),
    ...(item.comparisonTable?.rows ? item.comparisonTable.rows.flat() : [])
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/==/g, '')
    .toLowerCase();
  return hay.includes(q);
}
