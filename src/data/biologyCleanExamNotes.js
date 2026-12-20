// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED BIOLOGY SYLLABUS (SINGLE VOLUME: CH 1–13)
// ============================================================================
// • Keeps Biology strictly as 1 single volume (Chapters 1–13).
// • Aligned to the Clusters Sahodaya Class 12 Biology (044) blueprint:
//   - 5M Powerhouses: Ch 5, Ch 2, Ch 1, Ch 4, Ch 9, Ch 8
//   - 4M Case Study:  Ch 7, Ch 4, Ch 3, Ch 9, Ch 11
//   - 3M / 2M Focus:  Ch 10, Ch 6, Ch 12, Ch 13, Ch 11
// • Chapters 1–8: Trimmed to ONLY high-yield Sahodaya + Big Orange topics with
//   short, non-intimidating Q&As, simple wording, and NCERT diagram page cues.
// • Chapters 9–13: Preserves the user's curated 3-topic-per-chapter Important
//   Questions subtopics (bio-sub-9-6, 10-6, 11-5, 12-5, 13-5) untouched.
// ============================================================================

import { BIOLOGY_CHAPTERS } from './biologyNotes.js';
import { BIOLOGY_CHAPTERS_VOL2 } from './biologyVol2Notes.js';
import { PYQ_DATABASE } from './pyqData.js';
import { enrichSectionWithQa, pyqToQaPair } from './cleanNotesHelper.js';

export const BIOLOGY_CHAPTER_EXAM_SLOTS = {
  'bio-ch-1': '5M Powerhouse',
  'bio-ch-2': '5M Powerhouse',
  'bio-ch-3': '4M Case Study',
  'bio-ch-4': '5M + 4M Case',
  'bio-ch-5': '5M Powerhouse',
  'bio-ch-6': '3M Scoring',
  'bio-ch-7': '4M Case Study',
  'bio-ch-8': '5M + 3M',
  'bio-ch-9': '5M + 4M Case',
  'bio-ch-10': '3M Scoring',
  'bio-ch-11': '3M + 4M Case',
  'bio-ch-12': '3M Scoring',
  'bio-ch-13': '3M Scoring'
};

