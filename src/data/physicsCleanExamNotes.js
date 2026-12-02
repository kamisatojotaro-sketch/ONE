// ============================================================================
// D-VERSION (CLEAN UI) MLL & SSM 2026–27 PHYSICS SYLLABUS (CHAPTERS 1–14)
// ============================================================================
// Curated strictly from:
//   1. CBSE Class XII Physics Minimum Level of Learning (MLL 60%+ Checklist)
//   2. MLL_2026(1).docx (Core Formulas, Graphs & High-Yield Tables)
//   3. KVS ZIET Mysuru Student Support Material (SSM 2026–27) Repeated Board Qs
//
// Condensed from 71 verbose subtopics down to 34 short, exam-focused subtopics
// matching the compact Chemistry D-Version layout. Step-by-step derivations
// are referenced by ID from physicsDerivationsReference.js to keep files small.
// ============================================================================

import { PYQ_DATABASE } from './pyqData.js';
import { PSYCHOLOGY_EXAM_ANGLES } from './psychologyCleanExamNotes.js';
import { BIOLOGY_EXAM_ANGLES } from './biologyCleanExamNotes.js';
import { MATHS_EXAM_ANGLES } from './mathsCleanExamNotes.js';
import { ENGLISH_EXAM_ANGLES } from './englishCleanExamNotes.js';

// ============================================================================
// SUBTLE "OFTEN ASKED AS:" HINTS (Physics D-Mode, Non-D Physics, Chemistry)
// ============================================================================
export const SUBTOPIC_EXAM_ANGLES = {
  // Compact Physics D-Mode (phy-d-sub-*)
  'phy-d-sub-1-1': 'Two charged conducting spheres of radii a and b joined by a wire come to the same potential (qₐ/q_b = a/b), so surface charge density is σₐ/σ_b = b/a.',
  'phy-d-sub-1-2': 'Check |E_axial| : |E_eq| = 2 : 1 (points in opposite direction, 180°); sketch E vs r for a line charge (∝ 1/r) and spherical shell (0 inside, ∝ 1/r² outside).',
  'phy-d-sub-1-3': 'In a non-uniform (uneven) electric field, a dipole feels BOTH a net push/pull force and a turning torque (unless p ∥ E, where τ = 0 but net force ≠ 0).',
  'phy-d-sub-2-1': 'Zero work is needed to slide a charge along a constant-voltage (equipotential) surface; two surfaces never cross because E cannot point two ways at one spot.',
  'phy-d-sub-2-2': 'Distinguish PE of a dipole (−p·E) from PE of two charges in an external field [q₁V(r₁) + q₂V(r₂) + kq₁q₂/r₁₂].',
  'phy-d-sub-2-3': 'When two identical capacitors (one charged to V, one uncharged) are connected in parallel, half the initial energy is lost as heat (U_f : U_i = 1 : 2).',
  'phy-d-sub-3-1': 'Alloys (Manganin, Constantan, Nichrome) have high ρ and negligibly small α, so standard resistors hardly change resistance with temperature.',
  'phy-d-sub-3-2': 'From a V vs I graph of a cell, read EMF E from the V-intercept (I = 0) and internal resistance r from the magnitude of its slope.',
  'phy-d-sub-4-1': 'Increasing galvanometer turns N increases current sensitivity I_s = NAB/k, NOT voltage sensitivity V_s = I_s/R, because coil resistance R scales with N.',
  'phy-d-sub-4-2': 'For proton vs α-particle entering perpendicular B: compare r = mv/(qB) = √(2mK)/(qB) = √(2mV/q)/B carefully for equal v, K, or V.',
  'phy-d-sub-4-3': 'A curved current-carrying wire in uniform B feels the same force F = I(L_eff × B) as the straight chord from its start point to end point.',
  'phy-d-sub-5-1': 'Soft iron (thin hysteresis loop = low heat waste, high μ_r, easy to magnetise/erase) suits electromagnets & transformer cores; steel (keeps magnetism strongly) suits permanent magnets.',
  'phy-d-sub-5-2': 'Net magnetic flux leaving any closed surface is zero (∮ B·dA = 0) because isolated single poles (monopoles — N alone or S alone) do not exist.',
  'phy-d-sub-6-1': 'Pushing a bar magnet faster gives larger induced EMF ε = −dΦ/dt, but total induced charge Δq = ΔΦ/R depends only on flux change, not speed.',
  'phy-d-sub-6-2': 'Inserting a soft-iron core of relative permeability μ_r inside a solenoid multiplies both self-inductance L and mutual inductance M by μ_r.',
  'phy-d-sub-6-3': 'At the instant a switch closes, an inductor offers high back EMF (branch lights later than a resistive branch); in an AC coil, EMF is maximum when plane ∥ B.',
  'phy-d-sub-7-1': 'At frequency f < f_r the series LCR circuit is capacitive (I leads V); at f > f_r it is inductive (V leads I); at f = f_r, Z = R and cos φ = 1.',
  'phy-d-sub-7-2': 'Lower resistance R gives a sharper resonance peak (higher Q = ω₀L/R) and narrower bandwidth for better radio tuning selectivity.',
  'phy-d-sub-7-3': 'Transformers fail on steady DC because constant flux gives dΦ/dt = 0; inserting an iron rod into a series inductor dims an AC bulb as X_L rises.',
  'phy-d-sub-8-1': 'Order EM waves by wavelength (γ < X < UV < Visible < IR < Micro < Radio); propagation direction is along E × B, and E₀/B₀ = c.',
  'phy-d-sub-8-2': 'Given E_y = E₀ sin(kx − ωt), find λ = 2π/k, ν = ω/(2π), B₀ = E₀/c, and write B_z using the right-hand rule (E × B ∥ v).',
  'phy-d-sub-9-1': 'Total internal reflection requires (1) denser → rarer medium and (2) i > i_c; diamonds sparkle (i_c ≈ 24.4°) and 45°–90°–45° prisms replace silvered mirrors.',
  'phy-d-sub-9-2': 'Watch liquid immersion: glass lens (n = 1.5) in water (n = 4/3) has f_w = +4f, whereas in denser liquid (n = 1.65) f becomes negative (diverges).',
  'phy-d-sub-9-3': 'Microscope needs short f_o and short f_e (with f_o < f_e); telescope needs large f_o and wide front lens opening (aperture) to gather more light and maximise zoom f_o/f_e.',
  'phy-d-sub-10-1': 'Steady interference fringes need coherent sources (same frequency & fixed phase step); two ordinary separate bulbs are out-of-sync (incoherent).',
  'phy-d-sub-10-2': 'In YDSE, immersing in water (μ) shrinks β′ = β/μ; angular width θ = λ/d is independent of screen distance D; white light gives a white centre with coloured edges.',
  'phy-d-sub-11-1': 'On V₀ vs ν graph, all metals give parallel lines of slope h/e; larger threshold intercept ν₀ indicates higher work function φ₀ = hν₀.',
  'phy-d-sub-11-2': 'de Broglie ratio trick for proton vs α-particle: for same accelerating V, λ_p : λ_α = 2√2 : 1; for same KE, λ_p : λ_α = 2 : 1.',
  'phy-d-sub-12-1': 'In any Bohr orbit, K = −E and U = 2E (so for n = 2, E = −3.4 eV gives K = +3.4 eV and U = −6.8 eV); r_n ∝ n² so r₁ : r₂ = 1 : 4.',
  'phy-d-sub-12-2': 'Shortest wavelength (series limit) occurs for n₂ = ∞ → n₁ (Balmer limit = 4/R ≈ 364.6 nm; H_α uses 3 → 2).',
  'phy-d-sub-13-1': 'Binding energy per nucleon (BE/A) stays flat around ~8 MeV for 30 < A < 170 because the nuclear force only pulls nearest neighbours (saturation); below r₀ ≈ 0.8 fm it strongly repels.',
  'phy-d-sub-13-2': 'Both splitting heavy atoms (fission of ²³⁵U) and joining light atoms (fusion of ²H) release energy because products land higher up on the BE/A stability curve.',
  'phy-d-sub-14-1': 'Diamond (band gap E_g ≈ 5.4 eV) is an insulator while Si (1.1 eV) and Ge (0.72 eV) are semiconductors; in doped semiconductors, n_e·n_h = n_i² always holds.',
  'phy-d-sub-14-2': 'For 50 Hz AC mains, half-wave rectifier pulses arrive at 50 Hz whereas full-wave rectifier pulses arrive at 100 Hz; a parallel capacitor smooths those wavy pulses (ripples) into flat DC.',

  // Legacy Non-D Physics subtopic angles (preserved for Non-D mode)
  'phy-sub-1-4': 'Sketching field lines inside a conductor or forming closed loops is a standard give-reason trap.',
  'phy-sub-1-6': 'Asked as |E_axial| : |E_eq| = 2 : 1 at r ≫ a, or the 180° angle between the two vectors.',
  'phy-sub-1-7': 'In a non-uniform field, a dipole experiences BOTH a net force and a torque.',
  'phy-sub-1-9': 'Charge q at centre/corner of a cube: flux through whole cube (q/ε₀ or q/8ε₀) vs one face (q/6ε₀ or q/24ε₀).',
  'phy-sub-1-11': 'Graph E vs r for wire (∝ 1/r) vs shell (0 inside, jumps at R, ∝ 1/r² outside).',
  'phy-sub-2-3': 'Equipotential surfaces for uniform field, dipole, and two +ve charges; zero work proof.',
  'phy-sub-2-4': 'Distinguish PE of dipole (−p·E) vs PE of two charges in external field.',
  'phy-sub-2-8': 'Dielectric slab with battery disconnected (Q const, V & U drop by K) vs connected (V const, Q & U rise K×).',
  'phy-sub-3-5': 'Effect on v_d when V doubles (v_d doubles) vs L doubles at constant V (v_d halves).',
  'phy-sub-3-6': 'Sketch ρ vs T for Copper (upward curve), Nichrome (nearly flat), and Silicon (exponential drop).',
  'phy-sub-3-8': 'Read EMF E from V-intercept and internal resistance r from negative slope of V–I graph.',
  'phy-sub-4-2': 'Two concentric perpendicular coils: net field B = √(B₁² + B₂²).',
  'phy-sub-4-6': 'Proton vs α-particle radius ratio for equal v, momentum, or accelerating voltage V.',
  'phy-sub-4-10': 'Why increasing turns N raises I_s without necessarily increasing V_s = I_s/R.',
  'phy-sub-6-2': 'Rapid vs slow magnet entry: larger ε for fast, identical Δq = ΔΦ/R in both.',
  'phy-sub-6-8': 'Soft-iron core inside solenoid multiplies L and M by μ_r.',
  'phy-sub-7-4': 'Inserting iron rod into series inductor dims a bulb as X_L and Z increase.',
  'phy-sub-7-6': 'Sharpness of resonance I vs ω curves for R₁ < R₂; acceptor circuit.',
  'phy-sub-8-3': 'Conduction current in wires equals displacement current ε₀ dΦ_E/dt in capacitor gap.',
  'phy-sub-8-4': 'Find λ = 2π/k, ν = ω/2π, B₀ = E₀/c, and B_z from E_y = E₀ sin(kx − ωt).',
  'phy-sub-9-2': 'Diamond sparkle (i_c ≈ 24.4°) and 45°–90°–45° total-reflecting prisms.',
  'phy-sub-9-3': 'Glass lens (n = 1.5) in water (f_w = +4f) vs n = 1.65 liquid (diverges).',
  'phy-sub-9-5': 'Microscope needs small f_o, f_e; telescope needs large f_o and large aperture.',
  'phy-sub-10-4': 'YDSE in water (β′ = β/μ), slit spacing halved (β doubles), one slit covered (diffraction).',
  'phy-sub-11-3': 'V₀ vs ν parallel lines (slope h/e); larger intercept means larger φ₀.',
  'phy-sub-11-4': 'λ_p : λ_α = 4 : 1 (equal v), 2 : 1 (equal K), 2√2 : 1 (equal V).',
  'phy-sub-12-2': 'In any Bohr orbit, K = −E and U = 2E.',
  'phy-sub-13-2': 'BE/A plateau shows nuclear-force saturation; both fission & fusion climb toward ⁵⁶Fe.',
  'phy-sub-14-3': 'Forward bias narrows depletion & barrier height; reverse bias widens both.',
  'phy-sub-14-4': '50 Hz AC gives 50 Hz ripple in HWR vs 100 Hz ripple in FWR; parallel C filter smooths.',

  // Chemistry D-Mode subtle angles (used by StructuredSectionView)
  'chem-d-sub-1-1': 'Higher K_H means LOWER gas solubility (aquatic species prefer cold water where K_H is smaller).',
  'chem-d-sub-1-2': 'Include Van’t Hoff factor i for ionic solutes: 0.1 M BaCl₂ (i ≈ 3) has higher ΔT_b and π than 0.1 M glucose (i = 1).',
  'chem-d-sub-2-1': 'Λ_m vs √c plot: strong electrolytes extrapolate linearly to Λ°_m; weak electrolytes curve up steeply (use Kohlrausch’s law).',
  'chem-d-sub-3-1': 'Check units of rate constant k (mol^(1−n) L^(n−1) s⁻¹) to deduce reaction order first (s⁻¹ = 1st order, L mol⁻¹ s⁻¹ = 2nd order).',
  'chem-d-sub-5-2': 'Weak F⁻ gives outer-orbital sp³d² paramagnetic [CoF₆]³⁻ (4 unpaired e⁻); strong NH₃ gives inner-orbital d²sp³ diamagnetic [Co(NH₃)₆]³⁺.',
  'chem-d-sub-6-1': 'S_N1 order is 3° > 2° > 1° (racemisation); S_N2 order is 1° > 2° > 3° (Walden inversion); aryl/vinyl halides resist both.',
  'chem-d-sub-8-1': '3-step roadmaps & chemical tests: Tollens’ (aldehyde vs ketone), Fehling’s (aliphatic vs benzaldehyde), Iodoform (CH₃CO– / CH₃CH(OH)–).',
  'chem-d-sub-9-1': 'Gas phase basicity: 3° > 2° > 1° > NH₃; aqueous ethyl: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃; aqueous methyl: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.'
};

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

