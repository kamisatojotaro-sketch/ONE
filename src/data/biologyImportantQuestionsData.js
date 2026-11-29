// NCERT Class 12 Biology (Chapters 9 to 13) — Important & Repeated Past Board Questions
// Ordered strictly according to the user's exact topic & sub-question checklist (3 numbered topics per chapter).

export const IMPORTANT_BIOLOGY_CH9_TO_13_QUESTIONS = [
  // ==========================================================================
  // CHAPTER 9: BIOTECHNOLOGY: PRINCIPLES AND PROCESSES
  // ==========================================================================
  {
    id: 'bio-imp-9-1',
    number: '1. Restriction Enzymes',
    chapterId: 'bio-ch-9',
    chapterNum: 9,
    chapterTitle: 'Biotechnology: Principles and Processes',
    subtopicId: 'bio-sub-9-1',
    marks: '3–5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 9 • Topic 1',
    sourceTag: 'Past Board Paper',
    question:
      'a. Explain the convention for naming EcoRI.\nb. Write the palindromic sequence recognised by EcoRI and show where it cuts to form sticky ends.',
    answerPoints: [
      '(a) Convention for Naming EcoRI (isolated from Escherichia coli RY 13):',
      '• First letter (E): Comes from the Genus name — Escherichia.',
      '• Next two letters (co): Come from the Species name — coli.',
      '• Fourth letter (R): Derived from the name of the bacterial Strain — RY 13.',
      '• Roman numeral (I): Indicates the order in which the enzyme was isolated from that strain of bacteria.',
      '(b) Palindromic Sequence & Sticky Ends Formation by EcoRI:',
      '• Palindromic Nucleotide Sequence: A sequence of base pairs that reads the same on the two complementary strands when the orientation of reading is kept the same (5\' → 3\').',
      '• EcoRI Recognition Sequence & Cut Site:\n  5\' — G ↓ A A T T C — 3\'\n  3\' — C T T A A ↑ G — 5\'',
      '• Sticky Ends: EcoRI cuts the DNA strands between G and A, a little away from the centre of the palindrome site. This leaves single-stranded overhanging stretches at the ends called sticky ends (5\'-AATT overhangs).',
      '• Role in rDNA: Sticky ends readily form hydrogen bonds with their complementary cut counterparts, facilitating the action of the enzyme DNA Ligase to form recombinant DNA.'
    ],
    formulaOrEquation: "5'-G↓AATTC-3'  /  3'-CTTAA↑G-5'  ──(EcoRI)──►  Sticky Overhangs + DNA Ligase ──► rDNA"
  },
  {
    id: 'bio-imp-9-2',
    number: '2. Cloning Vectors',
    chapterId: 'bio-ch-9',
    chapterNum: 9,
    chapterTitle: 'Biotechnology: Principles and Processes',
    subtopicId: 'bio-sub-9-3',
    marks: '5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 9 • Topic 2',
    sourceTag: 'Past Board Paper',
    question:
      'a. Explain the role of ori, selectable marker, and cloning sites in pBR322.\nb. Explain insertional inactivation of β-galactosidase and why it is preferred over antibiotic resistance markers.',
    answerPoints: [
      '(a) Roles of ori, Selectable Marker, and Cloning Sites in pBR322:',
      '• Origin of Replication (ori): The sequence from where replication starts. Any piece of foreign DNA linked to this sequence can be made to replicate within host cells. It also controls the copy number of the linked DNA.',
      '• Selectable Marker: Helps in identifying and eliminating non-transformants and selectively permitting the growth of transformants. In pBR322, the antibiotic resistance genes amp^R (ampicillin resistance) and tet^R (tetracycline resistance) act as selectable markers.',
      '• Cloning (Recognition) Sites: In order to link alien DNA, the vector needs a very few — preferably a single — unique recognition site for each commonly used restriction enzyme (multiple sites would fragment the vector into several pieces). In pBR322: amp^R has PstI and PvuI sites; tet^R has BamHI and SalI sites; rop has PvuII; and EcoRI, ClaI, HindIII lie at the top junction.',
      '(b) Insertional Inactivation of β-Galactosidase & Why It Is Preferred:',
      '• Insertional Inactivation Mechanism: A recombinant DNA is inserted within the coding sequence of the enzyme β-galactosidase, resulting in inactivation of the gene encoding this enzyme.',
      '• Blue vs White Colony Identification: In the presence of a chromogenic substrate, non-recombinant bacteria (with intact β-galactosidase gene) produce blue-coloured colonies, whereas recombinant bacteria (with inactivated β-galactosidase gene) do not produce any colour and form white (colourless) colonies.',
      '• Why Preferred Over Antibiotic Resistance Markers: Selection of recombinants by inactivation of antibiotic resistance genes (e.g., BamHI site in tet^R of pBR322) is a cumbersome procedure because it requires simultaneous replica plating on two different plates containing different antibiotics. Blue-white screening differentiates recombinants from non-recombinants in a single step on one plate.'
    ],
    formulaOrEquation: 'pBR322: amp^R (PstI, PvuI) | tet^R (BamHI, SalI) | rop (PvuII)  |  Inactivated β-galactosidase = White Recombinant Colony'
  },
  {
    id: 'bio-imp-9-3',
    number: '3. PCR',
    chapterId: 'bio-ch-9',
    chapterNum: 9,
    chapterTitle: 'Biotechnology: Principles and Processes',
    subtopicId: 'bio-sub-9-5',
    marks: '3–5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 9 • Topic 3',
    sourceTag: 'Past Board Paper',
    diagramId: 'pcr-three-steps',
    question:
      'a. Explain the three steps of PCR with a diagram and state the role of Taq polymerase.',
    answerPoints: [
      '(a) Three Steps of Polymerase Chain Reaction (PCR — In vitro amplification of gene of interest into ~1 billion copies):',
      '• Step 1 — Denaturation (~94 °C): The double-stranded target DNA is heated to high temperature (~94 °C) so that the hydrogen bonds between base pairs break and the two strands separate into single-stranded DNA templates.',
      '• Step 2 — Annealing (~50–60 °C): Two sets of small chemically synthesised oligonucleotide primers (complementary to the regions of DNA) bind to the 3\' ends of the separated single-stranded templates.',
      '• Step 3 — Extension (~72 °C): Thermostable DNA polymerase extends the primers in the 5\' → 3\' direction using deoxynucleotides (dNTPs) provided in the reaction and the genomic DNA as template. Repeating this cycle 30 times amplifies the DNA segment roughly 1 billion times (2^n copies after n cycles).',
      '• Role & Source of Taq Polymerase: Taq DNA polymerase is a thermostable DNA polymerase isolated from the thermophilic bacterium Thermus aquaticus. It remains active during the high-temperature-induced denaturation (94 °C) of double-stranded DNA, whereas normal DNA polymerases would denature.'
    ],
    formulaOrEquation: 'Denaturation (94 °C) ──► Annealing (54 °C, Primers) ──► Extension (72 °C, Taq Polymerase + dNTPs)  [n cycles = 2^n copies]'
  },

  // ==========================================================================
  // CHAPTER 10: BIOTECHNOLOGY AND ITS APPLICATIONS
  // ==========================================================================
  {
    id: 'bio-imp-10-1',
    number: '1. Bt Cotton',
    chapterId: 'bio-ch-10',
    chapterNum: 10,
    chapterTitle: 'Biotechnology and its Applications',
    subtopicId: 'bio-sub-10-1',
    marks: '3 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 10 • Topic 1',
    sourceTag: 'Past Board Paper',
    question:
      'a. Why does Bt toxin not kill Bacillus thuringiensis, and how does it kill the insect pest?\nb. Name the specific cry genes for cotton bollworms and corn borer.',
    answerPoints: [
      '(a) Why Bt Toxin Does Not Kill Bacillus thuringiensis & How It Kills the Insect Pest:',
      '• Inactive Protoxin Inside Bacterium: The Bt toxin protein exists as an inactive crystalline protoxin inside the bacterium Bacillus thuringiensis; hence it does not harm or kill the bacterium itself.',
      '• Activation by Alkaline Gut pH: Once an insect pest ingests the inactive toxin, it is converted into an active form of toxin due to the alkaline pH of the insect gut, which solubilises the protein crystals.',
      '• Midgut Pore Formation & Lysis: The activated toxin binds to the surface of midgut epithelial cells and creates pores that cause cell swelling and lysis, eventually causing the death of the insect.',
      '(b) Specific cry Genes:',
      '• Cotton Bollworms: Controlled by proteins encoded by the genes cryIAc and cryIIAb.',
      '• Corn Borer: Controlled by the protein encoded by the gene cryIAb.'
    ],
    formulaOrEquation: 'Inactive Bt Protoxin ──(Alkaline Insect Gut pH)──► Active Toxin ──► Midgut Pores & Lysis  |  cryIAc & cryIIAb (Bollworm) | cryIAb (Corn Borer)'
  },
  {
    id: 'bio-imp-10-2',
    number: '2. RNA Interference',
    chapterId: 'bio-ch-10',
    chapterNum: 10,
    chapterTitle: 'Biotechnology and its Applications',
    subtopicId: 'bio-sub-10-2',
    marks: '3 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 10 • Topic 2',
    sourceTag: 'Past Board Paper',
    question:
      'a. Explain how RNA interference using Agrobacterium vectors protects tobacco roots from the nematode.',
    answerPoints: [
      '(a) Protection of Tobacco Roots from Nematode (Meloidogyne incognita) via RNA Interference (RNAi):',
      '• Target Pathogen: The nematode Meloidogyne incognita infects the roots of tobacco plants and causes a great reduction in yield.',
      '• Principle of RNAi: RNA interference (RNAi) takes place in all eukaryotic organisms as a method of cellular defence. It involves silencing of a specific mRNA due to a complementary double-stranded RNA (dsRNA) molecule that binds to and prevents translation of the mRNA.',
      '• Gene Transfer via Agrobacterium Vectors: Using Agrobacterium tumefaciens vectors, nematode-specific genes were introduced into the host tobacco plant.',
      '• Formation of Complementary dsRNA: The DNA was introduced such that it produced both sense and anti-sense RNA in the host cells. Being complementary to each other, these two RNAs formed a double-stranded RNA (dsRNA) that initiated RNAi.',
      '• Silencing & Parasite Death: When the nematode feeds on the transgenic tobacco roots, the complementary dsRNA silences the specific mRNA of the nematode, preventing protein synthesis. Consequently, the parasite cannot survive in the transgenic host.'
    ],
    formulaOrEquation: 'Agrobacterium Vector ──► Sense RNA + Anti-sense RNA ──► Complementary dsRNA ──► Silences Meloidogyne incognita mRNA'
  },
  {
    id: 'bio-imp-10-3',
    number: '3. Insulin and Gene Therapy',
    chapterId: 'bio-ch-10',
    chapterNum: 10,
    chapterTitle: 'Biotechnology and its Applications',
    subtopicId: 'bio-sub-10-3',
    marks: '5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 10 • Topic 3',
    sourceTag: 'Past Board Paper',
    question:
      'a. Explain how pro-insulin matures and how Eli Lilly produced human insulin using E. coli.\nb. Explain gene therapy for ADA deficiency and how a permanent cure can be achieved.',
    answerPoints: [
      '(a) Maturation of Pro-insulin & Eli Lilly\'s Production of Human Insulin (Humulin, 1983):',
      '• Maturation of Pro-insulin: In mammals (including humans), insulin is synthesised as an inactive pro-hormone (pro-insulin) containing three stretches — Chain A, Chain B, and an extra stretch called the C-peptide. During maturation into active insulin, the C-peptide is removed, leaving Chain A and Chain B linked together by disulphide bridges.',
      '• Eli Lilly\'s E. coli Strategy (1983): Because prokaryotic E. coli cannot splice out the C-peptide, Eli Lilly prepared two separate DNA sequences corresponding to A and B chains of human insulin and introduced them into plasmids of E. coli to produce insulin chains separately.',
      '• Assembly of Mature Insulin: Chains A and B were produced separately, extracted, and combined chemically by creating disulphide bonds to form functional human insulin (Humulin).',
      '(b) Gene Therapy for ADA Deficiency & Permanent Cure:',
      '• Cause of ADA Deficiency: Caused by the deletion of the gene for Adenosine Deaminase (ADA), an enzyme crucial for the immune system (T-lymphocytes) to function. First clinical gene therapy was given in 1990 to a 4-year-old girl.',
      '• Step-by-Step Procedure: Lymphocytes from the patient\'s blood are grown in culture outside the body → a functional ADA cDNA (using a disarmed retroviral vector) is introduced into these lymphocytes → genetically engineered lymphocytes are returned to the patient.',
      '• Limitation: Because lymphocytes are not immortal, the patient requires periodic infusion of such genetically engineered lymphocytes.',
      '• How a Permanent Cure Can Be Achieved: If the functional gene isolated from bone marrow cells producing ADA is introduced into cells at early embryonic stages, it could be a permanent cure.'
    ],
    formulaOrEquation: 'Pro-insulin (A + B + C-peptide) ──(−C-peptide)──► Mature Insulin (A —S—S— B)  |  Embryonic ADA Gene Transfer = Permanent Cure'
  },

  // ==========================================================================
  // CHAPTER 11: ORGANISMS AND POPULATIONS
  // ==========================================================================
  {
    id: 'bio-imp-11-1',
    number: '1. Population Growth Models',
    chapterId: 'bio-ch-11',
    chapterNum: 11,
    chapterTitle: 'Organisms and Populations',
    subtopicId: 'bio-sub-11-3',
    marks: '5 Marks',
    frequency: 'CBSE Repeated Core Question + Your Handwritten Notes',
    badge: 'Chapter 11 • Topic 1',
    sourceTag: 'Your Handwritten Notes & Past Paper',
    diagramId: 'population-density-and-growth-curves',
    question:
      'a. Differentiate between Exponential growth and Verhulst-Pearl Logistic growth with their equations and graphs.\nb. Define carrying capacity and explain why logistic growth is more realistic.',
    answerPoints: [
      '(a) Exponential Growth vs Verhulst-Pearl Logistic Growth (Equations & Graphs):',
      '• Exponential Growth (J-Shaped Curve): Occurs when resources (food and space) in the habitat are unlimited. Each species realises its full innate potential to grow in number, producing a J-shaped curve when population density (N) is plotted against time (t).',
      '• Exponential Equations: Differential form: dN/dt = (b − d) × N = rN  |  Integral form: N_t = N_0 e^(rt) (where r = intrinsic rate of natural increase).',
      '• Verhulst-Pearl Logistic Growth (S-Shaped / Sigmoid Curve): Occurs when resources in the habitat are finite and limiting. Plotting N against t produces a Sigmoid (S-shaped) curve passing through four phases: (1) Lag phase (initial phase) → (2) Log phase (accelerating phase) → (3) Decelerating phase → (4) Asymptote (resting phase when N reaches K).',
      '• Logistic Equation: dN/dt = rN [(K − N) / K] (where (K − N)/K represents environmental resistance).',
      '(b) Carrying Capacity (K) & Why Logistic Growth Is More Realistic:',
      '• Definition of Carrying Capacity (K): In nature, a given habitat has enough resources to support a maximum possible number of individuals of a species, beyond which no further growth is possible. This upper limit is called nature\'s carrying capacity (K) for that species in that habitat.',
      '• Why Logistic Growth Is More Realistic: Since resources (food, water, space) for growth for most animal and plant populations in nature are finite and become limiting sooner or later, no population can sustain exponential growth indefinitely; therefore, the logistic growth model is considered more realistic.'
    ],
    formulaOrEquation: 'Exponential (J-Shape): dN/dt = rN  |  Logistic (S-Sigmoid): dN/dt = rN [(K − N) / K]'
  },
  {
    id: 'bio-imp-11-2',
    number: '2. Competition',
    chapterId: 'bio-ch-11',
    chapterNum: 11,
    chapterTitle: 'Organisms and Populations',
    subtopicId: 'bio-sub-11-4',
    marks: '3 Marks',
    frequency: 'CBSE Repeated Core Question + Your Marked Page 199',
    badge: 'Chapter 11 • Topic 2',
    sourceTag: 'Your Crossed Textbook Page & Past Paper',
    question:
      'a. State Gause\'s Competitive Exclusion Principle and explain resource partitioning with MacArthur\'s warblers.',
    answerPoints: [
      '(a) Gause\'s Competitive Exclusion Principle & Resource Partitioning (MacArthur\'s Warblers):',
      '• Gause\'s Competitive Exclusion Principle: States that two closely related species competing for the same limiting resources cannot co-exist indefinitely and the competitively inferior one will be eliminated eventually (e.g., the Abingdon tortoise in Galapagos Islands became extinct within a decade after goats were introduced due to the greater browsing efficiency of goats).',
      '• Condition for Exclusion: This principle holds true only when resources are limiting, not otherwise.',
      '• Resource Partitioning: More recent studies show that species facing interspecific competition may evolve mechanisms that promote co-existence rather than exclusion. If two species compete for the same resource, they can avoid competition by choosing different times for feeding or different foraging patterns.',
      '• MacArthur\'s Warblers Example: MacArthur showed that five closely related species of warblers living on the same tree were able to avoid competition and co-exist due to behavioural differences in their foraging activities.'
    ]
  },
  {
    id: 'bio-imp-11-3',
    number: '3. Parasitism and Mutualism',
    chapterId: 'bio-ch-11',
    chapterNum: 11,
    chapterTitle: 'Organisms and Populations',
    subtopicId: 'bio-sub-11-4',
    marks: '3–5 Marks',
    frequency: 'CBSE Repeated Core Question + Your Marked Page 200',
    badge: 'Chapter 11 • Topic 3',
    sourceTag: 'Your Crossed Textbook Page & Past Paper',
    question:
      'a. Explain brood parasitism in cuckoo and crow.\nb. Explain sexual deceit in the Ophrys orchid.',
    answerPoints: [
      '(a) Brood Parasitism in Cuckoo (Koel) and Crow:',
      '• Definition: A fascinating form of parasitism in birds in which the parasitic bird (cuckoo / koel) lays its eggs in the nest of its host bird (crow) and lets the host incubate them.',
      '• Co-evolutionary Mimicry: During the course of evolution, the eggs of the parasitic bird have evolved to resemble the host\'s eggs in size and colour to reduce the chances of the host bird detecting the foreign eggs and ejecting them from the nest.',
      '(b) Sexual Deceit in the Mediterranean Orchid Ophrys:',
      '• Mechanism of Sexual Deceit: The Mediterranean orchid Ophrys employs "sexual deceit" to get pollination done by a specific species of bee.',
      '• Petal Mimicry: One petal of the Ophrys flower bears an uncanny resemblance to the female of the bee in size, colour, and markings.',
      '• Pseudocopulation & Pollination: The male bee is attracted to what it perceives as a female and "pseudocopulates" with the flower, during which it gets dusted with pollen from the flower. When the same bee pseudocopulates with another flower, it transfers pollen to it and thus pollinates the flower (demonstrating tight co-evolution between orchid and bee).'
    ]
  },

  // ==========================================================================
  // CHAPTER 12: ECOSYSTEM
  // ==========================================================================
  {
    id: 'bio-imp-12-1',
    number: '1. Food Chains and Standing Crop',
    chapterId: 'bio-ch-12',
    chapterNum: 12,
    chapterTitle: 'Ecosystem',
    subtopicId: 'bio-sub-12-3',
    marks: '3–5 Marks',
    frequency: 'Your Note (pg 211: DFC vs GFC & Standing Crop) + CBSE Repeated',
    badge: 'Chapter 12 • Topic 1',
    sourceTag: 'Your Crossed Textbook Page 211 & Past Paper',
    question:
      'a. Differentiate between GFC and DFC, state which is the major conduit of energy flow in aquatic vs terrestrial ecosystems, and how they are connected.\nb. Define standing crop, how it is measured, and why dry weight is more accurate than fresh weight.',
    answerPoints: [
      '(a) Grazing Food Chain (GFC) vs Detritus Food Chain (DFC):',
      '• Starting Material & Energy Source: GFC begins with living green plants (producers) harnessing solar energy (e.g., Grass → Goat → Man). DFC begins with dead organic matter (detritus).',
      '• First Trophic Organisms: GFC starts with autotrophic producers. DFC is made up of decomposers (saprotrophs — heterotrophic fungi and bacteria) that secrete digestive enzymes to break down dead and waste materials into simple inorganic materials.',
      '• Major Conduit of Energy Flow: In an aquatic ecosystem, GFC is the major conduit for energy flow. In a terrestrial ecosystem, a much larger fraction of energy flows through the DFC than through the GFC.',
      '• How GFC and DFC Are Connected: DFC may be connected with GFC at some levels — some of the organisms of DFC (e.g., earthworms, detritivore insects) are prey to GFC animals (e.g., birds), and in a natural ecosystem some omnivores (like cockroaches and crows) interconnect both chains into a food web.',
      '(b) Standing Crop (NCERT pg 211):',
      '• Definition: Each trophic level has a certain mass of living material at a particular time called the standing crop.',
      '• How It Is Measured: Standing crop is measured as the mass of living organisms (biomass) or the number of organisms in a unit area.',
      '• Why Dry Weight Is More Accurate Than Fresh Weight: Biomass can be expressed in terms of fresh or dry weight, but measurement in terms of dry weight is more accurate because fresh weight fluctuates continuously with changes in water/moisture content.'
    ],
    formulaOrEquation: 'Aquatic Major Conduit = GFC  |  Terrestrial Major Conduit = DFC  |  Standing Crop = Biomass (Dry Weight preferred)'
  },
  {
    id: 'bio-imp-12-2',
    number: '2. Decomposition',
    chapterId: 'bio-ch-12',
    chapterNum: 12,
    chapterTitle: 'Ecosystem',
    subtopicId: 'bio-sub-12-2',
    marks: '3–5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 12 • Topic 2',
    sourceTag: 'Past Board Paper',
    question:
      'a. Explain the five steps of decomposition in sequence and how chemical composition and climate affect its rate.',
    answerPoints: [
      '(a) Five Steps of Decomposition in Sequence (Fragmentation, Leaching, and Catabolism operate simultaneously on detritus):',
      '• 1. Fragmentation: Detritivores (e.g., earthworm) break down detritus into smaller particles.',
      '• 2. Leaching: Water-soluble inorganic nutrients go down into the soil horizon and get precipitated as unavailable salts.',
      '• 3. Catabolism: Bacterial and fungal enzymes degrade detritus into simpler inorganic substances.',
      '• 4. Humification: Leads to accumulation of a dark-coloured amorphous substance called humus, which is highly resistant to microbial action, undergoes decomposition at an extremely slow rate, and being colloidal in nature serves as a reservoir of nutrients.',
      '• 5. Mineralisation: The humus is further degraded by some microbes and release of inorganic nutrients occurs.',
      '• Effect of Chemical Composition of Detritus: In a particular climatic condition, decomposition rate is slower if detritus is rich in lignin and chitin, and quicker if detritus is rich in nitrogen and water-soluble substances like sugars.',
      '• Effect of Climate (Temperature & Soil Moisture): Decomposition is largely an oxygen-requiring (aerobic) process. Warm and moist environment favours decomposition, whereas low temperature and anaerobiosis inhibit decomposition resulting in build-up of organic materials.'
    ],
    formulaOrEquation: 'Fragmentation ──► Leaching ──► Catabolism ──► Humification ──► Mineralisation'
  },
  {
    id: 'bio-imp-12-3',
    number: '3. Ecological Pyramids',
    chapterId: 'bio-ch-12',
    chapterNum: 12,
    chapterTitle: 'Ecosystem',
    subtopicId: 'bio-sub-12-4',
    marks: '5 Marks',
    frequency: 'Your Crossed Pages 212–214 + CBSE Repeated',
    badge: 'Chapter 12 • Topic 3',
    sourceTag: 'Your Crossed Textbook Pages 212–214 & Past Paper',
    diagramId: 'ecological-pyramids-comparison',
    question:
      'a. Explain the inverted pyramid of biomass in a marine ecosystem.\nb. Why is the pyramid of energy always upright, and state two limitations of ecological pyramids.',
    answerPoints: [
      '(a) Inverted Pyramid of Biomass in a Marine / Sea Ecosystem (NCERT Fig. 12.4c, pg 212–213):',
      '• Inverted Shape: The pyramid of biomass in the sea is generally inverted because the biomass of fishes / zooplankton (Primary Consumers, PC = 21 g m⁻²) far exceeds that of phytoplankton (Producers, P = 4 g m⁻²) at any given instant.',
      '• Explanation of the Paradox: Although the standing crop of phytoplankton is small at any one moment, phytoplankton have a very short lifespan and an extremely high rate of reproduction and turnover, which continuously replenishes and supports a much larger standing crop of zooplankton and fishes.',
      '(b) Why Pyramid of Energy Is Always Upright & Limitations of Ecological Pyramids (pg 213–214):',
      '• Always Upright: Pyramid of energy is always upright and can never be inverted, because when energy flows from a particular trophic level to the next trophic level, some energy is always lost as heat at each step (following Lindeman\'s 10% law).',
      '• Limitation 1: It does not take into account the same species belonging to two or more trophic levels (e.g., a sparrow is a primary consumer when eating seeds/fruits and a secondary consumer when eating insects).',
      '• Limitation 2: It assumes a simple food chain, something that almost never exists in nature; it does not accommodate a food web.',
      '• Limitation 3 (Extra): Saprophytes (decomposers) are not given any place in ecological pyramids even though they play a vital role in the ecosystem.'
    ]
  },

  // ==========================================================================
  // CHAPTER 13: BIODIVERSITY AND CONSERVATION
  // ==========================================================================
  {
    id: 'bio-imp-13-1',
    number: '1. Patterns of Biodiversity',
    chapterId: 'bio-ch-13',
    chapterNum: 13,
    chapterTitle: 'Biodiversity and Conservation',
    subtopicId: 'bio-sub-13-2',
    marks: '5 Marks',
    frequency: 'Your Bracketed Pages 219–220 (Fig. 13.2) + CBSE Repeated',
    badge: 'Chapter 13 • Topic 1',
    sourceTag: 'Your Crossed Textbook Pages 219–220 & Past Paper',
    diagramId: 'biodiversity-pie-and-humboldt-graph',
    question:
      'a. Explain the three hypotheses for why tropics have greater biological diversity.\nb. Explain Alexander von Humboldt\'s Species-Area relationship with its graph, equation, and values of Z.',
    answerPoints: [
      '(a) Three Hypotheses for Greater Biological Diversity in the Tropics (23.5° N to 23.5° S):',
      '• 1. Long Undisturbed Evolutionary Time: Speciation is generally a function of time. Unlike temperate regions subjected to frequent glaciations in the past, tropical latitudes have remained relatively undisturbed for millions of years and thus had a long evolutionary time for species diversification.',
      '• 2. Constant & Predictable Environment: Tropical environments, unlike temperate ones, are less seasonal, relatively more constant and predictable. Such constant environments promote niche specialisation and lead to a greater species diversity.',
      '• 3. More Solar Energy & Higher Productivity: There is more solar energy available in the tropics, which contributes to higher productivity; this in turn contributes indirectly to greater diversity.',
      '(b) Alexander von Humboldt\'s Species-Area Relationship (NCERT Fig. 13.2, pg 220):',
      '• Observation: German naturalist and geographer Alexander von Humboldt observed in South American jungles that within a region, species richness (S) increased with increasing explored area (A), but only up to a limit.',
      '• Graph & Equations:\n  – On a normal scale, the relation is a rectangular hyperbola: S = C A^Z.\n  – On a logarithmic (log-log) scale, the relationship is a straight line: log S = log C + Z log A (where S = Species richness, A = Area, Z = slope of the line / regression coefficient, C = Y-intercept).',
      '• Values of Slope Z:\n  – Small / Normal regions (regardless of taxonomic group or region): Z = 0.1 to 0.2.\n  – Very large areas like entire continents: Slope is much steeper, Z = 0.6 to 1.2.\n  – Frugivorous (fruit-eating) birds and mammals in tropical forests of different continents: Z = 1.15.'
    ],
    formulaOrEquation: 'Hyperbola: S = C A^Z  |  Log-Linear: log S = log C + Z log A  |  Z = 0.1–0.2 (Small), 0.6–1.2 (Continent), 1.15 (Frugivores)'
  },
  {
    id: 'bio-imp-13-2',
    number: '2. Loss of Biodiversity',
    chapterId: 'bio-ch-13',
    chapterNum: 13,
    chapterTitle: 'Biodiversity and Conservation',
    subtopicId: 'bio-sub-13-3',
    marks: '5 Marks',
    frequency: 'Your Marked Page 223 + CBSE Repeated',
    badge: 'Chapter 13 • Topic 2',
    sourceTag: 'Your Crossed Textbook Page 223 & Past Paper',
    question:
      'a. Explain the Evil Quartet with examples, especially alien species invasions and co-extinctions.',
    answerPoints: [
      '(a) The Evil Quartet — Four Major Causes of Biodiversity Losses:',
      '• 1. Habitat Loss and Fragmentation (Most Important Cause): Tropical rain forests once covering >14% of Earth\'s land surface now cover no more than 6%. The Amazon rain forest ("lungs of the planet") is being cleared for soya beans or grasslands for beef cattle. Fragmentation badly affects mammals and birds requiring large territories and migratory animals.',
      '• 2. Over-Exploitation: When human "need" turns to "greed", it leads to over-exploitation of natural resources. Many species extinctions in the last 500 years — such as Steller\'s sea cow and the Passenger pigeon — were due to over-exploitation by humans.',
      '• 3. Alien Species Invasions (Page 223): When alien species are introduced unintentionally or deliberately, some turn invasive and cause decline or extinction of indigenous species:\n  – Nile Perch introduced into Lake Victoria (East Africa) led to the extinction of >200 species of ecologically unique cichlid fish.\n  – Invasive weeds in India: Carrot grass (Parthenium), Lantana, and water hyacinth (Eicchornia).\n  – African Catfish (Clarias gariepinus) illegally introduced for aquaculture poses a threat to indigenous catfishes in Indian rivers.',
      '• 4. Co-extinctions (Page 223): When a species becomes extinct, the plant and animal species associated with it in an obligatory way also become extinct (e.g., when a host fish species becomes extinct, its unique assemblage of parasites also meets the same fate; or a coevolved plant-pollinator mutualism where extinction of one invariably leads to extinction of the other).'
    ]
  },
  {
    id: 'bio-imp-13-3',
    number: '3. Biodiversity Conservation',
    chapterId: 'bio-ch-13',
    chapterNum: 13,
    chapterTitle: 'Biodiversity and Conservation',
    subtopicId: 'bio-sub-13-4',
    marks: '5 Marks',
    frequency: 'CBSE Repeated Core Question',
    badge: 'Chapter 13 • Topic 3',
    sourceTag: 'Past Board Paper',
    question:
      'a. Differentiate between in-situ (biodiversity hotspots, India\'s three hotspots, sacred groves) and ex-situ conservation with examples.',
    answerPoints: [
      '(a) In-Situ (On-Site) Conservation vs Ex-Situ (Off-Site) Conservation:',
      '• In-Situ Conservation (On-Site): Conserving and protecting the whole ecosystem so that biodiversity at all levels is protected in its natural habitat (e.g., saving the entire forest to save the tiger).',
      '• Biodiversity Hotspots (In-Situ): Regions with very high levels of species richness and a high degree of endemism (species confined to that region and not found anywhere else) + accelerated habitat loss. There are 34 hotspots globally covering <2% of Earth\'s land area; strict protection of these hotspots could reduce ongoing mass extinctions by almost 30%.',
      '• India\'s Three Biodiversity Hotspots: (1) Western Ghats and Sri Lanka, (2) Indo-Burma, and (3) Himalaya.',
      '• Sacred Groves & Protected Areas (In-Situ): India has 14 Biosphere Reserves, 90 National Parks, and 448 Wildlife Sanctuaries. Sacred Groves are tracts of forest set aside where all trees and wildlife within are venerated and given total protection — found in Khasi and Jaintia Hills (Meghalaya), Aravalli Hills (Rajasthan), Western Ghat regions of Karnataka and Maharashtra, and Sarguja, Chanda and Bastar areas of Madhya Pradesh.',
      '• Ex-Situ Conservation (Off-Site): Threatened animals and plants are taken out from their natural habitat and placed in special settings where they can be protected and given special care.',
      '• Ex-Situ Examples: Zoological parks, Botanical gardens, Wildlife Safari parks, Cryopreservation of gametes of threatened species in viable and fertile condition for long periods in liquid nitrogen at −196 °C, in vitro fertilisation of eggs, tissue culture propagation of plants, and Seed banks.'
    ]
  }
];

export const getBiologyImportantQuestionsByChapter = (chapterId) =>
  IMPORTANT_BIOLOGY_CH9_TO_13_QUESTIONS.filter((q) => q.chapterId === chapterId);
