// ============================================================================
// CLASS 12 PHYSICS (042) — CENTRAL CLUSTER SET A 2026–27 & CBSE BLUEPRINT
// ============================================================================
// Tuned directly to Central Cluster Common Paper Physics (042) 2026–27 Set A
// + MLL 2026 + Physics SSM 2026–27 (70 Marks, 33 Questions, Sections A–E)
// ============================================================================

export const PHYSICS_EXAM_BLUEPRINT = [
  { sec: 'Sec A', detail: '12 MCQs + 4 A/R', marks: '16M' },
  { sec: 'Sec B', detail: '5 VSA (2M)', marks: '10M' },
  { sec: 'Sec C', detail: '7 SA (3M)', marks: '21M' },
  { sec: 'Sec D', detail: '2 Case Study (4M)', marks: '8M' },
  { sec: 'Sec E', detail: '3 Long Answer (5M)', marks: '15M' }
];

export const PHYSICS_CHAPTER_INDEX = [
  { id: 'phy-ch-1', num: 1, name: 'Electric Charges & Fields' },
  { id: 'phy-ch-2', num: 2, name: 'Electrostatic Potential & Capacitance' },
  { id: 'phy-ch-3', num: 3, name: 'Current Electricity' },
  { id: 'phy-ch-4', num: 4, name: 'Moving Charges & Magnetism' },
  { id: 'phy-ch-5', num: 5, name: 'Magnetism & Matter' },
  { id: 'phy-ch-6', num: 6, name: 'Electromagnetic Induction' },
  { id: 'phy-ch-7', num: 7, name: 'Alternating Current' },
  { id: 'phy-ch-8', num: 8, name: 'Electromagnetic Waves' },
  { id: 'phy-ch-9', num: 9, name: 'Ray Optics & Optical Instruments' },
  { id: 'phy-ch-10', num: 10, name: 'Wave Optics' },
  { id: 'phy-ch-11', num: 11, name: 'Dual Nature of Radiation & Matter' },
  { id: 'phy-ch-12', num: 12, name: 'Atoms' },
  { id: 'phy-ch-13', num: 13, name: 'Nuclei' },
  { id: 'phy-ch-14', num: 14, name: 'Semiconductor Electronics' }
];

