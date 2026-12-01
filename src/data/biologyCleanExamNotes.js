// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED BIOLOGY SYLLABUS (SINGLE VOLUME: CH 1–13)
// ============================================================================
// • Keeps Biology strictly as 1 single volume (Chapters 1–13).
// • Chapters 9–13: Preserves the user's exact 3-topic-per-chapter Important
//   Questions subtopics (bio-sub-9-6, 10-6, 11-5, 12-5, 13-5) & flagged topics
//   100% untouched.
// • Chapters 1–8: Trimmed to high-yield repeated CBSE board subtopics, enriched
//   with point-wise PYQs from PYQ_DATABASE.biology + subtle exam-angle notes.
// ============================================================================

import { BIOLOGY_CHAPTERS } from './biologyNotes.js';
import { BIOLOGY_CHAPTERS_VOL2 } from './biologyVol2Notes.js';
import { PYQ_DATABASE } from './pyqData.js';
import { enrichSectionWithQa, pyqToQaPair } from './cleanNotesHelper.js';

export const BIOLOGY_D_CH1_TO_8_TOPICS = {
  // Ch 1 — Sexual Reproduction in Flowering Plants
  'bio-sub-1-1': 'Microsporangium 4 wall layers (Tapetum) & Pollen grain (CBSE 2024)',
  'bio-sub-1-2': 'Anatropous ovule & 7-celled, 8-nucleate embryo sac (CBSE 2023, 5M)',
  'bio-sub-1-3': 'Autogamy, Geitonogamy, Xenogamy & Outbreeding devices (CBSE 2023, 2022)',
  'bio-sub-1-5': 'Double fertilisation: Syngamy + Triple fusion (CBSE 2023, 5M)',
  'bio-sub-1-6': 'Endosperm, Dicot vs Monocot embryo & True/False/Parthenocarpic fruits',
  'bio-sub-1-7': 'Apomixis & Polyembryony in hybrid seed industry (CBSE 2024)',

  // Ch 2 — Human Reproduction
  'bio-sub-2-1': 'Seminiferous tubules (Sertoli & Leydig cells) & hormonal control',
  'bio-sub-2-3': 'Spermatogenesis vs Oogenesis + Sperm diagram (CBSE 2024, 2022, 5M)',
  'bio-sub-2-4': 'Menstrual cycle: Pituitary (FSH/LH) & Ovarian hormones (CBSE 2023, 5M)',
  'bio-sub-2-5': 'Capacitation, Zona pellucida block & Blastocyst implantation (CBSE 2023)',
  'bio-sub-2-6': 'Placenta endocrine hormones (hCG, hPL, Relaxin)',
  'bio-sub-2-7': 'Foetal ejection reflex (Oxytocin) & Colostrum IgA (CBSE 2024)',

  // Ch 3 — Reproductive Health
  'bio-sub-3-2': 'Contraceptives: Non-medicated, Cu-releasing & Hormone IUDs (CBSE 2024)',
  'bio-sub-3-3': 'MTP safety window & Amniocentesis statutory ban',
  'bio-sub-3-5': 'ART: IVF-ET (ZIFT vs IUT), GIFT, ICSI & AI (CBSE 2023)',

  // Ch 4 — Principles of Inheritance and Variation
  'bio-sub-4-1': 'Monohybrid cross, Test cross & Law of Segregation',
  'bio-sub-4-2': 'Incomplete dominance (Snapdragon), Codominance & ABO alleles (CBSE 2023)',
  'bio-sub-4-3': 'Dihybrid cross (9:3:3:1) & Law of Independent Assortment',
  'bio-sub-4-4': 'Morgan’s Drosophila linkage vs recombination',
  'bio-sub-4-6': 'Sex determination: XX-XY, ZZ-ZW (birds) & Honeybee haplodiploidy (CBSE 2024)',
  'bio-sub-4-7': 'Pedigree analysis: Autosomal vs X-linked recessive/dominant',
  'bio-sub-4-8': 'Haemophilia, Sickle-cell anaemia (GAG → GUG) & Thalassemia (CBSE 2024, 5M)',
  'bio-sub-4-9': 'Down (Trisomy 21), Klinefelter (47, XXY) & Turner (45, X0) syndromes (CBSE 2023)',

  // Ch 5 — Molecular Basis of Inheritance
  'bio-sub-5-1': 'Watson–Crick double helix, Chargaff’s rule & Central Dogma',
  'bio-sub-5-2': 'Nucleosome packaging (Histone octamer H2A, H2B, H3, H4) & Euchromatin vs Heterochromatin',
  'bio-sub-5-3': 'Griffith transformation & Hershey–Chase ³²P / ³⁵S experiment',
  'bio-sub-5-5': 'Meselson–Stahl ¹⁵N/¹⁴N proof & Replication fork enzymes (CBSE 2024, 5M)',
  'bio-sub-5-6': 'Transcription unit & Eukaryotic hnRNA splicing, capping, tailing (CBSE 2023, 5M)',
  'bio-sub-5-7': 'Genetic code salient features (AUG dual role) & tRNA adapter (CBSE 2024)',
  'bio-sub-5-8': 'Translation: Charging of tRNA, Ribosome 23S rRNA ribozyme & Release factors',
  'bio-sub-5-9': 'Lac Operon (Jacob & Monod): i, z, y, a genes in absence/presence of lactose (5M)',
  'bio-sub-5-10': 'Human Genome Project (HGP): Goals, BAC/YAC & salient features',
  'bio-sub-5-11': 'DNA Fingerprinting (Alec Jeffreys): VNTRs & Southern blotting steps',

  // Ch 6 — Evolution
  'bio-sub-6-1': 'Oparin–Haldane chemical evolution & Miller–Urey spark-discharge experiment',
  'bio-sub-6-2': 'Homologous (divergent) vs Analogous (convergent) organs',
  'bio-sub-6-3': 'Industrial melanism (Biston betularia) & Darwin’s finches adaptive radiation',
  'bio-sub-6-5': 'Hardy–Weinberg p² + 2pq + q² = 1, 5 disturbing factors & 3 selection graphs',
  'bio-sub-6-7': 'Human evolution: Dryopithecus → Homo erectus → Neanderthal → Homo sapiens',

  // Ch 7 — Human Health and Disease
  'bio-sub-7-1': 'Typhoid (Widal), Pneumonia, Ascariasis, Filariasis & Amoebiasis',
  'bio-sub-7-2': 'Plasmodium life cycle: Sporozoites (human liver/RBCs) & Gametocytes (Anopheles)',
  'bio-sub-7-3': 'Innate (4 barriers) vs Acquired immunity, B/T cells & H₂L₂ Antibody diagram',
  'bio-sub-7-4': 'Active vs Passive immunity, Colostrum/Vaccination & IgE Allergy',
  'bio-sub-7-5': 'Primary (Bone marrow, Thymus) vs Secondary lymphoid organs & MALT (50%)',
  'bio-sub-7-6': 'AIDS: HIV retrovirus replication in macrophages & Helper T-lymphocytes (ELISA)',
  'bio-sub-7-7': 'Cancer (contact inhibition, metastasis) & Opioids / Cannabinoids / Coca alkaloids',

  // Ch 8 — Microbes in Human Welfare
  'bio-sub-8-1': 'LAB (curd, Vit B₁₂), Baker’s yeast, Propionibacterium (Swiss cheese)',
  'bio-sub-8-2': 'Bioactive molecules: Cyclosporin A (Trichoderma) & Statins (Monascus purpureus)',
  'bio-sub-8-3': 'Sewage treatment: Primary vs Secondary (flocs, BOD reduction, anaerobic digester)',
  'bio-sub-8-4': 'Methanobacterium (rumen & gobar gas plant)',
  'bio-sub-8-5': 'Biocontrol (Bt, Trichoderma, Nucleopolyhedrovirus) & Biofertilisers (Rhizobium, Glomus)'
};

