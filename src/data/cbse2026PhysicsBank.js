// ============================================================================
// CBSE Class 12 Physics (042) — 2022–2026 & SQP 2026-27 Question Bank Addon
// Hand-verified MCQs, canonical Assertion-Reason (A-R), 2M/3M/5M & 4M Case Studies
// Every numerical and answer index verified directly against NCERT & CBSE MS.
// ============================================================================

const AR_OPTIONS = [
  'Both (A) and (R) are true and (R) is the correct explanation of (A).',
  'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A).',
  '(A) is true, but (R) is false.',
  '(A) is false and (R) is also false.'
];

export const CBSE_2026_PHYSICS_MCQS = [
  // --- Ch 1: Electric Charges & Fields ---
  {
    id: 'phy26-mcq-1-1', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-1',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'Three identical charges +q are placed on the X-axis from left to right at x = 0, d, and 2d. If the magnitude of force between adjacent charges is F, the net force on each charge from left to right is:',
    options: ['(2F î, −2F î, 2F î)', '(F î, 0, F î)', '(−5/4 F î, 0, 5/4 F î)', '(2F î, 0, 2F î)'],
    correct: 2,
    explanation: 'Adjacent force F = kq²/d². Left charge experiences −F − F/4 = −5/4 F î; middle charge experiences +F − F = 0; right charge experiences +F + F/4 = +5/4 F î.'
  },
  {
    id: 'phy26-mcq-1-2', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-1',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'numerical',
    question: 'An ink droplet carries a net charge of −1.6 × 10⁻¹² C. The number of excess electrons on the droplet is:',
    options: ['10⁶', '10⁷', '10⁸', '10⁵'],
    correct: 1,
    explanation: 'By quantisation of charge, n = |q| / e = (1.6 × 10⁻¹²) / (1.6 × 10⁻¹⁹) = 10⁷ excess electrons.'
  },
  {
    id: 'phy26-mcq-1-3', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-8',
    year: 'CBSE 2025', difficulty: 'hard', questionStyle: 'numerical',
    question: 'A cube of side a = 1 m lies with one face at x = 0 and opposite face at x = 1 m in an electric field E = (10x + 5) î N/C. The net outward electric flux through the cube is:',
    options: ['5 N·m²/C', '10 N·m²/C', '15 N·m²/C', '20 N·m²/C'],
    correct: 1,
    explanation: 'Only faces perpendicular to the X-axis contribute. At x = 0, E = 5 î (Φ_in = −5 × 1 = −5). At x = 1, E = 15 î (Φ_out = +15 × 1 = +15). Net flux Φ = 15 − 5 = 10 N·m²/C.'
  },
  {
    id: 'phy26-mcq-1-4', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-11',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The electric field intensity E(r) due to a uniformly charged thin spherical shell of radius R varies with distance r from its centre as:',
    options: [
      'Zero for r < R, and proportional to 1/r² for r ≥ R',
      'Proportional to r for r < R, and proportional to 1/r² for r ≥ R',
      'Constant non-zero for r < R, and zero for r > R',
      'Proportional to 1/r for r < R, and proportional to 1/r³ for r > R'
    ],
    correct: 0,
    explanation: 'By Gauss’s law, no charge is enclosed inside the hollow shell (r < R), so E = 0. For r ≥ R, the entire charge behaves as concentrated at the centre, giving E = kQ / r².'
  },
  {
    id: 'phy26-ar-1-1', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-2',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): An electron entering a uniform electric field perpendicular to the field lines follows a parabolic path.\nReason (R): The acceleration of the electron is constant and directed opposite to the uniform electric field.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Uniform velocity along x (x = vt) and constant acceleration along y (a = −eE/m, y = ½at²) give y ∝ x², a parabola. (R) correctly explains (A).'
  },

  // --- Ch 2: Electrostatic Potential & Capacitance ---
  {
    id: 'phy26-mcq-2-1', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-7',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'The capacitance of a parallel-plate capacitor with plate separation d changes from 1 μF to 3 μF when a conducting slab of thickness t is introduced between the plates. The thickness t is:',
    options: ['d', 'd/3', 'd/2', '2d/3'],
    correct: 3,
    explanation: 'For a conducting slab, C′ = ε₀A / (d − t) = C · d / (d − t). Thus 3/1 = d / (d − t) ⇒ 3d − 3t = d ⇒ t = 2d/3.'
  },
  {
    id: 'phy26-mcq-2-2', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-8',
    year: 'CBSE 2024', difficulty: 'hard', questionStyle: 'numerical',
    question: 'A 600 pF capacitor is charged to 200 V and then disconnected from the supply. It is connected across an identical uncharged 600 pF capacitor. The electrostatic energy lost in the process is:',
    options: ['6 μJ', '12 μJ', '3 μJ', '24 μJ'],
    correct: 0,
    explanation: 'ΔU = ½ [C₁C₂ / (C₁ + C₂)] (V₁ − V₂)² = ½ × (300 × 10⁻¹²) × (200)² = 6 × 10⁻⁶ J = 6 μJ.'
  },
  {
    id: 'phy26-mcq-2-3', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-3',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'The electric potential in a region is given by V(x, y) = 1.0 x² − 2.0 y² (in volts, x and y in metres). The electric field vector E at (1 m, 1 m) is:',
    options: ['−2 î + 4 ĵ V/m', '2 î − 4 ĵ V/m', '−2 î − 4 ĵ V/m', '4 î − 2 ĵ V/m'],
    correct: 0,
    explanation: 'E = −(∂V/∂x) î − (∂V/∂y) ĵ = −2x î + 4y ĵ. At (1, 1), E = −2 î + 4 ĵ V/m.'
  },
  {
    id: 'phy26-mcq-2-4', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-1',
    year: 'SQP 2026-27', difficulty: 'hard', questionStyle: 'numerical',
    question: 'Three point charges −q, +Q, and −q are placed at equal spacing along a straight line. For the total electrostatic potential energy of the system to be zero, Q must equal:',
    options: ['q / 2', 'q / 4', '−q / 4', '2q'],
    correct: 1,
    explanation: 'U = k[ (−qQ)/d + (−qQ)/d + q²/(2d) ] = 0 ⇒ −2qQ + q²/2 = 0 ⇒ Q = q/4.'
  },
  {
    id: 'phy26-ar-2-1', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-7',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): When a dielectric slab is inserted between the plates of a capacitor kept connected to a battery, the energy stored in the capacitor increases.\nReason (R): The battery maintains constant potential difference V while capacitance increases to KC, so U = ½CV² increases by factor K.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'With battery connected, V is constant, C → KC, Q → KQ, and U = ½CV² increases K times. (R) accurately explains (A).'
  },

  // --- Ch 3: Current Electricity ---
  {
    id: 'phy26-mcq-3-1', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-9',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'In a Wheatstone bridge, resistors 2 Ω and 4 Ω form the upper arms, 3 Ω and 6 Ω form the lower arms, and a 5 Ω resistor connects the middle junctions. The total current drawn from an 18 V battery connected across the outer junctions is:',
    options: ['3 A', '5 A', '4 A', '6 A'],
    correct: 1,
    explanation: 'Since 2/4 = 3/6 = 1/2, the bridge is balanced and zero current flows in the 5 Ω resistor. R_eq = (2+4) ∥ (3+6) = 6 ∥ 9 = 54/15 = 3.6 Ω. Thus I = 18 / 3.6 = 5 A.'
  },
  {
    id: 'phy26-mcq-3-2', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-2',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A uniform metallic wire of resistance R is stretched uniformly so that its length increases by 100% (doubles) at constant volume. Its new resistance is:',
    options: ['2R', '4R', 'R/2', '8R'],
    correct: 1,
    explanation: 'Volume A·l is constant, so if l′ = 2l, then A′ = A/2. Therefore R′ = ρ(2l)/(A/2) = 4ρl/A = 4R.'
  },
  {
    id: 'phy26-mcq-3-3', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-6',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which material shows a practically linear increase in resistivity with temperature over a wide range and is used to make standard resistance coils?',
    options: ['Copper', 'Germanium', 'Nichrome / Manganin', 'Silicon'],
    correct: 2,
    explanation: 'Alloys like nichrome, manganin, and constantan exhibit very high resistivity with negligible temperature coefficient α, making them ideal for standard resistances.'
  },
  {
    id: 'phy26-mcq-3-4', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-5',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A steady current flows through a metallic conductor of non-uniform cross-section whose area at end A is twice that at end B (A_A = 2 A_B). The ratio of drift velocity v_dA / v_dB and electric field E_A / E_B are:',
    options: ['1 : 2 and 1 : 2', '2 : 1 and 2 : 1', '1 : 2 and 2 : 1', '1 : 1 and 1 : 2'],
    correct: 0,
    explanation: 'Steady current I = neAv_d ⇒ v_d ∝ 1/A, so v_dA/v_dB = A_B/A_A = 1/2. Also j = σE ⇒ E ∝ j = I/A, so E_A/E_B = 1/2.'
  },
  {
    id: 'phy26-ar-3-1', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-8',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The terminal potential difference of a cell can exceed its emf when the cell is being charged.\nReason (R): During charging, current enters the positive terminal of the cell, giving V = ε + Ir.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'While discharging V = ε − Ir (< ε) and at open circuit V = ε; during charging, current is forced into the positive terminal so V = ε + Ir (> ε). (R) correctly explains (A).'
  },

  // --- Ch 4: Moving Charges & Magnetism ---
  {
    id: 'phy26-mcq-4-1', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-1',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'A straight long wire lying along the Y-axis carries a current of 1 A in the −Y direction. The magnetic field due to the wire at the point (50 cm, 0, 0) points along the:',
    options: ['+Z axis', '−Z axis', '+X axis', '−X axis'],
    correct: 0,
    explanation: 'By Biot–Savart law, B is along dl × r̂ = (−ĵ) × (+î) = +k̂, i.e., along the +Z axis.'
  },
  {
    id: 'phy26-mcq-4-2', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-6',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'A charged particle enters a uniform magnetic field with velocity v = vₓ î + v_y ĵ while the magnetic field is B = B₀ î. The trajectory of the particle is a:',
    options: ['Straight line', 'Circle', 'Helix', 'Parabola'],
    correct: 2,
    explanation: 'The parallel component vₓ î moves the charge uniformly along X, while the perpendicular component v_y ĵ causes circular motion in the YZ plane, yielding a helical trajectory.'
  },
  {
    id: 'phy26-mcq-4-3', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-2',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'numerical',
    question: 'The magnetic field at the centre of a semicircular arc of radius R carrying a steady current I is:',
    options: ['μ₀I / (2R)', 'μ₀I / (4R)', 'μ₀I / (2πR)', 'μ₀I / (4πR)'],
    correct: 1,
    explanation: 'Full loop field = μ₀I / (2R). A semicircular arc subtends angle π instead of 2π, so B = ½ × μ₀I/(2R) = μ₀I / (4R).'
  },
  {
    id: 'phy26-mcq-4-4', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-10',
    year: 'SQP 2026-27', difficulty: 'hard', questionStyle: 'conceptual',
    question: 'Doubling the number of turns N of a moving-coil galvanometer coil (using the same wire thickness) always:',
    options: [
      'Doubles both current sensitivity and voltage sensitivity',
      'Doubles current sensitivity, while voltage sensitivity stays unchanged',
      'Halves both current and voltage sensitivity',
      'Doubles voltage sensitivity only'
    ],
    correct: 1,
    explanation: 'Current sensitivity I_s = NBA/k doubles when N → 2N. However, resistance R also doubles (wire length doubles), so voltage sensitivity V_s = NBA/(kR) stays unchanged.'
  },
  {
    id: 'phy26-ar-4-1', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-5',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): A uniform magnetic field cannot change the kinetic energy or speed of a moving charged particle.\nReason (R): The magnetic Lorentz force F = q(v × B) always acts perpendicular to the velocity vector v, so it performs zero work.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Since F ⊥ v, instantaneous power F · v = 0, so speed and kinetic energy remain constant; only direction changes. (R) correctly explains (A).'
  },

  // --- Ch 5: Magnetism & Matter ---
  {
    id: 'phy26-mcq-5-1', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-1',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A straight steel wire of magnetic dipole moment m is bent into a semicircular arc. Its new magnetic dipole moment is:',
    options: ['m / 2', '2m / π', 'm / √2', 'm / π'],
    correct: 1,
    explanation: 'Pole strength q_m stays same; original length l = πr ⇒ r = l/π, new pole separation = 2r = 2l/π. Thus m′ = q_m(2l/π) = 2m/π.'
  },
  {
    id: 'phy26-mcq-5-2', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-1',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'numerical',
    question: 'If a bar magnet of dipole moment m is bent at its midpoint into an L-shape (90° angle), the new dipole moment is:',
    options: ['m / 2', 'm / √2', '2m / π', 'm'],
    correct: 1,
    explanation: 'Each half has length l/2, so distance between ends = √((l/2)² + (l/2)²) = l/√2. Hence m′ = m / √2.'
  },
  {
    id: 'phy26-mcq-5-3', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-1',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'A superconducting sphere cooled in liquid nitrogen is placed near a strong bar magnet. It is:',
    options: [
      'Strongly attracted towards the magnet',
      'Repelled by the magnet due to perfect diamagnetism (χ = −1)',
      'Unaffected by the magnetic field',
      'Converted permanently into a ferromagnet'
    ],
    correct: 1,
    explanation: 'Superconductors exhibit the Meissner effect (perfect diamagnetism: χ = −1, μ_r = 0), expelling magnetic field lines and being repelled by magnets.'
  },
  {
    id: 'phy26-ar-5-1', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): When a ferromagnetic material is heated above its Curie temperature, it becomes paramagnetic.\nReason (R): High thermal agitation disrupts the spontaneous alignment of magnetic domains inside the ferromagnet.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Above Curie temperature T_c, thermal energy overcomes exchange coupling that aligns domains, converting the ferromagnet into a paramagnet obeying Curie-Weiss law. (R) correctly explains (A).'
  },

  // --- Ch 6: Electromagnetic Induction ---
  {
    id: 'phy26-mcq-6-1', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-2',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'In a coil of resistance 2 Ω, the magnetic flux linked changes from 2.0 Wb to 10.0 Wb in 0.2 s. The total induced charge flowing through the coil is:',
    options: ['5 C', '4 C', '1 C', '0.8 C'],
    correct: 1,
    explanation: 'Total induced charge q = ΔΦ / R = (10.0 − 2.0) / 2 = 4 C. It is independent of the time interval (0.2 s).'
  },
  {
    id: 'phy26-mcq-6-2', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-5',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'A metal rod of length L rotates with uniform angular velocity ω about one end in a perpendicular uniform magnetic field B. The potential difference between the midpoint and the outer end is:',
    options: ['½ BωL²', '⅜ BωL²', '⅛ BωL²', 'Zero'],
    correct: 1,
    explanation: 'V(r) from pivot = ½ Bωr². Thus V_end − V_mid = ½BωL² − ½Bω(L/2)² = ½BωL²(1 − 1/4) = ⅜ BωL². (Note: between the two opposite ends of a rod rotating about its midpoint, ΔV = 0!)'
  },
  {
    id: 'phy26-mcq-6-3', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-9',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The magnetic flux through a coil is given by Φ = 5At² + Bt − 2C. The SI unit of the constant A is:',
    options: ['Wb/s', 'Wb/s²', 'V·s', 'H/s'],
    correct: 1,
    explanation: 'Since Φ has SI unit Weber (Wb), the term 5At² must have unit Wb, so A has unit Wb/s² (equivalently V/s).'
  },
  {
    id: 'phy26-ar-6-1', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-3',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): A bar magnet falling freely through a long vertical copper pipe falls with acceleration less than g.\nReason (R): Induced eddy currents in the copper pipe oppose the motion of the magnet in accordance with Lenz’s law.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'By Lenz’s law, eddy currents create an opposing magnetic pole below and an attracting pole above the falling magnet, retarding its fall (a < g). (R) correctly explains (A).'
  },

  // --- Ch 7: Alternating Current ---
  {
    id: 'phy26-mcq-7-1', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-8',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'An alternating current is given by I = I₀ cos(100πt). The minimum time taken by the current to change from its maximum value to zero is:',
    options: ['1/100 s', '1/200 s', '1/50 s', '1/400 s'],
    correct: 1,
    explanation: 'Max at t = 0 (cos 0 = 1). Zero when 100πt = π/2 ⇒ t = 1/200 s (= T/4, where T = 2π/100π = 1/50 s).'
  },
  {
    id: 'phy26-mcq-7-2', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-8',
    year: 'SQP 2026-27', difficulty: 'hard', questionStyle: 'numerical',
    question: 'The RMS value of an alternating current given by i(t) = i₁ cos(ωt) + i₂ sin(ωt) is:',
    options: ['(i₁ + i₂)/√2', '√(i₁² + i₂²)', '√[(i₁² + i₂²)/2]', '(i₁² + i₂²)/2'],
    correct: 2,
    explanation: 'i₁ cos ωt and i₂ sin ωt are orthogonal (mean of cross term cos ωt sin ωt over a full cycle is 0). Thus ⟨i²⟩ = i₁²/2 + i₂²/2 ⇒ I_rms = √[(i₁² + i₂²)/2].'
  },
  {
    id: 'phy26-mcq-7-3', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-7',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'In an AC circuit containing a pure ideal inductor connected across v = 14 sin(314t) V, the average power dissipated over one complete cycle is:',
    options: ['100 W', 'Zero', '7 W', '14 W'],
    correct: 1,
    explanation: 'In a pure inductor, current lags voltage by φ = π/2 (90°). Average power P = V_rms I_rms cos 90° = 0 (wattless current).'
  },
  {
    id: 'phy26-mcq-7-4', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-3',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'If the alternating voltage across a circuit is v = 14.14 sin(314t) V, its average value over a full cycle and RMS value are respectively:',
    options: ['10 V and 14.14 V', 'Zero and 10 V', '9 V and 10 V', 'Zero and 14.14 V'],
    correct: 1,
    explanation: 'Average value of sinusoidal AC over one complete cycle is strictly zero. V_rms = V₀/√2 = 14.14 / 1.414 = 10 V.'
  },
  {
    id: 'phy26-ar-7-1', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-5',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): A transformer cannot be used to step up or step down a direct current (DC) voltage.\nReason (R): A steady direct current produces a constant magnetic flux, so dΦ/dt = 0 and no emf is induced in the secondary coil.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Transformers work strictly on mutual induction, requiring changing magnetic flux. Steady DC gives zero induced emf. (R) correctly explains (A).'
  },

  // --- Ch 8: Electromagnetic Waves ---
  {
    id: 'phy26-mcq-8-1', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-4',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'An electromagnetic wave enters from vacuum into a dielectric medium of relative permittivity ε_r = 3/2 and relative permeability μ_r = 8/3. Then its:',
    options: [
      'Wavelength is doubled and frequency remains unchanged',
      'Wavelength is doubled and frequency is halved',
      'Wavelength is halved and frequency remains unchanged',
      'Wavelength and frequency both remain unchanged'
    ],
    correct: 2,
    explanation: 'Refractive index n = √(ε_r μ_r) = √((3/2)(8/3)) = √4 = 2. Frequency ν is source-dependent (unchanged), while λ′ = λ / n = λ / 2.'
  },
  {
    id: 'phy26-mcq-8-2', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-1',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which electromagnetic waves are known as "heat waves" and play a key role in maintaining the Earth’s warmth through the greenhouse effect?',
    options: ['Microwaves', 'Infrared waves', 'Ultraviolet rays', 'X-rays'],
    correct: 1,
    explanation: 'Infrared (IR) rays are readily absorbed by water molecules, CO₂, and NH₃, increasing thermal motion and warming the Earth.'
  },
  {
    id: 'phy26-mcq-8-3', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-3',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A parallel-plate capacitor of capacitance 2 μF is charged at a steady voltage rate dV/dt = 50 V/s. The instantaneous displacement current between its plates is:',
    options: ['25 μA', '100 μA', '50 μA', '1 mA'],
    correct: 1,
    explanation: 'i_d = ε₀ dΦ_E/dt = C (dV/dt) = (2 × 10⁻⁶ F)(50 V/s) = 100 × 10⁻⁶ A = 100 μA.'
  },
  {
    id: 'phy26-ar-8-1', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-4',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): In an electromagnetic wave propagating in vacuum, the magnitudes of E and B satisfy E/B = c.\nReason (R): The electric and magnetic fields oscillate perpendicular to each other and in phase, perpendicular to the direction of E × B.',
    options: AR_OPTIONS, correct: 1,
    explanation: 'Both statements are true properties of plane EM waves, but E/B = c follows from Maxwell’s equations (c = 1/√(μ₀ε₀) = ω/k), not solely from mutual perpendicularity.'
  },

  // --- Ch 9: Ray Optics & Optical Instruments ---
  {
    id: 'phy26-mcq-9-1', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'An object is placed at the principal focus of a diverging (concave) lens of focal length f. The image is formed:',
    options: ['At infinity', 'At the focus', 'Between optical centre O and focus F (at f/2)', 'At 2F'],
    correct: 2,
    explanation: 'Using 1/v − 1/u = 1/f with u = −f and focal length −f: 1/v = −1/f − 1/f = −2/f ⇒ v = −f/2 (virtual, erect, between O and F).'
  },
  {
    id: 'phy26-mcq-9-2', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-3',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The lower half of the reflecting surface of a concave mirror is covered with opaque black paper. For an object placed beyond C, the image formed will:',
    options: [
      'Lose its lower half completely',
      'Remain a complete image, with its intensity reduced to half',
      'Shift closer to the mirror',
      'Double in size with same intensity'
    ],
    correct: 1,
    explanation: 'Rays from every point on the object still strike the uncovered upper half and converge to form the full image; only the light flux (intensity) drops to half.'
  },
  {
    id: 'phy26-mcq-9-3', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-2',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Twinkling of stars is caused by:',
    options: ['Total internal reflection', 'Atmospheric refraction across fluctuating layers', 'Dispersion of starlight', 'Diffraction by clouds'],
    correct: 1,
    explanation: 'Continuous variation in atmospheric density/refractive index causes shifting apparent star positions and fluctuating brightness — atmospheric refraction, NOT TIR.'
  },
  {
    id: 'phy26-mcq-9-4', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-3',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A plano-convex lens of glass (n = 1.5) and curved radius R = 20 cm has its flat surface silvered. The focal length of the resulting mirror system is:',
    options: ['40 cm', '20 cm', '10 cm', '60 cm'],
    correct: 1,
    explanation: 'Power P = 2P_L + P_m = 2[(n−1)/R] + 0 = 2(0.5)/20 = 1/20 cm⁻¹. Thus effective focal length f_eq = R / [2(n−1)] = 20 cm (converging).'
  },
  {
    id: 'phy26-ar-9-1', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): When a glass convex lens is immersed in water, its converging power increases.\nReason (R): The focal length of a lens depends only on the radii of curvature of its two curved faces.',
    options: AR_OPTIONS, correct: 3,
    explanation: 'Both statements are false. In water, relative refractive index (n_g/n_w ≈ 1.125) is less than in air (1.5), so f increases and power DECREASES. Focal length depends on both refractive index and radii of curvature.'
  },

  // --- Ch 10: Wave Optics ---
  {
    id: 'phy26-mcq-10-1', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-4',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'In a Young’s double-slit experiment, if the maximum intensity on the screen is K, the intensity at a point where the path difference is λ/3 is:',
    options: ['K / 2', 'K / 4', '3K / 4', 'Zero'],
    correct: 1,
    explanation: 'Phase difference φ = (2π/λ)(λ/3) = 2π/3. I = K cos²(φ/2) = K cos²(π/3) = K (1/2)² = K / 4.'
  },
  {
    id: 'phy26-mcq-10-2', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-4',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'Two wavelengths λ₁ = 600 nm and λ₂ = 480 nm are used simultaneously in YDSE. The least order n₁ of the 600 nm bright fringe that coincides with a bright fringe of 480 nm is:',
    options: ['3', '4', '5', '6'],
    correct: 1,
    explanation: 'For coincidence: n₁λ₁ = n₂λ₂ ⇒ n₁/n₂ = 480/600 = 4/5. Hence the 4th bright fringe of 600 nm coincides with the 5th bright fringe of 480 nm.'
  },
  {
    id: 'phy26-mcq-10-3', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-5',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'In single-slit Fraunhofer diffraction, if the slit width a is increased, the central maximum becomes:',
    options: [
      'Wider and dimmer',
      'Narrower and brighter',
      'Wider and brighter',
      'Unchanged in width'
    ],
    correct: 1,
    explanation: 'Angular width of central maximum = 2λ/a. Increasing slit width a decreases width (narrower) while admitting more light energy (brighter).'
  },
  {
    id: 'phy26-mcq-10-4', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-3',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The multicoloured shimmering pattern seen on the surface of a compact disc (CD) under white light is mainly due to:',
    options: ['Polarisation', 'Diffraction', 'Total internal reflection', 'Refraction'],
    correct: 1,
    explanation: 'Closely spaced microscopic tracks on a CD act as a diffraction grating, separating white light into spectral colours via diffraction and interference.'
  },
  {
    id: 'phy26-ar-10-1', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Two identical sodium lamps placed side by side cannot produce a sustained interference pattern.\nReason (R): Light emitted by two independent sources does not maintain a constant phase difference with time (they are incoherent).',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Sustained interference requires coherent sources with constant phase difference. Two independent bulbs emit random phase bursts. (R) correctly explains (A).'
  },

  // --- Ch 11: Dual Nature of Radiation & Matter ---
  {
    id: 'phy26-mcq-11-1', chapterId: 'phy-ch-11', subtopicId: 'phy-sub-11-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'A beam of red light and a beam of blue light have equal intensities. Which statement is TRUE?',
    options: [
      'The blue beam has a greater number of photons per second than the red beam',
      'The red beam has a greater number of photons per second than the blue beam',
      'Wavelength of red light is smaller than wavelength of blue light',
      'A blue photon has lower energy than a red photon'
    ],
    correct: 1,
    explanation: 'Intensity I = (number of photons/s · hν) / A. Since blue photons have higher energy (ν_blue > ν_red), for equal intensity the red beam must contain more photons per second.'
  },
  {
    id: 'phy26-mcq-11-2', chapterId: 'phy-ch-11', subtopicId: 'phy-sub-11-4',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A proton and an alpha particle are accelerated from rest through the same potential difference V. The ratio of their de Broglie wavelengths (λ_p : λ_α) is:',
    options: ['1 : 1', '2√2 : 1', '2 : 1', '1 : 2√2'],
    correct: 1,
    explanation: 'λ = h / √(2mqV). With m_α = 4m_p and q_α = 2q_p, λ_p / λ_α = √[(4×2)/1] = √8 = 2√2 : 1.'
  },
  {
    id: 'phy26-mcq-11-3', chapterId: 'phy-ch-11', subtopicId: 'phy-sub-11-3',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'numerical',
    question: 'Radiation of wavelength 331 nm falls on metals Na (φ₀ = 2.75 eV), K (2.30 eV), Ca (3.20 eV), and Mo (4.17 eV). Photoelectric emission occurs from:',
    options: ['Only Na and K', 'Na, K, and Ca', 'All four metals', 'Only Mo'],
    correct: 1,
    explanation: 'Photon energy E = hc/λ ≈ 1240 / 331 ≈ 3.75 eV. Emission occurs when E > φ₀, so K (2.30), Na (2.75), and Ca (3.20) emit photoelectrons; Mo (4.17) does not.'
  },
  {
    id: 'phy26-ar-11-1', chapterId: 'phy-ch-11', subtopicId: 'phy-sub-11-2',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Increasing the intensity of incident light (above threshold frequency) increases the stopping potential.\nReason (R): Stopping potential depends linearly on the intensity of incident radiation.',
    options: AR_OPTIONS, correct: 3,
    explanation: 'Both are false. By Einstein’s equation eV₀ = hν − φ₀, stopping potential depends only on frequency ν and work function φ₀, NOT on intensity (intensity only increases photocurrent).'
  },

  // --- Ch 12: Atoms ---
  {
    id: 'phy26-mcq-12-1', chapterId: 'phy-ch-12', subtopicId: 'phy-sub-12-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'When an electron in a hydrogen atom jumps from n = 5 to the ground state (n = 1), the maximum number of distinct spectral lines emitted is:',
    options: ['5', '6', '10', '4'],
    correct: 2,
    explanation: 'Maximum possible emission lines = n(n − 1) / 2 = 5 × 4 / 2 = 10.'
  },
  {
    id: 'phy26-mcq-12-2', chapterId: 'phy-ch-12', subtopicId: 'phy-sub-12-2',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'The total energy of an electron in the first excited state (n = 2) of a hydrogen atom is −3.4 eV. Its kinetic energy K and potential energy U are respectively:',
    options: ['+3.4 eV and −6.8 eV', '−3.4 eV and +6.8 eV', '+6.8 eV and −3.4 eV', '+1.7 eV and −5.1 eV'],
    correct: 0,
    explanation: 'In Bohr’s model, K = −E = +3.4 eV and U = 2E = −6.8 eV (check: K + U = 3.4 − 6.8 = −3.4 eV = E).'
  },
  {
    id: 'phy26-mcq-12-3', chapterId: 'phy-ch-12', subtopicId: 'phy-sub-12-1',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The distance of closest approach r₀ of an alpha particle fired head-on with speed v towards a stationary gold nucleus varies with v as:',
    options: ['r₀ ∝ v', 'r₀ ∝ 1/v', 'r₀ ∝ 1/v²', 'r₀ ∝ v²'],
    correct: 2,
    explanation: 'At closest approach, ½mv² = k(Ze)(2e)/r₀ ⇒ r₀ = 4kZe²/(mv²) ∝ 1/v².'
  },
  {
    id: 'phy26-ar-12-1', chapterId: 'phy-ch-12', subtopicId: 'phy-sub-12-2',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The total energy of an electron revolving in a stationary Bohr orbit is negative.\nReason (R): Negative total energy indicates that the electron is bound to the nucleus by electrostatic attraction.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Because electrostatic PE (−2K) exceeds KE (+K), total energy E = −K < 0, meaning external energy must be supplied to free the electron. (R) correctly explains (A).'
  },

  // --- Ch 13: Nuclei ---
  {
    id: 'phy26-mcq-13-1', chapterId: 'phy-ch-13', subtopicId: 'phy-sub-13-1',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'The ratio of nuclear radii of two nuclei having mass numbers 64 and 27 is:',
    options: ['64 : 27', '8 : 3', '4 : 3', '1 : 1'],
    correct: 2,
    explanation: 'Nuclear radius R = R₀ A^(1/3). Thus R₁/R₂ = (64/27)^(1/3) = 4 : 3 (while their nuclear densities are 1 : 1).'
  },
  {
    id: 'phy26-mcq-13-2', chapterId: 'phy-ch-13', subtopicId: 'phy-sub-13-2',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'numerical',
    question: 'The energy equivalent of 1 mg of matter converted completely into energy is:',
    options: ['9 × 10¹⁰ J', '9 × 10¹³ J', '3 × 10⁸ J', '9 × 10⁷ J'],
    correct: 0,
    explanation: 'E = mc² = (10⁻⁶ kg) × (3 × 10⁸ m/s)² = 10⁻⁶ × 9 × 10¹⁶ = 9 × 10¹⁰ J.'
  },
  {
    id: 'phy26-mcq-13-3', chapterId: 'phy-ch-13', subtopicId: 'phy-sub-13-3',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'For the nuclear force between two nucleons separated by distance r, the force is:',
    options: [
      'Always attractive at all distances',
      'Repulsive for r < 0.8 fm and attractive for r > 0.8 fm (vanishing beyond a few fm)',
      'Proportional to 1/r² like Coulomb force',
      'Stronger between two protons than between two neutrons'
    ],
    correct: 1,
    explanation: 'Nuclear force is charge-independent, short-range, strongly repulsive below ~0.8 fm (preventing collapse), and attractive above 0.8 fm up to ~3–4 fm.'
  },
  {
    id: 'phy26-ar-13-1', chapterId: 'phy-ch-13', subtopicId: 'phy-sub-13-2',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Energy is released when heavy nuclei undergo fission or light nuclei undergo fusion.\nReason (R): For heavy nuclei, binding energy per nucleon increases with increasing mass number A, while for light nuclei it decreases with increasing A.',
    options: AR_OPTIONS, correct: 2,
    explanation: '(A) is true, but (R) is backwards! In the BE/A curve, binding energy per nucleon INCREASES with A for light nuclei (fusion climbs toward ⁵⁶Fe) and DECREASES with A for heavy nuclei (fission climbs back toward ⁵⁶Fe).'
  },

  // --- Ch 14: Semiconductor Electronics ---
  {
    id: 'phy26-mcq-14-1', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-4',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'If the input AC frequency to a full-wave rectifier is 50 Hz, the fundamental output ripple frequency is:',
    options: ['100 Hz', '50 Hz', '25 Hz', '200 Hz'],
    correct: 0,
    explanation: 'A full-wave rectifier conducts on both positive and negative half cycles, so f_out = 2 f_in = 100 Hz.'
  },
  {
    id: 'phy26-mcq-14-2', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-2',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A pure silicon sample (5 × 10²⁸ atoms/m³) is doped with 1 ppm of pentavalent arsenic atoms. The resulting majority electron concentration n_e is:',
    options: ['5 × 10²⁰ m⁻³', '5 × 10²² m⁻³', '5 × 10²⁴ m⁻³', '10²⁸ m⁻³'],
    correct: 1,
    explanation: '1 ppm = 10⁻⁶. So n_e ≈ N_d = (5 × 10²⁸) × 10⁻⁶ = 5 × 10²² m⁻³ (and n_h = n_i² / n_e).'
  },
  {
    id: 'phy26-mcq-14-3', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-1',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The approximate forbidden energy gap (E_g) values for diamond (C), Silicon (Si), and Germanium (Ge) are respectively:',
    options: [
      '0.7 eV, 1.1 eV, 5.4 eV',
      '5.4 eV, 1.1 eV, 0.7 eV',
      '1.1 eV, 0.7 eV, 5.4 eV',
      '5.4 eV, 0.7 eV, 1.1 eV'
    ],
    correct: 1,
    explanation: 'Diamond (C) is an insulator (~5.4 eV), Si is a semiconductor (~1.1 eV), and Ge is a semiconductor (~0.72 eV).'
  },
  {
    id: 'phy26-mcq-14-4', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-2',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'An n-type semiconductor crystal obtained by doping pure silicon with phosphorus is electrically:',
    options: ['Negatively charged', 'Positively charged', 'Electrically neutral', 'Charged only at 0 K'],
    correct: 2,
    explanation: 'Every pentavalent donor atom contributes one free electron while leaving behind one fixed positive donor ion (+1), so total net charge remains strictly zero (neutral).'
  },
  {
    id: 'phy26-ar-14-1', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-2',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The resistance of an intrinsic semiconductor decreases with an increase in temperature.\nReason (R): The number of free conduction electrons as well as holes increases exponentially with increase in temperature.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Higher temperature breaks more covalent bonds, sharply increasing both n_e and n_h (dominating over reduced relaxation time), lowering resistivity and resistance. (R) correctly explains (A).'
  }
];

