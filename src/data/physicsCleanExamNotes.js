// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED PHYSICS SYLLABUS (CHAPTERS 1–14)
// ============================================================================
// Curated from:
//   1. Starred topics from revision notes (HANDWRITTEN_IMPORTANT_SUBTOPICS)
//   2. Site PYQ bank (PYQ_DATABASE) & Important Questions (IMPORTANT_PHYSICS_QUESTIONS)
//   3. CBSE 2026–27 Sample Paper & CBSE 2015–2025 repeated board papers (rationalised)
//
// Preserves exact NCERT subtopic & section IDs so completion ticks, search, and
// 4-part derivations/diagrams stay 100% synced between D and Non-D versions.
// ============================================================================

import { PHYSICS_CHAPTERS } from './physicsNotes.js';
import { PHYSICS_CHAPTERS_VOL2 } from './physicsVol2Notes.js';
import { PYQ_DATABASE } from './pyqData.js';
import { PSYCHOLOGY_EXAM_ANGLES } from './psychologyCleanExamNotes.js';
import { BIOLOGY_EXAM_ANGLES } from './biologyCleanExamNotes.js';
import { MATHS_EXAM_ANGLES } from './mathsCleanExamNotes.js';
import { ENGLISH_EXAM_ANGLES } from './englishCleanExamNotes.js';