export const BIOLOGY_EXAM_ANGLES = {
  'bio-sub-1-2': 'Watch cell vs nuclei count: Mature angiosperm embryo sac is 7-celled (3 antipodals + 2 synergids + 1 egg + 1 central cell) but 8-nucleate (central cell has 2 polar nuclei).',
  'bio-sub-1-3': 'Classic 2-mark twist: Why is Geitonogamy functionally cross-pollination (involves pollinating agent) yet genetically autogamy (pollen comes from the same plant)?',
  'bio-sub-2-4': 'Often asked via hormone-level graph: LH surge on Day 14 ruptures Graafian follicle (ovulation), after which Corpus Luteum secretes Progesterone to maintain endometrium.',
  'bio-sub-3-2': 'Be precise on IUD mechanisms: Cu²⁺ ions suppress sperm motility/fertilising capacity, whereas Hormone-releasing IUDs (Progestasert, LNG-20) make the uterus unsuitable for implantation and cervix hostile to sperms.',
  'bio-sub-4-8': 'Always contrast the two blood disorders: Sickle-cell anaemia is a qualitative defect (β-globin 6th codon GAG → GUG, Glu → Val), whereas Thalassemia is a quantitative defect (reduced α or β globin synthesis).',
  'bio-sub-5-1': 'Quick Chargaff numerical: In dsDNA, A = T and G = C, so A + G = T + C = 50% (if Cytosine = 20%, then G = 20%, and A = T = 30%).',
  'bio-sub-5-5': 'Often asked: If E. coli (20-min generation) grown in ¹⁵NH₄Cl is shifted to ¹⁴NH₄Cl, find the % of hybrid vs light DNA after 40 min (2 generations → 50% hybrid, 50% light) or 60 min (25% hybrid, 75% light).',
  'bio-sub-5-9': 'Common trap: Lactose is the inducer (causes low-level constitutive permease entry), and Lac operon regulation by repressor is negative regulation.',
  'bio-sub-6-2': 'Check ancestry vs function: Sweet potato (root modification) and Potato (stem modification) are Analogous (convergent evolution), whereas Thorns of Bougainvillea and Tendrils of Cucurbita (both axillary buds) are Homologous (divergent).',
  'bio-sub-7-6': 'Important clinical distinction: Macrophages act as an "HIV factory" (survive while producing viruses), whereas progressive destruction of Helper T-lymphocytes causes the fatal immunodeficiency.',
  'bio-sub-8-2': 'High-frequency match-the-following table: Aspergillus niger (Citric acid), Acetobacter aceti (Acetic acid), Clostridium butylicum (Butyric acid), Streptokinase (clot buster), Cyclosporin A (immunosuppressant), Statins (blood-cholesterol lowering).'
};