export const CBSE_2026_PHYSICS_PYQS = [
  // --- Ch 1 ---
  {
    id: 'phy26-pyq-1-cs', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-6',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Electric Dipole in Fields: A small electric dipole consists of charges −2 μC and +2 μC separated by 2 mm placed in a uniform electric field E = 5 × 10⁴ N/C.\n(i) Calculate the dipole moment p. (1M)\n(ii) Find the ratio of axial electric field to equatorial electric field at the same large distance r. (1M)\n(iii) Calculate maximum torque on the dipole and the work done to rotate it from stable (0°) to unstable (180°) equilibrium. (2M)',
    solution: `(i) Dipole moment:
p = q × 2a = (2 × 10⁻⁶ C) × (2 × 10⁻³ m) = 4 × 10⁻⁹ C·m (directed from −q to +q).

(ii) Field ratio:
E_axial = 2kp / r³ and E_equatorial = kp / r³ ⇒ E_axial : E_equatorial = 2 : 1.

(iii) Maximum torque & work done:
• Maximum torque (θ = 90°): τ_max = pE = (4 × 10⁻⁹)(5 × 10⁴) = 2 × 10⁻⁴ N·m.
• Work done (0° → 180°): W = pE(cos 0° − cos 180°) = 2pE = 4 × 10⁻⁴ J.`
  },
  {
    id: 'phy26-pyq-1-5m', chapterId: 'phy-ch-1', subtopicId: 'phy-sub-1-11',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (5 Marks)',
    question: '(a) State Gauss’s law and derive the electric field due to a uniformly charged infinite plane sheet of surface charge density σ.\n(b) A square frame of side 10 cm is held in a uniform field E = 100 î N/C with its normal making 60° with the X-axis. Find the flux through it.',
    solution: `(a) Plane Sheet Derivation:
Choose a cylindrical Gaussian pillbox of cross-sectional area A piercing the sheet perpendicularly.
• Curved surface flux = 0 (E ⊥ dA).
• Two flat end caps give flux = EA + EA = 2EA.
• Charge enclosed = σA.
By Gauss’s law: 2EA = σA / ε₀ ⇒ E = σ / (2ε₀) (independent of distance r).

(b) Flux Numerical:
Area A = (0.1 m)² = 0.01 m².
Φ = E A cos θ = 100 × 0.01 × cos 60° = 1 × 0.5 = 0.5 N·m²/C.`
  },

  // --- Ch 2 ---
  {
    id: 'phy26-pyq-2-cs', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-7',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Parallel-Plate Capacitor & Dielectric: Three identical square metal plates of side L are spaced at equal distance d with mica (dielectric constant K) filling both gaps. Outer plates are joined to terminal A and the middle plate to terminal B.\n(i) How are the two capacitors formed connected — series or parallel? (1M)\n(ii) Write the effective capacitance between A and B. (1M)\n(iii) If the supply is disconnected and mica is pulled out, state what happens to charge Q, potential V, and stored energy U. (2M)',
    solution: `(i) Connection:
Both gaps share plates between terminal A and terminal B, so the two capacitors are in PARALLEL.

(ii) Effective Capacitance:
C_eq = C₁ + C₂ = (Kε₀L²/d) + (Kε₀L²/d) = 2Kε₀L² / d.

(iii) After disconnection & removing mica (C drops to C/K):
• Charge Q remains CONSTANT (isolated plates).
• Potential V = Q/C INCREASES by factor K.
• Stored energy U = Q²/(2C) INCREASES by factor K (extra energy comes from mechanical work done pulling out the slab).`
  },
  {
    id: 'phy26-pyq-2-2m', chapterId: 'phy-ch-2', subtopicId: 'phy-sub-2-5',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (2 Marks)',
    question: 'A hollow conducting sphere and a solid conducting sphere of identical outer radius R are charged to the same potential V. Which one holds more charge? Explain.',
    solution: `Both spheres hold the EXACT same charge.
For any conductor in electrostatic equilibrium, excess charge resides exclusively on the outer surface (E = 0 inside), and capacitance depends solely on outer radius: C = 4πε₀R. Since Q = CV and both R and V are identical, Q_hollow = Q_solid.`
  },

  // --- Ch 3 ---
  {
    id: 'phy26-pyq-3-cs', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-8',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'Sahodaya 2026 (4 Marks)',
    question: 'Case Study — Rheostat & Unknown Resistance: A student connects a battery, key K, ammeter A, unknown resistor X, and a rheostat (ends P and Q) in series, with a voltmeter V across X. The ammeter/battery connects to end P and the slider joins X.\n(i) If the slider is moved towards P, how do ammeter and voltmeter readings change? (1M)\n(ii) Sketch the expected V–I graph across ohmic resistor X and state what its slope gives. (1M)\n(iii) If instead V is plotted against I across the battery terminals (V = ε − Ir), what do the y-intercept and negative slope represent? (2M)',
    solution: `(i) Moving slider towards P:
Active rheostat length decreases ⇒ total circuit resistance decreases ⇒ current I (ammeter reading) INCREASES, and V = I·X (voltmeter reading) INCREASES.

(ii) V–I graph across X:
A straight line passing through the origin; slope ΔV/ΔI = X (resistance).

(iii) Terminal V–I graph across battery:
• y-intercept (at I = 0) = emf (ε) of the battery.
• Magnitude of negative slope = internal resistance (r) of the battery.`
  },
  {
    id: 'phy26-pyq-3-3m', chapterId: 'phy-ch-3', subtopicId: 'phy-sub-3-8',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (3 Marks)',
    question: 'Two cells of emfs ε₁, ε₂ and internal resistances r₁, r₂ are connected in parallel. Derive the expressions for equivalent emf ε_eq and equivalent internal resistance r_eq.',
    solution: `Terminal potential V across both cells is identical:
I₁ = (ε₁ − V)/r₁ and I₂ = (ε₂ − V)/r₂.
Total current I = I₁ + I₂ = (ε₁/r₁ + ε₂/r₂) − V(1/r₁ + 1/r₂).
Rearranging for V:
V = [(ε₁r₂ + ε₂r₁)/(r₁ + r₂)] − I[r₁r₂/(r₁ + r₂)].
Comparing with V = ε_eq − I r_eq:
• r_eq = (r₁r₂) / (r₁ + r₂)
• ε_eq = (ε₁r₂ + ε₂r₁) / (r₁ + r₂)  [or ε_eq/r_eq = ε₁/r₁ + ε₂/r₂].`
  },

  // --- Ch 4 ---
  {
    id: 'phy26-pyq-4-cs', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-6',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Velocity Selector & Particle Tracks: A proton (m, e) and an α-particle (4m, 2e) enter a uniform magnetic field B perpendicular to it.\n(i) Derive the time period T of circular revolution and show it is independent of speed. (1M)\n(ii) If both enter with the same kinetic energy, find the ratio r_p : r_α. (1M)\n(iii) What condition on crossed E and B fields allows a charged particle to pass undeflected regardless of its mass and charge? (2M)',
    solution: `(i) Time Period:
Centripetal force qvB = mv²/r ⇒ r = mv/(qB). Time period T = 2πr/v = 2πm/(qB), independent of v.

(ii) Radius ratio (same KE):
Since r = √(2mK) / (qB), r_p / r_α = √(m·1)/(1) ÷ √(4m·1)/(2) = 1 / (2/2) = 1 : 1!

(iii) Velocity Selector:
Electric force qE balances magnetic force qvB ⇒ qE = qvB ⇒ v = E / B (independent of q and m; E ⊥ B ⊥ v).`
  },
  {
    id: 'phy26-pyq-4-2m', chapterId: 'phy-ch-4', subtopicId: 'phy-sub-4-10',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (2 Marks)',
    question: 'Why must a galvanometer be connected with (a) a low-resistance shunt in parallel to convert it into an ammeter, and (b) a high resistance in series to convert it into a voltmeter?',
    solution: `(a) Ammeter: Placed in series in a circuit, so its resistance must be negligible to avoid altering current; parallel shunt S = I_g G / (I − I_g) bypasses excess current and protects the coil.
(b) Voltmeter: Placed in parallel across two points, so it must draw negligible current; high series resistance R = (V / I_g) − G achieves this.`
  },

  // --- Ch 5 ---
  {
    id: 'phy26-pyq-5-2m', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-3',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (2 Marks)',
    question: 'Identify the type of magnetic material for which (i) −1 ≤ χ < 0 and (ii) μ_r ≫ 1. Write one example of each.',
    solution: `(i) −1 ≤ χ < 0: Diamagnetic material (weakly repelled by magnets; e.g., Bismuth, Copper, Water).
(ii) μ_r ≫ 1: Ferromagnetic material (strongly attracted by magnets, forms domains; e.g., Soft iron, Cobalt, Nickel).`
  },
  {
    id: 'phy26-pyq-5-3m', chapterId: 'phy-ch-5', subtopicId: 'phy-sub-5-1',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: 'Derive the work done in rotating a magnetic dipole of moment m in a uniform magnetic field B from θ₁ to θ₂. Find the work done to rotate it from 90° to 180°.',
    solution: `Torque τ = mB sin θ.
Work dW = τ dθ = mB sin θ dθ.
Integrating θ₁ → θ₂: W = mB(cos θ₁ − cos θ₂).
From 90° to 180°: W = mB(cos 90° − cos 180°) = mB(0 − (−1)) = +mB.`
  },

  // --- Ch 6 ---
  {
    id: 'phy26-pyq-6-cs', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Motional EMF on Parallel Rails: A conducting rod of length l and resistance R slides with constant velocity v along frictionless U-shaped conducting rails in a uniform perpendicular magnetic field B.\n(i) Write the induced emf ε and current I. (1M)\n(ii) Derive the pulling force F needed to maintain constant velocity v. (1M)\n(iii) Show that mechanical power supplied equals Joule heat dissipated per second in the rod. (2M)',
    solution: `(i) EMF & Current:
ε = Blv and I = ε / R = Blv / R.

(ii) Required Force:
Magnetic force opposing motion F = IlB = (Blv/R) lB = B²l²v / R.

(iii) Energy Conservation Proof:
• Mechanical power supplied: P_mech = F · v = B²l²v² / R.
• Joule heat dissipated: P_elec = I²R = (Blv/R)² R = B²l²v² / R.
Hence P_mech = P_elec.`
  },
  {
    id: 'phy26-pyq-6-5m', chapterId: 'phy-ch-6', subtopicId: 'phy-sub-6-10',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (5 Marks)',
    question: '(a) State the principle and derive the instantaneous emf of an AC generator (ε = NBAω sin ωt).\n(b) Derive the mutual inductance of two long coaxial solenoids of equal length l and turns N₁, N₂.',
    solution: `(a) AC Generator:
Principle: Electromagnetic induction (flux changes as coil rotates in uniform B).
Φ = NBA cos(ωt) ⇒ ε = −dΦ/dt = NBAω sin(ωt) = ε₀ sin(ωt).

(b) Coaxial Solenoids:
Inner solenoid radius r₁, outer radius r₂, length l.
Current I₂ in outer solenoid creates B₂ = μ₀n₂I₂.
Flux through inner solenoid: Φ₁ = N₁ B₂ (πr₁²) = μ₀ (N₁N₂/l) (πr₁²) I₂.
Therefore M = μ₀ n₁ n₂ πr₁² l = μ₀ N₁ N₂ A₁ / l (using inner area A₁!).`
  },

  // --- Ch 7 ---
  {
    id: 'phy26-pyq-7-3m', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-2',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'Sahodaya 2026 (3 Marks)',
    question: 'Calculate the self-inductance L of a coil from data obtained with an AC source of frequency f = 200/π Hz and a DC source:\n• AC: (3.0 V, 0.5 A), (6.0 V, 1.0 A), (9.0 V, 1.5 A)\n• DC: (4.0 V, 1.0 A), (6.0 V, 1.5 A), (8.0 V, 2.0 A)',
    solution: `1. Ohmic Resistance R (from DC — zero reactance):
R = V_DC / I_DC = 4.0 / 1.0 = 6.0 / 1.5 = 8.0 / 2.0 = 4 Ω.

2. Impedance Z (from AC):
Z = V_AC / I_AC = 3.0 / 0.5 = 6.0 / 1.0 = 9.0 / 1.5 = 6 Ω.

3. Inductive Reactance X_L & Self-Inductance L:
X_L = √(Z² − R²) = √(6² − 4²) = √20 = 2√5 Ω.
ω = 2πf = 2π(200/π) = 400 rad/s.
L = X_L / ω = 2√5 / 400 = √5 / 200 H ≈ 0.0112 H (11.2 mH).`
  },
  {
    id: 'phy26-pyq-7-cs', chapterId: 'phy-ch-7', subtopicId: 'phy-sub-7-6',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Radio Tuning LCR Circuit: A series LCR circuit has L = 200 mH, C = 50 μF, and R = 10 Ω connected to a variable-frequency 220 V AC source.\n(i) Calculate the resonant angular frequency ω₀. (1M)\n(ii) Find the impedance Z and peak current at resonance. (1M)\n(iii) Calculate the quality factor Q and explain its role in radio selectivity. (2M)',
    solution: `(i) Resonant frequency:
ω₀ = 1 / √(LC) = 1 / √(0.2 × 50 × 10⁻⁶) = 1 / √(10⁻⁵) = 100√10 ≈ 316.2 rad/s.

(ii) Impedance & peak current at resonance:
Z = R = 10 Ω. I_rms = 220/10 = 22 A ⇒ I₀ = 22√2 ≈ 31.1 A.

(iii) Quality factor Q:
Q = (1/R)√(L/C) = (1/10)√(0.2 / 50e-6) = (1/10)√4000 = 2√10 ≈ 6.32.
Higher Q gives a sharper resonance peak, allowing better station selectivity.`
  },

  // --- Ch 8 ---
  {
    id: 'phy26-pyq-8-2m', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-1',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (2 Marks)',
    question: 'Identify the electromagnetic waves used in: (a) water purification & LASIK eye surgery, (b) aircraft radar navigation, (c) diagnostic bone imaging, and (d) cancer radiotherapy.',
    solution: `(a) Ultraviolet (UV) rays
(b) Microwaves
(c) X-rays
(d) Gamma rays`
  },
  {
    id: 'phy26-pyq-8-3m', chapterId: 'phy-ch-8', subtopicId: 'phy-sub-8-3',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: 'A parallel-plate capacitor with circular plates of radius R is being charged with current I. Using Maxwell–Ampère’s law, find the magnetic field B at a radial distance r < R from the axis between the plates.',
    solution: `Between the plates, conduction current i_c = 0; displacement current density j_d = I / (πR²).
Amperian loop of radius r < R encloses displacement current i_d(enc) = I · (πr²/πR²) = I r²/R².
By Maxwell–Ampère’s law: ∮ B · dl = μ₀ i_d(enc) ⇒ B(2πr) = μ₀ I r²/R² ⇒ B = μ₀ I r / (2πR²)  (so B ∝ r inside!).`
  },

  // --- Ch 9 ---
  {
    id: 'phy26-pyq-9-cs', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-2',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Optical Fibres & Total Internal Reflection: Optical fibres transmit high-bandwidth signals over long distances using an inner core of refractive index n₁ surrounded by cladding of refractive index n₂.\n(i) Which must be greater — n₁ or n₂? Why? (1M)\n(ii) Write the relation between critical angle θ_c and speeds of light in vacuum (c) and core (v). (1M)\n(iii) Find the minimum distance between a real object and its real image formed by a convex lens of focal length f. (2M)',
    solution: `(i) n₁ > n₂:
Light must travel from optically denser core to optically rarer cladding to undergo total internal reflection (TIR).

(ii) Critical angle & speed:
sin θ_c = 1/n = v / c ⇒ v = c sin θ_c (assuming cladding is air; generally sin θ_c = n₂/n₁).

(iii) Minimum real-image distance:
Let object–screen distance be D = |u| + v. For real roots of x² − Dx + fD = 0, discriminant D² − 4fD ≥ 0 ⇒ D_min = 4f (achieved at u = −2f, v = +2f).`
  },
  {
    id: 'phy26-pyq-9-2m', chapterId: 'phy-ch-9', subtopicId: 'phy-sub-9-4',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'Sahodaya 2026 (2 Marks)',
    question: 'A prism gives minimum deviation δ_m = 51°. For two angles of incidence i₁ = 40°6′ and i₂ = 82°42′, the deviation is δ = 62°48′. Find the prism angle A and refractive index n (given sin 55.5° = 0.8241).',
    solution: `Using i₁ + i₂ = A + δ (principle of reversibility):
A = 40°6′ + 82°42′ − 62°48′ = 122°48′ − 62°48′ = 60°.
Refractive index:
n = sin[(A + δ_m)/2] / sin(A/2) = sin(111°/2) / sin(30°) = sin(55.5°) / 0.5 = 0.8241 / 0.5 = 1.65.`
  },

  // --- Ch 10 ---
  {
    id: 'phy26-pyq-10-cs', chapterId: 'phy-ch-10', subtopicId: 'phy-sub-10-4',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Two-Slit Interference Geometry: A YDSE apparatus has slit separation d and screen distance D.\n(i) What happens to fringe width β when the entire setup is immersed in a liquid of refractive index μ? (1M)\n(ii) What happens to angular fringe width ω = λ/d if screen distance D is doubled? (1M)\n(iii) If screen distance is D = d/2 (large angle — small-angle approximation invalid), find D in terms of λ so that the first minimum falls at y = D from the central maximum O. (2M)',
    solution: `(i) In liquid:
λ′ = λ/μ ⇒ β′ = β / μ (fringes shrink / crowd closer).

(ii) Angular fringe width:
ω = λ / d is independent of D, so doubling D leaves ω unchanged.

(iii) Exact path-difference condition (D = d/2 ⇒ d/2 = D, y = D):
• Distance from upper slit (+D) to screen point (+D): r₁ = √((D−D)² + D²) = D.
• Distance from lower slit (−D) to screen point (+D): r₂ = √((D+D)² + D²) = √5 D.
• First minimum: r₂ − r₁ = λ/2 ⇒ (√5 − 1)D = λ/2 ⇒ D = λ / [2(√5 − 1)] = λ(√5 + 1) / 8.`
  },

  // --- Ch 11 ---
  {
    id: 'phy26-pyq-11-cs', chapterId: 'phy-ch-11', subtopicId: 'phy-sub-11-3',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Radiation Pressure & Wave Theory Failures: A laser beam of power P hits a completely reflecting mirror perpendicularly.\n(i) Write the momentum transferred to the mirror per photon of wavelength λ. (1M)\n(ii) Find the force exerted on the mirror by the beam (compare with a completely absorbing sheet). (1M)\n(iii) Give any two observations of the photoelectric effect that classical wave theory fails to explain. (2M)',
    solution: `(i) Momentum transferred per reflected photon:
Δp = p_f − p_i = (−h/λ) − (+h/λ) = 2h/λ (magnitude).

(ii) Force exerted:
• Reflecting mirror: F = 2P / c.
• Absorbing sheet: F = P / c (half as large).

(iii) Wave theory failures:
1. Existence of threshold frequency ν₀ below which NO emission occurs regardless of intensity.
2. Instantaneous emission (< 10⁻⁹ s) without energy accumulation lag.
3. K_max depends linearly on frequency ν and is independent of intensity.`
  },

  // --- Ch 12 ---
  {
    id: 'phy26-pyq-12-3m', chapterId: 'phy-ch-12', subtopicId: 'phy-sub-12-1',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'Sahodaya 2026 (3 Marks)',
    question: '(i) Sketch the N(θ) vs scattering angle θ curve for Geiger–Marsden alpha-particle scattering and state two key conclusions.\n(ii) Why is Bohr’s angular momentum quantization (L = nh/2π) never noticeable for planetary orbits?',
    solution: `(i) Graph & Conclusions:
Graph falls steeply with increasing scattering angle θ (high counts near 0°, tiny tail near 180°).
• Most space inside an atom is empty (most α-particles pass undeflected).
• Entire positive charge and nearly all mass are concentrated in a tiny dense nucleus (a few rebound at θ ≈ 180°).

(ii) Planetary orbits:
Macroscopic planetary angular momentum L ~ 10⁴² J·s, giving quantum number n ~ 10⁷⁴. The spacing between adjacent orbits (ΔL/L ~ 1/n ~ 10⁻⁷⁴) is completely imperceptible, so orbits appear continuous.`
  },

  // --- Ch 13 ---
  {
    id: 'phy26-pyq-13-cs', chapterId: 'phy-ch-13', subtopicId: 'phy-sub-13-2',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Binding Energy Curve & Nuclear Energy: The BE/A curve reaches a broad maximum of ~8.75 MeV near ⁵⁶Fe and stays roughly flat (~8 MeV) for 30 < A < 170.\n(i) Which fundamental property of the nuclear force explains the flat plateau (constancy of BE/A)? (1M)\n(ii) Why is ⁵⁶Fe the most stable nucleus against fission and fusion? (1M)\n(iii) Calculate the energy released (Q-value) when mass defect in a reaction is Δm = 0.025 u (1 u = 931.5 MeV/c²). (2M)',
    solution: `(i) Plateau reason:
Saturation property of short-range nuclear force — each nucleon interacts only with its immediate nearest neighbours, not all nucleons in the nucleus.

(ii) ⁵⁶Fe stability:
It has the highest binding energy per nucleon (8.75 MeV/nucleon), meaning maximum energy is needed to pull a nucleon out.

(iii) Q-value:
Q = Δm × 931.5 MeV = 0.025 × 931.5 = 23.29 MeV.`
  },

  // --- Ch 14 ---
  {
    id: 'phy26-pyq-14-cs', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-3',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'SQP 2026-27 (4 Marks)',
    question: 'Case Study — p-n Junction Barrier & Biasing: When a p-type and an n-type semiconductor are joined at the atomic level, a depletion layer and barrier potential (~0.7 V for Si, ~0.3 V for Ge) form.\n(i) Why can’t a p-n junction be made merely by physically pressing a p-slab and an n-slab together? (1M)\n(ii) State how barrier height and depletion-layer width change in (a) forward bias and (b) reverse bias. (1M)\n(iii) Explain why a Si diode (0.7 V knee) connected in parallel with a Ge diode (0.3 V knee) across a resistor prevents the Si diode from turning ON. (2M)',
    solution: `(i) Physical pressing fails:
Atomic-level surface roughness leaves air gaps much larger than interatomic spacing (~Å), preventing continuous lattice bonding and carrier diffusion across the boundary.

(ii) Biasing effects:
• Forward bias: Barrier height DECREASES, depletion width DECREASES.
• Reverse bias: Barrier height INCREASES, depletion width INCREASES.

(iii) Parallel Si & Ge clamping:
As voltage rises, the Ge diode turns ON first at 0.3 V and clamps the common voltage across both diodes at ~0.3 V. Since 0.3 V < 0.7 V (Si knee voltage), the Si diode remains virtually OFF (~0 A)!`
  },
  {
    id: 'phy26-pyq-14-3m', chapterId: 'phy-ch-14', subtopicId: 'phy-sub-14-4',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'Sahodaya 2026 (3 Marks)',
    question: 'With a neat circuit description, explain the principle and working of a centre-tap full-wave rectifier. Sketch/describe the input and output waveforms and state the role of a filter capacitor.',
    solution: `• Principle: A p-n junction diode conducts heavily in forward bias and blocks current in reverse bias.
• Working: During the positive AC half-cycle, diode D₁ is forward biased (conducts) and D₂ is reverse biased (blocks). During the negative half-cycle, D₂ conducts and D₁ blocks. Both half-cycles send unidirectional current through load resistor R_L in the SAME direction.
• Waveforms: Input is sinusoidal AC (period T, freq f); output is a continuous train of unidirectional half-sine pulses (period T/2, freq 2f).
• Filter Capacitor: Connected in parallel across R_L; charges to peak during conduction and slowly discharges during dips, smoothing pulsating DC into steady DC.`
  }
];