// 71 high-yield subtopics across Chapters 1–14 (subtopicId -> concise exam tag)
export const PHYSICS_D_IMPORTANT_TOPICS = {
  // Ch 1 — Electric Charges and Fields
  'phy-sub-1-1': "Vector form F₁₂ = −F₂₁ & 3-charge equilibrium",
  'phy-sub-1-4': 'Give-reason: why field lines never intersect (CBSE 2022)',
  'phy-sub-1-6': 'Derivation: dipole field on axial & equatorial line (5M)',
  'phy-sub-1-7': 'Derivation: torque τ = p × E on a dipole in uniform field',
  'phy-sub-1-9': "Gauss's law statement & closed-surface flux",
  'phy-sub-1-10': "Proof: deducing Coulomb's law from Gauss's theorem",
  'phy-sub-1-11': "Derivation: Gauss's law for wire, plane sheet & shell (CBSE 2023, 5M)",

  // Ch 2 — Electrostatic Potential and Capacitance
  'phy-sub-2-2': 'Derivation: potential due to a point charge & dipole',
  'phy-sub-2-3': 'Equipotential surfaces & E = −dV/dr (CBSE 2023)',
  'phy-sub-2-4': 'Derivation: PE of dipole & system of charges in external field',
  'phy-sub-2-7': 'Derivation: parallel-plate capacitor with dielectric slab; series & parallel',
  'phy-sub-2-8': 'Derivation: energy stored U = ½CV² & energy density (CBSE 2020, 5M)',

  // Ch 3 — Current Electricity
  'phy-sub-3-5': "Derivation: I = neAv_d, mobility & microscopic Ohm's law (CBSE 2023)",
  'phy-sub-3-6': 'Graphs: ρ vs T for Copper, Nichrome & Semiconductor',
  'phy-sub-3-8': 'Derivation: internal resistance; cells in series & parallel',
  'phy-sub-3-9': "Kirchhoff's rules & Wheatstone bridge balance (CBSE 2022)",

  // Ch 4 — Moving Charges and Magnetism
  'phy-sub-4-1': "Biot–Savart law in vector form & comparison with Coulomb's law",
  'phy-sub-4-2': 'Derivation: field on axis of circular current loop (CBSE 2023, 5M)',
  'phy-sub-4-3': "Ampere's circuital law & straight conductor field",
  'phy-sub-4-4': 'Derivation: magnetic field inside solenoid & toroid',
  'phy-sub-4-5': 'Lorentz force F = q(v × B) & zero-work proof',
  'phy-sub-4-6': 'Derivation: radius, period & helical pitch in uniform B',
  'phy-sub-4-7': 'Derivation: force F = I(l × B) on a current-carrying conductor',
  'phy-sub-4-8': 'Derivation: force between parallel wires & 1 Ampere (CBSE 2020)',
  'phy-sub-4-9': 'Derivation: torque τ = NIAB sin θ on a current loop',
  'phy-sub-4-10': 'Moving coil galvanometer & conversion to ammeter / voltmeter (5M)',

  // Ch 5 — Magnetism and Matter
  'phy-sub-5-1': 'Dia vs para field-line expulsion/concentration (CBSE 2024, 2023)',
  'phy-sub-5-2': "Paramagnetism & Curie's law (χ ∝ 1/T)",
  'phy-sub-5-3': 'Ferromagnetic domains; soft iron vs steel (CBSE 2022, 2020)',

  // Ch 6 — Electromagnetic Induction
  'phy-sub-6-2': "Faraday's laws & total induced charge Δq = ΔΦ/R (CBSE 2024, 2020)",
  'phy-sub-6-3': "Lenz's law & conservation of energy (CBSE 2023)",
  'phy-sub-6-4': "Fleming's right-hand & left-hand rules",
  'phy-sub-6-5': 'Derivation: motional EMF ε = Blv & rotating rod ε = ½Bωl²',
  'phy-sub-6-7': 'Self & mutual induction: definitions, units & factors',
  'phy-sub-6-8': 'Derivation: L of solenoid & M of coaxial solenoids (reciprocity)',
  'phy-sub-6-9': 'Derivation: magnetic energy U = ½LI² & energy density B²/2μ₀',
  'phy-sub-6-10': 'AC generator: labelled diagram, working & ε = NBAω sin ωt (5M)',

  // Ch 7 — Alternating Current
  'phy-sub-7-2': 'AC through pure R, L & C: ±π/2 phase & reactance vs f graphs',
  'phy-sub-7-4': 'Derivation: series LCR phasor impedance Z & phase angle (5M)',
  'phy-sub-7-5': 'Transformer: principle, turns ratio & 4 energy losses (5M)',
  'phy-sub-7-6': 'Derivation: resonance frequency ω₀ = 1/√LC & Q-factor (CBSE 2023, 5M)',
  'phy-sub-7-7': 'Derivation: average power P = V_rms I_rms cos φ & wattless current',
  'phy-sub-7-8': 'Derivation: I_rms = I₀/√2 over full cycle',

  // Ch 8 — Electromagnetic Waves
  'phy-sub-8-1': 'EM spectrum order, production, detection & uses',
  'phy-sub-8-2': "Maxwell's 4 equations in integral form",
  'phy-sub-8-3': 'Displacement current I_d = ε₀ dΦ_E/dt & Ampere–Maxwell law (CBSE 2022)',
  'phy-sub-8-4': 'Properties of EM waves: c = 1/√(μ₀ε₀), E₀/B₀ = c & equal u_E = u_B',

  // Ch 9 — Ray Optics and Optical Instruments
  'phy-sub-9-1': 'Derivation: f = R/2 & mirror formula 1/v + 1/u = 1/f',
  'phy-sub-9-2': 'TIR conditions, critical angle & optical fibre (CBSE 2024)',
  'phy-sub-9-3': "Derivation: spherical surface & Lens Maker's formula (CBSE 2024, 2023, 5M)",
  'phy-sub-9-4': 'Derivation: prism minimum deviation formula & i–δ curve (CBSE 2023, 5M)',
  'phy-sub-9-5': 'Compound microscope & astronomical/Cassegrain telescope ray diagrams (5M)',

  // Ch 10 — Wave Optics
  'phy-sub-10-1': "Huygens' principle & spherical/plane/lens wavefront sketches",
  'phy-sub-10-2': "Wavefront proofs: reflection & Snell's law (CBSE 2024, 2022)",
  'phy-sub-10-3': 'Coherent sources, sustained interference & I = 4I₀ cos²(φ/2)',
  'phy-sub-10-4': 'Derivation: YDSE path difference & fringe width β = λD/d (CBSE 2023)',
  'phy-sub-10-5': 'Single-slit diffraction width W = 2λD/a & interference comparison (CBSE 2024)',

  // Ch 11 — Dual Nature of Radiation and Matter
  'phy-sub-11-1': 'Work function φ₀ & electron emission types (SQP 2026–27)',
  'phy-sub-11-2': 'Photoelectric graphs: photocurrent vs V, intensity & frequency',
  'phy-sub-11-3': "Einstein's equation K_max = hν − φ₀ & failure of wave theory (CBSE 2023)",
  'phy-sub-11-4': 'Derivation: de Broglie wavelength λ = h/√(2mqV) & particle ratios',

  // Ch 12 — Atoms
  'phy-sub-12-1': 'Rutherford α-scattering, closest approach r₀ & impact parameter b',
  'phy-sub-12-2': 'Derivation: Bohr radius r_n, speed v_n & total energy E_n (CBSE 2024)',
  'phy-sub-12-3': 'Hydrogen spectral series & de Broglie standing-wave proof (CBSE 2024)',

  // Ch 13 — Nuclei
  'phy-sub-13-1': 'R = R₀A¹/³ & proof that nuclear density is independent of A',
  'phy-sub-13-2': 'BE/A vs A curve, mass defect, fission & fusion release (CBSE 2023)',
  'phy-sub-13-3': 'Nuclear force properties & U(r) potential curve at r₀ ≈ 0.8 fm (CBSE 2023)',

  // Ch 14 — Semiconductor Electronics
  'phy-sub-14-1': 'Energy band diagrams (E_g) & why Si is semiconductor vs Diamond (SQP 2026–27)',
  'phy-sub-14-2': 'Intrinsic vs n-type & p-type doping; n_e · n_h = n_i²',
  'phy-sub-14-3': 'p-n junction depletion barrier & forward/reverse V–I curves (CBSE 2024)',
  'phy-sub-14-4': 'Half-wave & full-wave rectifier circuit + waveforms (CBSE 2024, 2023, 5M)'
};

