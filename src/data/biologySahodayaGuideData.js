export const BIOLOGY_SAHODAYA_SECTIONS = [
  {
    "id": "5m",
    "label": "5 Marks",
    "fullTitle": "5-Mark Predicted Questions (Section E)",
    "subtitle": "3 long-answer questions (with OR choices) across Reproduction, Genetics & Ecology/Biotech.",
    "chapters": [
      {
        "num": "1",
        "chapterId": "bio-ch-5",
        "chapterName": "Molecular Basis of Inheritance (Ch 5)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-5m-1-1",
            "code": "1.1",
            "title": "Meselson–Stahl Experiment & Semi-Conservative DNA Replication",
            "isBackup": false,
            "equations": [
              "0 min (Start): 100% Heavy (¹⁵N/¹⁵N) —(20 min in ¹⁴N)→ 100% Hybrid (¹⁵N/¹⁴N) —(40 min)→ 50% Hybrid + 50% Light",
              "Length of DNA = Total bp × 0.34 × 10⁻⁹ m   |   Chargaff’s Rule: A = T, G = C, (A + G)/(T + C) = 1"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain the Meselson and Stahl experiment proving DNA replication is semi-conservative. If E. coli grown in ¹⁵NH₄Cl is shifted to ¹⁴NH₄Cl for 60 minutes (3 generations), what percentage of DNA will be hybrid vs light?",
              "answer": "• Setup: E. coli DNA labelled with heavy ¹⁵N, transferred to light ¹⁴N, separated via CsCl density-gradient centrifugation.\n• 20 min (Gen 1): 100% intermediate (hybrid ¹⁵N/¹⁴N) band.\n• 40 min (Gen 2): 50% hybrid + 50% light.\n• 60 min (Gen 3): Total 8 DNA molecules → 2 hybrid (25%) and 6 light (75%)."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain how DNA replication is semi-conservative. Describe the evidence provided by the Meselson–Stahl experiment.",
                "answer": "Each daughter DNA keeps one parental strand and synthesises one complementary new strand. CsCl gradient gave 100% hybrid after 20 min and 50% hybrid + 50% light after 40 min, proving semi-conservative replication."
              },
              {
                "year": "CBSE 2024",
                "prompt": "Why is DNA replication continuous on one template strand and discontinuous on the other? Name the enzyme joining the fragments.",
                "answer": "DNA polymerase can polymerise ONLY in the 5′→3′ direction. On the 3′→5′ template it builds continuously; on the 5′→3′ template it builds short fragments joined by DNA ligase."
              }
            ],
            "askedAs": "Explain the Meselson and Stahl experiment with a neat diagram to prove that DNA replication is semi-conservative.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Step 1 — State the Setup==: Grow E. coli in heavy ¹⁵NH₄Cl for many generations so ALL DNA becomes heavy (¹⁵N/¹⁵N). Then shift bacteria to light ¹⁴NH₄Cl (E. coli divides every 20 min) and spin DNA in a CsCl density gradient.",
              "==Step 2 — Track Every Generation (Universal Ratio Rule)==: Start (0 min) = 100% Heavy (¹⁵N/¹⁵N). Gen 1 (20 min) = 100% Hybrid (¹⁵N/¹⁴N). Gen 2 (40 min) = 50% Hybrid + 50% Light (¹⁴N/¹⁴N). Gen 3 (60 min) = 25% Hybrid + 75% Light! (Notice: Hybrid count ALWAYS stays 2 molecules; light molecules keep doubling!)",
              "==Step 3 — Replication Fork Enzymes (if asked)==: DNA helicase unwinds helix; DNA-dependent DNA polymerase adds nucleotides ONLY in 5′→3′ direction → continuous synthesis on 3′→5′ template (leading strand), discontinuous Okazaki fragments on 5′→3′ template (lagging strand) joined by DNA ligase."
            ]
          },
          {
            "id": "bio-5m-1-2",
            "code": "1.2",
            "title": "Lac Operon Regulation (Switched OFF vs Switched ON — Fig 5.14, Pg. 101)",
            "isBackup": false,
            "equations": [
              "Without Lactose (OFF): i gene → Active Repressor —(binds operator o)→ Blocks RNA Polymerase → No mRNA",
              "With Lactose (ON): Lactose (Inducer) + Repressor → Inactive Repressor → RNA Pol transcribes z, y, a"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain the regulation of the lac operon in E. coli in the absence and presence of lactose. Name the enzymes coded by z, y, and a genes.",
              "answer": "• Absence (OFF): i gene makes active repressor that binds operator (o), blocking RNA polymerase.\n• Presence (ON): Lactose (inducer) binds & inactivates repressor, allowing RNA polymerase to transcribe z, y, a.\n• Enzymes: z = β-galactosidase (hydrolyses lactose), y = permease (increases permeability to β-galactosides), a = transacetylase."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "Why is the lac operon called an inducible operon, and why is a very low level of its expression always present in the cell?",
                "answer": "Lactose acts as an inducer that switches transcription ON. A low constitutive level of permease must always be present so lactose can enter the cell to trigger induction."
              }
            ],
            "askedAs": "Explain the regulation of the lac operon in E. coli in the absence and presence of lactose with labelled diagrams.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Step 1 — Know the 6 Genes in Exact Order==: i (regulator — makes repressor protein) → p (promoter — RNA polymerase binds) → o (operator — switch lock) → z (β-galactosidase, splits lactose into glucose + galactose) → y (permease, lets lactose enter cell) → a (transacetylase).",
              "==Step 2 — Absence of Lactose (OFF)==: i gene makes active repressor → repressor binds to operator (o) → blocks RNA polymerase → z, y, a are NOT transcribed.",
              "==Step 3 — Presence of Lactose (ON)==: Lactose (or allolactose) acts as the INDUCER → binds and inactivates repressor → operator (o) is free → RNA polymerase transcribes lac mRNA → produces z, y, a enzymes.",
              "==Step 4 — MCQ Trap Check==: Regulation of lac operon by the repressor protein is called NEGATIVE regulation."
            ]
          },
          {
            "id": "bio-5m-1-3",
            "code": "1.3",
            "title": "Transcription in Prokaryotes & Eukaryotes (Splicing, Capping, Tailing — Pg. 93)",
            "isBackup": false,
            "equations": [
              "Prokaryotes: Initiation (σ factor) → Elongation (RNA Pol) → Termination (ρ factor)",
              "Eukaryotes: hnRNA —(1. Splicing; 2. 5′ Capping; 3. 3′ Poly-A Tailing)→ Mature mRNA"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "How is hnRNA processed into mature mRNA in eukaryotes? State the roles of RNA Polymerase I, II, and III.",
              "answer": "• Processing: Splicing (introns removed, exons joined), Capping (methyl guanosine triphosphate at 5′ end), Tailing (200–300 adenylate residues at 3′ end).\n• Enzymes: Pol I → rRNAs (28S, 18S, 5.8S); Pol II → hnRNA; Pol III → tRNA, 5srRNA, snRNAs."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "Explain the role of sigma (σ) factor and rho (ρ) factor in prokaryotic transcription.",
                "answer": "Sigma factor binds RNA polymerase to initiate transcription at the promoter; Rho factor binds to terminate transcription at the terminator site."
              }
            ],
            "askedAs": "Describe transcription in prokaryotes and eukaryotes. How is hnRNA processed into mature mRNA (splicing, capping, tailing)?",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Prokaryotic Transcription (1 RNA polymerase)==: Initiation (σ sigma factor binds promoter) → Elongation (core enzyme builds RNA) → Termination (ρ rho factor stops at terminator). Happens in cytosol and is coupled with translation.",
              "==Eukaryotic Transcription (3 RNA polymerases)==: Pol I = rRNAs; Pol II = hnRNA (precursor of mRNA); Pol III = tRNA & snRNA.",
              "3 Post-Transcriptional Processing Steps of hnRNA → mature mRNA: (1) Splicing — remove non-coding introns, join coding exons; (2) Capping — add methyl guanosine triphosphate (mGppp) at 5′ end; (3) Tailing — add 200–300 adenylate residues (poly-A tail) at 3′ end.",
              "==Why both strands are NOT copied==: (1) Two different proteins would form, complicating genetic transfer; (2) Complementary RNAs would pair into dsRNA, preventing translation."
            ]
          },
          {
            "id": "bio-5m-1-4",
            "code": "1.4",
            "title": "DNA Fingerprinting (6 Steps & VNTRs — Pg. 106) & Human Genome Project (HGP)",
            "isBackup": false,
            "equations": [
              "6 Steps: Isolation → Digestion → Gel Electrophoresis → Southern Blotting → VNTR Probe Hybridisation → Autoradiography"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "List the six sequential steps of DNA fingerprinting. What are VNTRs and why are they useful?",
              "answer": "Steps: (1) Isolation, (2) Restriction digestion, (3) Gel electrophoresis, (4) Southern blotting onto nylon/nitrocellulose, (5) Hybridisation with labelled VNTR probe, (6) Autoradiography.\nVNTRs (Variable Number of Tandem Repeats) vary in copy number from person to person, giving unique banding patterns."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain the principle and major steps of DNA fingerprinting. State two applications and why DNA samples must be handled carefully.",
                "answer": "Principle: Polymorphism in VNTRs. 6 steps as above. Applications: Forensic identification & paternity disputes. Careful handling avoids contamination with foreign DNA or degradation."
              },
              {
                "year": "Sahodaya 2026",
                "prompt": "Describe the major aims of the Human Genome Project and state three key findings.",
                "answer": "Aims: Identify ~20,000–25,000 genes, sequence ~3 billion bp, store in databases, address ELSI. Findings: 3164.7 million bp, <2% protein-coding, 99.9% identical across humans (~1.4 million SNPs)."
              }
            ],
            "askedAs": "List the six sequential steps of DNA fingerprinting and define VNTRs. State major goals/findings of the Human Genome Project.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==DNA Fingerprinting Principle==: Uses satellite DNA / VNTRs (Variable Number of Tandem Repeats) that show high polymorphism across individuals.",
              "==6 Sequential Steps (Memory cue==: \"I Do Separate Blots, Hybridise, Detect\"): (1) Isolation of DNA → (2) Digestion by restriction endonucleases → (3) Separation by gel electrophoresis → (4) Blotting onto nylon/nitrocellulose membrane (Southern blotting) → (5) Hybridisation with radiolabelled VNTR probe → (6) Detection by autoradiography.",
              "==Applications & Handling==: Forensic science (crime scenes) & paternity disputes; samples must be handled carefully to prevent contamination or degradation.",
              "==HGP Highlights==: ~3164.7 million bp, ~20,000–25,000 genes, <2% codes for proteins, large repeated sequences, Chr 1 has most genes (2968) & Y has fewest (231), 99.9% bases identical, ~1.4 million SNPs."
            ]
          }
        ]
      },
      {
        "num": "2",
        "chapterId": "bio-ch-2",
        "chapterName": "Human Reproduction (Ch 2)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-5m-2-1",
            "code": "2.1",
            "title": "Menstrual Cycle: 4 Phases & Hormonal Control (Fig 2.9, Pg. 34)",
            "isBackup": false,
            "equations": [
              "Pituitary (FSH) → Follicle Growth → Estrogen (rebuilds uterus) → Day 14 LH Surge (Ovulation) → Corpus Luteum → Progesterone"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain the roles of FSH, LH, estrogen, and progesterone during the 28-day human menstrual cycle.",
              "answer": "• FSH: Stimulates growth of ovarian follicles (Days 6–13).\n• Estrogen: Secreted by growing follicles; regenerates uterine endometrium.\n• LH: Sudden LH surge on Day 14 causes ovulation (rupture of Graafian follicle).\n• Progesterone: Secreted by corpus luteum (Days 15–28); maintains endometrium for implantation."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "What triggers ovulation on Day 14? What happens to the corpus luteum if fertilisation does NOT occur?",
                "answer": "Sudden LH surge triggers ovulation. Without fertilisation, corpus luteum degenerates, progesterone falls, and endometrium disintegrates causing menstruation."
              }
            ],
            "askedAs": "Explain the four phases of the human menstrual cycle and the role of FSH, LH, estrogen, and progesterone.",
            "marksTag": "5 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Phase 1 — Menstrual Phase (Days 1–5)==: Progesterone drops (if no fertilisation) → endometrium breaks down and sheds as menstrual flow.",
              "==Phase 2 — Follicular / Proliferative Phase (Days 6–13)==: FSH stimulates follicles to grow; growing follicles secrete ESTROGEN which rebuilds the endometrium.",
              "==Phase 3 — Ovulatory Phase (Day 14)==: Peak LH (\"LH Surge\") ruptures the mature Graafian follicle to release the secondary oocyte (ovulation).",
              "==Phase 4 — Luteal / Secretory Phase (Days 15–28)==: Empty follicle becomes Corpus Luteum → secretes PROGESTERONE to thicken and maintain the endometrium for implantation."
            ]
          },
          {
            "id": "bio-5m-2-2",
            "code": "2.2",
            "title": "Gametogenesis: Spermatogenesis vs Oogenesis",
            "isBackup": false,
            "equations": [
              "Spermatogenesis: Spermatogonia (2n) → Primary Spermatocyte (2n) —(Meiosis I)→ 2 Secondary (n) —(Meiosis II)→ 4 Spermatids → 4 Sperms",
              "Oogenesis: Oogonia (2n) → Primary Oocyte (2n) —(Meiosis I)→ Secondary Oocyte (n) + 1st Polar Body —(Sperm entry, Meiosis II)→ Ovum (n)"
            ],
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Give three differences between spermatogenesis and oogenesis. State the roles of Leydig cells and Sertoli cells.",
              "answer": "Differences: (1) Starts at puberty vs foetal life, (2) 4 motile sperms vs 1 non-motile ovum, (3) Continuous vs stops at menopause.\nLeydig cells secrete androgens (testosterone); Sertoli cells nourish developing sperms."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "At what exact stage does a human secondary oocyte complete Meiosis II? Draw/describe the parts of a human sperm.",
                "answer": "Completes Meiosis II only after entry of a sperm during fertilisation. Sperm parts: Head (haploid nucleus + enzyme-filled acrosome), Neck, Middle piece (spirally arranged mitochondria for energy), Tail (motility)."
              }
            ],
            "askedAs": "Differentiate between spermatogenesis and oogenesis with reference to onset, number of gametes formed, and continuity.",
            "marksTag": "5 Marks • Compare",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "Spermatogenesis",
                "Oogenesis"
              ],
              "rows": [
                [
                  "Onset & duration",
                  "Begins at ==puberty==; continuous throughout life.",
                  "Begins in ==foetal life==; ceases at ==menopause==."
                ],
                [
                  "Gametes per primary cell",
                  "1 primary spermatocyte → ==4 motile sperms==.",
                  "1 primary oocyte → ==1 non-motile ovum== + polar bodies."
                ]
              ]
            },
            "answerLabel": "Answer (2 Key Points)",
            "answerPoints": [
              "==Contrast 4 Core Axes==: (1) Start time (Puberty vs Foetal life), (2) Output per primary cell (4 motile sperms vs 1 non-motile ovum + 2–3 polar bodies), (3) Duration (Continues into old age vs Stops at menopause ~50 yrs), (4) Hormones (GnRH → LH acts on Leydig cells for androgens; FSH acts on Sertoli cells for spermiogenesis).",
              "==Meiosis II MCQ Trap==: In humans, the secondary oocyte is arrested at Metaphase II and completes Meiosis II ONLY AFTER entry of a sperm!"
            ]
          },
          {
            "id": "bio-5m-2-3",
            "code": "2.3",
            "title": "Human Fertilisation, Blastocyst & Implantation (Fig 2.11g, Pg. 36)",
            "isBackup": false,
            "equations": [
              "Sperm + Secondary Oocyte —(Ampulla)→ Zygote (2n) —(Cleavage)→ Morula (8–16 cells) → Blastocyst (Trophoblast + ICM) → Implantation"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain human fertilisation and early embryonic development from sperm capacitation to blastocyst implantation, highlighting the role of trophoblast.",
              "answer": "Write the exact 5 steps above: Capacitation & acrosome penetration → Zona pellucida block + Meiosis II → Zygote cleavage to Morula (8–16 cells) → Blastocyst (outer trophoblast + inner cell mass) → Trophoblast attaches to endometrium for implantation."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain the process of human fertilisation and early embryonic development, beginning with sperm capacitation and ending with implantation of the blastocyst in the endometrium. Include the role of trophoblast.",
                "answer": "Directly answered by Steps 1–5 above; trophoblast attaches to endometrium and later forms chorionic villi of the placenta, while inner cell mass differentiates into the embryo."
              }
            ],
            "askedAs": "Explain human fertilisation, structure of a blastocyst (trophoblast + inner cell mass), and implantation in the endometrium.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (5 Key Points)",
            "answerPoints": [
              "==Step 1 — Capacitation & Acrosomal Reaction==: Sperm activates in female tract; acrosome enzymes digest corona radiata & zona pellucida.",
              "==Step 2 — Block to Polyspermy & Zygote==: Contact alters zona pellucida (blocks extra sperms), triggers Meiosis II in secondary oocyte, and fuses nuclei → diploid Zygote (2n).",
              "==Step 3 — Cleavage → Morula==: Rapid mitotic divisions form 2, 4, 8, 16 daughter cells (blastomeres). The 8–16 celled solid ball is the Morula.",
              "==Step 4 — Blastocyst Structure==: Outer layer = Trophoblast; inner cluster = Inner Cell Mass (forms the embryo).",
              "==Step 5 — Implantation==: Trophoblast attaches directly to the uterine endometrium → uterine cells divide and cover the blastocyst, embedding it firmly (pregnancy begins)."
            ]
          }
        ]
      },
      {
        "num": "3",
        "chapterId": "bio-ch-1",
        "chapterName": "Sexual Reproduction in Flowering Plants (Ch 1)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-5m-3-1",
            "code": "3.1",
            "title": "Mature Embryo Sac (7-Celled, 8-Nucleate) & Filiform Apparatus (Fig 1.8c, Pg. 10)",
            "isBackup": false,
            "equations": [
              "Functional Megaspore (n) —(3 free-nuclear mitoses)→ 8 Nuclei → 7-Celled, 8-Nucleate Embryo Sac"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Describe the structure of a mature angiosperm embryo sac. Why is it called 7-celled and 8-nucleate? State the exact role of the filiform apparatus.",
              "answer": "• 3 antipodals (chalazal), 1 egg + 2 synergids (micropylar), and 1 central cell with 2 polar nuclei = 7 cells but 8 nuclei.\n• Filiform apparatus: Finger-like projections at the micropylar tip of synergids that guide the pollen tube into the synergid."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "How many mitotic divisions does a functional megaspore undergo to form a mature embryo sac? Explain why it is called monosporic development.",
                "answer": "3 sequential free-nuclear mitotic divisions. Called monosporic because the entire embryo sac develops from a SINGLE functional megaspore (the other 3 degenerate)."
              }
            ],
            "askedAs": "Draw a labelled diagram of a mature embryo sac (7-celled, 8-nucleate) and state the exact function of the filiform apparatus.",
            "marksTag": "5 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Chalazal End (top)==: 3 Antipodal cells (3 cells, 3 nuclei).",
              "==Micropylar End (bottom)==: Egg apparatus = 1 Egg cell + 2 Synergids (3 cells, 3 nuclei). Synergids contain finger-like thickenings called the FILIFORM APPARATUS which guides the pollen tube into the synergid.",
              "==Center==: 1 large Central cell containing 2 Polar nuclei (1 cell, 2 nuclei).",
              "==Total Count Check==: 3 + 3 + 1 = 7 CELLS; 3 + 3 + 2 = 8 NUCLEI!"
            ]
          },
          {
            "id": "bio-5m-3-2",
            "code": "3.2",
            "title": "Double Fertilisation: Syngamy + Triple Fusion (Fig 1.13, Pg. 18)",
            "isBackup": false,
            "equations": [
              "Syngamy: Male gamete (n) + Egg (n) → Zygote (2n) → Embryo",
              "Triple Fusion: Male gamete (n) + 2 Polar nuclei (n + n) → PEN (3n) → Endosperm"
            ],
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Explain double fertilisation in angiosperms and give the ploidy of zygote and PEN.",
              "answer": "Syngamy (n + n → 2n zygote) + Triple fusion (n + 2n → 3n PEN). Together both events inside one embryo sac constitute double fertilisation."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "Why does endosperm development precede embryo development in flowering plants?",
                "answer": "So that the growing embryo gets assured, immediate nourishment from endosperm cells."
              }
            ],
            "askedAs": "Explain the process of double fertilisation (syngamy and triple fusion) in flowering plants with ploidy levels.",
            "marksTag": "5 Marks • 4 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Fusion 1 — Syngamy==: 1st male gamete (n) + Egg cell (n) → Diploid Zygote (2n) → develops into the Embryo.",
              "==Fusion 2 — Triple Fusion==: 2nd male gamete (n) + 2 Polar nuclei (n + n) → Triploid Primary Endosperm Nucleus (PEN, 3n) → Central cell becomes PEC → develops into Endosperm (food tissue).",
              "==Why Endosperm Develops Before Zygote Divides==: To guarantee ready nutrition for the developing embryo!"
            ]
          }
        ]
      },
      {
        "num": "4",
        "chapterId": "bio-ch-3",
        "chapterName": "Reproductive Health (Ch 3)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-5m-4-1",
            "code": "4.1",
            "title": "All 5 Categories of Contraceptive Methods (Examples & Action — Pg. 44–45)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain the five major methods of contraception with one example each, and state two qualities of an ideal contraceptive.",
              "answer": "List all 5 groups above with examples & mechanisms. Ideal contraceptive: user-friendly, easily available, effective, reversible, and minimal/no side effects."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain natural, barrier, IUDs, hormonal and surgical methods of contraception with one example each, and state one important consideration for choosing a method.",
                "answer": "All 5 methods as above. Key consideration: reversibility (whether couple wants future children), minimal side effects, medical guidance, or STI protection."
              },
              {
                "year": "Sahodaya 2026",
                "prompt": "State two advantages of IUDs. What is lactational amenorrhoea and how long is it effective?",
                "answer": "IUD advantages: reversible, long-term spacing without daily effort, highly effective. Lactational amenorrhoea = absence of menstruation/ovulation during intense breastfeeding; effective up to 6 months."
              }
            ],
            "askedAs": "Classify the major methods of contraception (natural, barrier, IUDs, hormonal, surgical) with one example and mechanism of action each.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (5 Key Points)",
            "answerPoints": [
              "==1. Natural (avoid ovum–sperm meeting)==: Periodic abstinence (avoid days 10–17), Withdrawal, Lactational amenorrhoea (intense breastfeeding — effective up to 6 months after childbirth).",
              "==2. Barriers (physically block sperm)==: Condoms (male/female — Nirodh; ALSO protect against STIs/AIDS!), Diaphragms, Cervical caps, Vaults.",
              "3. IUDs (inserted in uterus by doctors — ideal for spacing children): Non-medicated (Lippes loop — increases sperm phagocytosis), Cu-releasing (CuT, Cu7, Multiload 375 — Cu²⁺ ions suppress sperm motility), Hormone-releasing (Progestasert, LNG-20 — makes uterus unsuitable for implantation & cervix hostile).",
              "==4. Hormonal / Pills==: Progestogen or Progestogen–Estrogen pills (21 days + 7-day gap; inhibit ovulation & implantation). Saheli (CDRI Lucknow) = non-steroidal, once-a-week pill. Emergency pills/IUDs work within 72 hours.",
              "==5. Surgical / Terminal (permanent)==: Vasectomy (vas deferens cut & tied in males); Tubectomy (fallopian tube cut & tied in females) — blocks gamete transport."
            ]
          }
        ]
      },
      {
        "num": "5",
        "chapterId": "bio-ch-13",
        "chapterName": "Biodiversity & Conservation (Ch 13)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-5m-5-1",
            "code": "5.1",
            "title": "The Evil Quartet (Biodiversity Loss) & In-situ vs Ex-situ Conservation",
            "isBackup": true,
            "equations": [
              "Species–Area Relationship: S = C Aᶻ   |   log S = log C + Z log A"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain the four major causes of biodiversity loss (The Evil Quartet) and describe three conservation measures.",
              "answer": "Evil Quartet: Habitat loss & fragmentation, Over-exploitation, Alien species invasions, Co-extinctions (with 1 example each). Conservation: In-situ (hotspots, sacred groves, national parks), Ex-situ (zoos, botanical gardens), and Cryopreservation (−196 °C) / seed banks."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain the major causes of biodiversity loss. Describe any three measures for biodiversity conservation.",
                "answer": "Directly answered by the Evil Quartet + In-situ, Ex-situ, and Cryopreservation/seed banks above."
              }
            ],
            "askedAs": "What is the Evil Quartet? Explain the causes of biodiversity loss and differentiate between in-situ and ex-situ conservation.",
            "marksTag": "5 Marks • Compare + Points",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "In-situ Conservation (On-site)",
                "Ex-situ Conservation (Off-site)"
              ],
              "rows": [
                [
                  "Meaning",
                  "Protecting species in their ==natural habitat==.",
                  "Protecting threatened species ==outside natural habitat==."
                ],
                [
                  "Examples",
                  "==National parks, wildlife sanctuaries, biosphere reserves, hotspots, sacred groves==.",
                  "==Zoos, botanical gardens, seed banks, cryopreservation==."
                ]
              ]
            },
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==The 4 Causes (\"Evil Quartet\")==: (1) Habitat loss & fragmentation (most important — e.g. Amazon rainforest cleared for soya/cattle), (2) Over-exploitation (Steller’s sea cow, Passenger pigeon), (3) Alien species invasions (Nile perch wiped out 200+ cichlid fish in Lake Victoria; Parthenium, Eichhornia), (4) Co-extinctions (host + obligate parasite/pollinator go extinct together).",
              "==In-situ Conservation (on-site — protect whole ecosystem)==: Biodiversity Hotspots (Western Ghats, Himalayas), National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves.",
              "Ex-situ Conservation (off-site — protect outside natural habitat): Zoological parks, Botanical gardens, Seed banks, Cryopreservation of gametes in liquid nitrogen at −196 °C.",
              "==Species–Area Formula (Humboldt)==: S = C A^Z or log S = log C + Z log A (Z = 0.1–0.2 normally; 0.6–1.2 for entire continents)."
            ]
          }
        ]
      },
      {
        "num": "6",
        "chapterId": "bio-ch-12",
        "chapterName": "Ecosystem (Ch 12)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-5m-6-1",
            "code": "6.1",
            "title": "Unidirectional Energy Flow, 10% Law, Productivity & Decomposition",
            "isBackup": true,
            "equations": [
              "10% Energy Law: E(next) = 0.1 × E(prev)   (e.g. Grass 10,000 J → Deer 1,000 J → Lion 100 J)",
              "Net Primary Productivity: NPP = GPP − R"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "In an ecosystem, removing a trophic level affects energy availability to higher levels. Justify using unidirectional energy flow and the 10% law with an example.",
              "answer": "Energy flows strictly one way from Sun → Producers → Consumers; only 10% transfers at each step (e.g. Grass 10,000 J → Deer 1,000 J → Lion 100 J). Removing herbivores cuts off energy to carnivores (starvation) while producers overgrow."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "In an ecosystem, the removal of a particular trophic level can affect the energy availability to organisms at higher trophic levels. Justify with unidirectional flow and the 10% law.",
                "answer": "Directly answered by the steps & Grass → Deer → Lion example above."
              }
            ],
            "askedAs": "Explain unidirectional energy flow, the 10% energy law, productivity (NPP = GPP − R), and the five steps of decomposition.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Unidirectional Flow + 10% Law (Lindeman)==: Sun → Producers (capture 2–10% of PAR) → Herbivores → Carnivores. Only 10% passes to the next level (90% lost as heat/respiration); energy NEVER flows backwards. Pyramid of energy is ALWAYS upright.",
              "==Removing a Trophic Level==: Breaks the energy supply chain → higher predators starve/decline while lower producers overgrow unchecked, destabilising the ecosystem.",
              "==Productivity Formula==: NPP = GPP − R (Net Primary Productivity = Gross Primary Productivity minus Respiration losses).",
              "==5 Steps of Decomposition (in order)==: Fragmentation (detritivores like earthworm) → Leaching → Catabolism (bacterial/fungal enzymes) → Humification (dark humus) → Mineralisation (inorganic nutrients). Faster in warm, moist, well-aerated, nitrogen-rich conditions!"
            ]
          }
        ]
      },
      {
        "num": "7",
        "chapterId": "bio-ch-8",
        "chapterName": "Microbes in Human Welfare (Ch 8)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-5m-7-1",
            "code": "7.1",
            "title": "Primary & Secondary Sewage Treatment (Flocs, BOD & Biogas)",
            "isBackup": true,
            "equations": [
              "Sewage —(Filtration + Sedimentation)→ Primary Effluent —(Aeration Tank, Flocs ↓BOD)→ Activated Sludge —(Anaerobic Digester)→ Biogas (CH₄, H₂S, CO₂)"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "Explain primary and secondary treatment of sewage water. Define BOD and explain how biogas is produced in anaerobic sludge digesters.",
              "answer": "Write Primary (filtration + sedimentation), Secondary (aeration tank flocs lowering BOD), and Anaerobic Sludge Digester (methanogens producing CH₄ + H₂S + CO₂)."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "What are flocs? Why is a small part of activated sludge pumped back into the aeration tank?",
                "answer": "Flocs are masses of aerobic bacteria associated with fungal filaments forming mesh-like structures. A small part of activated sludge acts as an inoculum (starter culture) for the next batch of effluent."
              }
            ],
            "askedAs": "Explain primary and secondary (biological) treatment of sewage water. Define BOD and describe biogas production in anaerobic sludge digesters.",
            "marksTag": "5 Marks • 5 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Stage 1 — Primary (Physical)==: Sequential filtration removes floating debris; sedimentation settles soil/pebbles as primary sludge. The liquid supernatant (effluent) moves to Stage 2.",
              "==Stage 2 — Secondary (Biological)==: Effluent enters aeration tanks → air is pumped → aerobic bacteria + fungal filaments form mesh-like FLOCS → flocs consume organic matter, drastically reducing BOD (Biochemical Oxygen Demand = O₂ needed to oxidise organic waste; higher BOD = more polluted water).",
              "==Settling & Biogas==: Flocs settle as Activated Sludge → small part sent back as inoculum; bulk pumped into Anaerobic Sludge Digester where methanogens (Methanobacterium) digest sludge and produce Biogas (CH₄ + H₂S + CO₂)."
            ]
          }
        ]
      },
      {
        "num": "8",
        "chapterId": "bio-ch-9",
        "chapterName": "Biotechnology: Principles & Processes (Ch 9)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-5m-8-1",
            "code": "8.1",
            "title": "PCR (3 Steps & Taq Polymerase) & Stirred-Tank Bioreactor",
            "isBackup": true,
            "equations": [
              "PCR Cycle: Denaturation (94 °C) → Primer Annealing (55 °C) → Extension by Taq Polymerase (72 °C)   (30 cycles ≈ 1 billion copies!)"
            ],
            "sampleQuestion": {
              "marks": "5M Sample",
              "prompt": "(a) Explain the three steps of PCR and state the source and role of Taq polymerase. (b) How is a stirred-tank bioreactor helpful in large-scale production?",
              "answer": "(a) Denaturation, Annealing, Extension as above; Taq polymerase from Thermus aquaticus stays active at 94 °C. (b) Provides optimal O₂, mixing, pH, temperature, and foam control for 100–1000 L cultures."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "Why is Taq polymerase preferred over normal E. coli DNA polymerase in PCR?",
                "answer": "Normal DNA polymerase denatures at the high temperature (94 °C) needed for denaturation; Taq polymerase is thermostable and remains active across repeated heating cycles."
              }
            ],
            "askedAs": "Explain the three steps of PCR with temperatures and role of Taq polymerase. How does a stirred-tank bioreactor support large-scale production?",
            "marksTag": "5 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Step 1 — Denaturation (~94 °C)==: High heat breaks H-bonds to separate dsDNA into two single strands.",
              "==Step 2 — Annealing (~50–60 °C)==: Two sets of short DNA primers bind to complementary 3′ ends of each template strand.",
              "==Step 3 — Extension (~72 °C)==: Thermostable DNA polymerase (Taq polymerase from bacterium Thermus aquaticus — does NOT denature at high heat!) adds dNTPs to build new DNA strands.",
              "==Stirred-Tank Bioreactor (100–1000 L)==: Cylindrical vessel with curved base (better mixing), agitator system, oxygen delivery, foam/pH/temperature control, and sampling ports for large-scale protein production."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "4m",
    "label": "4M Case Study",
    "fullTitle": "4-Mark Case Study Questions (Section D)",
    "subtitle": "2 passage/graph-based questions — Ch 7 (HIV/Cancer) & Ch 10 (Gene Therapy) are top targets.",
    "chapters": [
      {
        "num": "1",
        "chapterId": "bio-ch-7",
        "chapterName": "Human Health & Disease (Ch 7)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-4m-1-1",
            "code": "1.1",
            "title": "HIV Retrovirus Life Cycle in Macrophages & Helper T-Cells (Fig 7.6, Pg. 138)",
            "isBackup": false,
            "equations": [
              "HIV (Viral RNA) —(Reverse Transcriptase)→ Viral DNA —(joins Host Genome)→ New HIV Particles → Destroys Helper T-Cells"
            ],
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "An HIV-positive patient suffers frequent infections as their TH-cell count drops. (i) Name the enzyme converting viral RNA to DNA. (ii) Why are macrophages called \"HIV factories\"? (iii) Name the diagnostic test and treatment limitation.",
              "answer": "(i) Reverse transcriptase. (ii) Macrophages survive while continuously producing new virus particles. (iii) Test: ELISA; Antiretroviral drugs are only partially effective and merely prolong life."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Describe three strategies used to reduce the risk of HIV transmission at the individual or community level.",
                "answer": "(1) Screening all donated blood before transfusion, (2) Using only disposable/sterilised needles and syringes, (3) Practising safe sex (condoms) and public awareness via NACO."
              }
            ],
            "askedAs": "Explain the replication of HIV (retrovirus) inside human macrophages and helper T-cells. Why are macrophages called HIV factories?",
            "marksTag": "4 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Step 1 — Entry & Reverse Transcription==: HIV enters a macrophage → enzyme REVERSE TRANSCRIPTASE converts viral RNA into viral DNA.",
              "==Step 2 — Macrophage = \"HIV Factory\"==: Viral DNA joins the host cell genome → directs macrophage to churn out new HIV particles while the macrophage itself survives.",
              "==Step 3 — Immune Collapse==: Progeny viruses attack Helper T-lymphocytes (TH cells), replicate, and progressively destroy them → severe immunodeficiency (AIDS) → opportunistic infections (Toxoplasma, Mycobacterium, fungi).",
              "==Diagnosis, Treatment & Prevention==: Diagnostic test = ELISA; Treatment = Antiretroviral drugs (partially effective — only prolong life); Prevention = screen donated blood, disposable needles, safe sex / condoms, NACO awareness."
            ]
          },
          {
            "id": "bio-4m-1-2",
            "code": "1.2",
            "title": "Cancer Case: Contact Inhibition, Benign vs Malignant, Metastasis & Biopsy (Pg. 141)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "A biopsy confirms a tumour that spread from the lungs to the liver via blood. (i) Name the spreading property. (ii) Which property of normal cells is lost? (iii) Give two differences between benign and malignant tumours.",
              "answer": "(i) Metastasis. (ii) Contact inhibition. (iii) Benign stays localised & causes little damage; malignant invades tissues, shows metastasis, and grows rapidly."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "(a) What is metastasis? (b) Explain why a biopsy is performed and how it helps in cancer diagnosis. (c) State one lifestyle measure to reduce cancer risk OR why early diagnosis improves treatment.",
                "answer": "(a) Spread of malignant cells via blood/lymph to distant organs. (b) Suspected tissue is sliced, stained, and examined microscopically (histopathology) to confirm malignant cells. (c) Avoid tobacco/smoking; early diagnosis stops metastasis before vital organs are affected."
              }
            ],
            "askedAs": "Differentiate between benign and malignant tumours. Define contact inhibition and metastasis.",
            "marksTag": "4 Marks • Compare + Points",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "Benign Tumour",
                "Malignant Tumour"
              ],
              "rows": [
                [
                  "Spread",
                  "==Remains confined== to its original location.",
                  "Invades nearby tissues & spreads via blood (==metastasis==)."
                ],
                [
                  "Damage",
                  "Causes ==little damage==; slow growing.",
                  "==Rapidly dividing neoplastic cells==; damages surrounding organs."
                ]
              ]
            },
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Contact Inhibition==: Property of normal cells to stop dividing on touching other cells — LOST in cancer cells.",
              "==Benign vs Malignant Tumour==: Benign stays confined to its original site and causes little damage. Malignant (neoplastic) grows rapidly, invades nearby tissues, starves normal cells, and spreads via blood/lymph to form secondary tumours at distant sites (METASTASIS — most feared property!).",
              "==Biopsy & Early Detection==: A thin section of suspected tissue is stained and examined under a microscope (histopathological study) to confirm cancer. Early detection stops metastasis and improves cure rates. Lifestyle prevention: avoid tobacco/smoking, alcohol, excessive UV/radiation."
            ]
          }
        ]
      },
      {
        "num": "2",
        "chapterId": "bio-ch-10",
        "chapterName": "Biotechnology & Its Applications (Ch 10)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-4m-2-1",
            "code": "2.1",
            "title": "Gene Therapy (ADA Deficiency), Humulin Insulin & Transgenic Animals",
            "isBackup": false,
            "equations": [
              "ADA Gene Therapy: Patient Lymphocytes —(Retroviral Vector + Functional ADA cDNA)→ Expresses ADA Enzyme → Periodic Infusion"
            ],
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "(a) What is gene therapy? (b) How does introducing functional ADA cDNA into lymphocytes treat ADA deficiency? (c) State one limitation and how a permanent cure can be achieved.",
              "answer": "(a) Correction of a genetic defect by inserting a functional normal gene into cells/tissues. (b) Target lymphocytes transcribe/translate ADA cDNA to make functional ADA enzyme. (c) Limitation: lymphocytes aren’t immortal so periodic infusions are needed; permanent cure requires insertion at early embryonic stage."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "A child lacks a functional enzyme and doctors consider gene therapy. (a) Define gene therapy. (b) Explain how introducing a functional gene treats the disorder. (c) State one limitation OR why follow-up monitoring is needed.",
                "answer": "(a) Inserting a normal functional gene to correct a hereditary defect. (b) Target cells express the gene to produce the missing enzyme. (c) Not permanent in adult somatic cells (periodic infusions needed); follow-up checks sustained enzyme levels and immune side effects."
              }
            ],
            "askedAs": "Explain gene therapy with reference to ADA deficiency. How did Eli Lilly prepare Humulin insulin? State uses of transgenic animals.",
            "marksTag": "4 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "Gene Therapy (1990 — 4-year-old girl with ADA Deficiency): Extract patient’s blood lymphocytes → grow in culture → insert functional ADA cDNA using a RETROVIRAL VECTOR → infuse lymphocytes back into patient → cells produce working ADA enzyme.",
              "==Limitation & Permanent Cure==: Because lymphocytes are not immortal, adult patients need periodic infusions + follow-up monitoring. Permanent cure is possible ONLY if the functional gene is introduced into cells at the early embryonic stage!",
              "==Genetically Engineered Insulin (Eli Lilly, 1983)==: Natural proinsulin has A, B, and extra C-peptide (must be removed to activate). Eli Lilly synthesised separate DNA sequences for A and B chains in E. coli plasmids, extracted both chains, and linked them via disulphide bonds → active Humulin.",
              "==Transgenic Animals (2–3 uses)==: Study diseases, test vaccine safety (polio in mice), produce biological products (cow Rosie made human α-lactalbumin milk; α-1-antitrypsin for emphysema)."
            ]
          }
        ]
      },
      {
        "num": "3",
        "chapterId": "bio-ch-3",
        "chapterName": "Reproductive Health (Ch 3)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-4m-3-1",
            "code": "3.1",
            "title": "ART Case Decoder: Pick GIFT, ZIFT, IUT, ICSI or AI for ANY Couple (Pg. 48)",
            "isBackup": true,
            "simpleExplain": "Every ART case study describes a couple’s exact fertility block—just match the problem to the right abbreviation:",
            "howToSolve": [
              "Woman CANNOT produce ovum, but fallopian tubes & uterus are healthy → GIFT (Gamete Intra Fallopian Transfer — donor ovum placed into fallopian tube; fertilisation happens INSIDE body).",
              "Fertilisation outside body (IVF / Test-tube baby) + Embryo up to 8 blastomeres → ZIFT (Zygote Intra Fallopian Transfer — placed into fallopian tube).",
              "IVF + Embryo with MORE than 8 blastomeres → IUT (Intra Uterine Transfer — placed directly into uterus).",
              "Sperm cannot fertilise ovum on its own → ICSI (Intracytoplasmic Sperm Injection — single sperm injected straight into ovum in lab).",
              "Male has very low sperm count or inability to inseminate → AI / IUI (Artificial Insemination / Intra-Uterine Insemination)."
            ],
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "A woman cannot produce an ovum, though her fallopian tubes and uterus are normal. (i) Which ART is best? (ii) Differentiate ZIFT and IUT based on blastomere count. (iii) Expand ICSI.",
              "answer": "(i) GIFT (Gamete Intra Fallopian Transfer). (ii) ZIFT transfers zygote/embryo up to 8 blastomeres into fallopian tube; IUT transfers embryo with >8 blastomeres into uterus. (iii) Intracytoplasmic Sperm Injection."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "How is GIFT fundamentally different from ZIFT regarding the site of fertilisation?",
                "answer": "In GIFT, fertilisation is in-vivo (inside the woman’s fallopian tube); in ZIFT, fertilisation is in-vitro (outside the body in a lab) before transfer."
              }
            ]
          }
        ]
      },
      {
        "num": "4",
        "chapterId": "bio-ch-4",
        "chapterName": "Principles of Inheritance & Variation (Ch 4)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-4m-4-1",
            "code": "4.1",
            "title": "Mendel’s Crosses, Incomplete Dominance, Co-Dominance & ABO Blood Groups",
            "isBackup": true,
            "equations": [
              "Incomplete Dominance (Snapdragon): RR (Red) × rr (White) → F₁ Rr (Pink) → F₂ 1 RR : 2 Rr : 1 rr",
              "Co-dominance (ABO): IᴬIᴮ expresses BOTH A & B antigens equally"
            ],
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "Crossing red (RR) and white (rr) Snapdragon produces all pink (Rr) flowers in F₁. (i) Name the pattern. (ii) Give F₂ phenotypic and genotypic ratios. (iii) How does co-dominance differ? Give one human example.",
              "answer": "(i) Incomplete dominance. (ii) Both phenotypic and genotypic ratios are 1:2:1. (iii) In co-dominance, BOTH alleles express equally side by side without blending — e.g. human AB blood group (IᴬIᴮ)."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "A father with blood group A (Iᴬi) and mother with blood group B (Iᴮi) have children. What blood groups are possible in their offspring?",
                "answer": "Gametes: (Iᴬ, i) × (Iᴮ, i) → IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), and ii (O) — all four blood groups (25% each) are possible!"
              }
            ],
            "askedAs": "Work out a dihybrid cross (9:3:3:1) and differentiate between incomplete dominance (Snapdragon) and co-dominance (ABO blood group).",
            "marksTag": "4 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Monohybrid Cross==: F₂ Phenotypic = 3:1; Genotypic = 1:2:1. Law of Segregation (universal law): alleles separate cleanly during gamete formation without blending.",
              "==Dihybrid Cross (RRYY × rryy)==: F₁ = all RrYy (Round-Yellow); F₂ = 9:3:3:1 → proves Law of Independent Assortment.",
              "==Incomplete Dominance (Snapdragon, RR × rr → Rr Pink)==: F₁ shows an intermediate blend; BOTH F₂ phenotypic and genotypic ratios are 1 Red : 2 Pink : 1 White!",
              "==Co-dominance & Multiple Alleles (Human ABO Blood Group)==: Three alleles (Iᴬ, Iᴮ, i) exist in the population; when Iᴬ and Iᴮ are together (IᴬIᴮ), BOTH sugars express equally → AB blood group."
            ]
          }
        ]
      },
      {
        "num": "5",
        "chapterId": "bio-ch-9",
        "chapterName": "Biotechnology: Principles & Processes (Ch 9)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-4m-5-1",
            "code": "5.1",
            "title": "Gel Electrophoresis, Restriction Enzymes, Cloning Vectors & Competent Host",
            "isBackup": true,
            "equations": [
              "rDNA Pipeline: Isolation (Chilled Ethanol) → EcoRI Cut → Gel Electrophoresis (Anode) → PCR → Ligation → Heat Shock (42 °C)"
            ],
            "sampleQuestion": {
              "marks": "4M Case Sample",
              "prompt": "DNA cut by EcoRI is loaded into agarose gel wells. (i) Which electrode does DNA move toward and why? (ii) Where is the smallest band? (iii) How are bands visualised and extracted?",
              "answer": "(i) Positive anode, because DNA is negatively charged. (ii) Farthest from the well (closest to anode). (iii) Stained with Ethidium Bromide + UV light = bright orange bands; extracted by Elution."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "(a) What is a cloning vector? (b) Mention any two essential features of a cloning vector.",
                "answer": "(a) A DNA carrier (plasmid/phage) used to transfer and multiply a foreign gene inside a host cell. (b) Origin of replication (ori), Selectable marker (ampᴿ/tetᴿ), and single cloning/recognition sites."
              }
            ],
            "askedAs": "Explain gel electrophoresis (electrode direction, band order, ethidium bromide/elution), restriction enzymes, and competent host preparation.",
            "marksTag": "4 Marks • 4 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "Restriction Endonucleases (e.g. EcoRI cuts 5′-G|AATTC-3′): Cut DNA at specific PALINDROMIC sequences (reads same 5′→3′ on both strands), leaving overhanging STICKY ENDS easily joined by DNA ligase.",
              "==Gel Electrophoresis (Agarose gel)==: DNA is NEGATIVELY charged → moves toward the POSITIVE ANODE. Smaller fragments travel FARTHEST (sieving effect). Visualised by staining with ETHIDIUM BROMIDE under UV light → bright ORANGE bands. Cutting bands out of gel = ELUTION.",
              "==Cloning Vector Essential Features (e.g. pBR322)==: (1) ori (origin of replication — controls copy number), (2) Selectable marker (e.g. ampᴿ, tetᴿ to spot transformants), (3) Single recognition/cloning site for restriction enzymes.",
              "==Competent Host==: DNA is hydrophilic (cannot cross membranes). Treat bacteria with Ca²⁺ → ice → 42 °C heat shock → ice. Alternatives: Micro-injection (animals), Biolistics / Gene gun (gold/tungsten particles for plants)."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "3m",
    "label": "3 Marks",
    "fullTitle": "3-Mark Short Answer Questions (Section C)",
    "subtitle": "7 direct, high-scoring questions across Ecology, Genetics, Health, Evolution & Microbes.",
    "chapters": [
      {
        "num": "1",
        "chapterId": "bio-ch-11",
        "chapterName": "Organisms & Populations (Ch 11)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-1-1",
            "code": "1.1",
            "title": "Population Growth Curves (J-Shaped vs S-Shaped) & Carrying Capacity (K)",
            "isBackup": false,
            "equations": [
              "Population Change: N(t+1) = Nt + [(B + I) − (D + E)]",
              "Exponential (J-curve): dN/dt = rN   |   Logistic (S-curve): dN/dt = rN [(K − N) / K]"
            ],
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "What is carrying capacity (K)? Write the Verhulst–Pearl logistic growth equation and explain why it is more realistic than exponential growth.",
              "answer": "K = maximum population size a habitat can support with its resources. Equation: dN/dt = rN[(K − N)/K]. More realistic because food and space are always finite in nature."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "A bacterial culture records: 0 h—100; 1 h—200; 2 h—400; 3 h—800 cells. (a) Identify the growth type. (b) State one condition that stops it. (c) Describe its graph shape.",
                "answer": "(a) Exponential (geometric) growth. (b) Depletion of nutrients / accumulation of toxic wastes / limited space. (c) Upward-curving J-shaped curve (Time on X-axis, N on Y-axis)."
              }
            ],
            "askedAs": "Compare exponential (J-shaped) and logistic (S-shaped) population growth curves and define carrying capacity (K).",
            "marksTag": "3 Marks • Compare",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "Exponential Growth (J-Shaped)",
                "Logistic Growth (S-Shaped / Sigmoid)"
              ],
              "rows": [
                [
                  "Resources",
                  "==Unlimited resources== available.",
                  "==Limited resources== (realistic nature curve; ==K = carrying capacity==)."
                ],
                [
                  "Equation",
                  "==dN/dt = rN==  (==Nt = N₀ eʳᵗ==).",
                  "==dN/dt = rN[(K − N) / K]==."
                ]
              ]
            },
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "==Density Equation==: N(t+1) = Nt + [(B + I) − (D + E)]  (B = Natality/births, I = Immigration, D = Mortality/deaths, E = Emigration).",
              "==Exponential Growth (Unlimited resources → J-shaped)==: dN/dt = rN  and  Nt = N₀ e^(rt).",
              "Logistic / Verhulst–Pearl Growth (Limited resources → S-shaped/Sigmoid — more realistic): dN/dt = rN [(K − N) / K], where K = Carrying Capacity (maximum population a habitat can support).",
              "==Table Recognition Trick==: If numbers double every fixed hour (100 → 200 → 400 → 800), it is EXPONENTIAL growth (stopped eventually by food depletion or waste buildup)."
            ]
          },
          {
            "id": "bio-3m-1-2",
            "code": "1.2",
            "title": "Population Interactions (+/−/0 Sign Table & Classic NCERT Examples)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Explain competition, commensalism, and predation with one NCERT example each.",
              "answer": "Competition (−, −): Flamingoes & fishes for zooplankton. Commensalism (+, 0): Orchid on mango branch. Predation (+, −): Tiger eating deer."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Distinguish between mutualism and parasitism, giving one suitable example of each.",
                "answer": "Mutualism (+, +): Both species benefit (e.g. Lichens / Mycorrhizae). Parasitism (+, −): Parasite benefits while host is harmed (e.g. Cuscuta on hedge plant)."
              }
            ],
            "askedAs": "Explain mutualism, commensalism, parasitism, competition, and predation with one NCERT example each.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (6 Key Points)",
            "answerPoints": [
              "==Mutualism (+, +)==: Both benefit — Lichens (fungus + algae), Mycorrhizae (fungi + plant roots), Fig & wasp.",
              "==Competition (−, −)==: Both harmed competing for same resource — Flamingoes & resident fishes competing for zooplankton.",
              "==Predation (+, −)==: Predator kills & eats prey — Tiger & deer, Sparrow eating seeds.",
              "==Parasitism (+, −)==: Parasite lives on/in host — Cuscuta on hedge plant, Human liver fluke, Koel laying eggs in crow’s nest (brood parasitism).",
              "==Commensalism (+, 0)==: One benefits, other unaffected — Orchid on mango branch, Barnacles on whale, Cattle egret & grazing cattle.",
              "==Amensalism (−, 0)==: One harmed, other unaffected — Penicillium secreting penicillin that kills bacteria."
            ]
          }
        ]
      },
      {
        "num": "2",
        "chapterId": "bio-ch-4",
        "chapterName": "Principles of Inheritance & Variation (Ch 4)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-2-1",
            "code": "2.1",
            "title": "Sickle-Cell Cross, Thalassemia & Chromosomal Syndromes (Down, Klinefelter, Turner)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Write the karyotype/cause and two symptoms each for Down’s syndrome, Klinefelter’s syndrome, and Turner’s syndrome.",
              "answer": "Down’s (Trisomy 21, 47): short stature, furrowed tongue/palm crease. Klinefelter’s (47, XXY): gynaecomastia, sterile male. Turner’s (45, X0): rudimentary ovaries, sterile female."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "A woman is a carrier of sickle-cell anaemia and the man is also heterozygous. Use a genetic cross to find the probability of an affected child and a carrier child.",
                "answer": "Cross HbᴬHbˢ × HbᴬHbˢ → Offspring: 1 HbᴬHbᴬ (25% normal), 2 HbᴬHbˢ (50% carrier), 1 HbˢHbˢ (25% affected). Probability: Affected = 25% (1/4); Carrier = 50% (1/2)."
              }
            ],
            "askedAs": "Work out a sickle-cell anaemia cross and write the karyotype and symptoms of Down’s, Klinefelter’s, and Turner’s syndromes.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (6 Key Points)",
            "answerPoints": [
              "==Sickle-Cell Anaemia vs Thalassemia==: Sickle-cell = QUALITATIVE defect (single base change GAG → GUG swaps Glutamic acid → Valine at 6th position of β-globin). Thalassemia = QUANTITATIVE defect (reduced synthesis of α or β globin chains).",
              "==Carrier × Carrier Cross (HbᴬHbˢ × HbᴬHbˢ)==: Gametes Hbᴬ, Hbˢ → 1 HbᴬHbᴬ (25% Normal) : 2 HbᴬHbˢ (50% Carrier) : 1 HbˢHbˢ (25% Affected).",
              "3 Chromosomal Syndromes (Aneuploidy — Pg. 75):",
              "==• Down’s Syndrome (Trisomy 21, 47)==: Short stature, small round head, furrowed tongue, palm crease, retarded physical/mental development.",
              "==• Klinefelter’s Syndrome (47, XXY)==: Masculine build + feminine breast development (gynaecomastia), sterile.",
              "==• Turner’s Syndrome (45, X0)==: Sterile female, rudimentary ovaries, underdeveloped secondary sexual characters."
            ]
          },
          {
            "id": "bio-3m-2-2",
            "code": "2.2",
            "title": "Sex Determination in Honeybees (Haplodiploidy) & Birds (ZZ–ZW — Pg. 71)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Explain sex determination in honeybees and birds. Why do male honeybees have no father and no sons?",
              "answer": "Honeybees: unfertilised eggs form haploid males (n=16) by parthenogenesis; fertilised eggs form diploid females (2n=32). Because males come from unfertilised eggs (no father) and their sperm always produces females (no sons). Birds: Male ZZ, Female ZW (female heterogamety)."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "How do male honeybees produce gametes if they are already haploid?",
                "answer": "Male honeybees (drones, n = 16) produce sperms by MITOSIS instead of meiosis."
              }
            ],
            "askedAs": "Explain sex determination in honeybees (haplodiploidy) and birds (ZZ–ZW female heterogamety).",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Birds (Female Heterogamety — ZZ–ZW)==: Male = ZZ (produces only Z sperms); Female = ZW (produces Z and W eggs → female determines offspring sex!).",
              "==Honeybees (Haplodiploidy)==: Fertilised egg → Diploid FEMALE (2n = 32, queen or worker). Unfertilised egg develops by PARTHENOGENESIS → Haploid MALE (n = 16, drone).",
              "==Famous Honeybee Twist==: Male drones produce sperms by MITOSIS, have NO father and cannot have sons, but DO have a grandfather and can have grandsons!"
            ]
          }
        ]
      },
      {
        "num": "3",
        "chapterId": "bio-ch-3",
        "chapterName": "Reproductive Health (Ch 3)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-3-1",
            "code": "3.1",
            "title": "Amniocentesis Statutory Ban & MTP Amendment Act 2017 Yellow Box (Pg. 42, 46)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "State the medical purpose of amniocentesis and why sex determination is banned. State the gestational limits under the MTP Amendment Act (2017).",
              "answer": "Amniocentesis detects genetic disorders from amniotic fluid; banned for sex determination to stop female foeticide. MTP Act 2017: up to 12 weeks = 1 doctor’s opinion; 12–24 weeks = 2 doctors’ opinions."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Explain why amniocentesis may be used for prenatal diagnosis and why its use for determining the sex of a foetus is prohibited.",
                "answer": "Used to diagnose genetic/chromosomal disorders early from foetal cells in amniotic fluid; banned for sex determination because misuse caused female foeticide."
              }
            ],
            "askedAs": "What is amniocentesis and why is it banned for sex determination? State the key provisions of the MTP Amendment Act, 2017.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Amniocentesis (Pg. 42)==: Analyses foetal cells in amniotic fluid around the foetus to detect chromosomal/genetic disorders (Down’s syndrome, haemophilia, sickle-cell). STATUTORY BAN: Prohibited for sex determination to stop illegal female foeticide and skewed sex ratio.",
              "==MTP (Medical Termination of Pregnancy — Pg. 46)==: Intentional abortion before full term; legalised in India in 1971; safe in 1st trimester (up to 12 weeks).",
              "==MTP Amendment Act 2017 (Yellow Box, Pg. 46)==: Enacted to reduce illegal abortions and maternal deaths → allowed up to 12 weeks on opinion of 1 registered medical practitioner, and 12–24 weeks on opinion of 2 registered doctors (on valid medical/foetal abnormality grounds)."
            ]
          }
        ]
      },
      {
        "num": "4",
        "chapterId": "bio-ch-5",
        "chapterName": "Molecular Basis of Inheritance (Ch 5)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-4-1",
            "code": "4.1",
            "title": "DNA as Genetic Material: Griffith, Avery–MacLeod–McCarty & Hershey–Chase (Pg. 85–86)",
            "isBackup": false,
            "equations": [
              "Hershey–Chase: ³⁵S (Protein Coat) → stays in Supernatant  |  ³²P (DNA) → enters E. coli Pellet"
            ],
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Why did Hershey and Chase choose radioactive ³²P and ³⁵S? State the three sequential steps and conclusion of their experiment.",
              "answer": "DNA contains phosphorus (not sulphur) → labelled with ³²P; proteins contain sulphur (not phosphorus) → labelled with ³⁵S. Steps: Infection → Blending → Centrifugation. Only ³²P entered bacteria, unequivocally proving DNA is genetic material."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "How did Avery, MacLeod and McCarty prove the biochemical nature of Griffith’s transforming principle?",
                "answer": "Purified proteins, RNA, and DNA from heat-killed S-strain and digested them with proteases, RNases, and DNases. Proteases and RNases did not stop transformation, whereas DNase stopped it—proving DNA transforms."
              }
            ],
            "askedAs": "Describe Griffith’s transforming principle, Avery–MacLeod–McCarty’s proof, and the Hershey–Chase experiment (³⁵S vs ³²P).",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==1. Griffith (1928, Streptococcus pneumoniae)==: Smooth virulent S-strain kills mice; Rough R-strain does not. Heat-killed S + live R killed mice and live S was recovered → proved R transformed into S (\"Transforming Principle\").",
              "==2. Avery, MacLeod & McCarty (1933–44)==: Treated heat-killed S extract with proteases, RNases, and DNases — ONLY DNase stopped transformation → proved DNA is the transforming substance.",
              "3. Hershey & Chase (1952 — Unequivocal Proof, Fig 5.5, Pg. 86): Labelled bacteriophage protein coat with radioactive ³⁵S and DNA with ³²P. 3 Steps: Infection → Blending (detaches coats) → Centrifugation. ONLY ³²P entered E. coli cells (³⁵S stayed in supernatant) → proved DNA is genetic material!"
            ]
          }
        ]
      },
      {
        "num": "5",
        "chapterId": "bio-ch-6",
        "chapterName": "Evolution (Ch 6)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-5-1",
            "code": "5.1",
            "title": "S.L. Miller Experiment (800 °C) & Hardy–Weinberg Principle + 5 Factors (Pg. 111, 121)",
            "isBackup": false,
            "equations": [
              "Miller Flask (800 °C + Electric Sparks): CH₄ + H₂ + NH₃ + H₂O vapour → Amino Acids",
              "Hardy–Weinberg: p + q = 1   |   p² + 2pq + q² = 1"
            ],
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "State the Hardy–Weinberg principle and list the five factors that affect genetic equilibrium.",
              "answer": "Allele frequencies in a population stay constant across generations (p² + 2pq + q² = 1). Five factors: Gene migration/flow, Genetic drift (Founder effect), Mutation, Genetic recombination, and Natural selection."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "Name the gases and temperature used by S.L. Miller in 1953 to simulate early Earth conditions, and state what organic molecules he obtained.",
                "answer": "Gases: CH₄, H₂, NH₃, and water vapour at 800 °C with electric discharge (no free O₂). Obtained: Amino acids."
              }
            ],
            "askedAs": "Describe S.L. Miller’s experiment (800 °C). State the Hardy–Weinberg principle and list the five factors disturbing genetic equilibrium.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Oparin–Haldane & S.L. Miller (1953, Fig 6.1, Pg. 111)==: Early Earth had high temp, volcanic storms, and a REDUCING atmosphere (NO free O₂). Miller passed electric sparks at 800 °C through CH₄, H₂, NH₃, and H₂O vapour → formed AMINO ACIDS.",
              "==Hardy–Weinberg Equations==: p + q = 1 and p² + 2pq + q² = 1 (p² = AA, 2pq = Aa, q² = aa). Numerical shortcut: ALWAYS start from q² (recessive %), take √q² to get q, then p = 1 − q, then heterozygotes = 2pq!",
              "==5 Factors That Disturb Equilibrium (Pg. 121)==: (1) Gene migration / Gene flow, (2) Genetic drift (chance change in small populations — Founder effect), (3) Mutation, (4) Genetic recombination, (5) Natural selection (Stabilising, Directional, Disruptive — Fig 6.8, Pg. 120)."
            ]
          }
        ]
      },
      {
        "num": "6",
        "chapterId": "bio-ch-7",
        "chapterName": "Human Health & Disease (Ch 7)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-6-1",
            "code": "6.1",
            "title": "Allergies (IgE, Mast Cells, Drugs — Pg. 136) & Drug Abuse Table (Pg. 142–143)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "What is an allergy? Name the antibody involved, two chemicals released by mast cells, two symptoms, and drugs used for relief.",
              "answer": "Exaggerated immune response to allergens. Antibody: IgE. Chemicals: Histamine & Serotonin. Symptoms: sneezing, watery eyes, running nose. Drugs: Anti-histamines, adrenaline, steroids."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "Name the scientific plant source and primary physiological effect of: (i) Heroin, (ii) Cannabinoids, (iii) Cocaine.",
                "answer": "(i) Papaver somniferum (depressant), (ii) Cannabis sativa (cardiovascular system), (iii) Erythroxylum coca (blocks dopamine transport; CNS stimulant/hallucinations)."
              }
            ],
            "askedAs": "What is an allergy (IgE, mast cells, symptoms, drugs)? State the botanical source and body effects of opioids, cannabinoids, and cocaine.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (5 Key Points)",
            "answerPoints": [
              "==Allergies (Pg. 136)==: Exaggerated immune response to environmental allergens (dust mites, pollen). Antibody = IgE. Mast cell chemicals = Histamine & Serotonin. Symptoms = sneezing, watery eyes, running nose, breathing trouble. Relief drugs = Anti-histamines, adrenaline, steroids.",
              "Drug Abuse Table (Pg. 142–143):",
              "==• Opioids (Heroin / Smack, diacetylmorphine)==: Source = Papaver somniferum (poppy latex); Effect = depressant, slows body functions.",
              "==• Cannabinoids (Marijuana, hashish, charas, ganja)==: Source = Cannabis sativa; Effect = affects cardiovascular system.",
              "==• Cocaine / Coca alkaloid (Coke / Crack)==: Source = Erythroxylum coca; Effect = interferes with dopamine transport → potent CNS stimulant, euphoria, hallucinations."
            ]
          }
        ]
      },
      {
        "num": "7",
        "chapterId": "bio-ch-8",
        "chapterName": "Microbes in Human Welfare (Ch 8)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-7-1",
            "code": "7.1",
            "title": "Bioactive Molecules, Commercial Enzymes & Organic Acids (Master Match Table)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Name the microbial source and specific medical use of: (a) Cyclosporin A, (b) Statins, (c) Streptokinase.",
              "answer": "(a) Trichoderma polysporum — immunosuppressant. (b) Monascus purpureus — lowers blood cholesterol. (c) Streptococcus — clot buster in heart attacks."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Name the microbes used to produce (i) Cyclosporin A and (ii) Streptokinase, and state one use of either product.",
                "answer": "(i) Trichoderma polysporum (immunosuppressant in organ transplants). (ii) Streptococcus (clot buster in myocardial infarction)."
              }
            ],
            "askedAs": "Name the microbial source and specific use of Cyclosporin A, Statins, Streptokinase, Lipases, Pectinases, and citric/acetic acid.",
            "marksTag": "3 Marks • 3 Points",
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "Cyclosporin A → Fungus Trichoderma polysporum → Immunosuppressant for organ-transplant patients.",
              "Statins → Yeast Monascus purpureus → Blood-cholesterol lowering agent (competitively inhibits cholesterol-synthesising enzyme).",
              "Streptokinase → Bacterium Streptococcus → \"Clot buster\" for heart attack (myocardial infarction) patients.",
              "==Organic Acids & Enzymes==: Aspergillus niger (Citric acid), Acetobacter aceti (Acetic acid), Clostridium butylicum (Butyric acid), Lactobacillus (Lactic acid), Lipases (detergents), Pectinases & Proteases (clarifying bottled fruit juices)."
            ]
          }
        ]
      },
      {
        "num": "8",
        "chapterId": "bio-ch-1",
        "chapterName": "Sexual Reproduction in Flowering Plants (Ch 1)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-3m-8-1",
            "code": "8.1",
            "title": "Microsporangium 4 Wall Layers, Pollen Grain, Autogamy/Geitonogamy & Outbreeding Devices",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "3M Sample",
              "prompt": "Name the 4 wall layers of a microsporangium and the role of tapetum. List any three outbreeding devices.",
              "answer": "Epidermis, endothecium, middle layers (protection/dehiscence), tapetum (nourishes pollen). Outbreeding: non-synchronised release/receptivity, different positions, self-incompatibility, dioecy (papaya)."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "Why is geitonogamy functionally cross-pollination yet genetically similar to autogamy?",
                "answer": "It needs a pollinating agent to move pollen between two flowers (functional cross-pollination), but both flowers are on the same plant so the pollen is genetically identical (autogamy)."
              }
            ],
            "askedAs": "Describe the four wall layers of a microsporangium (function of tapetum), pollen grain layers, and list three outbreeding devices.",
            "marksTag": "3 Marks • Compare + Points",
            "comparisonTable": {
              "headers": [
                "Type",
                "Pollen Transfer",
                "Genetics"
              ],
              "rows": [
                [
                  "==Autogamy==",
                  "Anther to stigma of ==same flower==.",
                  "True ==self-pollination==."
                ],
                [
                  "==Geitonogamy==",
                  "Another flower on ==same plant==.",
                  "Functionally cross, ==genetically self-pollination==."
                ],
                [
                  "==Xenogamy==",
                  "Flower on a ==different plant==.",
                  "Brings ==genetically different pollen== (variation)."
                ]
              ]
            },
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "4 Microsporangium Wall Layers (outer → inner, Fig 1.3b, Pg. 7): Epidermis, Endothecium, Middle layers (protection & anther dehiscence), and innermost TAPETUM (multinucleate, dense cytoplasm — nourishes developing pollen).",
              "==Pollen Grain==: Hard outer EXINE made of SPOROPOLLENIN (most resistant organic material, has germ pores); thin inner INTINE (cellulose + pectin); 2 cells = large Vegetative cell (food) + small Generative cell (forms 2 male gametes).",
              "==Autogamy vs Geitonogamy==: Autogamy = same flower; Geitonogamy = another flower on the SAME plant (functionally cross-pollination since it uses a pollinator, yet genetically self-pollination!).",
              "4 Outbreeding Devices (prevent self-pollination/inbreeding depression): (1) Non-synchronised pollen release & stigma receptivity, (2) Anther & stigma at different positions, (3) Self-incompatibility (genetic block), (4) Unisexual flowers / dioecy (e.g. papaya)."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "2m",
    "label": "2 Marks",
    "fullTitle": "2-Mark Very Short Answer Questions (Section B)",
    "subtitle": "5 crisp, direct 2-mark questions — definitions, distinctions & 1-line NCERT facts.",
    "chapters": [
      {
        "num": "1",
        "chapterId": "bio-ch-1",
        "chapterName": "Sexual Reproduction in Flowering Plants (Ch 1)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-2m-1-1",
            "code": "1.1",
            "title": "False Fruit, Parthenocarpic Fruit, Perisperm, Apocarpous/Syncarpous & Coleoptile/Coleorhiza",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "Differentiate between: (i) Coleoptile and Coleorhiza, (ii) False fruit and Parthenocarpic fruit (with 1 example each).",
              "answer": "(i) Coleoptile encloses shoot apex (plumule); Coleorhiza encloses root tip (radicle). (ii) False fruit develops from thalamus/non-ovary parts (Apple); Parthenocarpic fruit forms without fertilisation and is seedless (Banana)."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "What is perisperm? Name two seeds where it is found.",
                "answer": "Residual, persistent nucellus left in mature seeds — e.g. Black pepper and Beet."
              }
            ],
            "askedAs": "Define false fruit, parthenocarpic fruit, perisperm, and differentiate apocarpous vs syncarpous pistil and coleoptile vs coleorhiza.",
            "marksTag": "2 Marks • 2 Points",
            "answerLabel": "Answer (5 Key Points)",
            "answerPoints": [
              "==False Fruit==: Develops from floral parts other than ovary (like thalamus) — Apple, Strawberry, Cashew.",
              "==Parthenocarpic Fruit==: Develops WITHOUT fertilisation (seedless) — Banana.",
              "==Perisperm (Pg. 20)==: Residual, persistent nucellus in seeds — Black pepper, Beet.",
              "==Apocarpous vs Syncarpous (Pg. 8)==: Apocarpous = free carpels (Michelia); Syncarpous = fused carpels (Papaver).",
              "Coleoptile vs Coleorhiza (Monocot/grass embryo, Fig 1.14b, Pg. 19): Coleoptile = hollow foliar sheath enclosing shoot apex (plumule); Coleorhiza = undifferentiated sheath enclosing radicle & root cap."
            ]
          }
        ]
      },
      {
        "num": "2",
        "chapterId": "bio-ch-2",
        "chapterName": "Human Reproduction (Ch 2)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-2m-2-1",
            "code": "2.1",
            "title": "Fimbriae, 3 Uterine Wall Layers & Placenta as Endocrine Tissue (Pg. 37)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "State the role of fimbriae and list the three layers of the uterine wall with one function of myometrium.",
              "answer": "Fimbriae collect ovum after ovulation. Uterine layers: Perimetrium, Myometrium (strong smooth-muscle contractions during delivery), Endometrium."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "Why is the placenta called an endocrine tissue during pregnancy? Name any two hormones it secretes.",
                "answer": "Because it secretes hormones essential to maintain pregnancy — e.g. hCG, hPL, estrogens, and progestogens."
              }
            ],
            "askedAs": "State the role of fimbriae and list the three layers of the uterine wall. Why is the placenta called an endocrine tissue?",
            "marksTag": "2 Marks • 2 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Fimbriae==: Finger-like projections on the edges of the fallopian tube (infundibulum) that collect the ovum after ovulation.",
              "==3 Uterine Wall Layers (outer → inner)==: Perimetrium (thin outer cover), Myometrium (middle thick smooth muscle — strong contractions during childbirth), Endometrium (inner glandular layer — undergoes menstrual changes & implantation).",
              "==Placenta as Endocrine Tissue (Pg. 37)==: Connects mother & foetus (chorionic villi + uterine tissue), exchanges O₂/nutrients & wastes, AND secretes hormones: hCG, hPL, estrogens, progestogens (and relaxin from ovary)."
            ]
          }
        ]
      },
      {
        "num": "3",
        "chapterId": "bio-ch-4",
        "chapterName": "Principles of Inheritance & Variation (Ch 4)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-2m-3-1",
            "code": "3.1",
            "title": "Pleiotropy (PKU), Polygenic Inheritance, Aneuploidy vs Polyploidy & Linkage vs Recombination",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "Differentiate between pleiotropy and polygenic inheritance with one human example each.",
              "answer": "Pleiotropy: single gene causes multiple phenotypic effects (e.g. Phenylketonuria). Polygenic inheritance: 3 or more genes additively control one trait (e.g. human skin colour / height)."
            },
            "pyqs": [
              {
                "year": "CBSE 2023",
                "prompt": "Distinguish between aneuploidy and polyploidy. Which one is common in plants?",
                "answer": "Aneuploidy = gain/loss of 1+ chromosomes; Polyploidy = increase in an entire set of chromosomes (common in plants)."
              }
            ],
            "askedAs": "Differentiate pleiotropy (PKU) vs polygenic inheritance, aneuploidy vs polyploidy, and linkage vs recombination.",
            "marksTag": "2 Marks • 2 Points",
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==Pleiotropy vs Polygenic Inheritance==: Pleiotropy = ONE gene controls MULTIPLE traits (e.g. Phenylketonuria / PKU — mutation in phenylalanine hydroxylase gene causes mental retardation + reduced hair & skin pigmentation). Polygenic = MULTIPLE genes (3+) control ONE trait additively (e.g. human skin colour, height).",
              "==Aneuploidy vs Polyploidy==: Aneuploidy = gain/loss of 1 or more individual chromosomes (failure of chromatid segregation — Down’s, Turner’s, Klinefelter’s). Polyploidy = increase in a whole set of chromosomes (failure of cytokinesis — common in plants).",
              "==Linkage vs Recombination==: Linkage = physical association of genes on the same chromosome (inherited together). Recombination = generation of non-parental gene combinations via crossing over."
            ]
          }
        ]
      },
      {
        "num": "4",
        "chapterId": "bio-ch-6",
        "chapterName": "Evolution (Ch 6)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-2m-4-1",
            "code": "4.1",
            "title": "Homologous vs Analogous Organs, Adaptive Radiation & Theories (Pg. 115, 117)",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "What is adaptive radiation? Give two classic examples. State whether butterfly and bird wings are homologous or analogous.",
              "answer": "Evolution of varied species from one common ancestor in a geographical area radiating into different habitats (Darwin’s finches, Australian marsupials). Butterfly & bird wings are Analogous (convergent evolution)."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "The wings of a butterfly and a bird perform a similar function but have different evolutionary origins. Name the type of organs and evolution shown.",
                "answer": "Analogous organs showing Convergent evolution."
              }
            ],
            "askedAs": "Differentiate between homologous and analogous organs with examples. Define adaptive radiation (Darwin’s finches, Australian marsupials).",
            "marksTag": "2 Marks • Compare",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "Homologous Organs",
                "Analogous Organs"
              ],
              "rows": [
                [
                  "Anatomy & function",
                  "==Same basic anatomy==, ==different functions== (==divergent evolution==).",
                  "==Different anatomy==, ==same function== (==convergent evolution==)."
                ],
                [
                  "Examples",
                  "Forelimbs of ==whale, bat, cheetah, human==; thorns of ==Bougainvillea== & tendrils of ==Cucurbita==.",
                  "Wings of ==butterfly & bird==; flippers of ==penguin & dolphin==; sweet potato & potato."
                ]
              ]
            },
            "answerLabel": "Answer (4 Key Points)",
            "answerPoints": [
              "Homologous Organs (Divergent Evolution — Common Ancestor): SAME basic anatomy, DIFFERENT functions — Forelimbs of whale/bat/cheetah/human; Thorns of Bougainvillea & Tendrils of Cucurbita (both axillary buds).",
              "Analogous Organs (Convergent Evolution — Similar Habitat): DIFFERENT anatomy, SAME function — Wings of butterfly & bird; Eye of octopus & mammals; Flippers of penguin & dolphin; Sweet potato (root) & Potato (stem).",
              "==Adaptive Radiation (Fig 6.5–6.6, Pg. 117)==: Evolution of different species from one common ancestor radiating into different habitats — Darwin’s Finches (Galapagos beaks) & Australian Marsupials.",
              "==Darwin vs Hugo de Vries==: Darwin = gradual, small directional variations (natural selection); Hugo de Vries = sudden, large, random mutations called SALTATION."
            ]
          }
        ]
      },
      {
        "num": "5",
        "chapterId": "bio-ch-7",
        "chapterName": "Human Health & Disease (Ch 7)",
        "isBackup": false,
        "items": [
          {
            "id": "bio-2m-5-1",
            "code": "5.1",
            "title": "Innate (4 Barriers) vs Acquired Immunity, Antibody H₂L₂ & Active vs Passive Immunity",
            "isBackup": false,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "State the chemical nature of an antibody, name the cells that produce it, and differentiate active vs passive immunity with one example each.",
              "answer": "Chemical nature: Protein (glycoprotein H₂L₂) produced by B-lymphocytes (plasma cells). Active = own antibodies made (vaccines); Passive = ready-made antibodies given (IgA in colostrum)."
            },
            "pyqs": [
              {
                "year": "Sahodaya 2026",
                "prompt": "(i) State the chemical nature of an antibody and the cells that produce it. (ii) Differentiate active and passive immunity based on source of antibodies.",
                "answer": "(i) Protein (immunoglobulin H₂L₂) produced by B-lymphocytes (plasma cells). (ii) Active: host’s own body produces antibodies; Passive: ready-made antibodies are directly transferred."
              }
            ],
            "askedAs": "Differentiate innate vs acquired immunity and active vs passive immunity. Describe the four barriers of innate immunity and H₂L₂ antibody structure.",
            "marksTag": "2 Marks • Compare",
            "comparisonTable": {
              "headers": [
                "Aspect",
                "Active Immunity",
                "Passive Immunity"
              ],
              "rows": [
                [
                  "Antibody source",
                  "Host body ==makes its own antibodies== after antigen exposure.",
                  "==Ready-made antibodies== are directly given to body."
                ],
                [
                  "Speed & duration",
                  "==Slow==, ==long-lasting== memory (vaccines, infection).",
                  "==Fast==, ==short-lived== (==IgA in colostrum==, anti-tetanus serum)."
                ]
              ]
            },
            "answerLabel": "Answer (3 Key Points)",
            "answerPoints": [
              "==4 Barriers of Innate Immunity==: (1) Physical (skin, mucus), (2) Physiological (stomach HCl, saliva, tears), (3) Cellular (neutrophils, monocytes, macrophages, NK cells), (4) Cytokine (interferons from virus-infected cells).",
              "==Antibody Molecule (H₂L₂)==: Y-shaped protein (immunoglobulin) produced by B-lymphocytes (plasma cells); 2 Heavy + 2 Light peptide chains joined by disulphide bonds, with antigen-binding sites at tips.",
              "==Active vs Passive Immunity==: Active = host makes its own antibodies after antigen exposure (slow, long-lasting — infection, vaccines). Passive = ready-made antibodies directly given (fast, short-lived — IgA in colostrum, IgG across placenta, anti-tetanus serum)."
            ]
          }
        ]
      },
      {
        "num": "6",
        "chapterId": "bio-ch-8",
        "chapterName": "Microbes in Human Welfare (Ch 8)",
        "isBackup": true,
        "items": [
          {
            "id": "bio-2m-6-1",
            "code": "6.1",
            "title": "Swiss Cheese (Propionibacterium) & Biocontrol Agents (Bt, Trichoderma, Baculovirus)",
            "isBackup": true,
            "sampleQuestion": {
              "marks": "2M Sample",
              "prompt": "Name the bacterium and gas responsible for holes in Swiss cheese. Why are Baculoviruses ideal for Integrated Pest Management (IPM)?",
              "answer": "Propionibacterium sharmanii produces CO₂. Baculoviruses (Nucleopolyhedrovirus) are species-specific, narrow-spectrum insecticides with no negative impact on plants, mammals, birds, fish, or non-target insects."
            },
            "pyqs": [
              {
                "year": "CBSE 2024",
                "prompt": "How does Bacillus thuringiensis control butterfly caterpillars without killing the bacterium itself?",
                "answer": "The Bt toxin exists as an inactive protoxin inside the bacterium and converts to active toxin ONLY in the alkaline pH of the insect caterpillar gut, perforating midgut cells."
              }
            ],
            "askedAs": "Name the bacterium responsible for holes in Swiss cheese and explain how Bt, Trichoderma, and Baculovirus act as biocontrol agents.",
            "marksTag": "2 Marks • 2 Points",
            "answerLabel": "Answer (2 Key Points)",
            "answerPoints": [
              "==Swiss Cheese==: Bacterium Propionibacterium sharmanii produces large amounts of CO₂ gas, creating the large holes.",
              "==3 Biocontrol Agents==: (1) Bacillus thuringiensis (Bt) — dried spores sprayed on plants kill butterfly caterpillars via gut toxin; (2) Trichoderma — free-living root fungus effective against plant pathogens; (3) Baculoviruses (Nucleopolyhedrovirus) — species-specific, narrow-spectrum viral insecticides ideal for IPM (zero harm to plants, mammals, birds, fish, or non-target insects)."
            ]
          }
        ]
      }
    ]
  }
];