function enrichBioCh1To8(chapter) {
  const subchapters = (chapter.subchapters || [])
    .filter((sub) => BIOLOGY_D_CH1_TO_8_TOPICS[sub.id])
    .map((sub) => {
      const matchingPyqs = (PYQ_DATABASE?.biology || [])
        .filter((q) => q.subtopicId === sub.id)
        .map((q, idx) => pyqToQaPair(q, idx));

      const sections = (sub.sections || []).map((sec, sIdx) =>
        enrichSectionWithQa(sec, sub.id, sIdx === 0 ? matchingPyqs : [])
      );

      return {
        ...sub,
        isImportant: true,
        examTag: BIOLOGY_D_CH1_TO_8_TOPICS[sub.id],
        sections
      };
    });

  return {
    ...chapter,
    subchapters,
    tag: `${subchapters.length} important topics • PYQ Focus`
  };
}

function filterBioVol2Chapter(chapter) {
  // Keep all important subtopics + the user's exact Ch 9–13 Important Questions subchapters untouched
  const subchapters = (chapter.subchapters || []).filter((sub) => sub.isImportant !== false);
  return {
    ...chapter,
    subchapters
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
  description: 'Exam-Focused NCERT Biology (Ch 1–13): Repeated Board Questions, Diagrams & Curated Ch 9–13 Important Questions',
  volumes: [
    {
      id: 'bio-vol-1',
      title: 'NCERT Class 12 Biology',
      subtitle: 'Reproduction, Genetics, Evolution, Human Welfare, Biotechnology & Ecology (Ch 1–13 • Important Focus)',
      chapters: CLEAN_BIOLOGY_CHAPTERS
    }
  ]
};
