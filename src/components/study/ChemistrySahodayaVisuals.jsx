import React from 'react';

// ============================================================================
// VISUAL EQUATION & REACTION FLOW RENDERER (Works on ALL 40 Sahodaya items)
// ============================================================================
// Turns plain text equations like:
//   "Rosenmund: R–COCl + H₂ —(Pd–BaSO₄)→ R–CHO + HCl"
// into textbook-style visual boxes with reagents cleanly displayed ABOVE the arrow.
// Also handles pipe-separated multi-equations and pure formula definitions.
// ============================================================================

function parseSingleReactionOrFormula(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;

  // Extract optional leading "Label: rest" (only if colon appears before any arrow/equals)
  let label = null;
  let expr = trimmed;
  const colonIdx = trimmed.indexOf(':');
  const firstArrowOrEq = trimmed.search(/→|⇌|⇒|=/);
  if (colonIdx > 0 && colonIdx < 42 && (firstArrowOrEq === -1 || colonIdx < firstArrowOrEq)) {
    label = trimmed.slice(0, colonIdx).trim();
    expr = trimmed.slice(colonIdx + 1).trim();
  }

  // Detect reaction arrows: "—(reagent)→", "→", "⇌", "⇒"
  const arrowRegex = /\s*(?:—\(([^)]+)\)→|(→|⇌|⇒))\s*/g;
  const hasArrow = arrowRegex.test(expr);
  arrowRegex.lastIndex = 0;

  if (!hasArrow) {
    // Formula / numeric relation card
    const eqIdx = expr.indexOf('=');
    if (eqIdx > 0) {
      return {
        kind: 'formula',
        label,
        lhs: expr.slice(0, eqIdx).trim(),
        rhs: expr.slice(eqIdx + 1).trim()
      };
    }
    return { kind: 'plain', label, text: expr };
  }

  // Split into alternating [node, { reagent, symbol }, node, ...]
  const steps = [];
  let lastIdx = 0;
  let match;
  while ((match = arrowRegex.exec(expr)) !== null) {
    const chunk = expr.slice(lastIdx, match.index).trim();
    if (chunk) steps.push({ type: 'node', text: chunk });
    steps.push({
      type: 'arrow',
      reagent: match[1] ? match[1].trim() : null,
      symbol: match[2] || '→'
    });
    lastIdx = arrowRegex.lastIndex;
  }
  const tail = expr.slice(lastIdx).trim();
  if (tail) steps.push({ type: 'node', text: tail });

  return { kind: 'reaction', label, steps };
}