export const BIOLOGY_MCQ_TRAPS = [
  {
    "num": 1,
    "trap": "Ideal contraceptive = user-friendly & reversible; Bacterial STI = Gonorrhoea (Viral = HIV, Herpes, Hep-B).",
    "why": "Hepatitis-B, Genital herpes, and HIV are viral and NOT completely curable; bacterial STIs like Gonorrhoea & Syphilis are curable if detected early."
  },
  {
    "num": 2,
    "trap": "Human secondary oocyte completes Meiosis II ONLY AFTER entry of a sperm.",
    "why": "At ovulation, the oocyte is arrested at Metaphase II; sperm penetration triggers completion of Meiosis II to form the ovum + 2nd polar body."
  },
  {
    "num": 3,
    "trap": "Embryo sac is 7-celled, 8-nucleate; Placenta acts as an endocrine tissue.",
    "why": "The central cell contains 2 polar nuclei (so 7 cells, 8 nuclei). Placenta secretes hCG, hPL, estrogens, and progestogens to maintain pregnancy."
  },
  {
    "num": 4,
    "trap": "DNA replication copies the ENTIRE genome; Nonsense mutation turns an amino-acid codon into a STOP codon.",
    "why": "Transcription copies only a specific gene segment on one strand, whereas replication copies the full genome before cell division."
  },
  {
    "num": 5,
    "trap": "Karyotypes: Turner = 45, X0; Klinefelter = 47, XXY; Down = 47 (Trisomy 21).",
    "why": "Loss of one X gives 45, X0 (Turner); extra X in males gives 47, XXY (Klinefelter); extra chromosome 21 gives Down’s syndrome."
  },
  {
    "num": 6,
    "trap": "Butterfly & bird wings = Analogous (convergent); Bougainvillea thorn & Cucurbita tendril = Homologous (divergent).",
    "why": "Same function + different origin = Analogous; same anatomy/origin + different function = Homologous."
  },
  {
    "num": 7,
    "trap": "Growth curves: Levels off at K (S-shape) = Logistic; Keeps rising steeply (J-shape) = Exponential.",
    "why": "Logistic growth (dN/dt = rN[(K−N)/K]) levels off when population N approaches carrying capacity K."
  },
  {
    "num": 8,
    "trap": "Malignant tumours show Metastasis; Penicillium → Penicillin; Aspergillus niger → Citric acid.",
    "why": "Malignant cells lose contact inhibition, invade tissues, and spread via blood to distant organs."
  },
  {
    "num": 9,
    "trap": "DNA moves toward the POSITIVE Anode in gel electrophoresis; smallest fragments travel farthest.",
    "why": "Phosphate groups give DNA a negative charge, so smaller pieces weave faster through agarose pores toward the positive anode."
  },
  {
    "num": 10,
    "trap": "Decomposition is faster in warm, moist, well-aerated soil; Greater biodiversity increases ecosystem stability.",
    "why": "Decomposers (bacteria/fungi) require warmth, moisture, and oxygen; species-rich ecosystems have higher productivity and resilience."
  },
  {
    "num": 11,
    "trap": "pBR322 sites: ampR has PstI/PvuI; tetR has BamHI/SalI; rop has PvuII. Linear DNA cut at n sites → n+1 bands; Circular plasmid → n bands.",
    "why": "One cut opens a circular plasmid into a single linear piece (1 band), whereas one cut splits linear DNA into two fragments (2 bands)."
  },
  {
    "num": 12,
    "trap": "Multiload 375 is COPPER-releasing (not hormone-releasing); Relaxin is secreted by the OVARY in late pregnancy; Rosie’s milk has α-lactalbumin.",
    "why": "Frequent CBSE 2025/26 A-R traps: CuT/Cu7/Multiload 375 release Cu²⁺; Progestasert/LNG-20 release hormones. Rosie does NOT make β-lactalbumin."
  },
  {
    "num": 13,
    "trap": "Tapetum becomes multinucleate by endomitosis (not meiosis); ¹⁴N→¹⁵N for 6 generations gives 1:31 hybrid:heavy; Malaria chills are due to haemozoin.",
    "why": "2⁶ = 64 DNA duplexes (2 hybrid : 62 heavy = 1:31). Bursting RBCs release toxic haemozoin causing recurring fever/chills every 3–4 days."
  },
  {
    "num": 14,
    "trap": "Glomus mycorrhiza absorbs phosphorus & resists drought/root pathogens; Tropical frugivorous birds/mammals have Humboldt slope Z = 1.15.",
    "why": "Normal Z = 0.1–0.2; continents Z = 0.6–1.2; tropical frugivores Z = 1.15. Cancer diagnostics rely on biopsy, CT/MRI, and antibodies."
  }
];