export const PHYSICS_SAHODAYA_SECTIONS = [
  {
    id: '5m',
    label: '5 Marks',
    fullTitle: '5-Mark Predicted Questions (Section E)',
    subtitle: '3 long answers (3M derivation + 2M numerical, ALL with OR choice) — Optics (Q31), Magnetism (Q32), and Electrostatics/Capacitance (Q33).',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-9',
        chapterName: 'Ray Optics & Optical Instruments (Ch 9)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-1-2',
            code: '1.1',
            title: 'Astronomical Refracting & Reflecting (Cassegrain) Telescope + Lens Combination Numericals',
            isBackup: false,
            simpleExplain:
              'A telescope grabs parallel light from a distant star with a big Objective lens/mirror (large fo) and magnifies that image with a small Eyepiece (small fe). For lenses touching in contact, simply add their powers: 1/F = 1/f₁ + 1/f₂.',
            howToSolve: [
              'Astronomical Refracting Telescope (Normal Adjustment — Image at ∞): Parallel rays focus at Fo = Fe → Tube Length L = fo + fe; Magnifying power M = β / α = fo / fe (or −fo / fe for inverted image). Shortcut when given fo = k·fe and L: (k + 1)fe = L!',
              'Reflecting (Cassegrain) Telescope Ray Diagram: Concave parabolic primary mirror focuses parallel rays → convex secondary mirror reflects them through a hole in the primary mirror to the eyepiece. 2 Big Advantages: (1) Zero chromatic aberration, (2) Parabolic mirror removes spherical aberration + lighter/easier mechanical support.',
              'Compound Microscope (Rotation): M = (L / fo)(1 + D / fe) at near point D = 25 cm; M = (L / fo)(D / fe) for relaxed eye. Both fo and fe must be SMALL.',
              'Lenses in Contact Numerical (Set A Q31b Trick): Step 1 — Use 1/v − 1/u = 1/f₁ to find initial screen position v₁. Step 2 — New screen position v₂ = v₁ + shift → use 1/v₂ − 1/u = 1/F to get combined F. Step 3 — Plug into 1/F = 1/f₁ + 1/f₂ to find the unknown concave lens focal length f₂ (comes out negative!).'
            ],
            equations: [
              'Telescope (Normal Adj.): M = −fo / fe   |   Tube Length: L = fo + fe',
              'Lenses in Contact: 1/F = 1/f₁ + 1/f₂   |   Microscope: M = (L / fo)(1 + D / fe)'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Draw a labelled ray diagram of a reflecting (Cassegrain) telescope and state two advantages over a refracting telescope. (b) In a refracting telescope, fo = 50 fe and tube length at normal adjustment is 102 cm. Find fo and fe.',
              answer:
                '• Cassegrain advantages: Free from chromatic aberration (mirrors don’t disperse light); parabolic mirror eliminates spherical aberration; easier to support heavy mirror from back.\n• Numerical: L = fo + fe = 50 fe + fe = 51 fe = 102 cm → fe = 2 cm, fo = 100 cm.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: '(a) Draw a neat labelled diagram for an astronomical telescope at normal adjustment and derive its magnifying power. (b) An object is 30 cm from a convex lens (f = 10 cm). Placing a concave lens in contact shifts the sharp image on the screen by 45 cm. Find the concave lens focal length.',
                answer: '• Initial image: 1/v₁ = 1/10 − 1/30 = 2/30 → v₁ = +15 cm.\n• Shifted image: v₂ = 15 + 45 = +60 cm → 1/F = 1/60 − 1/(−30) = 3/60 = 1/20 → F = +20 cm.\n• 1/f₂ = 1/F − 1/f₁ = 1/20 − 1/10 = −1/20 → f₂ = −20 cm.'
              },
              {
                year: 'Set A 2026–27 (OR)',
                prompt: 'Draw a ray diagram of a Cassegrain reflecting telescope, state two advantages over a refracting telescope, and find fo & fe when fo = 50 fe and L = 102 cm (final image at ∞).',
                answer: '51 fe = 102 cm → fe = 2 cm, fo = 100 cm. Advantages: no chromatic aberration, no spherical aberration (parabolic mirror), easier mechanical support.'
              }
            ]
          },
          {
            id: 'phy-5m-1-1',
            code: '1.2',
            title: 'Lens Maker’s Formula & Prism Formula (Including Normal Incidence Proof)',
            isBackup: true,
            simpleExplain:
              'Apply spherical surface refraction twice to derive the Lens Maker’s formula. For a glass prism, know BOTH minimum deviation (i = e) and normal incidence (i₁ = 0 → r₁ = 0 → r₂ = A)!',
            howToSolve: [
              'Lens Maker’s 3-Step Derivation: Surface 1: n₂/v′ − n₁/u = (n₂ − n₁)/R₁. Surface 2: n₁/v − n₂/v′ = (n₁ − n₂)/R₂. Add both → 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂).',
              'Lens in Water/Liquid Rule: Dipping a convex glass lens (n = 1.5) in water (n = 4/3) makes focal length 4× LARGER (so converging power DECREASES!). If n(liquid) > 1.5, convex lens turns diverging!',
              'Prism Minimum Deviation (δm): i = e = (A + δm)/2 and r₁ = r₂ = A/2 → n = sin[(A + δm)/2] / sin(A/2). Also remember: δ = i₁ + i₂ − A → so A = i₁ + i₂ − δ!',
              'Prism Normal Incidence Shortcut (Set A Q17!): When ray enters normally (i₁ = 0), r₁ = 0 → r₂ = A. Deviation δ = e − A → e = A + δ. Snell’s law at exit face: μ = sin e / sin r₂ = sin(A + δ) / sin A!'
            ],
            equations: [
              'Lens Maker’s: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂)   |   Prism: n = sin[(A + δm)/2] / sin(A/2)',
              'Prism Normal Incidence: μ = sin(A + δ) / sin A   |   General: A + δ = i₁ + i₂'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: 'A prism gives minimum deviation δm = 51° and gives deviation 62°48′ for two angles of incidence 40°6′ and 82°42′. Find prism angle A and refractive index n (sin 55.5° = 0.8241).',
              answer:
                '• Since i₁ + i₂ = A + δ → A = 40°6′ + 82°42′ − 62°48′ = 122°48′ − 62°48′ = 60°.\n• n = sin[(60° + 51°)/2] / sin(30°) = sin 55.5° / 0.5 = 0.8241 × 2 = 1.648.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'A ray of light is incident normally on a refracting face of a prism of prism angle A and suffers a deviation δ. Prove that μ = sin(A + δ) / sin A.',
                answer: 'Normal incidence → i₁ = 0 → r₁ = 0 → r₂ = A − r₁ = A. Since δ = i₁ + e − A = e − A → e = A + δ. Applying Snell’s law at second face: μ sin r₂ = 1·sin e → μ = sin(A + δ) / sin A.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-4',
        chapterName: 'Moving Charges & Magnetism (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-4-1',
            code: '2.1',
            title: 'Moving Coil Galvanometer (Sensitivity + Voltmeter/Ammeter Conversion) & Parallel Wires / Loop Torque',
            isBackup: false,
            simpleExplain:
              'A coil in a radial magnetic field twists by τ = NIAB = kθ. Remember the golden sensitivity trap: doubling turns N doubles Current Sensitivity (Is), but also doubles resistance R so Voltage Sensitivity (Vs) stays the same!',
            howToSolve: [
              'Current & Voltage Sensitivity: Is = θ/I = NAB/k (increase by increasing N, B, A or lowering torsion constant k of phosphor-bronze spring). Vs = θ/V = Is / R = NAB/(kR) — doubling N doubles wire length & R too, so Vs does NOT increase!',
              'Conversion Rules: (1) To Voltmeter (range V): Connect HIGH resistance R in SERIES: R = (V / Ig) − G. (2) To Ammeter (range I): Connect LOW Shunt S in PARALLEL: S = (Ig · G) / (I − Ig).',
              'Force Between Two Parallel Wires (length L, separation d): F/L = μ₀ I₁ I₂ / (2πd). Same direction currents ATTRACT; opposite REPEL. Definition of 1 Ampere: steady current in each of two infinite parallel wires 1 m apart in vacuum producing F/L = 2 × 10⁻⁷ N/m.',
              'Current Loop in Uniform Magnetic Field B: Net FORCE on ANY closed current loop in uniform B is ALWAYS ZERO! Torque τ = I (A × B) = NIAB sin θ (θ = angle between area normal n̂ and B; if plane is parallel to B, θ = 90° → max torque IAB; if plane is perpendicular to B, θ = 0° → τ = 0!).'
            ],
            equations: [
              'Is = NAB / k   |   Vs = NAB / (kR)   |   Voltmeter (series): R = V/Ig − G   |   Ammeter (parallel): S = Ig G / (I − Ig)',
              'Parallel Wires: F/L = μ₀ I₁ I₂ / (2πd)   |   Loop in Uniform B: F(net) = 0,  τ = IAB sin θ'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Define current sensitivity of a galvanometer and explain why increasing it may not increase voltage sensitivity. (b) Convert a galvanometer (G = 15 Ω, Ig = 20 mA) into a voltmeter of range 0–100 V.',
              answer:
                '• Is = θ/I = NAB/k. Increasing N increases wire length and resistance R proportionally, so Vs = NAB/(kR) remains unchanged.\n• Voltmeter series resistance: R = (V / Ig) − G = (100 / 0.02) − 15 = 5000 − 15 = 4985 Ω connected in SERIES.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: '(a) What is current sensitivity? Show how it can be increased and why it may not increase voltage sensitivity. (b) Convert G = 15 Ω, Ig = 20 mA into a 0–100 V voltmeter.',
                answer: 'R = (100 / 0.02) − 15 = 4985 Ω in series with the galvanometer.'
              },
              {
                year: 'Set A 2026–27 (OR)',
                prompt: '(a) Derive force between two long parallel wires and define 1 A. (b) A rectangular loop (10 cm × 5 cm, I = 12 A) is placed in uniform B = 3000 G along +z. Find net force and torque for different orientations.',
                answer: 'Net force = 0 in ALL orientations (uniform B). Max torque = IAB = 12 × (0.10 × 0.05) × 0.3 = 0.018 N·m when plane contains B (area normal ⊥ B), and τ = 0 when plane is in xy-plane (area normal ∥ B).'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-1',
        chapterName: 'Electrostatics & Capacitance (Ch 1 & Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-3-1',
            code: '3.1',
            title: 'Gauss’s Law (Spherical Shell + E vs r Graph) & Electric Dipole Torque (τ = p × E)',
            isBackup: false,
            simpleExplain:
              'Gauss’s Law proves a uniformly charged spherical shell acts like all its charge sits at the centre for points OUTSIDE (E = kq/r²), while INSIDE the electric field is strictly ZERO!',
            howToSolve: [
              'Gauss’s Law Shell Proof: (1) Outside (r > R): Draw concentric sphere of radius r → E(4πr²) = q/ε₀ → E = q / (4πε₀r²) (identical to point charge at centre!). (2) Inside (r < R): q(in) = 0 → E = 0 everywhere inside!',
              'Plot E vs r Graph: Flat horizontal line along E = 0 from r = 0 to R → vertical jump to max E = q/(4πε₀R²) at r = R → smooth 1/r² decay curve for r > R.',
              'Electric Dipole Torque Vector Trick (Set A Q33b!): Use cross product τ = p × E (remember î × k̂ = −ĵ and ĵ × k̂ = +î!). Magnitude |τ| = √(τx² + τy²); angle with +x axis from tan α = τy / τx.',
              'Other Gauss Rotations: Infinite wire E = λ / (2πε₀r); Infinite plane sheet E = σ / (2ε₀) (independent of r!).'
            ],
            equations: [
              'Spherical Shell: E(out) = q / (4πε₀r²),  E(in) = 0   |   Dipole Torque: τ = p × E = pE sin θ'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Use Gauss’s law to derive E outside & inside a uniformly charged spherical shell and plot E vs r. (b) An electric dipole p = (0.8î + 0.6ĵ) × 10⁻²⁹ C·m is in E = 1.0 × 10⁷ k̂ V/m. Find torque magnitude and angle with x-axis.',
              answer:
                '• τ = p × E = (0.8î + 0.6ĵ) × (1.0 k̂) × 10⁻²² = (−0.8ĵ + 0.6î) × 10⁻²² N·m.\n• |τ| = √(0.6² + 0.8²) × 10⁻²² = 1.0 × 10⁻²² N·m.\n• Angle with +x axis: tan α = −0.8 / 0.6 = −4/3 → α = −53.1° (53.1° clockwise from +x axis).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Use Gauss’s law for a spherical shell (r > R and r < R + E vs r graph), and calculate torque on p = (0.8î + 0.6ĵ) × 10⁻²⁹ C·m in E = 1.0 × 10⁷ k̂ V/m.',
                answer: 'E(in) = 0, E(out) = kq/r². τ = (0.6î − 0.8ĵ) × 10⁻²² N·m → |τ| = 1.0 × 10⁻²² N·m at 53.1° below +x axis.'
              }
            ]
          },
          {
            id: 'phy-5m-6-1',
            code: '3.2',
            title: 'Parallel Plate Capacitor With Dielectric/Conducting Slab & Series–Parallel Energy Sharing',
            isBackup: false,
            simpleExplain:
              'Inserting a dielectric slab of thickness t gives C = ε₀A / (d − t + t/K); if the slab is a CONDUCTOR (K = ∞), the t/K term vanishes → C = ε₀A / (d − t)! For energy ratios in circuits: Parallel shares SAME V (U ∝ C); Series shares SAME Q (U ∝ 1/C)!',
            howToSolve: [
              'Dielectric Slab (thickness t < d) Derivation: Field in air = E₀ (over d − t); field in slab = E₀/K (over t). V = E₀(d − t) + (E₀/K)t = (Q / ε₀A)(d − t + t/K) → C = ε₀A / (d − t + t/K).',
              'Conducting Plate Special Case (Set A Q9 MCQ!): For a metal/conducting slab, K = ∞ → C = C₀ · d / (d − t). If C triples (1 μF → 3 μF), d/(d−t) = 3 → t = 2d/3!',
              'Universal Capacitor Energy-Sharing Trick (Set A Q33 OR!): (1) Capacitors in PARALLEL have identical voltage V → U = ½CV² ∝ C (bigger C stores MORE energy!). (2) Capacitors in SERIES have identical charge Q → U = Q²/(2C) ∝ 1/C (smaller C stores MORE energy!).',
              'Battery Connected vs Disconnected: Connected (V fixed) → C→KC, Q→KQ, U→KU; Disconnected (Q fixed) → C→KC, V→V/K, U→U/K.'
            ],
            equations: [
              'Dielectric Slab: C = ε₀A / (d − t + t/K)   |   Conducting Slab (K = ∞): C = ε₀A / (d − t)',
              'Parallel (same V): U ∝ C   |   Series (same Q): U ∝ 1/C'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Derive capacitance of a parallel plate capacitor with a dielectric slab of thickness t (< d). (b) A 6 μF and 12 μF capacitor in parallel are connected in series with a 3 μF capacitor. If energy stored in 6 μF is E, find energy in 12 μF, 3 μF, and total energy from the battery.',
              answer:
                '• 6 μF ∥ 12 μF share same V → U(12 μF) = (12/6)E = 2E. Combined parallel block = 18 μF with total energy 3E.\n• 18 μF block is in SERIES with 3 μF (same Q, U ∝ 1/C) → U(3 μF) = (18/3) × 3E = 18E.\n• Total energy stored = E + 2E + 18E = 21E. (Note: Total energy drawn from battery = 2 × stored energy = 42E since half is dissipated as heat!)'
            },
            pyqs: [
              {
                year: 'Set A 2026–27 (OR)',
                prompt: 'Derive C with dielectric slab of thickness t (< d). Given 6 μF ∥ 12 μF in series with 3 μF and U(6 μF) = E, find energy in 12 μF, 3 μF, and total energy drawn from the battery.',
                answer: 'U(12 μF) = 2E; U(3 μF) = 18E; total stored energy = 21E; total energy drawn from battery = 2 × 21E = 42E.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-7',
        chapterName: 'Alternating Current — LCR & Transformer (Ch 7)',
        isBackup: true,
        items: [
          {
            id: 'phy-5m-5-1',
            code: '4.1',
            title: 'Series LCR Phasor/Resonance, AC vs DC Coil Table & Ideal Transformer',
            isBackup: true,
            simpleExplain:
              'With DC, an inductor coil only has resistance R = V/I (since ω = 0 → XL = 0). With AC, it has impedance Z = V/I = √(R² + XL²). Subtract them to grab XL and L in 3 lines!',
            howToSolve: [
              'Series LCR Phasor & Voltmeter Trap (Set A Q1!): Source Vrms = √[VR² + (VL − VC)²]. If Vrms = 50 V and V(L+C) = 40 V, then VR = √(50² − 40²) = 30 V (NOT 50 − 40 = 10 V!).',
              'AC vs DC Coil Table Numerical (Set A Q25!): Step 1 — Use DC column to find coil resistance R = V(DC) / I(DC). Step 2 — Use AC column to find impedance Z = V(AC) / I(AC). Step 3 — XL = √(Z² − R²) → L = XL / (2πf)!',
              'Ideal Transformer Numerical (Set A Q25 OR!): Vs/Vp = Ns/Np = Ip/Is; Pin = Pout = Vrms · Irms. Remember v(t) = V₀ sin(ωt) where V₀ = √2 Vrms!'
            ],
            equations: [
              'DC Coil: R = V/I   |   AC Coil: Z = V/I = √(R² + XL²)   |   L = √(Z² − R²) / (2πf)',
              'LCR Voltages: Vrms = √[VR² + (VL − VC)²]   |   Transformer: Vs/Vp = Ns/Np = Ip/Is'
            ],
            sampleQuestion: {
              marks: '3M/5M Sample',
              prompt: 'A coil gives V = 4 V, I = 1 A with DC, and V = 6 V, I = 1 A with AC of frequency 200/π Hz. Find its self-inductance L.',
              answer:
                '• From DC: R = 4/1 = 4 Ω. From AC: Z = 6/1 = 6 Ω.\n• XL = √(Z² − R²) = √(36 − 16) = √20 = 2√5 Ω.\n• ω = 2πf = 2π(200/π) = 400 rad/s → L = 2√5 / 400 = √5 / 200 ≈ 0.0112 H.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Calculate self-inductance of an inductor from AC (3V/0.5A, 6V/1A at f = 200/π Hz) and DC (4V/1A, 6V/1.5A) data. (OR) Ideal transformer 50 V → 250 V draws 200 W power — find input Irms, output v(t), i(t).',
                answer: 'Coil: R = 4 Ω, Z = 6 Ω, XL = 2√5 Ω, L = √5/200 ≈ 11.2 mH. Transformer: Irms(in) = P/Vp = 200/50 = 4 A; Irms(out) = 200/250 = 0.8 A; ratio k = 250/50 = 5 scales instantaneous output voltage 5× and current by 1/5.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '4m',
    label: '4M Case Study',
    fullTitle: '4-Mark Case Study Questions (Section D)',
    subtitle: '2 diagram/concept case studies (4M each) — Current Electricity (Drift Velocity & Rheostat — Q29) & Dual Nature (Photoelectric Graphs — Q30).',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-3',
        chapterName: 'Current Electricity — Drift Velocity & Rheostat Circuit (Ch 3)',
        isBackup: false,
        items: [
          {
            id: 'phy-4m-1-2',
            code: '1.1',
            title: 'Drift Velocity in Series vs Parallel Wires, Relaxation Time Ratio & Rheostat Circuit',
            isBackup: false,
            simpleExplain:
              'Think of current like water flowing through pipes: in SERIES (same current I), a narrower pipe forces water faster (vd ∝ 1/r²!). In PARALLEL (same voltage V & length L), electric field E = V/L is identical so drift velocity stays 1:1 regardless of thickness!',
            howToSolve: [
              'Rheostat Slider Rule (Set A Q29i): Moving slider toward the connected terminal P REDUCES active rheostat resistance → total circuit resistance drops → current I INCREASES → BOTH Ammeter reading (I) and Voltmeter reading (V = I·X) INCREASE!',
              'Series Multi-Radius Wire (Set A Q29ii): Same current I flows through all segments → I = neAvd → vd ∝ 1/A ∝ 1/r². Smallest radius (r/3) has LARGEST drift velocity; largest radius (r) has SMALLEST drift velocity!',
              'Parallel Different-Area Wires (Same material & length L — Set A Q29iii OR): Same voltage V across both → same electric field E = V/L → vd = (eE/m)τ does NOT depend on area A → ratio vd₁ : vd₂ = 1 : 1!',
              'Relaxation Time Ratio Trick (Set A Q29iii): Conductivity σ = ne²τ / m → τ ∝ σ / n. Just divide each conductor’s conductivity ratio by its electron density ratio to spot max and min τ instantly!'
            ],
            equations: [
              'Series (same I): vd = I / (n e π r²) ∝ 1/r²   |   Parallel (same V, L): vd = (e V / m L) τ → Ratio 1 : 1',
              'Conductivity & Relaxation Time: σ = n e² τ / m  ⇒  τ ∝ σ / n'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt:
                'A metallic wire has 3 series parts AC, CD, DB of equal length L and radii r, r/3, r/2 carrying drift velocities v₁, v₂, v₃.\n(i) Arrange v₁, v₂, v₃ in decreasing order. (1)\n(ii) If electron densities of X, Y, Z are 4:1:8 and conductivities are 2:1:2, which has max and min relaxation time τ? (2)\n(iii) If two wires of same material & length but different areas are joined in parallel, find ratio of drift velocities. (1)',
              answer:
                '• (i) Since I is constant, vd ∝ 1/r² → smallest radius (r/3 in CD) is fastest → v₂ > v₃ > v₁.\n• (ii) τ ∝ σ/n → X: 2/4 = 0.5, Y: 1/1 = 1.0, Z: 2/8 = 0.25 → Max τ = Y, Min τ = Z.\n• (iii) In parallel, V and L are identical → E = V/L is same → vd₁ : vd₂ = 1 : 1.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Case Study Q29: Rheostat slider moved toward P; 3-segment series wire (r, r/3, r/2); relaxation time ratio for n = 4:1:8 and σ = 2:1:2 (OR parallel wires drift velocity ratio).',
                answer: '(i) Both ammeter & voltmeter readings increase. (ii) v₂ > v₃ > v₁. (iii) Max τ = Y (1.0), Min τ = Z (0.25). OR Parallel wires ratio = 1 : 1.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-11',
        chapterName: 'Dual Nature of Radiation & Matter (Ch 11)',
        isBackup: false,
        items: [
          {
            id: 'phy-4m-2-1',
            code: '2.1',
            title: 'Photoelectric Effect Graphs, Constant-Intensity Frequency Trap & Visible-Light Metals',
            isBackup: false,
            simpleExplain:
              'Intensity is total energy per second = (photons/sec) × (hν). WATCH THE KILLER EXAM TRAP: if you increase frequency ν while keeping INTENSITY FIXED, each photon carries more energy so FEWER photons arrive per second → saturation photocurrent actually DECREASES!',
            howToSolve: [
              'Trap #1 (Set A Q30i & Q7!): Intensity I = n(photons/s) × hν. At FIXED intensity: higher frequency (Blue vs Red) means FEWER photons per second → saturation current DECREASES when frequency increases at fixed intensity! (And a Red beam has MORE photons than a Blue beam of equal intensity!)',
              'Trap #2 (Set A Q30ii): Planck’s constant h comes from the SLOPE (h/e) of the Cut-off (Stopping) Potential V₀ vs Frequency ν graph!',
              'Trap #3 (Set A Q30iii): Photocurrent vs Intensity graph (at fixed ν > ν₀) is a STRAIGHT LINE PASSING THROUGH THE ORIGIN!',
              'Trap #4 (Set A Q30iv): Higher frequency = higher Kmax → K(Blue) > K(Yellow) > K(Red). Alkali metals (Caesium, Potassium, Sodium) respond to VISIBLE light; Zn, Cd, Mg need UV light!'
            ],
            equations: [
              'Kmax = eV₀ = hν − φ₀   |   Slope of V₀ vs ν = h / e   |   Intensity I = n · hν'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt:
                'Einstein explained photoelectric effect using photons (E = hν).\n(i) When frequency is increased without changing intensity, what happens to saturation current? (1)\n(ii) Which graph gives Planck’s constant h? (1)\n(iii) Compare Kmax for Red, Yellow, Blue light of same intensity. (1)\n(iv) Which metal responds to visible light: Caesium, Zinc, Cadmium, or Magnesium? (1)',
              answer:
                '• (i) Decreases (fixed intensity I = nhν with larger ν means fewer photons/sec).\n• (ii) Cut-off (stopping) potential vs Frequency graph (slope = h/e).\n• (iii) KB > KY > KR (since νB > νY > νR).\n• (iv) Caesium (alkali metal with lowest work function).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Case Study Q30: (i) Frequency increased at constant intensity → saturation current? (ii) Graph for h? (iii) Photocurrent vs Intensity graph? (iv) KR, KY, KB order OR metal sensitive to visible light?',
                answer: '(i) Decreases. (ii) Cut-off potential vs Frequency. (iii) Straight line through origin. (iv) KB > KY > KR; OR Caesium.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-14',
        chapterName: 'Semiconductor Electronics — Full-Wave Rectifier (Ch 14)',
        isBackup: true,
        items: [
          {
            id: 'phy-4m-1-1',
            code: '3.1',
            title: 'p–n Junction Diode, Full-Wave Rectifier (2f Output) & Doping Concentration',
            isBackup: true,
            simpleExplain:
              'A Full-Wave Rectifier uses 2 diodes + a centre-tap transformer so BOTH halves of AC come out in the same direction — doubling the ripple frequency (50 Hz in → 100 Hz out)!',
            howToSolve: [
              'Full-Wave Rectifier (Set A Q28 — 3M/4M!): Draw centre-tap transformer + D₁, D₂ + load RL + input sine wave & output double-hump pulses. During +ve half D₁ conducts; during −ve half D₂ conducts — both send current downward through RL.',
              'Frequency Rule (Set A Q11!): Half-wave output = f; Full-wave output = 2f (50 Hz → 100 Hz!).',
              'Doping Concentration Numerical (Set A Q21 — 2M!): One trivalent dopant atom creates 1 hole → nh = (Host Si atoms/m³) / (doping ratio). Example: 5 × 10²⁸ / (5 × 10⁷) = 10²¹ holes/m³!'
            ],
            equations: [
              'Full-Wave Output Freq = 2f   |   Doping: nh = N(Si) / (doping ratio)   |   ne · nh = ni²'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Explain the working of a full-wave rectifier with labelled circuit diagram and input/output waveforms.',
              answer: 'Centre-tap transformer drives D₁ (forward biased in +ve half) and D₂ (forward biased in −ve half), pushing unidirectional current through RL on every half-cycle (output ripple frequency = 2f).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q28 (3M): With a neat labelled diagram, explain principle & working of a full-wave rectifier and draw input/output waveforms. Q21 (2M): 1 dopant per 5 × 10⁷ Si atoms (Si = 5 × 10²⁸/m³) → find holes/m³.',
                answer: 'Full-wave rectifier: centre-tap + D₁/D₂ conducting alternately. Q21: nh = 5 × 10²⁸ / (5 × 10⁷) = 1 × 10²¹ holes/m³.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '3m',
    label: '3 Marks',
    fullTitle: '3-Mark Short Answer Questions (Section C)',
    subtitle: '7 proofs & numericals (1 with OR choice) — Kirchhoff, Mutual Inductance, Fission Energy, AC/DC Coil, Huygens, Rutherford/Bohr & Full-Wave Rectifier.',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-10',
        chapterName: 'Wave Optics — Huygens Refraction & YDSE Geometry (Ch 10)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-2-1',
            code: '1.1',
            title: 'Huygens’ Principle (Snell’s Law Proof), Interference Conditions & Exact Path-Difference YDSE',
            isBackup: false,
            simpleExplain:
              'Every point on a wavefront sends out secondary wavelets at speed v. For interference, two waves MUST have the exact same frequency ω and constant phase difference; when D is NOT >> d, compute path difference directly using Pythagoras (S₂P − S₁P)!',
            howToSolve: [
              'Huygens Refraction Proof (Set A Q26!): Draw plane wavefront AB hitting boundary at angle i. While B moves BC = v₁t in medium 1, A emits wavelet of radius AE = v₂t in medium 2. From right triangles: sin i = v₁t / AC and sin r = v₂t / AC → sin i / sin r = v₁ / v₂ = n₂ / n₁ (Snell’s Law!).',
              'Coherence / Interference Condition (Set A Q4 MCQ!): Two waves interfere ONLY if they have the SAME angular frequency ω (e.g. sin ωt, cos ωt, sin(ωt + π/3) all interfere; sin 2ωt does NOT!).',
              'Exact Geometry YDSE (Set A Q18 — 2M!): When screen distance D = half slit separation (d = 2D) and P is at distance D from centre O: S₁P = D (straight across), S₂P = √(D² + (2D)²) = √5 D → path difference = (√5 − 1)D. Set equal to λ/2 (first minimum!) → D = λ / [2(√5 − 1)]!'
            ],
            equations: [
              'Huygens Snell’s Law: sin i / sin r = v₁ / v₂ = n₂₁   |   Standard YDSE: β = λD / d',
              'Exact First Minimum: Δx = S₂P − S₁P = λ/2   |   Single-Slit Central Max = 2λD / a'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'State Huygens’ principle and use it to prove the laws of refraction for a plane wavefront moving from rarer to denser medium.',
              answer: 'Each point on a wavefront acts as a source of secondary wavelets. Using right triangles ABC and AEC: sin i = v₁t/AC, sin r = v₂t/AC → sin i / sin r = v₁ / v₂ = n₂/n₁ (Snell’s law).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q26 (3M): State Huygens’ principle and prove laws of refraction. Q18 (2M): Two slits separated by 2D at distance D from screen; first minima falls at distance D from O — find D in terms of λ.',
                answer: 'Q26: sin i / sin r = v₁ / v₂. Q18: S₁P = D, S₂P = √(D² + 4D²) = √5 D → (√5 − 1)D = λ/2 → D = λ / [2(√5 − 1)].'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-6',
        chapterName: 'Electromagnetic Induction — Mutual Inductance & Induced Charge (Ch 6)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-2-1',
            code: '2.1',
            title: 'Mutual Inductance (Solenoid + Inner Loop) & Induced Charge (q = ΔΦ/R)',
            isBackup: false,
            simpleExplain:
              'Current I in the outer solenoid creates a uniform magnetic field B = μ₀nI inside. The magnetic flux through a tiny inner circular loop of radius r is simply B × πr² — divide by I to get M = μ₀ n π r² immediately!',
            howToSolve: [
              'Define Mutual Inductance: Magnetic flux linked with the secondary coil when unit current (1 A) flows in the primary coil (Φ₂ = M I₁). SI unit = Henry (H).',
              'Long Solenoid (radius R, turns/length n) + Inner Loop (radius r < R — Set A Q23!): Field inside solenoid B = μ₀ n I. Flux through 1-turn inner loop Φ = B · A(inner) = (μ₀ n I)(π r²) → M = Φ / I = μ₀ n π r²! (Notice: does NOT depend on outer radius R!)',
              'Induced Charge Shortcut (Set A Q10 MCQ!): Since ε = ΔΦ / Δt and I = ε / R → Total induced charge q = I · Δt = ΔΦ / R (INDEPENDENT of time Δt!).'
            ],
            equations: [
              'Solenoid + Inner 1-Turn Loop: M = μ₀ n π r²   |   Two Coaxial Solenoids: M = μ₀ n₁ n₂ π r₁² L',
              'Induced Charge: q = ΔΦ / R   (Independent of time!)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '(i) Define mutual inductance and write its SI unit. (ii) Derive mutual inductance of a long solenoid (radius R, n turns/m) and a coaxial 1-turn circular loop of radius r (< R) placed at its centre.',
              answer: '• SI unit: Henry (H). Field inside solenoid B = μ₀ n I → flux through inner loop Φ = (μ₀ n I)(π r²) → M = Φ/I = μ₀ n π r².'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q23 (3M): Define mutual inductance (SI unit) and derive M for a long solenoid (n turns/length) and coaxial inner circular loop (radius r < R). Q10 (1M): Coil R = 2 Ω, flux changes 2 Wb → 10 Wb in 0.2 s — find charge q.',
                answer: 'Q23: M = μ₀ n π r² (unit: Henry). Q10: q = ΔΦ / R = (10 − 2) / 2 = 4 C.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-12',
        chapterName: 'Atoms — Rutherford Scattering Graph & Bohr Quantisation (Ch 12)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-3-1',
            code: '3.1',
            title: 'Rutherford α-Scattering Graph, Bohr Postulates & Why Planets Are Not Quantised',
            isBackup: false,
            simpleExplain:
              'Rutherford’s graph drops sharply from θ = 0° to 180° — proving almost every α-particle flies straight through empty space, while 1 in 8,000 bounces straight back off a tiny dense positive nucleus.',
            howToSolve: [
              'Rutherford Graph Conclusions (Set A Q27i!): (1) Most α-particles pass undeviated (θ ≈ 0°) → most of an atom is EMPTY SPACE; (2) Very few deflect > 90° or rebound at 180° → entire positive charge & almost all mass is packed in a tiny central NUCLEUS (~10⁻¹⁵ m).',
              'Why Planetary Orbits Show No Quantisation (Set A Q27ii!): For Earth around the Sun, angular momentum L = mvr ≈ 10⁴⁰ J·s, so quantum number n = 2πL / h ≈ 10⁷⁴! For such an enormous n, the gap between adjacent quantised orbits (n and n+1) is unimaginably tiny → orbits appear completely continuous!',
              'Bohr Hydrogen Formulas: rn = 0.53 n² Å; En = −13.6 / n² eV (K = −E, U = 2E); Lyman (n₁=1 UV), Balmer (n₁=2 Visible), Paschen (n₁=3 IR).'
            ],
            equations: [
              'Bohr Quantisation: L = mvr = n h / (2π)   |   En = −13.6 / n² eV   |   1/λ = R(1/n₁² − 1/n₂²)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '(i) Sketch N(θ) vs scattering angle θ for α-particle scattering and state two conclusions. (ii) Why don’t we observe Bohr quantisation in planetary orbits around the Sun?',
              answer:
                '• Graph drops steeply as 1/sin⁴(θ/2). Conclusions: Atom is mostly empty space; positive charge & mass are concentrated in a tiny nucleus.\n• Planetary orbits have huge angular momentum → quantum number n ≈ 10⁷⁴, so spacing between successive levels is infinitesimally small and appears continuous.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q27 (3M): Draw N(θ) vs θ for α-scattering + 2 conclusions; explain why we never speak of Bohr orbit quantisation for planets around the Sun.',
                answer: 'Steeply falling curve N(θ) ∝ 1/sin⁴(θ/2); empty space + tiny positive nucleus. For planets, n = 2πmvr/h ≈ 10⁷⁴ so fractional jump 1/n is zero — levels merge into a continuum.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-13',
        chapterName: 'Nuclei — Fission Potential Energy & BE/A Curve (Ch 13)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-4-1',
            code: '4.1',
            title: 'Fission Coulomb Potential Energy (Two Touching Daughter Nuclei), Nuclear Density & BE/A Curve',
            isBackup: false,
            simpleExplain:
              'Just after a heavy nucleus splits into two identical halves touching each other, their centres are separated by d = 2R (where R = R₀ A^(1/3)). Simply plug q₁ = q₂ = Ze and d = 2R into U = k q₁ q₂ / (2R)!',
            howToSolve: [
              'Fission Touching-Nuclei Potential Energy (Set A Q24!): Step 1 — Halve mass number A and atomic number Z (e.g. ²⁵⁰X₁₀₀ → two ¹²⁵Y₅₀ nuclei). Step 2 — Find daughter radius R = R₀ (A/2)^(1/3) (for 125, cube root is 5 → R = 5 R₀!). Step 3 — Centre separation d = 2R = 10 R₀ → U = (9 × 10⁹)(50 × 1.6 × 10⁻¹⁹)² / (2R) (convert to MeV by dividing by 1.6 × 10⁻¹³ J/MeV!).',
              'Nuclear Density Proof: R = R₀ A^(1/3) → V ∝ A and M ∝ A → density ρ is CONSTANT (independent of A!).',
              'BE/A vs A Curve (Set A Q13 A/R!): Peaks at ⁵⁶Fe (~8.75 MeV). For LIGHT nuclei (A < 56), BE/A INCREASES with Z (so fusion releases energy); for HEAVY nuclei (A > 56), BE/A DECREASES with Z (so fission releases energy)!'
            ],
            equations: [
              'Daughter Radius: R = R₀ (A/2)^(1/3)   |   Touching Potential Energy: U = k (Z₁Z₂ e²) / (2R)',
              'Nuclear Density ρ = Constant (Independent of A)   |   1 MeV = 1.6 × 10⁻¹³ J'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Find the electrical potential energy of the two identical nuclei formed just after fission of ²⁵⁰X₁₀₀ (R₀ = 1.28 × 10⁻¹⁵ m).',
              answer:
                '• Each daughter has A′ = 125, Z′ = 50 → R = 1.28 × 10⁻¹⁵ × (125)^(1/3) = 1.28 × 10⁻¹⁵ × 5 = 6.4 × 10⁻¹⁵ m.\n• Distance between centres d = 2R = 12.8 × 10⁻¹⁵ m.\n• U = (9 × 10⁹ × 50² × (1.6 × 10⁻¹⁹)²) / (12.8 × 10⁻¹⁵) = 4.5 × 10⁻¹¹ J ≈ 281.25 MeV.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q24 (3M): Find the electrical potential energy of the two identical nuclei formed just after the fission of a ²⁵⁰X₁₀₀ nucleus (R₀ = 1.28 × 10⁻¹⁵ m).',
                answer: 'R = 5 R₀ = 6.4 × 10⁻¹⁵ m; d = 2R = 12.8 × 10⁻¹⁵ m; U = k(50e)²/(2R) = 4.5 × 10⁻¹¹ J ≈ 281.25 MeV.'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'phy-ch-3',
        chapterName: 'Current Electricity — Multi-Cell Kirchhoff Networks (Ch 3)',
        isBackup: true,
        items: [
          {
            id: 'phy-3m-1-1',
            code: '5.1',
            title: 'Kirchhoff’s Loop Rule Circuits, Terminal Potential Difference & Wheatstone Bridge',
            isBackup: true,
            simpleExplain:
              'Assign loop currents, trace around each closed loop adding +E (from − to +) and −IR (going with current), solve for I, and then check terminal voltage across each cell (discharging: V = E − Ir; charging: V = E + Ir)!',
            howToSolve: [
              'Kirchhoff’s Rules: Junction rule (ΣI = 0, charge conservation) & Loop rule (ΣΔV = 0, energy conservation).',
              'Terminal Potential Difference across a Cell: If current LEAVES positive terminal (discharging) → V = E − Ir. If current ENTERS positive terminal (charging) → V = E + Ir!',
              'Wheatstone Bridge: Null deflection Ig = 0 → P / Q = R / S.'
            ],
            equations: [
              'Discharging Cell: V = E − I r   |   Charging Cell: V = E + I r   |   Wheatstone Bridge: P/Q = R/S'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Two cells (2 V, 2 Ω) and (1 V, 1 Ω) are in one loop and (3 V, 3 Ω) and (1 V, 1 Ω) in the second loop sharing a 2 Ω branch BD (Set A Q22). State how you find V(BD) and terminal p.d. of each cell.',
              answer: 'Write two Kirchhoff loop equations for loops ABDA and BCDB to solve branch currents I₁, I₂, and I(BD) = I₁ − I₂; then V(BD) = 2 · I(BD) and use V = E ∓ Ir on cells G and H.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q22 (3M): Cells E(2V, 2Ω), F(1V, 1Ω), G(3V, 3Ω), H(1V, 1Ω) connected with diagonal 2 Ω between B and D. Find p.d. between B & D and across terminals of G & H.',
                answer: 'Solving loops ABDA (3I₁ + 2(I₁ − I₂) = 1 → 5I₁ − 2I₂ = 1) and BCDB (4I₂ − 2(I₁ − I₂) = 2 → −2I₁ + 6I₂ = 2) gives I₁ = 5/13 A, I₂ = 6/13 A → I(BD) = 1/13 A → V(BD) = 2/13 V ≈ 0.154 V; VG = 3 − 3(6/13) = 21/13 V ≈ 1.62 V; VH = 1 + 1(6/13) = 19/13 V ≈ 1.46 V.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '2m',
    label: '2 Marks',
    fullTitle: '2-Mark Very Short Answers (Section B)',
    subtitle: '5 crisp 2M proofs & quick numericals — Conduction vs Displacement Current, Magnet + Coil Null Point, EM Wave Medium, Magnetism Materials.',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-8',
        chapterName: 'Electromagnetic Waves (Ch 8)',
        isBackup: false,
        items: [
          {
            id: 'phy-2m-1-1',
            code: '1.1',
            title: 'Conduction vs Displacement Current & EM Wave in a Dielectric Medium (n = √(εr μr))',
            isBackup: false,
            simpleExplain:
              'Conduction current flows through wires via moving electrons; displacement current bridges the empty gap inside a charging capacitor via changing electric flux — and BOTH generate magnetic fields!',
            howToSolve: [
              'Conduction vs Displacement Current (Set A Q20!): Similarity — BOTH produce a magnetic field (Ampère–Maxwell law) and have the same magnitude inside a charging capacitor (Ic = Id). Dissimilarity — Conduction current is due to actual flow of free charges in a conductor, whereas displacement current (Id = ε₀ dΦE/dt) arises from a time-varying electric field even in vacuum.',
              'EM Wave Entering a Medium (Set A Q8 MCQ!): Refractive index n = √(εr μr). Frequency ν NEVER changes when entering a medium; wavelength becomes λ′ = λ / n and speed becomes v = c / n! Example: εr = 3/2, μr = 8/3 → n = √4 = 2 → wavelength is HALVED, frequency UNCHANGED!'
            ],
            equations: [
              'Id = ε₀ (dΦE / dt)   |   n = √(εr μr)   |   λ(medium) = λ / n   (Frequency ν = Constant)'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate between conduction current and displacement current giving one similarity and one dissimilarity.',
              answer: '• Similarity: Both produce a magnetic field and have equal magnitude in a charging capacitor circuit.\n• Dissimilarity: Conduction current is caused by flow of free electrons in a conductor; displacement current is caused by changing electric flux (ε₀ dΦE/dt) even in empty space.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q20 (2M): Differentiate between conduction current and displacement current (1 similarity + 1 dissimilarity). Q8 (1M): EM wave enters medium with εr = 3/2, μr = 8/3 → effect on λ and ν?',
                answer: 'Q20: Both create magnetic field; conduction = charge flow, displacement = changing electric flux. Q8: n = √(3/2 × 8/3) = 2 → wavelength halved, frequency unchanged.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-5',
        chapterName: 'Magnetism & Matter + Field Superposition (Ch 5 & Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'phy-2m-2-1',
            code: '2.1',
            title: 'Bar Magnet + Circular Coil Null Point & Dia / Para / Ferromagnetic Materials',
            isBackup: false,
            simpleExplain:
              'To keep a compass needle undeflected at the origin, simply equate the bar magnet’s equatorial field B = μ₀M / (4πr³) to the circular coil’s axial field B = μ₀ I a² / [2(a² + r²)^(3/2)] in opposite directions!',
            howToSolve: [
              'Null Point Superposition (Set A Q19!): Magnet on y-axis (0, r) with axis along x → origin O is on its EQUATORIAL line → B(magnet) = μ₀ M / (4π r³) pointing from N to S along −x (if S is right, dipole points −x, equatorial B points +x!). Coil on x-axis (r, 0) → O is on its AXIAL line → B(coil) = μ₀ I a² / [2(a² + r²)^(3/2)]. Equate them to solve for I, and use Right-Hand Thumb Rule for current direction!',
              'Magnetic Materials: Diamagnetic (χ small −, independent of T, expels field lines), Paramagnetic (χ small +, χ ∝ 1/T), Ferromagnetic (χ huge +, becomes paramagnetic above Curie temperature Tc).'
            ],
            equations: [
              'Magnet Equatorial Field: B = μ₀ M / (4π r³)   |   Coil Axial Field: B = μ₀ I a² / [2(a² + r²)^(3/2)]'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'A small magnet of moment M at (0, r) has its axis parallel to x-axis (N left, S right). A 1-turn coil of radius a at (r, 0) has its axis along x-axis. Find current I so a needle at origin O stays undeflected.',
              answer: 'Equate B(magnet) = μ₀M / (4πr³) with B(coil) = μ₀ I a² / [2(a² + r²)^(3/2)] → I = M (a² + r²)^(3/2) / (2π a² r³), directed clockwise when viewed from +x (producing opposing field along −x).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Q19 (2M): Small magnet M at (0, r) parallel to x-axis + 1-turn coil (radius a) at (r, 0) along x-axis. Find current I and direction for null deflection at origin O.',
                answer: 'I = M (a² + r²)^(3/2) / (2π a² r³) (or M / (2π a²) if r >> a); current flows such that coil’s axial field opposes the magnet’s equatorial field at O.'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const PHYSICS_MCQ_TRAPS = [
  {
    num: 1,
    trap: 'In Series LCR, Vrms = √[VR² + (VL − VC)²] — NEVER just add/subtract voltages directly!',
    why: 'Direct Q1 on Set A 2026–27! With Vrms = 50 V and V(L+C) = 40 V, VR = √(50² − 40²) = 30 V.'
  },
  {
    num: 2,
    trap: 'E = −dV/dx (WATCH THE MINUS SIGN!): If V = 10 − 50x, then E = +50 N/C along +x.',
    why: 'Direct Q2 on Set A 2026–27! Electric field always points toward DECREASING potential.'
  },
  {
    num: 3,
    trap: 'Two heaters (P₁, V) & (P₂, V) in series across V/2 consume P₁P₂ / [4(P₁ + P₂)] (not half!).',
    why: 'Direct Q3 on Set A 2026–27! Since P = V²/R, halving voltage cuts power by (1/2)² = 1/4.'
  },
  {
    num: 4,
    trap: 'An object placed at the focus F of a CONCAVE (diverging) lens forms an image between O and F (at f/2), NOT at infinity!',
    why: 'Direct Q6 on Set A 2026–27! Only a convex lens sends rays from F to infinity; a concave lens diverges them.'
  },
  {
    num: 5,
    trap: 'Equal intensity Red vs Blue beam → RED has MORE photons/sec; increasing ν at fixed intensity DECREASES saturation photocurrent!',
    why: 'Tested TWICE on Set A 2026–27 (Q7 & Q30i)! Since I = n hν, smaller ν (Red) needs larger photon count n.'
  },
  {
    num: 6,
    trap: 'EM wave enters dielectric (εr, μr): Frequency NEVER changes; wavelength shrinks by n = √(εr μr).',
    why: 'Direct Q8 on Set A 2026–27! εr = 3/2, μr = 8/3 → n = 2 → λ is halved, ν unchanged.'
  },
  {
    num: 7,
    trap: 'Conducting plate of thickness t inside a capacitor gives C = C₀ d / (d − t) (K = ∞).',
    why: 'Direct Q9 on Set A 2026–27! Tripling C (1 μF → 3 μF) gives t = 2d/3.'
  },
  {
    num: 8,
    trap: 'Induced charge q = ΔΦ / R does NOT depend on how fast the flux changed (time cancels out!).',
    why: 'Direct Q10 on Set A 2026–27! ΔΦ = 8 Wb, R = 2 Ω → q = 4 C regardless of 0.2 s.'
  },
  {
    num: 9,
    trap: 'Full-wave rectifier DOUBLES ripple frequency (50 Hz in → 100 Hz out); Half-wave keeps it 50 Hz.',
    why: 'Direct Q11 on Set A 2026–27!'
  },
  {
    num: 10,
    trap: 'Dipping a convex glass lens in water INCREASES focal length 4× → Converging power DECREASES!',
    why: 'Direct Q16 A/R on Set A 2026–27! Both A ("power increases") and R ("f depends only on R₁, R₂") are FALSE.'
  },
  {
    num: 11,
    trap: 'Heating an intrinsic semiconductor DECREASES its resistance (unlike metals) because free electron-hole pairs jump exponentially.',
    why: 'Direct Q14 A/R on Set A 2026–27! Both A and R are true and R correctly explains A.'
  },
  {
    num: 12,
    trap: 'Light nuclei (A < 56): BE/A INCREASES with Z (fusion releases energy); Heavy nuclei (A > 56): BE/A DECREASES with Z (fission releases energy).',
    why: 'Direct Q13 A/R on Set A 2026–27! Reason reversed the two trends → A true, R false.'
  }
];
