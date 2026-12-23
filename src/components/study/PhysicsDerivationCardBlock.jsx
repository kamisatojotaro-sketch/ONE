import React, { useState } from 'react';
import { Calculator, ChevronDown, ChevronUp } from 'lucide-react';
import { getDerivationsByIds } from '../../data/physicsDerivationsReference';
import PhysicsDiagramCard from './PhysicsDiagramCard';
import { formatMathString } from './FormulaCard';
import { FormattedLatex } from './LatexView';

/**
 * Renders the app's native step-by-step KaTeX derivation cards inside
 * Physics Important Questions & Blueprint (matching the exact clean olive style
 * of Physics4PartSectionView without yellow keyword highlight clutter).
 */
export default function PhysicsDerivationCardBlock({ derivationIds = [], defaultExpanded = true, pdfMode = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const derivations = getDerivationsByIds(derivationIds);
  if (!derivations || derivations.length === 0) return null;

  if (pdfMode) {
    return (
      <div className="pdf-box">
        <div className="pdf-box-label">Derivation — Step-by-Step Mathematical Proof</div>
        {derivations.map((d, dIdx) => (
          <div key={d.id || dIdx} style={{ marginTop: dIdx > 0 ? '8px' : '2px', borderTop: dIdx > 0 ? '1px solid #D4DFC8' : 'none', paddingTop: dIdx > 0 ? '6px' : 0 }}>
            <div style={{ fontWeight: 700, fontSize: '10.5px', color: '#1A2418', marginBottom: '3px' }}>
              DERIVATION {dIdx + 1}: <span dangerouslySetInnerHTML={{ __html: formatMathString(d.title) }} />
            </div>
            {d.setup && (
              <div style={{ fontSize: '9.5px', fontStyle: 'italic', color: '#475569', marginBottom: '4px' }} dangerouslySetInnerHTML={{ __html: formatMathString(d.setup) }} />
            )}
            {d.steps && d.steps.length > 0 && (
              <ol className="pdf-steps">
                {d.steps.map((st, sIdx) => (
                  <li key={sIdx}>
                    <span dangerouslySetInnerHTML={{ __html: formatMathString(st.text) }} />
                    {st.equation && (
                      <div style={{ margin: '2px 0', fontFamily: 'monospace', fontSize: '9.5px', color: '#0F172A' }}>
                        <FormattedLatex content={`$$${st.equation}$$`} />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )}
            {d.finalFormula && (
              <div style={{ marginTop: '4px', padding: '4px 6px', background: '#EFF6EB', border: '1px solid #7A916A', borderRadius: '5px', textAlign: 'center' }}>
                <FormattedLatex content={`$$${d.finalFormula}$$`} />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-4">
      <div className={`flex items-center justify-between flex-wrap gap-2 ${expanded ? 'border-b border-[var(--border-subtle)] pb-2.5' : ''}`}>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-left flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider cursor-pointer group text-[var(--accent-primary)]"
          aria-expanded={expanded}
        >
          <Calculator size={15} />
          <span className="group-hover:underline">
            Derivation — Step-by-Step Mathematical Proof ({derivations.length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[10px] font-mono font-bold hover:bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] transition-colors cursor-pointer"
        >
          <span>{expanded ? 'Minimize' : 'Expand Proof'}</span>
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      {expanded && (
        <div className="space-y-6 divide-y divide-[var(--border-subtle)]">
          {derivations.map((d, dIdx) => (
            <div key={d.id || dIdx} className="pt-4 first:pt-0 space-y-3.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 bg-[var(--bg-elevated)] text-[var(--accent-primary)] border-[var(--border-default)]">
                  DERIVATION {dIdx + 1}
                </span>
                <h4
                  className="font-serif text-sm sm:text-base font-bold text-[var(--text-primary)]"
                  dangerouslySetInnerHTML={{ __html: formatMathString(d.title) }}
                />
              </div>

              {d.setup && (
                <div
                  className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] italic leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: formatMathString(d.setup) }}
                />
              )}

              {d.diagramId && (
                <div className="py-1">
                  <PhysicsDiagramCard
                    diagramId={d.diagramId}
                    subMode={d.diagramSubMode || undefined}
                    inline={true}
                  />
                </div>
              )}

              {d.steps && d.steps.length > 0 && (
                <div className="space-y-3">
                  {d.steps.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 sm:p-4 rounded-xl bg-[var(--bg-base)]/50 border border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-xs font-mono font-bold text-[var(--text-muted)] shrink-0">
                          Step {sIdx + 1}:
                        </span>
                        <div
                          className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: formatMathString(st.text) }}
                        />
                      </div>
                      {st.equation && (
                        <div className="py-1.5 px-2.5 sm:px-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-x-auto text-left sm:text-center scrollbar-none">
                          <FormattedLatex content={`$$${st.equation}$$`} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {d.specialCases && d.specialCases.filter((sc) => sc && (sc.title || sc.text || sc.equation)).length > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)] block">
                    Special Cases &amp; Graph Variation:
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {d.specialCases
                      .filter((sc) => sc && (sc.title || sc.text || sc.equation))
                      .map((sc, scIdx) => (
                      <div
                        key={scIdx}
                        className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5"
                      >
                        <span
                          className="text-xs font-serif font-bold text-[var(--text-primary)] block"
                          dangerouslySetInnerHTML={{ __html: formatMathString(sc.title) }}
                        />
                        <div
                          className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: formatMathString(sc.text) }}
                        />
                        {sc.equation && (
                          <div className="py-1 px-2.5 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] overflow-x-auto text-left sm:text-center scrollbar-none">
                            <FormattedLatex content={`$$${sc.equation}$$`} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {d.finalFormula && (
                <div className="p-3 sm:p-3.5 rounded-xl text-left sm:text-center space-y-1 bg-[var(--bg-elevated)] border border-[var(--accent-primary)]/50">
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold block text-[var(--accent-primary)]">
                    Final Boxed Formula:
                  </span>
                  <div className="overflow-x-auto scrollbar-none py-1">
                    <FormattedLatex content={`$$${d.finalFormula}$$`} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
