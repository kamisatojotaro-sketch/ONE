// ============================================================================
// CBSE Class 12 Chemistry (043) — 2022–2026 & SQP 2026-27 Question Bank Addon
// Hand-verified MCQs, canonical Assertion-Reason (A-R), 2M/3M/5M & 4M Case Studies
// Every reaction, oxidation state, and numerical answer verified against NCERT.
// ============================================================================

const AR_OPTIONS = [
  'Both (A) and (R) are true and (R) is the correct explanation of (A).',
  'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A).',
  '(A) is true, but (R) is false.',
  '(A) is false and (R) is also false.'
];

export const CBSE_2026_CHEMISTRY_MCQS = [
  // --- Ch 1: Solutions ---
  {
    id: 'chem26-mcq-1-1', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-12',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'Assuming complete dissociation in dilute aqueous solution, which solute has the highest Van’t Hoff factor (i)?',
    options: ['KCl', 'K₂SO₄', 'Al₂(SO₄)₃', 'Urea'],
    correct: 2,
    explanation: 'Al₂(SO₄)₃ → 2Al³⁺ + 3SO₄²⁻ gives i = 5 (vs K₂SO₄ = 3, KCl = 2, Urea = 1).'
  },
  {
    id: 'chem26-mcq-1-2', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-5',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'When 25 mL of acetone and 25 mL of chloroform are mixed, the resulting solution volume is:',
    options: ['Exactly 50 mL', 'Less than 50 mL (negative deviation)', 'Greater than 50 mL (positive deviation)', 'Zero'],
    correct: 1,
    explanation: 'Acetone and chloroform form intermolecular H-bonds (stronger A–B attraction than A–A/B–B), giving negative deviation (ΔV_mix < 0, ΔH_mix < 0, maximum-boiling azeotrope).'
  },
  {
    id: 'chem26-mcq-1-3', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-2',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Henry’s law constants K_H (in kbar at 298 K) for four gases in water are: Ar (40.32), CO₂ (1.68), CH₄ (0.416), and HCHO (1.84 × 10⁻⁵). Which gas has the LOWEST solubility?',
    options: ['Ar', 'CO₂', 'CH₄', 'HCHO'],
    correct: 0,
    explanation: 'By Henry’s law p = K_H · x, at a given pressure solubility x is inversely proportional to K_H. Highest K_H (Ar = 40.32) means lowest solubility.'
  },
  {
    id: 'chem26-mcq-1-4', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-1',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which concentration term changes with temperature?',
    options: ['Molality (m)', 'Mole fraction (x)', 'Molarity (M)', 'Mass percentage (w/w %)'],
    correct: 2,
    explanation: 'Molarity depends on solution volume (V), which expands with temperature; m, x, and w/w % involve only mass and are temperature-independent.'
  },
  {
    id: 'chem26-ar-1-1', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-11',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Red blood cells swell and burst when placed in a 0.5% (m/V) aqueous NaCl solution.\nReason (R): 0.5% NaCl is hypotonic relative to blood cells (0.9% NaCl), so water enters RBCs by osmosis.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Normal saline isotonic with RBCs is 0.9% (m/V) NaCl. A 0.5% solution is hypotonic, causing endosmosis and haemolysis. (R) correctly explains (A).'
  },

  // --- Ch 2: Electrochemistry ---
  {
    id: 'chem26-mcq-2-1', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-7',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'numerical',
    question: 'The charge (in Faradays) required to reduce 1 mol of Cr₂O₇²⁻ to Cr³⁺ in acidic medium is:',
    options: ['3 F', '5 F', '6 F', '2 F'],
    correct: 2,
    explanation: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. One mole of dichromate requires 6 mol of electrons = 6 F.'
  },
  {
    id: 'chem26-mcq-2-2', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-12',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'During electrolysis of concentrated aqueous NaCl solution using inert electrodes, the products at the cathode and anode are respectively:',
    options: ['Na and Cl₂', 'H₂ and O₂', 'H₂ and Cl₂', 'Na and O₂'],
    correct: 2,
    explanation: 'At cathode, H⁺/H₂O is reduced preferentially to H₂ gas (pH rises as OH⁻ accumulates). At anode, Cl⁻ is oxidised to Cl₂ due to overpotential of O₂.'
  },
  {
    id: 'chem26-mcq-2-3', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-9',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'numerical',
    question: 'Converting 1 S m² mol⁻¹ into S cm² mol⁻¹ gives:',
    options: ['10² S cm² mol⁻¹', '10⁴ S cm² mol⁻¹', '10⁻⁴ S cm² mol⁻¹', '10³ S cm² mol⁻¹'],
    correct: 1,
    explanation: '1 m² = (100 cm)² = 10⁴ cm², so 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹.'
  },
  {
    id: 'chem26-mcq-2-4', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Why is alternating current (AC) used instead of direct current (DC) to measure the resistance of an ionic solution with a conductivity bridge?',
    options: [
      'AC increases ion mobility',
      'DC changes the composition/concentration of the solution due to electrolysis',
      'DC cannot pass through ionic solutions',
      'AC eliminates cell constant completely'
    ],
    correct: 1,
    explanation: 'Using DC causes electrolysis and polarisation at the electrodes, altering ionic concentration continuously; AC avoids net electrolysis.'
  },
  {
    id: 'chem26-ar-2-1', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-9',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): On dilution, conductivity (κ) of an electrolytic solution decreases while molar conductivity (Λ_m) increases.\nReason (R): On dilution, the number of ions per unit volume decreases, while total volume V containing 1 mol electrolyte increases sharply.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'κ depends on ions per unit volume (drops on dilution). Λ_m = κ × V increases because the increase in V outweighs the drop in κ. (R) correctly explains (A).'
  },

  // --- Ch 3: Chemical Kinetics ---
  {
    id: 'chem26-mcq-3-1', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-2',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'For the reaction H₂ + Br₂ → 2HBr with rate law Rate = k[H₂][Br₂]^(1/2), the overall order and unit of rate constant k are:',
    options: [
      '2 and mol⁻¹ L s⁻¹',
      '3/2 and mol⁻¹/² L¹/² s⁻¹',
      '1/2 and mol¹/² L⁻¹/² s⁻¹',
      '1 and s⁻¹'
    ],
    correct: 1,
    explanation: 'Order n = 1 + 1/2 = 3/2. Unit of k = (mol L⁻¹)^(1−n) s⁻¹ = (mol L⁻¹)^(−1/2) s⁻¹ = mol⁻¹/² L¹/² s⁻¹.'
  },
  {
    id: 'chem26-mcq-3-2', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-3',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'numerical',
    question: 'For a first-order reaction, the ratio t_{99%} / t_{90%} is:',
    options: ['10', '2', '3', '1.5'],
    correct: 1,
    explanation: 't_{99%} = (2.303/k) log(100/1) = 2 × (2.303/k). t_{90%} = (2.303/k) log(100/10) = 1 × (2.303/k). Ratio = 2.'
  },
  {
    id: 'chem26-mcq-3-3', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-3',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'For a zero-order reaction, a plot of reactant concentration [R] vs time t is a straight line with:',
    options: ['Slope = +k', 'Slope = −k and intercept = [R]₀', 'Slope = −k/2.303', 'Zero slope'],
    correct: 1,
    explanation: 'Integrated zero-order law: [R] = −kt + [R]₀, matching y = mx + c with slope = −k and y-intercept = [R]₀.'
  },
  {
    id: 'chem26-mcq-3-4', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-4',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The slope of a plot of ln k versus 1/T (Arrhenius plot) is equal to:',
    options: ['−E_a / (2.303 R)', '−E_a / R', '+E_a / R', 'ln A'],
    correct: 1,
    explanation: 'ln k = −(E_a/R)(1/T) + ln A. Note the factor 2.303 appears only for log₁₀ k vs 1/T, NOT for ln k vs 1/T!'
  },
  {
    id: 'chem26-ar-3-1', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-4',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): A positive catalyst increases the rate of a reaction without altering its enthalpy change ΔH or Gibbs free energy ΔG.\nReason (R): A catalyst provides an alternative reaction pathway with a lower activation energy E_a for both forward and reverse reactions equally.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Lowering both E_a(fwd) and E_a(rev) equally speeds up reaching equilibrium without shifting reactant/product energies (ΔH, ΔG, K unchanged). (R) correctly explains (A).'
  },

  // --- Ch 4: d- and f-Block Elements ---
  {
    id: 'chem26-mcq-4-1', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-1',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which set of Group 12 elements is NOT regarded as true transition elements?',
    options: ['Sc, Ti, V', 'Zn, Cd, Hg', 'Fe, Co, Ni', 'Cu, Ag, Au'],
    correct: 1,
    explanation: 'Zn, Cd, and Hg have completely filled d¹⁰ orbitals in both ground state and common +2 oxidation state, so they are excluded from transition elements.'
  },
  {
    id: 'chem26-mcq-4-2', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-4',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The intense purple colour of KMnO₄ is caused by:',
    options: ['d–d transitions in Mn⁷⁺', 'Ligand-to-metal charge transfer (O → Mn)', 'f–f transitions', 'Presence of unpaired d-electrons'],
    correct: 1,
    explanation: 'Mn⁷⁺ is 3d⁰ (zero d-electrons!), so d–d transition is impossible. Its deep purple colour comes from O → Mn ligand-to-metal charge transfer.'
  },
  {
    id: 'chem26-mcq-4-3', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-7',
    year: 'SQP 2026-27', difficulty: 'hard', questionStyle: 'conceptual',
    question: 'When KMnO₄ oxidises iodide ions (I⁻) in a weakly alkaline / neutral medium, iodide is converted into:',
    options: ['I₂', 'IO₃⁻ (iodate)', 'IO₄⁻', 'HI'],
    correct: 1,
    explanation: 'Classic CBSE trap! In ACIDIC medium: I⁻ → I₂. In NEUTRAL / ALKALINE medium: 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻ (iodate)!'
  },
  {
    id: 'chem26-mcq-4-4', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-10',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Why does CuI₂ not exist in aqueous chemistry?',
    options: [
      'Cu⁺ is unstable in all compounds',
      'Cu²⁺ oxidises I⁻ ions rapidly to I₂, precipitating CuI instead',
      'I⁻ is too small to bond with Cu²⁺',
      'CuI₂ is violently explosive'
    ],
    correct: 1,
    explanation: 'Cu²⁺ spontaneously oxidises I⁻ to I₂: 2Cu²⁺ + 4I⁻ → 2CuI(s) + I₂(s).'
  },
  {
    id: 'chem26-ar-4-1', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-5',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Zirconium (Zr, 4d) and Hafnium (Hf, 5d) possess nearly identical atomic radii (160 pm and 159 pm).\nReason (R): Due to lanthanoid contraction, poor shielding by 4f electrons pulls the outer electrons of 5d elements closer to the nucleus.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Imperfect shielding of nuclear charge by 4f electrons across lanthanoids offsets the expected extra shell size increase in 5d elements. (R) correctly explains (A).'
  },

  // --- Ch 5: Coordination Compounds ---
  {
    id: 'chem26-mcq-5-1', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-4',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Which pair correctly lists the hybridisation, geometry, and magnetism of [Ni(CN)₄]²⁻ and [NiCl₄]²⁻?',
    options: [
      'Both sp³, tetrahedral, paramagnetic',
      'dsp² (square planar, diamagnetic) and sp³ (tetrahedral, paramagnetic)',
      'sp³ (tetrahedral, paramagnetic) and dsp² (square planar, diamagnetic)',
      'Both dsp², square planar, diamagnetic'
    ],
    correct: 1,
    explanation: 'Ni²⁺ is 3d⁸. Strong-field CN⁻ pairs electrons → dsp², square planar, diamagnetic. Weak-field Cl⁻ leaves 2 unpaired electrons → sp³, tetrahedral, paramagnetic (2.83 BM).'
  },
  {
    id: 'chem26-mcq-5-2', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-5',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'If the octahedral crystal field splitting energy Δ_o for a given metal ion and ligand is 18,000 cm⁻¹, the corresponding tetrahedral splitting Δ_t is:',
    options: ['40,500 cm⁻¹', '8,000 cm⁻¹', '9,000 cm⁻¹', '12,000 cm⁻¹'],
    correct: 1,
    explanation: 'Δ_t = (4/9) Δ_o = (4/9) × 18,000 = 8,000 cm⁻¹. Because Δ_t is always smaller than pairing energy P, low-spin tetrahedral complexes do not form.'
  },
  {
    id: 'chem26-mcq-5-3', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-2',
    year: 'CBSE 2024', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'One mole of CoCl₃·4NH₃ reacts with excess AgNO₃ to precipitate exactly 1 mole of AgCl. Its coordination formula is:',
    options: ['[Co(NH₃)₄Cl]Cl₂', '[Co(NH₃)₄Cl₂]Cl', '[Co(NH₃)₄]Cl₃', '[Co(NH₃)₄Cl₃]'],
    correct: 1,
    explanation: '1 mol AgCl indicates 1 ionisable Cl⁻ outside the coordination sphere, giving [Co(NH₃)₄Cl₂]Cl (coordination number 6).'
  },
  {
    id: 'chem26-mcq-5-4', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-2',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The denticity and donor atoms of the EDTA⁴⁻ ligand are respectively:',
    options: ['Tetradentate (4 O)', 'Hexadentate (2 N + 4 O)', 'Bidentate (2 N)', 'Hexadentate (4 N + 2 O)'],
    correct: 1,
    explanation: 'Ethylenediaminetetraacetate (EDTA⁴⁻) is hexadentate, coordinating through 2 nitrogen atoms and 4 carboxylate oxygen atoms.'
  },
  {
    id: 'chem26-ar-5-1', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Both cis- and trans-isomers of [Co(en)₂Cl₂]⁺ are optically active.\nReason (R): The trans-isomer lacks a plane of symmetry.',
    options: AR_OPTIONS, correct: 3,
    explanation: 'Both statements are false. Only the cis-isomer is optically active (non-superimposable mirror image); the trans-isomer has planes of symmetry and is optically inactive.'
  },

  // --- Ch 6: Haloalkanes & Haloarenes ---
  {
    id: 'chem26-mcq-6-1', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-5',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Reaction of an alkyl halide with alcoholic AgCN yields predominantly:',
    options: ['Alkyl cyanide (R–CN)', 'Alkyl isocyanide (R–NC)', 'Alkene', 'Amine'],
    correct: 1,
    explanation: 'AgCN is predominantly covalent so only nitrogen’s lone pair is free to attack, giving isocyanide (R–NC). Ionic KCN yields cyanide (R–CN).'
  },
  {
    id: 'chem26-mcq-6-2', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-2',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Which compound has the highest dipole moment?',
    options: ['CH₃F', 'CH₃Cl', 'CH₃Br', 'CH₃I'],
    correct: 1,
    explanation: 'CH₃Cl (1.86 D) > CH₃F (1.85 D) because the longer C–Cl bond length outweighs fluorine’s greater electronegativity in μ = q × d.'
  },
  {
    id: 'chem26-mcq-6-3', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-5',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'In nucleophilic aromatic substitution (ArSₙ) of chlorobenzene, placing a −NO₂ group sharply increases reaction rate when positioned at:',
    options: ['Meta position only', 'Ortho and para positions', 'All positions equally', 'It always slows down the reaction'],
    correct: 1,
    explanation: 'An electron-withdrawing −NO₂ at ortho/para positions directly delocalises and stabilises the negative charge of the carbanion intermediate.'
  },
  {
    id: 'chem26-ar-6-1', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Benzyl chloride undergoes Sₙ1 hydrolysis faster than ethyl chloride.\nReason (R): The benzyl carbocation formed as intermediate is strongly stabilised by resonance.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Resonance across the benzene ring greatly stabilises C₆H₅CH₂⁺, making Sₙ1 rapid. (R) correctly explains (A).'
  },

  // --- Ch 7: Alcohols, Phenols & Ethers ---
  {
    id: 'chem26-mcq-7-1', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-6',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Heating tert-butyl methyl ether [(CH₃)₃C–O–CH₃] with anhydrous HI yields:',
    options: [
      '(CH₃)₃C–OH and CH₃I',
      '(CH₃)₃C–I and CH₃OH',
      '(CH₃)₂C=CH₂ and CH₃I',
      'No reaction'
    ],
    correct: 1,
    explanation: 'With a 3° alkyl group, cleavage follows an Sₙ1 mechanism via the stable tert-butyl carbocation (CH₃)₃C⁺, so I⁻ attaches to the 3° carbon → (CH₃)₃C–I + CH₃OH!'
  },
  {
    id: 'chem26-mcq-7-2', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-6',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Reaction of (CH₃)₃C–Br with sodium methoxide (CH₃ONa) gives mainly:',
    options: ['tert-butyl methyl ether', '2-methylpropene (alkene)', 'Methanol + ethane', 'Dimethyl ether'],
    correct: 1,
    explanation: 'Williamson synthesis fails with 3° alkyl halides because strong alkoxide base induces β-elimination to form the alkene 2-methylpropene instead of Sₙ2 substitution.'
  },
  {
    id: 'chem26-mcq-7-3', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-2',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Industrial manufacture of phenol from cumene (isopropylbenzene) yields phenol along with which valuable by-product?',
    options: ['Ethanol', 'Acetone (propanone)', 'Benzaldehyde', 'Acetic acid'],
    correct: 1,
    explanation: 'Cumene → cumene hydroperoxide —(H⁺/H₂O)→ phenol + acetone (major industrial source of acetone).'
  },
  {
    id: 'chem26-ar-7-1', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): o-Nitrophenol is steam volatile whereas p-nitrophenol is less volatile and has a higher boiling point.\nReason (R): o-Nitrophenol exhibits intramolecular H-bonding while p-nitrophenol shows intermolecular H-bonding.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Intramolecular chelation prevents association between molecules of o-nitrophenol, lowering boiling point and making it steam volatile. (R) correctly explains (A).'
  },

  // --- Ch 8: Aldehydes, Ketones & Carboxylic Acids ---
  {
    id: 'chem26-mcq-8-1', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Which reagent distinguishes between ethanal (CH₃CHO) and benzaldehyde (C₆H₅CHO)?',
    options: ['2,4-DNP', 'Tollens’ reagent', 'Fehling’s solution', 'Both Tollens’ and 2,4-DNP'],
    correct: 2,
    explanation: 'Classic trap! Both give Tollens’ (+) and 2,4-DNP (+). However, Fehling’s solution oxidises ONLY aliphatic aldehydes (ethanal gives red Cu₂O ppt; aromatic benzaldehyde does NOT react!).'
  },
  {
    id: 'chem26-mcq-8-2', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-3',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Sodium borohydride (NaBH₄) reduces which functional group cleanly without affecting an ester group in the same molecule?',
    options: ['–COOH', '–C=O (aldehyde or ketone)', '–NO₂', '–COOR'],
    correct: 1,
    explanation: 'NaBH₄ is a mild chemoselective reducing agent that reduces aldehydes and ketones while leaving esters, acids, and nitro groups intact.'
  },
  {
    id: 'chem26-mcq-8-3', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which carboxylic acid does NOT undergo the Hell–Volhard–Zelinsky (HVZ) reaction?',
    options: ['Acetic acid', 'Propanoic acid', 'Formic acid (HCOOH)', 'Butanoic acid'],
    correct: 2,
    explanation: 'HVZ requires an α-hydrogen atom next to –COOH. Formic acid (H–COOH) has no α-carbon / α-H, so it fails HVZ.'
  },
  {
    id: 'chem26-ar-8-1', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-5',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Benzoic acid does not undergo Friedel–Crafts alkylation or acylation.\nReason (R): The carboxyl group (–COOH) is strongly deactivating and bonds tightly to the Lewis acid catalyst anhyd. AlCl₃.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Both the strong electron-withdrawing effect of –COOH and complexation of catalyst AlCl₃ with the carboxyl group prevent Friedel–Crafts reaction. (R) correctly explains (A).'
  },

  // --- Ch 9: Amines ---
  {
    id: 'chem26-mcq-9-1', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-2',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'The correct order of basic strength of ethyl-substituted amines in aqueous solution is:',
    options: [
      '(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂ > NH₃',
      '(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃',
      '(C₂H₅)₂NH > C₂H₅NH₂ > (C₂H₅)₃N > NH₃',
      'NH₃ > C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N'
    ],
    correct: 1,
    explanation: 'Remember 231 for ethyl amines in water: 2° > 3° > 1° > NH₃ (for methyl amines in water it is 213: 2° > 1° > 3° > NH₃!).'
  },
  {
    id: 'chem26-mcq-9-2', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-4',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'On direct nitration of aniline with conc. HNO₃ / H₂SO₄ at 288 K, a surprisingly large amount (47%) of m-nitroaniline forms because:',
    options: [
      '–NH₂ is inherently meta-directing',
      'In strongly acidic medium, aniline protonates to the meta-directing anilinium ion (–NH₃⁺)',
      'HNO₃ oxidises the ring at ortho positions',
      'Para position is sterically blocked'
    ],
    correct: 1,
    explanation: 'Aniline forms anilinium ion (C₆H₅NH₃⁺), which is meta-directing, giving 51% para, 47% meta, and 2% ortho. Protect –NH₂ via acetylation first to obtain pure p-nitroaniline.'
  },
  {
    id: 'chem26-mcq-9-3', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-1',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Gabriel phthalimide synthesis cannot be used to prepare:',
    options: ['Methylamine', 'Ethylamine', 'Aniline (primary aromatic amine)', 'Propan-1-amine'],
    correct: 2,
    explanation: 'Aryl halides do not undergo nucleophilic substitution (Sₙ2) with the phthalimide anion due to partial C–X double-bond character.'
  },
  {
    id: 'chem26-ar-9-1', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-2',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): p-Nitroaniline is a weaker base than aniline, while p-toluidine is stronger.\nReason (R): Lower pK_b value indicates a stronger base.',
    options: AR_OPTIONS, correct: 1,
    explanation: 'Both statements are true, but (R) merely defines the pK_b scale; it does not explain why −NO₂ (−R/−I) lowers electron density on N while −CH₃ (+I/+H) raises it.'
  },

  // --- Ch 10: Biomolecules ---
  {
    id: 'chem26-mcq-10-1', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-1',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The anomeric carbon atom in glucose (pyranose ring) and fructose (furanose ring) are respectively:',
    options: ['C-1 and C-1', 'C-1 and C-2', 'C-2 and C-1', 'C-5 and C-2'],
    correct: 1,
    explanation: 'The hemiacetal/hemiketal carbonyl carbon is C-1 in aldose glucose and C-2 in ketose fructose.'
  },
  {
    id: 'chem26-mcq-10-2', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-1',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Sucrose is a non-reducing sugar because:',
    options: [
      'It contains only ketose units',
      'Both reducing groups (C-1 of α-D-glucose and C-2 of β-D-fructose) are locked in the glycosidic linkage',
      'It does not dissolve in water',
      'It lacks hydroxyl groups'
    ],
    correct: 1,
    explanation: 'With both anomeric carbons tied up in the C1–C2 glycosidic bond, sucrose cannot open to expose a free aldehyde/ketone group and fails Tollens’ and Fehling’s tests.'
  },
  {
    id: 'chem26-mcq-10-3', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-2',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which naturally occurring α-amino acid is optically inactive?',
    options: ['Alanine', 'Glycine', 'Valine', 'Glutamic acid'],
    correct: 1,
    explanation: 'Glycine (H₂N–CH₂–COOH) lacks a chiral α-carbon because two identical H atoms are bonded to it.'
  },
  {
    id: 'chem26-ar-10-1', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Vitamin C cannot be stored in the human body and must be supplied regularly in diet.\nReason (R): Vitamin C (ascorbic acid) is water-soluble and is readily excreted through urine.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Water-soluble vitamins (except Vitamin B₁₂, stored in liver) cannot be stored in tissues and are excreted in urine. (R) correctly explains (A).'
  }
];