export const BIOLOGY_D_CH1_TO_8_TOPICS = {
  // Ch 1 — Sexual Reproduction in Flowering Plants (5M Powerhouse)
  'bio-sub-1-1': 'Microsporangium 4 wall layers (Tapetum) & Pollen grain (2M/3M • Fig 1.3b, Pg. 7)',
  'bio-sub-1-2': 'Anatropous ovule, Filiform apparatus & 7-celled, 8-nucleate Embryo sac (5M • Fig 1.7d, 1.8c, Pg. 9–10)',
  'bio-sub-1-3': 'Autogamy vs Geitonogamy & Outbreeding devices (2M/3M)',
  'bio-sub-1-5': 'Double fertilisation: Syngamy + Triple fusion (5M • Fig 1.13, Pg. 18)',
  'bio-sub-1-6': 'Coleoptile vs Coleorhiza, Perisperm, False & Parthenocarpic fruits (2M • Fig 1.14b, Pg. 19–21)',

  // Ch 2 — Human Reproduction (5M Powerhouse)
  'bio-sub-2-2': 'Female Reproductive System: Fimbriae & 3 Uterine wall layers (2M/3M)',
  'bio-sub-2-3': 'Spermatogenesis vs Oogenesis (5M)',
  'bio-sub-2-4': 'Menstrual Cycle: FSH, LH, Estrogen & Progesterone (5M • Fig 2.9, Pg. 34)',
  'bio-sub-2-5': 'Blastocyst structure (Trophoblast & Inner Cell Mass) & Implantation (2M/3M • Fig 2.11g, Pg. 36)',
  'bio-sub-2-6': 'Placenta as Endocrine Tissue: hCG, hPL, Estrogen & Progesterone (2M • Fig 2.12, Pg. 37)',

  // Ch 3 — Reproductive Health (4M Case Study)
  'bio-sub-3-2': 'Birth Control: Natural, Barriers, IUDs, Pills (Saheli) & Vasectomy/Tubectomy (4M Case • Fig 3.1–3.4, Pg. 44–45)',
  'bio-sub-3-3': 'Amniocentesis ban & MTP Amendment Act 2017 Yellow Box (2M/3M • Pg. 42, 46)',
  'bio-sub-3-4': 'STIs: Curable vs Incurable (Hepatitis-B, Genital herpes, HIV) (2M)',
  'bio-sub-3-5': 'ART: IVF-ET (ZIFT vs IUT), GIFT, ICSI & AI (4M Case • Pg. 48)',

  // Ch 4 — Principles of Inheritance and Variation (5M + 4M Case)
  'bio-sub-4-1': 'Mendel’s Laws: Dominance, Segregation & Monohybrid Cross (3M • Pg. 57)',
  'bio-sub-4-2': 'Incomplete Dominance (Snapdragon 1:2:1), Codominance & ABO Blood Groups (4M Case • Fig 4.6, Pg. 60)',
  'bio-sub-4-3': 'Dihybrid Cross (9:3:3:1) & Law of Independent Assortment (5M • Pg. 63)',
  'bio-sub-4-4': 'Linkage vs Recombination (simple definitions) (2M)',
  'bio-sub-4-5': 'Polygenic Inheritance & Pleiotropy (Phenylketonuria / PKU) (2M/3M)',
  'bio-sub-4-6': 'Sex Determination in Honeybees (Haplodiploidy) & Birds (ZZ–ZW) (3M • Fig 4.13, Pg. 71)',
  'bio-sub-4-8': 'Mendelian Disorders: Sickle-Cell Anaemia, Thalassemia & Haemophilia (3M)',
  'bio-sub-4-9': 'Aneuploidy vs Polyploidy; Down’s, Klinefelter’s & Turner’s Syndromes (3M/4M • Fig 4.16, Pg. 75)',

  // Ch 5 — Molecular Basis of Inheritance (5M Powerhouse — Highest Weightage)
  'bio-sub-5-1': 'DNA Double Helix Structure & Chargaff’s Rule (3M)',
  'bio-sub-5-3': 'Griffith S-Strain, Avery–MacLeod–McCarty & Hershey–Chase ³²P/³⁵S (3M • Fig 5.5, Pg. 86)',
  'bio-sub-5-5': 'Meselson–Stahl Semi-Conservative DNA Replication (5M)',
  'bio-sub-5-6': 'Transcription in Prokaryotes & Eukaryotes: Splicing, Capping, Tailing (5M • Fig 5.10, Pg. 93)',
  'bio-sub-5-9': 'Lac Operon: Switched OFF vs Switched ON (5M • Fig 5.14, Pg. 101)',
  'bio-sub-5-11': 'DNA Fingerprinting: 6 Steps & VNTRs (3M • Pg. 106)',

  // Ch 6 — Evolution (3M Scoring)
  'bio-sub-6-1': 'Oparin–Haldane Chemical Evolution & S.L. Miller Experiment at 800 °C (3M • Fig 6.1, Pg. 111)',
  'bio-sub-6-2': 'Homologous (Divergent) vs Analogous (Convergent) Organs (2M/3M • Fig 6.3, Pg. 115)',
  'bio-sub-6-3': 'Adaptive Radiation (Darwin’s Finches, Marsupials) & Industrial Melanism (2M/3M • Fig 6.5–6.6, Pg. 117)',
  'bio-sub-6-4': 'Theories of Evolution: Lamarck, Darwin & Hugo de Vries (Saltation) (2M)',
  'bio-sub-6-5': 'Hardy–Weinberg Principle (p² + 2pq + q² = 1) & 5 Disturbing Factors (3M • Fig 6.8, Pg. 120–121)',

  // Ch 7 — Human Health and Disease (4M Case Study)
  'bio-sub-7-3': 'Innate Immunity (4 Barriers) vs Acquired Immunity & Antibody H₂L₂ (2M/3M)',
  'bio-sub-7-4': 'Active vs Passive Immunity & Allergies (IgE, Mast Cells, Treatment) (3M • Pg. 136)',
  'bio-sub-7-6': 'HIV / Retrovirus Life Cycle in Macrophages & Helper T-Cells (4M Case • Fig 7.6, Pg. 138)',
  'bio-sub-7-7': 'Cancer (Contact Inhibition, Benign vs Malignant, Metastasis) & Drug Abuse Table (4M Case • Pg. 141–143)',

  // Ch 8 — Microbes in Human Welfare (5M + 3M)
  'bio-sub-8-1': 'Propionibacterium sharmanii (Swiss Cheese, CO₂) & LAB in Curd (2M)',
  'bio-sub-8-2': 'Bioactive Molecules & Enzymes: Cyclosporin A, Statins, Streptokinase (3M)',
  'bio-sub-8-3': 'Primary & Secondary Sewage Treatment (Flocs, BOD) + Biogas (5M)',
  'bio-sub-8-5': 'Biocontrol Agents: Bt, Trichoderma & Baculovirus (Nucleopolyhedrovirus) (2M/3M)'
};