// ============================================================================
// LEGACY NON-D REPEATED Q&AS (kept for Non-D phy-sub-* subtopics)
// ============================================================================
export const PHYSICS_D_REPEATED_QA = {
  'phy-sub-1-1': [
    {
      badge: 'CBSE Repeated (2M)',
      question: 'Write Coulomb’s law in vector form and state what F₁₂ = −F₂₁ signifies.',
      points: [
        'F₁₂ = (1 / 4πε₀)(q₁q₂ / r₁₂²) r̂₁₂, where r̂₁₂ points from q₂ to q₁.',
        'Since r̂₂₁ = −r̂₁₂, F₁₂ = −F₂₁ — electrostatic forces are equal and opposite central forces obeying Newton’s third law.'
      ]
    }
  ],
  'phy-sub-1-6': [
    {
      badge: 'CBSE 2023, 2020 (2M)',
      question: 'Compare |E_axial| and |E_equatorial| of a short dipole at equal distances r ≫ a.',
      points: [
        '|E_axial| = 2kp/r³ and |E_eq| = kp/r³, giving ratio 2 : 1.',
        'E_axial is along p (−q to +q), whereas E_eq is antiparallel to p (angle 180°).'
      ]
    }
  ],
  'phy-sub-1-9': [
    {
      badge: 'CBSE 2024, 2021 (2M)',
      question: 'A charge q is at the centre of a cube of side a. Find flux through (i) the cube and (ii) each face. What if side doubles?',
      points: [
        'Total flux Φ = q/ε₀; by symmetry through 6 faces, flux per face = q/(6ε₀).',
        'Doubling the side leaves flux unchanged since enclosed charge q is unchanged.'
      ]
    }
  ],
  'phy-sub-2-7': [
    {
      badge: 'CBSE 2024, 2021 (3M)',
      question: 'A charged capacitor is disconnected from the battery and filled with dielectric K. How do Q, C, V, E, and U change?',
      points: [
        'Q stays constant; C′ = KC₀.',
        'V′ = V₀/K, E′ = E₀/K, and U′ = U₀/K.'
      ]
    }
  ],
  'phy-sub-3-6': [
    {
      badge: 'CBSE 2024, 2022 (3M)',
      question: 'Why does ρ increase with T in metals but decrease in semiconductors? Why use Manganin/Constantan for standard resistors?',
      points: [
        'In metals (ρ = m/ne²τ), n is fixed while τ falls with T, so ρ rises; in semiconductors, n rises exponentially, so ρ drops.',
        'Alloys have high ρ and negligible temperature coefficient α.'
      ]
    }
  ],
  'phy-sub-7-5': [
    {
      badge: 'CBSE 2024, 2022 (3M)',
      question: 'State four transformer losses, how each is minimised, and why transformers do not work on DC.',
      points: [
        'Flux leakage (coupled windings on closed core), Copper I²R loss (thick Cu wire), Eddy currents (laminated core), Hysteresis (soft iron).',
        'Steady DC gives constant flux (dΦ/dt = 0), inducing no secondary EMF.'
      ]
    }
  ],
  'phy-sub-11-4': [
    {
      badge: 'CBSE 2024, 2022 (2M)',
      question: 'A proton and an α-particle are accelerated through the same potential V. Find λ_p : λ_α.',
      points: [
        'λ = h / √(2mqV).',
        'With m_α = 4m_p and q_α = 2q_p: λ_p/λ_α = √(4 × 2) = 2√2 : 1.'
      ]
    }
  ],
  'phy-sub-13-1': [
    {
      badge: 'CBSE 2024, 2021 (2M)',
      question: 'Prove that nuclear matter density is independent of mass number A.',
      points: [
        'M ≈ A·m and V = (4/3)π(R₀A¹/³)³ = (4/3)πR₀³A.',
        'ρ = M/V = 3m/(4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³ (A cancels).'
      ]
    }
  ]
};