// ============================================================================
// SUBTLE "HOW THIS IS SOMETIMES ASKED" NOTES (Physics & Chemistry D-Mode)
// ============================================================================
// Kept intentionally short (1–2 sentences) and only on topics where CBSE
// examiners frequently disguise the question with an indirect twist.
export const SUBTOPIC_EXAM_ANGLES = {
  // Physics
  'phy-sub-1-4': 'Sometimes asked indirectly by giving a sketch of field lines passing through a conductor or forming a closed loop and asking why that sketch is physically impossible.',
  'phy-sub-1-6': 'Sometimes asked as: Find the ratio |E_axial| : |E_equatorial| (2 : 1) at the same distance r ≫ a, or state the angle (180°) between the axial and equatorial field vectors.',
  'phy-sub-1-7': 'Sometimes asked for a dipole in a non-uniform electric field — remember that in a non-uniform field the dipole experiences BOTH a net force and a torque (unless p ∥ E, where τ = 0 but net force ≠ 0).',
  'phy-sub-1-9': 'Often disguised as: A charge q is at the centre (or one corner) of a cube of side a — find flux through the whole cube (q/ε₀ or q/8ε₀) vs through one face (q/6ε₀ or q/24ε₀), or state what happens if the Gaussian surface is enlarged (flux stays unchanged).',
  'phy-sub-1-11': 'Often paired with a graph question: Sketch E vs r for (i) a long charged wire (E ∝ 1/r) and (ii) a thin spherical shell (E = 0 for r < R, jumping to kQ/R² at r = R, then E ∝ 1/r²).',
  'phy-sub-2-3': 'Sometimes asked as: Draw equipotential surfaces for (i) a uniform field, (ii) an electric dipole, or (iii) two identical positive charges, and explain why no work is done in moving a charge along an equipotential surface.',
  'phy-sub-2-4': 'Watch the wording carefully: distinguish between PE of a dipole in an external field (−p·E) and PE of two point charges in an external field [q₁V(r₁) + q₂V(r₂) + kq₁q₂/r₁₂].',
  'phy-sub-2-8': 'Classic 3-mark twist: Compare what happens to C, Q, V, E, and stored energy U when a dielectric slab (K) is inserted with the battery (a) disconnected (Q constant, V & U drop by K) vs (b) kept connected (V constant, Q & U increase by K).',
  'phy-sub-3-5': 'Sometimes asked as: How does drift velocity v_d change if (i) potential difference V across the wire is doubled (v_d doubles), or (ii) length L is doubled at constant V (v_d halves)?',
  'phy-sub-3-6': 'Almost always asked via 3 graphs: Sketch resistivity ρ vs temperature T for Copper (curves up), Nichrome/Manganin (nearly flat line with non-zero intercept), and Silicon (exponential drop).',
  'phy-sub-3-8': 'Sometimes asked from a V vs I graph of a cell: read EMF E from the V-intercept (at I = 0) and internal resistance r from the negative slope (or E/I_max).',
  'phy-sub-4-2': 'Sometimes combined with two concentric perpendicular coils carrying currents I₁ and I₂ — net field at the common centre is B = √(B₁² + B₂²).',
  'phy-sub-4-6': 'Frequently asked as a ratio trick: A proton and an α-particle enter the same perpendicular magnetic field B with (i) same velocity, (ii) same momentum, or (iii) same accelerating voltage V — compare their radii r_p : r_α.',
  'phy-sub-4-10': 'Classic give-reason twist: "Why does increasing the current sensitivity of a moving coil galvanometer (by increasing N) not necessarily increase its voltage sensitivity?" (Because resistance R also increases proportionally with N).',
  'phy-sub-6-2': 'Favourite conceptual trap: A bar magnet is pushed (i) rapidly and (ii) slowly into the same closed coil — induced EMF & current are larger in (i), whereas total induced charge Δq = ΔΦ/R is identical in both.',
  'phy-sub-6-8': 'Sometimes asked: How does M (or L) change when a soft-iron core of relative permeability μ_r is inserted inside the solenoid? (Increases μ_r times: L′ = μ_r L).',
  'phy-sub-7-4': 'Sometimes asked as: An inductor and a bulb are in series with an AC source — what happens to the bulb brightness if a soft-iron rod is inserted into the inductor? (L increases → X_L & Z increase → current drops → bulb dims).',
  'phy-sub-7-6': 'Often asked via sharpness of resonance: Sketch I vs ω for two resistances R₁ < R₂ on the same axes, or explain why series LCR resonance is called an acceptor circuit.',
  'phy-sub-8-3': 'Often asked as: Show that conduction current I_c in the connecting wires equals displacement current I_d = ε₀ dΦ_E/dt in the gap between charging capacitor plates.',
  'phy-sub-8-4': 'Standard 2-mark wave-equation sum: Given E_y = E₀ sin(kx − ωt), find wavelength λ = 2π/k, frequency ν = ω/2π, amplitude B₀ = E₀/c, and write the vector equation for B_z.',
  'phy-sub-9-2': 'Sometimes asked as: Why do diamonds sparkle (n ≈ 2.42, i_c ≈ 24.4°), or why are 45°–90°–45° total-reflecting prisms preferred over silvered plane mirrors in periscopes?',
  'phy-sub-9-3': 'Classic CBSE twist: What happens to the focal length of a convex glass lens (n = 1.5) when immersed in (i) water of n = 4/3 (f increases 4×, remains converging) vs (ii) carbon disulphide of n = 1.65 (f becomes negative — acts as a diverging lens)?',
  'phy-sub-9-5': 'Often asked alongside the ray diagram: Why must a compound microscope have short-focal-length objective AND eyepiece, whereas an astronomical telescope needs a large-focal-length, large-aperture objective?',
  'phy-sub-10-4': 'Frequently asked what-if variations: State the effect on YDSE fringe width β = λD/d when (i) the apparatus is immersed in water (β′ = β/μ, shrinks), (ii) slit separation d is halved (β doubles), or (iii) one slit is covered (interference disappears into single-slit diffraction).',
  'phy-sub-11-3': 'Graph-slope favourite: Given V₀ vs ν lines for two metals A and B, state why both lines are parallel (same universal slope h/e) and which metal has the larger work function (the one with higher threshold intercept ν₀).',
  'phy-sub-11-4': 'Almost every year as a 2-mark ratio: Find λ_proton : λ_alpha when both have (i) same velocity (4 : 1), (ii) same kinetic energy (2 : 1), or (iii) are accelerated through the same potential V (2√2 : 1).',
  'phy-sub-12-2': 'Quick 1–2 mark shortcut: In any Bohr orbit, K = −E and U = 2E (so if total energy E = −3.4 eV in n = 2, then K = +3.4 eV and U = −6.8 eV).',
  'phy-sub-13-2': 'Frequently asked: Using the BE/A curve, explain both why BE/A is nearly constant for 30 < A < 170 (short-range saturation of nuclear force) and why both fission of ²³⁵U and fusion of ²H release energy (products move up toward higher BE/A).',
  'phy-sub-14-3': 'Sometimes asked: How do depletion width and barrier height change under forward bias (both decrease) vs reverse bias (both increase), and why is reverse saturation current nearly independent of reverse voltage?',
  'phy-sub-14-4': 'Common 1-mark add-on to the 5M rectifier question: If input AC frequency is 50 Hz, state the output ripple frequency for a half-wave rectifier (50 Hz) vs a full-wave rectifier (100 Hz), and explain how a parallel capacitor filter smooths ripples.',

  // Chemistry D-Mode subtle angles
  'chem-d-sub-1-1': 'Sometimes asked via boiling point / vapour pressure comparison: Higher K_H means LOWER gas solubility (so aquatic species are more comfortable in cold water where K_H is smaller).',
  'chem-d-sub-1-2': 'Watch for ionic solutes (NaCl, BaCl₂, K₂SO₄, CH₃COOH): always include Van’t Hoff factor i in colligative numericals — e.g. 0.1 M BaCl₂ (i ≈ 3) has higher boiling point and osmotic pressure than 0.1 M glucose (i = 1).',
  'chem-d-sub-2-1': 'Often asked via Λ_m vs √c plot: Strong electrolytes (KCl) give a straight line extrapolating to Λ°_m, whereas weak electrolytes (CH₃COOH) curve sharply upward at dilution so Λ°_m must be found using Kohlrausch’s law.',
  'chem-d-sub-3-1': 'Sometimes disguised by giving units of rate constant k (mol^(1−n) L^(n−1) s⁻¹) to identify the order first — e.g. L mol⁻¹ s⁻¹ means second order, s⁻¹ means first order.',
  'chem-d-sub-5-2': 'Always check ligand field strength before hybridisation: [CoF₆]³⁻ has weak ligand F⁻ (sp³d², outer-orbital, paramagnetic, 4 unpaired e⁻) whereas [Co(NH₃)₆]³⁺ has strong ligand NH₃ (d²sp³, inner-orbital, diamagnetic).',
  'chem-d-sub-6-1': 'Classic reactivity trap: S_N1 order is 3° > 2° > 1° (carbocation stability, racemisation), whereas S_N2 order is 1° > 2° > 3° (steric hindrance, Walden inversion); aryl/vinyl halides resist both due to partial C=X double-bond character.',
  'chem-d-sub-8-1': 'Often asked as a 3-step roadmap (A → B → C) or chemical test pair: use Tollens’ test for aldehyde vs ketone, Fehling’s for aliphatic vs benzaldehyde, and Iodoform (NaOI) for CH₃CO– / CH₃CH(OH)– groups.',
  'chem-d-sub-9-1': 'Basicity order trap: In gas phase, 3° > 2° > 1° > NH₃ (+I effect only); in aqueous solution, for ethyl: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ (2° > 3° > 1°), while for methyl: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (2° > 1° > 3°).'
};