// Short, non-intimidating Clusters Sahodaya + Big Orange Q&As (plain wording, 2–4 bullet points each)
export const BIOLOGY_SAHODAYA_QA = {
  // Ch 1
  'bio-sub-1-1': [
    {
      badge: '3M • Big Orange',
      question: 'Name the 4 wall layers of a microsporangium and state the role of tapetum.',
      answer:
        'Outer to inner layers: Epidermis, Endothecium, Middle layers (protect & help open the anther), and innermost Tapetum.\nTapetum has dense cytoplasm and multiple nuclei; it nourishes developing pollen grains.\nPollen wall has a tough outer exine (made of sporopollenin) and a thin inner intine (cellulose + pectin).'
    }
  ],
  'bio-sub-1-2': [
    {
      badge: '5M • Sahodaya',
      question: 'Describe the structure of a mature embryo sac (7-celled, 8-nucleate) and the role of the filiform apparatus.',
      answer:
        'Chalazal end: 3 antipodal cells.\nMicropylar end: 1 egg cell + 2 synergids (together called the egg apparatus).\nCenter: 1 large central cell containing 2 polar nuclei → total 7 cells and 8 nuclei.\nFiliform apparatus: finger-like thickenings in synergids that guide the pollen tube into the synergid. (Practice Fig 1.8c, Pg. 10 & Fig 1.7d, Pg. 9)'
    }
  ],
  'bio-sub-1-3': [
    {
      badge: '2M • Big Orange',
      question: 'Differentiate between Autogamy and Geitonogamy. List any three outbreeding devices.',
      answer:
        'Autogamy: pollen transfers from anther to stigma of the same flower.\nGeitonogamy: pollen transfers to another flower on the same plant (needs a pollinator, but genetically self-pollination).\nOutbreeding devices: (1) Pollen release & stigma receptivity at different times, (2) Anther & stigma at different positions, (3) Self-incompatibility (blocks self-pollen), (4) Unisexual flowers (e.g., papaya).'
    }
  ],
  'bio-sub-1-5': [
    {
      badge: '5M • Sahodaya',
      question: 'Explain Double Fertilisation (Syngamy + Triple Fusion).',
      answer:
        'Pollen tube releases 2 male gametes into a synergid.\nSyngamy: 1st male gamete (n) fuses with egg cell (n) → diploid zygote (2n), which forms the embryo.\nTriple fusion: 2nd male gamete (n) fuses with 2 polar nuclei (n + n) → triploid Primary Endosperm Nucleus (PEN, 3n), which gives food to the embryo.'
    }
  ],
  'bio-sub-1-6': [
    {
      badge: '2M • Big Orange',
      question: 'What are false fruits, parthenocarpic fruits, perisperm, and coleoptile vs coleorhiza?',
      answer:
        'False fruit: develops from floral parts other than ovary (like thalamus) — e.g., Apple, Strawberry, Cashew.\nParthenocarpic fruit: develops without fertilisation and is seedless — e.g., Banana.\nPerisperm: leftover nucellus in seeds — e.g., Black pepper, Beet.\nColeoptile covers the shoot tip (plumule); Coleorhiza covers the root tip (radicle) in grass embryos. (Fig 1.14b, Pg. 19)'
    }
  ],

  // Ch 2
  'bio-sub-2-2': [
    {
      badge: '2M/3M • Big Orange',
      question: 'State the role of fimbriae and name the three wall layers of the uterus.',
      answer:
        'Fimbriae: finger-like projections on the fallopian tube (infundibulum) that collect the ovum after ovulation.\nUterine wall layers: Perimetrium (outer thin cover), Myometrium (middle thick smooth muscle that contracts during childbirth), and Endometrium (inner glandular layer where implantation happens and menstrual bleeding occurs).'
    }
  ],
  'bio-sub-2-3': [
    {
      badge: '5M • Sahodaya',
      question: 'Give three simple differences between Spermatogenesis and Oogenesis.',
      answer:
        'Start time: Spermatogenesis begins at puberty; Oogenesis begins before birth (foetal stage).\nOutput: 1 primary spermatocyte makes 4 motile sperms; 1 primary oocyte makes 1 non-motile ovum + polar bodies.\nDuration: Spermatogenesis continues into old age; Oogenesis stops at menopause (~50 years).'
    }
  ],
  'bio-sub-2-4': [
    {
      badge: '5M • Sahodaya',
      question: 'Explain the role of FSH, LH, estrogen, and progesterone in the menstrual cycle.',
      answer:
        'Follicular phase (Days 6–13): FSH grows the ovarian follicle; growing follicle releases estrogen to rebuild the uterine lining.\nOvulatory phase (Day 14): Sudden LH surge bursts the Graafian follicle to release the ovum (ovulation).\nLuteal phase (Days 15–28): Empty follicle becomes corpus luteum and secretes progesterone to maintain the endometrium for pregnancy. (Fig 2.9, Pg. 34)'
    }
  ],
  'bio-sub-2-5': [
    {
      badge: '3M • Big Orange',
      question: 'Describe the structure of a human blastocyst and implantation.',
      answer:
        'Zygote divides into Morula (8–16 cells) and then forms a hollow Blastocyst.\nOuter layer = Trophoblast (attaches to the uterine endometrium).\nInner cluster = Inner Cell Mass (grows into the embryo).\nImplantation: blastocyst gets embedded in the thickened endometrium, leading to pregnancy. (Fig 2.11g, Pg. 36)'
    }
  ],
  'bio-sub-2-6': [
    {
      badge: '2M • Big Orange',
      question: 'Why is the placenta called an endocrine tissue? Name two hormones it secretes.',
      answer:
        'Placenta acts as an endocrine gland because it secretes hormones needed to maintain pregnancy.\nKey hormones: hCG (human chorionic gonadotropin), hPL (human placental lactogen), estrogens, and progestogens. (Pg. 37)'
    }
  ],

  // Ch 3
  'bio-sub-3-2': [
    {
      badge: '3M • Big Orange',
      question: 'Explain how Copper IUDs, Hormone IUDs, Oral Pills, and Surgical methods prevent pregnancy.',
      answer:
        'Copper IUDs (CuT, Cu7, Multiload 375): Cu²⁺ ions slow down sperm movement and fertilising capacity.\nHormone IUDs (Progestasert, LNG-20): make uterus unsuitable for implantation and cervix hostile to sperms.\nOral pills (e.g., Saheli — non-steroidal, once-a-week): stop ovulation and implantation.\nSurgical: Vasectomy (vas deferens cut/tied in males) and Tubectomy (fallopian tube cut/tied in females) block gamete transport.'
    }
  ],
  'bio-sub-3-3': [
    {
      badge: '2M/3M • Big Orange',
      question: 'What is amniocentesis and why is it banned? State the MTP Amendment Act (2017) rule.',
      answer:
        'Amniocentesis tests amniotic fluid around the foetus to detect genetic disorders, but it is banned for sex determination to prevent female foeticide (Pg. 42).\nMTP (Medical Termination of Pregnancy) is safe in the 1st trimester (up to 12 weeks).\nYellow Box (MTP Amendment Act, 2017 — Pg. 46): Allowed up to 12 weeks with 1 registered doctor’s opinion, and 12–24 weeks with 2 registered doctors’ opinions on valid medical grounds.'
    }
  ],
  'bio-sub-3-4': [
    {
      badge: '2M • Quick Q',
      question: 'Which three STIs are not completely curable? Which age group is most affected?',
      answer:
        'Not completely curable: Hepatitis-B, Genital herpes, and HIV infection.\nOther STIs (like Gonorrhoea, Syphilis, Chlamydiasis) are curable if detected early.\nMost commonly reported in the 15–24 years age group; condoms (Nirodh) help protect against STIs.'
    }
  ],
  'bio-sub-3-5': [
    {
      badge: '4M Case • Sahodaya',
      question: 'Case: A woman cannot produce an ovum, but her fallopian tubes and uterus are healthy. Differentiate GIFT, ZIFT, IUT, and ICSI.',
      answer:
        'Suggested ART: GIFT (Gamete Intra Fallopian Transfer) — transfers a donor ovum into her fallopian tube.\nZIFT vs IUT: ZIFT transfers a zygote/embryo up to 8 blastomeres into the fallopian tube; IUT transfers an embryo with more than 8 blastomeres into the uterus.\nICSI: directly injects a single sperm into an ovum in the lab. (Pg. 48)'
    }
  ],

  // Ch 4
  'bio-sub-4-1': [
    {
      badge: '3M • Big Orange',
      question: 'State Mendel’s Law of Segregation with the monohybrid cross ratios.',
      answer:
        'Law of Segregation (universal law): Alleles do not blend; they separate during gamete formation so each gamete receives only one allele.\nMonohybrid F₂ phenotypic ratio = 3 Tall : 1 Dwarf; genotypic ratio = 1 TT : 2 Tt : 1 tt.'
    }
  ],
  'bio-sub-4-2': [
    {
      badge: '4M Case • Sahodaya',
      question: 'Case: Crossing Red (RR) and White (rr) Snapdragon gives Pink (Rr) in F₁. Contrast this with Co-dominance.',
      answer:
        'Pattern: Incomplete dominance (neither allele is fully dominant); F₂ phenotypic and genotypic ratios are both 1 : 2 : 1.\nCo-dominance: Both alleles express equally side by side — e.g., human AB blood group (IᴬIᴮ).\nABO blood group also shows Multiple Alleles (three alleles: Iᴬ, Iᴮ, i).'
    }
  ],
  'bio-sub-4-3': [
    {
      badge: '5M • Sahodaya',
      question: 'Work out a dihybrid cross (RRYY × rryy) and state the Law of Independent Assortment.',
      answer:
        'F₁ generation: All Round-Yellow (RrYy).\nF₂ phenotypic ratio: 9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green.\nLaw of Independent Assortment: When two pairs of traits are combined in a hybrid, segregation of one pair is independent of the other pair.'
    }
  ],
  'bio-sub-4-4': [
    {
      badge: '2M • Big Orange',
      question: 'Define Linkage and Recombination.',
      answer:
        'Linkage: physical association of genes on the same chromosome so they tend to be inherited together.\nRecombination: generation of new, non-parental gene combinations due to crossing over during meiosis.'
    }
  ],
  'bio-sub-4-5': [
    {
      badge: '3M • Big Orange',
      question: 'Differentiate between Polygenic Inheritance and Pleiotropy with one example each.',
      answer:
        'Polygenic inheritance: One trait controlled by 3 or more genes + environment (additive effect) — e.g., human skin colour, height.\nPleiotropy: A single gene causes multiple traits/effects — e.g., Phenylketonuria (PKU), where mutation in one enzyme gene (phenylalanine hydroxylase) causes mental retardation plus reduced hair and skin pigmentation.'
    }
  ],
  'bio-sub-4-6': [
    {
      badge: '3M • Sahodaya',
      question: 'Explain sex determination in Honeybees and Birds.',
      answer:
        'Honeybees (Haplodiploidy): Fertilised egg develops into diploid female (2n = 32, queen/worker); unfertilised egg develops by parthenogenesis into haploid male (n = 16, drone). Males have no father and no sons, but have a grandfather and grandsons.\nBirds (ZZ–ZW): Female is heterogametic (ZW) and decides the sex; Male is homogametic (ZZ). (Fig 4.13, Pg. 71)'
    }
  ],
  'bio-sub-4-8': [
    {
      badge: '3M • Sahodaya',
      question: 'Compare Sickle-Cell Anaemia and Thalassemia.',
      answer:
        'Sickle-cell anaemia: Qualitative defect — single base change (GAG → GUG) swaps Glutamic acid for Valine at the 6th position of β-globin, making RBCs sickle-shaped.\nThalassemia: Quantitative defect — too few α- or β-globin chains are made, causing anaemia.'
    }
  ],
  'bio-sub-4-9': [
    {
      badge: '3M/4M • Big Orange',
      question: 'Differentiate Aneuploidy vs Polyploidy. Give the cause and two symptoms of Down’s, Klinefelter’s, and Turner’s syndromes.',
      answer:
        'Aneuploidy: gain/loss of 1 or more chromosomes; Polyploidy: increase in a whole set of chromosomes (common in plants).\nDown’s (Trisomy 21, 47): short stature, small round head, furrowed tongue, palm crease.\nKlinefelter’s (47, XXY): masculine build + breast development (gynaecomastia), sterile.\nTurner’s (45, X0): sterile female, rudimentary ovaries, underdeveloped secondary sexual traits. (Fig 4.16, Pg. 75)'
    }
  ],

  // Ch 5
  'bio-sub-5-1': [
    {
      badge: '3M • Big Orange',
      question: 'State three key features of the DNA double helix and Chargaff’s rule.',
      answer:
        'Two antiparallel strands (5′→3′ and 3′→5′) with a sugar-phosphate backbone.\nBase pairing via H-bonds: A = T (2 H-bonds) and G ≡ C (3 H-bonds); pitch = 3.4 nm (10 bp per turn).\nChargaff’s rule: A = T, G = C, and (A + G) / (T + C) = 1.'
    }
  ],
  'bio-sub-5-3': [
    {
      badge: '3M • Big Orange',
      question: 'How did Griffith, Avery–MacLeod–McCarty, and Hershey–Chase prove DNA is the genetic material?',
      answer:
        'Griffith: Heat-killed virulent S-strain + live R-strain killed mice and yielded live S-strain (transformation).\nAvery–MacLeod–McCarty: Only DNase stopped transformation (protease/RNase did not), proving DNA transforms.\nHershey–Chase: Labelled phage protein with ³⁵S and DNA with ³²P; after Infection → Blending → Centrifugation, only ³²P entered E. coli. (Fig 5.5, Pg. 86)'
    }
  ],
  'bio-sub-5-5': [
    {
      badge: '5M • Sahodaya',
      question: 'Explain the Meselson and Stahl experiment proving semi-conservative DNA replication.',
      answer:
        'E. coli was grown in heavy ¹⁵NH₄Cl (heavy DNA) and then shifted to light ¹⁴NH₄Cl, separated via CsCl density gradient.\nAfter 20 min (1st generation): 100% intermediate (hybrid ¹⁵N/¹⁴N) band.\nAfter 40 min (2nd generation): 50% hybrid + 50% light (¹⁴N/¹⁴N) DNA — proving each new DNA keeps one old strand and builds one new strand.'
    }
  ],
  'bio-sub-5-6': [
    {
      badge: '5M • Sahodaya',
      question: 'How is hnRNA processed into mature mRNA in eukaryotes? Briefly note prokaryotic transcription.',
      answer:
        'Eukaryotic hnRNA undergoes 3 steps: (1) Splicing — introns removed, exons joined; (2) Capping — methyl guanosine triphosphate added at 5′ end; (3) Tailing — 200–300 adenylate residues (poly-A tail) added at 3′ end.\nProkaryotes: One RNA polymerase uses σ (sigma) factor to start and ρ (rho) factor to stop. (Fig 5.10, Pg. 93)'
    }
  ],
  'bio-sub-5-9': [
    {
      badge: '5M • Sahodaya',
      question: 'Explain the Lac Operon in E. coli in the absence and presence of lactose.',
      answer:
        'Absence of lactose (OFF): Regulator gene (i) makes repressor protein → binds operator (o) → blocks RNA polymerase → no transcription.\nPresence of lactose (ON): Lactose (inducer) binds and inactivates repressor → RNA polymerase transcribes z (β-galactosidase), y (permease), and a (transacetylase). (Fig 5.14, Pg. 101)'
    }
  ],
  'bio-sub-5-11': [
    {
      badge: '3M • Big Orange',
      question: 'List the 6 sequential steps of DNA Fingerprinting. What are VNTRs?',
      answer:
        '6 Steps: (1) Isolation of DNA, (2) Digestion with restriction endonucleases, (3) Separation by gel electrophoresis, (4) Blotting onto nylon/nitrocellulose membrane, (5) Hybridisation with labelled VNTR probe, (6) Detection by autoradiography.\nVNTRs: Variable Number of Tandem Repeats — short repeating DNA sequences whose copy number varies from person to person. (Pg. 106)'
    }
  ],

  // Ch 6
  'bio-sub-6-1': [
    {
      badge: '3M • Sahodaya',
      question: 'Explain S.L. Miller’s experiment (1953) supporting Oparin–Haldane chemical evolution.',
      answer:
        'Oparin–Haldane proposed life arose from non-living organic molecules in a hot, oxygen-free (reducing) early atmosphere.\nMiller recreated this in a closed flask at 800 °C with electric sparks passing through CH₄, H₂, NH₃, and water vapour.\nResult: Formation of amino acids, proving organic molecules could form abiogenetically. (Fig 6.1, Pg. 111)'
    }
  ],
  'bio-sub-6-2': [
    {
      badge: '2M/3M • Sahodaya',
      question: 'Differentiate between Homologous and Analogous organs with two examples each.',
      answer:
        'Homologous (Divergent evolution): Same basic structure, different functions, common ancestor — e.g., forelimbs of whale/bat/human; thorns of Bougainvillea & tendrils of Cucurbita.\nAnalogous (Convergent evolution): Different structure, same function, similar habitat — e.g., wings of butterfly & bird; sweet potato (root) & potato (stem). (Fig 6.3, Pg. 115)'
    }
  ],
  'bio-sub-6-3': [
    {
      badge: '2M/3M • Big Orange',
      question: 'What is Adaptive Radiation? Give two classic examples.',
      answer:
        'Evolution of different species from one common ancestor in a given geographical area, spreading into different habitats.\nExamples: (1) Darwin’s finches on Galapagos Islands (beak shapes adapted to different foods), (2) Australian marsupials (koala, kangaroo, wombat, Tasmanian wolf). (Fig 6.5–6.6, Pg. 117)'
    }
  ],
  'bio-sub-6-4': [
    {
      badge: '2M • Quick Q',
      question: 'How does Hugo de Vries’ Mutation Theory differ from Darwin’s Natural Selection?',
      answer:
        'Darwin: Evolution is caused by small, gradual, directional variations ("branching descent" and "natural selection").\nHugo de Vries: Evolution happens by sudden, large, random, directionless mutations — called Saltation (single-step large mutation).'
    }
  ],
  'bio-sub-6-5': [
    {
      badge: '3M • Big Orange',
      question: 'State the Hardy–Weinberg Principle and list the 5 factors that disturb it.',
      answer:
        'Principle: Allele frequencies in a population stay constant across generations (p + q = 1 and p² + 2pq + q² = 1).\n5 disturbing factors: (1) Gene migration / Gene flow, (2) Genetic drift (chance change in small populations / Founder effect), (3) Mutation, (4) Genetic recombination, (5) Natural selection (Stabilising, Directional, Disruptive). (Fig 6.8, Pg. 120–121)'
    }
  ],

  // Ch 7
  'bio-sub-7-3': [
    {
      badge: '3M • Big Orange',
      question: 'Name the 4 barriers of Innate Immunity and describe an Antibody molecule (H₂L₂).',
      answer:
        '4 Barriers: Physical (skin, mucus), Physiological (stomach HCl, saliva, tears), Cellular (neutrophils, monocytes, macrophages, NK cells), Cytokine (interferons from virus-infected cells).\nAntibody: Y-shaped protein made of 2 Heavy and 2 Light chains (H₂L₂) linked by disulphide bonds, with antigen-binding sites at the tips.'
    }
  ],
  'bio-sub-7-4': [
    {
      badge: '3M • Big Orange',
      question: 'What is an allergy? Name the antibody, chemicals, symptoms, and drugs used for relief.',
      answer:
        'Allergy: exaggerated immune response to harmless environmental allergens (dust mites, pollen).\nAntibody: IgE. Chemicals released by mast cells: Histamine and Serotonin.\nSymptoms: sneezing, watery eyes, running nose, difficulty breathing.\nRelief drugs: Anti-histamines, adrenaline, and steroids. (Pg. 136)'
    }
  ],
  'bio-sub-7-6': [
    {
      badge: '4M Case • Sahodaya',
      question: 'Case: A patient tests HIV positive and their helper T-cell count drops. Explain how HIV replicates and why macrophages are called "HIV factories".',
      answer:
        'HIV enters macrophages; enzyme Reverse Transcriptase converts viral RNA into viral DNA, which joins the host genome to keep making new viruses.\nMacrophages survive while churning out viruses — hence called "HIV factories".\nHIV then enters and destroys Helper T-lymphocytes, causing severe immunodeficiency. Treatment: Antiretroviral drugs only prolong life. (Fig 7.6, Pg. 138)'
    }
  ],
  'bio-sub-7-7': [
    {
      badge: '4M Case • Sahodaya',
      question: 'Differentiate Benign vs Malignant tumours (Metastasis & Contact inhibition). Name the plant source of Opioids, Cannabinoids, and Cocaine.',
      answer:
        'Normal cells show contact inhibition (stop dividing on touching neighbours); cancer cells lose this property.\nBenign: stays in one place, little damage. Malignant: rapidly divides and spreads via blood to form new tumours elsewhere (Metastasis).\nDrugs: Opioids/Heroin (Papaver somniferum — depressant), Cannabinoids (Cannabis sativa — affects heart), Cocaine (Erythroxylum coca — CNS stimulant, blocks dopamine transport). (Pg. 141–143)'
    }
  ],

  // Ch 8
  'bio-sub-8-1': [
    {
      badge: '2M • Big Orange',
      question: 'Name the bacterium and gas responsible for large holes in Swiss cheese.',
      answer:
        'Bacterium: Propionibacterium sharmanii.\nGas produced: Large amounts of CO₂ create the characteristic big holes in Swiss cheese.'
    }
  ],
  'bio-sub-8-2': [
    {
      badge: '3M • Big Orange',
      question: 'Name the microbial source and use of Cyclosporin A, Statins, and Streptokinase.',
      answer:
        'Cyclosporin A: Fungus Trichoderma polysporum → immunosuppressant for organ-transplant patients.\nStatins: Yeast Monascus purpureus → lowers blood cholesterol (competitively blocks cholesterol-making enzyme).\nStreptokinase: Bacterium Streptococcus → "clot buster" to remove blood clots in heart attack patients.'
    }
  ],
  'bio-sub-8-3': [
    {
      badge: '5M • Sahodaya',
      question: 'Explain Primary and Secondary sewage treatment, BOD, and biogas production.',
      answer:
        'Primary (Physical): Filtration removes floating debris; sedimentation settles grit as primary sludge.\nSecondary (Biological): Effluent enters aeration tank → aerobic bacteria + fungi form mesh-like flocs → eat organic matter and drastically lower BOD (Biochemical Oxygen Demand).\nSettling tank forms activated sludge → pumped into anaerobic sludge digester where methanogens produce biogas (CH₄ + H₂S + CO₂).'
    }
  ],
  'bio-sub-8-5': [
    {
      badge: '2M/3M • Big Orange',
      question: 'How do Bacillus thuringiensis (Bt) and Baculoviruses act as biocontrol agents?',
      answer:
        'Bacillus thuringiensis (Bt): Dried spores mixed with water and sprayed on plants; toxin activates in caterpillar gut and kills butterfly larvae without harming other insects.\nBaculoviruses (Nucleopolyhedrovirus): Species-specific, narrow-spectrum viral insecticides ideal for IPM — no harm to plants, mammals, birds, fish, or non-target insects.'
    }
  ]
};

