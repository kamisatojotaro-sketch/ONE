import React from 'react';

// ============================================================================
// CUSTOM VISUAL SVG DIAGRAMS FOR BIOLOGY SAHODAYA GUIDE (Screen + A4 PDF)
// ============================================================================

const BIO_ITEM_TO_VISUAL_ID = {
  'bio-5m-1-1': 'meselson-stahl-bands',
  'bio-5m-1-2': 'lac-operon-switch',
  'bio-5m-1-3': 'eukaryotic-hnrna-processing',
  'bio-5m-2-1': 'menstrual-cycle-hormones',
  'bio-5m-2-3': 'blastocyst-implantation',
  'bio-5m-3-1': 'embryo-sac-7-8',
  'bio-5m-3-2': 'double-fertilisation-flow',
  'bio-5m-6-1': 'energy-pyramid-10pct',
  'bio-5m-7-1': 'sewage-treatment-flow',
  'bio-5m-8-1': 'pcr-3-steps',
  'bio-4m-1-1': 'hiv-macrophage-factory',
  'bio-4m-3-1': 'art-decision-flow',
  'bio-4m-5-1': 'gel-electrophoresis-anode',
  'bio-3m-1-1': 'growth-curves-j-vs-s',
  'bio-3m-2-2': 'honeybee-bird-sex',
  'bio-3m-5-1': 'natural-selection-graphs',
  'bio-2m-5-1': 'antibody-h2l2'
};

const BIO_VISUAL_TITLES = {
  'meselson-stahl-bands': 'Visual Diagram: Meselson–Stahl CsCl Density Bands (0 → 20 → 40 → 60 min)',
  'lac-operon-switch': 'Visual Diagram: Lac Operon Switched OFF vs Switched ON (NCERT Fig 5.14)',
  'eukaryotic-hnrna-processing': 'Visual Diagram: Eukaryotic hnRNA → Mature mRNA (Splicing, Capping, Tailing)',
  'menstrual-cycle-hormones': 'Visual Graph: 28-Day Menstrual Cycle Hormones (FSH, LH Surge, Estrogen, Progesterone)',
  'blastocyst-implantation': 'Visual Diagram: Blastocyst Structure (Trophoblast & Inner Cell Mass)',
  'embryo-sac-7-8': 'Visual Diagram: Mature Embryo Sac (7-Celled, 8-Nucleate — NCERT Fig 1.8c)',
  'double-fertilisation-flow': 'Visual Diagram: Double Fertilisation = Syngamy (2n) + Triple Fusion (3n)',
  'energy-pyramid-10pct': 'Visual Diagram: Upright Energy Pyramid & Lindeman’s 10% Law',
  'sewage-treatment-flow': 'Visual Flow: Primary → Secondary (Flocs ↓BOD) → Anaerobic Biogas Plant',
  'pcr-3-steps': 'Visual Cycle: Polymerase Chain Reaction (PCR — 3 Thermal Steps)',
  'hiv-macrophage-factory': 'Visual Cycle: HIV Retrovirus in Macrophage ("HIV Factory") — NCERT Fig 7.6',
  'art-decision-flow': 'Visual Decision Guide: Choosing GIFT vs ZIFT vs IUT vs ICSI vs AI',
  'gel-electrophoresis-anode': 'Visual Diagram: Agarose Gel Electrophoresis (Negative DNA → Positive Anode)',
  'growth-curves-j-vs-s': 'Visual Graph: Exponential (J-Shaped) vs Logistic (S-Shaped) Growth Curves',
  'honeybee-bird-sex': 'Visual Diagram: Honeybee Haplodiploidy (n=16 / 2n=32) & Bird ZZ–ZW',
  'natural-selection-graphs': 'Visual Graphs: 3 Types of Natural Selection (Stabilising, Directional, Disruptive)',
  'antibody-h2l2': 'Visual Diagram: Y-Shaped Antibody Molecule (H₂L₂ — Heavy & Light Chains)'
};