// ============================================================================
// CONCISE POINT-WISE REPEATED BOARD QUESTIONS FOR PHYSICS D-VERSION
// ============================================================================
// Supplements PYQ_DATABASE so every major Physics chapter (especially Vol 1
// Ch 1–8 and high-yield Vol 2 concepts) has 1–2 crisp, exam-ready Q&As.
export const PHYSICS_D_REPEATED_QA = {
  'phy-sub-1-1': [
    {
      badge: 'CBSE Repeated (2M)',
      question: 'Write Coulomb’s law in vector form and state what F₁₂ = −F₂₁ signifies.',
      points: [
        'In vector form, force on charge q₁ due to q₂ is F₁₂ = (1 / 4πε₀) · (q₁q₂ / r₁₂²) r̂₁₂, where r̂₁₂ points from q₂ to q₁.',
        'Since r̂₂₁ = −r̂₁₂, we get F₁₂ = −F₂₁ — proving electrostatic forces are equal and opposite central forces obeying Newton’s third law.'
      ]
    }
  ],
  'phy-sub-1-6': [
    {
      badge: 'CBSE 2023, 2020 (2M)',
      question: 'Compare the magnitude and direction of the electric field of a short dipole at equidistant axial and equatorial points.',
      points: [
        'At distance r ≫ a, |E_axial| = 2kp/r³ and |E_equatorial| = kp/r³, so |E_axial| = 2 |E_equatorial| (ratio 2 : 1).',
        'E_axial is parallel to dipole moment p (from −q to +q), whereas E_equatorial is antiparallel to p (angle between them is 180°).'
      ]
    }
  ],
  'phy-sub-1-7': [
    {
      badge: 'CBSE 2022, 2019 (2M)',
      question: 'When is an electric dipole in (i) stable equilibrium and (ii) unstable equilibrium in a uniform electric field E?',
      points: [
        'Stable equilibrium: θ = 0° (p parallel to E), where torque τ = pE sin 0° = 0 and potential energy U = −pE is minimum.',
        'Unstable equilibrium: θ = 180° (p antiparallel to E), where torque τ = 0 and potential energy U = +pE is maximum.'
      ]
    }
  ],
  'phy-sub-1-9': [
    {
      badge: 'CBSE 2024, 2021 (2M)',
      question: 'A point charge q is placed at the centre of a cube of side a. Find the electric flux through (i) the cube and (ii) each face. What if the side of the cube is doubled?',
      points: [
        'By Gauss’s law, total flux through the closed cube is Φ_total = q / ε₀.',
        'By symmetry across 6 identical faces, flux through one face is Φ_face = q / (6ε₀).',
        'Doubling the cube’s side leaves the flux unchanged because flux depends only on enclosed charge q, not on the size of the Gaussian surface.'
      ]
    }
  ],
  'phy-sub-2-2': [
    {
      badge: 'CBSE 2022, 2018 (2M)',
      question: 'Why is electrostatic potential zero at every point on the equatorial plane of a dipole, even though the electric field there is non-zero?',
      points: [
        'Every point on the equatorial plane is equidistant from +q and −q, so scalar potentials kq/r and −kq/r cancel exactly to V = 0.',
        'Electric field is a vector (E = −dV/dr): V changes rapidly along the direction perpendicular to the equatorial plane, so E_eq = kp/r³ ≠ 0.'
      ]
    }
  ],
  'phy-sub-2-7': [
    {
      badge: 'CBSE 2024, 2021 (3M)',
      question: 'A parallel-plate capacitor is charged by a battery, which is then disconnected. A dielectric slab of constant K is inserted completely between the plates. How do Q, C, V, E, and U change?',
      points: [
        'Charge Q remains constant because the battery is disconnected (isolated plates).',
        'Capacitance increases K times: C′ = KC₀.',
        'Potential difference and electric field decrease by factor K: V′ = V₀/K and E′ = E₀/K.',
        'Stored electrostatic energy decreases by factor K: U′ = Q²/(2C′) = U₀/K (work is done in pulling the slab in).'
      ]
    }
  ],
  'phy-sub-3-6': [
    {
      badge: 'CBSE 2024, 2022, 2019 (3M)',
      question: 'Explain why resistivity of a metal increases with temperature whereas that of a semiconductor decreases. Why are alloys like manganin/constantan used for standard resistance coils?',
      points: [
        'In metals (ρ = m / ne²τ), carrier density n is nearly constant, while thermal agitation shortens relaxation time τ — so ρ increases with T.',
        'In semiconductors, carrier concentration n increases exponentially with temperature, outweighing the decrease in τ — so ρ drops sharply with T.',
        'Alloys (manganin, constantan, nichrome) have high resistivity and a negligibly small temperature coefficient α, so their resistance hardly changes with temperature.'
      ]
    }
  ],
  'phy-sub-3-8': [
    {
      badge: 'CBSE 2023, 2020 (2M)',
      question: 'Under what condition is the terminal potential difference V of a cell greater than its EMF E?',
      points: [
        'Normally during discharging, V = E − Ir, so V < E (and V = E in an open circuit when I = 0).',
        'During charging of the cell (when an external source drives current into the positive terminal), V = E + Ir, making V > E.'
      ]
    }
  ],
  'phy-sub-4-6': [
    {
      badge: 'CBSE 2023, 2019 (3M)',
      question: 'A proton and an α-particle having the same kinetic energy enter a uniform magnetic field B perpendicular to their velocities. Compare the radii of their circular paths.',
      points: [
        'Radius of circular path in terms of kinetic energy K is r = mv / (qB) = √(2mK) / (qB).',
        'Since m_α = 4m_p, q_α = 2q_p, and K_α = K_p: r_p / r_α = [√m_p / q_p] / [√(4m_p) / (2q_p)] = 1 : 1 (both trace circles of equal radius).'
      ]
    }
  ],
  'phy-sub-4-10': [
    {
      badge: 'CBSE 2024, 2022, 2020 (3M)',
      question: 'State the role of (i) radial magnetic field and (ii) cylindrical soft-iron core in a moving coil galvanometer. Why can a galvanometer not be used directly as an ammeter?',
      points: [
        'Radial magnetic field keeps the plane of the coil always parallel to B (θ = 90° between normal and B), making torque τ = NIAB maximum and deflection φ linearly proportional to I.',
        'Soft-iron core concentrates magnetic field lines (increasing B and sensitivity) and helps make the field radial.',
        'A raw galvanometer has appreciable resistance (dropping circuit current) and burns out at large currents; a low-resistance parallel shunt S bypasses excess current.'
      ]
    }
  ],
  'phy-sub-6-5': [
    {
      badge: 'CBSE 2022, 2019 (2M)',
      question: 'A metallic rod of length L is rotated with angular speed ω normal to a uniform magnetic field B about one end. Write the induced EMF between its ends.',
      points: [
        'An element dr at distance r from the pivot moves at speed v = ωr, developing dε = Bv dr = Bωr dr.',
        'Integrating from r = 0 to r = L gives induced EMF ε = ½ BωL².'
      ]
    }
  ],
  'phy-sub-6-10': [
    {
      badge: 'CBSE 2023, 2020 (3M)',
      question: 'State the working principle of an AC generator. At what coil orientation is the induced EMF (i) zero and (ii) maximum?',
      points: [
        'Principle: Electromagnetic induction — rotating a coil of area A in a uniform magnetic field B periodically changes magnetic flux Φ = NBA cos ωt, inducing ε = NBAω sin ωt.',
        'Induced EMF is zero when the plane of the coil is perpendicular to B (ωt = 0°, flux is maximum).',
        'Induced EMF is maximum (ε₀ = NBAω) when the plane of the coil is parallel to B (ωt = 90°, flux is zero but rate of change dΦ/dt is maximum).'
      ]
    }
  ],
  'phy-sub-7-4': [
    {
      badge: 'CBSE 2024, 2021 (3M)',
      question: 'An inductor L, a capacitor C, and a resistor R are connected in series to an AC source. When is the circuit (i) inductive, (ii) capacitive, and (iii) purely resistive?',
      points: [
        'Inductive (X_L > X_C): Voltage leads current by tan φ = (X_L − X_C)/R.',
        'Capacitive (X_C > X_L): Current leads voltage by tan |φ| = (X_C − X_L)/R.',
        'Purely resistive / Resonance (X_L = X_C): Impedance is minimum (Z = R), φ = 0°, current is maximum, and power factor cos φ = 1.'
      ]
    }
  ],
  'phy-sub-7-5': [
    {
      badge: 'CBSE 2024, 2022, 2019 (3M)',
      question: 'State four causes of energy loss in a real transformer and how each is minimised. Why does a transformer not work on DC?',
      points: [
        'Flux leakage → minimised by winding primary and secondary coils over one another on a closed core.',
        'Copper (I²R) loss in windings → minimised by using thick low-resistance copper wire for high-current coils.',
        'Eddy current loss in iron core → minimised by using a laminated core with insulated thin sheets.',
        'Hysteresis loss during repeated magnetisation → minimised by choosing soft iron with a narrow hysteresis loop.',
        'A steady DC produces constant magnetic flux (dΦ/dt = 0), so no continuous EMF is induced in the secondary coil.'
      ]
    }
  ],
  'phy-sub-7-7': [
    {
      badge: 'CBSE 2022, 2018 (2M)',
      question: 'What is wattless current? Why is a choke coil (inductor) preferred over a resistor to control alternating current?',
      points: [
        'In a pure inductor or capacitor, phase difference between V and I is φ = ±π/2, so average power P = V_rms I_rms cos(π/2) = 0; the current flows without consuming power (wattless current).',
        'A choke coil limits AC via high inductive reactance X_L = ωL with cos φ ≈ 0 (negligible I²R heat loss), whereas a resistor wastes electrical energy as Joule heat.'
      ]
    }
  ],
  'phy-sub-8-1': [
    {
      badge: 'CBSE 2024, 2023, 2021 (3M)',
      question: 'Identify the part of the electromagnetic spectrum used in (i) radar & aircraft navigation, (ii) water purification, and (iii) remote switches / night vision, and arrange them in increasing wavelength.',
      points: [
        '(i) Radar & aircraft navigation: Microwaves (short wavelength, low diffraction spread).',
        '(ii) Water purifiers / LASIK eye surgery: Ultraviolet (UV) rays (germicidal action).',
        '(iii) TV remotes & night-vision cameras: Infrared (IR) waves.',
        'Increasing order of wavelength: UV rays < Infrared waves < Microwaves.'
      ]
    }
  ],
  'phy-sub-9-3': [
    {
      badge: 'CBSE 2024, 2022 (3M)',
      question: 'A biconvex glass lens (n_g = 1.5) has focal length f in air. Find its new focal length and nature when immersed in (i) water (n_w = 4/3) and (ii) a liquid of refractive index 1.65.',
      points: [
        'In air: 1/f = (1.5 − 1)(1/R₁ − 1/R₂) = 0.5 (1/R₁ − 1/R₂).',
        '(i) In water: 1/f_w = (1.5 / (4/3) − 1)(1/R₁ − 1/R₂) = (1/8)(1/R₁ − 1/R₂) ⇒ f_w = +4f (focal length quadruples; remains converging).',
        '(ii) In n_l = 1.65: 1/f_l = (1.5/1.65 − 1)(1/R₁ − 1/R₂) < 0 ⇒ f_l is negative, so the convex lens behaves as a diverging (concave) lens.'
      ]
    }
  ],
  'phy-sub-10-4': [
    {
      badge: 'CBSE 2024, 2021 (2M)',
      question: 'How does the angular separation (and fringe width) of interference fringes in YDSE change when (i) the screen is moved away from the slits and (ii) the entire setup is immersed in water of refractive index μ?',
      points: [
        '(i) Angular width θ = λ/d is independent of screen distance D (stays unchanged), while linear fringe width β = λD/d increases proportionally with D.',
        '(ii) In water, wavelength shrinks to λ′ = λ/μ, so both angular width θ′ = θ/μ and fringe width β′ = β/μ decrease (fringes come closer together).'
      ]
    }
  ],
  'phy-sub-11-4': [
    {
      badge: 'CBSE 2024, 2022, 2020 (2M)',
      question: 'A proton and an α-particle are accelerated from rest through the same potential difference V. Find the ratio of their de Broglie wavelengths (λ_p : λ_α).',
      points: [
        'de Broglie wavelength for a charge q accelerated through V is λ = h / √(2mqV).',
        'Since m_α = 4m_p and q_α = 2q_p at the same V: λ_p / λ_α = √[(m_α q_α) / (m_p q_p)] = √(4 × 2) = 2√2 : 1.'
      ]
    }
  ],
  'phy-sub-12-1': [
    {
      badge: 'CBSE 2023, 2020 (2M)',
      question: 'State two limitations of Rutherford’s nuclear model of the atom. What is the trajectory of an α-particle when impact parameter b = 0?',
      points: [
        'Cannot explain atomic stability: an accelerating revolving electron should continuously radiate EM energy and spiral into the nucleus.',
        'Cannot explain discrete line spectra: a spiralling electron with continuously changing frequency should emit a continuous spectrum instead of sharp lines.',
        'When impact parameter b = 0 (head-on collision), scattering angle θ = 180° — the α-particle stops at closest approach r₀ and retraces its exact path.'
      ]
    }
  ],
  'phy-sub-13-1': [
    {
      badge: 'CBSE 2024, 2021, 2019 (2M)',
      question: 'Prove that nuclear matter density is independent of mass number A.',
      points: [
        'Nuclear mass M ≈ A·m (where m is average nucleon mass) and nuclear volume V = (4/3)πR³ = (4/3)π(R₀A¹/³)³ = (4/3)πR₀³ A.',
        'Nuclear density ρ = M / V = (A·m) / [(4/3)πR₀³ A] = 3m / (4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³, in which mass number A cancels out completely.'
      ]
    }
  ],
  'phy-sub-14-1': [
    {
      badge: 'CBSE SQP 2026–27, 2023 (2M)',
      question: 'Carbon (diamond), Silicon, and Germanium all have 4 valence electrons, yet Carbon is an insulator while Si and Ge are intrinsic semiconductors. Why?',
      points: [
        'In Carbon (2nd shell), bonding electrons lie much closer to the nucleus, giving a very large forbidden energy gap E_g ≈ 5.4 eV — thermal energy at room temperature cannot excite electrons to the conduction band.',
        'In Silicon (3rd shell, E_g ≈ 1.1 eV) and Germanium (4th shell, E_g ≈ 0.72 eV), the smaller band gap allows room-temperature thermal excitation to create mobile electrons and holes.'
      ]
    }
  ],
  'phy-sub-14-2': [
    {
      badge: 'CBSE 2023, 2020 (2M)',
      question: 'Why cannot two separate slabs of p-type and n-type semiconductors simply be pressed together physically to form a working p-n junction?',
      points: [
        'Any two polished slabs still have microscopic surface roughness and atomic-scale gaps much larger than interatomic crystal spacing.',
        'Because the crystal lattice is discontinuous across the contact, charge carriers (electrons and holes) cannot diffuse smoothly across the boundary to form a depletion junction.'
      ]
    }
  ]
};