const DUPLICATE_DERIVATION_PYQ_SUBTOPICS = new Set([
  'phy-sub-1-11', 'phy-sub-2-8', 'phy-sub-3-5', 'phy-sub-4-2', 'phy-sub-4-8',
  'phy-sub-7-6', 'phy-sub-9-3', 'phy-sub-9-4', 'phy-sub-9-5', 'phy-sub-10-2',
  'phy-sub-12-2', 'phy-sub-14-4'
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

// ============================================================================
// COMPACT MLL + SSM 2026–27 SYLLABUS (34 SUBTOPICS ACROSS CHAPTERS 1–14)
// ============================================================================
export const CLEAN_PHYSICS_VOL1_CHAPTERS = [
  // --------------------------------------------------------------------------
  // CHAPTER 1: ELECTRIC CHARGES AND FIELDS (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-1',
    number: 1,
    title: 'Electric Charges and Fields',
    description:
      'MLL & SSM: Quantisation, Coulomb vector law, field lines, dipole torque, electric flux, Gauss theorem (wire, sheet, shell) & cube flux problems.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • Formulas, 5 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-1-1',
        title: '1.1 MLL Core Concepts, Formulas & Diagrams',
        isImportant: true,
        examTag: 'Quantisation, Coulomb Vector Form, Dipole Torque & Gauss Theorem',
        sections: [
          {
            id: 'phy-d-sec-1-1-1',
            title: 'MLL Core Principles, Laws & Key Formulas (Ch 1)',
            explanation: 'Essential Ch 1 MLL concepts: quantisation, Coulomb’s law, electric field lines, dipole equilibrium, flux & Gauss’s theorem.',
            diagramId: 'dipole-fields',
            theoryPoints: [
              '<strong>Quantisation (Fixed Packets) &amp; Conservation:</strong> Electric charge always comes in whole steps of $e = 1.6 \\times 10^{-19}\\text{ C}$ ($q = \\pm ne$, never fractional like $0.5e$); total charge in an isolated system never changes.',
              '<strong>Coulomb’s Law &amp; Medium Effect:</strong> $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}$, with $\\vec{F}_{12} = -\\vec{F}_{21}$ (equal &amp; opposite pull/push). Placing an insulator (dielectric of constant $K$) between charges weakens force $K$ times: $F_{\\text{med}} = F_{\\text{vac}}/K$.',
              '<strong>Electric Field Lines:</strong> Start at $+q$ and end at $-q$ (never form closed loops); arrow tangent shows push direction on $+1\\text{ C}$; lines never cross; zero field inside a metal conductor.',
              '<strong>Dipole in Uniform Field $\\vec{E}$:</strong> Equal and opposite pushes cancel (net force $= 0$), leaving only a turning twist (torque) $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ ($\\tau = pE\\sin\\theta$). Stable at $\\theta = 0^\\circ$ ($U = -pE$); unstable at $\\theta = 180^\\circ$ ($U = +pE$).',
              '<strong>Electric Flux &amp; Gauss’s Law:</strong> Flux counts field lines passing through area $A$: $\\Phi_E = EA\\cos\\theta$ (SI: $\\text{N m}^2\\text{ C}^{-1}$ or $\\text{V m}$). Total outward flux from any closed box depends only on enclosed charge: $\\Phi = q_{\\text{in}}/\\varepsilon_0$.'
            ],
            keyFormulas: [
              {
                name: "Coulomb's Law & Vector Form",
                formula: '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}^2}\\hat{r}_{12} = -\\vec{F}_{21}',
                description: 'k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²; F_med = F_vac / K.',
                variables: [
                  { sym: 'q₁, q₂', desc: 'Magnitudes of the two electric point charges (Coulombs)' },
                  { sym: 'r_12', desc: 'Distance separating the two charges (direction vector r_12 from q₁ to q₂)' },
                  { sym: 'ε₀', desc: 'Permittivity of free space (8.85 × 10⁻¹² C² N⁻¹ m⁻²)' },
                  { sym: 'K', desc: 'Dielectric constant of medium (reduces force: F_med = F_vac / K)' }
                ]
              },
              {
                name: 'Electric Dipole Field (Axial vs Equatorial, r ≫ a)',
                formula: 'E_{\\text{ax}} = \\frac{2kp}{r^3} \\;(\\parallel \\vec{p}), \\qquad E_{\\text{eq}} = \\frac{kp}{r^3} \\;(-\\vec{p})',
                description: 'Dipole moment p = q(2a) from −q to +q (unit: C·m); E_ax : E_eq = 2 : 1.',
                variables: [
                  { sym: 'p', desc: 'Electric dipole moment = q × 2a (directed from −q to +q)' },
                  { sym: 'r', desc: 'Distance from centre of dipole to observation point (for r ≫ a)' },
                  { sym: 'E_ax', desc: 'Field on the line joining charges (points in same direction as p)' },
                  { sym: 'E_eq', desc: 'Field on perpendicular bisector (half of E_ax, points opposite to p)' }
                ]
              },
              {
                name: 'Torque & Gauss Theorem',
                formula: '\\tau = pE\\sin\\theta, \\qquad \\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}',
                description: 'ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²; dipole inside closed surface gives Φ = 0.',
                variables: [
                  { sym: 'τ', desc: 'Turning torque twisting the dipole in uniform field E' },
                  { sym: 'θ', desc: 'Angle between dipole moment p and electric field E' },
                  { sym: 'Φ_E', desc: 'Total electric flux (field lines) crossing the closed Gaussian surface' },
                  { sym: 'q_enclosed', desc: 'Net total electric charge trapped inside the closed surface' }
                ]
              },
              {
                name: 'Gauss Applications (Wire, Sheet, Spherical Shell)',
                formula: 'E_{\\text{wire}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\qquad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\qquad E_{\\text{shell}} = \\begin{cases} 0 & r < R \\\\ \\frac{Q}{4\\pi\\varepsilon_0 r^2} & r \\ge R \\end{cases}',
                description: 'Plane sheet field is independent of distance r; inside shell E = 0.',
                variables: [
                  { sym: 'λ', desc: 'Linear charge density = charge per unit length (C/m) of wire' },
                  { sym: 'σ', desc: 'Surface charge density = charge per unit area (C/m²) of sheet' },
                  { sym: 'r', desc: 'Perpendicular/radial distance from wire or centre of spherical shell' },
                  { sym: 'Q, R', desc: 'Total charge on spherical shell and its radius (E = 0 everywhere inside)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-1-2',
        title: '1.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: '5 MLL Derivations: Dipole Axial/Equatorial, Torque & Gauss Laws',
        sections: [
          {
            id: 'phy-d-sec-1-2-1',
            title: 'Ch 1 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 1.',
            theoryPoints: [],
            derivationIds: ['drv-1-1', 'drv-1-2', 'drv-1-3', 'drv-1-5', 'drv-1-6']
          }
        ]
      },
      {
        id: 'phy-d-sub-1-3',
        title: '1.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Cube Flux, Connected Spheres Ratio, Field Lines & Dipole Twist',
        sections: [
          {
            id: 'phy-d-sec-1-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 1)',
            explanation: 'Highest-frequency Ch 1 short & long conceptual board questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Write Coulomb’s law in vector form. How does the force change if the dielectric constant K of the medium increases?',
                points: [
                  'Force on $q_1$ due to $q_2$ is $\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}^2}\\hat{r}_{12} = -\\vec{F}_{21}$, confirming Newton’s third law for central forces.',
                  'With dielectric $K$ filling the space, force drops $K$ times: $F_{\\text{med}} = F_{\\text{vac}}/K$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Why can two electric field lines never cross? What is the net flux through a closed surface enclosing an electric dipole?',
                points: [
                  'If two field lines intersected, two tangents could be drawn at that point, giving $\\vec{E}$ two directions simultaneously — impossible.',
                  'Net charge of an electric dipole is $+q + (-q) = 0$, so by Gauss’s law $\\Phi = q_{\\text{in}}/\\varepsilon_0 = 0$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'A point charge $q$ is placed at (i) the centre of a cube and (ii) one corner of the cube. Find the flux through one face and state what happens if the cube’s side is doubled.',
                points: [
                  'Centre: total flux $= q/\\varepsilon_0$; shared equally across 6 faces $\\Rightarrow \\Phi_{\\text{face}} = q/(6\\varepsilon_0)$.',
                  'Corner: 8 cubes share the corner (total flux per cube $= q/8\\varepsilon_0$), passing through only the 3 non-adjacent faces $\\Rightarrow \\Phi_{\\text{face}} = q/(24\\varepsilon_0)$ (zero through the 3 faces touching the corner).',
                  'Doubling the cube’s size leaves flux unchanged because Gauss flux depends only on $q_{\\text{in}}$, not surface size.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Two charged conducting spheres of radii $a$ and $b$ are connected by a wire. Find the ratio of their surface charge densities $\\sigma_a : \\sigma_b$.',
                points: [
                  'Connected conductors reach equal potential: $V_a = V_b \\Rightarrow \\frac{kq_a}{a} = \\frac{kq_b}{b} \\Rightarrow \\frac{q_a}{q_b} = \\frac{a}{b}$.',
                  'Since $\\sigma = q/(4\\pi r^2)$, $\\frac{\\sigma_a}{\\sigma_b} = \\frac{q_a}{q_b}\\cdot\\frac{b^2}{a^2} = \\frac{b}{a}$ (sharper radius holds higher $\\sigma$).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 2: ELECTROSTATIC POTENTIAL AND CAPACITANCE (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-2',
    number: 2,
    title: 'Electrostatic Potential and Capacitance',
    description:
      'MLL & SSM: Potential gradient E = −dV/dr, equipotential surfaces, dipole PE, parallel-plate capacitor with dielectric, Battery Connected vs Disconnected table.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • Dielectric Table, 5 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-2-1',
        title: '2.1 MLL Core Concepts, Formulas & Dielectric Table',
        isImportant: true,
        examTag: 'Equipotential Surfaces, C Formulas & Battery Disconnected vs Connected Table',
        sections: [
          {
            id: 'phy-d-sec-2-1-1',
            title: 'MLL Core Principles, Key Formulas & Dielectric Comparison (Ch 2)',
            explanation: 'Essential Ch 2 MLL points, capacitor equations, and battery-connected vs disconnected dielectric table.',
            diagramId: 'equipotential-surfaces',
            theoryPoints: [
              '<strong>Electric Potential ($V$) &amp; Gradient:</strong> $V = W_{\\text{ext}}/q$ is work done per unit $+1\\text{ C}$ brought slowly from $\\infty$ (unit: Volt or $\\text{J C}^{-1}$). $\\vec{E} = -dV/dr$ means field points toward falling voltage.',
              '<strong>Dipole Potential:</strong> $V(r,\\theta) = \\frac{kp\\cos\\theta}{r^2}$ ($r \\gg a$). On axial line ($\\theta = 0^\\circ$), $V = kp/r^2$; along the middle perpendicular plane ($\\theta = 90^\\circ$, equator), $V = 0$ even though $E \\ne 0$.',
              '<strong>Equipotential Surfaces (Constant-Voltage Surfaces — 4 Properties):</strong> (i) Voltage $V$ is same at every point, (ii) zero work to move a charge on it, (iii) $\\vec{E}$ always hits the surface at $90^\\circ$, and (iv) two surfaces never cross.',
              '<strong>Capacitor &amp; Insulating (Dielectric) Slab:</strong> Air plate $C_0 = \\varepsilon_0 A/d$; completely filled with dielectric $K$: $C = K C_0$ (stores $K\\times$ more charge per volt); slab of thickness $t$: $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$.',
              '<strong>Energy &amp; Combinations:</strong> $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$; energy density $u = \\frac{1}{2}\\varepsilon_0 E^2$. Series: $1/C_s = \\sum 1/C_i$; Parallel: $C_p = \\sum C_i$.'
            ],
            comparisonTables: [
              {
                title: 'Effect of Dielectric Slab (K) on a Charged Parallel-Plate Capacitor (MLL Table)',
                headers: ['Parameter', 'Battery Disconnected (Q constant)', 'Battery Connected (V constant)'],
                rows: [
                  ['Charge (Q)', 'Q = Q₀ (Remains same)', 'Q = K Q₀ (Increases K times)'],
                  ['Potential (V)', 'V = V₀ / K (Decreases K times)', 'V = V₀ (Remains same)'],
                  ['Electric Field (E)', 'E = E₀ / K (Decreases K times)', 'E = E₀ (Remains same)'],
                  ['Capacitance (C)', 'C = K C₀ (Increases K times)', 'C = K C₀ (Increases K times)'],
                  ['Energy Stored (U)', 'U = U₀ / K (Decreases)', 'U = K U₀ (Increases K times)']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Potential, Field Gradient & Dipole Potential',
                formula: 'V = \\frac{kq}{r}, \\qquad E = -\\frac{dV}{dr}, \\qquad V_{\\text{dipole}} = \\frac{kp\\cos\\theta}{r^2}',
                description: 'V varies as 1/r while E varies as 1/r² for a point charge.',
                variables: [
                  { sym: 'V', desc: 'Electric potential (work done per unit test charge, in Volts)' },
                  { sym: 'E', desc: 'Electric field (equals minus the slope/steepness dV/dr of potential)' },
                  { sym: 'V_dipole', desc: 'Potential at distance r and angle θ from dipole axis (varies as 1/r²)' }
                ]
              },
              {
                name: 'Potential Energy (2 Charges & Dipole)',
                formula: 'U_{\\text{sys}} = \\frac{kq_1 q_2}{r}, \\qquad U_{\\text{dipole}} = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta',
                description: 'Stable at θ = 0° (U = −pE); Unstable at θ = 180° (U = +pE); U = 0 at θ = 90°.',
                variables: [
                  { sym: 'U_sys', desc: 'Electrostatic potential energy stored by the pair q₁ and q₂ at spacing r' },
                  { sym: 'U_dipole', desc: 'Orientation energy of dipole p in external field E (−pE cos θ)' },
                  { sym: 'θ', desc: 'Angle between p and E (0° = most stable; 180° = most unstable)' }
                ]
              },
              {
                name: 'Parallel-Plate Capacitor (Air, Full & Partial Dielectric)',
                formula: 'C_0 = \\frac{\\varepsilon_0 A}{d}, \\qquad C_{\\text{slab}} = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\qquad U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}',
                description: 'Isolated sphere capacitance: C = 4πε₀R.',
                variables: [
                  { sym: 'C₀', desc: 'Air-filled capacitance (A = plate area, d = spacing between plates)' },
                  { sym: 'C_slab', desc: 'New capacitance after inserting a dielectric slab of thickness t' },
                  { sym: 'K', desc: 'Dielectric constant of inserted material (full slab multiplies C₀ by K)' },
                  { sym: 'U', desc: 'Electrostatic energy stored between plates (Q = charge, V = voltage)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-2-2',
        title: '2.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: '5 MLL Derivations: V(r), Dipole V, PE, Capacitor Slab & Energy',
        sections: [
          {
            id: 'phy-d-sec-2-2-1',
            title: 'Ch 2 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 2.',
            theoryPoints: [],
            derivationIds: ['drv-2-1', 'drv-2-2', 'drv-2-4', 'drv-2-5', 'drv-2-7']
          }
        ]
      },
      {
        id: 'phy-d-sub-2-3',
        title: '2.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Equipotential Work, Battery Disconnect/Connect & Capacitor Energy Loss',
        sections: [
          {
            id: 'phy-d-sec-2-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 2)',
            explanation: 'Highest-frequency Ch 2 conceptual & short numerical questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Why is electrostatic potential zero at every point on the equatorial plane of a dipole, yet electric field there is non-zero?',
                points: [
                  'Any equatorial point is equidistant from $+q$ and $-q$, so scalar potentials $+kq/r$ and $-kq/r$ add up to zero.',
                  'Electric field is $\\vec{E} = -\\nabla V$: $V$ varies rapidly across the plane, giving $E_{\\text{eq}} = kp/r^3 \\ne 0$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'What is the work done in moving a charge $q$ around a circle of radius $r$ centred at charge $Q$? Draw equipotential surfaces for (i) a point charge $+q$ and (ii) a uniform field.',
                points: [
                  'Every point on the circle is at the same potential $V = kQ/r$ ($\\Delta V = 0$), so work done $W = q\\Delta V = 0$.',
                  'Point charge $+q$: concentric spheres centred at $+q$ with increasing spacing outward ($r$ grows as $E \\propto 1/r^2$ drops). Uniform field: equidistant parallel planes $\\perp \\vec{E}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'A parallel-plate capacitor is charged by a battery. How do $C, Q, V, E$, and $U$ change if a dielectric slab ($K$) is inserted with the battery (a) connected and (b) disconnected?',
                points: [
                  '(a) Battery connected: $V = V_0$ and $E = E_0$ stay constant; $C = KC_0$, $Q = KQ_0$, and energy $U = KU_0$ all increase $K$ times.',
                  '(b) Battery disconnected: $Q = Q_0$ stays constant; $C = KC_0$, while $V = V_0/K$, $E = E_0/K$, and energy $U = U_0/K$ drop $K$ times.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A capacitor $C$ charged to potential $V$ is disconnected and connected in parallel to an identical uncharged capacitor $C$. Find the ratio of final to initial stored energy ($U_f : U_i$).',
                points: [
                  'Initial energy $U_i = \\frac{1}{2}CV^2$. On sharing equal charges, common potential $V_c = \\frac{CV}{C+C} = V/2$.',
                  'Total final energy $U_f = \\frac{1}{2}(2C)(V/2)^2 = \\frac{1}{4}CV^2 \\implies U_f : U_i = 1 : 2$ (half is lost as heat/radiation).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 3: CURRENT ELECTRICITY (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-3',
    number: 3,
    title: 'Current Electricity',
    description:
      'MLL & SSM: Drift velocity, I = neAv_d, vector Ohm’s law, ρ vs T graphs (Cu, Nichrome, Si, GaAs), cells in series/parallel, Kirchhoff’s laws & Wheatstone bridge.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • ρ–T Graphs, 3 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-3-1',
        title: '3.1 MLL Concepts, Formulas & Temperature Graphs',
        isImportant: true,
        examTag: 'Drift Velocity, Alloys, ρ–T Graphs, Kirchhoff & Wheatstone Bridge',
        sections: [
          {
            id: 'phy-d-sec-3-1-1',
            title: 'MLL Core Principles, Graphs & Key Formulas (Ch 3)',
            explanation: 'Core Ch 3 MLL formulas, temperature dependence of resistivity, cells, and circuit laws.',
            diagramId: 'wheatstone-bridge',
            theoryPoints: [
              '<strong>Drift Velocity ($v_d$) &amp; Relaxation Time ($\\tau$):</strong> $v_d$ is the slow average speed electrons drift toward the $+$ end ($v_d = eE\\tau/m = e\\tau V/(ml)$, independent of wire thickness). $\\tau$ is average time between electron bumps; heating makes electrons collide faster, so $\\tau$ drops.',
              '<strong>Mobility ($\\mu$) &amp; Standard Resistors:</strong> Mobility $\\mu = v_d/E = e\\tau/m$ (how easily carriers move per unit field). Alloys like <strong>Manganin, Constantan &amp; Nichrome</strong> are used for standard resistors because heating barely changes their resistance ($\\alpha \\approx 0$).',
              '<strong>How Temperature Changes Resistivity ($\\rho$):</strong> In <strong>metals (Cu)</strong>, $\\tau$ falls on heating so $\\rho$ rises. In <strong>semiconductors (Si/Ge)</strong>, heating frees far more charge carriers ($n$ jumps), so $\\rho$ drops sharply.',
              '<strong>Cell EMF &amp; Terminal Voltage:</strong> $E$ is open-circuit battery voltage ($I = 0$). While supplying current (discharging), $V = E - Ir$ ($V < E$); while recharging, $V = E + Ir$ ($V > E$).',
              '<strong>Kirchhoff’s Rules:</strong> Junction rule (total current in $=$ out, conservation of charge); Loop rule (voltage rises $-$ drops $= 0$ around any closed loop, conservation of energy). Balanced Wheatstone bridge ($I_g = 0$): $P/Q = R/S$.'
            ],
            comparisonTables: [
              {
                title: 'Temperature Dependence of Resistivity (ρ vs T) — MLL Graph Summary',
                headers: ['Material Type', 'Example', 'ρ vs T Behaviour & Physics Reason'],
                rows: [
                  ['Pure Metal', 'Copper (Cu)', 'ρ increases non-linearly at low T, linearly near room T (collisions rise → τ drops).'],
                  ['Resistor Alloy', 'Nichrome / Manganin', 'High initial ρ₀; nearly flat straight line (α ≈ 0 → negligible R change with T).'],
                  ['Semiconductor', 'Silicon / Carbon', 'ρ decreases exponentially with rising T (number density n rises sharply).']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Drift Velocity, Current & Mobility',
                formula: 'v_d = \\frac{eE\\tau}{m} = \\mu E, \\qquad I = n e A v_d, \\qquad \\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}',
                description: 'n = free electron number density, A = cross-section area.',
                variables: [
                  { sym: 'v_d', desc: 'Average drift speed of free electrons opposite to electric field E' },
                  { sym: 'τ', desc: 'Relaxation time (average time between two electron-ion collisions)' },
                  { sym: 'n, A', desc: 'Free electron density per m³ and wire cross-sectional area' },
                  { sym: 'μ', desc: 'Electron mobility = drift speed gained per unit electric field (v_d / E)' }
                ]
              },
              {
                name: "Microscopic Ohm's Law & Resistivity",
                formula: '\\vec{J} = \\sigma \\vec{E}, \\qquad \\rho = \\frac{m}{n e^2 \\tau} = \\frac{1}{\\sigma}, \\qquad R_T = R_0(1 + \\alpha\\Delta T)',
                description: 'Resistivity depends on material & temperature, not length or area.',
                variables: [
                  { sym: 'J', desc: 'Current density = current flowing per unit cross-section area (I / A)' },
                  { sym: 'σ, ρ', desc: 'Electrical conductivity (σ) and resistivity (ρ = 1/σ, material property)' },
                  { sym: 'R_T, R₀', desc: 'Resistance at temperature T and reference temperature T₀' },
                  { sym: 'α', desc: 'Temperature coefficient of resistance (positive for metals)' }
                ]
              },
              {
                name: 'Cells (Series, Parallel) & Wheatstone Bridge',
                formula: 'V = E - Ir, \\quad E_{\\text{eq,ser}} = E_1 + E_2, \\quad \\frac{E_{\\text{eq}}}{r_{\\text{eq}}} = \\frac{E_1}{r_1} + \\frac{E_2}{r_2}, \\quad \\frac{P}{Q} = \\frac{R}{S}',
                description: 'Parallel r_eq = r₁r₂/(r₁ + r₂); balanced bridge has zero galvanometer current.',
                variables: [
                  { sym: 'E, r', desc: 'Cell EMF (max open-circuit voltage) and its internal resistance' },
                  { sym: 'V', desc: 'Terminal voltage across external circuit while drawing current I' },
                  { sym: 'E_eq, r_eq', desc: 'Combined equivalent EMF and internal resistance of connected cells' },
                  { sym: 'P, Q, R, S', desc: 'Four bridge arm resistances (zero galvanometer current when P/Q = R/S)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-3-2',
        title: '3.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: '3 MLL Derivations + SSM Qs on Drift Speed, ρ–T & Cells',
        sections: [
          {
            id: 'phy-d-sec-3-2-1',
            title: 'Ch 3 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 3.',
            theoryPoints: [],
            derivationIds: ['drv-3-1', 'drv-3-3', 'drv-3-4'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A potential difference $V$ is applied across a copper wire of length $l$ and diameter $D$. How does drift velocity $v_d$ change if (i) $V$ is doubled and (ii) $l$ is doubled at constant $V$?',
                points: [
                  '$v_d = \\frac{e\\tau}{m}\\cdot\\frac{V}{l}$ (since $E = V/l$).',
                  '(i) Doubling $V$ doubles $v_d$; (ii) doubling $l$ at constant $V$ halves $v_d$ (note $v_d$ is independent of diameter $D$).'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'Why does resistivity of metals increase with temperature whereas that of semiconductors decreases? Why are alloys used for standard resistance coils?',
                points: [
                  'From $\\rho = m/(ne^2\\tau)$: in metals $n$ is nearly fixed and $\\tau$ falls at higher $T$, so $\\rho$ increases; in semiconductors $n$ grows exponentially with $T$, overriding $\\tau$, so $\\rho$ drops.',
                  'Alloys (Manganin, Constantan) have high resistivity and extremely low temperature coefficient $\\alpha$, keeping resistance stable.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'When is terminal potential difference $V$ of a cell greater than its EMF $E$? How do you read $E$ and internal resistance $r$ from a $V$ vs $I$ graph?',
                points: [
                  'During charging (external charger drives current into the positive terminal), $V = E + Ir > E$.',
                  'On a $V = E - Ir$ plot: $V$-intercept (at $I = 0$) gives EMF $E$, and magnitude of the negative slope gives internal resistance $r$.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 4: MOVING CHARGES AND MAGNETISM (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-4',
    number: 4,
    title: 'Moving Charges and Magnetism',
    description:
      'MLL & SSM: Biot–Savart law, circular loop axis, Ampere’s law & solenoid, Lorentz force, circular motion, parallel wires & 1 A, MCG & Ammeter/Voltmeter conversion.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • Galvanometer, 7 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-4-1',
        title: '4.1 MLL Core Concepts, Formulas & Galvanometer Conversion',
        isImportant: true,
        examTag: 'Lorentz Force, Biot–Savart, Solenoid, Parallel Wires & G → A / V',
        sections: [
          {
            id: 'phy-d-sec-4-1-1',
            title: 'MLL Core Principles, Laws & Key Formulas (Ch 4)',
            explanation: 'Essential Ch 4 MLL laws, formulas, sensitivities & galvanometer conversion.',
            diagramId: 'galvanometer-conversion',
            theoryPoints: [
              '<strong>Biot–Savart Law &amp; Loops:</strong> $d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}$. At loop centre, $B = \\mu_0 I/(2a)$; on loop axis, $B = \\frac{\\mu_0 I a^2}{2(a^2+x^2)^{3/2}}$.',
              '<strong>Ampere’s Circuital Law &amp; Solenoid:</strong> $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$. Straight wire: $B = \\mu_0 I/(2\\pi r)$; inside a long coil (solenoid): $B = \\mu_0 n I$ ($n =$ turns per metre $= N/l$).',
              '<strong>Lorentz Magnetic Force ($\\vec{F}_B = q(\\vec{v}\\times\\vec{B})$):</strong> Sideways push always $\\perp \\vec{v}$, so it does <strong>zero work</strong> (kinetic energy &amp; speed never change). At $90^\\circ$, particle goes in a circle ($r = mv/qB$, period $T = 2\\pi m/qB$ same for slow or fast particles).',
              '<strong>Parallel Wires &amp; Definition of 1 Ampere:</strong> Same-way currents attract; opposite currents repel with force/length $f = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$. $1\\text{ A}$ produces $2\\times 10^{-7}\\text{ N/m}$ at $1\\text{ m}$ apart in vacuum.',
              '<strong>Moving Coil Galvanometer (MCG):</strong> Curved magnet poles make a <strong>radial field</strong> (coil stays aligned with $B$, giving even scale $\\tau = NIAB$). Convert to <strong>Ammeter</strong> with tiny parallel bypass wire (<strong>shunt</strong> $S \\ll G$); to <strong>Voltmeter</strong> with large series resistor $R \\gg G$.'
            ],
            keyFormulas: [
              {
                name: 'Biot–Savart Law, Loop & Solenoid',
                formula: 'B_{\\text{axis}} = \\frac{\\mu_0 I a^2}{2(a^2 + x^2)^{3/2}}, \\qquad B_{\\text{solenoid}} = \\mu_0 n I, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}',
                description: 'At coil centre (x = 0): B = μ₀I / (2a); semicircle gives μ₀I / (4a).',
                variables: [
                  { sym: 'B_axis', desc: 'Magnetic field on axis at distance x from centre of circular coil of radius a' },
                  { sym: 'I, a', desc: 'Current in circular loop (A) and radius of the circular loop (m)' },
                  { sym: 'n', desc: 'Number of solenoid turns per unit length (n = N / L)' },
                  { sym: 'I_enc', desc: 'Net electric current passing through the Amperian loop' }
                ]
              },
              {
                name: 'Lorentz Force, Circular Radius & Parallel Conductors',
                formula: 'r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\qquad F = IlB\\sin\\theta, \\qquad \\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
                description: 'Time period T = 2πm / (qB) and frequency f = qB / (2πm) are independent of v.',
                variables: [
                  { sym: 'r', desc: 'Radius of circular path bent by perpendicular magnetic field B' },
                  { sym: 'q, m, v, K', desc: 'Particle charge, mass, speed, and kinetic energy (½mv²)' },
                  { sym: 'F, l', desc: 'Magnetic force on wire length l carrying current I at angle θ to B' },
                  { sym: 'I₁, I₂, d', desc: 'Parallel currents separated by distance d (same direction attracts)' }
                ]
              },
              {
                name: 'Torque, Sensitivities & Galvanometer Conversion',
                formula: 'I_s = \\frac{NAB}{k}, \\quad V_s = \\frac{NAB}{kR}, \\quad S = \\frac{I_g G}{I - I_g} \\;(\\text{parallel}), \\quad R = \\frac{V}{I_g} - G \\;(\\text{series})',
                description: 'Torque on loop τ = NIAB sin θ (θ = angle between area normal and B).',
                variables: [
                  { sym: 'N, A, B', desc: 'Coil turns, loop area, and radial magnetic field strength' },
                  { sym: 'k', desc: 'Torsional restoring constant of spring (torque per radian twist)' },
                  { sym: 'I_s, V_s', desc: 'Current sensitivity (div/A) and voltage sensitivity (div/V)' },
                  { sym: 'S, R, I_g, G', desc: 'Low shunt S (for ammeter), high series R (for voltmeter), coil current I_g, coil resistance G' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-4-2',
        title: '4.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: '7 MLL Derivations: Loop Axis, Solenoid, Charge Motion, Parallel Wires & MCG',
        sections: [
          {
            id: 'phy-d-sec-4-2-1',
            title: 'Ch 4 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 4.',
            theoryPoints: [],
            derivationIds: ['drv-4-2', 'drv-4-4', 'drv-4-5b', 'drv-4-6', 'drv-4-7', 'drv-4-8', 'drv-4-9']
          }
        ]
      },
      {
        id: 'phy-d-sub-4-3',
        title: '4.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Radial Field, Zero-Work Proof, Proton/Alpha Ratios & Null Field',
        sections: [
          {
            id: 'phy-d-sec-4-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 4)',
            explanation: 'Highest-frequency Ch 4 conceptual & numerical board questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Show mathematically that a moving charge’s kinetic energy remains constant in a uniform magnetic field even though its linear momentum changes continuously.',
                points: [
                  'Magnetic force $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ is perpendicular to velocity $\\vec{v}$, so instantaneous power $P = \\vec{F}\\cdot\\vec{v} = 0$.',
                  'By the work-energy theorem, $\\Delta K = W = 0$ ($|v|$ stays constant), while continuous perpendicular force deflects $\\vec{v}$ and changes momentum $\\vec{p} = m\\vec{v}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'A proton and an $\\alpha$-particle having the same kinetic energy $K$ enter a perpendicular magnetic field $B$. Find the ratio of their radii $r_p : r_\\alpha$. What if both were accelerated through the same $V$?',
                points: [
                  'Equal $K$: $r = \\frac{\\sqrt{2mK}}{qB}$. Using $m_\\alpha = 4m_p, q_\\alpha = 2q_p$: $\\frac{r_p}{r_\\alpha} = \\frac{\\sqrt{m_p}/q_p}{\\sqrt{4m_p}/(2q_p)} = 1 : 1$.',
                  'Equal $V$ ($K = qV$): $r = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}} \\implies \\frac{r_p}{r_\\alpha} = \\sqrt{\\frac{m_p/q_p}{4m_p/(2q_p)}} = 1 : \\sqrt{2}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'State the role of radial magnetic field and soft-iron core in an MCG. Why does connecting an ammeter in parallel damage it?',
                points: [
                  'Radial field keeps the coil plane always $\\parallel \\vec{B}$ ($\\tau = NIAB$), giving a linear scale ($I \\propto \\phi$); soft-iron core strengthens $\\vec{B}$ and bends lines radially.',
                  'An ammeter has very low resistance; wiring it in parallel shorts the resistor and draws massive current, burning out the coil.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Two long parallel wires separated by distance $d$ carry currents $I$ and $3I$ in opposite directions. Locate where the net magnetic field is zero.',
                points: [
                  'For opposite currents, fields oppose outside the two wires and add between them; zero field must lie near the smaller current $I$ at distance $x$ outside it.',
                  'Setting $\\frac{\\mu_0 I}{2\\pi x} = \\frac{\\mu_0 (3I)}{2\\pi(x + d)}$ gives $3x = x + d \\implies x = d/2$ from wire $I$ (away from $3I$).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 5: MAGNETISM AND MATTER (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-5',
    number: 5,
    title: 'Magnetism and Matter',
    description:
      'MLL & SSM: Bar magnet torque & PE, Gauss’s law for magnetism, μ_r = 1 + χ, Curie’s law, Dia vs Para vs Ferro table, soft iron vs steel.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • Dia/Para/Ferro Table, 1 Derivation & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-5-1',
        title: '5.1 MLL Concepts, Formulas & Magnetic Materials Table',
        isImportant: true,
        examTag: 'Dipole Torque/PE, Curie Law & Dia / Para / Ferro Comparison Table',
        sections: [
          {
            id: 'phy-d-sec-5-1-1',
            title: 'MLL Core Principles, Formulas & Material Classification (Ch 5)',
            explanation: 'Essential Ch 5 MLL formulas and Diamagnetic vs Paramagnetic vs Ferromagnetic table.',
            diagramId: 'magnetic-materials',
            theoryPoints: [
              '<strong>Bar Magnet in Uniform $\\vec{B}$:</strong> Turning twist (torque) $\\tau = mB\\sin\\theta$; potential energy $U = -mB\\cos\\theta$ (stable when aligned $\\theta = 0^\\circ$, unstable when flipped $180^\\circ$).',
              '<strong>Gauss’s Law for Magnetism:</strong> $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ — single magnetic poles (monopoles — N alone or S alone) do not exist; magnetic field lines always form closed loops.',
              '<strong>Magnetisation ($I$), Susceptibility ($\\chi$) &amp; Permeability ($\\mu_r$):</strong> $I = m/V$ = magnetism gained per unit volume; $\\chi = I/H$ = how easily a material magnetises; $\\mu_r = 1 + \\chi$ = how well it conducts field lines inside.',
              '<strong>Soft Iron vs Steel (Hysteresis = lagging behind):</strong> <strong>Soft iron</strong> magnetises &amp; resets easily (low coercivity, narrow loop = little AC heat waste → transformer &amp; electromagnet cores); <strong>Steel</strong> stays strongly magnetised (high retentivity &amp; coercivity → permanent magnets).'
            ],
            comparisonTables: [
              {
                title: 'Diamagnetic vs Paramagnetic vs Ferromagnetic Materials (MLL Table)',
                headers: ['Property', 'Diamagnetic', 'Paramagnetic', 'Ferromagnetic'],
                rows: [
                  ['Susceptibility (χ)', 'Small & negative (−1 ≤ χ < 0)', 'Small & positive (0 < χ ≪ 1)', 'Very large & positive (χ ≫ 1)'],
                  ['Relative Permeability (μ_r)', '0 ≤ μ_r < 1', 'μ_r > 1 (slightly > 1)', 'μ_r ≫ 1 (hundreds to thousands)'],
                  ['Effect of Temp (T)', 'Independent of temperature', 'Curie law: χ ∝ 1/T', 'Decreases with T; turns paramagnetic above Curie temp T_c'],
                  ['In Non-Uniform Field', 'Weakly repelled (strong → weak)', 'Weakly attracted (weak → strong)', 'Strongly attracted toward stronger field'],
                  ['Field Lines in Specimen', 'Expelled outward (sparse inside)', 'Slightly concentrated inside', 'Strongly crowded inside (used for magnetic shielding)'],
                  ['Examples', 'Bi, Cu, Au, Si, Water, NaCl, Air', 'Al, Na, K, Cr, Mn, O₂', 'Iron (Fe), Cobalt (Co), Nickel (Ni), Alnico']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Magnetic Dipole Torque & Potential Energy',
                formula: '\\tau = mB\\sin\\theta, \\qquad U = -mB\\cos\\theta, \\qquad W_{\\theta_1 \\to \\theta_2} = mB(\\cos\\theta_1 - \\cos\\theta_2)',
                description: 'Equivalent magnetic moment of a current loop: m = NIA (SI unit: A·m² or J/T).',
                variables: [
                  { sym: 'm', desc: 'Magnetic dipole moment (for coil loop: m = N·I·A)' },
                  { sym: 'B', desc: 'External uniform magnetic field strength (Tesla)' },
                  { sym: 'θ', desc: 'Angle between dipole moment m and magnetic field B' },
                  { sym: 'W', desc: 'External work done in rotating the dipole from angle θ₁ to θ₂' }
                ]
              },
              {
                name: 'Susceptibility, Permeability & Curie Law',
                formula: '\\mu_r = 1 + \\chi, \\qquad \\chi_{\\text{para}} = \\frac{C}{T}, \\qquad \\oint \\vec{B}\\cdot d\\vec{A} = 0',
                description: 'No magnetic monopoles; B_axial = 2 B_equatorial for a short bar magnet.',
                variables: [
                  { sym: 'χ', desc: 'Magnetic susceptibility (measures how easily material magnetises)' },
                  { sym: 'μ_r', desc: 'Relative permeability = 1 + χ (<1 diamagnetic, >1 paramagnetic, ≫1 ferro)' },
                  { sym: 'C, T', desc: 'Curie constant and absolute temperature in Kelvin (T)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-5-2',
        title: '5.2 MLL Derivation & SSM Important Questions',
        isImportant: true,
        examTag: 'Curie Law + SSM Qs: Circle vs Square Loop, Hysteresis & Field Lines',
        sections: [
          {
            id: 'phy-d-sec-5-2-1',
            title: 'Ch 5 MLL Derivation & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivation and high-yield SSM 2026–27 questions for Chapter 5.',
            theoryPoints: [],
            derivationIds: ['drv-5-2'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A wire of fixed length $L$ carrying current $I$ is bent into (i) a circle and (ii) a square. Which has a larger magnetic dipole moment?',
                points: [
                  'Magnetic dipole moment $m = I A$. For fixed perimeter $L$, circle encloses $A_{\\text{circle}} = L^2/(4\\pi) \\approx 0.0796 L^2$.',
                  'Square encloses $A_{\\text{square}} = L^2/16 = 0.0625 L^2$; since $A_{\\text{circle}} > A_{\\text{square}}$, the circular loop has the larger $m$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'Draw magnetic field lines through slabs of (i) a diamagnetic and (ii) a paramagnetic material in a uniform field. Name one material suitable for transformer cores vs permanent magnets.',
                points: [
                  'Diamagnetic ($\\mu_r < 1$): field lines bend away/expel from the interior; Paramagnetic ($\\mu_r > 1$): field lines concentrate slightly inside.',
                  'Transformer core: soft iron (narrow hysteresis loop → minimal heat loss per cycle). Permanent magnet: steel / Alnico (high retentivity and high coercivity).'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'State Gauss’s law for magnetism and its physical significance.',
                points: [
                  'The net magnetic flux through any closed surface is always zero: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$.',
                  'It implies isolated magnetic poles (monopoles) cannot exist — magnetic poles always occur in equal and opposite N–S pairs.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 6: ELECTROMAGNETIC INDUCTION (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-6',
    number: 6,
    title: 'Electromagnetic Induction',
    description:
      'MLL & SSM: Faraday’s laws, Lenz’s law & energy conservation, motional EMF Blv & ½Bωl², self & mutual inductance of solenoids, magnetic energy & AC generator.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • AC Generator, 4 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-6-1',
        title: '6.1 MLL Core Concepts, Formulas & Diagrams',
        isImportant: true,
        examTag: 'Faraday, Lenz, Motional EMF, L & M of Solenoids & AC Generator',
        sections: [
          {
            id: 'phy-d-sec-6-1-1',
            title: 'MLL Core Principles, Laws & Key Formulas (Ch 6)',
            explanation: 'Core Ch 6 MLL definitions, inductance formulas, energy & AC generator.',
            diagramId: 'faraday-lenz',
            theoryPoints: [
              '<strong>Magnetic Flux &amp; Faraday’s Laws:</strong> Flux measures magnetic lines passing through area $A$: $\\Phi_B = BA\\cos\\theta$ (SI: Weber). Induced voltage (EMF) appears only while flux is changing: $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$.',
              '<strong>Lenz’s Law (Energy Conservation):</strong> Induced current always opposes whatever change produced it — the mechanical push you do against this resistance becomes electrical energy.',
              '<strong>Motional EMF:</strong> Straight rod sliding across field $B$: $\\varepsilon = Blv$; rod spinning like a clock hand at $\\omega$ across $B$: $\\varepsilon = \\frac{1}{2}B\\omega l^2$.',
              '<strong>Self &amp; Mutual Induction:</strong> A coil fights changes in its own current ($\\varepsilon = -L\\,dI/dt$) or a neighbour coil’s current ($\\varepsilon_2 = -M\\,dI_1/dt$; unit: Henry). Two coaxial solenoids share equal $M_{12} = M_{21} = \\mu_0\\pi n_1 n_2 l r_1^2$.',
              '<strong>AC Generator:</strong> Spinning a coil in uniform $B$ turns mechanical motion into alternating voltage: $\\varepsilon = NBA\\omega\\sin\\omega t = \\varepsilon_0\\sin\\omega t$.'
            ],
            keyFormulas: [
              {
                name: 'Faraday Law & Total Induced Charge',
                formula: '\\varepsilon = -N\\frac{d\\Phi_B}{dt}, \\qquad |\\Delta q| = \\frac{N|\\Delta\\Phi_B|}{R}',
                description: 'Total induced charge Δq depends only on net flux change and R, NOT on speed.',
                variables: [
                  { sym: 'ε', desc: 'Induced EMF (voltage) generated by changing magnetic flux' },
                  { sym: 'N', desc: 'Number of turns in the coil' },
                  { sym: 'dΦ_B / dt', desc: 'Rate of change of magnetic flux with time' },
                  { sym: 'Δq, R', desc: 'Total induced charge circulated and total circuit resistance' }
                ]
              },
              {
                name: 'Motional EMF & AC Generator',
                formula: '\\varepsilon_{\\text{slide}} = Blv, \\qquad \\varepsilon_{\\text{rot}} = \\frac{1}{2}B\\omega l^2, \\qquad \\varepsilon_{\\text{AC}} = NBA\\omega\\sin\\omega t',
                description: 'Max AC generator EMF ε₀ = NBAω occurs when coil plane is parallel to B.',
                variables: [
                  { sym: 'ε_slide', desc: 'Voltage induced across straight rod of length l moving at speed v across B' },
                  { sym: 'ε_rot', desc: 'Voltage induced between centre and rim of rod rotating at angular speed ω' },
                  { sym: 'N, B, A, ω', desc: 'Coil turns, field strength, area, and rotation speed (rad/s) of AC generator' }
                ]
              },
              {
                name: 'Self & Mutual Inductance and Stored Energy',
                formula: 'L = \\frac{\\mu_0 N^2 A}{l} = \\mu_0 n^2 A l, \\qquad M_{12} = \\mu_0\\pi n_1 n_2 l r_1^2, \\qquad U_B = \\frac{1}{2}LI^2',
                description: 'Magnetic energy density u_B = B² / (2μ₀).',
                variables: [
                  { sym: 'L', desc: 'Self-inductance of solenoid (turns N, length l, area A, n = N/l)' },
                  { sym: 'M_12', desc: 'Mutual inductance between outer solenoid (n₁) and inner coaxial coil (n₂, radius r₁)' },
                  { sym: 'U_B, I', desc: 'Magnetic energy stored in inductor coil carrying steady current I' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-6-2',
        title: '6.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: '4 MLL Derivations: Motional EMF, L & M of Solenoids & AC Generator',
        sections: [
          {
            id: 'phy-d-sec-6-2-1',
            title: 'Ch 6 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 6.',
            theoryPoints: [],
            derivationIds: ['drv-6-1', 'drv-6-2', 'drv-6-3', 'drv-6-4']
          }
        ]
      },
      {
        id: 'phy-d-sub-6-3',
        title: '6.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Falling Magnet, Fast vs Slow Push, Inductance Factors & Generator',
        sections: [
          {
            id: 'phy-d-sec-6-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 6)',
            explanation: 'Highest-frequency Ch 6 conceptual & application questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A bar magnet falls freely through a closed horizontal copper ring. Is its acceleration equal to $g$? Why?',
                points: [
                  'No, acceleration $a < g$ while approaching or leaving the ring.',
                  'By Lenz’s law, induced current opposes the falling magnet (repelling the approaching pole and attracting the receding pole), reducing net downward force.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A bar magnet is pushed (i) rapidly and (ii) slowly into the same closed coil. Compare the induced EMF and total induced charge.',
                points: [
                  'Induced EMF $\\varepsilon = -N\\,d\\Phi/dt$ and current are larger in case (i) because flux changes in less time.',
                  'Total induced charge $\\Delta q = \\frac{N\\Delta\\Phi}{R}$ is identical in both cases since $\\Delta\\Phi$ and $R$ are the same.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'An inductor $L$ with bulb $Q$ and a resistor $R$ with bulb $P$ are connected in parallel to a battery via switch $S$. Which bulb glows earlier on closing $S$, and why?',
                points: [
                  'Bulb $P$ (resistive branch) reaches full brightness almost immediately.',
                  'Bulb $Q$ lags because self-induced back EMF $\\varepsilon = -L\\,dI/dt$ across the inductor opposes the sudden current rise.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'State the principle of an AC generator. At what coil orientation is the induced EMF (i) zero and (ii) maximum?',
                points: [
                  'Principle: Electromagnetic induction — rotating a coil in uniform $\\vec{B}$ varies flux $\\Phi = NBA\\cos\\omega t$, inducing $\\varepsilon = NBA\\omega\\sin\\omega t$.',
                  '(i) $\\varepsilon = 0$ when coil plane is perpendicular to $\\vec{B}$ ($\\omega t = 0^\\circ$, maximum flux); (ii) $\\varepsilon = NBA\\omega$ (max) when coil plane is parallel to $\\vec{B}$ ($\\omega t = 90^\\circ$).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 7: ALTERNATING CURRENT (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-7',
    number: 7,
    title: 'Alternating Current',
    description:
      'MLL & SSM: Pure R/L/C table & phasor diagrams, series LCR impedance & resonance, power factor & wattless current, transformer principle, diagram & 4 losses.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • R/L/C Table, 5 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-7-1',
        title: '7.1 MLL Concepts, Formulas & Pure R/L/C Table',
        isImportant: true,
        examTag: 'Pure R/L/C Comparison Table, LCR Resonance & Transformer Equations',
        sections: [
          {
            id: 'phy-d-sec-7-1-1',
            title: 'MLL Core Principles, Key Formulas & Pure R/L/C Comparison (Ch 7)',
            explanation: 'Essential Ch 7 MLL formulas and Pure R, L, C circuit comparison.',
            diagramId: 'lcr-circuit',
            theoryPoints: [
              '<strong>AC Mean vs RMS (Effective) Values:</strong> $I = I_0\\sin\\omega t$. Full-cycle average $= 0$ ($+$ and $-$ halves cancel); half-cycle average $= 2I_0/\\pi$. Effective heating value (RMS) $I_{\\text{rms}} = I_0/\\sqrt{2} \\approx 0.707\\,I_0$.',
              '<strong>Series LCR Impedance ($Z$ = total opposition) &amp; Resonance:</strong> $Z = \\sqrt{R^2 + (X_L - X_C)^2}$. At resonance ($X_L = X_C$), $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$, $Z$ drops to its lowest ($Z = R$), current peaks, and $\\cos\\phi = 1$.',
              '<strong>AC Power &amp; Wattless Current:</strong> True power $P_{\\text{av}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$ (power factor $\\cos\\phi = R/Z$). In an ideal coil $L$ or capacitor $C$, voltage and current are $90^\\circ$ out of step, so $P = 0$ — current flows with zero heat waste (<strong>wattless current</strong>).',
              '<strong>Transformer:</strong> Steps AC voltage up or down via mutual induction: $V_s/V_p = N_s/N_p = I_p/I_s$. Step-up has more secondary turns ($N_s > N_p$); works only on AC, never DC.'
            ],
            comparisonTables: [
              {
                title: 'Pure Resistive (R) vs Pure Inductive (L) vs Pure Capacitive (C) AC Circuits (MLL Table)',
                headers: ['Property', 'Pure Resistor (R)', 'Pure Inductor (L)', 'Pure Capacitor (C)'],
                rows: [
                  ['Current Equation (V = V₀ sin ωt)', 'I = I₀ sin(ωt),  I₀ = V₀/R', 'I = I₀ sin(ωt − π/2),  I₀ = V₀/X_L', 'I = I₀ sin(ωt + π/2),  I₀ = V₀/X_C'],
                  ['Phase Relationship', 'V and I in same phase (φ = 0)', 'Current LAGS voltage by π/2 (90°)', 'Current LEADS voltage by π/2 (90°)'],
                  ['Opposition & f-Dependence', 'Resistance R (independent of f)', 'X_L = ωL = 2πfL (X_L ∝ f, linear)', 'X_C = 1/(ωC) = 1/(2πfC) (X_C ∝ 1/f)'],
                  ['Average Power Consumed', 'P = V_rms I_rms = I²_rms R', 'P = 0 (cos 90° = 0, wattless)', 'P = 0 (cos 90° = 0, wattless)']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'RMS Value & Reactances',
                formula: 'I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707\\,I_0, \\qquad X_L = \\omega L = 2\\pi f L, \\qquad X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}',
                description: 'Inductor blocks high-frequency AC; capacitor blocks steady DC (f = 0).',
                variables: [
                  { sym: 'I_rms, I₀', desc: 'Effective DC-equivalent (RMS) AC current and peak current amplitude' },
                  { sym: 'X_L', desc: 'Inductive reactance (opposition by inductor L, increases linearly with f)' },
                  { sym: 'X_C', desc: 'Capacitive reactance (opposition by capacitor C, decreases as 1/f)' },
                  { sym: 'ω, f', desc: 'Angular frequency (ω = 2πf) and AC frequency in Hertz' }
                ]
              },
              {
                name: 'Series LCR Impedance, Resonance & Q-Factor',
                formula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
                description: 'Phase tan φ = (X_L − X_C)/R; smaller R gives higher Q (sharper resonance).',
                variables: [
                  { sym: 'Z', desc: 'Total net opposition (impedance in Ω) of series R, L, and C' },
                  { sym: 'ω₀', desc: 'Resonant angular frequency where X_L = X_C and current peaks' },
                  { sym: 'Q', desc: 'Quality factor (sharpness of resonance peak; higher Q = narrower bandwidth)' }
                ]
              },
              {
                name: 'AC Power Factor & Ideal Transformer Ratio',
                formula: 'P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi \\;(\\cos\\phi = \\tfrac{R}{Z}), \\qquad \\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}',
                description: 'Step-up increases voltage and steps down current proportionally.',
                variables: [
                  { sym: 'P', desc: 'Average real power consumed in the AC circuit (Watts)' },
                  { sym: 'cos φ', desc: 'Power factor = R / Z (0 in pure L or C → wattless current)' },
                  { sym: 'V_p, V_s', desc: 'Primary input and secondary output voltages' },
                  { sym: 'N_p, N_s, I_p, I_s', desc: 'Primary/secondary coil turns and currents' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-7-2',
        title: '7.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: '5 MLL Derivations: Pure R/L/C, Series LCR, Resonance/Q, Power & Transformer',
        sections: [
          {
            id: 'phy-d-sec-7-2-1',
            title: 'Ch 7 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 7.',
            theoryPoints: [],
            derivationIds: ['drv-7-2', 'drv-7-3', 'drv-7-3b', 'drv-7-4', 'drv-7-6']
          }
        ]
      },
      {
        id: 'phy-d-sub-7-3',
        title: '7.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Bulb + Iron Rod / Capacitor, LCR Regimes, 4 Transformer Losses & Choke Coil',
        sections: [
          {
            id: 'phy-d-sec-7-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 7)',
            explanation: 'Highest-frequency Ch 7 board questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A bulb and an open-coil inductor are in series with AC mains. How does brightness change when a soft-iron rod is inserted? What if a dielectric slab is inserted into a series capacitor instead?',
                points: [
                  'Soft-iron rod in inductor: $L$ increases $\\implies X_L = \\omega L$ and $Z$ increase $\\implies$ current drops $\\implies$ <strong>bulb dims</strong>.',
                  'Dielectric slab in series capacitor: $C = KC_0$ increases $\\implies X_C = 1/(\\omega C)$ and $Z$ decrease $\\implies$ current rises $\\implies$ <strong>bulb glows brighter</strong>.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'In a series LCR circuit at variable frequency $f$ ($f_r$ = resonant frequency), state whether the circuit is inductive or capacitive for $f < f_r$, $f = f_r$, and $f > f_r$. Define Q-factor.',
                points: [
                  '$f < f_r$: $X_C > X_L$ (capacitive, current leads); $f = f_r$: $X_L = X_C$ (purely resistive, $Z = R$, $\\cos\\phi = 1$); $f > f_r$: $X_L > X_C$ (inductive, voltage leads).',
                  'Quality factor $Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$ (dimensionless) measures resonance sharpness.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'State four energy losses in a real transformer and how each is minimised. Why can a transformer not step up DC?',
                points: [
                  '(1) Flux leakage → coupled windings on closed core; (2) Copper $I^2 R$ loss → thick low-resistance copper wire.',
                  '(3) Eddy current loss → laminated thin insulated core sheets; (4) Hysteresis loss → soft-iron core with narrow loop.',
                  'Steady DC gives constant flux ($d\\Phi/dt = 0$), so no continuous EMF is induced in the secondary.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'What is wattless current? Why is a choke coil preferred over a resistor to control AC?',
                points: [
                  'AC in a pure $L$ or $C$ has phase difference $\\phi = \\pm 90^\\circ$, so average power $P = V_{\\text{rms}}I_{\\text{rms}}\\cos 90^\\circ = 0$ (no net energy dissipated).',
                  'A choke coil limits AC via inductive reactance $X_L = \\omega L$ with $\\cos\\phi \\approx 0$ (nearly zero Joule heat), unlike a resistor that wastes $I^2 R$ heat.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 8: ELECTROMAGNETIC WAVES (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-8',
    number: 8,
    title: 'Electromagnetic Waves',
    description:
      'MLL & SSM: Displacement current & Ampere–Maxwell law, Maxwell’s 4 equations, 6 EM wave properties & equations, complete EM Spectrum table.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • EM Spectrum Table, 2 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-8-1',
        title: '8.1 MLL Concepts, Properties & EM Spectrum Table',
        isImportant: true,
        examTag: 'Displacement Current, Wave Equations & Complete EM Spectrum Table',
        sections: [
          {
            id: 'phy-d-sec-8-1-1',
            title: 'MLL Core Principles, Equations & EM Spectrum (Ch 8)',
            explanation: 'Essential Ch 8 MLL points, wave equations, and full electromagnetic spectrum table.',
            diagramId: 'em-wave-structure',
            theoryPoints: [
              '<strong>Source &amp; Displacement Current:</strong> Vibrating/accelerating charges radiate EM waves. Changing electric field inside a charging capacitor gap acts like a current called displacement current $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$.',
              '<strong>6 Properties of EM Waves:</strong> (1) <strong>Transverse</strong> ($\\vec{E}, \\vec{B}$ wiggle sideways at $90^\\circ$ to travel direction; not bent by electric/magnetic fields); (2) $\\vec{E}$ and $\\vec{B}$ peak together (same phase); (3) Vacuum speed $c = 1/\\sqrt{\\mu_0\\varepsilon_0} = 3\\times 10^8\\text{ m/s}$ ($v = c/n$ in glass/water).',
              '<strong>Energy &amp; Direction:</strong> (4) Energy splits 50–50 between electric and magnetic fields ($u_E = u_B$); (5) Field ratio $E_0/B_0 = c$; (6) Travel direction follows $\\vec{E}\\times\\vec{B}$ (right-hand rule).',
              '<strong>Wave Equations ($+x$ direction):</strong> $E_y = E_0\\sin(kx - \\omega t)$ and $B_z = B_0\\sin(kx - \\omega t)$, with $k = 2\\pi/\\lambda$, $\\omega = 2\\pi\\nu$, and $\\omega/k = c$.'
            ],
            comparisonTables: [
              {
                title: 'Electromagnetic Spectrum (Frequency, Wavelength, Production & Uses — MLL Table)',
                headers: ['EM Wave', 'Frequency / Wavelength', 'Production', 'Main Board-Exam Uses'],
                rows: [
                  ['Gamma (γ) rays', '10²⁰–10²⁴ Hz  |  < 10⁻¹² m', 'Nuclear reactions / radioactive decay', 'Cancer radiotherapy; nuclear structure study'],
                  ['X-rays', '10¹⁷–10²⁰ Hz  |  10⁻¹²–10⁻⁹ m', 'Bombarding heavy metal targets with fast e⁻', 'Medical bone fracture imaging; crystal structure'],
                  ['Ultraviolet (UV)', '10¹⁵–10¹⁷ Hz  |  10⁻⁹–4×10⁻⁷ m', 'Arc lamps, hot bodies, UV discharge lamps', 'Water purifiers (kills germs), LASIK eye surgery, forged notes'],
                  ['Visible light', '4–7 × 10¹⁴ Hz  |  400–700 nm', 'Atomic electron transitions, incandescent bodies', 'Human vision, photography, photosynthesis'],
                  ['Infrared (IR)', '10¹³–10¹⁴ Hz  |  7×10⁻⁷–10⁻³ m', 'Hot bodies & molecular vibrations (heat waves)', 'TV remotes, night-vision goggles, photography in fog'],
                  ['Microwaves', '3×10¹¹–10¹³ Hz  |  10⁻³–0.1 m', 'Klystron, Magnetron, Gunn diode', 'Radar & aircraft navigation, microwave ovens, satellites'],
                  ['Radio waves', '< 3×10¹¹ Hz  |  > 0.1 m', 'Rapid acceleration of charges in LC aerials', 'Radio, TV broadcasting & wireless mobile communication']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Displacement Current & Ampere–Maxwell Law',
                formula: 'I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)',
                description: 'Between charging capacitor plates, I_c = 0 and I_d = I.',
                variables: [
                  { sym: 'I_d', desc: 'Displacement current inside capacitor gap produced by changing electric flux' },
                  { sym: 'I_c', desc: 'Ordinary conduction current flowing through the metal wires' },
                  { sym: 'dΦ_E / dt', desc: 'Rate at which electric flux changes between capacitor plates' }
                ]
              },
              {
                name: 'EM Wave Speed, Field Ratio & Average Energy Density',
                formula: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0} = \\frac{\\omega}{k}, \\qquad u_{\\text{av}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}',
                description: 'Speed in medium of permittivity ε and permeability μ is v = 1/√(με).',
                variables: [
                  { sym: 'c', desc: 'Speed of EM waves in vacuum (3 × 10⁸ m/s)' },
                  { sym: 'E₀, B₀', desc: 'Peak electric field amplitude and peak magnetic field amplitude (E₀ = c B₀)' },
                  { sym: 'ω, k', desc: 'Angular frequency (rad/s) and propagation constant (2π / λ)' },
                  { sym: 'u_av', desc: 'Total average EM energy density (50% electric + 50% magnetic)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-8-2',
        title: '8.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: 'Displacement Current + Spectrum Identification & Wave-Equation Numerical',
        sections: [
          {
            id: 'phy-d-sec-8-2-1',
            title: 'Ch 8 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 8.',
            theoryPoints: [],
            derivationIds: ['drv-8-1', 'drv-8-2'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Show that during charging of a parallel-plate capacitor, displacement current $I_d$ inside the gap equals conduction current $I_c$ in the wires.',
                points: [
                  'Electric flux between plates is $\\Phi_E = EA = \\frac{q}{\\varepsilon_0 A}\\cdot A = \\frac{q}{\\varepsilon_0}$.',
                  'Thus $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\varepsilon_0 \\frac{1}{\\varepsilon_0}\\frac{dq}{dt} = I_c$, ensuring current continuity.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'Identify the EM waves used in (i) radar navigation, (ii) water purification, (iii) fog photography / TV remotes, and (iv) bone diagnostics. Why are microwaves suited for satellites?',
                points: [
                  '(i) Microwaves (directional, minimal diffraction spread), (ii) UV rays (germicidal), (iii) Infrared (less scattering in fog), (iv) X-rays.',
                  'Microwaves have short wavelengths so they penetrate Earth’s ionosphere without reflection and travel in narrow directional beams.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'An EM wave in vacuum has $E_y = 60\\sin(0.5\\times 10^3 x + 1.5\\times 10^{11} t)\\text{ V/m}$. Find direction, wavelength $\\lambda$, frequency $\\nu$, and write $B$.',
                points: [
                  'Sign $+kx + \\omega t$ means wave travels along $-\\hat{i}$ ($-x$ axis). $\\lambda = \\frac{2\\pi}{0.5\\times 10^3} = 1.26\\text{ cm}$; $\\nu = \\frac{1.5\\times 10^{11}}{2\\pi} \\approx 2.39\\times 10^{10}\\text{ Hz}$.',
                  'Amplitude $B_0 = E_0/c = 60/(3\\times 10^8) = 2\\times 10^{-7}\\text{ T}$; since $\\hat{E}\\times\\hat{B} = -\\hat{i}$ with $\\hat{E} = +\\hat{j}$, $\\hat{B} = -\\hat{k}$: $B_z = -2\\times 10^{-7}\\sin(0.5\\times 10^3 x + 1.5\\times 10^{11} t)\\text{ T}$.'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

export const CLEAN_PHYSICS_VOL2_CHAPTERS = [
  // --------------------------------------------------------------------------
  // CHAPTER 9: RAY OPTICS AND OPTICAL INSTRUMENTS (Heavy -> 3 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-9',
    number: 9,
    title: 'Ray Optics and Optical Instruments',
    description:
      'MLL & SSM: TIR & applications, spherical surface & Lens Maker’s formula, lenses in contact, prism δ_m formula, Compound Microscope & Telescopes.',
    available: true,
    isExamPortion: true,
    tag: '3 MLL subtopics • Optical Instruments, 5 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-9-1',
        title: '9.1 MLL Core Concepts, Formulas & Ray Diagrams',
        isImportant: true,
        examTag: 'TIR, Spherical Surface, Lens Maker, Prism & Microscope / Telescope',
        sections: [
          {
            id: 'phy-d-sec-9-1-1',
            title: 'MLL Core Principles, Laws & Key Formulas (Ch 9)',
            explanation: 'Essential Ch 9 MLL laws, formulas, TIR conditions & optical instrument magnification.',
            diagramId: 'ray-optics-instruments',
            diagramSubMode: 'lens-maker',
            theoryPoints: [
              '<strong>Total Internal Reflection (TIR):</strong> Happens ONLY when light goes from a <strong>denser → lighter (rarer)</strong> medium at angle $i > i_c$ (critical angle, $\\sin i_c = 1/n_{21}$) — 100% bounces back! Used in optical fibres, $45^\\circ\\text{–}90^\\circ\\text{–}45^\\circ$ prisms, and explains why diamonds sparkle.',
              '<strong>Curved Surface &amp; Lens Maker Formula:</strong> Lighter → denser bending: $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$. Lens focal length in surrounding medium $n_1$: $\\frac{1}{f} = (\\frac{n_2}{n_1} - 1)(\\frac{1}{R_1} - \\frac{1}{R_2})$; convex $f > 0$, concave $f < 0$.',
              '<strong>Lens Power &amp; Touching Lenses:</strong> Power $P = 1/f(\\text{in metres})$ in Dioptres ($\\text{D}$). Lenses touching together: $1/F = 1/f_1 + 1/f_2$, $P = P_1 + P_2$, total zoom $m = m_1 \\cdot m_2$.',
              '<strong>Prism Bending:</strong> $A = r_1 + r_2$ and $A + \\delta = i + e$. At minimum bending ($\\delta = \\delta_m$), the ray passes symmetrically ($i = e$, $r_1 = r_2 = A/2$).',
              '<strong>Microscope &amp; Telescope:</strong> Microscope uses small $f_o, f_e$; Telescope uses large $f_o$ and small $f_e$. Reflecting (Cassegrain) telescopes use mirrors instead of lenses — avoiding colour-fringe blur (<strong>chromatic aberration</strong>) and edge-focus blur (<strong>spherical aberration</strong>).'
            ],
            keyFormulas: [
              {
                name: 'Mirror, Apparent Depth & Critical Angle',
                formula: '\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\;\\left(f = \\frac{R}{2}\\right), \\qquad \\sin i_c = \\frac{1}{n_{21}}, \\qquad d_{\\text{app}} = \\frac{d_{\\text{real}}}{n}',
                description: 'Snell’s law: n₁ sin i = n₂ sin r.',
                variables: [
                  { sym: 'i_c', desc: 'Critical angle (incidence angle in denser medium where refracted ray grazes along boundary at 90°)' },
                  { sym: 'n_21', desc: 'Refractive index of denser medium (2) relative to lighter/rarer medium (1)' },
                  { sym: 'u, v, f', desc: 'Object distance, image distance, and mirror focal length (f = R/2)' },
                  { sym: 'd_app, d_real', desc: 'Apparent depth (how shallow an object appears) and its real depth in medium of index n' }
                ]
              },
              {
                name: "Lens Maker's Formula & Prism Minimum Deviation",
                formula: '\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\!\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad n = \\frac{\\sin[(A + \\delta_m)/2]}{\\sin(A/2)}',
                description: 'Thin lenses in contact: 1/F = 1/f₁ + 1/f₂.',
                variables: [
                  { sym: 'n₂, n₁', desc: 'Refractive index of lens glass (n₂) and surrounding medium (n₁)' },
                  { sym: 'R₁, R₂', desc: 'Radii of curvature of first and second lens faces' },
                  { sym: 'A', desc: 'Angle of the prism (angle between the two refracting faces)' },
                  { sym: 'δ_m', desc: 'Minimum deviation angle (occurs when ray passes symmetrically: i = e)' }
                ]
              },
              {
                name: 'Compound Microscope & Astronomical Telescope Magnifying Power',
                formula: 'm_{\\text{micro}} = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right) \\;\\left(\\text{at }\\infty:\\; \\frac{L}{f_o}\\frac{D}{f_e}\\right), \\qquad M_{\\text{tel}} = \\frac{f_o}{f_e} \\;\\left(\\text{at }D:\\; \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)\\right)',
                description: 'Length of telescope in normal adjustment L = f_o + f_e.',
                variables: [
                  { sym: 'f_o, f_e', desc: 'Focal lengths of the objective (front) lens and eyepiece (eye-side) lens' },
                  { sym: 'L', desc: 'Optical tube length between lenses (Telescope at normal adjustment: L = f_o + f_e)' },
                  { sym: 'D', desc: 'Least distance of distinct vision (near point = 25 cm for normal eye)' },
                  { sym: 'm_micro, M_tel', desc: 'Angular magnifying power when final image is at D (max zoom) or ∞ (relaxed eye)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-9-2',
        title: '9.2 MLL Derivations (Step-by-Step)',
        isImportant: true,
        examTag: "5 MLL Derivations: Spherical Surface, Lens Maker, Prism, Microscope & Telescope",
        sections: [
          {
            id: 'phy-d-sec-9-2-1',
            title: 'Ch 9 Must-Know Board Derivations (MLL Checklist)',
            explanation: 'Step-by-step MLL derivations for Chapter 9.',
            theoryPoints: [],
            derivationIds: ['drv-9-2', 'drv-9-3', 'drv-9-4', 'drv-9-5', 'drv-9-6']
          }
        ]
      },
      {
        id: 'phy-d-sub-9-3',
        title: '9.3 SSM 2026–27 Important Questions',
        isImportant: true,
        examTag: 'Lens in Liquid, Air Bubble, Red vs Blue Focus & Reflecting Telescope',
        sections: [
          {
            id: 'phy-d-sec-9-3-1',
            title: 'SSM 2026–27 & Repeated Board Questions (Ch 9)',
            explanation: 'Highest-frequency Ch 9 conceptual & numerical board questions from SSM 2026–27.',
            theoryPoints: [],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'A convex glass lens ($n_g = 1.5$) of focal length $f$ in air is immersed in (i) water ($n_w = 4/3$) and (ii) a liquid of $n_l = 1.65$. Find its new focal length and nature.',
                points: [
                  'In air: $\\frac{1}{f} = (1.5 - 1)K = 0.5K$ (where $K = \\frac{1}{R_1} - \\frac{1}{R_2}$).',
                  '(i) In water: $\\frac{1}{f_w} = (\\frac{1.5}{4/3} - 1)K = \\frac{1}{8}K \\implies f_w = +4f$ (stays converging, focal length quadruples).',
                  '(ii) In $n_l = 1.65$: $\\frac{1}{f_l} = (\\frac{1.5}{1.65} - 1)K < 0 \\implies f_l$ is negative, so it behaves as a <strong>diverging</strong> lens.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Draw the ray path through an air bubble inside water and explain its lens nature. Will a convex lens’s focal length be larger for red or blue light?',
                points: [
                  'An air bubble ($n = 1$) inside water ($n = 1.33$) has $n_2 < n_1$, reversing the normal bending — it behaves as a <strong>diverging</strong> lens.',
                  'By Cauchy’s relation, $n_{\\text{blue}} > n_{\\text{red}}$; since $\\frac{1}{f} \\propto (n - 1)$, $f_{\\text{red}} > f_{\\text{blue}}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Write two advantages of a reflecting (Cassegrain) telescope over a refracting astronomical telescope.',
                points: [
                  'No chromatic aberration because a concave mirror reflects all wavelengths equally (no dispersion).',
                  'No spherical aberration (using paraboloidal mirror), lighter mechanical mounting, and larger aperture for brighter high-resolution images.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Why must a compound microscope have short-focal-length objective and eyepiece, while a telescope uses a large-focal-length objective?',
                points: [
                  'Microscope: $m \\approx \\frac{L D}{f_o f_e}$, so both $f_o$ and $f_e$ must be small to achieve high magnification.',
                  'Telescope: $M = f_o / f_e$ and resolving power increases with aperture $D$, requiring a large $f_o$ and large objective aperture.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 10: WAVE OPTICS (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-10',
    number: 10,
    title: 'Wave Optics',
    description:
      'MLL & SSM: Wavefronts & Huygens principle, reflection/refraction wave proofs, coherent sources, YDSE fringe width β = λD/d, single-slit diffraction & comparison table.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • Interference vs Diffraction Table, 3 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-10-1',
        title: '10.1 MLL Concepts, Formulas & Interference vs Diffraction Table',
        isImportant: true,
        examTag: 'Huygens Wavefronts, YDSE Fringe Width & Diffraction Comparison',
        sections: [
          {
            id: 'phy-d-sec-10-1-1',
            title: 'MLL Core Principles, Formulas & Comparison Table (Ch 10)',
            explanation: 'Essential Ch 10 MLL definitions, YDSE formulas, and interference vs diffraction table.',
            diagramId: 'ydse-wave-optics',
            diagramSubMode: 'ydse-geometry',
            theoryPoints: [
              '<strong>Wavefront &amp; Huygens’ Principle:</strong> A <strong>wavefront</strong> is the surface connecting all wave crests moving in step (point bulb → sphere; slit → cylinder; far star → flat plane). Each point sends out tiny new wavelets forward.',
              '<strong>Coherent Sources &amp; Steady Interference:</strong> <strong>Coherent</strong> = same frequency and fixed phase step (stay in sync). Steady pattern needs coherent single-colour (<strong>monochromatic</strong>) sources, close slits $d$, and nearly equal wave brightness.',
              '<strong>Adding Waves (Superposition):</strong> $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; for equal slits ($I_0$), $I = 4I_0\\cos^2(\\phi/2)$ ($I_{\\max} = 4I_0$, $I_{\\min} = 0$). No energy is lost — light just shifts from dark bands to bright bands.',
              '<strong>Double-Slit (YDSE) vs Single-Slit Bending (Diffraction):</strong> YDSE makes equal-width stripes ($\\beta = \\lambda D/d$); single slit of width $a$ has dark spots at $a\\sin\\theta = n\\lambda$ ($n = 1,2,\\dots$) and a wide central band $W = 2\\lambda D/a$.'
            ],
            comparisonTables: [
              {
                title: 'Interference (YDSE) vs Single-Slit Diffraction (MLL Table)',
                headers: ['Feature', 'Interference (Double Slit)', 'Diffraction (Single Slit)'],
                rows: [
                  ['Origin / Sources', 'Superposition of waves from two distinct coherent slits', 'Superposition of secondary wavelets from different parts of the SAME slit'],
                  ['Fringe / Band Width', 'All bright and dark fringes have EQUAL width (β = λD/d)', 'Central maximum (2λD/a) is TWICE as wide as secondary maxima (λD/a)'],
                  ['Intensity of Maxima', 'All bright fringes have EQUAL maximum intensity (4I₀)', 'Intensity drops rapidly away from the central bright maximum'],
                  ['Minima Contrast', 'Completely dark (zero intensity if I₁ = I₂)', 'Minima never perfectly dark (poorer contrast)']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Resultant Intensity & YDSE Maxima / Minima',
                formula: 'I = 4I_0\\cos^2\\!\\left(\\frac{\\phi}{2}\\right), \\qquad \\Delta x_{\\text{bright}} = n\\lambda, \\qquad \\Delta x_{\\text{dark}} = \\left(n - \\frac{1}{2}\\right)\\!\\lambda',
                description: 'Maxima ratio: I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)².',
                variables: [
                  { sym: 'I, I₀', desc: 'Resultant screen intensity and single-slit wave intensity (max = 4I₀)' },
                  { sym: 'φ', desc: 'Phase difference between the two interfering light waves' },
                  { sym: 'Δx', desc: 'Path difference between rays from slits S₁ and S₂ (n = 0, 1, 2, …)' }
                ]
              },
              {
                name: 'YDSE Fringe Width & Single-Slit Diffraction Width',
                formula: '\\beta = \\frac{\\lambda D}{d}, \\qquad \\theta_{\\text{fringe}} = \\frac{\\lambda}{d}, \\qquad W_{\\text{central}} = \\frac{2\\lambda D}{a} \\;(a\\sin\\theta_{\\text{min}} = n\\lambda)',
                description: 'In medium of refractive index μ, wavelength and fringe width shrink by factor μ.',
                variables: [
                  { sym: 'β', desc: 'Fringe width (spacing between two adjacent bright or dark YDSE bands)' },
                  { sym: 'λ, D, d', desc: 'Light wavelength (λ), slit-to-screen distance (D), and spacing between slits (d)' },
                  { sym: 'W_central', desc: 'Full linear width of central bright diffraction peak (slit width = a)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-10-2',
        title: '10.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: '3 MLL Derivations (Reflection, Refraction, YDSE) + SSM What-If Qs',
        sections: [
          {
            id: 'phy-d-sec-10-2-1',
            title: 'Ch 10 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 10.',
            theoryPoints: [],
            derivationIds: ['drv-10-0c', 'drv-10-0d', 'drv-10-1'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'How do YDSE fringe width $\\beta$ and angular width $\\theta$ change when (i) screen distance $D$ increases, (ii) setup is immersed in water ($\\mu$), and (iii) monochromatic light is replaced by white light?',
                points: [
                  '(i) Linear width $\\beta = \\lambda D/d$ increases linearly with $D$, whereas angular width $\\theta = \\lambda/d$ stays unchanged.',
                  '(ii) In water, $\\lambda\' = \\lambda/\\mu$, so both $\\beta\' = \\beta/\\mu$ and $\\theta\' = \\theta/\\mu$ decrease.',
                  '(iii) White light gives a <strong>white central fringe</strong> (zero path difference for all $\\lambda$) bordered by a few coloured fringes (violet closest, red farthest).'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Why cannot two independent electric bulbs act as coherent sources? Does interference violate conservation of energy?',
                points: [
                  'Independent sources emit light via random atomic transitions whose phase changes randomly every $\\sim 10^{-8}\\text{ s}$ (incoherent), washing out fringes into uniform illumination.',
                  'No — energy is merely redistributed from dark fringes ($0$) to bright fringes ($4I_0$), keeping average intensity $2I_0$ constant.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'In single-slit diffraction, how does the angular width of the central maximum change if slit width $a$ is reduced, or wavelength $\\lambda$ is increased?',
                points: [
                  'Angular width of central maximum is $2\\theta = 2\\lambda/a$.',
                  'Decreasing slit width $a$ or increasing wavelength $\\lambda$ spreads the central maximum wider (diffraction becomes more pronounced).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 11: DUAL NATURE OF RADIATION AND MATTER (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-11',
    number: 11,
    title: 'Dual Nature of Radiation and Matter',
    description:
      'MLL & SSM: Work function, threshold frequency, stopping potential, Hallwachs–Lenard graphs, Einstein’s equation & failure of wave theory, de Broglie wavelength.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • PE Graphs, 2 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-11-1',
        title: '11.1 MLL Concepts, Laws & Photoelectric Graphs',
        isImportant: true,
        examTag: 'Work Function, Stopping Potential, Einstein Equation & de Broglie Formulas',
        sections: [
          {
            id: 'phy-d-sec-11-1-1',
            title: 'MLL Core Principles, Graphs & Key Formulas (Ch 11)',
            explanation: 'Core Ch 11 MLL definitions, photoelectric graphs, and de Broglie equations.',
            diagramId: 'photoelectric-graphs',
            diagramSubMode: 'einstein-slope',
            theoryPoints: [
              '<strong>3 Key Terms:</strong> <strong>Work function ($\\phi_0 = h\\nu_0$)</strong> = minimum energy to free an electron from a metal. <strong>Threshold frequency ($\\nu_0$)</strong> = lowest light frequency that can eject electrons. <strong>Stopping potential ($V_0$)</strong> = reverse voltage needed to just stop the fastest electrons ($K_{\\max} = eV_0$).',
              '<strong>Photoelectric Rules:</strong> (i) More light brightness (intensity) ejects more electrons per second (current $\\propto$ intensity when $\\nu > \\nu_0$); (ii) higher frequency raises electron energy ($V_0$ &amp; $K_{\\max}$), while brightness does NOT; (iii) electrons pop out instantly ($< 10^{-9}\\text{ s}$).',
              '<strong>Why Wave Theory Fails:</strong> Waves predict even low-frequency light should work if bright enough, brightness should speed up electrons, and emission should take time — experiments prove all three wrong (light hits as energy packets/photons!).',
              '<strong>Photon Picture:</strong> Light comes in packets (photons) with energy $E = h\\nu = hc/\\lambda$, momentum $p = h/\\lambda$, speed $c$, zero rest mass, and zero charge.'
            ],
            keyFormulas: [
              {
                name: "Einstein's Photoelectric Equation",
                formula: 'K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}',
                description: 'Slope of V₀ vs ν graph is universal constant h/e; y-intercept = −φ₀/e.',
                variables: [
                  { sym: 'K_max', desc: 'Maximum kinetic energy of fastest emitted photoelectrons' },
                  { sym: 'V₀', desc: 'Stopping potential (negative voltage that halts all electrons)' },
                  { sym: 'φ₀', desc: 'Work function (minimum energy needed to free an electron from metal)' },
                  { sym: 'ν₀, λ₀', desc: 'Threshold frequency and threshold wavelength for emission to start' }
                ]
              },
              {
                name: 'de Broglie Wavelength & Electron Shortcut',
                formula: '\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\qquad \\lambda_{e^-} = \\frac{1.227}{\\sqrt{V}}\\text{ nm}',
                description: 'Useful numerical constant: hc = 1240 eV·nm.',
                variables: [
                  { sym: 'λ', desc: 'Matter-wave (de Broglie) wavelength attached to moving particle' },
                  { sym: 'h, p', desc: 'Planck\'s constant (6.63 × 10⁻³⁴ J·s) and linear momentum p = mv' },
                  { sym: 'K, q, V', desc: 'Kinetic energy (K), particle charge (q), and accelerating voltage (V)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-11-2',
        title: '11.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: '2 MLL Derivations (Einstein + de Broglie) + SSM Graph & Ratio Qs',
        sections: [
          {
            id: 'phy-d-sec-11-2-1',
            title: 'Ch 11 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 11.',
            theoryPoints: [],
            derivationIds: ['drv-11-1', 'drv-11-2'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'On a stopping potential ($V_0$) vs frequency ($\\nu$) plot for two metals A and B (B has higher threshold intercept $\\nu_{0B} > \\nu_{0A}$), state why the lines are parallel and which metal has greater work function.',
                points: [
                  'From $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$, both lines have identical slope $h/e$ (universal constants), so they are parallel.',
                  'Since $\\phi_0 = h\\nu_0$, metal B (higher frequency intercept $\\nu_{0B}$) has the larger work function.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'An $\\alpha$-particle and a proton are accelerated from rest through the same potential $V$. Find the ratio $\\lambda_p : \\lambda_\\alpha$. What if they have the same kinetic energy?',
                points: [
                  'Same $V$: $\\lambda = \\frac{h}{\\sqrt{2mqV}}$. With $m_\\alpha = 4m_p, q_\\alpha = 2q_p$: $\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{4m_p\\cdot 2q_p}{m_p\\cdot q_p}} = 2\\sqrt{2} : 1$.',
                  'Same kinetic energy $K$: $\\lambda = \\frac{h}{\\sqrt{2mK}} \\implies \\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{4m_p}{m_p}} = 2 : 1$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'How do saturation photocurrent and stopping potential change when (i) intensity of incident light doubles and (ii) frequency increases keeping intensity constant?',
                points: [
                  '(i) Intensity doubles ($\\nu$ fixed): more photons hit per second so saturation photocurrent doubles, while $V_0$ stays unchanged.',
                  '(ii) Frequency increases (intensity fixed): higher $h\\nu$ raises $K_{\\max} = eV_0$ so stopping potential $V_0$ increases; saturation current stays same (or dips slightly since each photon carries more energy).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 12: ATOMS (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-12',
    number: 12,
    title: 'Atoms',
    description:
      'MLL & SSM: α-scattering, closest approach & impact parameter, Bohr postulates, r_n, v_n, E_n derivations, Hydrogen Spectral Series table & de Broglie orbit proof.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • Spectral Series Table, 3 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-12-1',
        title: '12.1 MLL Concepts, Bohr Model & Spectral Series Table',
        isImportant: true,
        examTag: 'Rutherford Limitations, Bohr Energy Levels & H-Spectrum Table',
        sections: [
          {
            id: 'phy-d-sec-12-1-1',
            title: 'MLL Core Principles, Formulas & Hydrogen Spectrum Table (Ch 12)',
            explanation: 'Core Ch 12 MLL Rutherford results, Bohr model equations, and spectral series table.',
            diagramId: 'bohr-atom-spectra',
            diagramSubMode: 'spectral-series',
            theoryPoints: [
              '<strong>Rutherford $\\alpha$-Scattering &amp; Limits:</strong> Most $\\alpha$-particles pass straight (atom is mostly empty); ~1 in 8000 bounce back $180^\\circ$ (tiny heavy $+Ze$ nucleus). Closest approach distance $r_0 = \\frac{2kZe^2}{K}$. Fails to explain why atoms don’t collapse and why they emit sharp colour lines.',
              '<strong>Impact Parameter ($b$):</strong> Sideways aim offset of the incoming $\\alpha$-particle from the nucleus centre. Large $b$ → passes almost straight; head-on $b = 0$ → bounces straight back ($180^\\circ$).',
              '<strong>Bohr’s 3 Rules:</strong> (i) Electrons circle in fixed stable orbits without losing energy; (ii) Only orbits with $L = mvr = \\frac{nh}{2\\pi}$ are allowed (whole number $n$ of de Broglie wavelengths $2\\pi r = n\\lambda$ fit around the circle); (iii) Jumping down emits a photon $h\\nu = E_i - E_f$.',
              '<strong>Energy &amp; Limits:</strong> $E_n = -13.6/n^2\\text{ eV}$ (minus sign means electron is trapped/bound), with $K = -E_n$ and $U = 2E_n$. Bohr’s model works only for 1-electron atoms (like H) and cannot explain split lines.'
            ],
            comparisonTables: [
              {
                title: 'Hydrogen Spectral Series (1/λ = R [1/n₁² − 1/n₂²],  R = 1.097 × 10⁷ m⁻¹) — MLL Table',
                headers: ['Series Observed', 'Lower Level (n₁)', 'Upper Level (n₂)', 'EM Spectrum Region'],
                rows: [
                  ['Lyman series', 'n₁ = 1', 'n₂ = 2, 3, 4, …, ∞', 'Ultraviolet (UV)'],
                  ['Balmer series', 'n₁ = 2', 'n₂ = 3 (H_α), 4 (H_β), 5, …, ∞', 'Visible region'],
                  ['Paschen series', 'n₁ = 3', 'n₂ = 4, 5, 6, …, ∞', 'Infrared (IR)'],
                  ['Brackett series', 'n₁ = 4', 'n₂ = 5, 6, 7, …, ∞', 'Infrared (IR)'],
                  ['Pfund series', 'n₁ = 5', 'n₂ = 6, 7, 8, …, ∞', 'Far Infrared (IR)']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Closest Approach & Bohr Orbit Radius / Velocity',
                formula: 'r_0 = \\frac{2kZe^2}{K}, \\qquad r_n = 0.529\\,n^2\\text{ \\AA} \\;(\\propto n^2), \\qquad v_n \\propto \\frac{1}{n}',
                description: 'Ratio of ground to 1st excited orbit radius: r₁ : r₂ = 1 : 4.',
                variables: [
                  { sym: 'r₀', desc: 'Distance of closest approach where α-particle (charge 2e) stops before nucleus (Ze)' },
                  { sym: 'Z', desc: 'Atomic number (number of protons in target nucleus)' },
                  { sym: 'r_n, v_n', desc: 'Radius and speed of electron in nth stationary Bohr orbit (n = 1, 2, 3…)' }
                ]
              },
              {
                name: 'Bohr Energy & Rydberg Formula',
                formula: 'E_n = -\\frac{13.6}{n^2}\\text{ eV} \\;(K = -E_n,\\; U = 2E_n), \\qquad \\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
                description: 'Ground state n = 1 has E₁ = −13.6 eV, n = 2 has −3.4 eV, n = 3 has −1.51 eV.',
                variables: [
                  { sym: 'E_n', desc: 'Total bound energy of electron in nth hydrogen orbit (K = −E_n, U = 2E_n)' },
                  { sym: 'R', desc: 'Rydberg constant (1.097 × 10⁷ m⁻¹) for hydrogen spectral lines' },
                  { sym: 'n₁, n₂', desc: 'Lower final orbit (n₁) and higher starting orbit (n₂ > n₁) of transition' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-12-2',
        title: '12.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: '3 MLL Derivations (rₙ, vₙ, Eₙ, Spectra) + SSM Rydberg & Energy Qs',
        sections: [
          {
            id: 'phy-d-sec-12-2-1',
            title: 'Ch 12 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 12.',
            theoryPoints: [],
            derivationIds: ['drv-12-1', 'drv-12-2', 'drv-12-3'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'State two limitations of Rutherford’s nuclear model of the atom. What is the scattering angle when impact parameter $b = 0$?',
                points: [
                  'Fails to explain atomic stability (an accelerating electron should radiate continuously and spiral into the nucleus in $\\sim 10^{-8}\\text{ s}$).',
                  'Fails to explain discrete hydrogen line spectra (spiral decay predicts a continuous spectrum). At $b = 0$, $\\theta = 180^\\circ$ (head-on rebound).'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'The ground-state energy of hydrogen is $-13.6\\text{ eV}$. What does the negative sign signify? Find $K$ and $U$ of the electron in the first excited state ($n = 2$).',
                points: [
                  'Negative total energy means the electron is bound to the nucleus (13.6 eV work is needed to free it to $E = 0$).',
                  'For $n = 2$, $E_2 = -13.6/2^2 = -3.4\\text{ eV} \\implies K = -E_2 = +3.4\\text{ eV}$ and $U = 2E_2 = -6.8\\text{ eV}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Find the shortest wavelength present in the Balmer series and the Paschen series of hydrogen ($R = 1.097\\times 10^7\\text{ m}^{-1}$).',
                points: [
                  'Shortest $\\lambda$ (series limit) occurs for $n_2 = \\infty$: $\\frac{1}{\\lambda_{\\min}} = \\frac{R}{n_1^2} \\implies \\lambda_{\\min} = \\frac{n_1^2}{R}$.',
                  'Balmer ($n_1 = 2$): $\\lambda_{\\min} = 4/R \\approx 364.6\\text{ nm}$; Paschen ($n_1 = 3$): $\\lambda_{\\min} = 9/R \\approx 820.4\\text{ nm}$.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 13: NUCLEI (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-13',
    number: 13,
    title: 'Nuclei',
    description:
      'MLL & SSM: Nuclear size R = R₀A¹/³, density invariance, mass defect & BE/A curve, nuclear force U(r) curve at 0.8 fm, Nuclear Fission vs Fusion table.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • Fission vs Fusion Table, 2 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-13-1',
        title: '13.1 MLL Concepts, BE/A Curve & Fission vs Fusion Table',
        isImportant: true,
        examTag: 'Nuclear Density Proof, BE/A Curve, Nuclear Force & Fission vs Fusion',
        sections: [
          {
            id: 'phy-d-sec-13-1-1',
            title: 'MLL Core Principles, Curves & Fission vs Fusion (Ch 13)',
            explanation: 'Essential Ch 13 MLL concepts, binding energy stability curve, nuclear force properties & comparison table.',
            diagramId: 'nuclei-binding-force',
            diagramSubMode: 'be-curve',
            theoryPoints: [
              '<strong>Nuclear Size &amp; Constant Density:</strong> Radius $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$). Every nucleus has the same huge density $\\rho = 3m/(4\\pi R_0^3) \\approx 2.3\\times 10^{17}\\text{ kg m}^{-3}$ — <strong>same for light H or heavy U (independent of $A$)</strong>.',
              '<strong>Mass Defect &amp; Binding Energy:</strong> A nucleus weighs slightly less than its separate protons + neutrons; that missing mass (<strong>mass defect</strong> $\\Delta M = [Z m_p + (A - Z)m_n] - M$) turns into glue energy ($1\\text{ u} \\equiv 931.5\\text{ MeV}$, $BE = \\Delta M \\cdot 931.5\\text{ MeV}$).',
              '<strong>BE/A Stability Curve:</strong> Binding energy per nucleon stays steady (~8 MeV) for $30 < A < 170$ (each nucleon pulls only nearby neighbours = <strong>saturation</strong>) and peaks at $^{56}_{26}\\text{Fe}$ (~8.75 MeV). Both splitting U (fission) and joining H (fusion) climb toward higher $BE/A$, releasing huge energy.',
              '<strong>Nuclear Force (5 Properties):</strong> Strongest force in nature, ultra-short range (few fm), same for $p\\text{–}p$, $n\\text{–}n$, $n\\text{–}p$ (charge-independent), saturates at neighbours, and pulls for $r > 0.8\\text{ fm}$ but pushes hard for $r < 0.8\\text{ fm}$ (preventing collapse).'
            ],
            comparisonTables: [
              {
                title: 'Nuclear Fusion vs Nuclear Fission (MLL 2026 Comparison Table)',
                headers: ['Basis', 'Nuclear Fusion', 'Nuclear Fission'],
                rows: [
                  ['Process & Reaction', 'Two light nuclei combine into a heavier nucleus: ²₁H + ²₁H → ⁴₂He + ~24 MeV', 'Heavy nucleus splits on neutron capture: ¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + ~200 MeV'],
                  ['Temperature Needed', 'Requires ~10⁷ K (thermonuclear reaction)', 'Occurs at room / ordinary temperature'],
                  ['Fuel Availability', 'Light hydrogen isotopes (easily abundant)', 'Heavy fissile U-235, Pu-239 (scarce on Earth)'],
                  ['Control & Application', 'Uncontrolled in Hydrogen bomb (used in stars)', 'Controlled in nuclear power reactors (uncontrolled in Atom bomb)'],
                  ['Energy per Nucleon', 'Higher energy released per unit mass / nucleon', 'Lower energy per nucleon compared to fusion']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Nuclear Radius, Density & Binding Energy',
                formula: 'R = R_0 A^{1/3}, \\qquad \\rho = \\frac{3m}{4\\pi R_0^3} \\;(\\text{indep. of } A), \\qquad BE = \\Delta M\\,c^2 = \\Delta M \\times 931.5\\text{ MeV}',
                description: 'Mass defect ΔM = [Z m_p + (A − Z)m_n] − M_nucleus.',
                variables: [
                  { sym: 'R, R₀', desc: 'Nuclear radius and empirical constant R₀ ≈ 1.2 fm (10⁻¹⁵ m)' },
                  { sym: 'A', desc: 'Mass number = total count of nucleons (protons + neutrons)' },
                  { sym: 'ρ', desc: 'Nuclear mass density (~2.3 × 10¹⁷ kg/m³, same for all nuclei)' },
                  { sym: 'BE, ΔM', desc: 'Binding energy holding nucleons together from mass defect ΔM (1 u ≡ 931.5 MeV)' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-13-2',
        title: '13.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: 'Density Proof, BE/A Curve, Nuclear Force U(r) & Fission Energy Sum',
        sections: [
          {
            id: 'phy-d-sec-13-2-1',
            title: 'Ch 13 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 13.',
            theoryPoints: [],
            derivationIds: ['drv-13-0', 'drv-13-1'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'Prove that nuclear matter density is independent of mass number $A$.',
                points: [
                  'Mass of nucleus $M \\approx A m$ (where $m \\approx 1.66\\times 10^{-27}\\text{ kg}$) and volume $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi (R_0 A^{1/3})^3 = \\frac{4}{3}\\pi R_0^3 A$.',
                  'Density $\\rho = M/V = \\frac{Am}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3m}{4\\pi R_0^3} \\approx 2.3\\times 10^{17}\\text{ kg m}^{-3}$ ($A$ cancels out).'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'Sketch potential energy $U(r)$ between two nucleons vs separation $r$. State four properties of the nuclear force.',
                points: [
                  '$U(r)$ drops sharply to a minimum at $r_0 \\approx 0.8\\text{ fm}$ and rises steeply for $r < 0.8\\text{ fm}$ (strong repulsion prevents collapse; attractive for $r > 0.8\\text{ fm}$).',
                  'Four properties: (1) strongest force in nature, (2) short-range ($\\sim 2\\text{–}3\\text{ fm}$), (3) charge-independent ($p\\text{–}p = n\\text{–}n = p\\text{–}n$), (4) shows saturation property.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'A heavy nucleus with $A = 240$ and $BE/A = 7.6\\text{ MeV}$ splits into two fragments each of $A = 120$ and $BE/A = 8.5\\text{ MeV}$. Find the energy released.',
                points: [
                  'Initial binding energy $= 240 \\times 7.6 = 1824\\text{ MeV}$; final binding energy $= 2 \\times (120 \\times 8.5) = 2040\\text{ MeV}$.',
                  'Energy released $= BE_{\\text{final}} - BE_{\\text{initial}} = 2040 - 1824 = 216\\text{ MeV}$.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 14: SEMICONDUCTOR ELECTRONICS (Compact -> 2 subtopics)
  // --------------------------------------------------------------------------
  {
    id: 'phy-ch-14',
    number: 14,
    title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
    description:
      'MLL & SSM: Energy bands table (Conductor/Insulator/Semiconductor), n-type vs p-type table, p-n junction formation, V–I curves, Half-Wave & Full-Wave Rectifiers.',
    available: true,
    isExamPortion: true,
    tag: '2 MLL subtopics • Band & Doping Tables, 2 Derivations & SSM Qs',
    subchapters: [
      {
        id: 'phy-d-sub-14-1',
        title: '14.1 MLL Concepts, Band Diagrams & Doping Tables',
        isImportant: true,
        examTag: 'Conductor/Insulator/SC & n-Type/p-Type Tables + Biasing & Rectifiers',
        sections: [
          {
            id: 'phy-d-sec-14-1-1',
            title: 'MLL Core Principles, Classification Tables & Rectifiers (Ch 14)',
            explanation: 'Essential Ch 14 MLL energy band concepts, two comparison tables, p-n biasing & rectifiers.',
            diagramId: 'pn-junction-rectifier',
            diagramSubMode: 'energy-bands',
            theoryPoints: [
              '<strong>Valence vs Conduction Band:</strong> Electrons sit packed in the lower <strong>valence band</strong>; electrons that jump up into the <strong>conduction band</strong> are free to move as electric current. The energy jump needed between them is the <strong>forbidden energy gap</strong> $E_g$.',
              '<strong>Pure (Intrinsic) vs Doped (Extrinsic):</strong> Pure Si/Ge has equal electrons and holes ($n_e = n_h = n_i$). Adding small impurities (doping) boosts conductivity while always keeping $n_e \\cdot n_h = n_i^2$.',
              '<strong>p-n Junction Formation:</strong> (1) <strong>Diffusion</strong> (majority carriers wander across to the other side) leaves behind fixed charged atoms — a carrier-free <strong>depletion layer</strong> with built-in barrier voltage $V_B$ ($\\approx 0.7\\text{ V}$ Si, $\\approx 0.3\\text{ V}$ Ge); (2) <strong>Drift</strong> (barrier pulls minority carriers back) balances diffusion.',
              '<strong>Forward vs Reverse Bias:</strong> Forward bias ($p \\to +$, $n \\to -$) shrinks the depletion wall and lowers $V_B$ → big mA current after knee voltage. Reverse bias ($p \\to -$, $n \\to +$) widens the wall → blocks current (only tiny $\\mu\\text{A}$ leak).',
              '<strong>Half-Wave vs Full-Wave Rectifier (AC → DC):</strong> HWR uses 1 diode (uses only half the AC wave → 50 Hz pulses); Centre-tap FWR uses 2 diodes (flips both halves upright → 100 Hz pulses). A parallel capacitor $C$ smooths out those wavy pulses (<strong>ripples</strong>).'
            ],
            comparisonTables: [
              {
                title: '1. Conductor vs Insulator vs Semiconductor (MLL Energy-Band Table)',
                headers: ['Characteristic', 'Conductor', 'Insulator', 'Semiconductor'],
                rows: [
                  ['Energy Gap (E_g)', 'E_g = 0 eV (bands overlap / partial CB)', 'Large: E_g > 3 eV (Diamond: 5.4 eV)', 'Small: E_g < 3 eV (Si: 1.1 eV, Ge: 0.72 eV)'],
                  ['Resistance vs Temp', 'Increases with T (α > 0)', 'Decreases with T', 'Decreases with T (α < 0; ρ drops sharply)'],
                  ['Examples', 'Cu, Ag, Au, Al', 'Glass, Rubber, Wood, Mica, Diamond', 'Si, Ge, GaAs, Se']
                ]
              },
              {
                title: '2. n-Type vs p-Type Extrinsic Semiconductors (MLL Doping Table)',
                headers: ['Property', 'n-Type Semiconductor', 'p-Type Semiconductor'],
                rows: [
                  ['Dopant (Impurity)', 'Pentavalent Donor (P, As, Sb)', 'Trivalent Acceptor (B, Al, In, Ga)'],
                  ['Carriers & Current', 'Majority: electrons (n_e ≫ n_h, I_e ≫ I_h)', 'Majority: holes (n_h ≫ n_e, I_h ≫ I_e)'],
                  ['Impurity Energy Level', 'Donor level E_D lies just below Conduction Band (~0.01–0.05 eV)', 'Acceptor level E_A lies just above Valence Band'],
                  ['Net Electrical Charge', 'Electrically NEUTRAL (not negative)', 'Electrically NEUTRAL (not positive)']
                ]
              }
            ],
            keyFormulas: [
              {
                name: 'Mass-Action Law, Junction Resistance & Rectifier Ripple Frequency',
                formula: 'n_e\\,n_h = n_i^2, \\qquad r_d = \\frac{\\Delta V}{\\Delta I}, \\qquad f_{\\text{HWR}} = f_{\\text{in}}, \\qquad f_{\\text{FWR}} = 2f_{\\text{in}}',
                description: 'Barrier potential: ~0.7 V for Si diode, ~0.3 V for Ge diode; detector requires hν ≥ E_g.',
                variables: [
                  { sym: 'n_e, n_h', desc: 'Number density of free electrons and holes in semiconductor' },
                  { sym: 'n_i', desc: 'Intrinsic carrier concentration (pure Si/Ge; n_e·n_h = n_i² stays constant)' },
                  { sym: 'r_d', desc: 'Dynamic resistance (ΔV/ΔI) of forward-biased p–n diode' },
                  { sym: 'f_HWR, f_FWR', desc: 'Output DC ripple frequencies for half-wave (f_in) vs full-wave (2f_in) rectifier' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy-d-sub-14-2',
        title: '14.2 MLL Derivations & SSM Important Questions',
        isImportant: true,
        examTag: 'V–I & Rectifier Derivations + Band Gap, Mass-Action & Diode SSM Qs',
        sections: [
          {
            id: 'phy-d-sec-14-2-1',
            title: 'Ch 14 MLL Derivations & SSM 2026–27 Board Questions',
            explanation: 'Step-by-step MLL derivations and high-yield SSM 2026–27 questions for Chapter 14.',
            theoryPoints: [],
            derivationIds: ['drv-14-2', 'drv-14-3'],
            repeatedQuestions: [
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'C (diamond), Si, and Ge all have 4 valence electrons, yet C is an insulator while Si and Ge are semiconductors. Why? Also, why can two separate p and n slabs not be pressed together to make a p-n junction?',
                points: [
                  'Diamond’s covalent electrons sit in the tight 2nd shell ($E_g \\approx 5.4\\text{ eV}$), too large for thermal excitation; Si ($1.1\\text{ eV}$) and Ge ($0.72\\text{ eV}$) have small enough $E_g$ to conduct at room temperature.',
                  'Physically pressed slabs have atomic-scale surface roughness gaps breaking crystal continuity, blocking carrier diffusion across the boundary.'
                ]
              },
              {
                badge: 'SSM 2026–27 (3M)',
                question: 'Explain diffusion and drift in forming a p-n junction. How do depletion width and barrier height change under forward and reverse bias?',
                points: [
                  'Concentration gradient drives <strong>diffusion</strong> ($p \\to n$ holes, $n \\to p$ electrons), exposing immobile ion-cores (depletion region) whose internal field causes minority-carrier <strong>drift</strong> until equilibrium.',
                  'Forward bias opposes the barrier field → depletion width & $V_B$ decrease; Reverse bias aids the barrier field → both increase.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'The hole concentration in intrinsic Si is $5\\times 10^8\\text{ m}^{-3}$. After doping, electron concentration becomes $4\\times 10^{12}\\text{ m}^{-3}$. Name the semiconductor type and find the new hole concentration.',
                points: [
                  'Since $n_e > n_i$, the doped crystal is an <strong>n-type</strong> semiconductor.',
                  'Using $n_e n_h = n_i^2 = (5\\times 10^8)^2$: $n_h = \\frac{25\\times 10^{16}}{4\\times 10^{12}} = 6.25\\times 10^4\\text{ m}^{-3}$.'
                ]
              },
              {
                badge: 'SSM 2026–27 (2M)',
                question: 'For a 50 Hz AC mains input, state the output ripple frequency of a half-wave rectifier vs a full-wave rectifier. What is the role of a capacitor filter?',
                points: [
                  'Half-wave rectifier output frequency $= 50\\text{ Hz}$; Centre-tap full-wave rectifier ripple frequency $= 2\\times 50 = 100\\text{ Hz}$.',
                  'A capacitor in parallel with $R_L$ stores charge near peak voltage and discharges slowly through $R_L$, smoothing pulsating DC into steady DC.'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

export const CLEAN_PHYSICS_CHAPTERS = [
  ...CLEAN_PHYSICS_VOL1_CHAPTERS,
  ...CLEAN_PHYSICS_VOL2_CHAPTERS
];

// Build lookup map of all compact D-mode subtopics (used by search & badges)
export const PHYSICS_D_IMPORTANT_TOPICS = Object.fromEntries(
  CLEAN_PHYSICS_CHAPTERS.flatMap((ch) =>
    (ch.subchapters || []).map((sub) => [sub.id, sub.examTag || sub.title])
  )
);

export const CLEAN_PHYSICS_SYLLABUS = {
  id: 'physics',
  name: 'Physics',
  code: '042',
  accentColor: '#5B7B9A',
  description:
    'MLL & SSM 2026–27 compact revision notes: core formulas, key tables, must-know derivations & repeated CBSE board questions (Ch 1–14)',
  volumes: [
    {
      id: 'phy-vol-1',
      title: 'NCERT Physics Volume 1',
      subtitle: 'Electrostatics, Current, Magnetism, EMI, AC & EM Waves (Ch 1–8 • MLL & SSM)',
      chapters: CLEAN_PHYSICS_VOL1_CHAPTERS
    },
    {
      id: 'phy-vol-2',
      title: 'NCERT Physics Volume 2',
      subtitle: 'Ray Optics, Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors (Ch 9–14 • MLL & SSM)',
      chapters: CLEAN_PHYSICS_VOL2_CHAPTERS
    }
  ]
};