function renderBioDiagramSvg(visualId) {
  switch (visualId) {
    case 'embryo-sac-7-8':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="7-Celled 8-Nucleate Mature Embryo Sac">
          {/* Embryo sac oval */}
          <ellipse cx="220" cy="102" rx="95" ry="86" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.5" />
          <text x="220" y="13" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">CHALAZAL END</text>
          <text x="220" y="201" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">MICROPYLAR END</text>

          {/* 3 Antipodals */}
          {[184, 220, 256].map((cx, i) => (
            <g key={i}>
              <ellipse cx={cx} cy="42" rx="16" ry="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
              <circle cx={cx} cy="42" r="4" fill="#15803D" />
            </g>
          ))}

          {/* Central Cell with 2 Polar Nuclei */}
          <circle cx="208" cy="102" r="7" fill="#2563EB" />
          <circle cx="232" cy="102" r="7" fill="#2563EB" />
          <circle cx="220" cy="102" r="24" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Egg cell + 2 Synergids + Filiform Apparatus */}
          <ellipse cx="220" cy="144" rx="18" ry="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="220" cy="144" r="4.5" fill="#B45309" />
          <ellipse cx="182" cy="158" rx="17" ry="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="182" cy="154" r="4" fill="#1D4ED8" />
          <ellipse cx="258" cy="158" rx="17" ry="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="258" cy="154" r="4" fill="#1D4ED8" />
          {/* Filiform finger-like projections */}
          <path d="M 172 168 L 178 176 L 184 168 L 190 176" fill="none" stroke="#DC2626" strokeWidth="2" />
          <path d="M 248 168 L 254 176 L 260 168 L 266 176" fill="none" stroke="#DC2626" strokeWidth="2" />

          {/* Right-side clean labels */}
          <line x1="274" y1="42" x2="365" y2="42" stroke="#15803D" strokeWidth="1.5" />
          <rect x="368" y="24" width="374" height="34" rx="8" fill="#ECFDF5" stroke="#16A34A" />
          <text x="380" y="45" fill="#166534" fontSize="11.5" fontWeight="700">3 Antipodal Cells  →  3 Cells, 3 Nuclei</text>

          <line x1="246" y1="102" x2="365" y2="96" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="368" y="74" width="374" height="40" rx="8" fill="#EFF6FF" stroke="#2563EB" />
          <text x="380" y="92" fill="#1E40AF" fontSize="11.5" fontWeight="700">1 Large Central Cell (2 Polar Nuclei)  →  1 Cell, 2 Nuclei</text>
          <text x="380" y="107" fill="#475569" fontSize="10">Fuses with 2nd male gamete → Triploid PEN (3n)</text>

          <line x1="276" y1="158" x2="365" y2="152" stroke="#D97706" strokeWidth="1.5" />
          <rect x="368" y="128" width="374" height="62" rx="8" fill="#FFFBEB" stroke="#D97706" />
          <text x="380" y="146" fill="#92400E" fontSize="11.5" fontWeight="700">Egg Apparatus (1 Egg + 2 Synergids)  →  3 Cells, 3 Nuclei</text>
          <text x="380" y="163" fill="#DC2626" fontSize="10.5" fontWeight="700">Filiform Apparatus: Guides pollen tube into synergid</text>
          <text x="380" y="180" fill="#0F172A" fontSize="11" fontWeight="700">TOTAL = 7 CELLS  •  8 NUCLEI (NCERT Fig 1.8c)</text>
        </svg>
      );

    case 'meselson-stahl-bands':
      return (
        <svg viewBox="0 0 760 175" className="w-full h-auto" role="img" aria-label="Meselson-Stahl CsCl Density Bands">
          {[
            { x: 24, t: '0 min (Start)', sub: '100% Heavy', bands: [{ y: 112, c: '#DC2626', lbl: '¹⁵N/¹⁵N' }] },
            { x: 204, t: '20 min (Gen 1)', sub: '100% Hybrid', bands: [{ y: 86, c: '#7C3AED', lbl: '¹⁵N/¹⁴N' }] },
            { x: 384, t: '40 min (Gen 2)', sub: '50% Hyb : 50% Light', bands: [{ y: 60, c: '#2563EB', lbl: '¹⁴N/¹⁴N' }, { y: 86, c: '#7C3AED', lbl: '¹⁵N/¹⁴N' }] },
            { x: 564, t: '60 min (Gen 3)', sub: '25% Hyb : 75% Light', bands: [{ y: 60, c: '#2563EB', lbl: '¹⁴N/¹⁴N (6)' }, { y: 86, c: '#7C3AED', lbl: '¹⁵N/¹⁴N (2)' }] }
          ].map((col, idx) => (
            <g key={idx}>
              <rect x={col.x} y="10" width="164" height="154" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x={col.x + 82} y="29" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">{col.t}</text>
              {/* Centrifuge tube */}
              <rect x={col.x + 48} y="40" width="68" height="90" rx="18" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              {col.bands.map((b, bIdx) => (
                <g key={bIdx}>
                  <rect x={col.x + 54} y={b.y} width="56" height="10" rx="3" fill={b.c} />
                  <text x={col.x + 82} y={b.y - 3} textAnchor="middle" fill={b.c} fontSize="8.5" fontWeight="700">{b.lbl}</text>
                </g>
              ))}
              <text x={col.x + 82} y="150" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="700">{col.sub}</text>
              {idx < 3 && <text x={col.x + 172} y="92" textAnchor="middle" fill="#64748B" fontSize="16" fontWeight="700">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'lac-operon-switch':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="Lac Operon OFF vs ON">
          {/* OFF State */}
          <rect x="10" y="10" width="740" height="86" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="24" y="29" fill="#991B1B" fontSize="11.5" fontWeight="700">SWITCHED OFF (No Lactose): Repressor binds Operator (o) → Blocks RNA Polymerase</text>
          {[
            { x: 30, w: 62, c: '#F97316', l: 'i (Reg)' },
            { x: 100, w: 58, c: '#64748B', l: 'p' },
            { x: 166, w: 66, c: '#DC2626', l: 'o (LOCKED)' },
            { x: 240, w: 96, c: '#CBD5E1', l: 'z (OFF)' },
            { x: 344, w: 96, c: '#CBD5E1', l: 'y (OFF)' },
            { x: 448, w: 96, c: '#CBD5E1', l: 'a (OFF)' }
          ].map((g, idx) => (
            <g key={idx}>
              <rect x={g.x} y="44" width={g.w} height="32" rx="6" fill={g.c} />
              <text x={g.x + g.w / 2} y="64" textAnchor="middle" fill={idx >= 3 ? '#475569' : '#FFFFFF'} fontSize="10.5" fontWeight="700">{g.l}</text>
            </g>
          ))}
          <rect x="568" y="42" width="166" height="36" rx="8" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="651" y="58" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700">✕ No Transcription</text>
          <text x="651" y="72" textAnchor="middle" fill="#64748B" fontSize="9.5">Negative regulation</text>

          {/* ON State */}
          <rect x="10" y="108" width="740" height="88" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="24" y="127" fill="#065F46" fontSize="11.5" fontWeight="700">SWITCHED ON (Lactose Present): Inducer inactivates Repressor → RNA Polymerase transcribes z, y, a</text>
          {[
            { x: 30, w: 62, c: '#F97316', l: 'i (Reg)' },
            { x: 100, w: 58, c: '#2563EB', l: 'p (Pol)' },
            { x: 166, w: 66, c: '#10B981', l: 'o (FREE)' },
            { x: 240, w: 120, c: '#059669', l: 'z → β-gal' },
            { x: 368, w: 120, c: '#059669', l: 'y → Permease' },
            { x: 496, w: 126, c: '#059669', l: 'a → Transacetylase' }
          ].map((g, idx) => (
            <g key={idx}>
              <rect x={g.x} y="142" width={g.w} height="32" rx="6" fill={g.c} />
              <text x={g.x + g.w / 2} y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">{g.l}</text>
            </g>
          ))}
          <rect x="634" y="140" width="104" height="36" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="686" y="156" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">✓ lac mRNA</text>
          <text x="686" y="170" textAnchor="middle" fill="#065F46" fontSize="9.5">3 enzymes made</text>
        </svg>
      );

    case 'eukaryotic-hnrna-processing':
      return (
        <svg viewBox="0 0 760 145" className="w-full h-auto" role="img" aria-label="Eukaryotic hnRNA Processing">
          {/* Raw hnRNA */}
          <text x="20" y="24" fill="#334155" fontSize="11" fontWeight="700">1. Primary Transcript (hnRNA — has Coding Exons + Non-coding Introns):</text>
          {[
            { x: 20, w: 90, c: '#2563EB', l: 'EXON 1' },
            { x: 114, w: 72, c: '#CBD5E1', l: 'Intron' },
            { x: 190, w: 90, c: '#2563EB', l: 'EXON 2' },
            { x: 284, w: 72, c: '#CBD5E1', l: 'Intron' },
            { x: 360, w: 90, c: '#2563EB', l: 'EXON 3' }
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="34" width={b.w} height="26" rx="5" fill={b.c} />
              <text x={b.x + b.w / 2} y="51" textAnchor="middle" fill={b.c === '#CBD5E1' ? '#475569' : '#FFFFFF'} fontSize="10.5" fontWeight="700">{b.l}</text>
            </g>
          ))}
          <text x="480" y="51" fill="#059669" fontSize="11" fontWeight="700">──(Splicing + 5′ Cap + 3′ Tail)──▶</text>

          {/* Mature mRNA */}
          <text x="20" y="88" fill="#065F46" fontSize="11" fontWeight="700">2. Mature mRNA (Ready to leave nucleus for translation):</text>
          <rect x="20" y="98" width="112" height="32" rx="6" fill="#D97706" />
          <text x="76" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">5′ mGppp CAP</text>
          <rect x="136" y="98" width="96" height="32" rx="6" fill="#2563EB" />
          <text x="184" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">EXON 1</text>
          <rect x="236" y="98" width="96" height="32" rx="6" fill="#2563EB" />
          <text x="284" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">EXON 2</text>
          <rect x="336" y="98" width="96" height="32" rx="6" fill="#2563EB" />
          <text x="384" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">EXON 3</text>
          <rect x="436" y="98" width="168" height="32" rx="6" fill="#059669" />
          <text x="520" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">AAAA... (200–300 Poly-A Tail) 3′</text>
        </svg>
      );

    case 'menstrual-cycle-hormones':
      return (
        <svg viewBox="0 0 760 190" className="w-full h-auto" role="img" aria-label="Menstrual Cycle 4-Phase Hormone Graph">
          {/* Phase backgrounds */}
          <rect x="50" y="20" width="120" height="126" fill="#FEF2F2" />
          <rect x="170" y="20" width="190" height="126" fill="#EFF6FF" />
          <rect x="360" y="20" width="44" height="126" fill="#FEF3C7" />
          <rect x="404" y="20" width="330" height="126" fill="#ECFDF5" />

          {/* Axes */}
          <line x1="50" y1="20" x2="50" y2="146" stroke="#1E293B" strokeWidth="2" />
          <line x1="50" y1="146" x2="734" y2="146" stroke="#1E293B" strokeWidth="2" />

          {/* LH Surge Peak at Day 14 */}
          <path d="M 50 124 Q 260 122 340 112 L 382 28 L 418 118 Q 560 126 730 126" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="382" y="16" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">DAY 14: LH SURGE → OVULATION</text>

          {/* Estrogen curve */}
          <path d="M 50 132 Q 240 125 352 68 Q 410 118 560 98 Q 670 115 730 132" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <text x="255" y="54" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Estrogen (rebuilds uterus)</text>
          <line x1="295" y1="59" x2="338" y2="74" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Progesterone curve */}
          <path d="M 50 140 L 382 138 Q 460 54 575 56 Q 680 68 730 138" fill="none" stroke="#059669" strokeWidth="2.8" />
          <text x="580" y="42" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">Progesterone (Corpus Luteum maintains endometrium)</text>

          {/* Day labels */}
          <text x="110" y="164" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700">Days 1–5: Menstrual</text>
          <text x="265" y="164" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="700">Days 6–13: Follicular (FSH)</text>
          <text x="382" y="178" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">Day 14</text>
          <text x="568" y="164" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">Days 15–28: Luteal Phase</text>
        </svg>
      );

    case 'blastocyst-implantation':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Blastocyst Structure">
          <circle cx="155" cy="78" r="60" fill="#EFF6FF" stroke="#2563EB" strokeWidth="8" strokeDasharray="10 4" />
          {/* Inner cell mass */}
          <circle cx="136" cy="54" r="10" fill="#EA580C" />
          <circle cx="155" cy="48" r="10" fill="#EA580C" />
          <circle cx="174" cy="54" r="10" fill="#EA580C" />
          <circle cx="146" cy="68" r="10" fill="#EA580C" />
          <circle cx="165" cy="68" r="10" fill="#EA580C" />
          <text x="155" y="114" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="700">Blastocoel Cavity</text>

          {/* Labels */}
          <line x1="215" y1="62" x2="290" y2="38" stroke="#2563EB" strokeWidth="1.8" />
          <rect x="294" y="16" width="448" height="46" rx="9" fill="#EFF6FF" stroke="#2563EB" />
          <text x="308" y="36" fill="#1E40AF" fontSize="11.5" fontWeight="700">Outer Layer = TROPHOBLAST</text>
          <text x="308" y="52" fill="#334155" fontSize="10.5">Attaches directly to uterine endometrium for IMPLANTATION &amp; forms placenta.</text>

          <line x1="184" y1="54" x2="290" y2="100" stroke="#EA580C" strokeWidth="1.8" />
          <rect x="294" y="76" width="448" height="58" rx="9" fill="#FFF7ED" stroke="#EA580C" />
          <text x="308" y="96" fill="#9A3412" fontSize="11.5" fontWeight="700">Inner Cluster = INNER CELL MASS</text>
          <text x="308" y="112" fill="#334155" fontSize="10.5">Contains stem cells that differentiate into the actual EMBRYO (foetus).</text>
          <text x="308" y="127" fill="#64748B" fontSize="10">Pathway: Zygote → Cleavage → Morula (8–16 cells) → Blastocyst → Implantation</text>
        </svg>
      );

    case 'double-fertilisation-flow':
      return (
        <svg viewBox="0 0 760 140" className="w-full h-auto" role="img" aria-label="Double Fertilisation Syngamy and Triple Fusion">
          <rect x="14" y="12" width="732" height="52" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="28" y="42" fill="#065F46" fontSize="12" fontWeight="700">1. SYNGAMY:</text>
          <rect x="148" y="22" width="142" height="32" rx="6" fill="#FFFFFF" stroke="#059669" />
          <text x="219" y="42" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">1st Male Gamete (n)</text>
          <text x="306" y="43" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="700">+</text>
          <rect x="322" y="22" width="114" height="32" rx="6" fill="#FFFFFF" stroke="#059669" />
          <text x="379" y="42" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Egg Cell (n)</text>
          <text x="456" y="43" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700">━━▶</text>
          <rect x="480" y="22" width="250" height="32" rx="6" fill="#059669" />
          <text x="605" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">Diploid Zygote (2n) → EMBRYO</text>

          <rect x="14" y="76" width="732" height="52" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="28" y="106" fill="#1E40AF" fontSize="12" fontWeight="700">2. TRIPLE FUSION:</text>
          <rect x="164" y="86" width="140" height="32" rx="6" fill="#FFFFFF" stroke="#2563EB" />
          <text x="234" y="106" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">2nd Male Gamete (n)</text>
          <text x="318" y="107" textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="700">+</text>
          <rect x="332" y="86" width="136" height="32" rx="6" fill="#FFFFFF" stroke="#2563EB" />
          <text x="400" y="106" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">2 Polar Nuclei (n+n)</text>
          <text x="484" y="107" textAnchor="middle" fill="#2563EB" fontSize="15" fontWeight="700">━━▶</text>
          <rect x="506" y="86" width="224" height="32" rx="6" fill="#2563EB" />
          <text x="618" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Triploid PEN (3n) → ENDOSPERM</text>
        </svg>
      );

    case 'energy-pyramid-10pct':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="10 Percent Energy Pyramid">
          <polygon points="220,16 320,16 348,50 192,50" fill="#EF4444" />
          <text x="270" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">T3 Carnivore • 100 J</text>
          <polygon points="184,56 356,56 392,98 148,98" fill="#F59E0B" />
          <text x="270" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">T2 Herbivore (Deer) • 1,000 J</text>
          <polygon points="140,104 400,104 446,152 94,152" fill="#10B981" />
          <text x="270" y="133" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">T1 Producers (Grass) • 10,000 J</text>

          <rect x="476" y="20" width="268" height="128" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="610" y="42" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">Lindeman’s 10% Law</text>
          <text x="490" y="66" fill="#059669" fontSize="10.5" fontWeight="700">• Only 10% moves UP per level</text>
          <text x="490" y="86" fill="#DC2626" fontSize="10.5" fontWeight="700">• 90% lost as HEAT &amp; respiration</text>
          <text x="490" y="106" fill="#1D4ED8" fontSize="10.5" fontWeight="700">• Flow is strictly UNIDIRECTIONAL</text>
          <text x="490" y="128" fill="#475569" fontSize="10">Energy pyramid is ALWAYS upright!</text>
        </svg>
      );

    case 'sewage-treatment-flow':
      return (
        <svg viewBox="0 0 760 135" className="w-full h-auto" role="img" aria-label="Sewage Treatment Flow">
          {[
            { x: 10, w: 168, bg: '#EFF6FF', bd: '#2563EB', t: '1. PRIMARY (Physical)', l1: 'Filtration (debris)', l2: 'Sedimentation (grit)', l3: '→ Primary Effluent' },
            { x: 202, w: 174, bg: '#ECFDF5', bd: '#059669', t: '2. AERATION TANK', l1: 'Aerobic Flocs grow', l2: 'Consume organic waste', l3: '→ Drastically ↓ BOD' },
            { x: 400, w: 162, bg: '#FFFBEB', bd: '#D97706', t: '3. SETTLING TANK', l1: 'Flocs settle down', l2: 'Activated Sludge', l3: 'Small part = inoculum' },
            { x: 586, w: 164, bg: '#F5F3FF', bd: '#7C3AED', t: '4. ANAEROBIC DIGESTER', l1: 'Methanogens act', l2: 'Produces BIOGAS:', l3: 'CH₄ + H₂S + CO₂' }
          ].map((s, idx) => (
            <g key={idx}>
              <rect x={s.x} y="14" width={s.w} height="106" rx="10" fill={s.bg} stroke={s.bd} strokeWidth="1.5" />
              <text x={s.x + s.w / 2} y="34" textAnchor="middle" fill={s.bd} fontSize="10.5" fontWeight="700">{s.t}</text>
              <text x={s.x + s.w / 2} y="58" textAnchor="middle" fill="#1E293B" fontSize="10.5">{s.l1}</text>
              <text x={s.x + s.w / 2} y="78" textAnchor="middle" fill="#1E293B" fontSize="10.5">{s.l2}</text>
              <text x={s.x + s.w / 2} y="102" textAnchor="middle" fill={s.bd} fontSize="10.5" fontWeight="700">{s.l3}</text>
              {idx < 3 && <text x={s.x + s.w + 12} y="70" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'pcr-3-steps':
      return (
        <svg viewBox="0 0 760 135" className="w-full h-auto" role="img" aria-label="PCR 3 Steps">
          {[
            { x: 14, bg: '#FEF2F2', bd: '#DC2626', t: '1. DENATURATION (~94 °C)', d1: 'High heat breaks H-bonds', d2: 'dsDNA splits into 2 single strands' },
            { x: 266, bg: '#EFF6FF', bd: '#2563EB', t: '2. ANNEALING (~55 °C)', d1: 'Two sets of short DNA primers', d2: 'bind to 3′ ends of templates' },
            { x: 518, bg: '#ECFDF5', bd: '#059669', t: '3. EXTENSION (~72 °C)', d1: 'Thermostable Taq Polymerase', d2: 'adds dNTPs → 1 billion copies!' }
          ].map((s, idx) => (
            <g key={idx}>
              <rect x={s.x} y="16" width="228" height="102" rx="12" fill={s.bg} stroke={s.bd} strokeWidth="1.5" />
              <rect x={s.x + 12} y="26" width="204" height="24" rx="6" fill={s.bd} />
              <text x={s.x + 114} y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">{s.t}</text>
              <text x={s.x + 114} y="74" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">{s.d1}</text>
              <text x={s.x + 114} y="96" textAnchor="middle" fill="#475569" fontSize="10.5">{s.d2}</text>
              {idx < 2 && <text x={s.x + 240} y="72" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'hiv-macrophage-factory':
      return (
        <svg viewBox="0 0 760 140" className="w-full h-auto" role="img" aria-label="HIV Retrovirus Life Cycle">
          {[
            { x: 10, w: 158, bg: '#FEF2F2', bd: '#DC2626', t: '1. HIV ENTERS', s1: 'Retrovirus (RNA)', s2: 'enters Macrophage' },
            { x: 188, w: 174, bg: '#FFF7ED', bd: '#EA580C', t: '2. REVERSE TRANS.', s1: 'Reverse Transcriptase', s2: 'Viral RNA → Viral DNA' },
            { x: 382, w: 178, bg: '#FEFCE8', bd: '#CA8A04', t: '3. HIV FACTORY', s1: 'Joins host DNA →', s2: 'Macrophage makes HIV' },
            { x: 580, w: 170, bg: '#F5F3FF', bd: '#7C3AED', t: '4. DESTROYS TH CELLS', s1: 'Helper T-cells drop →', s2: 'Immunodeficiency (AIDS)' }
          ].map((s, idx) => (
            <g key={idx}>
              <rect x={s.x} y="16" width={s.w} height="106" rx="10" fill={s.bg} stroke={s.bd} strokeWidth="1.5" />
              <text x={s.x + s.w / 2} y="38" textAnchor="middle" fill={s.bd} fontSize="10.5" fontWeight="700">{s.t}</text>
              <text x={s.x + s.w / 2} y="68" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600">{s.s1}</text>
              <text x={s.x + s.w / 2} y="92" textAnchor="middle" fill="#475569" fontSize="10.5">{s.s2}</text>
              {idx < 3 && <text x={s.x + s.w + 10} y="72" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'art-decision-flow':
      return (
        <svg viewBox="0 0 760 140" className="w-full h-auto" role="img" aria-label="ART Methods Decision Guide">
          {[
            { x: 10, bg: '#EFF6FF', bd: '#2563EB', code: 'GIFT', rule: 'Donor OVUM into', dest: 'Fallopian tube', note: 'In-vivo fertilisation' },
            { x: 160, bg: '#ECFDF5', bd: '#059669', code: 'ZIFT', rule: 'IVF embryo ≤ 8 cells', dest: '→ Fallopian tube', note: 'Up to 8 blastomeres' },
            { x: 310, bg: '#FFF7ED', bd: '#EA580C', code: 'IUT', rule: 'IVF embryo > 8 cells', dest: '→ Uterus', note: 'More than 8 blastomeres' },
            { x: 460, bg: '#F5F3FF', bd: '#7C3AED', code: 'ICSI', rule: 'Sperm injected', dest: 'directly into ovum', note: 'In laboratory' },
            { x: 610, bg: '#FEF2F2', bd: '#DC2626', code: 'AI / IUI', rule: 'Low sperm count:', dest: 'Semen into uterus', note: 'Husband or donor' }
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y="14" width="140" height="114" rx="10" fill={c.bg} stroke={c.bd} strokeWidth="1.5" />
              <rect x={c.x + 14} y="22" width="112" height="24" rx="6" fill={c.bd} />
              <text x={c.x + 70} y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">{c.code}</text>
              <text x={c.x + 70} y="66" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">{c.rule}</text>
              <text x={c.x + 70} y="86" textAnchor="middle" fill={c.bd} fontSize="10.5" fontWeight="700">{c.dest}</text>
              <text x={c.x + 70} y="110" textAnchor="middle" fill="#64748B" fontSize="9.5">{c.note}</text>
            </g>
          ))}
        </svg>
      );

    case 'gel-electrophoresis-anode':
      return (
        <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="Agarose Gel Electrophoresis">
          {/* Gel Slab */}
          <rect x="64" y="24" width="440" height="96" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          {/* Cathode (−) & Anode (+) */}
          <rect x="14" y="48" width="42" height="46" rx="8" fill="#1E293B" />
          <text x="35" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">−</text>
          <text x="35" y="110" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">Cathode</text>

          <rect x="512" y="48" width="42" height="46" rx="8" fill="#DC2626" />
          <text x="533" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">+</text>
          <text x="533" y="110" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="700">ANODE</text>

          {/* Wells */}
          <rect x="82" y="40" width="16" height="16" rx="2" fill="#94A3B8" />
          <rect x="82" y="84" width="16" height="16" rx="2" fill="#94A3B8" />
          <text x="90" y="136" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Wells</text>

          {/* Bands: Largest near well → Smallest farthest */}
          <rect x="148" y="38" width="10" height="22" rx="2" fill="#EA580C" />
          <rect x="255" y="38" width="10" height="22" rx="2" fill="#EA580C" />
          <rect x="444" y="38" width="10" height="22" rx="2" fill="#EA580C" />
          <text x="153" y="78" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="700">Largest</text>
          <text x="449" y="78" textAnchor="middle" fill="#EA580C" fontSize="10" fontWeight="700">Smallest (Farthest!)</text>
          <text x="295" y="106" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">DNA (−) moves toward Anode (+) ━━▶</text>

          {/* Right legend */}
          <rect x="568" y="20" width="180" height="106" rx="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
          <text x="658" y="42" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="700">Visualise &amp; Extract</text>
          <text x="578" y="66" fill="#1E293B" fontSize="10">• Stain: Ethidium Bromide</text>
          <text x="578" y="84" fill="#EA580C" fontSize="10" fontWeight="700">• UV Light: Orange bands</text>
          <text x="578" y="104" fill="#1E293B" fontSize="10">• Extract from gel: Elution</text>
        </svg>
      );

    case 'growth-curves-j-vs-s':
      return (
        <svg viewBox="0 0 760 170" className="w-full h-auto" role="img" aria-label="Exponential J-shaped vs Logistic S-shaped Growth Curves">
          {/* Axes */}
          <line x1="70" y1="18" x2="70" y2="142" stroke="#1E293B" strokeWidth="2" />
          <line x1="70" y1="142" x2="395" y2="142" stroke="#1E293B" strokeWidth="2" />
          <text x="38" y="84" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="700">N</text>
          <text x="232" y="160" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="700">Time (t)</text>

          {/* Carrying Capacity K line */}
          <line x1="70" y1="48" x2="390" y2="48" stroke="#059669" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="58" y="52" textAnchor="end" fill="#059669" fontSize="11" fontWeight="700">K</text>

          {/* Exponential J-curve */}
          <path d="M 74 138 Q 160 135 215 24" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="224" y="34" fill="#DC2626" fontSize="10.5" fontWeight="700">J-Curve (Exponential)</text>

          {/* Logistic S-curve */}
          <path d="M 74 138 C 165 138, 210 50, 385 50" fill="none" stroke="#059669" strokeWidth="2.8" />
          <text x="315" y="72" fill="#047857" fontSize="10.5" fontWeight="700">S-Curve (Logistic)</text>

          {/* Right comparison box */}
          <rect x="424" y="18" width="322" height="132" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="438" y="42" fill="#DC2626" fontSize="11" fontWeight="700">• Exponential (J-Shaped): dN/dt = rN</text>
          <text x="448" y="60" fill="#475569" fontSize="10">Unlimited resources; rises steeply without levelling off.</text>
          <line x1="438" y1="74" x2="730" y2="74" stroke="#E2E8F0" />
          <text x="438" y="96" fill="#059669" fontSize="11" fontWeight="700">• Logistic (S-Shaped): dN/dt = rN[(K−N)/K]</text>
          <text x="448" y="114" fill="#475569" fontSize="10">Limited resources; realistic; levels off at Carrying</text>
          <text x="448" y="130" fill="#475569" fontSize="10">Capacity (K = max population habitat can support).</text>
        </svg>
      );

    case 'honeybee-bird-sex':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Honeybee Haplodiploidy and Bird ZZ-ZW">
          <rect x="12" y="12" width="360" height="132" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="192" y="32" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">HONEYBEE (Haplodiploidy)</text>
          <text x="100" y="56" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Female (2n = 32)</text>
          <text x="284" y="56" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Male Drone (n = 16)</text>
          <text x="100" y="76" textAnchor="middle" fill="#2563EB" fontSize="10">Meiosis → Egg (n=16)</text>
          <text x="284" y="76" textAnchor="middle" fill="#059669" fontSize="10">Mitosis → Sperm (n=16)</text>
          <rect x="26" y="92" width="160" height="40" rx="8" fill="#FFFFFF" stroke="#D97706" />
          <text x="106" y="109" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Unfertilised Egg</text>
          <text x="106" y="124" textAnchor="middle" fill="#B45309" fontSize="10">→ Male Drone (n = 16)</text>
          <rect x="198" y="92" width="160" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" />
          <text x="278" y="109" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Fertilised Egg (n+n)</text>
          <text x="278" y="124" textAnchor="middle" fill="#B45309" fontSize="10">→ Female Queen/Worker (2n)</text>

          <rect x="388" y="12" width="360" height="132" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="568" y="32" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">BIRDS (ZZ–ZW Female Heterogamety)</text>
          <text x="478" y="58" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">Male = ZZ</text>
          <text x="658" y="58" textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="700">Female = ZW (decides sex!)</text>
          <text x="478" y="78" textAnchor="middle" fill="#475569" fontSize="10.5">All sperms carry Z</text>
          <text x="658" y="78" textAnchor="middle" fill="#475569" fontSize="10.5">50% eggs Z  •  50% eggs W</text>
          <rect x="414" y="94" width="142" height="36" rx="8" fill="#DBEAFE" stroke="#2563EB" />
          <text x="485" y="116" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">Z + Z → Male (ZZ)</text>
          <rect x="576" y="94" width="148" height="36" rx="8" fill="#FEE2E2" stroke="#DC2626" />
          <text x="650" y="116" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">Z + W → Female (ZW)</text>
        </svg>
      );

    case 'natural-selection-graphs':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="3 Types of Natural Selection">
          {[
            { x: 14, c: '#059669', bg: '#ECFDF5', t: '1. STABILISING', sub: 'Mean value favoured (taller, narrow peak)', path: 'M 36 112 Q 110 110 130 42 Q 150 110 224 112' },
            { x: 264, c: '#2563EB', bg: '#EFF6FF', t: '2. DIRECTIONAL', sub: 'Peak shifts to one extreme side', path: 'M 286 112 Q 360 108 424 44 Q 448 110 474 112' },
            { x: 514, c: '#EA580C', bg: '#FFF7ED', t: '3. DISRUPTIVE', sub: 'Both extremes favoured (2 peaks!)', path: 'M 536 112 Q 576 44 612 96 Q 630 110 648 96 Q 684 44 724 112' }
          ].map((g, i) => (
            <g key={i}>
              <rect x={g.x} y="10" width="232" height="136" rx="12" fill={g.bg} stroke={g.c} strokeWidth="1.5" />
              <text x={g.x + 116} y="28" textAnchor="middle" fill={g.c} fontSize="11" fontWeight="700">{g.t}</text>
              <line x1={g.x + 18} y1="112" x2={g.x + 214} y2="112" stroke="#64748B" strokeWidth="1.5" />
              <path d={g.path} fill="none" stroke={g.c} strokeWidth="2.8" />
              <text x={g.x + 116} y="134" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">{g.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'antibody-h2l2':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Antibody Molecule H2L2">
          {/* Heavy chains (Y shape) */}
          <path d="M 160 142 L 160 88 L 114 42" fill="none" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 186 142 L 186 88 L 232 42" fill="none" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Light chains */}
          <line x1="94" y1="54" x2="130" y2="90" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
          <line x1="252" y1="54" x2="216" y2="90" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
          {/* Disulphide bonds */}
          <line x1="164" y1="100" x2="182" y2="100" stroke="#DC2626" strokeWidth="2.5" />
          <line x1="164" y1="112" x2="182" y2="112" stroke="#DC2626" strokeWidth="2.5" />
          {/* Antigen binding tips */}
          <circle cx="104" cy="44" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <circle cx="242" cy="44" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />

          {/* Labels */}
          <rect x="306" y="16" width="436" height="134" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="322" y="40" fill="#D97706" fontSize="11.5" fontWeight="700">• Yellow Tips = Antigen-Binding Sites (variable region)</text>
          <text x="322" y="64" fill="#1D4ED8" fontSize="11.5" fontWeight="700">• Blue = 2 Heavy Chains (H₂)   |   Green = 2 Light Chains (L₂)</text>
          <text x="322" y="88" fill="#DC2626" fontSize="11.5" fontWeight="700">• Red Bars = Disulphide Bonds (–S–S–) holding chains together</text>
          <text x="322" y="114" fill="#0F172A" fontSize="11" fontWeight="600">Chemical Nature: Glycoprotein (Immunoglobulin) • Made by B-lymphocytes</text>
          <text x="322" y="134" fill="#475569" fontSize="10.5">Types: IgA (colostrum), IgG (placenta), IgE (allergy), IgM</text>
        </svg>
      );

    default:
      return null;
  }
}

export function BiologyItemVisualDiagram({ itemId }) {
  const visualId = BIO_ITEM_TO_VISUAL_ID[itemId];
  if (!visualId) return null;
  const svg = renderBioDiagramSvg(visualId);
  if (!svg) return null;

  return (
    <div className="rounded-xl bg-[#FCFDFB] border border-[var(--border-default)] p-3 sm:p-3.5 space-y-2 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A5D3F]">
          {BIO_VISUAL_TITLES[visualId] || 'Visual Concept Diagram'}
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
