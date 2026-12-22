// ============================================================================
// CLASS 12 PHYSICS (042) — PREDICTED HIGH-YIELD BOARD & SAHODAYA BLUEPRINT
// ============================================================================
// Built from CBSE (042) 70-Mark Unit Weightage (Optics 18M, Mag/EMI/AC 17M,
// Elec/Current 16M, Modern 12M, Semiconductors 7M) + 2020–2025 CBSE PYQs +
// Physics MLL 2026 / SSM 2026–27 + Central Cluster Set A rotation patterns.
// Strictly rationalised CBSE 2025–26 / 2026–27 syllabus (no deleted topics).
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
    subtitle: '3 long answers (3M derivation + 2M numerical, ALL with OR choice) — Optics (18M), Electrostatics/Current (16M), and Magnetism/EMI/AC (17M).',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-9',
        chapterName: 'Ray Optics & Optical Instruments (Ch 9 — Top 5M Slot)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-1-1',
            code: '1.1',
            title: 'Refraction at Spherical Surface, Lens Maker’s Formula & Lens Immersed in Liquid',
            isBackup: false,
            simpleExplain:
              'Every glass lens is two curved surfaces back-to-back. Apply the spherical refraction formula once at the front face and once at the back face, add them up, and the intermediate image vanishes cleanly into the Lens Maker’s Formula.',
            howToSolve: [
              'Master Spherical Refraction Formula: n₂/v − n₁/u = (n₂ − n₁)/R (always send light left → right; Cartesian sign: left = −, right = +).',
              'Lens Maker’s 3-Step Derivation: (1) Surface 1 (air n₁ → glass n₂): n₂/v′ − n₁/u = (n₂ − n₁)/R₁. (2) Surface 2 (glass n₂ → air n₁, v′ acts as virtual object): n₁/v − n₂/v′ = (n₁ − n₂)/R₂. (3) Add both → n₂/v′ cancels → 1/v − 1/u = (n₂/n₁ − 1)(1/R₁ − 1/R₂) = 1/f.',
              'Lens in a Liquid Rule (Huge Board & MCQ Repeater!): Dip a glass lens (n = 1.5) in liquid of index nL: if nL < 1.5 (e.g. water 4/3), f INCREASES 4× (converging power DECREASES!); if nL = 1.5, lens becomes invisible (f = ∞); if nL > 1.5 (e.g. CS₂ 1.65), convex lens turns DIVERGING!',
              'Lenses in Contact & Cutting a Lens: Touching lenses → 1/F = 1/f₁ + 1/f₂ (P = P₁ + P₂). Cutting an equiconvex lens vertically into two plano-convex halves DOUBLES focal length (2f); cutting horizontally along axis leaves f UNCHANGED (only image brightness drops!).'
            ],
            equations: [
              'Spherical Surface: n₂/v − n₁/u = (n₂ − n₁)/R   |   Lens Maker’s: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂)',
              'Lenses in Contact: 1/F = 1/f₁ + 1/f₂   |   Liquid Ratio: f(liquid) / f(air) = (ng − 1) / (ng/nL − 1)'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Derive the Lens Maker’s formula for a double convex lens of refractive index n₂ kept in a medium of index n₁. (b) An equiconvex lens (n = 1.5, f = 20 cm in air) is immersed in water (n = 4/3). Find its new focal length and state whether its converging power increases or decreases.',
              answer:
                '• Derivation: Apply spherical refraction at both surfaces and add to get 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂).\n• In water: f(w) / 20 = (1.5 − 1) / (1.5 / (4/3) − 1) = 0.5 / 0.125 = 4 → f(w) = 80 cm.\n• Since f increases 4×, converging power P = 1/f DECREASES to one-fourth.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Derive the expression for refraction at a convex spherical surface separating two media of refractive indices n₁ and n₂ (n₂ > n₁), and use it to obtain the Lens Maker’s formula.',
                answer: 'Using small-angle tan approximations for object O, centre C, image I: n₂/v − n₁/u = (n₂ − n₁)/R; applying twice for a thin lens yields 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂).'
              },
              {
                year: 'CBSE 2023',
                prompt: 'A biconvex lens of glass (n = 1.5) has radii of curvature 20 cm each. Calculate its focal length in air and when dipped in a liquid of refractive index 1.65.',
                answer: 'In air: 1/f = (1.5 − 1)(1/20 − (−1/20)) = 0.5 × (2/20) = 1/20 → f = +20 cm. In liquid (1.65): 1/f′ = (1.5/1.65 − 1)(1/10) = (−1/11)(1/10) → f′ = −110 cm (acts as a diverging lens!).'
              }
            ]
          },
          {
            id: 'phy-5m-1-2',
            code: '1.2',
            title: 'Compound Microscope & Astronomical Refracting / Reflecting (Cassegrain) Telescope',
            isBackup: false,
            simpleExplain:
              'Both instruments use two convex lenses (Objective + Eyepiece). A Microscope views a tiny close object with a short-focal objective; a Telescope views a distant star at infinity with a large-focal objective.',
            howToSolve: [
              'Compound Microscope (Top Next-Paper Rotation when Telescope was asked!): Place tiny object just beyond Fo → objective forms REAL, INVERTED, MAGNIFIED image A′B′ inside Fe → eyepiece magnifies it into a virtual inverted image at D = 25 cm (M = (L/fo)(1 + D/fe)) or at ∞ (M = (L/fo)(D/fe)). Both fo and fe must be SMALL.',
              'Astronomical Refracting Telescope (Normal Adjustment — Image at ∞): Parallel rays from infinity focus at Fo = Fe → Tube Length L = fo + fe; Magnifying power M = −fo / fe. To get high magnification, use LARGE fo (and large aperture for brightness/resolution) and SMALL fe.',
              'Reflecting (Cassegrain) Telescope: Concave parabolic primary mirror + small convex secondary mirror reflecting light through central hole to eyepiece. 3 Advantages: (1) Zero chromatic aberration, (2) Parabolic mirror removes spherical aberration, (3) Cheaper, lighter, and easier to support heavy mirror from behind.'
            ],
            equations: [
              'Microscope: M = (vo / uo)(1 + D / fe) ≈ (L / fo)(1 + D / fe) [at D]   |   M = (L / fo)(D / fe) [at ∞]',
              'Telescope (Normal Adj.): M = −fo / fe   |   Tube Length: L = fo + fe'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Draw a labelled ray diagram of a compound microscope forming the final image at the least distance of distinct vision D = 25 cm and derive its magnifying power. (b) Why must both objective and eyepiece have small focal lengths?',
              answer:
                '• Magnifying power M = mo × me = (vo / uo)(1 + D / fe) ≈ (L / fo)(1 + D / fe).\n• Since M ∝ 1 / (fo · fe), making both fo and fe small maximises total magnification.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Draw a ray diagram of a compound microscope for final image at D = 25 cm. If fo = 1.25 cm, fe = 5 cm, and object is at 1.5 cm from objective, find magnifying power.',
                answer: '1/vo = 1/1.25 − 1/1.5 = 0.8 − 0.667 = 2/15 → vo = 7.5 cm. mo = 7.5/1.5 = 5; me = 1 + 25/5 = 6 → M = 5 × 6 = 30.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Draw a labelled diagram of an astronomical telescope at normal adjustment (OR Cassegrain reflecting telescope + 2 advantages). Find fo and fe when fo = 50 fe and tube length L = 102 cm.',
                answer: 'L = fo + fe = 51 fe = 102 cm → fe = 2 cm, fo = 100 cm.'
              }
            ]
          },
          {
            id: 'phy-5m-1-3',
            code: '1.3',
            title: 'Prism Minimum Deviation Derivation (i–δ Graph) & Normal Incidence Proof',
            isBackup: true,
            simpleExplain:
              'As you tilt a light ray hitting a prism, the bending angle δ dips to one single lowest point (δm) when the ray travels symmetrically parallel to the prism base (i = e and r₁ = r₂ = A/2).',
            howToSolve: [
              'Master Prism Equations: r₁ + r₂ = A and δ = i + e − A (so A = i + e − δ!).',
              'At Minimum Deviation (δ = δm): Ray inside prism is parallel to base → i = e and r₁ = r₂ = A/2 → i = (A + δm)/2. Plug into Snell’s law n = sin i / sin r to obtain n = sin[(A + δm)/2] / sin(A/2).',
              'Normal Incidence Proof (i₁ = 0): r₁ = 0 → r₂ = A, and δ = e − A → e = A + δ → n = sin(A + δ) / sin A!'
            ],
            equations: [
              'Prism Formula: n = sin[(A + δm)/2] / sin(A/2)   |   Thin Prism: δ = (n − 1)A   |   Normal Incidence: n = sin(A + δ) / sin A'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) Plot angle of deviation δ vs angle of incidence i for a prism and derive the prism formula at minimum deviation. (b) Find δm for an equilateral glass prism (A = 60°, n = √2).',
              answer: '• At δm: i = (A+δm)/2, r = A/2 → n = sin[(A+δm)/2] / sin(A/2).\n• √2 = sin[(60° + δm)/2] / sin 30° → sin[(60° + δm)/2] = √2/2 = 1/√2 = sin 45° → (60° + δm)/2 = 45° → δm = 30°.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'A ray of light passes through an equilateral glass prism such that the angle of incidence equals the angle of emergence and each is (3/4)A. Find the angle of deviation and refractive index.',
                answer: 'i = e = (3/4)(60°) = 45° → δm = 2i − A = 90° − 60° = 30° → n = sin 45° / sin 30° = √2 ≈ 1.414.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-10',
        chapterName: 'Wave Optics (Ch 10 — Classic 5M Rotation with Ch 9)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-2-1',
            code: '2.1',
            title: 'Huygens’ Principle (Reflection & Refraction Proof), YDSE Fringe Width & Single-Slit Diffraction',
            isBackup: false,
            simpleExplain:
              'Every point on a wavefront sends out fresh circular wavelets. Two coherent slits make evenly spaced bright fringes of equal brightness (YDSE), while one single narrow slit makes a double-wide central bright band with rapidly fading side bands (Diffraction).',
            howToSolve: [
              'Huygens Refraction / Reflection: Draw incident wavefront AB hitting boundary at angle i. While B moves BC = v₁t in medium 1, A emits wavelet radius AE = v₂t in medium 2 → sin i / sin r = v₁ / v₂ = n₂₁ (for reflection, v₁ = v₂ → △ABC ≅ △AEC → ∠i = ∠r!).',
              'YDSE Interference Rules: Coherent sources must have SAME frequency ω and constant phase φ. Resultant intensity I = I₁ + I₂ + 2√(I₁I₂) cos φ (for equal I₀: I = 4I₀ cos²(φ/2)). Constructive: Δx = nλ; Destructive: Δx = (n + ½)λ. Fringe width β = λD / d. Dipping YDSE in water (index n) shrinks wavelength λ → λ/n so β shrinks to β/n!',
              'Single-Slit Diffraction (width a): Minima (dark) at a sin θ = nλ; Secondary maxima at a sin θ = (2n + 1)λ/2. Central maximum linear width = 2λD / a (angular width = 2λ / a) — TWICE as wide as every secondary fringe!',
              'If screen is NOT far (D not >> d): Compute exact path difference Δx = S₂P − S₁P using Pythagoras and set equal to nλ (bright) or (n − ½)λ (dark)!'
            ],
            equations: [
              'YDSE: β = λD / d   |   I = 4I₀ cos²(φ/2)   |   Imax / Imin = (a₁ + a₂)² / (a₁ − a₂)²',
              'Single-Slit Diffraction: Minima a sin θ = nλ   |   Central Max Width = 2λD / a'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) State two key differences between interference (YDSE) and single-slit diffraction patterns with intensity graphs. (b) In YDSE, two slits 0.28 mm apart are 1.4 m from a screen. Distance between central bright fringe and 4th bright fringe is 1.2 cm. Find wavelength λ.',
              answer:
                '• Differences: YDSE fringes have equal width & equal maxima intensity; Diffraction central max is 2× wider and secondary maxima fade quickly.\n• y₄ = 4λD / d → λ = (y₄ · d) / (4D) = (1.2 × 10⁻² × 0.28 × 10⁻³) / (4 × 1.4) = 6 × 10⁻⁷ m = 600 nm.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'In single-slit diffraction, if slit width a is doubled, how do the angular width and intensity of the central maximum change?',
                answer: 'Angular width (2λ/a) becomes HALF; because twice the light enters into half the width, central intensity becomes FOUR times.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Two coherent waves of intensity ratio 9 : 1 interfere. Find the ratio of maximum to minimum intensity (Imax : Imin).',
                answer: 'Amplitude ratio a₁/a₂ = √(9/1) = 3/1 → Imax / Imin = (3 + 1)² / (3 − 1)² = 16 / 4 = 4 : 1.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-1',
        chapterName: 'Electrostatics & Capacitance (Ch 1 & Ch 2 — Guaranteed 5M Slot)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-3-2',
            code: '3.1',
            title: 'Electric Dipole Field (Axial & Equatorial), Potential & Torque in Uniform Field',
            isBackup: false,
            simpleExplain:
              'A dipole is just +q and −q separated by 2a (moment p = q·2a pointing −q → +q). On its axis, the nearer charge wins cleanly giving E = 2kp/r³; on its equator, vertical components cancel and horizontal parts add giving E = kp/r³ — ALWAYS a 2 : 1 ratio!',
            howToSolve: [
              'Axial Field Derivation (short dipole r >> a): E(+) = kq/(r − a)², E(−) = kq/(r + a)². Subtract → E(axial) = kq(4ar) / (r² − a²)² ≈ 2kp / r³ (ALONG p!).',
              'Equatorial Field Derivation: Distance from both charges is √(r² + a²); vertical sin θ parts cancel; horizontal cos θ parts add → E(eq) = 2[kq/(r² + a²)] · [a/√(r² + a²)] ≈ kp / r³ (OPPOSITE to p!).',
              'Dipole Torque & Potential Energy: In uniform E, net force = 0, torque τ = p × E = pE sin θ. Work rotating θ₁ → θ₂: W = pE(cos θ₁ − cos θ₂); U = −pE cos θ (Stable equilibrium at θ = 0°; Unstable at θ = 180°!).',
              'Dipole Electric Potential: V = kp cos θ / r² (Zero everywhere on the equatorial plane since θ = 90°!).'
            ],
            equations: [
              'Short Dipole: E(axial) = 2kp / r³   |   E(equatorial) = kp / r³   (Ratio 2 : 1, opposite directions)',
              'Torque & Energy: τ = pE sin θ   |   U = −pE cos θ   |   V(dipole) = kp cos θ / r²'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                '(a) Derive the electric field at an equatorial point of an electric dipole and state its direction relative to dipole moment p. (b) Derive work done in rotating a dipole from stable equilibrium (0°) to unstable equilibrium (180°) in uniform field E.',
              answer:
                '• E(equatorial) = p / [4πε₀ (r² + a²)^(3/2)] ≈ kp / r³, directed ANTI-PARALLEL (opposite) to p.\n• Work W = pE(cos 0° − cos 180°) = pE(1 − (−1)) = 2pE.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Derive the expression for electric field due to an electric dipole at a point on its axial line. What is the angle between E and p on axial vs equatorial lines?',
                answer: 'E(axial) = 2kp / r³. Angle between E and p is 0° on axial line and 180° on equatorial line.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'An electric dipole p = (0.8î + 0.6ĵ) × 10⁻²⁹ C·m is placed in E = 1.0 × 10⁷ k̂ V/m. Find torque magnitude and angle with +x axis.',
                answer: 'τ = p × E = (0.6î − 0.8ĵ) × 10⁻²² N·m → |τ| = 1.0 × 10⁻²² N·m at 53.1° below +x axis.'
              }
            ]
          },
          {
            id: 'phy-5m-3-1',
            code: '3.2',
            title: 'Gauss’s Law — All 3 Applications (Infinite Wire, Plane Sheet & Thin Spherical Shell)',
            isBackup: false,
            simpleExplain:
              'Gauss’s Law says total flux out of ANY closed surface equals q(in)/ε₀. Pick a matching symmetric Gaussian surface — cylinder for wire, pillbox for sheet, sphere for shell — and every derivation takes just 4 lines!',
            howToSolve: [
              'Application 1 — Infinite Line Charge (density λ): Coaxial Gaussian cylinder (radius r, length l). End caps give 0 flux (E ⊥ dA); curved face gives E(2πrl) = λl/ε₀ → E = λ / (2πε₀r) ∝ 1/r.',
              'Application 2 — Infinite Plane Sheet (density σ): Pillbox piercing sheet with two caps of area A. Flux = 2EA = σA/ε₀ → E = σ / (2ε₀) (UNIFORM — independent of distance r!). Two opposite sheets (+σ, −σ): E = σ/ε₀ between them, 0 outside!',
              'Application 3 — Thin Spherical Shell (radius R, charge q): Outside (r > R) → E = q / (4πε₀r²); Inside (r < R) → q(in) = 0 → E = 0 everywhere inside!'
            ],
            equations: [
              'Gauss’s Law: ∮ E · dA = q(in) / ε₀',
              'Wire: E = λ / (2πε₀r)   |   Sheet: E = σ / (2ε₀)   |   Shell: E(out) = kq/r², E(in) = 0'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) State Gauss’s law and derive the electric field due to an infinitely long straight uniformly charged wire of linear density λ. (b) Plot E vs r and find E at 2 cm when λ = 4 μC/m.',
              answer:
                '• E(2πrl) = λl/ε₀ → E = λ / (2πε₀r) = 2kλ / r.\n• E = (2 × 9 × 10⁹ × 4 × 10⁻⁶) / (2 × 10⁻²) = 3.6 × 10⁶ N/C.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Use Gauss’s theorem to derive E due to an infinite plane sheet of uniform surface charge density σ. Why is E independent of distance from the sheet?',
                answer: '2EA = σA/ε₀ → E = σ / (2ε₀). Moving farther reduces field from nearby charges but brings a larger area of the infinite sheet into view, cancelling distance dependence.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Use Gauss’s law to derive E outside & inside a uniformly charged spherical shell and plot E vs r.',
                answer: 'E(in) = 0 for r < R; E(out) = q / (4πε₀r²) for r > R.'
              }
            ]
          },
          {
            id: 'phy-5m-6-1',
            code: '3.3',
            title: 'Parallel Plate Capacitor With Dielectric / Conducting Slab & Battery Connected vs Disconnected',
            isBackup: false,
            simpleExplain:
              'A dielectric slab (constant K) weakens the electric field inside by K times, letting the plates store K times more charge at the same voltage. For ANY circuit problem, remember: Parallel shares V (U ∝ C), Series shares Q (U ∝ 1/C).',
            howToSolve: [
              'Dielectric Slab of Thickness t (< d): V = E₀(d − t) + (E₀/K)t = (Q / ε₀A)(d − t + t/K) → C = ε₀A / (d − t + t/K). Full fill (t = d): C = K ε₀A / d. Conducting slab (K = ∞): C = ε₀A / (d − t).',
              'Battery Connected vs Disconnected Cheat Rule: (1) Battery CONNECTED (V fixed): C → KC, Q → KQ, E = same, Energy U = ½CV² → KU (increases!). (2) Battery DISCONNECTED (Q fixed): C → KC, V → V/K, E → E/K, Energy U = Q²/(2C) → U/K (decreases!).',
              'Capacitor Sharing / Circuit Energy: Parallel capacitors share V → U ∝ C; Series capacitors share Q → U ∝ 1/C. Energy drawn from battery = QV = 2 × stored energy ½CV² (half is lost as heat!).'
            ],
            equations: [
              'Dielectric Slab: C = ε₀A / (d − t + t/K)   |   Energy Density: u = ½ ε₀ E²',
              'Parallel (same V): U ∝ C   |   Series (same Q): U ∝ 1/C'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) Derive capacitance of a parallel plate capacitor with a dielectric slab of thickness t (< d). (b) A 12 pF capacitor charged by a 50 V battery is disconnected and joined to an uncharged 12 pF capacitor. Find common potential and energy lost.',
              answer:
                '• Common potential V = (C₁V₁ + 0)/(C₁ + C₂) = (12 × 50)/24 = 25 V.\n• Initial U₁ = ½(12 pF)(50)² = 15 nJ; Final U₂ = ½(24 pF)(25)² = 7.5 nJ → Energy lost as heat = 7.5 nJ (exact half!).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'A parallel plate capacitor is charged and disconnected from the battery. A dielectric slab of constant K is completely inserted. Find the new C, Q, V, E, and U.',
                answer: 'Q stays constant; C → KC; V → V/K; E → E/K; U → U/K.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Given 6 μF ∥ 12 μF in series with 3 μF and energy in 6 μF is E, find energy in 12 μF, 3 μF, and total energy drawn from battery.',
                answer: 'U(12 μF) = 2E; U(3 μF) = 18E; stored total = 21E; drawn from battery = 42E.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-4',
        chapterName: 'Moving Charges & Magnetism (Ch 4 — Guaranteed 5M Slot)',
        isBackup: false,
        items: [
          {
            id: 'phy-5m-4-2',
            code: '4.1',
            title: 'Biot–Savart Law (Axial Field of Circular Loop) & Ampere’s Circuital Law (Solenoid)',
            isBackup: false,
            simpleExplain:
              'Biot–Savart adds up tiny current segments around a ring — radial parts cancel out and axial parts add up to B = μ₀ I R² / [2(R² + x²)^(3/2)]. Ampere’s Law wraps a rectangle around a solenoid to get B = μ₀ n I in 3 lines!',
            howToSolve: [
              'Biot–Savart Law: dB = (μ₀ / 4π) (I dl × r̂) / r². For a circular loop (radius R, N turns) at axial distance x: dB⊥ cancels by symmetry; dB∥ = dB sin α (where sin α = R/√(R²+x²)) integrates around circumference 2πR → B = μ₀ N I R² / [2(R² + x²)^(3/2)]. At centre (x = 0): B = μ₀ N I / (2R).',
              'Ampere’s Circuital Law: ∮ B · dl = μ₀ I(enclosed).',
              'Long Straight Solenoid Derivation: Draw rectangular Amperian loop ABCD (length L inside solenoid, outside field = 0, side arms ⊥ B give 0) → B · L = μ₀ (n L) I → B = μ₀ n I (uniform inside, independent of radius!).'
            ],
            equations: [
              'Circular Loop (Axis): B = μ₀ N I R² / [2(R² + x²)^(3/2)]   |   Centre: B = μ₀ N I / (2R)',
              'Ampere’s Law: ∮ B · dl = μ₀ I(in)   |   Long Solenoid: B = μ₀ n I'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) Using Biot–Savart law, derive the magnetic field at an axial point of a circular current loop of radius R. (b) At what axial distance x does B fall to 1/8th of its value at the centre?',
              answer:
                '• B(axis) / B(centre) = R³ / (R² + x²)^(3/2) = 1/8 = (1/2)³ → R / √(R² + x²) = 1/2 → R² + x² = 4R² → x = √3 R.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'State Ampere’s circuital law and use it to derive the magnetic field inside a long straight current-carrying solenoid.',
                answer: '∮ B·dl = μ₀ I(enclosed). Applying to rectangular loop of length L with n turns/unit length: BL = μ₀(nL)I → B = μ₀ n I.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Two identical circular loops of radius R carry equal current I and lie in perpendicular planes with a common centre. Find the net magnetic field at the centre.',
                answer: 'Each loop gives B₀ = μ₀I/(2R) perpendicular to each other → B(net) = √(B₀² + B₀²) = √2 · μ₀I / (2R) at 45° to each axis.'
              }
            ]
          },
          {
            id: 'phy-5m-4-1',
            code: '4.2',
            title: 'Moving Coil Galvanometer (Sensitivity + Ammeter/Voltmeter) & Force Between Parallel Wires',
            isBackup: false,
            simpleExplain:
              'A coil in a radial magnetic field twists linearly with current (NIAB = kθ). Add a tiny parallel Shunt for an Ammeter or a huge series Resistor for a Voltmeter — and remember doubling turns N leaves Voltage Sensitivity unchanged!',
            howToSolve: [
              'Moving Coil Galvanometer: Radial magnetic field (curved poles + soft iron core) keeps plane of coil always parallel to B → τ = NIAB = kθ → θ = (NAB/k)I. Current sensitivity Is = NAB/k; Voltage sensitivity Vs = NAB/(kR) (doubling N doubles R too → Vs unchanged!).',
              'Conversion Formulas: (1) Ammeter (range I): Low Shunt S in PARALLEL → S = Ig G / (I − Ig); (2) Voltmeter (range V): High R in SERIES → R = (V / Ig) − G.',
              'Force Between Two Parallel Wires & 1 Ampere: F/L = μ₀ I₁ I₂ / (2πd). Parallel currents ATTRACT; anti-parallel REPEL. 1 Ampere = current producing F/L = 2 × 10⁻⁷ N/m at d = 1 m in vacuum.',
              'Current Loop in Uniform B: Net force F(net) = 0 ALWAYS; Torque τ = NIAB sin θ (θ = angle between area normal and B).'
            ],
            equations: [
              'Is = NAB / k,  Vs = NAB / (kR)   |   Ammeter Shunt: S = Ig G / (I − Ig)   |   Voltmeter: R = V/Ig − G',
              'Parallel Wires: F/L = μ₀ I₁ I₂ / (2πd)   |   Loop Torque: τ = NIAB sin θ'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) Explain principle and role of radial magnetic field in a Moving Coil Galvanometer. (b) Convert a galvanometer (G = 15 Ω, Ig = 4 mA) into an ammeter of range 0–6 A.',
              answer: '• Radial field ensures sin 90° = 1 at all positions so θ ∝ I (linear scale).\n• Shunt S = Ig G / (I − Ig) = (0.004 × 15) / (6 − 0.004) ≈ 0.01 Ω in PARALLEL.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Derive the force per unit length between two long parallel wires carrying currents I₁ and I₂ in the same direction and define 1 Ampere.',
                answer: 'B₁ = μ₀I₁/(2πd) → F/L = I₂ B₁ = μ₀ I₁ I₂ / (2πd) (attractive). 1 A produces 2 × 10⁻⁷ N/m at 1 m separation.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Why does increasing current sensitivity not always increase voltage sensitivity? Convert G = 15 Ω, Ig = 20 mA into a 0–100 V voltmeter.',
                answer: 'Doubling N doubles wire length & R so Vs = Is/R cancels out. R = (100/0.02) − 15 = 4985 Ω in SERIES.'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'phy-ch-7',
        chapterName: 'Alternating Current & AC Generator (Ch 7 & Ch 6 — Top 5M Rotation)',
        isBackup: true,
        items: [
          {
            id: 'phy-5m-5-1',
            code: '5.1',
            title: 'Series LCR Circuit (Phasor, Impedance, Resonance, Power Factor) & AC Generator / Transformer',
            isBackup: true,
            simpleExplain:
              'In AC, inductor voltage VL leads current by 90° and capacitor voltage VC lags by 90° — so they cancel head-on! At Resonance (XL = XC), impedance shrinks to Z = R and current shoots to its peak.',
            howToSolve: [
              'Series LCR Phasor Derivation: VR along I; VL (+90° up); VC (−90° down) → V = √[VR² + (VL − VC)²] → Impedance Z = √[R² + (XL − XC)²], phase tan φ = (XL − XC)/R.',
              'Resonance & Power: At XL = XC → f₀ = 1 / (2π√LC). Z = R (min), I = V/R (max), Power Factor cos φ = R/Z = 1. Average power P = Vrms Irms cos φ (pure L or C → cos 90° = 0 → wattless current!).',
              'Transformer (AC ONLY — Mutual Induction!): Vs/Vp = Ns/Np = Ip/Is (ideal). 4 Losses & Fixes: Flux leakage (wind tightly on same core), Copper I²R loss (thick wires), Eddy currents (laminated core), Hysteresis (soft iron core).',
              'AC Generator (Ch 6 — Top 5M Rotation!): Rotating coil (N turns, area A, angular speed ω) in uniform B → Φ = NBA cos ωt → ε = −dΦ/dt = NBAω sin ωt = ε₀ sin ωt!'
            ],
            equations: [
              'Z = √[R² + (XL − XC)²]   |   f₀ = 1 / (2π√LC)   |   P = Vrms Irms cos φ   |   cos φ = R / Z',
              'AC Generator: ε = NBAω sin ωt   |   Transformer: Vs / Vp = Ns / Np = Ip / Is'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt: '(a) Derive impedance Z and resonance condition for a series LCR circuit using a phasor diagram. (b) A 220 V, 50 Hz source drives L = 2 H, C = 32 μF, R = 10 Ω. Find resonant frequency and current at resonance.',
              answer: '• Z = √[R² + (XL − XC)²]; resonance at XL = XC → ω₀ = 1/√(LC) = 1/√(64 × 10⁻⁶) = 125 rad/s → f₀ = 125/(2π) ≈ 19.9 Hz.\n• At resonance Z = R = 10 Ω → Irms = 220 / 10 = 22 A.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain principle, construction, and working of an AC generator with a labelled diagram and derive ε = ε₀ sin ωt.',
                answer: 'Electromagnetic induction: Φ = NBA cos(ωt) → ε = −dΦ/dt = NBAω sin(ωt). Slip rings reverse external polarity every half turn.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Explain the working of a step-up transformer. Why can’t it work on DC? State two energy losses and how they are minimised.',
                answer: 'Mutual induction needs changing flux (dΦ/dt = 0 for steady DC). Losses: Eddy currents (laminated soft iron core), Copper loss (thick copper wires).'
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
    subtitle: '2 passage/graph case studies (4 × 1M) — Highest CBSE repeaters: Semiconductors (Ch 14), Dual Nature (Ch 11), TIR Optics (Ch 9), and Current Electricity (Ch 3).',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-14',
        chapterName: 'Semiconductor Electronics (Ch 14 — #1 Case Study Chapter)',
        isBackup: false,
        items: [
          {
            id: 'phy-4m-1-1',
            code: '1.1',
            title: 'p–n Junction Formation, Forward vs Reverse Bias V–I Curves & Half / Full-Wave Rectifiers',
            isBackup: false,
            simpleExplain:
              'A p–n junction acts like a one-way valve: Forward bias shrinks the depletion barrier so large mA current flows after threshold (~0.7 V Si); Reverse bias widens the barrier so only tiny μA minority leakage flows.',
            howToSolve: [
              'Junction Formation: Majority carriers DIFFUSE across junction (e⁻ from n→p, holes from p→n), leaving immobile charged ions (depletion region) that create an opposing electric field (barrier potential Vb) driving DRIFT current until Diffusion = Drift.',
              'Forward Bias (p to +, n to −): Depletion width DECREASES, barrier height DROPS, low resistance → sharp mA rise after knee voltage (~0.7 V Si, ~0.3 V Ge).',
              'Reverse Bias (p to −, n to +): Depletion width INCREASES, barrier height RISES, huge resistance → tiny μA minority current.',
              'Half-Wave (1 diode, output freq = f) vs Full-Wave Rectifier (2 diodes + centre-tap transformer, output freq = 2f — e.g. 50 Hz in → 100 Hz out!).'
            ],
            equations: [
              'Intrinsic: ne = nh = ni   |   Extrinsic: ne · nh = ni²   |   Half-Wave Freq = f,  Full-Wave Freq = 2f'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt:
                'A silicon p–n junction diode is used in a centre-tap full-wave rectifier fed by 50 Hz AC.\n(i) Name the two processes that form the depletion layer. (1)\n(ii) What happens to depletion width in reverse bias? (1)\n(iii) What is the output ripple frequency? (1)\n(iv) Why does reverse current stay in microamperes? (1)',
              answer: '• (i) Diffusion and Drift. (ii) Widens/increases. (iii) 2 × 50 = 100 Hz. (iv) Carried only by thermally generated minority charge carriers.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Draw V–I characteristics of a p–n junction diode in forward and reverse bias. Explain why forward resistance is very low compared to reverse resistance.',
                answer: 'Forward bias lowers barrier potential letting majority carriers cross easily (mA); reverse bias raises barrier blocking majority carriers (only μA minority drift).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Explain principle & working of a full-wave rectifier with circuit diagram and input/output waveforms.',
                answer: 'D₁ conducts in +ve half, D₂ in −ve half; both drive current in the same direction through RL.'
              }
            ]
          },
          {
            id: 'phy-4m-1-3',
            code: '1.2',
            title: 'Energy Bands (Conductors, Insulators, Semiconductors) & n-Type vs p-Type Doping',
            isBackup: true,
            simpleExplain:
              'Band gap Eg decides conductivity: Metals overlap (Eg = 0), Semiconductors have a small gap (Eg < 3 eV: Si 1.1 eV, Ge 0.7 eV), and Insulators have a huge gap (Eg > 3 eV).',
            howToSolve: [
              'n-type Semiconductor: Pure Si/Ge doped with PENTAVALENT donor (P, As, Sb — Group 15) → donor level just BELOW conduction band → electrons are majority (ne >> nh).',
              'p-type Semiconductor: Pure Si/Ge doped with TRIVALENT acceptor (B, Al, In — Group 13) → acceptor level just ABOVE valence band → holes are majority (nh >> ne). Both n-type and p-type are electrically NEUTRAL overall!',
              'Doping Numerical: 1 dopant per k Si atoms → majority carrier density = N(Si) / k!'
            ],
            equations: [
              'Metals: Eg = 0   |   Semiconductors: Eg < 3 eV (Si ≈ 1.1 eV)   |   Insulators: Eg > 3 eV'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt: 'Sketch energy band diagrams of a metal, intrinsic semiconductor, and insulator. Explain how doping Si with Boron vs Phosphorus changes majority carriers and net electrical charge.',
              answer: 'Boron (Group 13) makes p-type (holes majority); Phosphorus (Group 15) makes n-type (electrons majority). Both remain electrically NEUTRAL because every added dopant atom is neutral.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Why is an intrinsic semiconductor an insulator at 0 K, and why does its conductivity rise with temperature?',
                answer: 'At 0 K valence band is completely full and conduction band empty; heating breaks covalent bonds creating free electron-hole pairs.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-11',
        chapterName: 'Dual Nature of Radiation & Matter (Ch 11 — #2 Case Study Chapter)',
        isBackup: false,
        items: [
          {
            id: 'phy-4m-2-1',
            code: '2.1',
            title: 'Einstein’s Photoelectric Equation, All 4 Graphs & de Broglie Wavelength',
            isBackup: false,
            simpleExplain:
              'One photon of energy hν knocks out one electron: φ₀ pays the exit fee, and the rest is kinetic energy (Kmax = eV₀ = hν − φ₀). Remember: frequency sets Kmax/V₀, photon count sets current!',
            howToSolve: [
              'Master 4 Photoelectric Graphs: (1) Photocurrent vs Intensity = straight line through origin; (2) Photocurrent vs V for different intensities (same ν) = SAME stopping potential −V₀, higher saturation current; (3) Photocurrent vs V for different frequencies (same photon flux) = MORE NEGATIVE −V₀ for higher ν; (4) V₀ vs ν = parallel straight lines of SLOPE h/e for ALL metals (x-intercept = ν₀, y-intercept = −φ₀/e)!',
              'Constant-Intensity Frequency Trap: Since Intensity I = (photons/s) × hν, raising ν at FIXED intensity means FEWER photons/sec → saturation photocurrent DECREASES! (And Red has MORE photons than Blue at equal intensity!)',
              'Visible Light Metals: Alkali metals (Caesium, Potassium, Sodium) have lowest φ₀ → respond to VISIBLE light (Zn, Cd, Mg need UV!).',
              'de Broglie Wavelength Shortcuts: λ = h / p = h / √(2mK) = h / √(2mqV). For electrons: λ = 1.227 / √V nm. Same K → lighter particle has LARGER λ (λ ∝ 1/√m); same V → α vs proton gives λp / λα = √(mα qα / mp qp) = 2√2 : 1!'
            ],
            equations: [
              'Kmax = eV₀ = hν − φ₀   |   Slope of V₀ vs ν = h / e   |   I = n · hν',
              'de Broglie: λ = h / √(2mqV)   |   Electron: λ = 1.227 / √V nm'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt:
                'Monochromatic light falls on metals A and B whose V₀ vs ν plots are parallel straight lines (ν₀B > ν₀A).\n(i) What physical quantity does the slope give? (1)\n(ii) Which metal has larger work function? (1)\n(iii) If frequency is raised keeping intensity constant, what happens to saturation current? (1)\n(iv) Find λp / λα when a proton and α-particle are accelerated through the same potential V. (1)',
              answer: '• (i) h/e. (ii) Metal B (higher ν₀). (iii) Decreases (fewer photons/sec). (iv) √(4 × 2) = 2√2 : 1.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain why wave theory of light failed to explain the photoelectric effect (give 3 points). How did Einstein’s photon picture explain threshold frequency?',
                answer: 'Wave theory could not explain: (1) existence of threshold frequency ν₀, (2) Kmax independent of intensity, (3) instantaneous emission (< 10⁻⁹ s). In photon picture, if hν < φ₀ no electron can escape regardless of intensity.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Which graph gives Planck’s constant h? Compare Kmax for Red, Yellow, Blue light; which metal shows photoelectric effect with visible light?',
                answer: 'Cut-off potential V₀ vs Frequency ν; KB > KY > KR; Caesium.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-9',
        chapterName: 'Ray Optics — Total Internal Reflection & Optical Fibres (Ch 9)',
        isBackup: false,
        items: [
          {
            id: 'phy-4m-3-1',
            code: '3.1',
            title: 'Total Internal Reflection (TIR), Critical Angle, Optical Fibres & 90°/180° Reflecting Prisms',
            isBackup: false,
            simpleExplain:
              'When light hits a denser-to-rarer boundary steeper than the critical angle (i > ic), 100% reflects back inside with zero loss — powering optical fibres, sparkling diamonds, and periscope prisms.',
            howToSolve: [
              '2 Mandatory Conditions for TIR: (1) Light must travel from DENSER to RARER medium; (2) Angle of incidence i > Critical angle ic.',
              'Critical Angle Formula: sin ic = n(rarer) / n(denser) = 1 / n. For glass (n = 1.5), sin ic = 2/3 → ic ≈ 41.8° (so a 45° right-angled prism ALWAYS reflects 100% via TIR!).',
              'Optical Fibre: High-index CORE (n₁) wrapped in lower-index CLADDING (n₂ < n₁) so light bounces along the cable via repeated TIR with negligible attenuation.'
            ],
            equations: [
              'Critical Angle: sin ic = n(rarer) / n(denser) = 1 / n'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt: 'An optical fibre has core n₁ = 1.68 and cladding n₂ = 1.44. State the two TIR conditions, calculate critical angle sin ic at the core-cladding boundary, and explain why glass prisms (45°–90°–45°) beat silvered mirrors in binoculars.',
              answer: '• Conditions: Denser → rarer & i > ic. sin ic = 1.44 / 1.68 = 6/7 ≈ 0.857 (ic ≈ 59°). Reflecting prisms reflect 100% light (no silver tarnishing or double images).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'A right-angled isosceles glass prism (n = 1.5) turns a ray by 90° and 180°. Show ray diagrams and explain why TIR occurs at the 45° hypotenuse.',
                answer: 'Since ic = sin⁻¹(1/1.5) ≈ 41.8° and angle of incidence at the 45° face is 45° > 41.8°, total internal reflection occurs.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-3',
        chapterName: 'Current Electricity — Drift Velocity & Rheostat Circuit (Ch 3)',
        isBackup: true,
        items: [
          {
            id: 'phy-4m-1-2',
            code: '4.1',
            title: 'Drift Velocity in Series (vd ∝ 1/r²) vs Parallel (1 : 1) Wires & Relaxation Time Ratio',
            isBackup: true,
            simpleExplain:
              'In SERIES (same current I), thinner wire forces electrons to drift faster (vd ∝ 1/r²). In PARALLEL (same voltage V & length L), electric field E = V/L is identical so drift velocity stays 1 : 1 regardless of thickness!',
            howToSolve: [
              'Series Non-Uniform Wire: I = ne(πr²)vd = constant → vd ∝ 1/r² (smallest radius has highest drift speed!).',
              'Parallel Different-Area Wires (same material & L): E = V/L is identical → vd = (eE/m)τ is independent of area → ratio vd₁ : vd₂ = 1 : 1!',
              'Relaxation Time Comparison: σ = ne²τ/m → τ ∝ σ / n. Rheostat slider closer to connected end cuts resistance → both ammeter and voltmeter readings increase!'
            ],
            equations: [
              'Series (same I): vd ∝ 1/r²   |   Parallel (same V, L): vd₁ : vd₂ = 1 : 1   |   τ ∝ σ / n'
            ],
            sampleQuestion: {
              marks: '4M Case Study',
              prompt: 'Three series wire segments of same metal & length have radii r, r/3, r/2 (drift speeds v₁, v₂, v₃). Arrange them in decreasing order, and find vd ratio if two different-area wires of same metal & length are joined in parallel.',
              answer: 'Series (vd ∝ 1/r²): v₂ > v₃ > v₁. Parallel (same E = V/L): vd₁ : vd₂ = 1 : 1.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Conductors X, Y, Z have free electron densities 4:1:8 and conductivities 2:1:2. Which has max and min relaxation time τ?',
                answer: 'τ ∝ σ/n → X: 0.5, Y: 1.0, Z: 0.25 → Max τ = Y, Min τ = Z.'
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
    subtitle: '7 scoring proofs & numericals across Current Electricity, Potential, EMI, Atoms, Nuclei, and AC.',
    chapters: [
      {
        num: '1',
        chapterId: 'phy-ch-3',
        chapterName: 'Current Electricity (Ch 3)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-1-1',
            code: '1.1',
            title: 'Drift Velocity (I = neAvd), Ohm’s Law Deduction (ρ = m/ne²τ) & Temperature Graphs',
            isBackup: false,
            simpleExplain:
              'Electrons accelerate briefly under E and bump into ions every τ seconds, creating a slow drift vd = (eE/m)τ. Plugging this into I = neAvd proves Ohm’s Law and explains why heating raises metal resistance but lowers semiconductor resistance!',
            howToSolve: [
              'I = neAvd Proof: Volume swept in Δt = A(vd Δt) → total charge Δq = n e A vd Δt → I = Δq / Δt = n e A vd.',
              'Ohm’s Law & Resistivity: vd = (eE/m)τ = (eV / ml)τ → I = (ne²τA / ml)V → R = (m / ne²τ)(l/A) → ρ = m / (ne²τ). Mobility μ = vd / E = eτ / m.',
              '3 Temperature-vs-Resistivity Graphs (Guaranteed 2M/3M!): (1) Metals (Cu): curves UP nonlinearly (τ drops as lattice vibrations rise); (2) Alloys (Nichrome/Manganin): almost flat/very gentle rise (ideal for standard resistors!); (3) Semiconductors (Si/Ge): drops EXPONENTIALLY (n jumps steeply!).'
            ],
            equations: [
              'I = n e A vd   |   vd = (e E / m) τ   |   ρ = m / (n e² τ)   |   μ = e τ / m'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Derive the expression for resistivity ρ = m / (ne²τ) in terms of relaxation time τ, and sketch ρ vs T graphs for Copper, Nichrome, and Silicon.',
              answer: 'Combine I = neAvd with vd = (eV/ml)τ to get R = (m/ne²τ)(l/A), so ρ = m/(ne²τ). Cu rises upward, Nichrome is nearly flat with high intercept, Si drops exponentially.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Define relaxation time and mobility of free electrons. Deduce the relation between current density J, conductivity σ, and electric field E (J = σE).',
                answer: 'J = I/A = nevd = (ne²τ/m)E = σE, where σ = ne²τ/m is electrical conductivity.'
              }
            ]
          },
          {
            id: 'phy-3m-1-2',
            code: '1.2',
            title: 'Kirchhoff’s Rules, Balanced Wheatstone Bridge & Cells in Parallel (Eeq, req)',
            isBackup: false,
            simpleExplain:
              'Kirchhoff’s Junction Rule conserves Charge (ΣI = 0) and Loop Rule conserves Energy (ΣΔV = 0). Use them to prove the Wheatstone Bridge balance P/Q = R/S and solve ANY multi-cell network!',
            howToSolve: [
              'Wheatstone Bridge Derivation: Apply loop rule to ABDA and BCDB with Ig = 0 → I₁P = I₂R and I₁Q = I₂S → divide to get P / Q = R / S!',
              'Cells in Parallel (E₁, r₁ ∥ E₂, r₂ — Classic 3M Derivation!): I = I₁ + I₂ = (E₁ − V)/r₁ + (E₂ − V)/r₂ → rearrange for V = E(eq) − I·r(eq) → E(eq) = (E₁r₂ + E₂r₁)/(r₁ + r₂) and 1/r(eq) = 1/r₁ + 1/r₂!',
              'Terminal p.d. of a Cell: Discharging (current leaves +): V = E − Ir; Charging (current enters +): V = E + Ir; Open circuit (I = 0): V = E!'
            ],
            equations: [
              'Wheatstone Bridge: P / Q = R / S   |   Cell Terminal p.d.: V = E ∓ I r',
              'Parallel Cells: E(eq) = (E₁r₂ + E₂r₁)/(r₁ + r₂),   r(eq) = r₁r₂ / (r₁ + r₂)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Derive the equivalent emf and equivalent internal resistance of two cells (E₁, r₁) and (E₂, r₂) connected in parallel.',
              answer: 'Using I = I₁ + I₂ with V = E₁ − I₁r₁ = E₂ − I₂r₂ gives E(eq)/r(eq) = E₁/r₁ + E₂/r₂ and 1/r(eq) = 1/r₁ + 1/r₂ → E(eq) = (E₁r₂ + E₂r₁)/(r₁ + r₂).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'State Kirchhoff’s rules and derive the balanced condition of a Wheatstone bridge.',
                answer: 'ΣI = 0 (charge conservation), ΣΔV = 0 (energy conservation). Setting Ig = 0 yields P/Q = R/S.'
              },
              {
                year: 'Set A 2026–27',
                prompt: '4-cell Kirchhoff bridge (2V/2Ω, 1V/1Ω, 3V/3Ω, 1V/1Ω with diagonal 2 Ω BD) — find V(BD) and terminal p.d. across G and H.',
                answer: 'Loop equations give I₁ = 5/13 A, I₂ = 6/13 A → I(BD) = 1/13 A → V(BD) = 2/13 V; VG = 21/13 V; VH = 19/13 V.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-2',
        chapterName: 'Electrostatic Potential & Equipotential Surfaces (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-2-2',
            code: '2.1',
            title: 'Equipotential Surfaces, E = −dV/dr & Electrostatic Potential Energy of a System of Charges',
            isBackup: false,
            simpleExplain:
              'An equipotential surface has the exact same voltage everywhere — so dragging any charge across it takes ZERO work, and electric field lines ALWAYS cut through it at 90° (pointing from high V to low V)!',
            howToSolve: [
              '3 Equipotential Sketches (Board Favourite!): (1) Single point charge: concentric spheres (closer together near charge where E is stronger!); (2) Uniform field along +x: parallel planes perpendicular to x-axis; (3) Electric dipole: crowded ovals between +q and −q, flat V = 0 plane bisecting them.',
              'Relation E = −dV/dr: Minus sign means E points in the direction of DECREASING potential! (If V = 10 − 50x → E = −(−50) = +50 N/C along +x!)',
              'Potential Energy of 3-Charge System: Add pair-by-pair: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃). In an external field V(r): U = q₁V(r₁) + q₂V(r₂) + k q₁q₂ / r₁₂!'
            ],
            equations: [
              'E = −dV / dr   |   Work on Equipotential = 0   |   U(pair) = k q₁ q₂ / r₁₂'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Sketch equipotential surfaces for (a) an electric dipole and (b) a uniform electric field along z-axis. Why can two equipotential surfaces never intersect?',
              answer: 'If two equipotential surfaces intersected, there would be two different values of potential (and two E directions) at the same point, which is impossible.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Three charges +q, +2q, and −3q are placed at the vertices of an equilateral triangle of side a. Find the total electrostatic potential energy of the system.',
                answer: 'U = (k/a)[(q)(2q) + (2q)(−3q) + (q)(−3q)] = (k/a)(2 − 6 − 3)q² = −7kq² / a.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-6',
        chapterName: 'Electromagnetic Induction (Ch 6)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-2-1',
            code: '3.1',
            title: 'Lenz’s Law (Energy Conservation), Motional EMF (Blv & ½Bωl²) & Self / Mutual Inductance',
            isBackup: false,
            simpleExplain:
              'Lenz’s Law says induced current ALWAYS opposes the change causing it — forcing mechanical work that converts directly into electrical energy. For coaxial solenoids/loops, always use the cross-sectional area of the INNER coil!',
            howToSolve: [
              'Motional EMF: Straight rod (length l, speed v ⊥ B) → ε = B l v (force F = B²l²v/R, power P = B²l²v²/R). Rotating rod/spoke (angular speed ω) → ε = ½ B ω l²!',
              'Induced Charge Shortcut: q = ΔΦ / R (independent of time Δt!).',
              'Self-Inductance of Long Solenoid: L = μ₀ n² A l = μ₀ N² A / l (Energy stored U = ½ L I²; magnetic energy density uB = B² / 2μ₀).',
              'Mutual Inductance: Two coaxial solenoids → M = μ₀ n₁ n₂ π r₁² l (use INNER radius r₁!). Long solenoid + 1-turn inner loop (radius r) → M = μ₀ n π r² (SI unit: Henry, H).'
            ],
            equations: [
              'ε = −dΦ/dt   |   Motional EMF: ε = Blv,  Rotating: ½Bωl²   |   Induced Charge: q = ΔΦ / R',
              'Solenoid: L = μ₀ n² A l   |   Coaxial Solenoids: M = μ₀ n₁ n₂ π r₁² l   |   Inner Loop: M = μ₀ n π r²'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Derive the mutual inductance of two long coaxial solenoids of equal length l and radii r₁ < r₂. Also derive motional emf for a metallic rod rotating at angular speed ω in uniform B.',
              answer: '• M = Φ₁/I₂ = (n₁l)(μ₀n₂I₂)(πr₁²)/I₂ = μ₀ n₁ n₂ π r₁² l.\n• Rotating rod: dε = B(ωr)dr → integrating 0 to l gives ε = ½ B ω l².'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'A metallic wheel with 10 spokes of length 0.5 m rotates at 120 rpm perpendicular to Earth’s horizontal magnetic field 0.4 G. Find induced emf between axle and rim.',
                answer: 'All 10 spokes are in parallel so emf depends on ONE spoke: ω = 2π(120/60) = 4π rad/s → ε = ½ B ω l² = ½(0.4 × 10⁻⁴)(4π)(0.25) ≈ 6.28 × 10⁻⁵ V.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Define mutual inductance (SI unit) and derive M for a long solenoid (n turns/m) and a coaxial 1-turn circular loop of radius r (< R) at its centre.',
                answer: 'SI unit: Henry (H). B = μ₀ n I → Φ = (μ₀ n I)(π r²) → M = μ₀ n π r².'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-12',
        chapterName: 'Atoms (Ch 12)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-3-1',
            code: '4.1',
            title: 'Bohr’s Hydrogen Atom (rn, vn, En = −13.6/n² eV), de Broglie Proof & Rutherford α-Scattering',
            isBackup: false,
            simpleExplain:
              'Bohr quantised electron orbits to standing de Broglie waves (2πr = nλ → mvr = nh/2π). Jumping down levels shoots out photons: Lyman (to n=1, UV), Balmer (to n=2, Visible), Paschen (to n=3, IR)!',
            howToSolve: [
              'Bohr’s Hydrogen Derivations: Equate mv²/r = ke²/r² with mvr = nh/(2π) → rn = 0.53 n² Å (∝ n²), vn ∝ 1/n, En = −13.6 / n² eV. ALWAYS remember: K = −E (+13.6/n² eV) and U = 2E (−27.2/n² eV)!',
              'de Broglie Explanation of Bohr’s 2nd Postulate (Classic 2M/3M!): For a standing electron wave around orbit circumference, 2πrn = nλ = n(h/mv) → mvrn = nh / (2π)!',
              'Rutherford α-Scattering Graph (N(θ) vs θ) & Closest Approach: Steep drop N(θ) ∝ 1/sin⁴(θ/2) proves atom is mostly empty space with a tiny positive nucleus. Distance of closest approach (head-on): K = k (2e)(Ze) / r₀ → r₀ = 2kZe² / K!'
            ],
            equations: [
              'rn = 0.53 n² Å   |   En = −13.6 / n² eV   |   K = −E,  U = 2E   |   1/λ = R(1/n₁² − 1/n₂²)',
              'Standing Wave: 2πr = nλ ⇒ mvr = nh / (2π)   |   Closest Approach: r₀ = 2 k Z e² / K'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '(a) Explain Bohr’s quantisation condition using de Broglie’s hypothesis. (b) Find the shortest wavelength of the Balmer series (R = 1.097 × 10⁷ m⁻¹) and energy of photon emitted from n = 3 → n = 2.',
              answer: '• Standing wave: 2πr = nλ = nh/(mv) → mvr = nh/(2π).\n• Balmer limit (∞ → 2): 1/λ = R/4 → λ = 364.6 nm. n=3→2: ΔE = −1.51 − (−3.40) = 1.89 eV.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Using Bohr’s postulates, show that the radius of the nth orbit in hydrogen is proportional to n² and calculate the kinetic and potential energy in the ground state.',
                answer: 'rn = n²h²ε₀ / (πme²) ∝ n². In ground state (E = −13.6 eV): K = +13.6 eV, U = −27.2 eV.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Draw N(θ) vs θ for α-scattering + 2 conclusions; why do we never speak of Bohr orbit quantisation for planets around the Sun?',
                answer: 'Empty space + tiny positive nucleus. For planets, n = 2πmvr/h ≈ 10⁷⁴ is so huge that orbit spacing is negligible (continuous).'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'phy-ch-13',
        chapterName: 'Nuclei (Ch 13)',
        isBackup: false,
        items: [
          {
            id: 'phy-3m-4-1',
            code: '5.1',
            title: 'Nuclear Density Proof, Binding Energy per Nucleon Curve (BE/A vs A) & Fission/Fusion Energy',
            isBackup: false,
            simpleExplain:
              'Protons and neutrons lose a tiny bit of mass (Δm) when bound together (BE = Δm × 931.5 MeV). Because Iron-56 sits at the peak (~8.75 MeV), light nuclei FUSE up and heavy nuclei FISSION up toward higher stability — both releasing massive energy!',
            howToSolve: [
              'Nuclear Density Independence Proof: R = R₀ A^(1/3) → V = (4/3)πR₀³ A; M = m·A → ρ = M/V = 3m / (4πR₀³) → A cancels completely (~2.3 × 10¹⁷ kg/m³ for EVERY nucleus!).',
              'BE/A vs A Graph: Rises sharply for light nuclei (peaks at ⁴He, ¹²C, ¹⁶O), flat plateau ~8.5 MeV for 30 < A < 170 (shows short-range saturation of nuclear force; peak 8.75 MeV at ⁵⁶Fe), dips gently to ~7.6 MeV at U-238.',
              'Q-Value & Touching-Daughter Potential Energy: Q = (m(reactants) − m(products)) × 931.5 MeV = BE(products) − BE(reactants). For two identical fission daughters touching at d = 2R (where R = R₀(A/2)^(1/3)): U = k Z₁ Z₂ e² / (2R)!'
            ],
            equations: [
              'R = R₀ A^(1/3) ⇒ ρ = Constant   |   BE = Δm × 931.5 MeV   |   Q = BE(products) − BE(reactants)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Plot BE/A vs mass number A and use it to explain energy release in nuclear fission and fusion. Prove that nuclear density is independent of A.',
              answer: '• Both fusion (light A < 20 combining) and fission (heavy A > 170 splitting) move products higher up the BE/A curve, increasing total binding energy and releasing the difference as kinetic energy.\n• Since M ∝ A and V = (4/3)πR₀³A ∝ A, density ρ = M/V is independent of A.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Calculate the energy released in MeV when two deuterium nuclei fuse to form a helium nucleus (given binding energies per nucleon of ²H = 1.1 MeV and ⁴He = 7.0 MeV).',
                answer: 'BE(reactants) = 2 × (2 × 1.1) = 4.4 MeV; BE(product) = 4 × 7.0 = 28.0 MeV → Q = 28.0 − 4.4 = 23.6 MeV.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Find the electrical potential energy of the two identical nuclei formed just after fission of ²⁵⁰X₁₀₀ (R₀ = 1.28 × 10⁻¹⁵ m).',
                answer: 'Each daughter is ¹²⁵Y₅₀ → R = 5 R₀ = 6.4 × 10⁻¹⁵ m, d = 2R = 12.8 × 10⁻¹⁵ m → U = k(50e)²/(2R) = 4.5 × 10⁻¹¹ J ≈ 281.25 MeV.'
              }
            ]
          }
        ]
      },
      {
        num: '6',
        chapterId: 'phy-ch-7',
        chapterName: 'Alternating Current — Pure R/L/C & AC–DC Coil (Ch 7)',
        isBackup: true,
        items: [
          {
            id: 'phy-3m-6-1',
            code: '6.1',
            title: 'RMS Value, Pure Inductor/Capacitor Reactance (XL, XC) & AC vs DC Coil Numericals',
            isBackup: true,
            simpleExplain:
              'An inductor blocks high-frequency AC (XL = 2πfL) but passes DC freely (XL = 0); a capacitor blocks DC completely (XC = ∞) but passes high-frequency AC easily (XC = 1/2πfC)!',
            howToSolve: [
              'Phase & Reactance Rules: Pure R → V and I in phase; Pure L → V LEADS I by 90° (XL = 2πfL ∝ f); Pure C → V LAGS I by 90° (XC = 1/(2πfC) ∝ 1/f).',
              'AC vs DC Coil Table Trick: Use DC reading to find R = V(DC)/I(DC); use AC reading to find Z = V(AC)/I(AC); then XL = √(Z² − R²) → L = XL / (2πf)!'
            ],
            equations: [
              'Irms = I₀ / √2   |   XL = 2πfL   |   XC = 1 / (2πfC)   |   AC Coil: Z = √(R² + XL²)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Show mathematically that the average power consumed in a pure inductor connected to an AC source is zero. Sketch XL vs f and XC vs f graphs.',
              answer: 'i = I₀ sin(ωt − π/2) = −I₀ cos ωt → P(avg) = average of (−V₀I₀ sin ωt cos ωt) = −½ V₀I₀ ⟨sin 2ωt⟩ = 0. XL vs f is a straight line through origin; XC vs f is a rectangular hyperbola.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'From DC (4V/1A) and AC (6V/1A, f = 200/π Hz) readings on a coil, find its self-inductance L.',
                answer: 'R = 4 Ω, Z = 6 Ω → XL = √(36 − 16) = 2√5 Ω → L = 2√5 / 400 = √5/200 ≈ 11.2 mH.'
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
    subtitle: '5 crisp 2M concepts, graphs & quick formulas across EM Waves, Magnetism, Lorentz Force, Nuclei & Optics.',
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
            title: 'Displacement Current (Id), EM Wave Properties (E/B = c, n = √(εr μr)) & 7 Spectrum Uses',
            isBackup: false,
            simpleExplain:
              'Changing electric flux inside a capacitor acts as Displacement Current (Id = ε₀ dΦE/dt) and generates a magnetic field just like conduction current — letting EM waves self-propagate through vacuum at c = 3 × 10⁸ m/s.',
            howToSolve: [
              'Conduction vs Displacement Current: Similarity — BOTH produce a magnetic field & are equal in a charging capacitor. Dissimilarity — Conduction = free charge flow in wire; Displacement = time-varying electric flux even in vacuum.',
              'Wave Equations & Medium Rule: E₀ / B₀ = c; Direction = E × B; Entering a medium (εr, μr) → n = √(εr μr), frequency ν NEVER changes, wavelength shrinks λ′ = λ / n!',
              '7 EM Waves (Long λ → Short λ) & Board Uses: Radio (TV/mobile), Microwaves (RADAR, ovens), Infrared (remotes, greenhouse, physio), Visible, UV (LASIK, water purifier), X-rays (bone scan, crystal structure), Gamma (cancer radiotherapy).'
            ],
            equations: [
              'Id = ε₀ (dΦE / dt)   |   c = E₀ / B₀ = 1 / √(μ₀ε₀)   |   n = √(εr μr)'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write one similarity and one difference between conduction and displacement current. Name the EM wave used in (a) RADAR and (b) LASIK eye surgery.',
              answer: 'Both produce magnetic fields; conduction needs moving charges while displacement arises from changing electric flux. (a) Microwaves, (b) UV rays.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'In a plane EM wave, E = 30 sin(kx − ωt) ĵ V/m. Write the direction of propagation and peak magnetic field B₀.',
                answer: 'Propagates along +x (+î); B₀ = E₀ / c = 30 / (3 × 10⁸) = 1 × 10⁻⁷ T along +z (k̂).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Differentiate between conduction current and displacement current giving one similarity and one dissimilarity.',
                answer: 'Similarity: both produce magnetic fields and are equal in magnitude in a charging capacitor. Dissimilarity: conduction current is due to flow of free charges in conductors; displacement current is due to time-varying electric flux even in vacuum.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'phy-ch-5',
        chapterName: 'Magnetism & Matter (Ch 5)',
        isBackup: false,
        items: [
          {
            id: 'phy-2m-2-1',
            code: '2.1',
            title: 'Diamagnetic vs Paramagnetic vs Ferromagnetic Materials (Field Lines, χ & T) + Dipole Field',
            isBackup: false,
            simpleExplain:
              'Diamagnets gently expel magnetic field lines (χ < 0), Paramagnets weakly pull them in (χ small +, obeys Curie’s law χ ∝ 1/T), and Ferromagnets strongly suck them in (χ huge +) until heated above Curie temperature Tc.',
            howToSolve: [
              '3-Way Comparison Table: Diamagnetic (Bi, Cu, Water, Superconductors): −1 ≤ χ < 0, independent of T, expels field lines. Paramagnetic (Al, Na, O₂): small +χ, χ ∝ 1/T, weakly concentrates lines. Ferromagnetic (Fe, Co, Ni): huge +χ, forms domains, becomes paramagnetic above Tc.',
              'Bar Magnet Dipole & Torque: B(axial) = 2(μ₀M/4πr³); B(equatorial) = μ₀M/(4πr³); Torque τ = M B sin θ; Potential energy U = −M B cos θ.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Draw magnetic field lines around a diamagnetic and paramagnetic bar in a uniform field, and state how χ varies with temperature for both.',
              answer: 'Diamagnetic expels lines (χ independent of T); Paramagnetic pulls lines slightly inward (χ ∝ 1/T, Curie’s law).'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Distinguish between diamagnetic and ferromagnetic substances on the basis of susceptibility χ and behaviour in a non-uniform magnetic field.',
                answer: 'Diamagnetic: small negative χ, moves from stronger to weaker field. Ferromagnetic: very large positive χ, moves strongly from weaker to stronger field.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'A small magnet (moment M) lies at distance r on y-axis (axis parallel to x-axis) and a 1-turn circular coil (radius a) lies at distance r on x-axis. Find current I and direction so a needle at origin stays undeflected.',
                answer: 'Equate equatorial field of magnet μ₀M/(4πr³) with axial field of coil μ₀Ia²/[2(r²+a²)^(3/2)] → I = M(r²+a²)^(3/2) / (2πa²r³), directed opposite to the magnet’s field at the origin (clockwise viewed from +x).'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'phy-ch-4',
        chapterName: 'Lorentz Force — Circular & Helical Motion (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'phy-2m-3-1',
            code: '3.1',
            title: 'Path of Charged Particle in Uniform Magnetic Field (Radius r, Time Period T & Helical Pitch)',
            isBackup: false,
            simpleExplain:
              'Magnetic force q(v × B) always pushes sideways (90° to velocity), so it NEVER changes speed or kinetic energy — it curves perpendicular motion into a circle (r = mv/qB) whose revolution time T = 2πm/qB does NOT depend on speed!',
            howToSolve: [
              'Perpendicular Entry (θ = 90°): Circular path with mv²/r = qvB → r = mv / (qB) = √(2mK) / (qB). Time period T = 2πr / v = 2πm / (qB) (INDEPENDENT of speed v and radius r!).',
              'Angled Entry (0° < θ < 90°): Helical path! Radius r = mv sin θ / (qB); Pitch (forward jump per turn) p = (v cos θ) · T = 2πm v cos θ / (qB).'
            ],
            equations: [
              'r = mv / (qB)   |   T = 2πm / (qB) (Independent of v!)   |   Helix Pitch = v cos θ · T'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'A proton and an alpha particle enter a uniform magnetic field perpendicularly with the same kinetic energy. Find the ratio of the radii of their circular paths (rp : rα).',
              answer: 'r = √(2mK) / (qB) ∝ √m / q. Since mα = 4mp and qα = 2qp → rα / rp = √4 / 2 = 2/2 = 1 → Ratio rp : rα = 1 : 1!'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Show that the time period of revolution of a charged particle moving perpendicular to a uniform magnetic field is independent of its speed.',
                answer: 'mv²/r = qvB → r = mv/(qB) → T = 2πr/v = 2πm/(qB), which contains no v.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'phy-ch-13',
        chapterName: 'Nuclear Force Properties & Semiconductor Doping (Ch 13 & Ch 14)',
        isBackup: false,
        items: [
          {
            id: 'phy-2m-4-1',
            code: '4.1',
            title: 'Nuclear Force Properties (Potential Energy vs r Graph) & Extrinsic Doping Numerical',
            isBackup: false,
            simpleExplain:
              'The strong nuclear force glues protons together against Coulomb repulsion — it is insanely strong, charge-independent (p–p = n–n = p–n), short-range (~2 fm), and turns repulsive if nucleons get closer than 0.8 fm!',
            howToSolve: [
              'Nuclear Force 4 Properties: (1) Strongest force in nature; (2) Very short range (~few femtometres, drops to zero past ~3 fm); (3) Charge-independent (equal for p–p, n–n, p–n); (4) Repulsive for r < 0.8 fm and attractive for r > 0.8 fm (minimum potential energy at r₀ ≈ 0.8 fm).',
              'Doping Concentration Formula: nh (or ne) = Host atom density / Doping ratio; minority carrier density from ne · nh = ni².'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Draw the potential energy vs separation r graph for a pair of nucleons and mark the attractive and repulsive regions.',
              answer: 'Minimum potential energy at r₀ ≈ 0.8 fm. For r < 0.8 fm, curve shoots steeply positive (repulsive); for r > 0.8 fm, energy is negative (attractive) and approaches 0 by ~3–4 fm.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'State two characteristic features of nuclear force that distinguish it from Coulomb force.',
                answer: '(1) Short-range force (acts only over few fm, unlike infinite-range Coulomb force); (2) Charge-independent (acts equally on neutrons and protons).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'A p-type semiconductor is doped with 1 dopant atom per 5 × 10⁷ Si atoms (number density of Si = 5 × 10²⁸ atoms/m³). Find the number of holes created per cubic metre.',
                answer: 'nh = (5 × 10²⁸) / (5 × 10⁷) = 1 × 10²¹ holes/m³.'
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
    trap: 'Doubling the radius of a Gaussian sphere does NOT change electric flux Φ.',
    why: 'Gauss’s law Φ = q(in) / ε₀ depends ONLY on enclosed charge, never on the size or shape of the closed surface.'
  },
  {
    num: 2,
    trap: 'Work done moving a charge on an equipotential surface is ZERO; E = −dV/dx points toward DECREASING potential.',
    why: 'W = qΔV = 0. If V = 10 − 50x, then E = −(−50) = +50 N/C along +x!'
  },
  {
    num: 3,
    trap: 'Magnetic force F = q(v × B) does ZERO work and NEVER changes a particle’s speed or kinetic energy.',
    why: 'F is always perpendicular to v, so it only changes direction; time period T = 2πm/(qB) is independent of speed.'
  },
  {
    num: 4,
    trap: 'Doubling turns N in a galvanometer doubles Current Sensitivity (Is), but Voltage Sensitivity (Vs) stays UNCHANGED.',
    why: 'Wire length and resistance R also double, so Vs = NAB/(kR) cancels the factor of 2.'
  },
  {
    num: 5,
    trap: 'In Series LCR, Vrms = √[VR² + (VL − VC)²] — NEVER simply add or subtract voltmeter readings!',
    why: 'VL and VC are 90° out of phase with VR (e.g. Vrms = 50 V, V(L+C) = 40 V → VR = √(50² − 40²) = 30 V).'
  },
  {
    num: 6,
    trap: 'Pure L or C consumes ZERO average AC power ("wattless current"), and Transformers NEVER work on DC.',
    why: 'Phase φ = 90° → cos φ = 0. Steady DC produces constant flux (dΦ/dt = 0), inducing zero emf in secondary.'
  },
  {
    num: 7,
    trap: 'Conducting plate of thickness t inside a capacitor gives C = C₀ d / (d − t); Induced charge q = ΔΦ / R is time-independent!',
    why: 'Conductor has K = ∞ (t/K = 0). Time Δt cancels out when integrating I = (1/R)(dΦ/dt).'
  },
  {
    num: 8,
    trap: 'EM wave entering dielectric (εr, μr): Frequency NEVER changes; wavelength shrinks by n = √(εr μr).',
    why: 'Frequency is fixed by the source; speed v = c/n and wavelength λ′ = λ/n.'
  },
  {
    num: 9,
    trap: 'Dipping a convex glass lens in water INCREASES focal length 4× (so power DECREASES); if n(liquid) > n(glass), it turns DIVERGING!',
    why: '1/f = (ng/nL − 1)(1/R₁ − 1/R₂) shrinks when nL approaches ng and flips sign when nL > ng.'
  },
  {
    num: 10,
    trap: 'Object at focus F of a CONCAVE lens forms a virtual image between O and F (at f/2), NOT at infinity!',
    why: '1/v = 1/(−f) + 1/(−f) = −2/f → v = −f/2. Only a convex lens sends rays from F to infinity.'
  },
  {
    num: 11,
    trap: 'Equal intensity Red vs Blue beam → RED has MORE photons/sec; raising ν at FIXED intensity DECREASES saturation photocurrent!',
    why: 'Intensity I = n · hν. Fixed I with larger hν means fewer photons/sec arriving at the metal.'
  },
  {
    num: 12,
    trap: 'Full-wave rectifier DOUBLES ripple frequency (50 Hz → 100 Hz); Heating a semiconductor DECREASES resistance (opposite of metals).',
    why: 'Both half-cycles output positive pulses (2f). Heating breaks covalent bonds exponentially raising free carrier count.'
  },
  {
    num: 13,
    trap: 'Nuclear density is CONSTANT for all elements (independent of A); BE/A increases with Z for light nuclei (fusion) and decreases for heavy nuclei (fission).',
    why: 'Both M and V are proportional to A, cancelling A in ρ = M/V. Both fusion and fission climb UP toward the ⁵⁶Fe peak.'
  },
  {
    num: 14,
    trap: 'Two heaters (P₁, V) & (P₂, V) in series at voltage V/2 consume P₁P₂ / [4(P₁ + P₂)] (power scales as V²!).',
    why: 'Series resistance R = V²(1/P₁ + 1/P₂); halving applied voltage cuts P = V²/R to one-fourth.'
  }
];
