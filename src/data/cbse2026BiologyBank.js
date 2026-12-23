// ============================================================================
// CBSE Class 12 Biology (044) — 2022–2026 & SQP 2026-27 Question Bank Addon
// Hand-verified MCQs, canonical Assertion-Reason (A-R), 2M/3M/5M & 4M Case Studies
// Every fact, trap, and numerical verified against rationalised NCERT Class 12.
// ============================================================================

const AR_OPTIONS = [
  'Both (A) and (R) are true and (R) is the correct explanation of (A).',
  'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A).',
  '(A) is true, but (R) is false.',
  '(A) is false and (R) is also false.'
];

export const CBSE_2026_BIOLOGY_MCQS = [
  // --- Ch 1: Sexual Reproduction in Flowering Plants ---
  {
    id: 'bio26-mcq-1-1', chapterId: 'bio-ch-1', subtopicId: 'bio-sub-1-6',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'The total number of meiotic divisions required to produce 1600 viable seeds in a typical flowering plant (angiosperm) is:',
    options: ['1600', '2000', '3200', '400'],
    correct: 1,
    explanation: 'Formula: N + N/4. 1600 egg cells require 1600 meioses, and 1600 pollen grains require 1600/4 = 400 meioses. Total = 2000.'
  },
  {
    id: 'bio26-mcq-1-2', chapterId: 'bio-ch-1', subtopicId: 'bio-sub-1-4',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which flowers never open at all, guaranteeing assured seed set even in the complete absence of pollinators?',
    options: ['Chasmogamous flowers', 'Cleistogamous flowers (e.g., Viola, Oxalis, Commelina)', 'Dioecious flowers', 'Wind-pollinated flowers'],
    correct: 1,
    explanation: 'Cleistogamous flowers remain closed so anthers and stigmas lie tightly close, producing assured autogamous seed set.'
  },
  {
    id: 'bio26-mcq-1-3', chapterId: 'bio-ch-1', subtopicId: 'bio-sub-1-6',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Residual, persistent nucellus present in seeds of black pepper and beet is termed:',
    options: ['Endosperm', 'Perisperm', 'Pericarp', 'Scutellum'],
    correct: 1,
    explanation: 'Perisperm is persistent nucellus (diploid, 2n), characteristically seen in black pepper and beet seeds.'
  },
  {
    id: 'bio26-ar-1-1', chapterId: 'bio-ch-1', subtopicId: 'bio-sub-1-4',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): In artificial hybridisation using papaya (dioecious) as the female parent, emasculation is NOT required.\nReason (R): Female papaya plants produce only unisexual pistillate flowers with no anthers.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Emasculation (removal of anthers) is unnecessary on unisexual female flowers; only bagging before receptivity is needed. (R) correctly explains (A).'
  },

  // --- Ch 2: Human Reproduction ---
  {
    id: 'bio26-mcq-2-1', chapterId: 'bio-ch-2', subtopicId: 'bio-sub-2-6',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Which hormone is secreted specifically by the OVARY in the later phase of pregnancy (NOT solely by the placenta)?',
    options: ['hCG', 'hPL', 'Relaxin', 'Prolactin'],
    correct: 2,
    explanation: 'NCERT precision trap! Placenta secretes hCG, hPL, estrogens, and progestogens. Relaxin is secreted by the ovary during the later phase of pregnancy.'
  },
  {
    id: 'bio26-mcq-2-2', chapterId: 'bio-ch-2', subtopicId: 'bio-sub-2-1',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The correct sequential pathway of sperm transport in the human male accessory duct system is:',
    options: [
      'Seminiferous tubules → epididymis → rete testis → vasa efferentia → vas deferens',
      'Seminiferous tubules → rete testis → vasa efferentia → epididymis → vas deferens',
      'Seminiferous tubules → vasa efferentia → rete testis → vas deferens → epididymis',
      'Rete testis → seminiferous tubules → epididymis → vas deferens'
    ],
    correct: 1,
    explanation: 'Sperms pass: Seminiferous tubules → Rete testis → Vasa efferentia → Epididymis → Vas deferens → Ejaculatory duct → Urethra.'
  },
  {
    id: 'bio26-mcq-2-3', chapterId: 'bio-ch-2', subtopicId: 'bio-sub-2-5',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'When does the human secondary oocyte complete Meiosis II to form the haploid ovum and second polar body?',
    options: [
      'Inside the Graafian follicle before ovulation',
      'Immediately upon entry of a sperm into its cytoplasm',
      'During implantation in the uterus',
      'At puberty'
    ],
    correct: 1,
    explanation: 'Ovulation releases a secondary oocyte arrested at Metaphase II. Entry of sperm induces completion of Meiosis II, yielding one ovum and the second polar body.'
  },
  {
    id: 'bio26-ar-2-1', chapterId: 'bio-ch-2', subtopicId: 'bio-sub-2-7',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The signals for parturition originate from the fully developed foetus and the placenta.\nReason (R): Mild uterine contractions (foetal ejection reflex) trigger maternal pituitary release of oxytocin.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Foetal ejection reflex prompts posterior pituitary oxytocin release, triggering stronger contractions in a positive feedback loop. (R) correctly explains (A).'
  },

  // --- Ch 3: Reproductive Health ---
  {
    id: 'bio26-mcq-3-1', chapterId: 'bio-ch-3', subtopicId: 'bio-sub-3-2',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which of the following is a NON-steroidal, once-a-week oral contraceptive pill developed by CDRI Lucknow?',
    options: ['Mala-D', 'Saheli', 'LNG-20', 'Progestasert'],
    correct: 1,
    explanation: 'Saheli (centchroman) is a non-steroidal, once-a-week pill with high contraceptive value and minimal side effects.'
  },
  {
    id: 'bio26-mcq-3-2', chapterId: 'bio-ch-3', subtopicId: 'bio-sub-3-4',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which group lists the three STIs that are NOT completely curable according to NCERT?',
    options: [
      'Gonorrhoea, Syphilis, Chlamydiasis',
      'Hepatitis-B, Genital herpes, HIV infection',
      'Syphilis, Genital warts, Trichomoniasis',
      'Chlamydiasis, Hepatitis-B, Gonorrhoea'
    ],
    correct: 1,
    explanation: 'Except for Hepatitis-B, Genital herpes, and HIV, other STIs are completely curable if detected early and treated properly.'
  },
  {
    id: 'bio26-ar-3-1', chapterId: 'bio-ch-3', subtopicId: 'bio-sub-3-2',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Multiload 375 is a hormone-releasing Intra-Uterine Device (IUD).\nReason (R): Multiload 375 releases synthetic progestogen (LNG) to make the cervix hostile to sperms.',
    options: AR_OPTIONS, correct: 3,
    explanation: 'Both statements are false! Multiload 375 is a COPPER-releasing IUD (along with CuT and Cu7) that releases Cu²⁺ ions to suppress sperm motility. Hormone-releasing IUDs are Progestasert and LNG-20.'
  },
  {
    id: 'bio26-ar-3-2', chapterId: 'bio-ch-3', subtopicId: 'bio-sub-3-2',
    year: 'SQP 2026-27', difficulty: 'medium', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Multiload 375 suppresses sperm motility and fertilising capacity in the uterus.\nReason (R): Multiload 375 releases copper ions (Cu²⁺), which suppress sperm motility.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'CuT, Cu7, and Multiload 375 are all copper-releasing IUDs (unlike hormone-releasing Progestasert and LNG-20). (R) correctly explains (A).'
  },

  // --- Ch 4: Principles of Inheritance & Variation ---
  {
    id: 'bio26-mcq-4-1', chapterId: 'bio-ch-4', subtopicId: 'bio-sub-4-8',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'In sickle-cell anaemia, the single-base substitution on the DNA template strand and corresponding mRNA codon at position 6 of β-globin are:',
    options: [
      'DNA: CTC → CAC; mRNA: GAG → GUG (Glu → Val)',
      'DNA: CAC → CTC; mRNA: GUG → GAG (Val → Glu)',
      'DNA: CTT → CAT; mRNA: GAA → GUA (Glu → Val)',
      'DNA: GAG → GUG; mRNA: CTC → CAC (Glu → Val)'
    ],
    correct: 0,
    explanation: 'In sickle-cell anaemia (qualitative disorder), DNA template mutates CTC → CAC (coding GAG → GTG), changing mRNA GAG → GUG and substituting Glutamic acid with Valine at the 6th position.'
  },
  {
    id: 'bio26-mcq-4-2', chapterId: 'bio-ch-4', subtopicId: 'bio-sub-4-4',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'In T.H. Morgan’s Drosophila crosses, the recombination frequency between white & yellow genes (w, y) versus white & miniature wing (w, m) were respectively:',
    options: ['37.2% and 1.3%', '1.3% and 37.2%', '50% and 1.3%', '9% and 37.2%'],
    correct: 1,
    explanation: 'White and yellow are very tightly linked (1.3% recombination), while white and miniature wing are loosely linked (37.2% recombination).'
  },
  {
    id: 'bio26-mcq-4-3', chapterId: 'bio-ch-4', subtopicId: 'bio-sub-4-6',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'In honeybees, haploid male drones (n = 16) produce sperms by:',
    options: ['Meiosis I & II', 'Mitosis', 'Amitosis', 'Parthenogenesis'],
    correct: 1,
    explanation: 'Because drones are already haploid (n = 16, developed from unfertilised eggs), they produce haploid gametes exclusively via mitosis. They have no father and no sons, but have a grandfather and grandsons!'
  },
  {
    id: 'bio26-ar-4-1', chapterId: 'bio-ch-4', subtopicId: 'bio-sub-4-8',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Thalassemia differs from sickle-cell anaemia in being a quantitative problem of synthesising too few globin molecules.\nReason (R): Sickle-cell anaemia is a qualitative defect caused by synthesising an incorrectly functioning β-globin chain.',
    options: AR_OPTIONS, correct: 1,
    explanation: 'Both statements are true textbook facts contrasting the two autosomal recessive blood disorders (quantitative vs qualitative).'
  },

  // --- Ch 5: Molecular Basis of Inheritance ---
  {
    id: 'bio26-mcq-5-1', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-5',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'If E. coli grown in heavy ¹⁵NH₄Cl is transferred to light ¹⁴NH₄Cl and allowed to divide for 60 minutes (3 generations), the ratio of hybrid (¹⁵N/¹⁴N) to light (¹⁴N/¹⁴N) DNA molecules is:',
    options: ['1 : 1 (50% : 50%)', '1 : 3 (25% : 75%)', '1 : 7 (12.5% : 87.5%)', '100% hybrid'],
    correct: 1,
    explanation: 'After 3 generations (20, 40, 60 min): 2³ = 8 DNA duplexes total. Hybrid stays constant at 2 (25%), and light = 6 (75%). Ratio = 2 : 6 = 1 : 3.'
  },
  {
    id: 'bio26-mcq-5-2', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-2',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A eukaryotic chromatin segment containing 200 nucleosomes holds approximately how many base pairs (bp) and what length of DNA?',
    options: [
      '40,000 bp and 1.36 × 10⁻⁵ m',
      '20,000 bp and 6.8 × 10⁻⁶ m',
      '40,000 bp and 1.36 × 10⁻³ m',
      '2,000 bp and 6.8 × 10⁻⁷ m'
    ],
    correct: 0,
    explanation: 'Each typical nucleosome wraps ~200 bp. 200 × 200 = 40,000 bp. Length = 40,000 × 0.34 × 10⁻⁹ m = 13,600 × 10⁻⁹ m = 1.36 × 10⁻⁵ m.'
  },
  {
    id: 'bio26-mcq-5-3', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-1',
    year: 'SQP 2026-27', difficulty: 'hard', questionStyle: 'numerical',
    question: 'The total number of phosphodiester bonds present in a double-stranded DNA fragment consisting of 4 base pairs (4 bp) is:',
    options: ['8', '6', '4', '3'],
    correct: 1,
    explanation: 'Each strand of 4 nucleotides has (4 − 1) = 3 phosphodiester bonds. Across 2 antiparallel strands: 2 × 3 = 6 phosphodiester bonds.'
  },
  {
    id: 'bio26-mcq-5-4', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'During DNA replication, deoxyribonucleoside triphosphates (dNTPs) serve a dual purpose as:',
    options: [
      'Enzymes and primers',
      'Substrates and energy providers for polymerisation',
      'Proofreaders and unwinding agents',
      'Ligases and repressors'
    ],
    correct: 1,
    explanation: 'dNTPs supply nucleotides (substrates) and release high-energy pyrophosphate from their two terminal phosphates to drive polymerisation.'
  },
  {
    id: 'bio26-ar-5-1', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-3',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): In Avery, MacLeod, and McCarty’s experiment, treating the heat-killed S-strain extract with DNase inhibited transformation.\nReason (R): DNA is the biochemical transforming principle responsible for hereditary change in Streptococcus pneumoniae.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Proteases and RNases did NOT block transformation, whereas DNase digested DNA and stopped transformation — proving DNA is the genetic material. (R) correctly explains (A).'
  },

  // --- Ch 6: Evolution ---
  {
    id: 'bio26-mcq-6-1', chapterId: 'bio-ch-6', subtopicId: 'bio-sub-6-5',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'In a population in Hardy–Weinberg equilibrium, the frequency of homozygous recessive individuals (aa) is 0.09. The frequency of heterozygous carriers (Aa) is:',
    options: ['0.30', '0.42', '0.49', '0.21'],
    correct: 1,
    explanation: 'q² = 0.09 ⇒ q = 0.3 ⇒ p = 1 − 0.3 = 0.7. Heterozygotes 2pq = 2 × 0.7 × 0.3 = 0.42 (42%).'
  },
  {
    id: 'bio26-mcq-6-2', chapterId: 'bio-ch-6', subtopicId: 'bio-sub-6-4',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'According to Hugo de Vries, evolution is driven by mutations which are:',
    options: [
      'Small and directional',
      'Large, sudden, random, and directionless (saltation)',
      'Inherited acquired traits',
      'Always beneficial'
    ],
    correct: 1,
    explanation: 'Darwin focused on small, directional, gradual variations; Hugo de Vries stressed random, directionless mutations — single-step large mutation called saltation.'
  },
  {
    id: 'bio26-ar-6-1', chapterId: 'bio-ch-6', subtopicId: 'bio-sub-6-1',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): S.L. Miller’s 1953 spark-discharge flask contained CH₄, H₂, NH₃, and water vapour at 800 °C — with NO free oxygen (O₂).\nReason (R): Primitive Earth possessed a reducing atmosphere without free O₂, enabling chemical evolution of amino acids.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Free oxygen would have oxidised and destroyed emerging organic molecules. Miller’s reducing gas mixture successfully produced amino acids. (R) correctly explains (A).'
  },

  // --- Ch 7: Human Health & Disease ---
  {
    id: 'bio26-mcq-7-1', chapterId: 'bio-ch-7', subtopicId: 'bio-sub-7-5',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Approximately what percentage of the total lymphoid tissue in the human body is constituted by MALT (Mucosa-Associated Lymphoid Tissue)?',
    options: ['10%', '25%', '50%', '75%'],
    correct: 2,
    explanation: 'MALT located within the lining of respiratory, digestive, and urogenital tracts constitutes about 50% of lymphoid tissue in the human body.'
  },
  {
    id: 'bio26-mcq-7-2', chapterId: 'bio-ch-7', subtopicId: 'bio-sub-7-4',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which antibody mediates allergic reactions by triggering mast cells to release histamine and serotonin?',
    options: ['IgA', 'IgG', 'IgE', 'IgM'],
    correct: 2,
    explanation: 'IgE antibodies mediate immediate hypersensitivity (allergies), treated with anti-histamines, adrenaline, and steroids.'
  },
  {
    id: 'bio26-mcq-7-3', chapterId: 'bio-ch-7', subtopicId: 'bio-sub-7-7',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Cocaine (obtained from Erythroxylum coca) interferes with the transport of which neurotransmitter?',
    options: ['Acetylcholine', 'Dopamine', 'Serotonin', 'GABA'],
    correct: 1,
    explanation: 'Cocaine blocks dopamine reuptake, producing intense euphoria, CNS stimulation, and hallucinations in high doses.'
  },
  {
    id: 'bio26-ar-7-1', chapterId: 'bio-ch-7', subtopicId: 'bio-sub-7-6',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Macrophages act as an "HIV factory" in an infected person.\nReason (R): Inside macrophages, HIV RNA is reverse-transcribed into viral DNA, integrates into host DNA, and continuously produces new virus particles.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'While HIV destroys helper T-lymphocytes (T_H), macrophages survive long enough to continuously replicate viral progeny. (R) correctly explains (A).'
  },

  // --- Ch 8: Microbes in Human Welfare ---
  {
    id: 'bio26-mcq-8-1', chapterId: 'bio-ch-8', subtopicId: 'bio-sub-8-2',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Match the bioactive molecule with its microbial source: Cyclosporin A and Statins are obtained respectively from:',
    options: [
      'Monascus purpureus and Trichoderma polysporum',
      'Trichoderma polysporum (fungus) and Monascus purpureus (yeast)',
      'Streptococcus and Aspergillus niger',
      'Propionibacterium sharmanii and Clostridium butylicum'
    ],
    correct: 1,
    explanation: 'Cyclosporin A (immunosuppressant) ← Trichoderma polysporum; Statins (cholesterol-lowering) ← Monascus purpureus; Streptokinase (clot buster) ← Streptococcus.'
  },
  {
    id: 'bio26-mcq-8-2', chapterId: 'bio-ch-8', subtopicId: 'bio-sub-8-5',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Mycorrhizal fungi of the genus Glomus help host plants primarily by:',
    options: [
      'Fixing atmospheric nitrogen directly',
      'Absorbing phosphorus from soil and imparting drought/pathogen resistance',
      'Killing butterfly caterpillars',
      'Producing biogas'
    ],
    correct: 1,
    explanation: 'Glomus forms arbuscular mycorrhizae that absorb soil phosphorus, tolerate salinity/drought, and resist root-borne pathogens.'
  },
  {
    id: 'bio26-ar-8-1', chapterId: 'bio-ch-8', subtopicId: 'bio-sub-8-5',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Baculoviruses (genus Nucleopolyhedrovirus) are ideal agents in Integrated Pest Management (IPM).\nReason (R): They are species-specific, narrow-spectrum insecticides with zero negative impact on plants, mammals, birds, fish, or non-target insects.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Because they target only specific insect pests safely, they preserve beneficial insects and ecologically sensitive habitats. (R) correctly explains (A).'
  },

  // --- Ch 9: Biotechnology: Principles & Processes ---
  {
    id: 'bio26-mcq-9-1', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'In plasmid vector pBR322, the restriction sites BamHI and SalI lie inside which gene/region?',
    options: ['ampR gene', 'tetR gene', 'rop region', 'ori site'],
    correct: 1,
    explanation: 'High-yield map: ampR has PstI & PvuI; tetR has BamHI & SalI; rop has PvuII!'
  },
  {
    id: 'bio26-mcq-9-2', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-1',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'numerical',
    question: 'A restriction enzyme has 3 recognition sites on a linear DNA molecule and 3 sites on a circular plasmid. The number of fragments produced respectively are:',
    options: ['3 and 3', '4 and 3', '3 and 4', '4 and 4'],
    correct: 1,
    explanation: 'Linear DNA cut at n sites yields (n + 1) fragments = 4. Circular plasmid cut at n sites yields n fragments = 3!'
  },
  {
    id: 'bio26-mcq-9-3', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'numerical',
    question: 'Starting with 1 double-stranded DNA template, how many copies are generated after 10 cycles of PCR?',
    options: ['20', '100', '1024', '512'],
    correct: 2,
    explanation: 'PCR amplifies exponentially: number of copies = 2ⁿ = 2¹⁰ = 1024 copies.'
  },
  {
    id: 'bio26-ar-9-1', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-2',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): During agarose gel electrophoresis, DNA fragments migrate towards the anode (+).\nReason (R): DNA is negatively charged due to its phosphate backbone, and smaller fragments move farther through the gel sieve.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Negatively charged DNA moves to the positive anode; agarose acts as a molecular sieve separating fragments strictly by size. (R) correctly explains (A).'
  },

  // --- Ch 10: Biotechnology & Its Applications ---
  {
    id: 'bio26-mcq-10-1', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-4',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The first transgenic cow Rosie (1997) produced human protein-enriched milk containing:',
    options: ['β-lactalbumin', 'Human α-lactalbumin (2.4 g/L)', 'α-1-antitrypsin', 'Human insulin'],
    correct: 1,
    explanation: 'Common MCQ trap! Rosie produced human ALPHA-lactalbumin (α-lactalbumin, 2.4 g/L), NOT β-lactalbumin.'
  },
  {
    id: 'bio26-mcq-10-2', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-1',
    year: 'CBSE 2026', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'Which pair of cry genes controls cotton bollworms versus corn borer respectively?',
    options: [
      'cryIAb (bollworms) and cryIAc (corn borer)',
      'cryIAc & cryIIAb (cotton bollworms) and cryIAb (corn borer)',
      'cryIAc (corn borer) and cryIIAb (bollworms)',
      'All three control nematodes'
    ],
    correct: 1,
    explanation: 'cryIAc and cryIIAb control cotton bollworms; cryIAb controls corn borer!'
  },
  {
    id: 'bio26-mcq-10-3', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-5',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The Indian body GEAC set up to oversee GM research and safety of introducing GM organisms stands for:',
    options: [
      'Genetic Engineering Advisory Council',
      'Genetic Engineering Approval Committee',
      'General Ecological Assessment Centre',
      'Gene Editing Approval Commission'
    ],
    correct: 1,
    explanation: 'GEAC = Genetic Engineering Approval Committee (also handles biopiracy/GM validation in India).'
  },
  {
    id: 'bio26-ar-10-1', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-1',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The Bt toxin protoxin produced by Bacillus thuringiensis does not kill the bacterium itself.\nReason (R): It exists as an inactive protoxin inside the bacterium and converts to the active toxin only at the alkaline pH of the insect midgut.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Alkaline gut pH solubilises the crystal protoxin; activated toxin creates pores in midgut epithelial cells causing swelling, lysis, and death. (R) correctly explains (A).'
  },

  // --- Ch 11: Organisms & Populations ---
  {
    id: 'bio26-mcq-11-1', chapterId: 'bio-ch-11', subtopicId: 'bio-sub-11-4',
    year: 'CBSE 2025', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'The Mediterranean orchid Ophrys employs "sexual deceit" to achieve pollination by:',
    options: ['Rewarding wasps with sweet nectar', 'Pseudo-copulation by a male bee attracted to a petal mimicking a female bee', 'Trapping insects inside a pitcher', 'Wind dispersal'],
    correct: 1,
    explanation: 'One petal closely resembles a female bee in size, colour, and markings; the male bee "pseudocopulates" and transfers pollen.'
  },
  {
    id: 'bio26-mcq-11-2', chapterId: 'bio-ch-11', subtopicId: 'bio-sub-11-1',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'numerical',
    question: 'A pond had 20 lotus plants last year and 8 new plants were added through reproduction this year. The per capita birth rate is:',
    options: ['0.2 offspring/lotus/year', '0.4 offspring/lotus/year', '0.8 offspring/lotus/year', '2.5 offspring/lotus/year'],
    correct: 1,
    explanation: 'Per capita birth rate = ΔN_births / N_initial = 8 / 20 = 0.4 offspring per lotus per year.'
  },
  {
    id: 'bio26-ar-11-1', chapterId: 'bio-ch-11', subtopicId: 'bio-sub-11-3',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The Verhulst–Pearl logistic growth curve is considered more realistic than exponential growth in nature.\nReason (R): Natural populations face finite resources that impose a carrying capacity K.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'No habitat has unlimited resources; logistic growth dN/dt = rN(K−N)/K yields a realistic S-shaped sigmoid curve. (R) correctly explains (A).'
  },

  // --- Ch 12: Ecosystem ---
  {
    id: 'bio26-mcq-12-1', chapterId: 'bio-ch-12', subtopicId: 'bio-sub-12-3',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'numerical',
    question: 'If 200,000 J of solar energy falls on a grassland ecosystem and plants capture 1% of it, how much energy reaches the secondary consumers (carnivores)?',
    options: ['2000 J', '200 J', '20 J', '2 J'],
    correct: 2,
    explanation: 'Producers capture 1% = 2,000 J. By Lindeman’s 10% law: primary consumers = 200 J; secondary consumers = 20 J.'
  },
  {
    id: 'bio26-mcq-12-2', chapterId: 'bio-ch-12', subtopicId: 'bio-sub-12-4',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Which ecological pyramid can NEVER be inverted in any ecosystem on Earth?',
    options: ['Pyramid of number', 'Pyramid of biomass', 'Pyramid of energy', 'All three can be inverted'],
    correct: 2,
    explanation: 'Energy always flows unidirectionally from lower to higher trophic levels with ~90% lost as heat at each step, so the pyramid of energy is strictly upright.'
  },
  {
    id: 'bio26-ar-12-1', chapterId: 'bio-ch-12', subtopicId: 'bio-sub-12-4',
    year: 'SQP 2026-27', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): The pyramid of biomass in the sea is generally inverted.\nReason (R): The standing-crop biomass of phytoplankton (4 g/m²) is far lower than that of zooplankton (21 g/m²) that feed on them.',
    options: AR_OPTIONS, correct: 0,
    explanation: 'Phytoplankton reproduce and turn over extremely rapidly, supporting a larger standing biomass of fish/zooplankton. (R) correctly explains (A).'
  },

  // --- Ch 13: Biodiversity & Conservation ---
  {
    id: 'bio26-mcq-13-1', chapterId: 'bio-ch-13', subtopicId: 'bio-sub-13-2',
    year: 'CBSE 2025', difficulty: 'medium', questionStyle: 'conceptual',
    question: 'In Alexander von Humboldt’s species-area equation log S = log C + Z log A, the typical value of slope Z for frugivorous birds and mammals in tropical forests across continents is:',
    options: ['0.1 – 0.2', '0.6 – 1.2', '1.15', '0.01'],
    correct: 2,
    explanation: 'Normal Z = 0.1–0.2 (small region); entire continents Z = 0.6–1.2; frugivorous birds & mammals in tropical forests Z = 1.15!'
  },
  {
    id: 'bio26-mcq-13-2', chapterId: 'bio-ch-13', subtopicId: 'bio-sub-13-3',
    year: 'CBSE 2026', difficulty: 'easy', questionStyle: 'conceptual',
    question: 'Introduction of which exotic fish into Lake Victoria in East Africa led to the extinction of more than 200 species of native cichlid fish?',
    options: ['Clarias gariepinus', 'Nile perch', 'Labeo rohita', 'Catla'],
    correct: 1,
    explanation: 'Nile perch (alien species invasion) wiped out >200 ecologically unique cichlid fish species in Lake Victoria.'
  },
  {
    id: 'bio26-ar-13-1', chapterId: 'bio-ch-13', subtopicId: 'bio-sub-13-4',
    year: 'CBSE 2024', difficulty: 'easy', questionStyle: 'assertion', preserveOptionOrder: true,
    question: 'Assertion (A): Biodiversity hotspots cover less than 2% of Earth’s land area yet harbour very high species richness and high degree of endemism.\nReason (R): Strict protection of hotspots alone can reduce ongoing mass extinctions by almost 30%.',
    options: AR_OPTIONS, correct: 1,
    explanation: 'Both statements are true NCERT facts (Western Ghats & Sri Lanka, Indo-Burma, Himalaya are India’s hotspots), though (R) describes the impact rather than explaining why hotspots hold high endemism.'
  }
];

