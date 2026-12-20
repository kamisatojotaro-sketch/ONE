// ============================================================================
// CLASS 12 CHEMISTRY (043) — NON-D SAHODAYA HIGH-YIELD EXAM GUIDE
// ============================================================================
// Complete plain-English explanations, equations, formulas, and exam cues for
// the refined Zone 5 Central Cluster / Sahodaya Chemistry checklist:
// 5-Mark Questions, 4-Mark Case Studies, 3-Mark, 2-Mark, and Must-Know MCQ Traps.
// ============================================================================

export const CHEMISTRY_SAHODAYA_SECTIONS = [
  {
    id: '5m',
    label: '5 Marks',
    fullTitle: '5-Mark Predicted Questions (Section E)',
    subtitle: '3 long-answer questions in the exam: 1 Physical + 1 Inorganic + 1 Organic.',
    chapters: [
      {
        num: '1',
        chapterId: 'chem-ch-8',
        chapterName: 'Aldehydes, Ketones & Carboxylic Acids (Ch 8)',
        isBackup: false,
        items: [
          {
            id: '5m-1-1',
            code: '1.1',
            title: 'Identify A, B, C, D Word Problem (Tollens, Iodoform, Aldol, Cannizzaro)',
            isBackup: false,
            simpleExplain:
              'Treat A→D problems like a detective puzzle: each reagent or test immediately reveals the functional group. Read the clues in order instead of guessing.',
            points: [
              'Gives Tollens’ test (silver mirror) → Compound is an Aldehyde (–CHO).',
              'Gives Iodoform test (yellow ppt with I₂ + NaOH) → Has a CH₃–CO– group (methyl ketone / ethanal) or CH₃–CH(OH)– group (ethanol / propan-2-ol).',
              'Undergoes Aldol condensation (dil. NaOH) → Has at least one α-hydrogen (a hydrogen on the carbon directly next to C=O).',
              'Undergoes Cannizzaro reaction (conc. NaOH) → Has NO α-hydrogen (usually HCHO or benzaldehyde C₆H₅CHO).',
              'Oxidised by alkaline KMnO₄ → Turns a 1° alcohol or alkylbenzene (like toluene) into a Carboxylic Acid (–COOH).',
              'Reduced by LiAlH₄ → Turns a Carboxylic Acid back into a 1° Alcohol.',
              'Acid + Alcohol + conc. H₂SO₄ (heat) → Ester with a fruity smell.'
            ],
            example:
              'Quick Example: Alcohol (B, ethanol) --alk. KMnO₄--> Acid (A, ethanoic acid) --LiAlH₄--> Alcohol (B). Heating A + B with conc. H₂SO₄ gives Ester (C, ethyl ethanoate, fruity smell).'
          },
          {
            id: '5m-1-2',
            code: '1.2',
            title: 'Master Name Reactions (Aldol, Cannizzaro, Clemmensen, Wolff–Kishner, Rosenmund, Etard, HVZ)',
            isBackup: false,
            simpleExplain:
              'Memorise the exact reagent and what functional group changes. Writing the correct reagent and major product earns full marks.',
            equations: [
              'Aldol Condensation (needs α-H): 2 CH₃CHO --dil. NaOH--> CH₃–CH(OH)–CH₂–CHO --heat (−H₂O)--> CH₃–CH=CH–CHO (but-2-enal)',
              'Cannizzaro Reaction (no α-H): 2 HCHO + conc. NaOH → CH₃OH (methanol) + HCOONa (sodium formate)',
              'Clemmensen Reduction (acidic): >C=O --Zn–Hg / conc. HCl--> >CH₂ + H₂O',
              'Wolff–Kishner Reduction (basic): >C=O --(i) NH₂–NH₂, (ii) KOH / ethylene glycol, heat--> >CH₂ + N₂ + H₂O',
              'Rosenmund Reduction: R–COCl + H₂ --Pd–BaSO₄--> R–CHO + HCl  (e.g. Benzoyl chloride → Benzaldehyde)',
              'Etard Reaction: C₆H₅CH₃ (Toluene) --(i) CrO₂Cl₂ / CS₂, (ii) H₃O⁺--> C₆H₅CHO (Benzaldehyde)',
              'HVZ (Hell–Volhard–Zelinsky): R–CH₂–COOH --(i) X₂ / red P, (ii) H₂O--> R–CH(X)–COOH  (replaces α-H with Cl or Br)'
            ]
          },
          {
            id: '5m-1-3',
            code: '1.3',
            title: 'Chemical Distinction Tests (Tollens, Fehling, Iodoform)',
            isBackup: false,
            simpleExplain:
              'Whenever the exam asks you to distinguish two organic compounds chemically, pick ONE test where compound 1 gives a visible colour/precipitate and compound 2 gives NO reaction.',
            points: [
              'Tollens’ Test (ammoniacal AgNO₃): Both aliphatic and aromatic aldehydes give a shining silver mirror; ketones give NO reaction.',
              'Fehling’s Test (Fehling A + B, heat): Aliphatic aldehydes (e.g. propanal) give a reddish-brown ppt of Cu₂O; ketones (propanone) and aromatic aldehydes (benzaldehyde) give NO reaction.',
              'Iodoform Test (I₂ + NaOH, warm): Compounds with CH₃–CO– (propanone, acetophenone, ethanal) or CH₃–CH(OH)– (ethanol) give a yellow ppt of CHI₃; propanal and benzaldehyde give NO reaction.',
              'NaHCO₃ Test (for carboxylic acids): Carboxylic acids give brisk effervescence of CO₂ gas; phenols and aldehydes do NOT.'
            ],
            example:
              'Propanal vs Propanone: Warm both with Tollens’ reagent → Propanal forms a silver mirror, Propanone does not (or use Iodoform test → Propanone gives yellow ppt, Propanal does not).'
          },
          {
            id: '5m-1-4',
            code: '1.4',
            title: 'Reasoning: Chloroacetic Acid Acidity & Meta-Directing Benzoic Acid',
            isBackup: false,
            simpleExplain:
              'Anything that pulls electrons away from –COO⁻ makes an acid stronger (lower pKa). On a benzene ring, groups that pull electrons out leave only the meta position open for incoming groups.',
            points: [
              'Why chloroacetic acid has lower pKa (is stronger) than acetic acid: Chlorine is an electron-withdrawing group (−I effect). It pulls negative charge away and spreads it out, making the chloroacetate ion (Cl–CH₂–COO⁻) more stable—so H⁺ leaves easily.',
              'Why benzoic acid undergoes electrophilic substitution at the meta position: The –COOH group pulls electron density out of the ortho and para carbons by resonance (−R effect). That leaves the meta position relatively electron-rich, so incoming electrophiles attack meta.',
              'Bonus reason — Why carboxylic acids have higher boiling points than alcohols: Carboxylic acids form very strong intermolecular hydrogen bonds that lock two molecules together into stable dimers.'
            ]
          },
          {
            id: '5m-1-5',
            code: '1.5',
            title: 'Why Aldehydes Are More Reactive Than Ketones Towards Nucleophilic Addition',
            isBackup: true,
            simpleExplain:
              'A nucleophile wants to attack the positively charged carbon of C=O. In ketones, two carbon groups get in the way AND weaken that positive charge.',
            points: [
              'Steric hindrance (crowding): Ketones have two bulky alkyl groups around the carbonyl carbon that block the approaching nucleophile; aldehydes only have one alkyl group and a tiny H atom.',
              'Electronic effect (+I): Alkyl groups push electrons toward the carbonyl carbon. Two alkyl groups in a ketone reduce its positive charge much more than one alkyl group in an aldehyde, making ketones less attractive to nucleophiles.'
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'chem-ch-2',
        chapterName: 'Electrochemistry (Ch 2)',
        isBackup: false,
        items: [
          {
            id: '5m-2-1',
            code: '2.1',
            title: 'Nernst Equation Numerical: Find Ecell, E°cell, ΔG° or log Kc',
            isBackup: false,
            simpleExplain:
              'Always write the balanced reaction first so you get the right value of n (total electrons cancelled) and the right powers on the ion concentrations.',
            equations: [
              'E°cell = E°cathode − E°anode  (Cathode = higher reduction potential, gets reduced)',
              'Ecell = E°cell − (0.059 / n) × log([Products] / [Reactants])   at 298 K',
              'ΔG° = −n × F × E°cell   (where F = 96500 C mol⁻¹; convert J to kJ by ÷ 1000)',
              'At equilibrium (Ecell = 0): log Kc = (n × E°cell) / 0.059'
            ],
            points: [
              'Ignore pure solids and pure liquids inside the log term (their concentration is taken as 1).',
              'Example: For 2Al(s) + 3Cu²⁺ → 2Al³⁺ + 3Cu(s), n = 6 electrons, and the log fraction is [Al³⁺]² / [Cu²⁺]³.',
              'Metal coating rule: To protect iron (E° = −0.44 V), coat it with a metal having a MORE negative E° (e.g. Mg −2.37 V or Zn −0.76 V) so the coating gets oxidised first (sacrificial protection).'
            ]
          },
          {
            id: '5m-2-2',
            code: '2.2',
            title: 'Kohlrausch’s Law Numerical: Find Λ°m of Weak Electrolyte, α and Ka',
            isBackup: false,
            simpleExplain:
              'You cannot measure limiting molar conductivity (Λ°m) of a weak acid directly because it never fully dissociates. Instead, you add and subtract three strong electrolytes so unwanted ions cancel out.',
            equations: [
              'Λ°m(CH₃COOH) = Λ°m(CH₃COONa) + Λ°m(HCl) − Λ°m(NaCl)',
              'Degree of dissociation: α = Λm / Λ°m',
              'Dissociation constant: Ka = (c × α²) / (1 − α)'
            ],
            points: [
              'Statement of Kohlrausch’s Law: At infinite dilution, the limiting molar conductivity of an electrolyte equals the sum of the individual limiting ionic conductivities of its cation and anion.',
              'Remember Λm = (κ × 1000) / M if conductivity κ is given instead of Λm.'
            ]
          },
          {
            id: '5m-2-3',
            code: '2.3',
            title: 'Corrosion + Lead Storage Battery, H₂–O₂ Fuel Cell & Mercury Cell Reactions',
            isBackup: true,
            simpleExplain:
              'In every battery or rusting process, oxidation (losing electrons) ALWAYS happens at the anode and reduction (gaining electrons) ALWAYS happens at the cathode.',
            equations: [
              'Iron Rusting — Anode: 2Fe(s) → 2Fe²⁺ + 4e⁻  |  Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O',
              'Zinc Corrosion — Anode: Zn → Zn²⁺ + 2e⁻  |  Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻  |  Overall: 2Zn + O₂ → 2ZnO',
              'Lead Storage (Discharging) — Anode: Pb + SO₄²⁻ → PbSO₄ + 2e⁻  |  Cathode: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O',
              'H₂–O₂ Fuel Cell — Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻  |  Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻  |  Overall: 2H₂ + O₂ → 2H₂O',
              'Mercury Cell (transistors/watches) — Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻  |  Cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻'
            ],
            points: [
              'Secondary battery: Can be recharged by passing electric current in the opposite direction (e.g. Lead storage battery).',
              'Mercury cell gives a constant voltage (1.35 V) throughout its life because the overall reaction (Zn + HgO → ZnO + Hg) involves no ions in solution whose concentration can change.',
              'Fuel cell advantages: High efficiency (~70%) and pollution-free (produces pure water).'
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'chem-ch-5',
        chapterName: 'Coordination Compounds (Ch 5)',
        isBackup: false,
        items: [
          {
            id: '5m-3-1',
            code: '3.1',
            title: 'VBT Hybridisation, Shape & Magnetism of Classic Complexes',
            isBackup: false,
            simpleExplain:
              'Step 1: Find metal oxidation state and d-electron count. Step 2: Check ligand strength (CO, CN⁻, NH₃ are strong and force pairing; F⁻, Cl⁻, H₂O are weak and do NOT pair). Step 3: Count empty orbitals needed for the ligands.',
            points: [
              '[Ni(CO)₄]: Ni(0) is 3d⁸ 4s². Strong CO pushes 4s² into 3d → 3d¹⁰ (all paired) → sp³, Tetrahedral, Diamagnetic (n = 0).',
              '[Ni(CN)₄]²⁻: Ni²⁺ is 3d⁸. Strong CN⁻ pairs all 8 electrons leaving one empty 3d → dsp², Square planar, Diamagnetic (n = 0).',
              '[NiCl₄]²⁻: Ni²⁺ is 3d⁸. Weak Cl⁻ causes no pairing → sp³, Tetrahedral, Paramagnetic (n = 2, μ = 2.83 BM).',
              '[Fe(CN)₆]³⁻: Fe³⁺ is 3d⁵. Strong CN⁻ pairs 4 electrons leaving 1 unpaired → d²sp³ (inner orbital), Octahedral, Paramagnetic (n = 1, μ = 1.73 BM).',
              '[Co(NH₃)₆]³⁺: Co³⁺ is 3d⁶. Strong NH₃ pairs all 6 electrons → d²sp³ (inner orbital), Octahedral, Diamagnetic (n = 0).',
              '[CoF₆]³⁻: Co³⁺ is 3d⁶. Weak F⁻ causes no pairing → sp³d² (outer orbital), Octahedral, Paramagnetic (n = 4, μ = 4.90 BM).',
              'Why [Co(NH₃)₆]³⁺ is inner orbital while [Ni(NH₃)₆]²⁺ is outer orbital: Co³⁺ (d⁶) pairs up to free TWO inner 3d orbitals for d²sp³. Ni²⁺ (d⁸) can never free two 3d orbitals, so it must use outer 4d orbitals (sp³d²).'
            ]
          },
          {
            id: '5m-3-2',
            code: '3.2',
            title: 'CFT Splitting (Δo > P vs Δo < P) & Why [Ti(H₂O)₆]³⁺ Is Coloured',
            isBackup: false,
            simpleExplain:
              'When 6 ligands approach a metal ion in an octahedron, the 5 equal d-orbitals split into two energy levels: 3 lower orbitals (t₂g) and 2 higher orbitals (eg). The gap between them is called Δo.',
            points: [
              'Weak-field ligand (Δo < P, High spin): The gap is small, so it takes less energy to jump up to eg than to pair up. Example for d⁴: t₂g³ eg¹ (4 unpaired electrons).',
              'Strong-field ligand (Δo > P, Low spin): The gap is large, so electrons pair up in the lower t₂g first. Example for d⁴: t₂g⁴ eg⁰ (2 unpaired electrons).',
              'Why [Ti(H₂O)₆]³⁺ is purple/coloured: Ti³⁺ has 1 d-electron (3d¹, t₂g¹ eg⁰). When white light falls on it, it absorbs blue-green light to jump from t₂g to eg (d–d transition), transmitting the complementary purple colour.',
              'Why low-spin tetrahedral complexes are NOT formed: Tetrahedral splitting Δt = (4/9) Δo, which is always smaller than pairing energy P—so electrons never force-pair in tetrahedral complexes.'
            ]
          },
          {
            id: '5m-3-3',
            code: '3.3',
            title: 'IUPAC Naming & Isomerism (Ionisation, Linkage, Geometrical & Optical)',
            isBackup: true,
            simpleExplain:
              'Name the positive part first, then the negative part. Inside brackets, list ligands in alphabetical order, then the metal (add "-ate" only if the bracket has a negative charge) + Roman numeral oxidation state.',
            points: [
              'Ionisation isomerism (swapping a ligand inside with the counter-ion outside): Ionisation isomer of [Co(NH₃)₅(SO₄)]Cl is [Co(NH₃)₅Cl]SO₄ → Pentaamminechloridocobalt(III) sulphate.',
              'Linkage isomerism: Happens when an ambidentate ligand (a ligand with two different donor atoms, like NO₂⁻ binding through N or O, or SCN⁻) attaches in two ways.',
              'Geometrical & Optical isomers of [Co(en)₂Cl₂]⁺: Forms cis (two Cl⁻ adjacent) and trans (two Cl⁻ opposite). ONLY the cis isomer is optically active (gives non-superimposable d and l mirror images); trans has a plane of symmetry so it is optically inactive.'
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'chem-ch-4',
        chapterName: 'd- and f-Block Elements (Ch 4)',
        isBackup: true,
        items: [
          {
            id: '5m-4-1',
            code: '4.1',
            title: 'Transition Metal Reasoning (Variable OS, Colour, Catalysis, Alloys)',
            isBackup: false,
            simpleExplain:
              'Almost every transition metal property comes from one root fact: their (n−1)d and ns orbitals have nearly the same energy and incomplete d-subshells.',
            points: [
              'Variable oxidation states: Very small energy gap between (n−1)d and ns electrons, so both participate in bond formation.',
              'Coloured ions: Partially filled d-orbitals allow d–d electron jumps by absorbing specific wavelengths of visible light.',
              'Good catalysts: They adopt multiple oxidation states to form unstable intermediates AND offer a large surface area to adsorb reactants.',
              'Alloy formation: Transition metals have very similar atomic sizes, so atoms of one metal easily slide into the crystal lattice of another.'
            ]
          },
          {
            id: '5m-4-2',
            code: '4.2',
            title: 'Lanthanoid Contraction: Cause & Consequences',
            isBackup: false,
            simpleExplain:
              'As you move across the lanthanoids (La to Lu), nuclear pull grows stronger, but the newly added 4f electrons are bad at shielding that pull—so the whole atom shrinks steadily.',
            points: [
              'Cause: Poor shielding effect of 4f electrons against the increasing nuclear charge from La (57) to Lu (71).',
              'Consequence 1: 4d and 5d transition elements end up with almost identical atomic radii (e.g. Zr = 160 pm and Hf = 159 pm), making them very hard to separate.',
              'Consequence 2: Basic strength of lanthanoid hydroxides decreases from La(OH)₃ (most basic) to Lu(OH)₃ (least basic) because smaller size increases covalent character.'
            ]
          },
          {
            id: '5m-4-3',
            code: '4.3',
            title: 'Balanced Acidic-Medium Ionic Equations of KMnO₄ & K₂Cr₂O₇',
            isBackup: true,
            simpleExplain:
              'In acidic medium, MnO₄⁻ ALWAYS reduces to Mn²⁺ (gains 5 e⁻) and Cr₂O₇²⁻ ALWAYS reduces to 2Cr³⁺ (gains 6 e⁻). Match the electrons lost by the reducing agent!',
            equations: [
              'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
              '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
              '2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O',
              'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O',
              'Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O',
              'Disproportionation of manganate: 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O'
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'chem-ch-3',
        chapterName: 'Chemical Kinetics (Ch 3)',
        isBackup: true,
        items: [
          {
            id: '5m-5-1',
            code: '5.1',
            title: 'First-Order Proof (t₉₉.₉% = 10 × t₁/₂) & Percentage Completion Numerical',
            isBackup: true,
            simpleExplain:
              'For any percentage completion problem, simply assume initial concentration [R]₀ = 100. Then subtract the percentage completed to get the remaining [R].',
            equations: [
              'First-order rate constant: k = (2.303 / t) × log([R]₀ / [R])',
              'Half-life: t₁/₂ = 0.693 / k',
              'For 99.9% completion: [R]₀ = 100, remaining [R] = 100 − 99.9 = 0.1',
              't₉₉.₉% = (2.303 / k) × log(100 / 0.1) = (2.303 / k) × log(1000) = (2.303 × 3) / k = 6.909 / k',
              'Ratio: t₉₉.₉% / t₁/₂ = (6.909 / k) ÷ (0.693 / k) = 10  ⇒  t₉₉.₉% = 10 × t₁/₂'
            ]
          },
          {
            id: '5m-5-2',
            code: '5.2',
            title: 'Arrhenius Equation Numerical (Find Activation Energy Ea from T₁ & T₂)',
            isBackup: true,
            simpleExplain:
              'When temperature rises from T₁ to T₂, the rate constant increases from k₁ to k₂. Always convert °C to Kelvin (+273) before plugging in.',
            equations: [
              'log(k₂ / k₁) = [Ea / (2.303 × R)] × [(T₂ − T₁) / (T₁ × T₂)]',
              'Use R = 8.314 J K⁻¹ mol⁻¹  (if rate doubles, k₂ / k₁ = 2 and log 2 = 0.3010)'
            ],
            points: [
              'Answer comes out in J mol⁻¹; divide by 1000 to write it cleanly in kJ mol⁻¹.'
            ]
          }
        ]
      }
    ]
  },

  {
    id: '4m',
    label: '4M Case Study',
    fullTitle: '4-Mark Case Study Questions (Section D)',
    subtitle: '2 passage-based questions with short sub-parts and internal choices.',
    chapters: [
      {
        num: '1',
        chapterId: 'chem-ch-1',
        chapterName: 'Solutions (Ch 1)',
        isBackup: false,
        items: [
          {
            id: '4m-1-1',
            code: '1.1',
            title: 'Osmotic Pressure (π = iCRT), Blood Cells, Reverse Osmosis & Polymers',
            isBackup: false,
            simpleExplain:
              'Water naturally moves through a semipermeable membrane from the weaker (dilute) solution to the stronger (salty/concentrated) solution. Osmotic pressure (π) is the extra pressure needed to stop this flow.',
            equations: [
              'π = i × C × R × T = i × (w₂ / M₂) × (R × T / V)',
              'Use R = 0.0821 L atm K⁻¹ mol⁻¹, V in litres, T in Kelvin (+273)'
            ],
            points: [
              'Isotonic solutions: Same osmotic pressure (0.9% w/v NaCl = normal saline matches blood fluid, so it is safe for IV injection).',
              'Hypertonic (saltier than blood): Water flows OUT of RBCs → cells shrink (plasmolysis).',
              'Hypotonic (more dilute than blood/raisins): Water flows INTO cells/raisins → they swell (endosmosis).',
              'Reverse Osmosis (RO): Applying pressure GREATER than π pushes pure water out of salty water → used for desalination of sea water.',
              'Why π is best for finding molar mass of polymers/proteins: (1) Measured at room temperature so proteins don’t denature, (2) Gives a large measurable reading even for dilute solutions, (3) Uses molarity instead of molality.'
            ]
          },
          {
            id: '4m-1-2',
            code: '1.2',
            title: 'Henry’s Law (Aquatic Life, Scuba Bends) & Raoult’s Law (Azeotropes)',
            isBackup: true,
            simpleExplain:
              'Henry’s law explains how gases dissolve in liquids under pressure; Raoult’s law explains how liquid mixtures boil together.',
            equations: [
              'Henry’s Law: p = KH × x   (higher KH = lower gas solubility)'
            ],
            points: [
              'Why fish prefer cold water: As temperature increases, KH rises and O₂ solubility drops—so cold water holds more dissolved oxygen.',
              'Scuba diver bends: High underwater pressure forces N₂ into blood; surfacing too fast releases painful N₂ bubbles. Diving tanks are diluted with helium (He) to prevent this.',
              'Positive deviation (e.g. ethanol + water): A–B attraction is weaker than A–A/B–B → vapour pressure is higher → forms minimum-boiling azeotrope.',
              'Negative deviation (e.g. HNO₃ + water, chloroform + acetone): A–B attraction is stronger → vapour pressure is lower → forms maximum-boiling azeotrope.'
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'chem-ch-7',
        chapterName: 'Alcohols, Phenols & Ethers (Ch 7)',
        isBackup: false,
        items: [
          {
            id: '4m-2-1',
            code: '2.1',
            title: 'Phenol Acidity + Kolbe’s & Reimer–Tiemann Reactions',
            isBackup: false,
            simpleExplain:
              'Phenol loses H⁺ much more easily than alcohols because its negative ion (phenoxide) spreads the charge all over the benzene ring by resonance.',
            points: [
              'Acidity order: p-nitrophenol > phenol > ethanol. Electron-withdrawing –NO₂ pulls charge away and increases acidity; electron-donating –CH₃ / –OCH₃ decreases acidity.'
            ],
            equations: [
              'Kolbe’s Reaction: Phenol + NaOH → Sodium phenoxide --(i) CO₂, (ii) H⁺--> Salicylic acid (2-hydroxybenzoic acid)',
              'Reimer–Tiemann Reaction: Phenol + CHCl₃ + aq. NaOH --H⁺--> Salicylaldehyde (2-hydroxybenzaldehyde)'
            ]
          },
          {
            id: '4m-2-2',
            code: '2.2',
            title: 'Williamson Ether Synthesis & HI Cleavage of Unsymmetrical Ethers',
            isBackup: false,
            simpleExplain:
              'Williamson synthesis is an SN2 reaction, so the alkyl halide MUST be primary (1°). If you use a tertiary (3°) halide, it forms an alkene instead of an ether.',
            equations: [
              'General Williamson: R–X (1°) + R′–ONa → R–O–R′ + NaX',
              'Ethoxybenzene: C₆H₅ONa (sodium phenoxide) + C₂H₅Br → C₆H₅–O–C₂H₅ + NaBr',
              'HI cleavage with 3° group (SN1 — 3° gets I): (CH₃)₃C–O–C₂H₅ + HI → (CH₃)₃C–I + C₂H₅OH',
              'HI cleavage of anisole: C₆H₅–O–CH₃ + HI → C₆H₅OH (phenol) + CH₃I'
            ],
            points: [
              'Rule for HI cleavage: Normally the smaller alkyl group gets I (SN2). Exception: if one side is tertiary (3°) or benzyl, a stable carbocation forms so the 3°/benzyl side gets I!',
              'In aryl alkyl ethers (like anisole), the C–O bond to the benzene ring has partial double-bond character and NEVER breaks, so phenol is always formed.'
            ]
          },
          {
            id: '4m-2-3',
            code: '2.3',
            title: 'Oxidation Reagents for 1° Alcohols & Why 3° Alcohols Resist Oxidation',
            isBackup: false,
            simpleExplain:
              'Mild oxidising agents stop halfway at an aldehyde; strong oxidising agents push all the way to a carboxylic acid.',
            points: [
              '1° Alcohol → Aldehyde: PCC (pyridinium chlorochromate) or anhydrous CrO₃ (or Cu at 573 K).',
              '1° Alcohol → Carboxylic acid: Alkaline KMnO₄ or acidified K₂Cr₂O₇.',
              'Why 3° alcohols resist oxidation: Oxidation requires removing a hydrogen from the carbon carrying the –OH group (α-H). Tertiary alcohols have NO α-hydrogen, so they do not oxidise under normal conditions.'
            ]
          },
          {
            id: '4m-2-4',
            code: '2.4',
            title: 'Acid-Catalysed Dehydration Mechanism of Ethanol to Ethene (443 K)',
            isBackup: true,
            simpleExplain:
              'Three simple steps: (1) add H⁺ to –OH so water becomes a good leaving group, (2) water leaves to make a carbocation, (3) drop an H⁺ to form the C=C double bond.',
            equations: [
              'Step 1 (Protonation): CH₃–CH₂–OH + H⁺ ⇌ CH₃–CH₂–OH₂⁺',
              'Step 2 (Carbocation formation, slow): CH₃–CH₂–OH₂⁺ → CH₃–CH₂⁺ + H₂O',
              'Step 3 (Loss of proton): CH₃–CH₂⁺ → CH₂=CH₂ + H⁺'
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'chem-ch-10',
        chapterName: 'Biomolecules (Ch 10)',
        isBackup: true,
        items: [
          {
            id: '4m-3-1',
            code: '3.1',
            title: 'Fibrous vs Globular Proteins, Denaturation & DNA vs RNA',
            isBackup: true,
            simpleExplain:
              'Denaturation is like boiling an egg: heat uncoils the folded 3D shape of the protein so it stops working biologically, while the basic chain of amino acids stays unbroken.',
            points: [
              'Fibrous proteins: Thread-like, insoluble in water (keratin in hair, myosin in muscles).',
              'Globular proteins: Spherical/folded, soluble in water (insulin, albumins, haemoglobin).',
              'Effect of denaturation: Heat or pH change destroys 2° and 3° structures (biological activity is lost), while 1° structure (amino acid sequence) remains intact.',
              'DNA vs RNA: DNA has deoxyribose sugar, double strand, bases A, T, G, C. RNA has ribose sugar, single strand, bases A, U, G, C.',
              'Why DNA strands are complementary (not identical): Bases pair strictly by hydrogen bonds (A with T via 2 H-bonds; G with C via 3 H-bonds), so knowing one strand automatically fixes the opposite strand.'
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'chem-ch-3',
        chapterName: 'Chemical Kinetics (Ch 3)',
        isBackup: true,
        items: [
          {
            id: '4m-4-1',
            code: '4.1',
            title: 'Zero vs First Order from Table/Graph, Units of k & Half-Life',
            isBackup: true,
            simpleExplain:
              'Check the Y-axis of the straight-line graph—or check if half-life stays constant as concentration drops.',
            points: [
              'Zero order: Straight line for [R] vs t (slope = −k); units of k = mol L⁻¹ s⁻¹; t₁/₂ = [R]₀ / (2k) (depends on starting concentration).',
              'First order: Straight line for ln[R] vs t (slope = −k); units of k = s⁻¹; t₁/₂ = 0.693 / k (constant—independent of starting concentration).'
            ]
          }
        ]
      }
    ]
  },

  {
    id: '3m',
    label: '3 Marks',
    fullTitle: '3-Mark Short Answer Questions (Section C)',
    subtitle: '7 questions: 3 Physical numericals + 1 Inorganic + 3 Organic/Biomolecules.',
    chapters: [
      {
        num: '1',
        chapterId: 'chem-ch-1',
        chapterName: 'Solutions (Ch 1)',
        isBackup: false,
        items: [
          {
            id: '3m-1-1',
            code: '1.1',
            title: 'Molar Mass & Van’t Hoff Factor (i) Using ΔTb or ΔTf',
            isBackup: false,
            simpleExplain:
              'Remember w₂ is the solute mass (small number) and w₁ is the solvent mass (big number, in grams). For non-electrolytes like glucose or urea, take i = 1.',
            equations: [
              'ΔTb = Tb − T°b = i × Kb × (w₂ × 1000) / (M₂ × w₁)',
              'ΔTf = T°f − Tf = i × Kf × (w₂ × 1000) / (M₂ × w₁)',
              'Van’t Hoff factor: i = Normal molar mass / Observed (abnormal) molar mass'
            ],
            points: [
              'Dissociation (e.g. NaCl, CaCl₂) → i > 1; Association/dimerisation (e.g. benzoic acid in benzene) → i < 1.'
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'chem-ch-2',
        chapterName: 'Electrochemistry (Ch 2)',
        isBackup: false,
        items: [
          {
            id: '3m-2-1',
            code: '2.1',
            title: 'Molar Conductivity Numerical (Λm = κ × 1000 / M)',
            isBackup: false,
            simpleExplain:
              'When conductivity κ is in S cm⁻¹ and molarity M is in mol L⁻¹, always multiply by 1000 to get Λm in S cm² mol⁻¹.',
            equations: [
              'Λm = (κ × 1000) / M   (units: S cm² mol⁻¹)',
              'Cell constant G* = l / A = R × κ   (if resistance R is given first)'
            ]
          },
          {
            id: '3m-2-2',
            code: '2.2',
            title: 'Faraday’s Law Numerical',
            isBackup: true,
            simpleExplain:
              '1 Faraday (96500 C) deposits 1 equivalent of a substance. Multiply moles of electrons (n) by 96500 C to get total charge needed for 1 mole.',
            equations: [
              'Mass deposited: w = (Molar mass × I × t) / (n × 96500)   (t must be in seconds)',
              '1 mol MnO₄⁻ → Mn²⁺ needs 5 F  |  1 mol Cr₂O₇²⁻ → 2Cr³⁺ needs 6 F  |  1 mol Al³⁺ → Al needs 3 F'
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'chem-ch-3',
        chapterName: 'Chemical Kinetics (Ch 3)',
        isBackup: false,
        items: [
          {
            id: '3m-3-1',
            code: '3.1',
            title: 'Zero/First Order Graph & Rate Law from Experimental Table',
            isBackup: false,
            simpleExplain:
              'For a rate table, pick two rows where one reactant stays fixed and see how the rate reacts when the other doubles.',
            points: [
              'If doubling [A] doubles the rate → order is 1; if rate becomes 4× → order is 2; if rate does not change → order is 0.',
              'Write Rate = k [A]ˣ [B]ʸ; Overall order = x + y. Plug any one row back in to find k.',
              'Straight-line downward plot of [R] vs t → Zero order, slope = −k, units of k = mol L⁻¹ s⁻¹.'
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'chem-ch-4',
        chapterName: 'd- and f-Block Elements (Ch 4)',
        isBackup: false,
        items: [
          {
            id: '3m-4-1',
            code: '4.1',
            title: 'Transition Metal Reasoning, MnF₄ vs Mn₂O₇ & Lanthanoid Contraction',
            isBackup: false,
            simpleExplain:
              'These are short 1-mark reasoning sub-parts bundled into a 3-mark question.',
            points: [
              'Why highest fluoride of Mn is MnF₄ while highest oxide is Mn₂O₇: Oxygen can form multiple (pπ–dπ) double bonds with Mn (stabilising +7), whereas fluorine can only form single bonds.',
              'Variable oxidation states: Similar energy of (n−1)d and ns orbitals.',
              'Catalytic activity: Variable oxidation states + large surface area for adsorption.',
              'Lanthanoid contraction: Poor shielding by 4f electrons causes radii to shrink from La to Lu, making 4d and 5d pairs like Zr and Hf almost identical in size.'
            ]
          },
          {
            id: '3m-4-2',
            code: '4.2',
            title: 'KMnO₄ / K₂Cr₂O₇ Acidic Medium Ionic Equations',
            isBackup: false,
            simpleExplain:
              'Memorise these 3 most-repeated balanced equations cleanly.',
            equations: [
              'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
              '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
              '3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O   (disproportionation)'
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'chem-ch-6',
        chapterName: 'Haloalkanes & Haloarenes (Ch 6)',
        isBackup: false,
        items: [
          {
            id: '3m-5-1',
            code: '5.1',
            title: 'SN1 vs SN2 Reactivity & Why Haloarenes Resist Nucleophilic Substitution',
            isBackup: false,
            simpleExplain:
              'SN1 prefers bulky 3° carbons (makes a stable carbocation first); SN2 prefers open 1° carbons (the nucleophile attacks directly from behind).',
            points: [
              'SN1: 2-step via carbocation, reactivity 3° > 2° > 1°, gives racemisation (50:50 mixture).',
              'SN2: 1-step backside attack, reactivity 1° > 2° > 3°, gives Walden inversion (umbrella flip).',
              'Why haloarenes (like chlorobenzene) resist nucleophilic substitution: (1) Resonance gives the C–Cl bond partial double-bond character (harder to break), (2) sp² carbon holds Cl tighter, (3) Phenyl cation is very unstable, (4) Electron-rich benzene ring repels incoming nucleophiles.'
            ]
          },
          {
            id: '3m-5-2',
            code: '5.2',
            title: 'Finkelstein, Swarts, Wurtz–Fittig & Sandmeyer Reactions',
            isBackup: false,
            simpleExplain:
              'Finkelstein makes iodides, Swarts makes fluorides, Wurtz–Fittig attaches an alkyl chain to a benzene ring, and Sandmeyer converts diazonium salts.',
            equations: [
              'Finkelstein: R–Cl/Br + NaI --dry acetone--> R–I + NaX',
              'Swarts: R–Cl/Br + AgF (or Hg₂F₂) → R–F + AgX',
              'Wurtz–Fittig: C₆H₅–X + R–X + 2Na --dry ether--> C₆H₅–R + 2NaX',
              'Sandmeyer: C₆H₅N₂⁺Cl⁻ + Cu₂Cl₂/HCl → C₆H₅Cl + N₂   (or CuCN/KCN → C₆H₅CN)'
            ]
          }
        ]
      },
      {
        num: '6',
        chapterId: 'chem-ch-9',
        chapterName: 'Amines (Ch 9)',
        isBackup: false,
        items: [
          {
            id: '3m-6-1',
            code: '6.1',
            title: 'Basicity Order of Amines (Gas vs Aqueous: 213 & 231)',
            isBackup: false,
            simpleExplain:
              'In gas phase, only electron pushing (+I) matters. In water, crowding (steric hindrance) and water-bonding (solvation) also fight each other—giving the famous 213 and 231 orders.',
            points: [
              'Gas phase (pure +I effect): 3° > 2° > 1° > NH₃.',
              'Aqueous Methylamines (213): (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.',
              'Aqueous Ethylamines (231): (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.',
              'Why Aniline is weaker than NH₃: The lone pair on nitrogen spreads into the benzene ring by resonance, making it less available to accept H⁺.'
            ]
          },
          {
            id: '3m-6-2',
            code: '6.2',
            title: 'Diazonium Salt Conversions + Gabriel, Hoffmann & Carbylamine Reactions',
            isBackup: false,
            simpleExplain:
              'Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻) is the Swiss-army knife of aromatic chemistry—one reagent swaps N₂⁺Cl⁻ for almost any group.',
            equations: [
              'C₆H₅N₂⁺Cl⁻ --Cu₂Cl₂/HCl--> Chlorobenzene  |  --H₃PO₂ + H₂O--> Benzene  |  --CuCN/KCN--> Benzonitrile',
              'C₆H₅N₂⁺Cl⁻ --warm H₂O--> Phenol  |  --HBF₄, heat--> Fluorobenzene  |  --Phenol/OH⁻--> p-Hydroxyazobenzene (orange dye)',
              'Gabriel Phthalimide: Phthalimide + KOH + R–X + aq. NaOH → pure 1° aliphatic amine (cannot make aniline)',
              'Hoffmann Bromamide: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O  (product has 1 carbon LESS)',
              'Carbylamine Test (1° amines only): R–NH₂ + CHCl₃ + 3KOH (heat) → R–NC (foul smell) + 3KCl + 3H₂O'
            ]
          }
        ]
      },
      {
        num: '7',
        chapterId: 'chem-ch-10',
        chapterName: 'Biomolecules (Ch 10)',
        isBackup: false,
        items: [
          {
            id: '3m-7-1',
            code: '7.1',
            title: 'Glucose Structure Proofs, Amylose vs Amylopectin & Vitamins',
            isBackup: false,
            simpleExplain:
              'Each reaction with glucose proves one specific piece of its structure.',
            points: [
              'Glucose + HI (prolonged heat) → n-hexane (proves all 6 carbons are in one straight chain).',
              'Glucose + Br₂ water (mild oxidiser) → gluconic acid (proves the carbonyl group is an aldehyde, –CHO).',
              'Glucose + acetic anhydride → glucose pentaacetate (proves five –OH groups attached to different carbons).',
              'Glucose + conc. HNO₃ → saccharic acid (proves the presence of a primary alcohol –CH₂OH group).',
              'Amylose vs Amylopectin: Amylose is water-soluble and unbranched (C1–C4 α-glycosidic links, 15–20% of starch); Amylopectin is water-insoluble and branched (C1–C4 plus C1–C6 branching, 80–85%).',
              'Vitamin Deficiencies: Vit A → Night blindness; Vit B₁ → Beriberi; Vit B₆ → Convulsions; Vit B₁₂ → Pernicious anaemia; Vit C → Scurvy; Vit D → Rickets; Vit K → Increased blood clotting time.'
            ]
          }
        ]
      }
    ]
  },

  {
    id: '2m',
    label: '2 Marks',
    fullTitle: '2-Mark Very Short Answer Questions (Section B)',
    subtitle: '5 crisp, fast-scoring questions — definitions, magnetic moments, short conversions.',
    chapters: [
      {
        num: '1',
        chapterId: 'chem-ch-3',
        chapterName: 'Chemical Kinetics (Ch 3)',
        isBackup: false,
        items: [
          {
            id: '2m-1-1',
            code: '1.1',
            title: 'Order vs Molecularity & Units of Rate Constant k',
            isBackup: false,
            simpleExplain:
              'Order is found in the lab by experiment; molecularity is simply counting colliding molecules in a single-step reaction.',
            points: [
              'Order: Experimental sum of powers in the rate law; can be 0, fraction, or integer; applies to both elementary and complex reactions.',
              'Molecularity: Theoretical number of reacting species colliding in an elementary step; always a positive integer (1, 2, 3); has NO meaning for complex reactions.',
              'Units of k: Zero order = mol L⁻¹ s⁻¹  |  First order = s⁻¹  |  Second order = L mol⁻¹ s⁻¹.'
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'chem-ch-4',
        chapterName: 'd- and f-Block Elements (Ch 4)',
        isBackup: false,
        items: [
          {
            id: '2m-2-1',
            code: '2.1',
            title: 'Unpaired Electrons & Spin-Only Magnetic Moment (μ = √(n(n+2)) BM)',
            isBackup: false,
            simpleExplain:
              'Always remove electrons from 4s FIRST, then from 3d. Fill the five 3d boxes one by one before pairing to count unpaired electrons (n).',
            equations: [
              'μ = √(n(n + 2)) BM   (quick shortcut: μ is always a little less than n + 1!)'
            ],
            points: [
              'Ti³⁺ (3d¹, n = 1) → 1.73 BM   |   V³⁺ (3d², n = 2) → 2.83 BM',
              'Cr³⁺ (3d³, n = 3) → 3.87 BM (MOST STABLE in aqueous solution due to half-filled t₂g³ level!)',
              'Mn³⁺ (3d⁴, n = 4) → 4.90 BM   |   Mn²⁺ (3d⁵, n = 5) → 5.92 BM',
              'Fe²⁺ (3d⁶, n = 4) → 4.90 BM   |   Cu²⁺ (3d⁹, n = 1) → 1.73 BM'
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'chem-ch-6',
        chapterName: 'Haloalkanes & Haloarenes (Ch 6)',
        isBackup: false,
        items: [
          {
            id: '2m-3-1',
            code: '3.1',
            title: 'Short 1–2 Step Organic Conversions',
            isBackup: false,
            simpleExplain:
              'To put Br on carbon-1 of propene, ALWAYS add peroxide (anti-Markovnikov). Then swap Br for F using Swarts reagent (AgF).',
            equations: [
              'Propene → 1-bromopropane: CH₃–CH=CH₂ + HBr --peroxide--> CH₃–CH₂–CH₂Br',
              'Propene → 1-fluoropropane: CH₃–CH=CH₂ --HBr/peroxide--> CH₃–CH₂–CH₂Br --AgF (Swarts)--> CH₃–CH₂–CH₂F',
              'Chlorobenzene → 2-chlorotoluene: C₆H₅Cl + CH₃Cl --anhyd. AlCl₃--> 2-chlorotoluene (+ 4-chlorotoluene)'
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'chem-ch-9',
        chapterName: 'Amines (Ch 9)',
        isBackup: false,
        items: [
          {
            id: '2m-4-1',
            code: '4.1',
            title: 'Why Aniline Doesn’t Give Friedel–Crafts & Hinsberg Test (1°, 2°, 3° Amines)',
            isBackup: false,
            simpleExplain:
              'Aniline is a base and AlCl₃ is an acid—they immediately neutralise each other before the Friedel–Crafts reaction can even start.',
            points: [
              'Friedel–Crafts failure: Aniline reacts with Lewis acid catalyst AlCl₃ to form a salt (C₆H₅NH₂⁺–AlCl₃⁻). The positive charge on nitrogen strongly deactivates the benzene ring, stopping further substitution.',
              'Hinsberg Test (using benzenesulphonyl chloride, C₆H₅SO₂Cl):',
              '• 1° Amine → Forms sulphonamide that DISSOLVES in KOH (still has an acidic N–H proton).',
              '• 2° Amine → Forms sulphonamide that is INSOLUBLE in KOH (no N–H proton left).',
              '• 3° Amine → Does NOT react with Hinsberg reagent.'
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'chem-ch-10',
        chapterName: 'Biomolecules (Ch 10)',
        isBackup: true,
        items: [
          {
            id: '2m-5-1',
            code: '5.1',
            title: 'Why Vitamin C Can’t Be Stored & Why Glucose Fails Schiff’s / 2,4-DNP Test',
            isBackup: true,
            simpleExplain:
              'Two classic 1-mark reasons often paired together as a 2-mark question.',
            points: [
              'Why Vitamin C cannot be stored in our body: Vitamin C is water-soluble, so excess amounts are quickly excreted through urine and must be supplied regularly in the diet.',
              'Why glucose doesn’t give Schiff’s test or 2,4-DNP test: Even though glucose has an aldehyde group, in solution it stays locked up inside a cyclic hemiacetal ring (pyranose form), so no free –CHO group is available for these tests.'
            ]
          }
        ]
      }
    ]
  }
];

export const CHEMISTRY_MCQ_TRAPS = [
  {
    num: 1,
    trap: 'Positive E° means the reduced form is more stable than H₂ gas.',
    why: 'A positive standard reduction potential means the species eagerly gains electrons (prefers staying in its reduced form) compared to H⁺/H₂.'
  },
  {
    num: 2,
    trap: 'On dilution, conductivity (κ) decreases while molar conductivity (Λm) increases.',
    why: 'Adding water reduces the number of ions per 1 cm³ (so κ drops), while the total volume holding 1 mole expands and ions move freer (so Λm rises).'
  },
  {
    num: 3,
    trap: 'First-order t₁/₂ is independent of concentration; Arrhenius ln k vs 1/T has a negative slope (−Ea/R).',
    why: 'In t₁/₂ = 0.693/k there is no [R]₀ term. In ln k = ln A − (Ea/R)(1/T), the straight line slopes downward with slope −Ea/R.'
  },
  {
    num: 4,
    trap: 'Zn, Cd, Hg are NOT transition elements; Sc³⁺ and Cu⁺ are colourless.',
    why: 'Zn, Cd, Hg have completely full d¹⁰ shells in both ground and common ionic states. Sc³⁺ (d⁰) and Cu⁺ (d¹⁰) have no unpaired d-electrons for d–d transitions.'
  },
  {
    num: 5,
    trap: 'Ambidentate ligands (NO₂⁻, SCN⁻) cause Linkage isomerism.',
    why: 'An ambidentate ligand has two different donor atoms (e.g. N or O in NO₂⁻) and can bind to the metal through either atom.'
  },
  {
    num: 6,
    trap: 'KCN gives cyanide (R–CN), while AgCN gives isocyanide (R–NC).',
    why: 'KCN is ionic so both C and N are free—stronger C–C bond forms cyanide. AgCN is covalent so only the nitrogen lone pair is free to attack—forming isocyanide.'
  },
  {
    num: 7,
    trap: 'Ethanol’s high BP is due to INTERmolecular H-bonding; o-nitrophenol has INTRAmolecular H-bonding.',
    why: 'Ethanol molecules bond to neighbouring ethanol molecules (harder to boil). o-Nitrophenol H-bonds within itself, making it steam volatile with a lower BP than p-nitrophenol.'
  },
  {
    num: 8,
    trap: 'Aldehydes with NO α-H (HCHO, benzaldehyde) give Cannizzaro, NOT Aldol.',
    why: 'Aldol needs an acidic α-hydrogen next to C=O to form an enolate ion; without it, conc. NaOH causes disproportionation (Cannizzaro).'
  },
  {
    num: 9,
    trap: 'Carbylamine test works ONLY for 1° amines; Hinsberg reagent is C₆H₅SO₂Cl.',
    why: 'Only primary amines (aliphatic or aromatic) have two N–H bonds needed to form foul-smelling isocyanides (R–NC). Secondary and tertiary amines fail.'
  },
  {
    num: 10,
    trap: 'Sucrose is non-reducing; Lactose gives β-D-galactose + β-D-glucose; Proteins use peptide bonds.',
    why: 'In sucrose, both the C1 of α-D-glucose and C2 of β-D-fructose are locked in the glycosidic bond so neither can open up to reduce Tollens’/Fehling’s reagent.'
  }
];