export const CBSE_2026_CHEMISTRY_PYQS = [
  // --- Ch 1: Solutions ---
  {
    id: 'chem26-pyq-1-cs', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-10',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Osmotic Pressure & Blood Tonicity: Osmotic pressure π = iCRT is measured in desalination plants (reverse osmosis) and to find molar masses of polymers/proteins.\n(i) Why is osmotic pressure preferred over ΔT_b or ΔT_f for determining molar mass of polymers? (1M)\n(ii) Name the semipermeable membrane commonly used in desalination by reverse osmosis. (1M)\n(iii) Calculate the osmotic pressure (in atm) of a 0.1 M aqueous CaCl₂ solution at 300 K assuming complete dissociation (R = 0.0821 L·atm·mol⁻¹·K⁻¹). (2M)',
    solution: `(i) Advantage for polymers:
• Measurable magnitude even for very dilute solutions (at room temperature), preventing denaturation of biomolecules/proteins and avoiding tiny hard-to-measure ΔT values.

(ii) Reverse osmosis membrane:
Cellulose acetate membrane.

(iii) Osmotic pressure numerical:
CaCl₂ → Ca²⁺ + 2Cl⁻ ⇒ i = 3.
π = iCRT = 3 × 0.1 × 0.0821 × 300 = 7.389 atm.`
  },
  {
    id: 'chem26-pyq-1-3m', chapterId: 'chem-ch-1', subtopicId: 'chem-sub-1-12',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (3 Marks)',
    question: '2 g of benzoic acid (C₆H₅COOH, M = 122 g/mol) dissolved in 25 g of benzene shows a depression in freezing point equal to 1.62 K (K_f = 4.9 K·kg·mol⁻¹). Find the Van’t Hoff factor i and percentage dimerisation of benzoic acid.',
    solution: `1. Observed molar mass:
M_obs = (1000 × K_f × w₂) / (ΔT_f × w₁) = (1000 × 4.9 × 2) / (1.62 × 25) = 241.98 g/mol.

2. Van’t Hoff factor:
i = M_normal / M_obs = 122 / 241.98 ≈ 0.504.

3. Percentage dimerisation (n = 2):
α = (1 − i) / (1 − 1/n) = (1 − 0.504) / 0.5 = 0.992 ⇒ 99.2% associated into dimers.`
  },

  // --- Ch 2: Electrochemistry ---
  {
    id: 'chem26-pyq-2-cs', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-10',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'SQP 2026-27 (4 Marks)',
    question: 'Case Study — Lead Storage Battery & H₂–O₂ Fuel Cell: Vehicles rely on secondary lead storage batteries, while spacecraft rely on H₂–O₂ fuel cells.\n(i) Write the overall discharging reaction of a lead storage battery. (1M)\n(ii) What happens to the density/specific gravity of H₂SO₄ during discharging vs recharging? (1M)\n(iii) Write the anode and cathode half-reactions of an alkaline H₂–O₂ fuel cell and give one key advantage over thermal power plants. (2M)',
    solution: `(i) Lead storage overall discharge:
Pb(s) + PbO₂(s) + 2H₂SO₄(aq) → 2PbSO₄(s) + 2H₂O(l).

(ii) Density of H₂SO₄:
Decreases during discharging (acid consumed, water formed); increases during recharging (acid regenerated).

(iii) H₂–O₂ fuel cell:
• Anode: 2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻
• Cathode: O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)
• Advantage: High efficiency (~70% vs ~40% thermal) and pollution-free (only water is produced).`
  },
  {
    id: 'chem26-pyq-2-5m', chapterId: 'chem-ch-2', subtopicId: 'chem-sub-2-4',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (5 Marks)',
    question: '(a) Calculate E_cell, Δ_rG°, and log K_c at 298 K for the Daniell cell: Zn(s) | Zn²⁺(0.1 M) ∥ Cu²⁺(0.01 M) | Cu(s). Given E°(Zn²⁺/Zn) = −0.76 V, E°(Cu²⁺/Cu) = +0.34 V, F = 96500 C/mol.\n(b) State Kohlrausch’s law and write Λ°_m(CH₃COOH) using HCl, NaCl, and CH₃COONa.',
    solution: `(a) Nernst, ΔG°, and K_c:
• E°_cell = 0.34 − (−0.76) = 1.10 V (n = 2).
• E_cell = 1.10 − (0.059/2) log([Zn²⁺]/[Cu²⁺]) = 1.10 − 0.0295 log(0.1/0.01) = 1.10 − 0.0295 = 1.0705 V.
• Δ_rG° = −nFE°_cell = −2 × 96500 × 1.10 = −212.3 kJ/mol.
• log K_c = (n E°_cell)/0.059 = 2.20 / 0.059 ≈ 37.29.

(b) Kohlrausch’s Law:
Limiting molar conductivity of an electrolyte is the sum of individual limiting ionic conductivities of its cation and anion.
Λ°_m(CH₃COOH) = Λ°_m(CH₃COONa) + Λ°_m(HCl) − Λ°_m(NaCl).`
  },

  // --- Ch 3: Chemical Kinetics ---
  {
    id: 'chem26-pyq-3-cs', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-3',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Order & Pseudo-First-Order Kinetics: Acid-catalysed hydrolysis of acetyl chloride or ethyl acetate in large excess of water follows pseudo-first-order kinetics.\n(i) Why does the reaction behave as first order even though two reactants participate? (1M)\n(ii) Write the formula for half-life t_{1/2} of a first-order reaction and state whether it depends on initial concentration [R]₀. (1M)\n(iii) Prove that for a first-order reaction, t_{99.9%} ≈ 10 × t_{1/2}. (2M)',
    solution: `(i) Pseudo-first-order reason:
Water is present in large excess, so its concentration remains practically constant during the reaction and gets absorbed into the effective rate constant k′ = k[H₂O].

(ii) First-order half-life:
t_{1/2} = 0.693 / k — strictly INDEPENDENT of initial concentration [R]₀.

(iii) Proof:
• t_{99.9%} = (2.303/k) log(100/0.1) = (2.303/k) log 1000 = (2.303 × 3)/k = 6.909 / k.
• t_{1/2} = 0.693 / k.
• Ratio t_{99.9%} / t_{1/2} = 6.909 / 0.693 ≈ 9.97 ≈ 10.`
  },
  {
    id: 'chem26-pyq-3-3m', chapterId: 'chem-ch-3', subtopicId: 'chem-sub-3-4',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (3 Marks)',
    question: 'The rate of a reaction quadruples when the temperature rises from 293 K to 313 K. Calculate its activation energy E_a (log 4 = 0.6021, R = 8.314 J·mol⁻¹·K⁻¹).',
    solution: `Using Arrhenius two-temperature equation:
log(k₂/k₁) = [E_a / (2.303 R)] × [(T₂ − T₁)/(T₁T₂)]
0.6021 = [E_a / (2.303 × 8.314)] × [20 / (293 × 313)]
E_a = (0.6021 × 19.147 × 91709) / 20 ≈ 52,860 J/mol = 52.86 kJ/mol.`
  },

  // --- Ch 4: d- and f-Block Elements ---
  {
    id: 'chem26-pyq-4-cs', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-7',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Potassium Dichromate & Permanganate: K₂Cr₂O₇ (orange) and KMnO₄ (purple) are vital industrial oxidants sensitive to pH.\n(i) What colour change occurs when NaOH is added to an orange solution of K₂Cr₂O₇? Write the balanced ionic equation. (1M)\n(ii) Why is H₂SO₄ preferred over HCl for acidifying KMnO₄ titrations? (1M)\n(iii) Write balanced acidic-medium ionic equations for oxidation of (a) Fe²⁺ and (b) C₂O₄²⁻ by MnO₄⁻. (2M)',
    solution: `(i) Orange → Yellow:
Cr₂O₇²⁻ (orange) + 2OH⁻ → 2CrO₄²⁻ (yellow) + H₂O.

(ii) Why not HCl:
KMnO₄ oxidises HCl into toxic Cl₂ gas, corrupting titration endpoint readings.

(iii) Balanced ionic equations:
(a) MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O
(b) 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O`
  },
  {
    id: 'chem26-pyq-4-2m', chapterId: 'chem-ch-4', subtopicId: 'chem-sub-4-8',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (2 Marks)',
    question: 'Explain why E°(Cu²⁺/Cu) is uniquely positive (+0.34 V) among the 3d transition metals, and calculate the spin-only magnetic moment of Mn²⁺ (Z = 25).',
    solution: `• Copper E°: High enthalpy of atomisation (Δ_aH°) and ionisation enthalpy are NOT fully compensated by its low hydration enthalpy (Δ_hydH°), making E°(Cu²⁺/Cu) positive.
• Mn²⁺ (3d⁵): 5 unpaired electrons ⇒ μ = √(n(n+2)) = √(5 × 7) = √35 ≈ 5.92 BM.`
  },

  // --- Ch 5: Coordination Compounds ---
  {
    id: 'chem26-pyq-5-cs', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Spectrochemical Series & Colour: Cr³⁺ complexes with Cl⁻, H₂O, NH₃, and CN⁻ absorb at 13640, 17830, 21680, and 26280 cm⁻¹ respectively.\n(i) Arrange these four ligands in increasing order of crystal field splitting strength. (1M)\n(ii) Why does [Ti(H₂O)₆]Cl₃ become colourless upon strong heating? (1M)\n(iii) Write the electronic configurations (t₂g / e_g) of a d⁴ ion for (a) Δ_o > P and (b) Δ_o < P. (2M)',
    solution: `(i) Ligand strength order:
Cl⁻ < H₂O < NH₃ < CN⁻ (larger Δ_o absorbs higher wavenumber / shorter wavelength).

(ii) Heating [Ti(H₂O)₆]Cl₃:
Water ligands are lost as steam, eliminating crystal-field splitting of the 3d orbitals, so d–d transition stops and the compound turns colourless.

(iii) d⁴ configurations:
(a) Strong field (Δ_o > P, low spin): t₂g⁴ e_g⁰ (2 unpaired electrons).
(b) Weak field (Δ_o < P, high spin): t₂g³ e_g¹ (4 unpaired electrons).`
  },
  {
    id: 'chem26-pyq-5-5m', chapterId: 'chem-ch-5', subtopicId: 'chem-sub-5-4',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (5 Marks)',
    question: '(a) Using VBT, predict hybridisation, geometry, and magnetic behaviour of [Co(NH₃)₆]³⁺ and [CoF₆]³⁻.\n(b) Write IUPAC names for K₃[Fe(CN)₆] and [Pt(NH₃)₂Cl₂].\n(c) Explain synergic bonding in metal carbonyls.',
    solution: `(a) VBT (Co³⁺ = 3d⁶):
• [Co(NH₃)₆]³⁺ (strong NH₃): pairing occurs → d²sp³, inner-orbital octahedral, diamagnetic (0 unpaired e⁻).
• [CoF₆]³⁻ (weak F⁻): no pairing → sp³d², outer-orbital octahedral, paramagnetic (4 unpaired e⁻, 4.90 BM).

(b) IUPAC names:
• K₃[Fe(CN)₆]: Potassium hexacyanidoferrate(III)
• [Pt(NH₃)₂Cl₂]: Diamminedichloridoplatinum(II)

(c) Synergic bonding:
M–C σ-bond forms by donation of lone pair from CO carbon into vacant metal d-orbital; M–C π-bond (back-bonding) forms by donation of filled metal d-electrons back into vacant π* antibonding orbital of CO, mutually strengthening the bond.`
  },

  // --- Ch 6: Haloalkanes & Haloarenes ---
  {
    id: 'chem26-pyq-6-cs', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Sₙ1 vs Sₙ2 & Chlorobenzene: Consider CH₃Br, (CH₃)₃CBr, and C₆H₅Cl.\n(i) Which reacts fastest by Sₙ1 and why? (1M)\n(ii) What stereochemical outcome occurs in Sₙ2 vs Sₙ1 on an optically active halide? (1M)\n(iii) Give two reasons why chlorobenzene resists nucleophilic substitution under mild conditions. (2M)',
    solution: `(i) Fastest Sₙ1:
(CH₃)₃CBr — forms a stable 3° carbocation intermediate via inductive and hyperconjugative stabilisation.

(ii) Stereochemistry:
• Sₙ2: 100% Walden inversion of configuration.
• Sₙ1: Racemisation (roughly 50:50 retention + inversion).

(iii) Why chlorobenzene resists ArSₙ:
1. Resonance gives partial C–Cl double-bond character (harder to break).
2. Carbon is sp²-hybridised (more electronegative, shorter/stronger C–Cl bond). (Also instability of phenyl cation and repulsion of nucleophile by electron-rich π-cloud.)`
  },
  {
    id: 'chem26-pyq-6-3m', chapterId: 'chem-ch-6', subtopicId: 'chem-sub-6-3',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: 'Write balanced equations for: (a) Finkelstein reaction, (b) Swarts reaction, and (c) Wurtz–Fittig reaction.',
    solution: `(a) Finkelstein: R–Cl + NaI —(dry acetone)→ R–I + NaCl(s)
(b) Swarts: CH₃Br + AgF → CH₃F + AgBr(s)  (also Hg₂F₂, CoF₂, SbF₃)
(c) Wurtz–Fittig: C₆H₅–Cl + 2Na + Cl–CH₃ —(dry ether)→ C₆H₅–CH₃ (toluene) + 2NaCl`
  },

  // --- Ch 7: Alcohols, Phenols & Ethers ---
  {
    id: 'chem26-pyq-7-cs', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Ethanol Dehydration & Phenols: Ethanol heated with conc. H₂SO₄ gives different major products at 443 K vs 413 K.\n(i) Name the major products at 443 K and at 413 K. (1M)\n(ii) Which step is the slowest (rate-determining) step in acid-catalysed dehydration to ethene? (1M)\n(iii) Arrange p-nitrophenol, phenol, and p-cresol in increasing order of acidic strength with reason. (2M)',
    solution: `(i) Products:
• 443 K (170 °C): Ethene (CH₂=CH₂, elimination).
• 413 K (140 °C): Diethyl ether (C₂H₅OC₂H₅, nucleophilic substitution).

(ii) Slowest step:
Formation of the ethyl carbocation (loss of H₂O from protonated ethanol, C₂H₅OH₂⁺ → C₂H₅⁺ + H₂O).

(iii) Acidity order:
p-cresol < phenol < p-nitrophenol.
Electron-withdrawing −NO₂ stabilises the phenoxide ion (increases acidity); electron-donating −CH₃ destabilises phenoxide ion (decreases acidity).`
  },
  {
    id: 'chem26-pyq-7-2m', chapterId: 'chem-ch-7', subtopicId: 'chem-sub-7-7',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (2 Marks)',
    question: 'How will you distinguish between propan-1-ol, propan-2-ol, and 2-methylpropan-2-ol using the Lucas test?',
    solution: `Treat each with Lucas reagent (conc. HCl + anhyd. ZnCl₂):
• 2-Methylpropan-2-ol (3°): Immediate cloudiness / turbidity.
• Propan-2-ol (2°): Turbidity appears in ~5 minutes.
• Propan-1-ol (1°): No turbidity at room temperature (only on heating).`
  },

  // --- Ch 8: Aldehydes, Ketones & Carboxylic Acids ---
  {
    id: 'chem26-pyq-8-cs', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-4',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Carbonyl Reactivity & Identification: An organic compound A (C₉H₁₀O) forms a 2,4-DNP derivative, reduces Tollens’ reagent, undergoes Cannizzaro reaction, and gives 1,2-benzenedicarboxylic acid (phthalic acid) on vigorous oxidation.\n(i) Which functional group is confirmed by 2,4-DNP (+) and Tollens’ (+)? (1M)\n(ii) What does Cannizzaro reaction indicate about α-hydrogen? (1M)\n(iii) Deduce the structure/name of A and write the Cannizzaro reaction with conc. NaOH. (2M)',
    solution: `(i) 2,4-DNP (+) + Tollens’ (+): Confirms an aldehyde (–CHO) group.
(ii) Cannizzaro (+): Confirms NO α-hydrogen on the carbon attached to –CHO (hence aromatic aldehyde).
(iii) Structure:
Vigorous oxidation gives 1,2-benzenedicarboxylic acid → ortho-disubstituted benzene ring! Subtract C₆H₄ and CHO (C₇H₅O) from C₉H₁₀O → remaining group is –C₂H₅ (ethyl).
Thus A = 2-ethylbenzaldehyde (o-ethylbenzaldehyde).
Reaction: 2 o-C₂H₅C₆H₄CHO + conc. NaOH → o-C₂H₅C₆H₄CH₂OH + o-C₂H₅C₆H₄COONa.`
  },
  {
    id: 'chem26-pyq-8-5m', chapterId: 'chem-ch-8', subtopicId: 'chem-sub-8-4',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (5 Marks)',
    question: '(a) Write chemical equations for: (i) Rosenmund reduction, (ii) Etard reaction, (iii) Clemmensen reduction.\n(b) Arrange the following acids in increasing order of acidic strength: CH₃COOH, ClCH₂COOH, FCH₂COOH, CF₃COOH.\n(c) Give one simple test to distinguish pentan-2-one from pentan-3-one.',
    solution: `(a) Equations:
(i) Rosenmund: R–COCl + H₂ —(Pd/BaSO₄)→ R–CHO + HCl
(ii) Etard: C₆H₅CH₃ + CrO₂Cl₂ —(CS₂, then H₃O⁺)→ C₆H₅CHO
(iii) Clemmensen: >C=O —(Zn–Hg / conc. HCl)→ >CH₂ + H₂O

(b) Acidity order:
CH₃COOH < ClCH₂COOH < FCH₂COOH < CF₃COOH (stronger −I groups stabilise carboxylate anion more).

(c) Test (Iodoform):
Pentan-2-one (has CH₃–CO–) gives yellow ppt of CHI₃ with I₂ + NaOH; pentan-3-one does NOT respond.`
  },

  // --- Ch 9: Amines ---
  {
    id: 'chem26-pyq-9-cs', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Benzenediazonium Chloride & Hinsberg Test: Aniline reacts with NaNO₂ + HCl at 273–278 K to yield benzenediazonium chloride (A).\n(i) Why must the temperature stay at 273–278 K? (1M)\n(ii) Write the product when A reacts with (a) warm H₂O and (b) ethanol (CH₃CH₂OH). (1M)\n(iii) Explain how Hinsberg’s reagent (C₆H₅SO₂Cl) distinguishes 1°, 2°, and 3° amines. (2M)',
    solution: `(i) Temperature control:
Above 278 K (5 °C), benzenediazonium chloride hydrolyses/decomposes rapidly into phenol and N₂ gas.

(ii) Reactions of A:
(a) With warm H₂O → Phenol (C₆H₅OH) + N₂ + HCl.
(b) With ethanol → Benzene (C₆H₆) + CH₃CHO + N₂ + HCl.

(iii) Hinsberg test:
• 1° amine: Forms sulphonamide soluble in aqueous NaOH (has acidic N–H).
• 2° amine: Forms sulphonamide insoluble in aqueous NaOH (no N–H).
• 3° amine: Does not react with Hinsberg’s reagent.`
  },
  {
    id: 'chem26-pyq-9-3m', chapterId: 'chem-ch-9', subtopicId: 'chem-sub-9-1',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (3 Marks)',
    question: 'Write chemical equations for: (a) Hoffmann bromamide degradation, (b) Carbylamine test, and (c) Azo dye coupling with phenol.',
    solution: `(a) Hoffmann: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ (1 carbon less) + Na₂CO₃ + 2NaBr + 2H₂O
(b) Carbylamine (1° amines only): R–NH₂ + CHCl₃ + 3KOH(alc) → R–NC (foul smell) + 3KCl + 3H₂O
(c) Azo coupling (273–278 K, mild base): C₆H₅N₂⁺Cl⁻ + C₆H₅OH → p-hydroxyazobenzene (orange dye) + HCl`
  },

  // --- Ch 10: Biomolecules ---
  {
    id: 'chem26-pyq-10-cs', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-1',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Glucose Structure & Invert Sugar: Sucrose (+66.5°) hydrolyses into equimolar D-(+)-glucose (+52.5°) and D-(−)-fructose (−92.4°).\n(i) Why is the hydrolysis product called "invert sugar"? (1M)\n(ii) Write the products of hydrolysis of lactose and name the sugar linkage in starch (amylose vs cellulose). (1M)\n(iii) Give two reactions that prove the open-chain structure of glucose fails to explain certain properties. (2M)',
    solution: `(i) Invert sugar:
Hydrolysis reverses ("inverts") the net optical rotation from dextrorotatory (+66.5°) to laevorotatory (net negative, since fructose is −92.4°).

(ii) Lactose & starch/cellulose:
• Lactose → β-D-galactose + β-D-glucose.
• Starch (amylose/amylopectin) = α-D-glucose; Cellulose = β-D-glucose.

(iii) Limitations of open-chain glucose:
1. Does not give Schiff’s test or react with NaHSO₃ despite having a –CHO group.
2. Glucose pentaacetate does not react with NH₂OH (proves no free –CHO group).`
  },
  {
    id: 'chem26-pyq-10-3m', chapterId: 'chem-ch-10', subtopicId: 'chem-sub-10-2',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: '(a) Differentiate between fibrous and globular proteins (1 example each).\n(b) What happens to protein structure levels during denaturation (e.g., boiling an egg)?\n(c) Name the water-soluble vitamin stored in the liver and the deficiency disease of Vitamin K.',
    solution: `(a) Fibrous vs Globular:
• Fibrous: Thread-like, insoluble in water (keratin, myosin).
• Globular: Spherical/folded, soluble in water (insulin, albumin, haemoglobin).

(b) Denaturation:
Heat/pH change disrupts H-bonds, destroying 2° and 3° structures and biological activity, while 1° structure (amino acid sequence / peptide bonds) stays INTACT.

(c) Vitamins:
• Stored water-soluble vitamin: Vitamin B₁₂.
• Vitamin K deficiency: Increased blood-clotting time (poor clotting).`
  }
];