export function VisualEquationsList({ equations = [] }) {
  if (!equations || equations.length === 0) return null;

  // Split any pipe-separated "A | B" entries into separate visual cards for clean reading
  const expanded = [];
  equations.forEach((line) => {
    String(line)
      .split(/\s+\|\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((part) => {
        const parsed = parseSingleReactionOrFormula(part);
        if (parsed) expanded.push(parsed);
      });
  });

  return (
    <div className="space-y-2">
      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
        Visual Equations, Reactions &amp; Formulas
      </div>
      <div className="space-y-2">
        {expanded.map((entry, idx) => (
          <div
            key={idx}
            className="p-2.5 sm:p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col gap-2"
          >
            {entry.label && (
              <span className="inline-flex self-start text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--border-subtle)]">
                {entry.label}
              </span>
            )}

            {entry.kind === 'reaction' && (
              <div className="flex flex-wrap items-center gap-y-2 gap-x-1.5">
                {entry.steps.map((st, sIdx) => {
                  if (st.type === 'node') {
                    const isFinal = sIdx === entry.steps.length - 1;
                    return (
                      <span
                        key={sIdx}
                        className={`px-2.5 py-1.5 rounded-lg font-mono text-xs sm:text-[13px] leading-snug border ${
                          isFinal
                            ? 'bg-[var(--accent-primary)]/12 border-[var(--accent-primary)]/40 text-[var(--text-primary)] font-semibold'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {st.text}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={sIdx}
                      className="inline-flex flex-col items-center justify-center px-1.5 min-w-[38px]"
                    >
                      {st.reagent && (
                        <span className="text-[10px] font-mono font-semibold text-[var(--text-accent)] bg-[var(--bg-surface)] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] whitespace-nowrap mb-0.5">
                          {st.reagent}
                        </span>
                      )}
                      <span className="text-sm font-bold text-[var(--accent-primary)] leading-none">
                        {st.symbol === '⇌' ? '⇌' : st.symbol === '⇒' ? '⇒' : '━━▶'}
                      </span>
                    </span>
                  );
                })}
              </div>
            )}

            {entry.kind === 'formula' && (
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]">
                <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/40 font-bold text-[var(--text-primary)]">
                  {entry.lhs}
                </span>
                <span className="font-bold text-[var(--accent-primary)]">=</span>
                <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] break-words">
                  {entry.rhs}
                </span>
              </div>
            )}

            {entry.kind === 'plain' && (
              <div className="font-mono text-xs sm:text-[13px] text-[var(--text-primary)] leading-relaxed">
                {entry.text}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// CUSTOM VISUAL SVG DIAGRAMS (High-contrast ivory card for Screen + A4 PDF)
// ============================================================================

const ITEM_TO_VISUAL_ID = {
  '5m-1-1': 'ad-word-problem-flow',
  '5m-1-2': 'name-reactions-hub',
  '5m-1-3': 'distinction-ladder',
  '5m-1-4': 'acidity-ewg-edg',
  '5m-1-5': 'carbonyl-reactivity',
  '5m-2-1': 'nernst-galvanic-cell',
  '5m-2-2': 'kohlrausch-dilution-graph',
  '5m-3-1': 'vbt-geometry-shapes',
  '5m-3-2': 'cft-octahedral-splitting',
  '5m-3-3': 'cis-trans-optical-isomers',
  '5m-4-3': 'redox-electron-cross',
  '5m-5-1': 'kinetics-graphs-compare',
  '4m-1-1': 'osmosis-cells-ro',
  '4m-2-1': 'acidity-ewg-edg',
  '4m-2-2': 'hi-cleavage-3cases',
  '4m-2-3': 'alcohol-oxidation-map',
  '4m-2-4': 'alcohol-oxidation-map',
  '4m-4-1': 'kinetics-graphs-compare',
  '3m-3-1': 'kinetics-graphs-compare',
  '3m-4-2': 'redox-electron-cross',
  '3m-5-1': 'sn1-vs-sn2-visual',
  '3m-6-2': 'amines-diazonium-hub',
  '4m-3-1': 'glucose-proofs-map',
  '4m-3-3': 'haworth-glucose-anomers',
  '3m-7-1': 'zwitterion-peptide-bond',
  '3m-7-7': 'dna-base-pairing',
  '2m-2-1': 'd-orbital-unpaired-chart'
};

const VISUAL_TITLES = {
  'hi-cleavage-3cases': 'Visual Guide: HI Cleavage of Ethers (3 Cases at a Glance)',
  'ad-word-problem-flow': 'Visual Flowchart: Decode ANY A→D Organic Word Problem',
  'name-reactions-hub': 'Visual Map: Carbonyl Name Reactions by Job',
  'distinction-ladder': 'Visual Decision Chart: 5 Organic Distinction Tests',
  'acidity-ewg-edg': 'Visual Concept: EWG Pull (Stronger Acid) vs EDG Push (Weaker Acid)',
  'carbonyl-reactivity': 'Visual Comparison: Why Aldehydes React Faster Than Ketones',
  'nernst-galvanic-cell': 'Visual Diagram: Galvanic Cell & Nernst Flow',
  'kohlrausch-dilution-graph': 'Visual Graph: Λm vs √c (Strong vs Weak Electrolyte)',
  'vbt-geometry-shapes': 'Visual Guide: VBT Hybridisation & Shapes (CN 4 & CN 6)',
  'cft-octahedral-splitting': 'Visual Diagram: Octahedral CFT Splitting (High Spin vs Low Spin)',
  'cis-trans-optical-isomers': 'Visual Diagram: Cis (Optically Active) vs Trans (Symmetry Plane)',
  'redox-electron-cross': 'Visual Trick: Electron-Cross Balancing of KMnO₄ & K₂Cr₂O₇',
  'kinetics-graphs-compare': 'Visual Graphs: Zero Order, First Order & Arrhenius Plots',
  'osmosis-cells-ro': 'Visual Guide: Hypotonic, Isotonic, Hypertonic & Reverse Osmosis',
  'alcohol-oxidation-map': 'Visual Map: 1°, 2°, 3° Alcohol Oxidation & Dehydration',
  'sn1-vs-sn2-visual': 'Visual Mechanism: SN2 Backside Inversion vs SN1 Carbocation',
  'amines-diazonium-hub': 'Visual Hub: Benzenediazonium Chloride (7 Direct Conversions)',
  'glucose-proofs-map': 'Visual Map: 4 Reactions That Prove Open-Chain D-Glucose Structure',
  'haworth-glucose-anomers': 'Visual Structure: Haworth Pyranose Rings — α-D-(+)-Glucose vs β-D-(+)-Glucose (Anomers)',
  'zwitterion-peptide-bond': 'Visual Structure: Amino Acid Zwitterion & Peptide Linkage (–CO–NH–)',
  'dna-base-pairing': 'Visual Diagram: DNA Complementary Double Strand (A=T & G≡C H-Bonds)',
  'd-orbital-unpaired-chart': 'Visual Strip: 3d¹ to 3d¹⁰ Box Filling & Unpaired Electrons (n)'
};

function renderDiagramSvg(visualId) {
  switch (visualId) {
    case 'hi-cleavage-3cases':
      return (
        <svg viewBox="0 0 760 225" className="w-full h-auto" role="img" aria-label="HI Cleavage of Ethers 3 Cases">
          {/* Case 1: Both 1°/2° (SN2) */}
          <rect x="8" y="10" width="238" height="205" rx="12" fill="#F0F7FF" stroke="#3B82F6" strokeWidth="1.5" />
          <rect x="20" y="20" width="214" height="24" rx="6" fill="#2563EB" />
          <text x="127" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">CASE 1: Both 1°/2° (SN2)</text>
          <text x="127" y="62" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="600">SMALLER group gets I⁻</text>
          {/* Molecule with cut line */}
          <rect x="24" y="76" width="60" height="28" rx="6" fill="#DBEAFE" stroke="#2563EB" />
          <text x="54" y="94" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">CH₃</text>
          <line x1="84" y1="90" x2="112" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          {/* Cut mark */}
          <line x1="98" y1="74" x2="98" y2="108" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="98" y="71" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">CUT</text>
          <circle cx="124" cy="90" r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="124" y="94" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">O</text>
          <line x1="136" y1="90" x2="156" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="156" y="76" width="76" height="28" rx="6" fill="#FFFFFF" stroke="#64748B" />
          <text x="194" y="94" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">CH₂CH₃</text>
          {/* Labels under arrows */}
          <text x="54" y="122" textAnchor="middle" fill="#2563EB" fontSize="10.5" fontWeight="700">← gets I</text>
          <text x="180" y="122" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">gets H →</text>
          <text x="127" y="143" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">↓  + HI</text>
          <rect x="24" y="153" width="206" height="48" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="127" y="173" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">CH₃–I  +  C₂H₅–OH</text>
          <text x="127" y="191" textAnchor="middle" fill="#475569" fontSize="10">Less crowded carbon attacked by I⁻</text>

          {/* Case 2: One 3° or Benzyl (SN1) */}
          <rect x="261" y="10" width="238" height="205" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <rect x="273" y="20" width="214" height="24" rx="6" fill="#EA580C" />
          <text x="380" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">CASE 2: 3° / Benzyl (SN1)</text>
          <text x="380" y="62" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="600">3° / BENZYL group gets I⁻!</text>
          <rect x="276" y="76" width="84" height="28" rx="6" fill="#FFEDD5" stroke="#EA580C" />
          <text x="318" y="94" textAnchor="middle" fill="#9A3412" fontSize="11.5" fontWeight="700">(CH₃)₃C</text>
          <line x1="360" y1="90" x2="388" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="374" y1="74" x2="374" y2="108" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="374" y="71" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">CUT</text>
          <circle cx="400" cy="90" r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="400" y="94" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">O</text>
          <line x1="412" y1="90" x2="430" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="430" y="76" width="56" height="28" rx="6" fill="#FFFFFF" stroke="#64748B" />
          <text x="458" y="94" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">C₂H₅</text>
          <text x="318" y="122" textAnchor="middle" fill="#EA580C" fontSize="10.5" fontWeight="700">stable 3° C⁺ → gets I</text>
          <text x="452" y="122" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">gets H</text>
          <text x="380" y="143" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">↓  + HI</text>
          <rect x="276" y="153" width="208" height="48" rx="8" fill="#FFFFFF" stroke="#FDBA74" />
          <text x="380" y="173" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="700">(CH₃)₃C–I  +  C₂H₅–OH</text>
          <text x="380" y="191" textAnchor="middle" fill="#475569" fontSize="10">Forms stable 3° carbocation first</text>

          {/* Case 3: Aryl Alkyl Ether */}
          <rect x="514" y="10" width="238" height="205" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <rect x="526" y="20" width="214" height="24" rx="6" fill="#DC2626" />
          <text x="633" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">CASE 3: Aryl–O–R (Anisole)</text>
          <text x="633" y="62" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">Ar–O bond NEVER breaks!</text>
          <rect x="528" y="76" width="60" height="28" rx="6" fill="#FFFFFF" stroke="#64748B" />
          <text x="558" y="94" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">C₆H₅</text>
          <line x1="588" y1="88" x2="618" y2="88" stroke="#991B1B" strokeWidth="2" />
          <line x1="588" y1="93" x2="618" y2="93" stroke="#991B1B" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="603" y="73" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">✕ STRONG</text>
          <circle cx="630" cy="90" r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="630" y="94" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">O</text>
          <line x1="642" y1="90" x2="674" y2="90" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="658" y1="74" x2="658" y2="108" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
          <text x="658" y="71" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">CUT</text>
          <rect x="674" y="76" width="62" height="28" rx="6" fill="#FEE2E2" stroke="#DC2626" />
          <text x="705" y="94" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">CH₃</text>
          <text x="585" y="122" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">forms Phenol</text>
          <text x="705" y="122" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">gets I</text>
          <text x="633" y="143" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">↓  + HI</text>
          <rect x="528" y="153" width="210" height="48" rx="8" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="633" y="173" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">C₆H₅–OH  +  CH₃–I</text>
          <text x="633" y="191" textAnchor="middle" fill="#475569" fontSize="10">Resonance gives partial double bond</text>
        </svg>
      );

    case 'ad-word-problem-flow':
      return (
        <svg viewBox="0 0 760 175" className="w-full h-auto" role="img" aria-label="A to D Word Problem Flowchart">
          {/* Step 1 */}
          <rect x="10" y="18" width="168" height="138" rx="10" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="94" y="38" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="700">1. FORMULA CHECK</text>
          <text x="94" y="60" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">C ≈ H (C₈H₈O)</text>
          <text x="94" y="76" textAnchor="middle" fill="#0284C7" fontSize="10.5">→ Benzene ring (6C)</text>
          <line x1="26" y1="90" x2="162" y2="90" stroke="#BAE6FD" />
          <text x="94" y="110" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">H ≈ 2×C (C₅H₁₀O)</text>
          <text x="94" y="126" textAnchor="middle" fill="#0284C7" fontSize="10.5">→ Open chain</text>
          <text x="94" y="146" textAnchor="middle" fill="#64748B" fontSize="9.5">Subtract 6C for ring</text>

          <text x="190" y="92" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">→</text>

          {/* Step 2 */}
          <rect x="202" y="18" width="176" height="138" rx="10" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="1.5" />
          <text x="290" y="38" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="700">2. TEST DECODER</text>
          <text x="214" y="60" fill="#1E293B" fontSize="10.5">• 2,4-DNP (+) → C=O</text>
          <text x="214" y="79" fill="#1E293B" fontSize="10.5">• Tollens (+) → Aldehyde</text>
          <text x="214" y="98" fill="#1E293B" fontSize="10.5">• Tollens (−) → Ketone</text>
          <text x="214" y="117" fill="#1E293B" fontSize="10.5">• I₂/NaOH → CH₃–CO–</text>
          <text x="214" y="136" fill="#1E293B" fontSize="10.5">• NaHCO₃ → –COOH</text>

          <text x="390" y="92" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">→</text>

          {/* Step 3 */}
          <rect x="402" y="18" width="182" height="138" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
          <text x="493" y="38" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">3. REAGENT CLUES</text>
          <text x="414" y="60" fill="#1E293B" fontSize="10.5">• dil. NaOH → Aldol (α-H)</text>
          <text x="414" y="79" fill="#1E293B" fontSize="10.5">• conc. NaOH → Cannizzaro</text>
          <text x="414" y="98" fill="#1E293B" fontSize="10.5">• KMnO₄/CrO₃ → –COOH</text>
          <text x="414" y="117" fill="#1E293B" fontSize="10.5">• LiAlH₄ → 1° Alcohol</text>
          <text x="414" y="136" fill="#1E293B" fontSize="10.5">• Zn–Hg/HCl → C=O to CH₂</text>

          <text x="596" y="92" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">→</text>

          {/* Step 4 */}
          <rect x="608" y="18" width="142" height="138" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="679" y="38" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">4. VERIFY</text>
          <text x="679" y="68" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Match C, H, O</text>
          <text x="679" y="86" textAnchor="middle" fill="#1E293B" fontSize="10.5">counts with formula</text>
          <text x="679" y="112" textAnchor="middle" fill="#6D28D9" fontSize="10.5" fontWeight="700">Write balanced</text>
          <text x="679" y="128" textAnchor="middle" fill="#6D28D9" fontSize="10.5" fontWeight="700">equations for A→D</text>
        </svg>
      );

    case 'name-reactions-hub':
      return (
        <svg viewBox="0 0 760 175" className="w-full h-auto" role="img" aria-label="Carbonyl Name Reactions by Job">
          <rect x="10" y="14" width="175" height="148" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="97" y="34" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">MAKE –CHO</text>
          <text x="20" y="58" fill="#1E293B" fontSize="10.5" fontWeight="600">• Rosenmund:</text>
          <text x="26" y="72" fill="#475569" fontSize="10">R–COCl + H₂/Pd–BaSO₄</text>
          <text x="20" y="92" fill="#1E293B" fontSize="10.5" fontWeight="600">• Stephen:</text>
          <text x="26" y="106" fill="#475569" fontSize="10">R–CN + SnCl₂/HCl</text>
          <text x="20" y="126" fill="#1E293B" fontSize="10.5" fontWeight="600">• Etard:</text>
          <text x="26" y="140" fill="#475569" fontSize="10">Toluene + CrO₂Cl₂/CS₂</text>

          <rect x="198" y="14" width="175" height="148" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="285" y="34" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">WIPE C=O → CH₂</text>
          <text x="208" y="62" fill="#1E293B" fontSize="10.5" fontWeight="600">• Clemmensen (Acid):</text>
          <text x="214" y="78" fill="#475569" fontSize="10">Zn–Hg / conc. HCl</text>
          <text x="208" y="108" fill="#1E293B" fontSize="10.5" fontWeight="600">• Wolff–Kishner (Base):</text>
          <text x="214" y="124" fill="#475569" fontSize="10">NH₂NH₂ + KOH/glycol</text>
          <text x="214" y="144" fill="#047857" fontSize="9.5">Both remove =O cleanly</text>

          <rect x="386" y="14" width="175" height="148" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="473" y="34" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">BASE REACTIONS</text>
          <text x="396" y="60" fill="#1E293B" fontSize="10.5" fontWeight="600">• Aldol (HAS α-H):</text>
          <text x="402" y="75" fill="#475569" fontSize="10">dil. NaOH → β-hydroxy</text>
          <text x="402" y="89" fill="#475569" fontSize="10">heat → C=C–C=O</text>
          <text x="396" y="114" fill="#1E293B" fontSize="10.5" fontWeight="600">• Cannizzaro (NO α-H):</text>
          <text x="402" y="129" fill="#475569" fontSize="10">conc. NaOH →</text>
          <text x="402" y="143" fill="#475569" fontSize="10">Alcohol + Salt</text>

          <rect x="574" y="14" width="176" height="148" rx="10" fill="#FDF2F8" stroke="#DB2777" strokeWidth="1.5" />
          <text x="662" y="34" textAnchor="middle" fill="#BE185D" fontSize="11" fontWeight="700">SELECTIVE &amp; HVZ</text>
          <text x="584" y="60" fill="#1E293B" fontSize="10.5" fontWeight="600">• HVZ (α-H acid):</text>
          <text x="590" y="75" fill="#475569" fontSize="10">X₂ / red P → α-halo acid</text>
          <text x="584" y="100" fill="#1E293B" fontSize="10.5" fontWeight="600">• NaBH₄ (Mild):</text>
          <text x="590" y="115" fill="#475569" fontSize="10">Reduces C=O, NOT ester</text>
          <text x="584" y="138" fill="#1E293B" fontSize="10.5" fontWeight="600">• CrO₃: 2° OH → Ketone</text>
        </svg>
      );

    case 'distinction-ladder':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="5 Organic Distinction Tests">
          {[
            { x: 10, bg: '#FEF2F2', bd: '#DC2626', title: '1. NaHCO₃', test: 'Brisk CO₂ fizz', yes: '–COOH (Acids)', no: 'Phenol / Alcohol' },
            { x: 160, bg: '#F5F3FF', bd: '#7C3AED', title: '2. Neutral FeCl₃', test: 'Violet colour', yes: 'Phenols (Ar–OH)', no: 'Alcohols (R–OH)' },
            { x: 310, bg: '#F8FAFC', bd: '#475569', title: '3. Tollens’', test: 'Silver Mirror', yes: 'ALL Aldehydes', no: 'Ketones' },
            { x: 460, bg: '#FFF7ED', bd: '#EA580C', title: '4. Fehling’s', test: 'Brick-Red ppt', yes: 'Aliphatic –CHO', no: 'Benzaldehyde / Ketone' },
            { x: 610, bg: '#FEFCE8', bd: '#CA8A04', title: '5. Iodoform', test: 'Yellow CHI₃ ppt', yes: 'CH₃CO– / CH₃CH(OH)–', no: 'Propanal / Pentan-3-one' }
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y="12" width="140" height="132" rx="10" fill={c.bg} stroke={c.bd} strokeWidth="1.5" />
              <rect x={c.x + 10} y="20" width="120" height="22" rx="5" fill={c.bd} />
              <text x={c.x + 70} y="35" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">{c.title}</text>
              <text x={c.x + 70} y="60" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">{c.test}</text>
              <text x={c.x + 70} y="86" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="700">✓ {c.yes}</text>
              <line x1={c.x + 16} y1="98" x2={c.x + 124} y2="98" stroke="#CBD5E1" />
              <text x={c.x + 70} y="116" textAnchor="middle" fill="#B91C1C" fontSize="9.5">✕ {c.no}</text>
              <text x={c.x + 70} y="132" textAnchor="middle" fill="#64748B" fontSize="9">(No reaction)</text>
            </g>
          ))}
        </svg>
      );

    case 'acidity-ewg-edg':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="EWG vs EDG Acidity Effect">
          <rect x="12" y="12" width="356" height="130" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="190" y="34" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">EWG (–NO₂, –CN, –F, –Cl) → STRONGER ACID</text>
          <rect x="46" y="52" width="64" height="32" rx="7" fill="#D1FAE5" stroke="#059669" />
          <text x="78" y="72" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">EWG</text>
          <text x="148" y="72" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="700">◀━━━</text>
          <rect x="184" y="52" width="136" height="32" rx="7" fill="#FFFFFF" stroke="#059669" />
          <text x="252" y="72" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">CH₂–COO⁻ / ArO⁻</text>
          <text x="190" y="106" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="600">Pulls electron density away → spreads negative charge</text>
          <text x="190" y="125" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">Anion MORE stable ⇒ Lower pKa (Higher Ka)</text>

          <rect x="392" y="12" width="356" height="130" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="570" y="34" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">EDG (–CH₃, –OCH₃) → WEAKER ACID</text>
          <rect x="426" y="52" width="64" height="32" rx="7" fill="#FEE2E2" stroke="#DC2626" />
          <text x="458" y="72" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700">EDG</text>
          <text x="528" y="72" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="700">━━━▶</text>
          <rect x="564" y="52" width="136" height="32" rx="7" fill="#FFFFFF" stroke="#DC2626" />
          <text x="632" y="72" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">CH₂–COO⁻ / ArO⁻</text>
          <text x="570" y="106" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">Pushes more electrons onto –O⁻ → intensifies charge</text>
          <text x="570" y="125" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="700">Anion LESS stable ⇒ Higher pKa (Lower Ka)</text>
        </svg>
      );

    case 'carbonyl-reactivity':
      return (
        <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="Aldehyde vs Ketone Reactivity">
          <rect x="14" y="12" width="350" height="126" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="189" y="34" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">ALDEHYDE (Faster Attack)</text>
          <text x="115" y="76" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="700">R — C(δ+) = O</text>
          <text x="115" y="96" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">| H (tiny!)</text>
          <rect x="200" y="52" width="150" height="64" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="275" y="72" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">• Only 1 +I alkyl group</text>
          <text x="275" y="90" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">• Open space for Nu⁻</text>
          <text x="275" y="108" textAnchor="middle" fill="#047857" fontSize="10">Stronger δ+ on carbon</text>

          <rect x="396" y="12" width="350" height="126" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="571" y="34" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="700">KETONE (Slower Attack)</text>
          <text x="495" y="76" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="700">R — C(weak δ+) = O</text>
          <text x="495" y="96" textAnchor="middle" fill="#EA580C" fontSize="11" fontWeight="700">| R′ (bulky!)</text>
          <rect x="582" y="52" width="150" height="64" rx="8" fill="#FFFFFF" stroke="#FDBA74" />
          <text x="657" y="72" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="700">• Two +I alkyl groups</text>
          <text x="657" y="90" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="700">• Steric crowding</text>
          <text x="657" y="108" textAnchor="middle" fill="#C2410C" fontSize="10">Blocks approaching Nu⁻</text>
        </svg>
      );

    case 'nernst-galvanic-cell':
      return (
        <svg viewBox="0 0 760 185" className="w-full h-auto" role="img" aria-label="Galvanic Cell Diagram">
          {/* Anode beaker */}
          <rect x="36" y="72" width="180" height="96" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <rect x="74" y="42" width="24" height="92" rx="4" fill="#EF4444" />
          <text x="86" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">−</text>
          <text x="126" y="154" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">ANODE (Lower E°)</text>
          <text x="155" y="102" textAnchor="middle" fill="#7F1D1D" fontSize="10.5" fontWeight="600">Oxidation</text>
          <text x="155" y="118" textAnchor="middle" fill="#7F1D1D" fontSize="10">M → Mⁿ⁺ + ne⁻</text>

          {/* Cathode beaker */}
          <rect x="544" y="72" width="180" height="96" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <rect x="662" y="42" width="24" height="92" rx="4" fill="#2563EB" />
          <text x="674" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">+</text>
          <text x="634" y="154" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">CATHODE (Higher E°)</text>
          <text x="600" y="102" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="600">Reduction</text>
          <text x="600" y="118" textAnchor="middle" fill="#1E3A8A" fontSize="10">Mᵐ⁺ + me⁻ → M</text>

          {/* External wire + electron flow */}
          <path d="M 86 42 L 86 20 L 674 20 L 674 42" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="304" y="8" width="152" height="24" rx="12" fill="#1E293B" />
          <text x="380" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">e⁻ flow: Anode ━━▶ Cathode</text>

          {/* Salt bridge */}
          <path d="M 190 104 L 190 56 L 570 56 L 570 104" fill="none" stroke="#D97706" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" />
          <path d="M 190 104 L 190 56 L 570 56 L 570 104" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <rect x="310" y="46" width="140" height="20" rx="6" fill="#FEF3C7" stroke="#D97706" />
          <text x="380" y="60" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="700">Salt Bridge (KCl / KNO₃)</text>

          {/* Center Formula Box */}
          <rect x="242" y="88" width="276" height="76" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="380" y="108" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">E°cell = E°cathode − E°anode</text>
          <text x="380" y="128" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">Ecell = E°cell − (0.059 / n) log Q</text>
          <text x="380" y="148" textAnchor="middle" fill="#475569" fontSize="10">LOAN: Left • Oxidation • Anode • Negative</text>
        </svg>
      );

    case 'kohlrausch-dilution-graph':
      return (
        <svg viewBox="0 0 760 175" className="w-full h-auto" role="img" aria-label="Molar Conductivity vs Square Root Concentration">
          {/* Axes */}
          <line x1="80" y1="20" x2="80" y2="142" stroke="#1E293B" strokeWidth="2" />
          <line x1="80" y1="142" x2="380" y2="142" stroke="#1E293B" strokeWidth="2" />
          <text x="42" y="84" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="700">Λm</text>
          <text x="230" y="162" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="700">√c  (Dilution increases ◀━━)</text>

          {/* Strong electrolyte line */}
          <line x1="80" y1="44" x2="345" y2="72" stroke="#2563EB" strokeWidth="2.8" />
          <circle cx="80" cy="44" r="4" fill="#2563EB" />
          <text x="64" y="48" textAnchor="end" fill="#2563EB" fontSize="10.5" fontWeight="700">Λ°m</text>
          <text x="250" y="54" fill="#1D4ED8" fontSize="11" fontWeight="700">Strong (KCl) — Linear</text>

          {/* Weak electrolyte steep curve */}
          <path d="M 90 28 Q 108 118 345 130" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="235" y="114" fill="#B91C1C" fontSize="11" fontWeight="700">Weak (CH₃COOH) — Steep curve</text>

          {/* Right explanation panel */}
          <rect x="420" y="18" width="326" height="136" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="583" y="40" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">Why Both Curves Behave Differently</text>
          <text x="434" y="64" fill="#1D4ED8" fontSize="10.5" fontWeight="700">• Strong Electrolyte (KCl):</text>
          <text x="444" y="80" fill="#475569" fontSize="10">Already 100% ionised; gentle linear rise allows extrapolation to Λ°m.</text>
          <text x="434" y="106" fill="#B91C1C" fontSize="10.5" fontWeight="700">• Weak Electrolyte (CH₃COOH):</text>
          <text x="444" y="122" fill="#475569" fontSize="10">Steep rise near c→0 (α jumps!) so use Kohlrausch’s Law</text>
          <text x="444" y="138" fill="#475569" fontSize="10">to find Λ°m indirectly, then α = Λm / Λ°m.</text>
        </svg>
      );

    case 'vbt-geometry-shapes':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="VBT Shapes Comparison">
          {/* Square Planar */}
          <rect x="12" y="12" width="234" height="142" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="129" y="32" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">CN = 4 • dsp² (Strong Ligand)</text>
          <polygon points="129,48 182,78 129,108 76,78" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <circle cx="129" cy="78" r="7" fill="#1D4ED8" />
          <text x="129" y="128" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Square Planar</text>
          <text x="129" y="144" textAnchor="middle" fill="#475569" fontSize="10">e.g. [Ni(CN)₄]²⁻ (Diamagnetic)</text>

          {/* Tetrahedral */}
          <rect x="263" y="12" width="234" height="142" rx="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="380" y="32" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontWeight="700">CN = 4 • sp³ (Weak / d¹⁰)</text>
          <line x1="380" y1="48" x2="380" y2="80" stroke="#EA580C" strokeWidth="2.2" />
          <line x1="380" y1="80" x2="338" y2="106" stroke="#EA580C" strokeWidth="2.2" />
          <line x1="380" y1="80" x2="422" y2="106" stroke="#EA580C" strokeWidth="2.2" />
          <line x1="380" y1="80" x2="380" y2="104" stroke="#EA580C" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="380" cy="80" r="7" fill="#EA580C" />
          <text x="380" y="128" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Tetrahedral (109.5°)</text>
          <text x="380" y="144" textAnchor="middle" fill="#475569" fontSize="10">[NiCl₄]²⁻ (n=2) • [Ni(CO)₄] (n=0)</text>

          {/* Octahedral */}
          <rect x="514" y="12" width="234" height="142" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="631" y="32" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="700">CN = 6 • d²sp³ or sp³d²</text>
          <polygon points="631,58 684,78 631,98 578,78" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
          <line x1="631" y1="42" x2="631" y2="112" stroke="#059669" strokeWidth="2.2" />
          <circle cx="631" cy="78" r="7" fill="#059669" />
          <text x="631" y="128" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Octahedral (Inner vs Outer)</text>
          <text x="631" y="144" textAnchor="middle" fill="#475569" fontSize="10">[Co(NH₃)₆]³⁺ d²sp³ • [CoF₆]³⁻ sp³d²</text>
        </svg>
      );

    case 'cft-octahedral-splitting':
      return (
        <svg viewBox="0 0 760 195" className="w-full h-auto" role="img" aria-label="Octahedral CFT Splitting Diagram">
          {/* Free ion 5 d-orbitals */}
          <text x="95" y="24" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Free Metal Ion</text>
          <text x="95" y="38" textAnchor="middle" fill="#64748B" fontSize="10">(5 equal d-orbitals)</text>
          {[32, 58, 84, 110, 136].map((x, idx) => (
            <rect key={idx} x={x} y="92" width="22" height="20" rx="3" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
          ))}

          {/* Splitting dashed lines */}
          <line x1="168" y1="102" x2="232" y2="56" stroke="#94A3B8" strokeDasharray="4 3" />
          <line x1="168" y1="102" x2="232" y2="146" stroke="#94A3B8" strokeDasharray="4 3" />

          {/* High Spin d4 (Δo < P) */}
          <rect x="225" y="10" width="248" height="175" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="349" y="30" textAnchor="middle" fill="#9A3412" fontSize="11.5" fontWeight="700">HIGH SPIN (Weak Ligand: Δo &lt; P)</text>
          {/* eg boxes */}
          <text x="275" y="64" fill="#C2410C" fontSize="11" fontWeight="700">eg</text>
          <rect x="302" y="48" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
          <text x="318" y="65" textAnchor="middle" fill="#EA580C" fontSize="14" fontWeight="700">↑</text>
          <rect x="342" y="48" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
          {/* Δo arrow */}
          <line x1="425" y1="54" x2="425" y2="136" stroke="#EA580C" strokeWidth="1.5" />
          <text x="444" y="99" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="700">Δo</text>
          <text x="444" y="112" textAnchor="middle" fill="#9A3412" fontSize="9">(small)</text>
          {/* t2g boxes */}
          <text x="270" y="140" fill="#C2410C" fontSize="11" fontWeight="700">t₂g</text>
          {[302, 342, 382].map((x, idx) => (
            <g key={idx}>
              <rect x={x} y="124" width="32" height="24" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.5" />
              <text x={x + 16} y="141" textAnchor="middle" fill="#9A3412" fontSize="14" fontWeight="700">↑</text>
            </g>
          ))}
          <text x="349" y="172" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="700">Example d⁴ → t₂g³ eg¹ (4 unpaired e⁻)</text>

          {/* Low Spin d4 (Δo > P) */}
          <rect x="492" y="10" width="256" height="175" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="620" y="30" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">LOW SPIN (Strong Ligand: Δo &gt; P)</text>
          <text x="540" y="60" fill="#1D4ED8" fontSize="11" fontWeight="700">eg</text>
          <rect x="566" y="44" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="606" y="44" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <line x1="696" y1="48" x2="696" y2="142" stroke="#2563EB" strokeWidth="1.8" />
          <text x="718" y="96" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">Δo</text>
          <text x="718" y="109" textAnchor="middle" fill="#1E40AF" fontSize="9">(large)</text>
          <text x="536" y="144" fill="#1D4ED8" fontSize="11" fontWeight="700">t₂g</text>
          <rect x="566" y="128" width="32" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <text x="582" y="145" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">↑↓</text>
          <rect x="606" y="128" width="32" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <text x="622" y="145" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">↑</text>
          <rect x="646" y="128" width="32" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <text x="662" y="145" textAnchor="middle" fill="#1E40AF" fontSize="14" fontWeight="700">↑</text>
          <text x="620" y="172" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="700">Example d⁴ → t₂g⁴ eg⁰ (2 unpaired e⁻)</text>
        </svg>
      );

    case 'cis-trans-optical-isomers':
      return (
        <svg viewBox="0 0 760 170" className="w-full h-auto" role="img" aria-label="Cis and Trans Isomers of [Co(en)2Cl2]+">
          {/* Cis d & l pair */}
          <rect x="12" y="10" width="470" height="150" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="247" y="30" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">CIS-[Co(en)₂Cl₂]⁺ — OPTICALLY ACTIVE (d &amp; l Mirror Images)</text>
          {/* Left cis (d) */}
          <circle cx="122" cy="88" r="14" fill="#059669" />
          <text x="122" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Co</text>
          <line x1="122" y1="74" x2="122" y2="48" stroke="#0F172A" strokeWidth="2" />
          <text x="122" y="44" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <line x1="136" y1="88" x2="168" y2="88" stroke="#0F172A" strokeWidth="2" />
          <text x="180" y="92" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <path d="M 108 88 Q 74 62 110 124" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <text x="72" y="92" fill="#1D4ED8" fontSize="10" fontWeight="700">en</text>
          <text x="122" y="146" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">d-isomer (Cl adjacent)</text>

          {/* Mirror plane */}
          <line x1="247" y1="42" x2="247" y2="146" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
          <text x="247" y="156" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">MIRROR</text>

          {/* Right cis (l) */}
          <circle cx="372" cy="88" r="14" fill="#059669" />
          <text x="372" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Co</text>
          <line x1="372" y1="74" x2="372" y2="48" stroke="#0F172A" strokeWidth="2" />
          <text x="372" y="44" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <line x1="358" y1="88" x2="326" y2="88" stroke="#0F172A" strokeWidth="2" />
          <text x="314" y="92" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <path d="M 386 88 Q 420 62 384 124" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <text x="412" y="92" fill="#1D4ED8" fontSize="10" fontWeight="700">en</text>
          <text x="372" y="146" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">l-isomer (non-superimposable)</text>

          {/* Trans */}
          <rect x="498" y="10" width="250" height="150" rx="12" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="623" y="30" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">TRANS — OPTICALLY INACTIVE</text>
          <circle cx="623" cy="88" r="14" fill="#64748B" />
          <text x="623" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">Co</text>
          <line x1="623" y1="74" x2="623" y2="48" stroke="#0F172A" strokeWidth="2" />
          <text x="623" y="44" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <line x1="623" y1="102" x2="623" y2="128" stroke="#0F172A" strokeWidth="2" />
          <text x="623" y="139" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">Cl</text>
          <line x1="556" y1="88" x2="690" y2="88" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="568" y="80" fill="#1D4ED8" fontSize="10" fontWeight="700">en</text>
          <text x="676" y="80" fill="#1D4ED8" fontSize="10" fontWeight="700">en</text>
          <text x="623" y="153" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700">Plane of symmetry → Inactive</text>
        </svg>
      );

    case 'redox-electron-cross':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Electron Cross Method for KMnO4">
          <rect x="14" y="14" width="220" height="54" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="124" y="36" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="700">MnO₄⁻ (+7) → Mn²⁺ (+2)</text>
          <text x="124" y="56" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="700">Gains 5 e⁻</text>

          <rect x="14" y="86" width="220" height="54" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="124" y="108" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="700">C₂O₄²⁻ (+3) → 2 CO₂ (+4)</text>
          <text x="124" y="128" textAnchor="middle" fill="#2563EB" fontSize="11" fontWeight="700">Loses 2 e⁻</text>

          {/* Cross arrows */}
          <line x1="242" y1="42" x2="328" y2="112" stroke="#7C3AED" strokeWidth="2.5" />
          <line x1="242" y1="112" x2="328" y2="42" stroke="#2563EB" strokeWidth="2.5" />
          <rect x="262" y="64" width="46" height="24" rx="6" fill="#FEF3C7" stroke="#D97706" />
          <text x="285" y="80" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">CROSS</text>

          {/* Multipliers */}
          <rect x="336" y="18" width="90" height="44" rx="8" fill="#DBEAFE" stroke="#2563EB" />
          <text x="381" y="45" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="700">× 2 MnO₄⁻</text>
          <rect x="336" y="92" width="90" height="44" rx="8" fill="#EDE9FE" stroke="#7C3AED" />
          <text x="381" y="119" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="700">× 5 C₂O₄²⁻</text>

          <text x="444" y="82" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">⇒</text>

          {/* Result */}
          <rect x="462" y="20" width="284" height="114" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="604" y="44" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">Then Balance O with H₂O &amp; H with H⁺:</text>
          <text x="604" y="74" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺</text>
          <text x="604" y="94" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">→ 2Mn²⁺ + 10CO₂ + 8H₂O</text>
          <text x="604" y="120" textAnchor="middle" fill="#475569" fontSize="10">Works identically for Fe²⁺ (1e⁻), I⁻ (2e⁻), Cr₂O₇²⁻ (6e⁻)!</text>
        </svg>
      );

    case 'kinetics-graphs-compare':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Zero Order, First Order and Arrhenius Graphs">
          {[
            { x: 14, color: '#2563EB', bg: '#EFF6FF', title: 'ZERO ORDER', yAxis: '[R]', xAxis: 'Time t', slope: 'Slope = −k', extra: 'k = mol L⁻¹ s⁻¹' },
            { x: 264, color: '#059669', bg: '#ECFDF5', title: 'FIRST ORDER', yAxis: 'ln [R]', xAxis: 'Time t', slope: 'Slope = −k', extra: 'k = s⁻¹  •  t₁/₂ const' },
            { x: 514, color: '#EA580C', bg: '#FFF7ED', title: 'ARRHENIUS PLOT', yAxis: 'ln k', xAxis: '1 / T', slope: 'Slope = −Ea / R', extra: 'Intercept = ln A' }
          ].map((g, idx) => (
            <g key={idx}>
              <rect x={g.x} y="10" width="232" height="146" rx="12" fill={g.bg} stroke={g.color} strokeWidth="1.5" />
              <text x={g.x + 116} y="28" textAnchor="middle" fill={g.color} fontSize="11" fontWeight="700">{g.title}</text>
              <line x1={g.x + 48} y1="42" x2={g.x + 48} y2="112" stroke="#1E293B" strokeWidth="1.8" />
              <line x1={g.x + 48} y1="112" x2={g.x + 206} y2="112" stroke="#1E293B" strokeWidth="1.8" />
              <line x1={g.x + 52} y1="48" x2={g.x + 194} y2="104" stroke={g.color} strokeWidth="2.8" />
              <text x={g.x + 26} y="80" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="700">{g.yAxis}</text>
              <text x={g.x + 128} y="126" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="600">{g.xAxis}</text>
              <text x={g.x + 148} y="66" textAnchor="middle" fill={g.color} fontSize="10" fontWeight="700">{g.slope}</text>
              <text x={g.x + 116} y="145" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">{g.extra}</text>
            </g>
          ))}
        </svg>
      );

    case 'osmosis-cells-ro':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Hypotonic Isotonic Hypertonic and Reverse Osmosis">
          {/* Hypotonic */}
          <rect x="10" y="12" width="176" height="142" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="98" y="32" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">HYPOTONIC (&lt;0.9%)</text>
          <circle cx="98" cy="82" r="28" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" />
          <text x="98" y="86" textAnchor="middle" fill="#7F1D1D" fontSize="10.5" fontWeight="700">SWELLS</text>
          <text x="52" y="86" fill="#2563EB" fontSize="12" fontWeight="700">→</text>
          <text x="136" y="86" fill="#2563EB" fontSize="12" fontWeight="700">←</text>
          <text x="98" y="130" textAnchor="middle" fill="#1E3A8A" fontSize="10">Water enters (Endosmosis)</text>
          <text x="98" y="144" textAnchor="middle" fill="#64748B" fontSize="9.5">e.g. Raisins in water</text>

          {/* Isotonic */}
          <rect x="198" y="12" width="176" height="142" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="286" y="32" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">ISOTONIC (0.9% NaCl)</text>
          <circle cx="286" cy="82" r="20" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" />
          <text x="286" y="86" textAnchor="middle" fill="#7F1D1D" fontSize="10" fontWeight="700">NORMAL</text>
          <text x="286" y="130" textAnchor="middle" fill="#065F46" fontSize="10">No net flow (π₁ = π₂)</text>
          <text x="286" y="144" textAnchor="middle" fill="#64748B" fontSize="9.5">Safe for IV saline drip</text>

          {/* Hypertonic */}
          <rect x="386" y="12" width="176" height="142" rx="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="474" y="32" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="700">HYPERTONIC (&gt;0.9%)</text>
          <ellipse cx="474" cy="82" rx="14" ry="20" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" />
          <text x="474" y="86" textAnchor="middle" fill="#7F1D1D" fontSize="9.5" fontWeight="700">SHRINK</text>
          <text x="440" y="86" fill="#EA580C" fontSize="12" fontWeight="700">←</text>
          <text x="500" y="86" fill="#EA580C" fontSize="12" fontWeight="700">→</text>
          <text x="474" y="130" textAnchor="middle" fill="#9A3412" fontSize="10">Water leaves (Plasmolysis)</text>
          <text x="474" y="144" textAnchor="middle" fill="#64748B" fontSize="9.5">e.g. RBCs in 1.5% NaCl</text>

          {/* Reverse Osmosis */}
          <rect x="574" y="12" width="176" height="142" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="662" y="32" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">REVERSE OSMOSIS</text>
          <rect x="586" y="54" width="66" height="48" rx="6" fill="#DBEAFE" stroke="#2563EB" />
          <text x="619" y="76" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="700">Sea Water</text>
          <text x="619" y="92" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="700">P &gt; π ↓</text>
          <line x1="662" y1="50" x2="662" y2="108" stroke="#7C3AED" strokeWidth="3" strokeDasharray="4 3" />
          <rect x="672" y="54" width="66" height="48" rx="6" fill="#FFFFFF" stroke="#059669" />
          <text x="705" y="76" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">Pure H₂O</text>
          <text x="705" y="92" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">━━▶</text>
          <text x="662" y="130" textAnchor="middle" fill="#5B21B6" fontSize="10" fontWeight="600">Desalination of sea water</text>
          <text x="662" y="144" textAnchor="middle" fill="#64748B" fontSize="9.5">SPM = Cellulose acetate</text>
        </svg>
      );

    case 'alcohol-oxidation-map':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Alcohol Oxidation and Dehydration Map">
          {/* 1° Alcohol */}
          <rect x="14" y="14" width="110" height="42" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="69" y="39" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">1° Alcohol</text>
          <line x1="124" y1="26" x2="216" y2="26" stroke="#059669" strokeWidth="2" />
          <text x="170" y="21" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">PCC / CrO₃</text>
          <rect x="218" y="10" width="116" height="30" rx="6" fill="#ECFDF5" stroke="#059669" />
          <text x="276" y="29" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Aldehyde (–CHO)</text>

          <line x1="124" y1="48" x2="216" y2="62" stroke="#DC2626" strokeWidth="2" />
          <text x="170" y="67" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="700">KMnO₄ / K₂Cr₂O₇</text>
          <rect x="218" y="48" width="116" height="30" rx="6" fill="#FEF2F2" stroke="#DC2626" />
          <text x="276" y="67" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">Acid (–COOH)</text>

          {/* 2° & 3° Alcohol */}
          <rect x="14" y="92" width="110" height="30" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="69" y="111" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">2° Alcohol</text>
          <text x="170" y="111" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">—(CrO₃ / Cu)→</text>
          <rect x="218" y="92" width="116" height="30" rx="6" fill="#FEF3C7" stroke="#D97706" />
          <text x="276" y="111" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Ketone (&gt;C=O)</text>

          <rect x="14" y="128" width="110" height="28" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="69" y="146" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">3° Alcohol</text>
          <text x="170" y="146" textAnchor="middle" fill="#6D28D9" fontSize="10" fontWeight="700">—(Cu, 573 K)→</text>
          <rect x="218" y="128" width="116" height="28" rx="6" fill="#EDE9FE" stroke="#7C3AED" />
          <text x="276" y="146" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">Alkene (no α-H!)</text>

          {/* Right: Ethanol H2SO4 Temperature Trap */}
          <rect x="378" y="14" width="368" height="140" rx="12" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <text x="562" y="34" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">ETHANOL + conc. H₂SO₄ TEMPERATURE TRAP</text>
          <rect x="394" y="72" width="96" height="34" rx="8" fill="#DBEAFE" stroke="#2563EB" />
          <text x="442" y="93" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">CH₃CH₂OH</text>
          <line x1="490" y1="80" x2="578" y2="62" stroke="#DC2626" strokeWidth="2" />
          <text x="534" y="62" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">443 K (Hot)</text>
          <rect x="582" y="46" width="150" height="34" rx="8" fill="#FEE2E2" stroke="#DC2626" />
          <text x="657" y="67" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">CH₂=CH₂ (Ethene)</text>

          <line x1="490" y1="98" x2="578" y2="118" stroke="#059669" strokeWidth="2" />
          <text x="534" y="124" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">413 K (Excess)</text>
          <rect x="582" y="102" width="150" height="34" rx="8" fill="#D1FAE5" stroke="#059669" />
          <text x="657" y="123" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">C₂H₅–O–C₂H₅ (Ether)</text>
        </svg>
      );

    case 'sn1-vs-sn2-visual':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="SN2 vs SN1 Mechanism Visual">
          <rect x="12" y="12" width="358" height="142" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="191" y="33" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="700">SN2 — 1-STEP BACKSIDE ATTACK</text>
          <rect x="26" y="48" width="54" height="28" rx="6" fill="#2563EB" />
          <text x="53" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Nu⁻</text>
          <text x="98" y="66" textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="700">━━▶</text>
          <rect x="116" y="48" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB" />
          <text x="161" y="66" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">C(1°) — X</text>
          <text x="224" y="66" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="700">→</text>
          <rect x="240" y="48" width="116" height="28" rx="6" fill="#DBEAFE" stroke="#1D4ED8" />
          <text x="298" y="66" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Nu—C + X⁻</text>
          <text x="191" y="102" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Reactivity: CH₃X &gt; 1° &gt; 2° &gt; 3°</text>
          <text x="191" y="122" textAnchor="middle" fill="#475569" fontSize="10.5">Walden Inversion (umbrella flip) • Rate = k[RX][Nu⁻]</text>
          <text x="191" y="140" textAnchor="middle" fill="#2563EB" fontSize="10">Needs open, uncrowded backside</text>

          <rect x="390" y="12" width="358" height="142" rx="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="569" y="33" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="700">SN1 — 2-STEP PLANAR CARBOCATION</text>
          <rect x="404" y="48" width="76" height="28" rx="6" fill="#FFFFFF" stroke="#EA580C" />
          <text x="442" y="66" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">R₃C—X</text>
          <text x="498" y="66" textAnchor="middle" fill="#EA580C" fontSize="11" fontWeight="700">slow→</text>
          <rect x="520" y="48" width="84" height="28" rx="6" fill="#FFEDD5" stroke="#EA580C" />
          <text x="562" y="66" textAnchor="middle" fill="#9A3412" fontSize="11.5" fontWeight="700">R₃C⁺ (flat)</text>
          <text x="622" y="66" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">+Nu⁻→</text>
          <rect x="644" y="48" width="90" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" />
          <text x="689" y="66" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">50% d + 50% l</text>
          <text x="569" y="102" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="700">Reactivity: Benzylic / 3° &gt; 2° &gt; 1°</text>
          <text x="569" y="122" textAnchor="middle" fill="#475569" fontSize="10.5">Racemisation (attack from front &amp; back) • Rate = k[RX]</text>
          <text x="569" y="140" textAnchor="middle" fill="#EA580C" fontSize="10">More stable carbocation = faster reaction</text>
        </svg>
      );

    case 'amines-diazonium-hub':
      return (
        <svg viewBox="0 0 760 190" className="w-full h-auto" role="img" aria-label="Benzenediazonium Chloride Conversion Hub">
          {/* Center Hub */}
          <rect x="295" y="68" width="170" height="50" rx="12" fill="#1E3A8A" />
          <text x="380" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">C₆H₅N₂⁺Cl⁻</text>
          <text x="380" y="107" textAnchor="middle" fill="#BFDBFE" fontSize="9.5">From Aniline + NaNO₂/HCl (0–5°C)</text>

          {/* Left spokes */}
          {[
            { y: 16, r: 'Cu₂Cl₂/HCl', p: 'C₆H₅Cl (Chlorobenzene)', c: '#2563EB' },
            { y: 74, r: 'CuCN / KCN', p: 'C₆H₅CN (Benzonitrile)', c: '#059669' },
            { y: 132, r: 'H₃PO₂ + H₂O', p: 'C₆H₆ (Benzene)', c: '#7C3AED' }
          ].map((s, idx) => (
            <g key={idx}>
              <rect x="14" y={s.y} width="180" height="38" rx="8" fill="#F8FAFC" stroke={s.c} strokeWidth="1.5" />
              <text x="104" y={s.y + 23} textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">{s.p}</text>
              <line x1="295" y1="93" x2="196" y2={s.y + 19} stroke={s.c} strokeWidth="1.8" />
              <rect x="205" y={s.y + 8} width="82" height="18" rx="4" fill="#FFFFFF" stroke={s.c} />
              <text x="246" y={s.y + 20} textAnchor="middle" fill={s.c} fontSize="9.5" fontWeight="700">{s.r}</text>
            </g>
          ))}

          {/* Right spokes */}
          {[
            { y: 16, r: 'warm H₂O', p: 'C₆H₅OH (Phenol)', c: '#DC2626' },
            { y: 74, r: 'HBF₄, heat', p: 'C₆H₅F (Fluorobenzene)', c: '#D97706' },
            { y: 132, r: 'Phenol / OH⁻', p: 'Orange Azo Dye', c: '#EA580C' }
          ].map((s, idx) => (
            <g key={idx}>
              <rect x="566" y={s.y} width="180" height="38" rx="8" fill="#F8FAFC" stroke={s.c} strokeWidth="1.5" />
              <text x="656" y={s.y + 23} textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">{s.p}</text>
              <line x1="465" y1="93" x2="564" y2={s.y + 19} stroke={s.c} strokeWidth="1.8" />
              <rect x="473" y={s.y + 8} width="82" height="18" rx="4" fill="#FFFFFF" stroke={s.c} />
              <text x="514" y={s.y + 20} textAnchor="middle" fill={s.c} fontSize="9.5" fontWeight="700">{s.r}</text>
            </g>
          ))}
        </svg>
      );

    case 'glucose-proofs-map':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="D-Glucose Structure Proofs Map">
          <rect x="298" y="58" width="164" height="46" rx="12" fill="#065F46" />
          <text x="380" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">D-GLUCOSE</text>
          <text x="380" y="96" textAnchor="middle" fill="#A7F3D0" fontSize="10">CHO–(CHOH)₄–CH₂OH</text>

          {/* 4 corners */}
          <rect x="14" y="14" width="224" height="58" rx="9" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="126" y="34" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">+ HI, heat → n-Hexane</text>
          <text x="126" y="54" textAnchor="middle" fill="#334155" fontSize="10">Proves 6-C straight chain</text>
          <line x1="298" y1="74" x2="238" y2="44" stroke="#2563EB" strokeWidth="1.8" />

          <rect x="14" y="92" width="224" height="58" rx="9" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="126" y="112" textAnchor="middle" fill="#C2410C" fontSize="11" fontWeight="700">+ Br₂ water → Gluconic acid</text>
          <text x="126" y="132" textAnchor="middle" fill="#334155" fontSize="10">Proves aldehyde (–CHO) group</text>
          <line x1="298" y1="88" x2="238" y2="120" stroke="#EA580C" strokeWidth="1.8" />

          <rect x="522" y="14" width="224" height="58" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="634" y="34" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">+ (CH₃CO)₂O → Pentaacetate</text>
          <text x="634" y="54" textAnchor="middle" fill="#334155" fontSize="10">Proves 5 –OH groups on diff. C</text>
          <line x1="462" y1="74" x2="522" y2="44" stroke="#059669" strokeWidth="1.8" />

          <rect x="522" y="92" width="224" height="58" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="634" y="112" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="700">+ conc. HNO₃ → Saccharic acid</text>
          <text x="634" y="132" textAnchor="middle" fill="#334155" fontSize="10">Proves 1° alcohol (–CH₂OH)</text>
          <line x1="462" y1="88" x2="522" y2="120" stroke="#7C3AED" strokeWidth="1.8" />
        </svg>
      );

    case 'haworth-glucose-anomers':
      return (
        <svg viewBox="0 0 760 212" className="w-full h-auto" role="img" aria-label="Haworth Pyranose Structures of alpha and beta D-Glucose">
          {/* Left card: alpha-D-Glucose */}
          <rect x="14" y="10" width="352" height="192" rx="12" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.8" />
          <text x="190" y="30" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">α-D-(+)-Glucopyranose (C-1 –OH DOWN)</text>
          {/* Hexagon ring: O at top-right */}
          <polygon points="105,116 142,80 214,80 252,116 224,152 132,152" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.4" />
          <rect x="202" y="69" width="22" height="20" rx="4" fill="#EFF6FF" />
          <text x="213" y="84" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">O</text>
          {/* C labels */}
          <text x="263" y="114" fill="#1E3A8A" fontSize="9.5" fontWeight="700">C1</text>
          <text x="234" y="164" fill="#475569" fontSize="9" fontWeight="600">C2</text>
          <text x="116" y="164" fill="#475569" fontSize="9" fontWeight="600">C3</text>
          <text x="86" y="120" fill="#475569" fontSize="9" fontWeight="600">C4</text>
          <text x="114" y="83" fill="#475569" fontSize="9" fontWeight="600">C5</text>
          {/* C5 CH2OH UP */}
          <line x1="142" y1="80" x2="142" y2="57" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="142" y="51" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="700">CH₂OH</text>
          {/* C1 H UP, OH DOWN (highlighted) */}
          <line x1="252" y1="116" x2="252" y2="87" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="252" y="81" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">H</text>
          <line x1="252" y1="116" x2="252" y2="142" stroke="#DC2626" strokeWidth="2.2" />
          <rect x="234" y="142" width="38" height="20" rx="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
          <text x="253" y="156" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="700">OH</text>
          <text x="190" y="188" textAnchor="middle" fill="#1E40AF" fontSize="9.8" fontWeight="700">Anomeric C-1: –OH is BELOW ring (trans to CH₂OH)</text>

          {/* Right card: beta-D-Glucose */}
          <rect x="394" y="10" width="352" height="192" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.8" />
          <text x="570" y="30" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">β-D-(+)-Glucopyranose (C-1 –OH UP)</text>
          <polygon points="485,116 522,80 594,80 632,116 604,152 512,152" fill="#FFFFFF" stroke="#065F46" strokeWidth="2.4" />
          <rect x="582" y="69" width="22" height="20" rx="4" fill="#ECFDF5" />
          <text x="593" y="84" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="700">O</text>
          {/* C labels */}
          <text x="643" y="114" fill="#065F46" fontSize="9.5" fontWeight="700">C1</text>
          <text x="614" y="164" fill="#475569" fontSize="9" fontWeight="600">C2</text>
          <text x="496" y="164" fill="#475569" fontSize="9" fontWeight="600">C3</text>
          <text x="466" y="120" fill="#475569" fontSize="9" fontWeight="600">C4</text>
          <text x="494" y="83" fill="#475569" fontSize="9" fontWeight="600">C5</text>
          {/* C5 CH2OH UP */}
          <line x1="522" y1="80" x2="522" y2="57" stroke="#065F46" strokeWidth="1.8" />
          <text x="522" y="51" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="700">CH₂OH</text>
          {/* C1 OH UP (highlighted), H DOWN */}
          <line x1="632" y1="116" x2="632" y2="87" stroke="#059669" strokeWidth="2.2" />
          <rect x="614" y="65" width="38" height="20" rx="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
          <text x="633" y="79" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">OH</text>
          <line x1="632" y1="116" x2="632" y2="142" stroke="#065F46" strokeWidth="1.8" />
          <text x="632" y="157" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">H</text>
          <text x="570" y="188" textAnchor="middle" fill="#065F46" fontSize="9.8" fontWeight="700">Anomeric C-1: –OH is ABOVE ring (cis to CH₂OH)</text>
        </svg>
      );

    case 'zwitterion-peptide-bond':
      return (
        <svg viewBox="0 0 760 142" className="w-full h-auto" role="img" aria-label="Zwitterion and Peptide Linkage Formation">
          {/* Zwitterion box */}
          <rect x="14" y="12" width="268" height="118" rx="12" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
          <text x="148" y="34" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="700">ZWITTERION (Dipolar Ion in Water)</text>
          <rect x="34" y="48" width="228" height="36" rx="8" fill="#FFFFFF" stroke="#FDBA74" />
          <text x="148" y="71" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">⁺H₃N — CH(R) — COO⁻</text>
          <text x="148" y="102" textAnchor="middle" fill="#9A3412" fontSize="9.8" fontWeight="600">Has both + and − charges → neutral overall</text>
          <text x="148" y="118" textAnchor="middle" fill="#475569" fontSize="9.5">Amphoteric • High melting point • Water-soluble</text>

          {/* Peptide linkage box */}
          <rect x="304" y="12" width="442" height="118" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.8" />
          <text x="525" y="34" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">PEPTIDE LINKAGE (Condensation: −H₂O)</text>
          <text x="525" y="66" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
            <tspan>H₂N–CH(R₁)–CO</tspan>
            <tspan fill="#DC2626" fontWeight="700">[OH + H]</tspan>
            <tspan>HN–CH(R₂)–COOH</tspan>
          </text>
          <text x="525" y="86" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="700">↓  loses H₂O</text>
          <rect x="342" y="94" width="366" height="28" rx="7" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="525" y="113" textAnchor="middle" fill="#0F172A" fontSize="11.2" fontWeight="700">
            <tspan>H₂N–CH(R₁)–</tspan>
            <tspan fill="#059669">[CO–NH]</tspan>
            <tspan>–CH(R₂)–COOH  (Peptide bond)</tspan>
          </text>
        </svg>
      );

    case 'dna-base-pairing':
      return (
        <svg viewBox="0 0 760 156" className="w-full h-auto" role="img" aria-label="DNA Complementary Base Pairing">
          <rect x="14" y="10" width="732" height="136" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.8" />
          <text x="380" y="30" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">DNA COMPLEMENTARY STRANDS (Antiparallel: 5′→3′ and 3′→5′)</text>
          {/* Left backbone */}
          <rect x="48" y="46" width="84" height="80" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="90" y="70" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="700">5′ End</text>
          <text x="90" y="92" textAnchor="middle" fill="#334155" fontSize="9.5">Sugar–P</text>
          <text x="90" y="114" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="700">3′ End</text>
          {/* Right backbone */}
          <rect x="628" y="46" width="84" height="80" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <text x="670" y="70" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">3′ End</text>
          <text x="670" y="92" textAnchor="middle" fill="#334155" fontSize="9.5">Sugar–P</text>
          <text x="670" y="114" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">5′ End</text>
          {/* Base Pair 1: A = T (2 H-bonds) */}
          <rect x="172" y="48" width="90" height="32" rx="7" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
          <text x="217" y="69" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Adenine (A)</text>
          <line x1="262" y1="60" x2="498" y2="60" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="262" y1="68" x2="498" y2="68" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="315" y="51" width="130" height="24" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="380" y="67" textAnchor="middle" fill="#991B1B" fontSize="9.8" fontWeight="700">2 H-bonds (A = T)</text>
          <rect x="498" y="48" width="90" height="32" rx="7" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
          <text x="543" y="69" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Thymine (T)</text>
          {/* Base Pair 2: G ≡ C (3 H-bonds) */}
          <rect x="172" y="92" width="90" height="32" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="217" y="113" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">Guanine (G)</text>
          <line x1="262" y1="101" x2="498" y2="101" stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="262" y1="108" x2="498" y2="108" stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="262" y1="115" x2="498" y2="115" stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="5 4" />
          <rect x="315" y="96" width="130" height="24" rx="5" fill="#F5F3FF" stroke="#C4B5FD" />
          <text x="380" y="112" textAnchor="middle" fill="#5B21B6" fontSize="9.8" fontWeight="700">3 H-bonds (G ≡ C)</text>
          <rect x="498" y="92" width="90" height="32" rx="7" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.6" />
          <text x="543" y="113" textAnchor="middle" fill="#9D174D" fontSize="12" fontWeight="700">Cytosine (C)</text>
        </svg>
      );

    case 'd-orbital-unpaired-chart':
      return (
        <svg viewBox="0 0 760 135" className="w-full h-auto" role="img" aria-label="3d1 to 3d10 Unpaired Electrons and Magnetic Moment">
          {[
            { d: 'd¹', n: 1, mu: '1.73', ex: 'Ti³⁺' },
            { d: 'd²', n: 2, mu: '2.83', ex: 'V³⁺' },
            { d: 'd³', n: 3, mu: '3.87', ex: 'Cr³⁺★' },
            { d: 'd⁴', n: 4, mu: '4.90', ex: 'Mn³⁺' },
            { d: 'd⁵', n: 5, mu: '5.92', ex: 'Mn²⁺' },
            { d: 'd⁶', n: 4, mu: '4.90', ex: 'Fe²⁺' },
            { d: 'd⁷', n: 3, mu: '3.87', ex: 'Co²⁺' },
            { d: 'd⁸', n: 2, mu: '2.83', ex: 'Ni²⁺' },
            { d: 'd⁹', n: 1, mu: '1.73', ex: 'Cu²⁺' },
            { d: 'd¹⁰', n: 0, mu: '0.00', ex: 'Zn²⁺' }
          ].map((col, idx) => {
            const x = 12 + idx * 74;
            const barH = col.n * 11 + 8;
            const isPeak = col.n === 5;
            const isCr = col.d === 'd³';
            return (
              <g key={col.d}>
                <rect
                  x={x}
                  y="10"
                  width="68"
                  height="116"
                  rx="8"
                  fill={isCr ? '#ECFDF5' : isPeak ? '#EFF6FF' : '#F8FAFC'}
                  stroke={isCr ? '#059669' : isPeak ? '#2563EB' : '#CBD5E1'}
                  strokeWidth={isCr || isPeak ? '1.8' : '1'}
                />
                <text x={x + 34} y="27" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">{col.d}</text>
                <rect x={x + 22} y={84 - barH} width="24" height={barH} rx="4" fill={isCr ? '#10B981' : isPeak ? '#3B82F6' : '#94A3B8'} />
                <text x={x + 34} y="98" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="700">n = {col.n}</text>
                <text x={x + 34} y="111" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontWeight="700">{col.mu} BM</text>
                <text x={x + 34} y="122" textAnchor="middle" fill="#64748B" fontSize="9">{col.ex}</text>
              </g>
            );
          })}
        </svg>
      );

    default:
      return null;
  }
}

export function ChemistryItemVisualDiagram({ itemId }) {
  const visualId = ITEM_TO_VISUAL_ID[itemId];
  if (!visualId) return null;
  const svg = renderDiagramSvg(visualId);
  if (!svg) return null;

  return (
    <div className="rounded-xl bg-[#FCFDFB] border border-[var(--border-default)] p-3 sm:p-3.5 space-y-2 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A5D3F]">
          {VISUAL_TITLES[visualId] || 'Visual Concept Diagram'}
        </span>
        <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EFF3EB] text-[#4A5D3F] border border-[#D4DFC8] whitespace-nowrap shrink-0">
          Visual Diagram
        </span>
      </div>
      <div className="w-full overflow-x-auto scrollbar-none pb-1 diagram-scroll-wrap">{svg}</div>
      <p className="sm:hidden text-[10px] font-mono text-[#64748B] text-right">Swipe diagram →</p>
    </div>
  );
}