// Subtopics where PYQ_DATABASE entry is already covered verbatim as a full derivation in Part 2
const DUPLICATE_DERIVATION_PYQ_SUBTOPICS = new Set([
  'phy-sub-1-11',
  'phy-sub-2-8',
  'phy-sub-3-5',
  'phy-sub-4-2',
  'phy-sub-4-8',
  'phy-sub-7-6',
  'phy-sub-9-3',
  'phy-sub-9-4',
  'phy-sub-9-5',
  'phy-sub-10-2',
  'phy-sub-12-2',
  'phy-sub-14-4'
]);

function solutionToPoints(sol = '') {
  return String(sol)
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:•|-|\*|\d+\.\s*)/, '').trim())
    .filter((line) => line.length > 0 && !/:$/.test(line));
}

export function getPhysicsRepeatedQuestions(subtopicId) {
  if (!subtopicId) return [];
  const curated = PHYSICS_D_REPEATED_QA[subtopicId] || [];
  const pyqs = !DUPLICATE_DERIVATION_PYQ_SUBTOPICS.has(subtopicId)
    ? (PYQ_DATABASE?.physics || [])
        .filter((q) => q.subtopicId === subtopicId)
        .slice(0, 2)
        .map((q) => ({
          badge: q.year || 'CBSE Past Paper',
          question: q.question,
          points: solutionToPoints(q.solution)
        }))
    : [];

  return [...curated, ...pyqs];
}

