import React from 'react';

// ============================================================================
// CUSTOM VISUAL SVG DIAGRAMS FOR PHYSICS (042) BLUEPRINT GUIDE (Screen + A4 PDF)
// ============================================================================

const PHY_ITEM_TO_VISUAL_ID = {
  'phy-5m-1-1': 'lens-maker-liquid',
  'phy-5m-1-2': 'telescope-ray-diagram',
  'phy-5m-1-3': 'prism-deviation-curve',
  'phy-5m-2-1': 'ydse-vs-diffraction',
  'phy-5m-3-2': 'electric-dipole-field',
  'phy-5m-3-1': 'gauss-shell-graph',
  'phy-5m-6-1': 'capacitor-battery-matrix',
  'phy-5m-4-2': 'biot-savart-loop-solenoid',
  'phy-5m-4-1': 'galvanometer-conversion',
  'phy-5m-5-1': 'lcr-phasor-resonance',
  'phy-4m-1-1': 'full-wave-rectifier-wave',
  'phy-4m-2-1': 'photoelectric-v0-graph',
  'phy-4m-1-2': 'drift-velocity-series-parallel',
  'phy-3m-1-2': 'wheatstone-bridge',
  'phy-3m-3-1': 'rutherford-alpha-scattering',
  'phy-3m-4-1': 'binding-energy-curve'
};

const PHY_VISUAL_TITLES = {
  'lens-maker-liquid': 'Visual Concept: Lens Maker’s Formula & Effect of Immersing Glass Lens in Liquid',
  'telescope-ray-diagram': 'Visual Diagram: Astronomical Refracting Telescope in Normal Adjustment (L = fo + fe)',
  'prism-deviation-curve': 'Visual Graph: Prism Angle of Deviation (δ) vs Incidence (i) — Minimum Deviation δm',
  'ydse-vs-diffraction': 'Visual Comparison: YDSE Interference (Equal Width) vs Single-Slit Diffraction (2× Central Max)',
  'electric-dipole-field': 'Visual Diagram: Electric Dipole Axial (2kp/r³) vs Equatorial (kp/r³) — 2 : 1 Ratio',
  'gauss-shell-graph': 'Visual Graph: Electric Field (E) vs Distance (r) for Thin Spherical Shell (E = 0 Inside)',
  'capacitor-battery-matrix': 'Visual Cheat-Card: Inserting Dielectric K (Battery Connected vs Disconnected)',
  'biot-savart-loop-solenoid': 'Visual Diagram: Circular Loop Axial Field (Biot–Savart) & Long Solenoid (Ampere’s Law)',
  'galvanometer-conversion': 'Visual Circuit: Converting Galvanometer → Ammeter (Parallel Shunt) vs Voltmeter (Series R)',
  'lcr-phasor-resonance': 'Visual Diagram: Series LCR Phasor Triangle & Resonance Current Curve',
  'full-wave-rectifier-wave': 'Visual Waveforms: AC Input → Full-Wave Rectified Output (2f Ripple)',
  'photoelectric-v0-graph': 'Visual Graph: Stopping Potential (V₀) vs Frequency (ν) — Parallel Slope h/e',
  'drift-velocity-series-parallel': 'Visual Comparison: Drift Velocity in Series Wire (vd ∝ 1/r²) vs Parallel Wires (1 : 1)',
  'wheatstone-bridge': 'Visual Circuit: Balanced Wheatstone Bridge (Ig = 0 → P/Q = R/S)',
  'rutherford-alpha-scattering': 'Visual Graph: Rutherford α-Scattering N(θ) vs Angle θ & Bohr Hydrogen Levels',
  'binding-energy-curve': 'Visual Graph: Binding Energy per Nucleon (BE/A) vs Mass Number (A) — Fusion vs Fission'
};

