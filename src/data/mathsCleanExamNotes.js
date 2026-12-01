// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED STANDARD MATHS (041) & APPLIED MATHS (241)
// ============================================================================
// Enriches every exam-focused chapter with step-by-step Repeated CBSE Board
// Problems (2018–2025) and subtle 1-line exam-angle notes.
// ============================================================================

import { MATHS_CHAPTERS_VOL1, MATHS_CHAPTERS_VOL2 } from './mathsNotes.js';
import { APPLIED_MATHS_CHAPTERS_VOL1, APPLIED_MATHS_CHAPTERS_VOL2 } from './appliedMathsNotes.js';
import { PYQ_DATABASE } from './pyqData.js';
import { enrichSectionWithQa, pyqToQaPair } from './cleanNotesHelper.js';

export const MATHS_EXAM_ANGLES = {
  // Standard Maths (041)
  'math-sub-1-1': 'Always prove all three conditions separately (Reflexive, Symmetric, Transitive), and when asked for the equivalence class [1], list the exact subset of elements from A related to 1.',
  'math-sub-1-2': 'Check domain vs codomain carefully: f(x) = x² is injective & NOT surjective on N → N, and neither one-one nor onto on R → R.',
  'math-sub-2-1': 'Never cancel sin⁻¹(sin θ) = θ directly until θ is brought inside the principal branch [−π/2, π/2] (and [0, π] for cos⁻¹).',
  'math-sub-3-2': 'Every square matrix A expresses uniquely as P + Q where P = ½(A + Aᵀ) is symmetric and Q = ½(A − Aᵀ) is skew-symmetric (diagonal entries of a skew-symmetric matrix are always 0).',
  'math-sub-4-2': 'Frequently asked 5M trick: First compute the product AB = kI for two given 3×3 matrices, deduce A⁻¹ = (1/k)B, and use that directly to solve AX = C.',
  'math-sub-5-2': 'For x^y + y^x = a^b, do NOT take log on both sides directly — set u = x^y and v = y^x, differentiate du/dx and dv/dx separately via logs, then add du/dx + dv/dx = 0.',
  'math-sub-6-2': 'In 5M inscribed-solid word problems (cylinder/cone inside sphere of radius R), express the two variables in terms of constant R using Pythagoras first, and verify d²V/dx² < 0.',
  'math-sub-7-2': 'King’s Property ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx solves ~80% of CBSE definite integral questions — add original I and transformed I to get 2I.',
  'math-sub-9-1': 'For dy/dx + P(x)y = Q(x), make sure the coefficient of dy/dx is 1 before reading P(x) and computing Integrating Factor IF = e^(∫P dx).',
  'math-sub-11-1': 'Check whether the two 3D lines are skew (b₁ × b₂ ≠ 0) or parallel (b₁ = k b₂) before picking the shortest-distance formula.',
  'math-sub-13-1': 'Distinguish Total Probability (forward: find P(A)) from Bayes’ Theorem (reverse conditional: event A has ALREADY occurred, find probability it came from Bag/Cause E_k).',

  // Applied Maths (241)
  'app-sub-1-1': 'For large powers like 7¹⁰⁰ (mod 6), reduce the base modulo m first: 7 ≡ 1 (mod 6) ⇒ 7¹⁰⁰ ≡ 1¹⁰⁰ ≡ 1 (mod 6).',
  'app-sub-3-2': 'In Leontief Input-Output X = (I − A)⁻¹D, verify the Hawkins–Simon viability conditions first: |I − A| > 0 and diagonal entries of (I − A) are positive.',
  'app-sub-4-1': 'Remember Revenue R(x) = p(x)·x: Marginal Revenue MR = dR/dx, Marginal Cost MC = dC/dx, and profit P(x) = R(x) − C(x) is maximum where MR = MC and d²P/dx² < 0.',
  'app-sub-5-1': 'Quick Binomial check: Mean np > Variance npq ALWAYS (since 0 < q < 1); if a problem gives Mean ≤ Variance, state that such a Binomial distribution is impossible.',
  'app-sub-7-1': 'Watch payment timing in Perpetuity: Immediate perpetuity PV = R/i, whereas Perpetuity due (payments at beginning of each period) has PV = R + R/i.',
  'app-sub-7-2': 'Always convert annual interest rate to monthly rate i = r / (12 × 100) and years to months n = 12t before substituting into the Reducing-Balance EMI formula.'
};