export const BIOLOGY_EXAM_ANGLES = {
  'bio-sub-1-2': 'Watch cell vs nuclei count: Mature embryo sac is 7-celled (3 antipodals + 2 synergids + 1 egg + 1 central cell) but 8-nucleate (central cell has 2 polar nuclei). Practice Fig 1.8(c), Pg. 10.',
  'bio-sub-1-3': 'Classic 2M twist: Geitonogamy is functionally cross-pollination (needs a pollinating agent) but genetically self-pollination (pollen comes from the same plant).',
  'bio-sub-1-6': 'Quick check: Apple/Strawberry/Cashew = False fruits (thalamus); Banana = Parthenocarpic (seedless); Black pepper/Beet = Perisperm (persistent nucellus).',
  'bio-sub-2-4': 'Hormone-graph staple (Fig 2.9, Pg. 34): Day 14 LH surge triggers ovulation; after ovulation, Corpus Luteum secretes Progesterone to maintain the endometrium.',
  'bio-sub-3-2': 'Exact IUD distinction: Cu²⁺ ions (CuT) reduce sperm motility; Hormone IUDs (LNG-20) make the uterus unsuitable for implantation and cervix hostile to sperms.',
  'bio-sub-3-3': 'Do not miss the Yellow Box (Pg. 46): MTP Amendment Act 2017 allows termination up to 12 weeks (1 doctor) and 12–24 weeks (2 doctors).',
  'bio-sub-3-5': 'Blastomere rule for 4M Case: ZIFT = up to 8 blastomeres into fallopian tube; IUT = more than 8 blastomeres into uterus; GIFT = donor ovum into fallopian tube.',
  'bio-sub-4-2': '1:2:1 ratio trap: Both phenotypic and genotypic ratios are 1:2:1 in Incomplete Dominance (Snapdragon), whereas AB blood group is Co-dominance.',
  'bio-sub-4-8': 'Contrast both blood disorders: Sickle-cell anaemia is qualitative (GAG → GUG, Glu → Val), whereas Thalassemia is quantitative (fewer α/β globin chains).',
  'bio-sub-5-1': 'Quick Chargaff sum: If Adenine = 20%, then Thymine = 20%, and Guanine = Cytosine = 30%. Length of human diploid DNA ≈ 2.2 m.',
  'bio-sub-5-5': 'Meselson–Stahl ratio shortcut: After 20 min (1st gen) = 100% hybrid; after 40 min (2nd gen) = 50% hybrid + 50% light; after 60 min (3rd gen) = 25% hybrid + 75% light.',
  'bio-sub-5-9': 'Common MCQ trap: Lactose acts as the inducer, and Lac operon control by the repressor protein is Negative Regulation (Fig 5.14, Pg. 101).',
  'bio-sub-6-2': 'Ancestry vs Function: Sweet potato (root) & Potato (stem) = Analogous (convergent); Bougainvillea thorn & Cucurbita tendril (both stem) = Homologous (divergent).',
  'bio-sub-6-5': 'Hardy–Weinberg numerical cue: Always start with q² (homozygous recessive), take √q² to get q, then p = 1 − q, and heterozygotes = 2pq.',
  'bio-sub-7-6': '4M Case staple (Fig 7.6, Pg. 138): Macrophages survive as "HIV factories", while progressive loss of Helper T-lymphocytes causes AIDS immunodeficiency.',
  'bio-sub-8-2': 'High-frequency match table: Cyclosporin A (Trichoderma — immunosuppressant), Statins (Monascus — lowers cholesterol), Streptokinase (Streptococcus — clot buster).',
  'bio-sub-9-2': '4M Case staple: DNA is negatively charged so it moves toward the positive Anode; smallest fragments travel farthest; stained with Ethidium Bromide → bright orange bands under UV.',
  'bio-sub-11-3': 'Growth curve cue: Exponential (J-shaped, unlimited food) = dN/dt = rN; Logistic (S-shaped, realistic with carrying capacity K) = dN/dt = rN[(K − N)/K].'
};