function renderPhysicsSvg(visualId) {
  switch (visualId) {
    case 'lens-maker-liquid':
      return (
        <svg viewBox="0 0 760 148" className="w-full h-auto" role="img" aria-label="Lens Maker Formula and Liquid Immersion Effect">
          {[
            { x: 14, bg: '#ECFDF5', br: '#6EE7B7', t: '#065F46', head: '1. AIR / WATER (nL < 1.5)', l1: 'Converging lens stays CONVEX', l2: 'In water (4/3): f becomes 4× larger', l3: 'Power P = 1/f DECREASES!' },
            { x: 266, bg: '#EFF6FF', br: '#93C5FD', t: '#1E40AF', head: '2. MATCHING LIQUID (nL = 1.5)', l1: 'No bending (ng / nL − 1 = 0)', l2: 'Focal length f = ∞ (Power = 0)', l3: 'Lens becomes INVISIBLE!' },
            { x: 518, bg: '#FEF2F2', br: '#FCA5A5', t: '#991B1B', head: '3. DENSER LIQUID (nL > 1.5)', l1: '(ng / nL − 1) turns NEGATIVE', l2: 'Convex glass lens turns DIVERGING', l3: 'Concave lens turns CONVERGING!' }
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="14" width="228" height="120" rx="12" fill={b.bg} stroke={b.br} strokeWidth="2" />
              <text x={b.x + 114} y="38" textAnchor="middle" fill={b.t} fontSize="10.8" fontWeight="700">{b.head}</text>
              <text x={b.x + 114} y="66" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600">{b.l1}</text>
              <text x={b.x + 114} y="88" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="600">{b.l2}</text>
              <text x={b.x + 114} y="114" textAnchor="middle" fill={b.t} fontSize="10.2" fontWeight="700">{b.l3}</text>
            </g>
          ))}
        </svg>
      );

    case 'electric-dipole-field':
      return (
        <svg viewBox="0 0 760 162" className="w-full h-auto" role="img" aria-label="Electric Dipole Axial vs Equatorial Field">
          {/* Dipole axis & equatorial bisector (kept clear of all text labels) */}
          <line x1="60" y1="96" x2="378" y2="96" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="175" y1="42" x2="175" y2="112" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="130" cy="96" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="130" y="100" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">−q</text>
          <circle cx="220" cy="96" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="220" y="100" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="700">+q</text>
          {/* Dipole vector p */}
          <line x1="146" y1="124" x2="198" y2="124" stroke="#059669" strokeWidth="2.5" />
          <polygon points="198,120 206,124 198,128" fill="#059669" />
          <text x="175" y="144" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">p = q·2a (→)</text>
          {/* Axial E arrow */}
          <line x1="292" y1="96" x2="360" y2="96" stroke="#DC2626" strokeWidth="2.8" />
          <polygon points="360,91 370,96 360,101" fill="#DC2626" />
          <text x="330" y="80" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700">E(axial) = 2kp/r³</text>
          <text x="330" y="116" textAnchor="middle" fill="#64748B" fontSize="9.5">(Same dir as p →)</text>
          {/* Equatorial E arrow (cleanly above bisector top) */}
          <line x1="210" y1="38" x2="146" y2="38" stroke="#2563EB" strokeWidth="2.8" />
          <polygon points="146,33 136,38 146,43" fill="#2563EB" />
          <text x="175" y="22" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">← E(eq) = kp/r³ (Opposite to p)</text>

          {/* Summary Box */}
          <rect x="424" y="18" width="320" height="126" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="442" y="42" fill="#0F172A" fontSize="11.5" fontWeight="700">Dipole Exam Shortcuts:</text>
          <text x="442" y="66" fill="#B91C1C" fontSize="10.5" fontWeight="700">• E(axial) / E(equatorial) = 2 : 1 (r &gt;&gt; a)</text>
          <text x="442" y="88" fill="#1D4ED8" fontSize="10.5" fontWeight="700">• Potential V = 0 on entire equatorial plane</text>
          <text x="442" y="110" fill="#047857" fontSize="10.5" fontWeight="700">• Uniform E: F(net) = 0,  τ = pE sin θ</text>
          <text x="442" y="130" fill="#475569" fontSize="9.8">Stable U(0°) = −pE  |  Unstable U(180°) = +pE</text>
        </svg>
      );

    case 'biot-savart-loop-solenoid':
      return (
        <svg viewBox="0 0 760 176" className="w-full h-auto" role="img" aria-label="Biot Savart Circular Loop and Ampere Solenoid">
          {/* Left: Circular Loop */}
          <rect x="14" y="8" width="352" height="160" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="190" y="29" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">BIOT–SAVART: Circular Loop Axial Field</text>
          <ellipse cx="100" cy="86" rx="16" ry="36" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
          <line x1="60" y1="86" x2="330" y2="86" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="242" cy="86" r="4.5" fill="#DC2626" />
          <line x1="242" y1="86" x2="310" y2="86" stroke="#DC2626" strokeWidth="2.8" />
          <polygon points="310,81 320,86 310,91" fill="#DC2626" />
          <text x="280" y="74" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700">B (axial)</text>
          <text x="172" y="76" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">x</text>
          <text x="190" y="150" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="700">B = μ₀ N I R² / [2(R² + x²)^(3/2)]</text>

          {/* Right: Solenoid */}
          <rect x="394" y="8" width="352" height="160" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
          <text x="570" y="29" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">AMPERE’S LAW: Long Straight Solenoid</text>
          <text x="570" y="48" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="700">Amperian loop (side L; B(out) ≈ 0)</text>
          {[456, 488, 520, 552, 584, 616, 648, 680].map((x, i) => (
            <ellipse key={i} cx={x} cy="86" rx="9" ry="18" fill="none" stroke="#059669" strokeWidth="2" />
          ))}
          <rect x="492" y="54" width="156" height="32" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
          <text x="570" y="124" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">Inside axis: Uniform B = μ₀ n I (→)</text>
          <text x="570" y="150" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="700">∮ B·dl = μ₀(nL)I ⇒ B = μ₀ n I</text>
        </svg>
      );

    case 'prism-deviation-curve':
      return (
        <svg viewBox="0 0 760 170" className="w-full h-auto" role="img" aria-label="Prism deviation vs incidence curve">
          <polygon points="110,22 30,136 190,136" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="110" y="50" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">A</text>
          <line x1="14" y1="108" x2="72" y2="82" stroke="#DC2626" strokeWidth="2.4" />
          <line x1="72" y1="82" x2="148" y2="82" stroke="#DC2626" strokeWidth="2.4" />
          <line x1="148" y1="82" x2="206" y2="108" stroke="#DC2626" strokeWidth="2.4" />
          <text x="110" y="122" textAnchor="middle" fill="#B91C1C" fontSize="9.8" fontWeight="700">r₁ = r₂ = A/2</text>
          <text x="110" y="156" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">At δm: i = e (ray ∥ base)</text>

          <line x1="300" y1="20" x2="300" y2="142" stroke="#1E293B" strokeWidth="2" />
          <line x1="300" y1="142" x2="720" y2="142" stroke="#1E293B" strokeWidth="2" />
          <text x="292" y="28" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">δ</text>
          <text x="720" y="158" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">Angle of Incidence (i)</text>
          <path d="M 335 32 Q 450 155 680 42" fill="none" stroke="#059669" strokeWidth="3" />
          <circle cx="485" cy="105" r="5" fill="#DC2626" />
          <line x1="300" y1="105" x2="485" y2="105" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="485" y1="105" x2="485" y2="142" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="292" y="109" textAnchor="end" fill="#DC2626" fontSize="11" fontWeight="700">δm</text>
          <text x="485" y="158" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">i = e = (A + δm)/2</text>
          <rect x="530" y="88" width="195" height="42" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="627" y="106" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">n = sin[(A + δm)/2] / sin(A/2)</text>
          <text x="627" y="122" textAnchor="middle" fill="#047857" fontSize="9.5">Single unique minimum δm</text>
        </svg>
      );

    case 'telescope-ray-diagram':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Astronomical Telescope Normal Adjustment">
          <line x1="20" y1="88" x2="735" y2="88" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <ellipse cx="180" cy="88" rx="10" ry="62" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
          <text x="180" y="162" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Objective (Large fo)</text>
          <ellipse cx="600" cy="88" rx="8" ry="42" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />
          <text x="600" y="145" textAnchor="middle" fill="#15803D" fontSize="10.5" fontWeight="700">Eyepiece (Small fe)</text>
          <line x1="30" y1="36" x2="180" y2="54" stroke="#DC2626" strokeWidth="2" />
          <line x1="30" y1="70" x2="180" y2="88" stroke="#DC2626" strokeWidth="2" />
          <line x1="180" y1="54" x2="480" y2="124" stroke="#DC2626" strokeWidth="2" />
          <line x1="180" y1="88" x2="480" y2="124" stroke="#DC2626" strokeWidth="2" />
          <line x1="480" y1="88" x2="480" y2="124" stroke="#0F172A" strokeWidth="3" />
          <text x="480" y="78" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">Fo = Fe (Real Image)</text>
          <line x1="480" y1="124" x2="600" y2="108" stroke="#059669" strokeWidth="2" />
          <line x1="600" y1="108" x2="730" y2="70" stroke="#059669" strokeWidth="2" />
          <line x1="480" y1="124" x2="600" y2="88" stroke="#059669" strokeWidth="2" />
          <line x1="600" y1="88" x2="730" y2="50" stroke="#059669" strokeWidth="2" />
          <text x="678" y="42" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Parallel rays (Image at ∞)</text>
          <line x1="180" y1="18" x2="480" y2="18" stroke="#2563EB" strokeWidth="1.6" />
          <text x="330" y="14" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700">fo</text>
          <line x1="480" y1="18" x2="600" y2="18" stroke="#16A34A" strokeWidth="1.6" />
          <text x="540" y="14" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="700">fe</text>
        </svg>
      );

    case 'ydse-vs-diffraction':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="YDSE Interference vs Single Slit Diffraction Intensity">
          <rect x="14" y="10" width="352" height="135" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="190" y="28" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">YDSE INTERFERENCE (2 Slits): Equal Width &amp; Equal Height</text>
          <line x1="34" y1="120" x2="346" y2="120" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M 40 120 Q 65 44 90 120 Q 115 44 140 120 Q 165 44 190 120 Q 215 44 240 120 Q 265 44 290 120 Q 315 44 340 120" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <text x="190" y="137" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700">Every bright fringe width β = λD/d  |  Imax = 4I₀</text>

          <rect x="394" y="10" width="352" height="135" rx="10" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="570" y="28" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">SINGLE-SLIT DIFFRACTION: Giant 2× Central Peak + Fading Sides</text>
          <line x1="414" y1="120" x2="726" y2="120" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M 420 120 Q 442 106 464 120 Q 486 92 508 120 Q 570 32 632 120 Q 654 92 676 120 Q 698 106 720 120" fill="none" stroke="#DC2626" strokeWidth="2.6" />
          <text x="570" y="137" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="700">Central Max Width = 2λD/a (2× side fringe) | Minima at ±λ/a</text>
        </svg>
      );

    case 'gauss-shell-graph':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Spherical Shell Electric Field vs Radius">
          <circle cx="130" cy="80" r="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.6" />
          <text x="130" y="76" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">INSIDE (r &lt; R)</text>
          <text x="130" y="94" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">E = 0</text>
          <text x="130" y="148" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">All charge +q sits on outer surface</text>

          <line x1="290" y1="18" x2="290" y2="130" stroke="#1E293B" strokeWidth="2" />
          <line x1="290" y1="130" x2="720" y2="130" stroke="#1E293B" strokeWidth="2" />
          <text x="282" y="28" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">E</text>
          <text x="720" y="146" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">Distance r</text>
          <line x1="290" y1="128" x2="430" y2="128" stroke="#DC2626" strokeWidth="3.5" />
          <line x1="430" y1="128" x2="430" y2="34" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="430" cy="34" r="5" fill="#2563EB" />
          <path d="M 430 34 Q 510 112 710 124" fill="none" stroke="#2563EB" strokeWidth="3" />
          <text x="360" y="116" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">E = 0 (inside)</text>
          <text x="430" y="146" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">r = R</text>
          <text x="585" y="72" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">E = kq / r² (∝ 1/r² outside)</text>
        </svg>
      );

    case 'galvanometer-conversion':
      return (
        <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="Galvanometer to Ammeter and Voltmeter">
          <rect x="14" y="12" width="352" height="126" rx="12" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="190" y="32" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="700">AMMETER = Low Shunt (S) in PARALLEL</text>
          <line x1="48" y1="74" x2="108" y2="74" stroke="#1E293B" strokeWidth="2" />
          <line x1="108" y1="54" x2="108" y2="96" stroke="#1E293B" strokeWidth="2" />
          <line x1="108" y1="54" x2="270" y2="54" stroke="#1E293B" strokeWidth="2" />
          <line x1="108" y1="96" x2="270" y2="96" stroke="#1E293B" strokeWidth="2" />
          <line x1="270" y1="54" x2="270" y2="96" stroke="#1E293B" strokeWidth="2" />
          <line x1="270" y1="74" x2="332" y2="74" stroke="#1E293B" strokeWidth="2" />
          <circle cx="189" cy="54" r="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="189" y="58" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">G</text>
          <rect x="155" y="86" width="68" height="20" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
          <text x="189" y="100" textAnchor="middle" fill="#15803D" fontSize="10.5" fontWeight="700">Shunt S</text>
          <text x="190" y="126" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">S = Ig · G / (I − Ig)   |   Ideal R = 0</text>

          <rect x="394" y="12" width="352" height="126" rx="12" fill="#FEF3C7" stroke="#FCD34D" />
          <text x="570" y="32" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="700">VOLTMETER = High Resistance (R) in SERIES</text>
          <line x1="432" y1="74" x2="710" y2="74" stroke="#1E293B" strokeWidth="2" />
          <circle cx="516" cy="74" r="16" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="516" y="78" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">G</text>
          <rect x="576" y="62" width="84" height="24" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
          <text x="618" y="78" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">High R</text>
          <text x="570" y="126" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">R = (V / Ig) − G   |   Ideal R = ∞</text>
        </svg>
      );

    case 'lcr-phasor-resonance':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Series LCR Phasor and Resonance Curve">
          <line x1="115" y1="138" x2="115" y2="24" stroke="#2563EB" strokeWidth="2.5" />
          <text x="108" y="32" textAnchor="end" fill="#1D4ED8" fontSize="11" fontWeight="700">VL (+90°)</text>
          <text x="108" y="140" textAnchor="end" fill="#D97706" fontSize="11" fontWeight="700">VC (−90°)</text>
          <line x1="115" y1="98" x2="270" y2="98" stroke="#059669" strokeWidth="2.5" />
          <text x="276" y="102" fill="#047857" fontSize="11" fontWeight="700">VR, I</text>
          <line x1="115" y1="98" x2="245" y2="42" stroke="#DC2626" strokeWidth="2.8" />
          <line x1="245" y1="42" x2="245" y2="98" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="166" y="54" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">V = I·Z</text>
          <text x="252" y="75" fill="#1D4ED8" fontSize="10" fontWeight="700">VL − VC</text>
          <text x="160" y="92" fill="#DC2626" fontSize="10.5" fontWeight="700">φ</text>

          <line x1="380" y1="20" x2="380" y2="136" stroke="#1E293B" strokeWidth="2" />
          <line x1="380" y1="136" x2="725" y2="136" stroke="#1E293B" strokeWidth="2" />
          <text x="372" y="28" textAnchor="end" fill="#1E293B" fontSize="10.5" fontWeight="700">Imax</text>
          <text x="725" y="152" textAnchor="end" fill="#1E293B" fontSize="10.5" fontWeight="700">Frequency (ω)</text>
          <path d="M 390 132 Q 495 128 545 28 Q 595 128 710 132" fill="none" stroke="#059669" strokeWidth="2.8" />
          <line x1="545" y1="28" x2="545" y2="136" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="545" y="152" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">ω₀ = 1/√(LC) (XL = XC)</text>
          <text x="645" y="52" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">At Resonance: Z = R (min)</text>
          <text x="645" y="66" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">Power Factor cos φ = 1</text>
        </svg>
      );

    case 'capacitor-battery-matrix':
      return (
        <svg viewBox="0 0 760 132" className="w-full h-auto" role="img" aria-label="Dielectric Insertion Battery Connected vs Disconnected">
          <rect x="14" y="12" width="352" height="108" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.8" />
          <text x="190" y="34" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">BATTERY CONNECTED (V = Constant)</text>
          <text x="32" y="60" fill="#0F172A" fontSize="11" fontWeight="600">• Capacitance C → K·C   |   Charge Q → K·Q</text>
          <text x="32" y="82" fill="#0F172A" fontSize="11" fontWeight="600">• Field E = V/d → UNCHANGED</text>
          <text x="32" y="104" fill="#047857" fontSize="11" fontWeight="700">• Energy U = ½CV² → K·U (INCREASES!)</text>

          <rect x="394" y="12" width="352" height="108" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.8" />
          <text x="570" y="34" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">BATTERY DISCONNECTED (Q = Constant)</text>
          <text x="412" y="60" fill="#0F172A" fontSize="11" fontWeight="600">• Capacitance C → K·C   |   Voltage V → V/K</text>
          <text x="412" y="82" fill="#0F172A" fontSize="11" fontWeight="600">• Field E → E/K (drops K times)</text>
          <text x="412" y="104" fill="#B91C1C" fontSize="11" fontWeight="700">• Energy U = Q²/(2C) → U/K (DECREASES!)</text>
        </svg>
      );

    case 'drift-velocity-series-parallel':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Drift Velocity Series vs Parallel Wires">
          <rect x="14" y="10" width="404" height="135" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="216" y="29" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">SERIES SEGMENTS (Same Current I → vd ∝ 1/r²)</text>
          <rect x="34" y="46" width="120" height="44" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="94" y="72" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">r (v₁ slowest)</text>
          <rect x="154" y="60" width="120" height="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="214" y="54" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="700">r/3 (v₂ FASTEST)</text>
          <rect x="274" y="54" width="120" height="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="334" y="72" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">r/2 (v₃)</text>
          <text x="216" y="118" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Thinnest segment moves fastest: v₂ &gt; v₃ &gt; v₁</text>
          <text x="216" y="134" textAnchor="middle" fill="#475569" fontSize="9.8">Since I = n e (π r²) vd = Constant</text>

          <rect x="434" y="10" width="312" height="135" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
          <text x="590" y="29" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">PARALLEL WIRES (Same V &amp; L)</text>
          <rect x="480" y="48" width="220" height="22" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <text x="590" y="63" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="700">Thick Wire (Area A₁)</text>
          <rect x="480" y="80" width="220" height="12" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <text x="590" y="106" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="700">Thin Wire (Area A₂)</text>
          <text x="590" y="128" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">vd = (eV/mL)τ → Ratio = 1 : 1 !</text>
        </svg>
      );

    case 'full-wave-rectifier-wave':
      return (
        <svg viewBox="0 0 760 145" className="w-full h-auto" role="img" aria-label="Full Wave Rectifier Input and Output Waveforms">
          <rect x="14" y="10" width="352" height="125" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="190" y="28" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">AC INPUT (Frequency = f, e.g. 50 Hz)</text>
          <line x1="34" y1="80" x2="346" y2="80" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 40 80 Q 78 24 116 80 Q 154 136 192 80 Q 230 24 268 80 Q 306 136 344 80" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <text x="78" y="56" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700">+ve</text>
          <text x="154" y="114" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">−ve</text>

          <rect x="394" y="10" width="352" height="125" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="570" y="28" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">FULL-WAVE OUTPUT (2 Diodes → Frequency = 2f = 100 Hz)</text>
          <line x1="414" y1="108" x2="726" y2="108" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 420 108 Q 458 34 496 108 Q 534 34 572 108 Q 610 34 648 108 Q 686 34 724 108" fill="none" stroke="#059669" strokeWidth="2.8" />
          <text x="458" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">D₁</text>
          <text x="534" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">D₂</text>
          <text x="610" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">D₁</text>
          <text x="686" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">D₂</text>
        </svg>
      );

    case 'photoelectric-v0-graph':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Stopping Potential vs Frequency Graph">
          <line x1="120" y1="16" x2="120" y2="146" stroke="#1E293B" strokeWidth="2" />
          <line x1="100" y1="110" x2="430" y2="110" stroke="#1E293B" strokeWidth="2" />
          <text x="112" y="24" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">V₀</text>
          <text x="425" y="126" textAnchor="end" fill="#1E293B" fontSize="11" fontWeight="700">Frequency (ν)</text>
          <line x1="190" y1="110" x2="315" y2="24" stroke="#2563EB" strokeWidth="2.8" />
          <line x1="190" y1="110" x2="120" y2="158" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="234" y="42" textAnchor="end" fill="#1D4ED8" fontSize="11" fontWeight="700">Metal A</text>
          <text x="190" y="126" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="700">ν₀A</text>
          <line x1="265" y1="110" x2="390" y2="24" stroke="#DC2626" strokeWidth="2.8" />
          <text x="372" y="54" textAnchor="start" fill="#B91C1C" fontSize="11" fontWeight="700">Metal B</text>
          <text x="265" y="126" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="700">ν₀B</text>

          <rect x="458" y="18" width="286" height="128" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="474" y="42" fill="#0F172A" fontSize="11.5" fontWeight="700">Universal Graph Rules:</text>
          <text x="474" y="66" fill="#1D4ED8" fontSize="10.5" fontWeight="700">• Both lines are PARALLEL → Slope = h / e</text>
          <text x="474" y="88" fill="#B91C1C" fontSize="10.5" fontWeight="700">• Larger x-intercept (ν₀B) → Higher φ₀</text>
          <text x="474" y="110" fill="#047857" fontSize="10.5" fontWeight="700">• y-intercept = −φ₀ / e</text>
          <text x="474" y="132" fill="#475569" fontSize="10">Intensity NEVER shifts this line!</text>
        </svg>
      );

    case 'wheatstone-bridge':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Balanced Wheatstone Bridge">
          <polygon points="100,78 220,22 340,78 220,134" fill="#F8FAFC" stroke="#2563EB" strokeWidth="2.4" />
          <line x1="220" y1="22" x2="220" y2="134" stroke="#DC2626" strokeWidth="2" />
          <circle cx="220" cy="78" r="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <text x="220" y="82" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="700">G</text>
          <text x="150" y="44" fill="#1D4ED8" fontSize="12" fontWeight="700">P</text>
          <text x="290" y="44" fill="#1D4ED8" fontSize="12" fontWeight="700">Q</text>
          <text x="150" y="120" fill="#1D4ED8" fontSize="12" fontWeight="700">R</text>
          <text x="290" y="120" fill="#1D4ED8" fontSize="12" fontWeight="700">S</text>
          <text x="86" y="82" textAnchor="end" fill="#0F172A" fontSize="11" fontWeight="700">A</text>
          <text x="220" y="15" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">B</text>
          <text x="354" y="82" fill="#0F172A" fontSize="11" fontWeight="700">C</text>
          <text x="220" y="150" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">D</text>

          <rect x="405" y="24" width="335" height="108" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
          <text x="422" y="48" fill="#065F46" fontSize="11.5" fontWeight="700">Balance Condition (Null Deflection):</text>
          <text x="422" y="74" fill="#0F172A" fontSize="11" fontWeight="600">1. When Ig = 0, Potential VB = VD</text>
          <text x="422" y="96" fill="#0F172A" fontSize="11" fontWeight="600">2. Ratio of resistances: P / Q = R / S</text>
          <text x="422" y="118" fill="#047857" fontSize="10.5" fontWeight="700">3. Central resistor (G) can be removed!</text>
        </svg>
      );

    case 'rutherford-alpha-scattering':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Rutherford Alpha Scattering Graph and Bohr Levels">
          <line x1="68" y1="18" x2="68" y2="128" stroke="#1E293B" strokeWidth="2" />
          <line x1="68" y1="128" x2="365" y2="128" stroke="#1E293B" strokeWidth="2" />
          <text x="60" y="26" textAnchor="end" fill="#1E293B" fontSize="10" fontWeight="700">N(θ)</text>
          <text x="72" y="142" fill="#1E293B" fontSize="9.5" fontWeight="700">0°</text>
          <text x="215" y="142" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="700">90°</text>
          <text x="360" y="142" textAnchor="end" fill="#1E293B" fontSize="9.5" fontWeight="700">180°</text>
          <text x="215" y="158" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="700">Scattering Angle θ</text>
          <path d="M 76 24 Q 92 100 165 114 Q 250 122 355 124" fill="none" stroke="#DC2626" strokeWidth="3" />
          <text x="235" y="44" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="700">N(θ) ∝ 1 / sin⁴(θ/2)</text>
          <text x="235" y="64" textAnchor="middle" fill="#334155" fontSize="9.8">• Most go straight (empty space)</text>
          <text x="235" y="80" textAnchor="middle" fill="#334155" fontSize="9.8">• 1 in 8000 rebounds (tiny nucleus)</text>

          <rect x="400" y="14" width="346" height="138" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="573" y="34" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">BOHR HYDROGEN LEVELS (En = −13.6/n² eV)</text>
          {[
            { y: 50, n: 'n = ∞ (0 eV)' },
            { y: 70, n: 'n = 3 (−1.51 eV)  ← Paschen (IR)' },
            { y: 94, n: 'n = 2 (−3.40 eV)  ← Balmer (Visible)' },
            { y: 124, n: 'n = 1 (−13.6 eV)  ← Lyman (UV)' }
          ].map((lvl, idx) => (
            <g key={idx}>
              <line x1="418" y1={lvl.y} x2="500" y2={lvl.y} stroke="#2563EB" strokeWidth="2" />
              <text x="510" y={lvl.y + 4} fill="#0F172A" fontSize="10" fontWeight="600">{lvl.n}</text>
            </g>
          ))}
          <text x="573" y="144" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">Standing wave: 2πr = nλ ⇒ mvr = nh/(2π)</text>
        </svg>
      );

    case 'binding-energy-curve':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Binding Energy per Nucleon Curve">
          <line x1="72" y1="18" x2="72" y2="136" stroke="#1E293B" strokeWidth="2" />
          <line x1="72" y1="136" x2="720" y2="136" stroke="#1E293B" strokeWidth="2" />
          <text x="64" y="28" textAnchor="end" fill="#1E293B" fontSize="10" fontWeight="700">BE/A</text>
          <text x="64" y="40" textAnchor="end" fill="#64748B" fontSize="9">(MeV)</text>
          <text x="720" y="152" textAnchor="end" fill="#1E293B" fontSize="10.5" fontWeight="700">Mass Number (A)</text>

          <path d="M 80 124 L 112 64 L 132 82 L 156 54 L 180 56 L 245 34 Q 420 32 540 44 L 690 58" fill="none" stroke="#2563EB" strokeWidth="3" />
          <circle cx="245" cy="34" r="5" fill="#DC2626" />
          <text x="245" y="24" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">⁵⁶Fe Peak (8.75 MeV — Most Stable)</text>

          <rect x="86" y="96" width="160" height="32" rx="6" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="166" y="110" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">Light Nuclei (A &lt; 20)</text>
          <text x="166" y="123" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">FUSION ↑ (Releases Energy)</text>

          <rect x="520" y="78" width="186" height="36" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="613" y="93" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700">Heavy Nuclei (U-235, A &gt; 170)</text>
          <text x="613" y="107" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="700">← FISSION (Moves to Higher BE/A)</text>

          <text x="390" y="64" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="700">Flat Plateau (30 &lt; A &lt; 170) → Nuclear Force Saturation</text>
        </svg>
      );

    default:
      return null;
  }
}

export function PhysicsItemVisualDiagram({ itemId }) {
  const visualId = PHY_ITEM_TO_VISUAL_ID[itemId];
  if (!visualId) return null;
  const svg = renderPhysicsSvg(visualId);
  if (!svg) return null;

  return (
    <div className="rounded-xl bg-[#FCFDFB] border border-[var(--border-default)] p-3 sm:p-3.5 space-y-2 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A5D3F]">
          {PHY_VISUAL_TITLES[visualId] || 'Visual Concept Diagram'}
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