const STANDARD_MATHS_CURATED_QA = {
  'math-sub-1-1': [
    {
      badge: 'CBSE 2024, 2022, 2019 (5M)',
      question: 'Show that the relation R on A = {x ∈ Z : 0 ≤ x ≤ 12} given by R = {(a, b) : |a − b| is a multiple of 4} is an equivalence relation. Find the equivalence class [1].',
      answer:
        'Reflexive: For any a ∈ A, |a − a| = 0 = 4 × 0 (divisible by 4), so (a, a) ∈ R.\n' +
        'Symmetric: Let (a, b) ∈ R ⇒ |a − b| = 4k ⇒ |b − a| = |−(a − b)| = 4k, so (b, a) ∈ R.\n' +
        'Transitive: Let (a, b) ∈ R and (b, c) ∈ R ⇒ a − b = ±4k₁ and b − c = ±4k₂ ⇒ a − c = (a − b) + (b − c) is a multiple of 4, so (a, c) ∈ R. Hence R is an equivalence relation.\n' +
        'Equivalence class [1] = {x ∈ A : |x − 1| is a multiple of 4} = {1, 5, 9}.'
    }
  ],
  'math-sub-3-2': [
    {
      badge: 'CBSE 2023, 2020 (3M)',
      question: 'Express a square matrix A uniquely as the sum of a symmetric matrix P and a skew-symmetric matrix Q, and verify Pᵀ = P, Qᵀ = −Q.',
      answer:
        'Write A = ½(A + Aᵀ) + ½(A − Aᵀ) = P + Q.\n' +
        'Symmetric check: Pᵀ = [½(A + Aᵀ)]ᵀ = ½(Aᵀ + (Aᵀ)ᵀ) = ½(Aᵀ + A) = P.\n' +
        'Skew-symmetric check: Qᵀ = [½(A − Aᵀ)]ᵀ = ½(Aᵀ − A) = −½(A − Aᵀ) = −Q.\n' +
        'In numerical problems, compute P and Q explicitly and add P + Q in the final step to confirm P + Q = A.'
    }
  ],
  'math-sub-5-2': [
    {
      badge: 'CBSE 2024, 2022, 2019 (3M)',
      question: 'Find dy/dx if y^x + x^y = a^b.',
      answer:
        'Let u = y^x and v = x^y so u + v = a^b ⇒ du/dx + dv/dx = 0.\n' +
        'Take log of u: ln u = x ln y ⇒ (1/u) du/dx = ln y + (x/y) dy/dx ⇒ du/dx = y^x [ln y + (x/y) dy/dx].\n' +
        'Take log of v: ln v = y ln x ⇒ (1/v) dv/dx = (y/x) + ln x · dy/dx ⇒ dv/dx = x^y [(y/x) + ln x · dy/dx].\n' +
        'Substitute into du/dx + dv/dx = 0 and solve for dy/dx = −[y·x^(y−1) + y^x ln y] / [x·y^(x−1) + x^y ln x].'
    }
  ],
  'math-sub-6-2': [
    {
      badge: 'CBSE 2024, 2023, 2020 (5M)',
      question: 'Show that the height of the cylinder of maximum volume that can be inscribed in a sphere of given radius R is 2R / √3.',
      answer:
        'Let cylinder have radius r and height h inscribed in sphere of radius R: by Pythagoras, r² + (h/2)² = R² ⇒ r² = R² − h²/4.\n' +
        'Volume V(h) = πr²h = π(R² − h²/4)h = π(R²h − h³/4).\n' +
        'Differentiate w.r.t. h: dV/dh = π(R² − 3h²/4). Set dV/dh = 0 ⇒ 3h²/4 = R² ⇒ h = 2R / √3.\n' +
        'Second derivative: d²V/dh² = −(3πh)/2 < 0 at h = 2R/√3, proving volume V_max = (4πR³)/(3√3) is maximum.'
    }
  ],
  'math-sub-8-1': [
    {
      badge: 'CBSE 2024, 2021 (5M)',
      question: 'Using integration, find the area enclosed by the ellipse x²/a² + y²/b² = 1.',
      answer:
        'The ellipse is symmetrical about both coordinate axes, with first-quadrant x ∈ [0, a] and y = (b/a)√(a² − x²).\n' +
        'Total Area A = 4 ∫₀ᵃ (b/a)√(a² − x²) dx.\n' +
        'Apply standard formula: [(x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a)]₀ᵃ = 0 + (a²/2)(π/2) = πa²/4.\n' +
        'Multiply by 4(b/a): Total Area A = 4(b/a)(πa²/4) = πab sq. units.'
    }
  ],
  'math-sub-9-1': [
    {
      badge: 'CBSE 2024, 2022 (3M)',
      question: 'Find the general solution of the linear differential equation cos²x (dy/dx) + y = tan x (0 ≤ x < π/2).',
      answer:
        'Divide throughout by cos²x to get standard form: dy/dx + (sec²x) y = tan x · sec²x, where P = sec²x and Q = tan x · sec²x.\n' +
        'Integrating Factor: IF = e^(∫sec²x dx) = e^(tan x).\n' +
        'Solution: y · e^(tan x) = ∫ (tan x · sec²x) e^(tan x) dx + C.\n' +
        'Put t = tan x (dt = sec²x dx): ∫ t e^t dt = e^t(t − 1) + C ⇒ y = (tan x − 1) + C e^(−tan x).'
    }
  ],
  'math-sub-10-1': [
    {
      badge: 'CBSE 2023, 2021 (3M)',
      question: 'If a, b, c are unit vectors such that a + b + c = 0, find the value of a·b + b·c + c·a.',
      answer:
        'Given |a| = |b| = |c| = 1 and a + b + c = 0.\n' +
        'Take dot product of (a + b + c) with itself: |a + b + c|² = |a|² + |b|² + |c|² + 2(a·b + b·c + c·a) = 0.\n' +
        'Substitute 1 + 1 + 1 + 2(a·b + b·c + c·a) = 0 ⇒ a·b + b·c + c·a = −3/2.'
    }
  ],
  'math-sub-12-1': [
    {
      badge: 'CBSE 2024, 2022 (5M)',
      question: 'Outline the Corner-Point Method to solve a bounded Linear Programming Problem (LPP) graphically.',
      answer:
        'Plot each linear constraint as an equality line (using intercepts) and shade the common feasible region in Quadrant I (x ≥ 0, y ≥ 0).\n' +
        'Find coordinates of all vertices (corner points) of the bounded feasible polygon by solving intersecting boundary equations.\n' +
        'Evaluate objective function Z = ax + by at every corner point; the largest and smallest values give Z_max and Z_min (if two adjacent corners tie, every point on the segment joining them is optimal).'
    }
  ]
};

