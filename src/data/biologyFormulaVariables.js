// Curated variable & acronym explanations (`symbol → plain-English meaning`) for NCERT Class 12 Biology formula & key-relation cards across Chapters 1–13.
// Keys are matched case-insensitively against formula strings rendered in FormulaCard.jsx.

const BIOLOGY_FORMULA_ENTRIES = [
  // =========================================================================
  // CHAPTER 1: SEXUAL REPRODUCTION IN FLOWERING PLANTS
  // =========================================================================
  {
    match: ['pmc (2n)', 'meiosis → tetrad'],
    title: 'Microsporogenesis (Pollen Mother Cell Division)',
    variables: [
      { sym: 'PMC', desc: 'Pollen Mother Cell (diploid sporogenous cell inside anther)' },
      { sym: '2n → n', desc: 'Diploid cell divides by meiosis to produce 4 haploid (n) microspores' }
    ]
  },
  {
    match: ['mmc (2n)', 'megaspores'],
    title: 'Megasporogenesis (Ovule Development)',
    variables: [
      { sym: 'MMC', desc: 'Megaspore Mother Cell (single diploid cell at micropylar region of nucellus)' },
      { sym: '2n → n', desc: 'Diploid MMC undergoes meiosis into 4 haploid megaspores (only 1 stays functional)' }
    ]
  },
  {
    match: ['syngamy: n + n → 2n'],
    title: 'Double Fertilisation — Syngamy (Zygote Formation)',
    variables: [
      { sym: 'n + n → 2n', desc: 'Fusion of one haploid male gamete (n) with the haploid egg cell (n) forming diploid Zygote (2n)' }
    ]
  },
  {
    match: ['triple fusion: n + n + n → 3n'],
    title: 'Double Fertilisation — Triple Fusion (Endosperm Formation)',
    variables: [
      { sym: 'n + n + n → 3n', desc: 'Second male gamete (n) fuses with 2 polar nuclei (n + n) inside the central cell' },
      { sym: 'PEN', desc: 'Primary Endosperm Nucleus (triploid 3n nucleus that develops into nutritive endosperm)' }
    ]
  },

  // =========================================================================
  // CHAPTER 2: HUMAN REPRODUCTION
  // =========================================================================
  {
    match: ['lh → leydig', 'fsh → sertoli'],
    title: 'Hormonal Regulation of Spermatogenesis',
    variables: [
      { sym: 'LH', desc: 'Luteinising Hormone (stimulates Leydig cells to secrete androgens like testosterone)' },
      { sym: 'FSH', desc: 'Follicle Stimulating Hormone (acts on Sertoli cells to secrete spermiogenesis factors)' }
    ]
  },
  {
    match: ['trophoblast → implantation', 'icm → embryo'],
    title: 'Blastocyst Differentiation',
    variables: [
      { sym: 'Trophoblast', desc: 'Outer cell layer of blastocyst that attaches to endometrium for implantation' },
      { sym: 'ICM', desc: 'Inner Cell Mass (group of stem cells that develops into the embryo proper)' }
    ]
  },
  {
    match: ['only in pregnancy: hcg, hpl, relaxin'],
    title: 'Pregnancy-Specific Placental & Ovarian Hormones',
    variables: [
      { sym: 'hCG', desc: 'Human Chorionic Gonadotropin (placental hormone; sustains corpus luteum)' },
      { sym: 'hPL', desc: 'Human Placental Lactogen (supports mammary gland growth & foetal metabolism)' },
      { sym: 'Relaxin', desc: 'Secreted by ovary in late pregnancy (relaxes pelvic ligaments for delivery)' }
    ]
  },
  {
    match: ['colostrum = iga'],
    title: 'Lactation & Passive Immunity',
    variables: [
      { sym: 'Colostrum', desc: 'Thick yellowish first milk produced during the initial days of lactation' },
      { sym: 'IgA', desc: 'Immunoglobulin A antibodies giving newborn passive immunity against infection' }
    ]
  },

  // =========================================================================
  // CHAPTER 3: REPRODUCTIVE HEALTH
  // =========================================================================
  {
    match: ['↓ mmr + ↓ imr'],
    title: 'Population Growth Indicators',
    variables: [
      { sym: 'MMR', desc: 'Maternal Mortality Rate (maternal deaths per 100,000 live births)' },
      { sym: 'IMR', desc: 'Infant Mortality Rate (deaths of infants under 1 year per 1,000 live births)' }
    ]
  },
  {
    match: ['cu-iud: cu ions'],
    title: 'Copper-Releasing IUD Mechanism',
    variables: [
      { sym: 'IUD', desc: 'Intrauterine Device placed in the uterus (e.g., CuT, Cu7, Multiload 375)' },
      { sym: 'Cu²⁺ ions', desc: 'Suppress sperm motility and reduce the fertilising capacity of sperms' }
    ]
  },
  {
    match: ['hormonal iud:'],
    title: 'Hormone-Releasing IUD Mechanism',
    variables: [
      { sym: 'IUD', desc: 'Hormone-releasing intrauterine device (e.g., Progestasert, LNG-20)' },
      { sym: 'Mechanism', desc: 'Makes uterus unsuitable for implantation and makes the cervix hostile to sperms' }
    ]
  },
  {
    match: ['saheli: non-steroidal'],
    title: 'Oral Contraceptive Pill — Saheli',
    variables: [
      { sym: 'Saheli', desc: 'Non-steroidal once-a-week oral contraceptive pill with very few side effects' },
      { sym: 'CDRI', desc: 'Central Drug Research Institute (Lucknow), where Saheli was developed' }
    ]
  },
  {
    match: ['mtp safe up to 12 weeks'],
    title: 'Medical Termination of Pregnancy (MTP)',
    variables: [
      { sym: 'MTP', desc: 'Medical Termination of Pregnancy (intentional / voluntary termination before full term)' },
      { sym: '1st Trimester', desc: 'Up to 12 weeks of pregnancy — considered comparatively safe' }
    ]
  },
  {
    match: ['zift: ≤ 8 blastomeres'],
    title: 'Assisted Reproductive Technology — ZIFT',
    variables: [
      { sym: 'ZIFT', desc: 'Zygote Intra-Fallopian Transfer (in-vitro embryo transfer into the fallopian tube)' },
      { sym: '≤ 8 blastomeres', desc: 'Stage up to 8 embryo cells at which transfer into the oviduct is done' }
    ]
  },
  {
    match: ['iut: > 8 blastomeres'],
    title: 'Assisted Reproductive Technology — IUT',
    variables: [
      { sym: 'IUT', desc: 'Intra-Uterine Transfer (transferring embryos with >8 blastomeres directly into the uterus)' }
    ]
  },
  {
    match: ['gift: ovum → fallopian'],
    title: 'Assisted Reproductive Technology — GIFT',
    variables: [
      { sym: 'GIFT', desc: 'Gamete Intra-Fallopian Transfer (ovum from a donor placed in fallopian tube for in-vivo fertilisation)' }
    ]
  },
  {
    match: ['icsi: sperm injected'],
    title: 'Assisted Reproductive Technology — ICSI',
    variables: [
      { sym: 'ICSI', desc: 'Intra-Cytoplasmic Sperm Injection (single sperm injected directly into ovum in lab)' }
    ]
  },
  {
    match: ['ai/iui: low sperm'],
    title: 'Artificial Insemination (AI / IUI)',
    variables: [
      { sym: 'AI', desc: 'Artificial Insemination (collecting semen from husband/donor and introducing it artificially)' },
      { sym: 'IUI', desc: 'Intra-Uterine Insemination (semen introduced directly into the uterus for low sperm count)' }
    ]
  },

  // =========================================================================
  // CHAPTER 4: PRINCIPLES OF INHERITANCE AND VARIATION
  // =========================================================================
  {
    match: ['monohybrid f₂:'],
    title: 'Mendelian Monohybrid Ratios',
    variables: [
      { sym: 'F₂', desc: 'Second filial generation obtained by selfing F₁ hybrids' },
      { sym: '3 : 1', desc: 'Phenotypic ratio (Dominant trait : Recessive trait)' },
      { sym: '1 : 2 : 1', desc: 'Genotypic ratio (TT : Tt : tt)' }
    ]
  },
  {
    match: ['test cross tt × tt'],
    title: 'Monohybrid Test Cross Ratio',
    variables: [
      { sym: 'Tt × tt', desc: 'Crossing a hybrid organism with a homozygous recessive parent to find unknown genotype' },
      { sym: '1 : 1', desc: 'Equal ratio of tall (Tt) and dwarf (tt) progeny proving F₁ is heterozygous' }
    ]
  },
  {
    match: ['iᴬ = iᴮ > i'],
    title: 'ABO Blood Group Multiple Alleles & Codominance',
    variables: [
      { sym: 'Iᴬ, Iᴮ', desc: 'Codominant alleles producing A and B surface sugars (IᴬIᴮ expresses both → AB group)' },
      { sym: 'i', desc: 'Recessive allele producing no sugar (homozygous ii gives blood group O)' }
    ]
  },
  {
    match: ['dihybrid f₂: 9 : 3 : 3 : 1'],
    title: 'Mendelian Dihybrid Cross Ratio',
    variables: [
      { sym: 'F₂', desc: 'Second filial generation tracking two contrasting trait pairs together' },
      { sym: '9 : 3 : 3 : 1', desc: 'Phenotypic ratio proving independent assortment of the two gene pairs' }
    ]
  },
  {
    match: ['f₁ gametes: ry, ry, ry, ry'],
    title: 'F₁ Dihybrid Gamete Combinations',
    variables: [
      { sym: 'F₁', desc: 'Double heterozygote parent (RrYy) producing 4 equally likely gametes' },
      { sym: 'RY, Ry, rY, ry', desc: 'Equal 25% each (1 : 1 : 1 : 1 dihybrid test cross ratio)' }
    ]
  },
  {
    match: ['pleiotropy: 1 gene'],
    title: 'Pleiotropy Example — Phenylketonuria (PKU)',
    variables: [
      { sym: 'PKU', desc: 'Phenylketonuria (mutation in phenylalanine hydroxylase gene causing mental retardation + low skin/hair pigmentation)' }
    ]
  },
  {
    match: ['grasshopper: xx–xo'],
    title: 'Chromosomal Sex Determination Systems',
    variables: [
      { sym: 'XX–XO', desc: 'Grasshopper: females XX, males have only one X (male heterogamety)' },
      { sym: 'XX–XY', desc: 'Humans & Drosophila: females XX, males XY (male heterogamety)' },
      { sym: 'ZW–ZZ', desc: 'Birds: females ZW (heterogametic), males ZZ (homogametic)' }
    ]
  },
  {
    match: ['honeybee: 2n = 32'],
    title: 'Haplodiploid Sex Determination (Honeybee)',
    variables: [
      { sym: '2n = 32', desc: 'Diploid female (queen/worker) formed from fertilised egg' },
      { sym: 'n = 16', desc: 'Haploid male (drone) formed by parthenogenesis from unfertilised egg' }
    ]
  },
  {
    match: ['sickle cell: gag → gug'],
    title: 'Sickle-Cell Anaemia Point Mutation',
    variables: [
      { sym: 'GAG → GUG', desc: 'Single base change (A → U) at 6th codon of β-globin mRNA' },
      { sym: 'Glu → Val', desc: 'Replaces Glutamic acid with Valine on 6th position of β-globin chain' }
    ]
  },
  {
    match: ['α-thal: chr 16'],
    title: 'Thalassemia Chromosomal Control',
    variables: [
      { sym: 'α-thal', desc: 'Alpha-thalassemia controlled by HBA1 & HBA2 genes on Chromosome 16' },
      { sym: 'β-thal', desc: 'Beta-thalassemia controlled by single HBB gene on Chromosome 11' }
    ]
  },
  {
    match: ["down's: 47, +21"],
    title: "Down's Syndrome Karyotype",
    variables: [
      { sym: '47, +21', desc: 'Trisomy of chromosome 21 (47 total chromosomes instead of 46)' }
    ]
  },
  {
    match: ["klinefelter's: 47, xxy"],
    title: "Klinefelter's Syndrome Karyotype",
    variables: [
      { sym: '47, XXY', desc: 'Presence of an extra X chromosome in a male (tall stature, gynaecomastia, sterile)' }
    ]
  },
  {
    match: ["turner's: 45, x0"],
    title: "Turner's Syndrome Karyotype",
    variables: [
      { sym: '45, X0', desc: 'Monosomy of X chromosome in a female (45 total; rudimentary ovaries, sterile)' }
    ]
  },

  // =========================================================================
  // CHAPTER 5: MOLECULAR BASIS OF INHERITANCE
  // =========================================================================
  {
    match: ['a = t (2 h-bonds)'],
    title: 'DNA Complementary Base Pairing',
    variables: [
      { sym: 'A, T', desc: 'Adenine pairs with Thymine via 2 hydrogen bonds (double bond)' },
      { sym: 'G, C', desc: 'Guanine pairs with Cytosine via 3 hydrogen bonds (triple bond)' }
    ]
  },
  {
    match: ['(a + g)/(t + c) = 1'],
    title: "Chargaff's Purine–Pyrimidine Ratio",
    variables: [
      { sym: 'A + G', desc: 'Total purines in double-stranded DNA' },
      { sym: 'T + C', desc: 'Total pyrimidines in double-stranded DNA (constant 1 : 1 ratio)' }
    ]
  },
  {
    match: ['length = bp × 0.34 nm'],
    title: 'DNA Helix Length & Dimensions',
    variables: [
      { sym: 'bp', desc: 'Total number of base pairs along the double-stranded DNA' },
      { sym: '0.34 nm', desc: 'Axial distance between two consecutive base pairs (0.34 × 10⁻⁹ m)' }
    ]
  },
  {
    match: ['³²p = dna', '³⁵s = protein'],
    title: 'Hershey–Chase Radioactive Labelling',
    variables: [
      { sym: '³²P', desc: 'Radioactive Phosphorus labels phage DNA only (enters bacteria)' },
      { sym: '³⁵S', desc: 'Radioactive Sulphur labels phage protein coat only (stays outside)' }
    ]
  },
  {
    match: ['dna polymerase: 5\'→3\''],
    title: 'DNA Replication Polarity',
    variables: [
      { sym: "5' → 3'", desc: 'Only direction in which DNA polymerase adds new nucleotides' },
      { sym: 'Continuous / Lagging', desc: 'Continuous on 3\'→5\' template; discontinuous (Okazaki fragments) on 5\'→3\' template' }
    ]
  },
  {
    match: ['pol i: rrna', 'pol ii: hnrna'],
    title: 'Eukaryotic RNA Polymerases Division of Labour',
    variables: [
      { sym: 'Pol I', desc: 'RNA Polymerase I transcribes ribosomal RNAs (28S, 18S, 5.8S rRNA)' },
      { sym: 'Pol II', desc: 'RNA Polymerase II transcribes hnRNA (precursor of mRNA)' },
      { sym: 'Pol III', desc: 'RNA Polymerase III transcribes tRNA, 5S rRNA, and snRNAs' }
    ]
  },
  {
    match: ['aug = met + start'],
    title: 'Initiator & Methionine Codon (AUG)',
    variables: [
      { sym: 'AUG', desc: 'Dual-function mRNA codon: initiates translation AND codes for Methionine (Met)' }
    ]
  },
  {
    match: ['utrs ↑ translation'],
    title: 'Untranslated Regions (UTRs)',
    variables: [
      { sym: 'UTRs', desc: 'Untranslated Regions before start codon (5\') and after stop codon (3\') aiding ribosome binding' }
    ]
  },
  {
    match: ['i → repressor', 'z → β-galactosidase'],
    title: 'Lac Operon Structural & Regulatory Genes',
    variables: [
      { sym: 'i gene', desc: 'Inhibitor/regulatory gene coding constitutively for the Lac repressor protein' },
      { sym: 'z gene', desc: 'Codes for β-galactosidase (splits lactose into glucose + galactose)' },
      { sym: 'y gene', desc: 'Codes for Permease (increases cell permeability to β-galactosides)' },
      { sym: 'a gene', desc: 'Codes for Transacetylase' }
    ]
  },
  {
    match: ['dystrophin = largest gene'],
    title: 'Human Genome Benchmarks',
    variables: [
      { sym: 'Mb', desc: 'Megabases (1 million base pairs; Dystrophin spans 2.4 Mb)' }
    ]
  },
  {
    match: ['1.4 million snps'],
    title: 'Single Nucleotide Polymorphisms (SNPs)',
    variables: [
      { sym: 'SNPs', desc: 'Single Nucleotide Polymorphisms (single-base DNA differences across humans used in mapping)' }
    ]
  },
  {
    match: ['probe = vntr'],
    title: 'DNA Fingerprinting Variable Repeats',
    variables: [
      { sym: 'VNTR', desc: 'Variable Number of Tandem Repeats (mini-satellite DNA whose copy number varies per person)' },
      { sym: 'kb', desc: 'Kilobases (1,000 base pairs; human VNTR fragments vary from 0.1 to 20 kb)' }
    ]
  },

  // =========================================================================
  // CHAPTER 6: EVOLUTION
  // =========================================================================
  {
    match: ['p + q = 1'],
    title: 'Hardy–Weinberg Allele Frequency Sum',
    variables: [
      { sym: 'p', desc: 'Frequency of the dominant allele (A) in the gene pool (0 to 1)' },
      { sym: 'q', desc: 'Frequency of the recessive allele (a) in the gene pool (p + q = 1)' }
    ]
  },
  {
    match: ['p² + 2pq + q² = 1'],
    title: 'Hardy–Weinberg Genotype Equilibrium Equation',
    variables: [
      { sym: 'p²', desc: 'Frequency of homozygous dominant individuals (AA)' },
      { sym: '2pq', desc: 'Frequency of heterozygous individuals (Aa)' },
      { sym: 'q²', desc: 'Frequency of homozygous recessive individuals (aa)' }
    ]
  },
  {
    match: ['heterozygote freq = 2pq'],
    title: 'Hardy–Weinberg Carrier / Heterozygote Frequency',
    variables: [
      { sym: '2pq', desc: 'Proportion of heterozygous carriers (Aa) in a population at equilibrium' },
      { sym: 'p, q', desc: 'Dominant (A) and recessive (a) allele frequencies (p + q = 1)' }
    ]
  },
  {
    match: ['factors: gene flow, drift'],
    title: '5 Factors Disturbing Hardy–Weinberg Equilibrium',
    variables: [
      { sym: 'Gene flow', desc: 'Movement of alleles into/out of a population via migration' },
      { sym: 'Genetic drift', desc: 'Random chance fluctuation of allele frequencies in small populations' },
      { sym: 'Selection / Mutation', desc: 'Directional advantage, mutations, or recombination shifting p and q' }
    ]
  },

  // =========================================================================
  // CHAPTER 7: HUMAN HEALTH AND DISEASE
  // =========================================================================
  {
    match: ['antibody formula = h₂l₂'],
    title: 'Immunoglobulin (Antibody) Structure',
    variables: [
      { sym: 'H₂L₂', desc: 'Each Y-shaped antibody has 2 Heavy (H) peptide chains + 2 Light (L) peptide chains linked by disulphide bonds' }
    ]
  },
  {
    match: ['graft rejection = cell-mediated'],
    title: 'Graft Rejection Immunity',
    variables: [
      { sym: 'CMI', desc: 'Cell-Mediated Immunity driven by T-lymphocytes (differentiates self from non-self)' }
    ]
  },
  {
    match: ['colostrum = iga | allergy = ige'],
    title: 'Key Antibody Classes (Immunoglobulins)',
    variables: [
      { sym: 'IgA', desc: 'Antibody in mother’s colostrum (passive immunity for infant)' },
      { sym: 'IgE', desc: 'Antibody triggering allergic responses via mast-cell histamine release' },
      { sym: 'IgG', desc: 'Only antibody class able to cross placenta to protect foetus' }
    ]
  },
  {
    match: ['malt = 50%'],
    title: 'Mucosa-Associated Lymphoid Tissue',
    variables: [
      { sym: 'MALT', desc: 'Mucosa-Associated Lymphoid Tissue lining respiratory, digestive & urogenital tracts (~50% of human lymphoid tissue)' }
    ]
  },
  {
    match: ['helper t (th / cd4+)'],
    title: 'HIV Target Cells',
    variables: [
      { sym: 'TH / CD4+', desc: 'Helper T-lymphocytes destroyed progressively by HIV, lowering immunity' }
    ]
  },
  {
    match: ['screening = elisa | confirmatory = western blot'],
    title: 'AIDS Diagnostic Tests',
    variables: [
      { sym: 'ELISA', desc: 'Enzyme-Linked Immuno-Sorbent Assay (initial HIV screening test)' },
      { sym: 'Western Blot', desc: 'Specific protein-band test used to confirm a positive ELISA result' }
    ]
  },

  // =========================================================================
  // CHAPTER 8: MICROBES IN HUMAN WELFARE
  // =========================================================================
  {
    match: ['lab: milk → curd'],
    title: 'Lactic Acid Bacteria (LAB) Functions',
    variables: [
      { sym: 'LAB', desc: 'Lactic Acid Bacteria (convert milk to curd, enrich Vitamin B₁₂, check stomach pathogens)' }
    ]
  },
  {
    match: ['high bod = highly polluted'],
    title: 'Biochemical Oxygen Demand (BOD)',
    variables: [
      { sym: 'BOD', desc: 'Oxygen consumed by bacteria to oxidise organic matter in 1 L water (higher BOD = greater organic pollution)' }
    ]
  },
  {
    match: ['developed by = iari & kvic'],
    title: 'Indian Biogas Technology Pioneers',
    variables: [
      { sym: 'IARI', desc: 'Indian Agricultural Research Institute' },
      { sym: 'KVIC', desc: 'Khadi and Village Industries Commission' }
    ]
  },
  {
    match: ['bt = butterfly caterpillars'],
    title: 'Bacillus thuringiensis Biocontrol',
    variables: [
      { sym: 'Bt', desc: 'Bacillus thuringiensis bacterium producing gut-lysing Cry toxin specifically against caterpillars' }
    ]
  },
  {
    match: ['baculoviruses (npv)'],
    title: 'Integrated Pest Management (Baculoviruses)',
    variables: [
      { sym: 'NPV', desc: 'Nucleopolyhedrovirus (species-specific viral insecticide harmless to non-target organisms)' },
      { sym: 'IPM', desc: 'Integrated Pest Management (eco-friendly pest control in sensitive areas)' }
    ]
  },

  // =========================================================================
  // CHAPTER 9: BIOTECHNOLOGY — PRINCIPLES AND PROCESSES
  // =========================================================================
  {
    match: ['ecori: 5\'-g↓aattc-3\''],
    title: 'EcoRI Palindromic Recognition Sequence',
    variables: [
      { sym: 'EcoRI', desc: 'Restriction endonuclease from Escherichia coli RY13' },
      { sym: 'G↓AATTC', desc: '6-bp palindrome cut between G and A leaving overhanging sticky ends' }
    ]
  },
  {
    match: ['pbr322: ampr'],
    title: 'pBR322 Cloning Vector Map',
    variables: [
      { sym: 'amp^R', desc: 'Ampicillin resistance marker gene (contains PstI and PvuI sites)' },
      { sym: 'tet^R', desc: 'Tetracycline resistance marker gene (contains BamHI and SalI sites)' },
      { sym: 'rop', desc: 'Gene coding proteins involved in plasmid replication (PvuII site)' }
    ]
  },
  {
    match: ['pcr: denaturation (94 °c)'],
    title: 'Polymerase Chain Reaction (PCR) Thermal Cycle',
    variables: [
      { sym: 'PCR', desc: 'Polymerase Chain Reaction amplifying DNA into billions of copies' },
      { sym: 'Taq', desc: 'Thermostable DNA polymerase from Thermus aquaticus (survives 94 °C)' }
    ]
  },
  {
    match: ['after n cycles of pcr'],
    title: 'PCR DNA Amplification Yield',
    variables: [
      { sym: 'n', desc: 'Number of completed thermal cycles (Denaturation → Annealing → Extension)' },
      { sym: '2^n', desc: 'Exponential DNA copy amplification factor after n cycles' }
    ]
  },

  // =========================================================================
  // CHAPTER 10: BIOTECHNOLOGY AND ITS APPLICATIONS
  // =========================================================================
  {
    match: ['cryiac & cryiiab'],
    title: 'Bt Cotton Cry Toxin Genes',
    variables: [
      { sym: 'cryIAc, cryIIAb', desc: 'Crystal toxin genes inserted into Bt cotton specifically targeting cotton bollworms' }
    ]
  },
  {
    match: ['cryiab → corn borer'],
    title: 'Bt Corn Cry Toxin Gene',
    variables: [
      { sym: 'cryIAb', desc: 'Crystal toxin gene specifically controlling European corn borer larvae' }
    ]
  },
  {
    match: ['complementary dsrna'],
    title: 'RNA Interference (RNAi) Gene Silencing',
    variables: [
      { sym: 'dsRNA', desc: 'Double-stranded RNA formed by sense + antisense RNA that triggers RNAi silencing' }
    ]
  },
  {
    match: ['target nematode mrna'],
    title: 'mRNA Silencing via RNAi',
    variables: [
      { sym: 'mRNA', desc: 'Messenger RNA of Meloidogyne incognita cleaved/blocked so nematode cannot survive' }
    ]
  },
  {
    match: ['ada gene therapy'],
    title: 'ADA Deficiency Gene Therapy',
    variables: [
      { sym: 'ADA', desc: 'Adenosine Deaminase enzyme essential for healthy immune system lymphocytes' },
      { sym: 'cDNA', desc: 'Complementary DNA carrying functional ADA gene delivered via retroviral vector' }
    ]
  },
  {
    match: ['elisa principle'],
    title: 'ELISA Diagnostic Principle',
    variables: [
      { sym: 'ELISA', desc: 'Enzyme-Linked Immuno-Sorbent Assay detecting early infection via antigen–antibody binding' }
    ]
  },
  {
    match: ['geac = genetic engineering'],
    title: 'Biosafety Regulation (GEAC & GMO)',
    variables: [
      { sym: 'GEAC', desc: 'Genetic Engineering Approval Committee (Indian body approving GM research & release)' },
      { sym: 'GMOs', desc: 'Genetically Modified Organisms engineered with foreign DNA' }
    ]
  },

  // =========================================================================
  // CHAPTER 11: ORGANISMS AND POPULATIONS
  // =========================================================================
  {
    match: ['birth rate = δn_born'],
    title: 'Per Capita Birth Rate (Natality)',
    variables: [
      { sym: 'ΔN_born', desc: 'Number of new individuals born during the time period' },
      { sym: 'N_initial', desc: 'Initial population size at the start of the period' }
    ]
  },
  {
    match: ['death rate = δn_died'],
    title: 'Per Capita Death Rate (Mortality)',
    variables: [
      { sym: 'ΔN_died', desc: 'Number of individuals that died during the time period' },
      { sym: 'N_initial', desc: 'Initial population size at the start of the period' }
    ]
  },
  {
    match: ['n_{t+1} = n_t'],
    title: 'Population Density Equation',
    variables: [
      { sym: 'N_t, N_{t+1}', desc: 'Population density at time t and after one interval (t + 1)' },
      { sym: 'B, I', desc: 'Natality (births) and Immigration (individuals moving into the habitat → +)' },
      { sym: 'D, E', desc: 'Mortality (deaths) and Emigration (individuals leaving the habitat → −)' }
    ]
  },
  {
    match: ['increase: (b + i) > (d + e)'],
    title: 'Population Growth vs Decline Condition',
    variables: [
      { sym: 'B + I', desc: 'Total additions to population (Births + Immigration)' },
      { sym: 'D + E', desc: 'Total losses from population (Deaths + Emigration)' }
    ]
  },
  {
    match: ['exponential (unlimited): dn/dt'],
    title: 'Exponential Growth Equations (Unlimited Resources)',
    variables: [
      { sym: 'dN / dt', desc: 'Rate of change of population size N over time t' },
      { sym: 'r', desc: 'Intrinsic rate of natural increase = b − d (birth rate − death rate)' },
      { sym: 'N₀, N_t', desc: 'Initial population (at t = 0) and population after time t (J-shaped curve)' }
    ]
  },
  {
    match: ['logistic (limited): dn/dt'],
    title: 'Verhulst–Pearl Logistic Growth Equation',
    variables: [
      { sym: 'dN / dt', desc: 'Rate of population growth (slows down as N approaches K → Sigmoid / S-curve)' },
      { sym: 'r', desc: 'Intrinsic rate of natural increase' },
      { sym: 'K', desc: 'Carrying capacity (maximum population size the habitat resources can sustain)' },
      { sym: '(K − N)/K', desc: 'Environmental resistance factor shrinking to 0 as N reaches K' }
    ]
  },
  {
    match: ['r = (b − d)'],
    title: 'Intrinsic Rate of Natural Increase (r)',
    variables: [
      { sym: 'r', desc: 'Intrinsic rate of natural increase measuring biotic vs environmental impact' },
      { sym: 'b, d', desc: 'Per capita birth rate (b) and per capita death rate (d)' }
    ]
  },
  {
    match: ['k = carrying capacity'],
    title: 'Carrying Capacity & Asymptote',
    variables: [
      { sym: 'K', desc: 'Carrying capacity — upper population limit supported by available food and space (N = K → dN/dt = 0)' }
    ]
  },

  // =========================================================================
  // CHAPTER 12: ECOSYSTEM
  // =========================================================================
  {
    match: ['npp = gpp − r'],
    title: 'Net Primary Productivity (NPP) Relation',
    variables: [
      { sym: 'GPP', desc: 'Gross Primary Productivity (total organic matter made during photosynthesis)' },
      { sym: 'R', desc: 'Respiration losses by plants' },
      { sym: 'NPP', desc: 'Net Primary Productivity = biomass actually available to herbivores & decomposers' }
    ]
  },
  {
    match: ['par = <50%'],
    title: 'Photosynthetically Active Radiation (PAR)',
    variables: [
      { sym: 'PAR', desc: 'Photosynthetically Active Radiation (<50% of sunlight; plants trap only 2–10% of PAR)' }
    ]
  },
  {
    match: ['aquatic major conduit = gfc'],
    title: 'Major Energy Flow Pathways (GFC vs DFC)',
    variables: [
      { sym: 'GFC', desc: 'Grazing Food Chain (starts with living producers → major conduit in aquatic ecosystems)' },
      { sym: 'DFC', desc: 'Detritus Food Chain (starts with dead organic matter → major conduit on land)' }
    ]
  },
  {
    match: ['10% law: e_(n+1)'],
    title: "Lindeman's 10% Energy Transfer Law",
    variables: [
      { sym: 'E_n', desc: 'Energy available at trophic level n (only ~10% passes to E_(n+1); 90% lost as heat/respiration)' },
      { sym: 'E_(n+1)', desc: 'Energy assimilated at the next higher trophic level' }
    ]
  },

  // =========================================================================
  // CHAPTER 13: BIODIVERSITY AND CONSERVATION
  // =========================================================================
  {
    match: ['hyperbola: s = c a^z'],
    title: 'Alexander von Humboldt Species–Area Relationship',
    variables: [
      { sym: 'S', desc: 'Species richness (total count of different species in the region)' },
      { sym: 'A', desc: 'Explored geographical area' },
      { sym: 'Z', desc: 'Slope of log–log line (regression coefficient: steepness of species increase)' },
      { sym: 'C', desc: 'Y-intercept constant on the log–log plot' }
    ]
  },
  {
    match: ['z (normal area)', 'z (entire continent)', 'z (frugivorous'],
    title: 'Species–Area Slope (Z) Values',
    variables: [
      { sym: 'Z', desc: 'Regression slope in log S = log C + Z log A (0.1–0.2 normal region; 0.6–1.2 continent; 1.15 frugivorous birds/mammals)' }
    ]
  },
  {
    match: ['robert may global estimate'],
    title: 'Global Species Inventory (IUCN)',
    variables: [
      { sym: 'IUCN', desc: 'International Union for Conservation of Nature (documented >1.5 million species; Robert May estimates ~7 million)' }
    ]
  }
];

export function resolveBiologyFormulaMetadata(rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  const lower = rawStr.toLowerCase();
  for (const entry of BIOLOGY_FORMULA_ENTRIES) {
    if (entry.match.some((needle) => lower.includes(needle))) {
      return {
        title: entry.title,
        variables: entry.variables
      };
    }
  }
  return null;
}
