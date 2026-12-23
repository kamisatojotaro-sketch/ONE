import React from 'react';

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
    <div className="w-full overflow-x-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-default)]">
            {table.headers.map((header, idx) => (
              <th
                key={idx}
                className={`px-3.5 py-2.5 font-serif font-bold text-[var(--text-primary)] ${
                  idx < table.headers.length - 1 ? 'border-r border-[var(--border-default)]' : ''
                } ${idx === 0 ? 'w-[22%] min-w-[100px] text-center' : 'text-center'}`}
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
                  className={`px-3.5 py-2.5 align-top leading-relaxed ${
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
      className={`inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] ${
        compact ? 'px-2.5 py-1 text-[10.5px]' : 'px-3 py-1.5 text-[11px] sm:text-xs'
      }`}
    >
      <mark className="kw-mark text-[10px] sm:text-[11px]">keyword</mark>
      <span>{KEYWORD_DISCLAIMER}</span>
    </div>
  );
}