const APPLIED_MATHS_CURATED_QA = {
  'app-sub-1-2': [
    {
      badge: 'CBSE Applied 2024, 2022 (3M)',
      question: 'In what ratio must a grocer mix two varieties of tea costing ₹60/kg and ₹65/kg so that by selling the mixture at ₹68.20/kg he gains 10%?',
      answer:
        'First find Cost Price (mean price m) of 1 kg mixture from SP = ₹68.20 at 10% gain: m = 68.20 × (100 / 110) = ₹62/kg.\n' +
        'Apply Rule of Allegation with cheaper c = 60, dearer d = 65, mean m = 62.\n' +
        'Required ratio (Cheaper : Dearer) = (d − m) : (m − c) = (65 − 62) : (62 − 60) = 3 : 2.'
    }
  ],
  'app-sub-4-1': [
    {
      badge: 'CBSE Applied 2024, 2023 (5M)',
      question: 'The total cost C(x) = 0.005x³ − 0.02x² + 30x + 5000 and demand p(x) = 150 − 0.1x. Find Marginal Cost at x = 10 and condition for maximum profit.',
      answer:
        'Marginal Cost MC(x) = dC/dx = 0.015x² − 0.04x + 30; at x = 10, MC(10) = 1.5 − 0.4 + 30 = ₹31.10.\n' +
        'Total Revenue R(x) = p(x)·x = 150x − 0.1x² ⇒ Marginal Revenue MR(x) = dR/dx = 150 − 0.2x.\n' +
        'Profit P(x) = R(x) − C(x) is maximised when dP/dx = 0 (i.e. MR = MC) and d²P/dx² < 0.'
    }
  ],
  'app-sub-4-2': [
    {
      badge: 'CBSE Applied 2023, 2021 (4M)',
      question: 'If demand function is p = 25 − x² and market equilibrium output is x₀ = 3, find the Consumer Surplus (CS).',
      answer:
        'Equilibrium price at x₀ = 3: p₀ = 25 − 3² = 16, so total expenditure p₀x₀ = 16 × 3 = 48.\n' +
        'Consumer Surplus CS = ∫₀³ (25 − x²) dx − p₀x₀ = [25x − x³/3]₀³ − 48.\n' +
        'Evaluate: (75 − 9) − 48 = 66 − 48 = 18 units.'
    }
  ],
  'app-sub-5-1': [
    {
      badge: 'CBSE Applied 2024, 2022 (3M)',
      question: 'The mean and variance of a Binomial distribution X ~ B(n, p) are 4 and 4/3 respectively. Find n, p, and P(X ≥ 1).',
      answer:
        'Mean np = 4 and Variance npq = 4/3 ⇒ q = (npq)/(np) = (4/3)/4 = 1/3.\n' +
        'Therefore p = 1 − q = 2/3, and n = 4 / p = 4 / (2/3) = 6.\n' +
        'P(X ≥ 1) = 1 − P(X = 0) = 1 − q⁶ = 1 − (1/3)⁶ = 1 − 1/729 = 728/729.'
    }
  ],
  'app-sub-7-1': [
    {
      badge: 'CBSE Applied 2024, 2022 (4M)',
      question: 'Find the present value of a perpetuity of ₹900 payable at the end of each quarter if money is worth 8% p.a. compounded quarterly. Also state the Sinking Fund payment formula.',
      answer:
        'Quarterly periodic rate i = 8% / 4 = 2% = 0.02, and periodic payment R = ₹900.\n' +
        'Present Value of immediate perpetuity PV = R / i = 900 / 0.02 = ₹45,000.\n' +
        'For a Sinking Fund accumulating target future sum S in n periods at rate i, periodic deposit R = (S · i) / [(1 + i)ⁿ − 1].'
    }
  ]
};