export function getSubtopicExamAngle(subtopicId) {
  const raw =
    SUBTOPIC_EXAM_ANGLES[subtopicId] ||
    PSYCHOLOGY_EXAM_ANGLES[subtopicId] ||
    BIOLOGY_EXAM_ANGLES[subtopicId] ||
    MATHS_EXAM_ANGLES[subtopicId] ||
    ENGLISH_EXAM_ANGLES[subtopicId];
  if (!raw) return null;
  return raw.replace(/^(?:Sometimes|Often|Frequently)\s+asked(?:\s+as)?:\s*/i, '');
}

const toCleanChapter = (chapter) => {
  const subchapters = (chapter.subchapters || [])
    .filter((sub) => PHYSICS_D_IMPORTANT_TOPICS[sub.id])
    .map((sub) => ({
      ...sub,
      isImportant: true,
      examTag: PHYSICS_D_IMPORTANT_TOPICS[sub.id]
    }));

  return {
    ...chapter,
    subchapters,
    tag: `${subchapters.length} important topics • PYQ & repeated`
  };
};

export const CLEAN_PHYSICS_VOL1_CHAPTERS = PHYSICS_CHAPTERS.map(toCleanChapter);
export const CLEAN_PHYSICS_VOL2_CHAPTERS = PHYSICS_CHAPTERS_VOL2.map(toCleanChapter);

export const CLEAN_PHYSICS_CHAPTERS = [
  ...CLEAN_PHYSICS_VOL1_CHAPTERS,
  ...CLEAN_PHYSICS_VOL2_CHAPTERS
];

export const CLEAN_PHYSICS_SYLLABUS = {
  id: 'physics',
  name: 'Physics',
  code: '042',
  accentColor: '#5B7B9A',
  description: 'Important & repeated board questions only (PYQs 2015–2025, revision-note stars, sample paper)',
  volumes: [
    {
      id: 'phy-vol-1',
      title: 'NCERT Physics Volume 1',
      subtitle: 'Electrostatics, Current, Magnetism, EMI, AC & EM Waves (Ch 1–8 • Important only)',
      chapters: CLEAN_PHYSICS_VOL1_CHAPTERS
    },
    {
      id: 'phy-vol-2',
      title: 'NCERT Physics Volume 2',
      subtitle: 'Ray Optics, Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors (Ch 9–14 • Important only)',
      chapters: CLEAN_PHYSICS_VOL2_CHAPTERS
    }
  ]
};