export const CBSE_2026_BIOLOGY_PYQS = [
  // --- Ch 1 ---
  {
    id: 'bio26-pyq-1-cs', chapterId: 'bio-ch-1', subtopicId: 'bio-sub-1-6',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Endosperm & Seed Types: In tender coconut, water is free-nuclear endosperm while the white kernel is cellular endosperm.\n(i) What is the ploidy of the Primary Endosperm Nucleus (PEN) in angiosperms? (1M)\n(ii) Differentiate albuminous (endospermic) vs non-albuminous seeds with one example each. (2M)\n(iii) Why is apple termed a false fruit? (1M)',
    solution: `(i) PEN ploidy: Triploid (3n) — formed by triple fusion (1 male gamete n + 2 polar nuclei 2n).
(ii) Albuminous vs Non-albuminous:
• Albuminous: Endosperm persists in mature seed (e.g., castor, coconut, wheat, maize).
• Non-albuminous: Endosperm completely consumed by developing embryo (e.g., pea, groundnut, beans).
(iii) Apple: The edible fleshy part develops from the thalamus (floral part other than ovary).`
  },

  // --- Ch 2 ---
  {
    id: 'bio26-pyq-2-cs', chapterId: 'bio-ch-2', subtopicId: 'bio-sub-2-4',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Ovarian & Pituitary Hormone Curves: During a 28-day menstrual cycle, estrogen peaks around day 12–13, followed sharply by an LH peak on day 14, and progesterone peaks around day 21.\n(i) What event is triggered by the Day-14 LH surge? (1M)\n(ii) Name the structure secreting progesterone during days 15–28. (1M)\n(iii) What happens to this structure and progesterone level if fertilisation does NOT occur? (2M)',
    solution: `(i) Ovulation — rupture of mature Graafian follicle releasing secondary oocyte.
(ii) Corpus luteum.
(iii) Without fertilisation: Corpus luteum degenerates into corpus albicans → progesterone level drops sharply → endometrium disintegrates, causing menstrual bleeding.`
  },

  // --- Ch 3 ---
  {
    id: 'bio26-pyq-3-cs', chapterId: 'bio-ch-3', subtopicId: 'bio-sub-3-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — MTP Amendment Act & ART: India legalised MTP in 1971 and amended it in 2017 to prevent unsafe illegal abortions.\n(i) How many registered medical practitioners (RMPs) are needed to approve MTP (a) up to 12 weeks and (b) 12–24 weeks under the 2017 Act? (2M)\n(ii) Which ART technique transfers a zygote/embryo with ≤8 blastomeres into the fallopian tube vs >8 blastomeres into the uterus? (2M)',
    solution: `(i) MTP (Amendment) Act, 2017:
(a) Up to 12 weeks: opinion of 1 registered medical practitioner.
(b) 12 to 24 weeks: opinion of 2 registered medical practitioners (strict grounds).

(ii) ART comparison:
• ZIFT (Zygote Intra Fallopian Transfer): ≤8 blastomeres into fallopian tube.
• IUT (Intra Uterine Transfer): >8 blastomeres into uterus.`
  },

  // --- Ch 4 ---
  {
    id: 'bio26-pyq-4-cs', chapterId: 'bio-ch-4', subtopicId: 'bio-sub-4-7',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Pedigree Analysis: In a family pedigree, two unaffected parents produce an affected son while daughters appear normal (condition skips a generation and affects mostly males).\n(i) Identify the most likely mode of inheritance. (1M)\n(ii) Name one classic human disease showing this pattern. (1M)\n(iii) Give the genotypes of mother and father for the trait using H/h notation. (2M)',
    solution: `(i) Mode: X-linked recessive inheritance (carrier mother transmits recessive allele to half her sons).
(ii) Classic example: Haemophilia (or red–green colour blindness).
(iii) Parental genotypes: Carrier mother = XᴴXʰ; Normal father = XᴴY (affected son receives Xʰ from mother and Y from father → XʰY).`
  },

  // --- Ch 5 ---
  {
    id: 'bio26-pyq-5-cs', chapterId: 'bio-ch-5', subtopicId: 'bio-sub-5-7',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Reading Frame & Eukaryotic Processing: Consider the mRNA sequence 5′-AUG CAG ACA UCU UAG GCU-3′.\n(i) How many amino acids will this mRNA code for before translation stops? (1M)\n(ii) Name the stop codon present in the sequence and explain what happens if a single base is inserted right after AUG. (2M)\n(iii) Where are UTRs located and what is their function? (1M)',
    solution: `(i) Codons read: AUG (Met) – CAG (Gln) – ACA (Thr) – UCU (Ser) – UAG (Stop). Total = 4 amino acids!
(ii) Stop codon: UAG. Inserting a single base shifts the entire reading frame from the point of insertion onward (frameshift mutation), altering every downstream amino acid.
(iii) UTRs (Untranslated Regions): Located at both 5′-end (before start codon) and 3′-end (after stop codon); required for efficient translation.`
  },

  // --- Ch 6 ---
  {
    id: 'bio26-pyq-6-cs', chapterId: 'bio-ch-6', subtopicId: 'bio-sub-6-5',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'SQP 2026-27 (4 Marks)',
    question: 'Case Study — Natural Selection Graphs & Beetles: In a beetle population where brown (b) is recessive to green (B), 40% of individuals are brown (bb).\n(i) State the Hardy–Weinberg equation and list any 3 factors that disturb genetic equilibrium. (2M)\n(ii) Which type of natural selection occurs in industrial melanism (Biston betularia)? (1M)\n(iii) Give one convergent-evolution pair between Australian marsupials and placental mammals. (1M)',
    solution: `(i) Hardy–Weinberg: p² + 2pq + q² = 1 (p + q = 1). Disturbing factors: Gene migration/flow, Genetic drift, Mutation, Genetic recombination, Natural selection.
(ii) Industrial melanism: Directional selection (peak shifts toward dark-winged melanic moths).
(iii) Convergent pair: Tasmanian wolf & wolf (or Spotted cuscus & lemur / Numbat & anteater).`
  },

  // --- Ch 7 ---
  {
    id: 'bio26-pyq-7-cs', chapterId: 'bio-ch-7', subtopicId: 'bio-sub-7-6',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — HIV Progression Graph: Over years of untreated HIV infection, viral RNA load spikes, helper T-cell (T_H) count steadily collapses, and opportunistic infections emerge.\n(i) Name the genetic material of HIV and the enzyme converting it into DNA. (1M)\n(ii) Why do HIV patients suffer from severe opportunistic infections like Toxoplasma and Mycobacterium? (1M)\n(iii) Name the diagnostic test for AIDS and explain why antiretroviral drugs cannot cure HIV. (2M)',
    solution: `(i) RNA genome; enzyme Reverse transcriptase.
(ii) Progressive loss of helper T-lymphocytes (T_H) collapses cell-mediated and humoral immunity, leaving the body defenceless against normally harmless microbes.
(iii) Diagnostic test: ELISA (Enzyme-Linked Immuno-Sorbent Assay). Antiretroviral drugs are only partially effective — they prolong life but cannot eliminate integrated viral DNA from host cells.`
  },

  // --- Ch 8 ---
  {
    id: 'bio26-pyq-8-3m', chapterId: 'bio-ch-8', subtopicId: 'bio-sub-8-2',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (3 Marks)',
    question: 'Name the microbial sources of the following industrial acids and enzymes: (a) Citric acid, (b) Acetic acid, (c) Butyric acid, (d) Clot buster Streptokinase, (e) Fruit-juice clarifying agents, and (f) Large holes in Swiss cheese.',
    solution: `(a) Citric acid: Aspergillus niger (fungus)
(b) Acetic acid: Acetobacter aceti (bacterium)
(c) Butyric acid: Clostridium butylicum (bacterium)
(d) Streptokinase: Streptococcus (bacterium)
(e) Clarifying agents: Pectinases and Proteases
(f) Swiss cheese: Propionibacterium sharmanii (bacterium producing CO₂)`
  },

  // --- Ch 9: Biotechnology Principles (Was only 1 PYQ!) ---
  {
    id: 'bio26-pyq-9-cs', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-3',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Cloning Vector pBR322 & Insertional Inactivation: A foreign gene is inserted into the BamHI site of plasmid pBR322 and transformed into E. coli.\n(i) Which antibiotic resistance gene gets inactivated — ampR or tetR? (1M)\n(ii) How are recombinants separated from non-recombinants using ampicillin and tetracycline plates? (2M)\n(iii) Why is blue–white screening (β-galactosidase) preferred over double-antibiotic plating? (1M)',
    solution: `(i) tetR gene is inactivated (BamHI & SalI lie inside tetR; PstI & PvuI lie inside ampR).
(ii) Selection: Transformants grow on ampicillin (ampR intact). Replica plating onto tetracycline kills recombinants (tetR broken), while non-recombinants grow on BOTH plates.
(iii) Blue–white screening (α-complementation) identifies recombinants in a single step on chromogenic substrate (white colonies = recombinants; blue = non-recombinants) without cumbersome replica plating.`
  },
  {
    id: 'bio26-pyq-9-5m', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-5',
    marksNum: 5, marks: '5 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (5 Marks)',
    question: '(a) Explain the three sequential steps of PCR (Polymerase Chain Reaction) with role of primers and Taq polymerase.\n(b) How is pure DNA isolated from bacterial, plant, and fungal cells? Name the spooling reagent.\n(c) List the two main advantages of a stirred-tank bioreactor.',
    solution: `(a) PCR Steps:
1. Denaturation (~94 °C): Heat separates dsDNA into two single-stranded templates.
2. Annealing: Complementary oligonucleotide primers bind to 3′ ends of template strands.
3. Extension: Thermostable Taq polymerase (from Thermus aquaticus) adds dNTPs to build new strands. (No restriction enzyme is used in PCR!)

(b) DNA Isolation:
Break cell walls: Lysozyme (bacteria), Cellulase (plants), Chitinase (fungi) → remove RNA (RNase) & proteins (Protease) → precipitate pure DNA threads using chilled ethanol (spooling).

(c) Stirred-tank bioreactor:
Uniform mixing & oxygen availability throughout vessel + controlled pH, temperature, foam, and substrate for large-scale culture (100–1000 L).`
  },
  {
    id: 'bio26-pyq-9-3m', chapterId: 'bio-ch-9', subtopicId: 'bio-sub-9-2',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: 'Describe agarose gel electrophoresis for DNA separation: (a) Direction of DNA migration and why, (b) Position of smallest band, (c) How bands are visualised and extracted.',
    solution: `(a) Negatively charged DNA (phosphate groups) migrates towards the positive electrode (anode).
(b) Smallest DNA fragment travels farthest from the loading well (closest to anode) via sieving effect.
(c) Stained with Ethidium Bromide (EtBr) and exposed to UV light → bright orange bands. Cut out from agarose and extracted via elution.`
  },

  // --- Ch 10: Biotechnology & Applications (Was only 1 PYQ!) ---
  {
    id: 'bio26-pyq-10-cs', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-2',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — RNAi Against Nematode Pest: Tobacco plants were genetically engineered using Agrobacterium Ti plasmid to resist root-infecting nematode Meloidogyne incognita via RNA interference (RNAi).\n(i) What type of RNA molecule initiates silencing inside host plant cells? (1M)\n(ii) Explain briefly how both sense and antisense RNA prevent nematode survival. (2M)\n(iii) Name the specific gene vector used to transfer nematode genes into dicot tobacco plants. (1M)',
    solution: `(i) Double-stranded RNA (dsRNA).
(ii) Sense and antisense RNA produced in host cells are complementary and pair into dsRNA → activates RISC/RNAi pathway → specifically cleaves/silences essential nematode mRNA, halting protein synthesis so the parasite cannot survive in transgenic host roots.
(iii) Disarmed Agrobacterium tumefaciens Ti plasmid (dicot vector).`
  },
  {
    id: 'bio26-pyq-10-3m', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-3',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2025 (3 Marks)',
    question: '(a) Why is proinsulin biologically inactive, and how did Eli Lilly prepare functional human insulin (Humulin) in 1983?\n(b) Differentiate between periodic lymphocyte infusion and permanent embryonic gene therapy for ADA deficiency.',
    solution: `(a) Eli Lilly Insulin:
Proinsulin contains an extra C-peptide that must be removed during maturation. Eli Lilly synthesised DNA sequences for A and B chains separately, expressed them in E. coli plasmids, extracted chains, and joined them via disulphide bonds (skipping C-peptide!).

(b) ADA Deficiency (1990, 4-year-old girl):
Introducing ADA cDNA via retroviral vector into blood lymphocytes requires periodic infusions because lymphocytes are not immortal. Inserting the gene into bone-marrow cells at early embryonic stages gives a permanent cure.`
  },
  {
    id: 'bio26-pyq-10-2m', chapterId: 'bio-ch-10', subtopicId: 'bio-sub-10-4',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (2 Marks)',
    question: 'Explain how molecular probe autoradiography detects a mutated gene in a clone of cells, and name two uses of transgenic animals.',
    solution: `• Probe detection: A radioactive ssDNA/ssRNA probe hybridises only with the normal complementary gene. A mutated gene lacks complementarity, so the probe fails to bind and that clone does NOT appear on the X-ray film (missing band).
• Transgenic animals: Testing vaccine safety (polio in mice) and producing human biological products (cow Rosie producing human α-lactalbumin milk; α-1-antitrypsin for emphysema).`
  },

  // --- Ch 11: Organisms & Populations (Was only 1 PYQ!) ---
  {
    id: 'bio26-pyq-11-cs', chapterId: 'bio-ch-11', subtopicId: 'bio-sub-11-3',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Growth Models & Age Pyramids: Populations change via N_{t+1} = N_t + [(B + I) − (D + E)] and exhibit either J-shaped exponential or S-shaped logistic curves.\n(i) Write the differential equation for Verhulst–Pearl logistic growth and define K. (2M)\n(ii) Identify the three shapes of human age pyramids corresponding to expanding, stable, and declining populations. (1M)\n(iii) Give one example each of brood parasitism and commensalism. (1M)',
    solution: `(i) Logistic equation:
dN/dt = rN[(K − N) / K], where r = intrinsic rate of natural increase and K = carrying capacity (maximum sustainable population supported by habitat).

(ii) Age pyramids: Expanding = triangular (broad base); Stable = bell-shaped; Declining = urn-shaped.

(iii) Interactions: Brood parasitism = Cuckoo (koel) laying eggs in crow’s nest; Commensalism = Orchid on mango branch (or barnacles on whale / cattle egret with cattle / clown fish & sea anemone).`
  },
  {
    id: 'bio26-pyq-11-3m', chapterId: 'bio-ch-11', subtopicId: 'bio-sub-11-4',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (3 Marks)',
    question: 'Differentiate between (a) Gause’s Competitive Exclusion Principle, (b) Connell’s Competitive Release, and (c) MacArthur’s Resource Partitioning with one NCERT example each.',
    solution: `(a) Competitive Exclusion (Gause): Two closely related species competing for identical limiting resources cannot coexist indefinitely; the inferior one is eliminated (e.g., Abingdon tortoise wiped out by goats on Galapagos; Paramecium aurelia vs P. caudatum).
(b) Competitive Release (Connell): A species restricted to a small area due to a superior competitor expands dramatically when the superior competitor is removed (e.g., Chthamalus expands when Balanus is removed).
(c) Resource Partitioning (MacArthur): Competing species coexist by choosing different foraging times or feeding zones (e.g., 5 closely related warbler species on the same tree).`
  },

  // --- Ch 12: Ecosystem (Was only 1 PYQ!) ---
  {
    id: 'bio26-pyq-12-cs', chapterId: 'bio-ch-12', subtopicId: 'bio-sub-12-2',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2025 (4 Marks)',
    question: 'Case Study — Decomposition & Productivity: Earthworms and soil microbes convert detritus into humus and inorganic nutrients.\n(i) Name the five sequential steps of decomposition. (2M)\n(ii) State two chemical/climatic conditions that accelerate decomposition vs two that slow it down. (1M)\n(iii) Write the relation linking NPP, GPP, and R. (1M)',
    solution: `(i) Five steps: Fragmentation → Leaching → Catabolism → Humification → Mineralisation.
(ii) Rate factors:
• Fast: Detritus rich in nitrogen & water-soluble sugars; warm and moist aerated soil.
• Slow: Detritus rich in lignin & chitin; cold temperature and anaerobiosis.
(iii) Productivity: NPP = GPP − R (Net Primary Productivity = Gross Primary Productivity − Respiration losses).`
  },
  {
    id: 'bio26-pyq-12-3m', chapterId: 'bio-ch-12', subtopicId: 'bio-sub-12-3',
    marksNum: 3, marks: '3 Marks', sourceType: 'CBSE PYQ',
    year: 'SQP 2026-27 (3 Marks)',
    question: 'Differentiate between Grazing Food Chain (GFC) and Detritus Food Chain (DFC), and state what percentage of Incident Solar Radiation is PAR and captured by plants.',
    solution: `• GFC vs DFC: GFC starts with living producers (major conduit of energy flow in AQUATIC ecosystems). DFC starts with dead organic matter/detritus (major conduit of energy flow in TERRESTRIAL ecosystems).
• PAR (Photosynthetically Active Radiation): Less than 50% of total incident solar radiation.
• Plant capture: Plants capture only 2–10% of PAR to sustain the entire living world.`
  },

  // --- Ch 13: Biodiversity & Conservation (Was only 1 PYQ!) ---
  {
    id: 'bio26-pyq-13-cs', chapterId: 'bio-ch-13', subtopicId: 'bio-sub-13-2',
    marksNum: 4, marks: '4 Marks', sourceType: 'Case Study',
    year: 'CBSE 2026 (4 Marks)',
    question: 'Case Study — Tropical Diversity & Rivet Popper Hypothesis: Tropical regions (23.5°N–23.5°S) harbour vastly higher biodiversity than temperate zones — e.g., Amazon rainforest has ~40,000 plant species and ~1,25,000 invertebrates.\n(i) Give two evolutionary/climatic reasons why tropics hold richer biodiversity. (2M)\n(ii) Briefly explain Paul Ehrlich’s "Rivet Popper Hypothesis". (1M)\n(iii) Name India’s three biodiversity hotspots. (1M)',
    solution: `(i) Why tropics are richer:
1. Undisturbed evolutionary time: Unlike temperate areas subjected to frequent glaciations, tropics stayed relatively stable for millions of years.
2. Less seasonal, constant environment promoting niche specialisation.
3. Greater solar energy availability boosting primary productivity.

(ii) Rivet Popper Hypothesis:
Aeroplane = ecosystem; rivets = species. Popping non-critical rivets gradually weakens the plane; popping critical wing rivets (keystone species) causes catastrophic ecosystem collapse.

(iii) India’s 3 biodiversity hotspots:
Western Ghats & Sri Lanka, Indo-Burma, and Himalaya.`
  },
  {
    id: 'bio26-pyq-13-2m', chapterId: 'bio-ch-13', subtopicId: 'bio-sub-13-4',
    marksNum: 2, marks: '2 Marks', sourceType: 'CBSE PYQ',
    year: 'CBSE 2024 (2 Marks)',
    question: 'Differentiate between in-situ and ex-situ conservation of biodiversity with two examples each.',
    solution: `• In-situ (on-site): Conserving species within their natural habitat (e.g., National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves).
• Ex-situ (off-site): Taking threatened species out of their habitat into specialised protective settings (e.g., Zoological Parks, Botanical Gardens, Seed Banks, Cryopreservation).`
  }
];