function enrichMathsChapters(chapters, pyqKey, curatedMap) {
  return (chapters || []).map((ch) => {
    const subchapters = (ch.subchapters || []).map((sub) => {
      const pyqs = (PYQ_DATABASE?.[pyqKey] || [])
        .filter((q) => q.subtopicId === sub.id)
        .map((q, idx) => pyqToQaPair(q, idx));
      const curated = (curatedMap[sub.id] || []).map((q, idx) => ({
        number: `Q${pyqs.length + idx + 1}`,
        badge: q.badge,
        question: q.question,
        answer: q.answer
      }));

      const sections = (sub.sections || []).map((sec, sIdx) =>
        enrichSectionWithQa(sec, sub.id, sIdx === 0 ? [...pyqs, ...curated] : [])
      );

      return {
        ...sub,
        isImportant: true,
        examTag: 'Repeated Board Type & Formulas',
        sections
      };
    });

    return {
      ...ch,
      subchapters,
      tag: `${subchapters.length} core topic${subchapters.length > 1 ? 's' : ''} • Formulas & PYQs`
    };
  });
}

export const CLEAN_STANDARD_MATHS_VOL1 = enrichMathsChapters(
  MATHS_CHAPTERS_VOL1,
  'standard_maths',
  STANDARD_MATHS_CURATED_QA
);
export const CLEAN_STANDARD_MATHS_VOL2 = enrichMathsChapters(
  MATHS_CHAPTERS_VOL2,
  'standard_maths',
  STANDARD_MATHS_CURATED_QA
);

export const CLEAN_STANDARD_MATHS_SYLLABUS = {
  id: 'standard_maths',
  name: 'Standard Mathematics',
  code: '041',
  accentColor: '#2563EB',
  description: 'Exam-Focused CBSE Mathematics (041): Core Formulas, Repeated 3M/5M Board Problems & Method Steps',
  volumes: [
    {
      id: 'math-vol-1',
      title: 'NCERT Mathematics Volume 1',
      subtitle: 'Relations, Inverse Trig, Matrices, Determinants, Continuity & Derivatives (Important & PYQs)',
      chapters: CLEAN_STANDARD_MATHS_VOL1
    },
    {
      id: 'math-vol-2',
      title: 'NCERT Mathematics Volume 2',
      subtitle: 'Integrals, Differential Equations, Vectors, 3D Geometry, LPP & Probability (Important & PYQs)',
      chapters: CLEAN_STANDARD_MATHS_VOL2
    }
  ]
};

export const CLEAN_APPLIED_MATHS_VOL1 = enrichMathsChapters(
  APPLIED_MATHS_CHAPTERS_VOL1,
  'applied_maths',
  APPLIED_MATHS_CURATED_QA
);
export const CLEAN_APPLIED_MATHS_VOL2 = enrichMathsChapters(
  APPLIED_MATHS_CHAPTERS_VOL2,
  'applied_maths',
  APPLIED_MATHS_CURATED_QA
);

export const CLEAN_APPLIED_MATHS_SYLLABUS = {
  id: 'applied_maths',
  name: 'Applied Mathematics',
  code: '241',
  accentColor: '#059669',
  description: 'Exam-Focused CBSE Applied Mathematics (241): Modulo, Leontief Matrices, Marginal Calculus, Distributions & Financial Math',
  volumes: [
    {
      id: 'app-vol-1',
      title: 'CBSE Applied Mathematics Volume 1',
      subtitle: 'Modulo Arithmetic, Inequalities, Economic Matrices & Business Calculus (Important & PYQs)',
      chapters: CLEAN_APPLIED_MATHS_VOL1
    },
    {
      id: 'app-vol-2',
      title: 'CBSE Applied Mathematics Volume 2',
      subtitle: 'Probability Distributions, Inferential Stats, Financial Math & LPP (Important & PYQs)',
      chapters: CLEAN_APPLIED_MATHS_VOL2
    }
  ]
};