function enrichBioCh1To8(chapter) {
  const subchapters = (chapter.subchapters || [])
    .filter((sub) => BIOLOGY_D_CH1_TO_8_TOPICS[sub.id])
    .map((sub) => {
      const customQa = BIOLOGY_SAHODAYA_QA[sub.id] || [];
      const fallbackPyqs =
        customQa.length > 0
          ? []
          : (PYQ_DATABASE?.biology || [])
              .filter((q) => q.subtopicId === sub.id)
              .slice(0, 1)
              .map((q, idx) => pyqToQaPair(q, idx));
      const extraQa = customQa.length > 0 ? customQa : fallbackPyqs;

      const sections = (sub.sections || []).map((sec, sIdx) =>
        enrichSectionWithQa(sec, sub.id, sIdx === 0 ? extraQa : [])
      );

      return {
        ...sub,
        isImportant: true,
        examTag: BIOLOGY_D_CH1_TO_8_TOPICS[sub.id],
        sections
      };
    });

  const examSlotBadge = BIOLOGY_CHAPTER_EXAM_SLOTS[chapter.id] || 'High-Yield';
  return {
    ...chapter,
    subchapters,
    examSlotBadge,
    tag: `${examSlotBadge} • ${subchapters.length} key topics`
  };
}

function filterBioVol2Chapter(chapter) {
  // Keep all important subtopics + the user's exact Ch 9–13 Important Questions subchapters untouched
  const subchapters = (chapter.subchapters || []).filter((sub) => sub.isImportant !== false);
  const examSlotBadge = BIOLOGY_CHAPTER_EXAM_SLOTS[chapter.id] || 'High-Yield';
  return {
    ...chapter,
    subchapters,
    examSlotBadge,
    tag: `${examSlotBadge} • ${subchapters.length} key topics`
  };
}

export const CLEAN_BIOLOGY_CHAPTERS = [
  ...BIOLOGY_CHAPTERS.map(enrichBioCh1To8),
  ...BIOLOGY_CHAPTERS_VOL2.map(filterBioVol2Chapter)
];

export const CLEAN_BIOLOGY_SYLLABUS = {
  id: 'biology',
  name: 'Biology',
  code: '044',
  accentColor: '#6B7F5E',
  description: 'Clusters Sahodaya & CBSE Exam-Focused Biology (Ch 1–13): 5M/4M/3M Priority Slots, Short Simple Q&As & Key Diagrams',
  volumes: [
    {
      id: 'bio-vol-1',
      title: 'NCERT Class 12 Biology',
      subtitle: 'Clusters Sahodaya Blueprint (Ch 1–13 • 5M Powerhouses, 4M Case Studies & 3M Scoring)',
      chapters: CLEAN_BIOLOGY_CHAPTERS
    }
  ]
};
