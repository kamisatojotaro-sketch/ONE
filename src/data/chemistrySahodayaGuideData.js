// ============================================================================
// CLASS 12 CHEMISTRY (043) — NON-D SAHODAYA HIGH-YIELD EXAM GUIDE
// ============================================================================
// Every sub-item (1.1, 1.2, ...) is 100% SELF-CONTAINED: reading the notes,
// rules, and equations above directly equips the student to solve BOTH the
// Sample Question AND every PYQ listed underneath it.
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
              'Treat A→D problems like a detective checklist: every test or reagent in the question tells you one exact functional group or structure piece. Match the clues step by step:',
            points: [
              'Orange-red ppt with 2,4-DNP → Proves a carbonyl group (either an Aldehyde OR a Ketone).',
              'Reduces Tollens’ reagent (silver mirror) → Aldehyde (–CHO). Does NOT reduce Tollens’ (yet gave 2,4-DNP) → Ketone (>C=O).',
              'Yellow ppt with I₂ + NaOH (Iodoform test) → Must contain a CH₃–CO– group (methyl ketone / ethanal) or CH₃–CH(OH)– group (ethanol).',
              'Drastic oxidation (chromic acid / hot KMnO₄) gives Benzoic acid (C₆H₅COOH) → Proves a benzene ring (C₆H₅–) with ONE carbon side-chain.',
              'Carbon-counting shortcut: A phenyl ring (C₆H₅–) uses 6 carbons. Subtract 6 from the formula to see the side-chain (e.g. C₈H₈O = C₆H₅– + –COCH₃ = Acetophenone).',
              'Aldol condensation (dil. NaOH) → Needs at least one α-H (hydrogen on the carbon right next to C=O).',
              'Cannizzaro reaction (conc. NaOH) → For aldehydes with NO α-H (like HCHO or Benzaldehyde C₆H₅CHO): one molecule reduces to alcohol (C₆H₅CH₂OH) and the other oxidises to salt (C₆H₅COONa).',
              'Alcohol ↔ Acid ↔ Ester loop: 1° Alcohol —(alk. KMnO₄)→ Carboxylic Acid —(LiAlH₄)→ 1° Alcohol; heating Acid + Alcohol with conc. H₂SO₄ gives a fruity-smelling Ester.'
            ],
            equations: [
              'Toluene to Benzaldehyde (CrO₃ route): C₆H₅CH₃ + CrO₃ / (CH₃CO)₂O → C₆H₅CH(OCOCH₃)₂ (Benzylidene diacetate) —(H₃O⁺)→ C₆H₅CHO (Benzaldehyde)',
              'Toluene to Benzoic acid: C₆H₅CH₃ —(1. KMnO₄/KOH, heat; 2. H⁺)→ C₆H₅COOH (Benzoic acid)',
              'Iodoform reaction of Acetophenone: C₆H₅COCH₃ + 3I₂ + 4NaOH → CHI₃ (yellow ppt) + C₆H₅COONa + 3NaI + 3H₂O'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                'An organic compound A (C₈H₈O) forms an orange-red ppt with 2,4-DNP and gives a yellow ppt with I₂ + NaOH, but does NOT reduce Tollens’ reagent. On drastic oxidation with chromic acid it gives benzoic acid (B). Identify A and B and write the iodoform reaction.',
              answer:
                '• 2,4-DNP (+ve) + Tollens’ (−ve) → Ketone.\n• Yellow ppt with I₂ + NaOH → Has CH₃–CO– group.\n• Chromic acid oxidation → Benzoic acid (B = C₆H₅COOH) confirms a C₆H₅– ring.\n• Formula check: C₆H₅– (6C) + –COCH₃ (2C) = C₈H₈O → A is Acetophenone (C₆H₅COCH₃).\n• Reaction: C₆H₅COCH₃ + 3I₂ + 4NaOH → CHI₃ (yellow ppt) + C₆H₅COONa + 3NaI + 3H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt:
                  'Compound A is prepared by oxidation of B with alkaline KMnO₄. Reduction of A with LiAlH₄ gives back B. Heating A with B in presence of conc. H₂SO₄ gives a fruity-smelling compound C. Name the families of A, B and C.',
                answer: 'Using the Alcohol ↔ Acid ↔ Ester loop above: A = Carboxylic acid, B = Primary alcohol, C = Ester.'
              },
              {
                year: 'CBSE 2023',
                prompt:
                  'Identify A, B, C and D: Toluene + CrO₃/(CH₃CO)₂O → A —(H₃O⁺)→ B —(conc. NaOH)→ C + C₆H₅COONa; Toluene —(1. KMnO₄/KOH, 2. H⁺)→ D.',
                answer:
                  'A = Benzylidene diacetate [C₆H₅CH(OCOCH₃)₂], B = Benzaldehyde (C₆H₅CHO), C = Benzyl alcohol (C₆H₅CH₂OH, via Cannizzaro), D = Benzoic acid (C₆H₅COOH).'
              }
            ]
          },
          {
            id: '5m-1-2',
            code: '1.2',
            title: 'Master Name Reactions & Selective Reagents (Aldol, Cannizzaro, Clemmensen, Wolff–Kishner, Rosenmund, Etard, HVZ)',
            isBackup: false,
            simpleExplain:
              'Memorise the exact reagent and what functional group changes. Writing the correct reagent and major product earns full marks.',
            equations: [
              'Aldol Condensation (needs α-H): 2 CH₃CHO —(dil. NaOH)→ CH₃–CH(OH)–CH₂–CHO —(heat, −H₂O)→ CH₃–CH=CH–CHO (but-2-enal)',
              'Cannizzaro Reaction (no α-H): 2 HCHO + conc. NaOH → CH₃OH + HCOONa  |  2 C₆H₅CHO + conc. NaOH → C₆H₅CH₂OH + C₆H₅COONa',
              'Clemmensen Reduction (acidic): >C=O —(Zn–Hg / conc. HCl)→ >CH₂ + H₂O',
              'Wolff–Kishner Reduction (basic): >C=O —(i. NH₂–NH₂; ii. KOH / ethylene glycol, heat)→ >CH₂ + N₂ + H₂O',
              'Rosenmund Reduction: R–COCl + H₂ —(Pd–BaSO₄)→ R–CHO + HCl  (e.g. Benzoyl chloride → Benzaldehyde)',
              'Etard Reaction: C₆H₅CH₃ (Toluene) —(i. CrO₂Cl₂ / CS₂; ii. H₃O⁺)→ C₆H₅CHO (Benzaldehyde)',
              'HVZ (Hell–Volhard–Zelinsky): R–CH₂–COOH —(i. X₂ / red P; ii. H₂O)→ R–CH(X)–COOH  (replaces α-H with Cl or Br)'
            ],
            points: [
              'Selective Reduction (NaBH₄): Mild reducing agent — reduces aldehydes/ketones (>C=O → >CH–OH) WITHOUT touching ester (–COOR) or acid groups.',
              'Mild Oxidation (CrO₃): Oxidises secondary (2°) alcohols cleanly into ketones (e.g. Cyclohexanol —(CrO₃)→ Cyclohexanone).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write chemical equations for: (i) Rosenmund reduction, (ii) Aldol condensation of ethanal, (iii) HVZ reaction of propanoic acid.',
              answer:
                '(i) C₆H₅COCl + H₂ —(Pd/BaSO₄)→ C₆H₅CHO + HCl\n(ii) 2 CH₃CHO —(dil. NaOH, heat)→ CH₃–CH=CH–CHO + H₂O\n(iii) CH₃CH₂COOH —(i. Cl₂ / red P; ii. H₂O)→ CH₃–CH(Cl)–COOH (2-chloropropanoic acid).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Write the equations involved in: (i) Wolff–Kishner reduction of propanone, (ii) Etard reaction, (iii) Cannizzaro reaction of benzaldehyde.',
                answer:
                  '(i) CH₃COCH₃ —(NH₂NH₂ / KOH, glycol, heat)→ CH₃CH₂CH₃ + N₂ + H₂O\n(ii) C₆H₅CH₃ —(CrO₂Cl₂/CS₂, then H₃O⁺)→ C₆H₅CHO\n(iii) 2 C₆H₅CHO + conc. NaOH → C₆H₅CH₂OH + C₆H₅COONa.'
              },
              {
                year: 'Sahodaya 2026',
                prompt: 'Complete: (i) CH₃COCH₂COOC₂H₅ —(i. NaBH₄; ii. H⁺)→ ?  (ii) Cyclohexanol —(CrO₃)→ ?',
                answer:
                  '(i) NaBH₄ selectively reduces only the ketone group (leaves ester untouched) → CH₃CH(OH)CH₂COOC₂H₅.\n(ii) CrO₃ oxidises 2° alcohol → Cyclohexanone.'
              }
            ]
          },
          {
            id: '5m-1-3',
            code: '1.3',
            title: 'Chemical Distinction Tests (Tollens, Fehling, Iodoform, NaHCO₃)',
            isBackup: false,
            simpleExplain:
              'Whenever the exam asks you to distinguish two organic compounds chemically, pick ONE test where compound 1 gives a visible colour/precipitate and compound 2 gives NO reaction.',
            points: [
              'Tollens’ Test (ammoniacal AgNO₃): Both aliphatic and aromatic aldehydes give a shining silver mirror; ketones give NO reaction.',
              'Fehling’s Test (Fehling A + B, heat): Aliphatic aldehydes (e.g. propanal) give a reddish-brown ppt of Cu₂O; ketones (propanone) and aromatic aldehydes (benzaldehyde) give NO reaction.',
              'Iodoform Test (I₂ + NaOH, warm): ONLY compounds with CH₃–CO– (ethanal, propanone, pentan-2-one, acetophenone) or CH₃–CH(OH)– (ethanol) give a yellow ppt of CHI₃. Propanal, benzaldehyde, and pentan-3-one (no CH₃–CO–) give NO reaction.',
              'NaHCO₃ Test (for carboxylic acids): Carboxylic acids give brisk effervescence of CO₂ gas; phenols and aldehydes do NOT.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Give one simple chemical test to distinguish between: (i) Propanal and Propanone, (ii) Benzaldehyde and Acetophenone.',
              answer:
                '(i) Warm with Tollens’ reagent: Propanal gives a silver mirror; Propanone does not (or Iodoform test: Propanone gives yellow ppt).\n(ii) Warm with I₂ + NaOH (Iodoform test): Acetophenone gives yellow ppt of CHI₃; Benzaldehyde does not (or Tollens’ test: Benzaldehyde gives silver mirror).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Give chemical tests to distinguish between: (a) Phenol and Benzoic acid, (b) Pentan-2-one and Pentan-3-one.',
                answer:
                  '(a) Add aq. NaHCO₃: Benzoic acid gives brisk effervescence of CO₂; Phenol does not.\n(b) Iodoform test (I₂ + NaOH): Pentan-2-one (has CH₃CO–) gives yellow ppt of CHI₃; Pentan-3-one does not.'
              },
              {
                year: 'CBSE 2020',
                prompt: 'How will you distinguish Ethanal from Propanal using one test?',
                answer: 'Iodoform test (I₂ + NaOH): Ethanal (CH₃CHO) gives yellow ppt of CHI₃; Propanal does not.'
              }
            ]
          },
          {
            id: '5m-1-4',
            code: '1.4',
            title: 'Reasoning: Chloroacetic Acid Acidity, Meta-Directing Benzoic Acid & High BP',
            isBackup: false,
            simpleExplain:
              'Anything that pulls electrons away from –COO⁻ makes an acid stronger (lower pKa). On a benzene ring, groups that pull electrons out leave only the meta position open for incoming groups.',
            points: [
              'Why chloroacetic acid has lower pKa (is stronger) than acetic acid: Chlorine is an electron-withdrawing group (−I effect). It pulls negative charge away and spreads it out, making the chloroacetate ion (Cl–CH₂–COO⁻) more stable—so H⁺ leaves easily.',
              'Comparing halogen acids: More halogens OR a more electronegative halogen (F > Cl > Br > I) gives a stronger −I pull → stronger acid (so Cl₂CHCOOH > FCH₂COOH > ClCH₂COOH > CH₃COOH).',
              'Why benzoic acid undergoes electrophilic substitution at the meta position: The –COOH group pulls electron density out of the ortho and para carbons by resonance (−R effect). That leaves the meta position relatively electron-rich, so incoming electrophiles attack meta.',
              'Why carboxylic acids have higher boiling points than alcohols of similar mass: Carboxylic acids form very strong intermolecular hydrogen bonds that lock two molecules together into stable dimers.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Arrange in increasing order of acidic strength with reason: CH₃COOH, ClCH₂COOH, FCH₂COOH, Cl₂CHCOOH.',
              answer:
                'CH₃COOH < ClCH₂COOH < FCH₂COOH < Cl₂CHCOOH. Fluorine has a stronger −I effect than one Cl, while two Cl atoms exert an even stronger combined −I effect that best stabilises the carboxylate anion.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Account for: (i) Chloroacetic acid has lower pKa than acetic acid, (ii) Electrophilic substitution in benzoic acid takes place at meta position, (iii) Carboxylic acids have higher BP than alcohols of similar mass.',
                answer:
                  '(i) −I effect of Cl stabilises ClCH₂COO⁻.\n(ii) −R effect of –COOH deactivates ortho/para positions, making meta relatively electron-rich.\n(iii) Stronger intermolecular H-bonding forms stable dimers in carboxylic acids.'
              }
            ]
          },
          {
            id: '5m-1-5',
            code: '1.5',
            title: 'Why Aldehydes Are More Reactive Than Ketones Towards Nucleophilic Addition',
            isBackup: true,
            simpleExplain:
              'A nucleophile wants to attack the positively charged carbon of C=O. Anything that crowds that carbon OR pushes electrons into it slows the reaction down.',
            points: [
              'Steric hindrance (crowding): Ketones have two bulky alkyl groups around the carbonyl carbon that block the approaching nucleophile; aldehydes only have one alkyl group and a tiny H atom.',
              'Electronic effect (+I): Alkyl groups push electrons toward the carbonyl carbon. Two alkyl groups in a ketone reduce its positive charge much more than one alkyl group in an aldehyde.',
              'Size trend: Smaller/fewer alkyl groups = faster reaction (Ethanal > Propanal > Propanone > Butanone).',
              'Why benzaldehyde is less reactive than propanal: The benzene ring pushes electrons into the carbonyl carbon by resonance (+R effect), reducing its positive charge.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Arrange ethanal, propanal, propanone, and butanone in increasing order of reactivity towards HCN addition.',
              answer: 'Butanone < Propanone < Propanal < Ethanal (less steric crowding + fewer +I alkyl groups = higher reactivity).'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Why is benzaldehyde less reactive than propanal in nucleophilic addition reactions?',
                answer: 'The benzene ring donates electron density to the carbonyl carbon by resonance (+R effect), reducing the positive charge on the carbonyl carbon compared to propanal.'
              }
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
              'Rearranged to find E°cell: E°cell = Ecell + (0.059 / n) × log([Products] / [Reactants])',
              'ΔG° = −n × F × E°cell   (where F = 96500 C mol⁻¹; convert J to kJ by ÷ 1000)',
              'At equilibrium (Ecell = 0): log Kc = (n × E°cell) / 0.059'
            ],
            points: [
              'Ignore pure solids and pure liquids inside the log term (their concentration is taken as 1).',
              'Example: For 2Al(s) + 3Cu²⁺ → 2Al³⁺ + 3Cu(s), n = 6 electrons, and the log fraction is [Al³⁺]² / [Cu²⁺]³.',
              'Metal coating rule: To protect iron (E° = −0.44 V), coat it with a metal having a MORE negative E° (e.g. Mg −2.37 V or Zn −0.76 V) so the coating gets oxidised first (sacrificial protection).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Calculate Ecell at 298 K for: Mg(s) | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu(s), given E°cell = 2.71 V.',
              answer:
                'n = 2. Ecell = 2.71 − (0.059 / 2) × log(10⁻³ / 10⁻⁴) = 2.71 − 0.0295 × log(10) = 2.71 − 0.0295 = 2.68 V.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Calculate E°cell at 298 K for: 2Al(s) + 3Cu²⁺(0.01 M) → 2Al³⁺(0.01 M) + 3Cu(s), given Ecell = 1.98 V.',
                answer:
                  'n = 6. [Al³⁺]² / [Cu²⁺]³ = (10⁻²)² / (10⁻²)³ = 10² → log(10²) = 2.\nE°cell = 1.98 + (0.059 / 6) × 2 = 1.98 + 0.0197 = 2.00 V.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Calculate ΔG° and log Kc for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) at 298 K, given E°cell = 1.10 V (F = 96500 C/mol).',
                answer:
                  'n = 2.\n• ΔG° = −2 × 96500 × 1.10 = −212,300 J/mol = −212.3 kJ/mol.\n• log Kc = (2 × 1.10) / 0.059 = 37.29.'
              }
            ]
          },
          {
            id: '5m-2-2',
            code: '2.2',
            title: 'Kohlrausch’s Law Numerical: Find Λ°m of Weak Electrolyte, α and Ka',
            isBackup: false,
            simpleExplain:
              'You cannot measure limiting molar conductivity (Λ°m) of a weak acid directly because it never fully dissociates. Instead, you add the limiting conductivities of its ions (or add and subtract 3 strong electrolytes so unwanted ions cancel).',
            equations: [
              'From ions directly: Λ°m(HCOOH) = λ°(H⁺) + λ°(HCOO⁻)',
              'From strong electrolytes: Λ°m(CH₃COOH) = Λ°m(CH₃COONa) + Λ°m(HCl) − Λ°m(NaCl)',
              'Molar conductivity from κ: Λm = (κ × 1000) / M',
              'Degree of dissociation: α = Λm / Λ°m   |   Dissociation constant: Ka = (c × α²) / (1 − α)'
            ],
            points: [
              'Statement of Kohlrausch’s Law: At infinite dilution, the limiting molar conductivity of an electrolyte equals the sum of the individual limiting ionic conductivities of its cation and anion.',
              'Why Λm of a weak electrolyte rises steeply on dilution: Adding water sharply increases the degree of dissociation (α), producing many more free ions per mole.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Λ°m for NaCl, HCl and CH₃COONa are 126.4, 425.9 and 91.0 S cm² mol⁻¹ respectively. Calculate Λ°m for CH₃COOH.',
              answer: 'Λ°m(CH₃COOH) = 91.0 + 425.9 − 126.4 = 390.5 S cm² mol⁻¹.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Conductivity of 2.5 × 10⁻⁴ M methanoic acid is 5.25 × 10⁻⁵ S cm⁻¹. Given λ°(H⁺) = 349.5 and λ°(HCOO⁻) = 50.5 S cm² mol⁻¹, calculate Λm and degree of dissociation (α).',
                answer:
                  '• Λm = (5.25 × 10⁻⁵ × 1000) / (2.5 × 10⁻⁴) = 210 S cm² mol⁻¹.\n• Λ°m = 349.5 + 50.5 = 400 S cm² mol⁻¹.\n• α = 210 / 400 = 0.525 (52.5%).'
              },
              {
                year: 'CBSE 2024',
                prompt: 'State Kohlrausch’s law of independent migration of ions. Why does Λm of a weak electrolyte rise steeply on dilution?',
                answer: 'Kohlrausch’s law: At infinite dilution, Λ°m equals the sum of individual limiting ionic conductivities of cation and anion. On dilution, α increases sharply, creating many more ions per mole.'
              }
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
              'Lead Storage (Discharging) — Anode: Pb + SO₄²⁻ → PbSO₄ + 2e⁻  |  Cathode: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O  |  Overall: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O',
              'H₂–O₂ Fuel Cell — Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻  |  Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻  |  Overall: 2H₂ + O₂ → 2H₂O',
              'Mercury Cell (transistors/watches) — Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻  |  Cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻'
            ],
            points: [
              'Secondary battery: Can be recharged by passing electric current in the opposite direction (e.g. Lead storage battery).',
              'Mercury cell gives a constant voltage (1.35 V) throughout its life because the overall reaction (Zn + HgO → ZnO + Hg) involves no ions in solution whose concentration can change.',
              'Fuel cell advantages: Much higher efficiency (~70% vs ~40% in thermal plants) and pollution-free (only byproduct is pure water).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the anode, cathode, and overall reactions occurring in a Lead Storage Battery when it is in use (discharging).',
              answer:
                'Anode: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻\nCathode: PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l)\nOverall: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Name the cell generally used in transistors. Write its anode and cathode reactions. Why does its cell potential stay constant?',
                answer:
                  'Mercury cell. Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; Cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻. Potential stays constant (1.35 V) because the overall reaction involves no ions in solution.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Write two advantages of H₂–O₂ fuel cell over ordinary thermal power plants.',
                answer: '(1) Much higher efficiency (~70% vs ~40%), (2) Pollution-free (only byproduct is water).'
              }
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
              'Step 1: Find metal oxidation state & d-electron count (remove 4s electrons first). Step 2: Check ligand strength (CO, CN⁻, NH₃ are strong and pair electrons; F⁻, Cl⁻, H₂O are weak and do NOT pair). Step 3: Count empty orbitals needed for ligands and find magnetic moment μ = √(n(n+2)) BM.',
            points: [
              '[Ni(CO)₄]: Ni(0) = 3d⁸ 4s². Strong CO pushes 4s² into 3d → 3d¹⁰ (all paired) → sp³, Tetrahedral, Diamagnetic (n = 0).',
              '[Ni(CN)₄]²⁻: Ni²⁺ = 3d⁸. Strong CN⁻ pairs all 8 electrons leaving one empty 3d → dsp², Square planar, Diamagnetic (n = 0).',
              '[NiCl₄]²⁻: Ni²⁺ = 3d⁸. Weak Cl⁻ causes no pairing → sp³, Tetrahedral, Paramagnetic (n = 2, μ = 2.83 BM).',
              '[Fe(CN)₆]³⁻: Fe³⁺ = 3d⁵. Strong CN⁻ pairs 4 electrons leaving 1 unpaired → d²sp³ (inner orbital), Octahedral, Paramagnetic (n = 1, μ = 1.73 BM).',
              '[Mn(CN)₆]³⁻: Mn (Z = 25) is 3d⁵ 4s² → Mn³⁺ is 3d⁴. Strong CN⁻ pairs 2 electrons leaving 2 unpaired + two empty 3d orbitals → d²sp³ (inner orbital), Octahedral, Paramagnetic (n = 2, μ = √(2×4) = 2.83 BM).',
              '[Co(NH₃)₆]³⁺: Co³⁺ = 3d⁶. Strong NH₃ pairs all 6 electrons → d²sp³ (inner orbital), Octahedral, Diamagnetic (n = 0).',
              '[CoF₆]³⁻: Co³⁺ = 3d⁶. Weak F⁻ causes no pairing → sp³d² (outer orbital), Octahedral, Paramagnetic (n = 4, μ = 4.90 BM).',
              'Why [Co(NH₃)₆]³⁺ is inner orbital while [Ni(NH₃)₆]²⁺ is outer orbital: Co³⁺ (d⁶) pairs up to free TWO inner 3d orbitals for d²sp³. Ni²⁺ (d⁸) can never free two 3d orbitals, so it must use outer 4d orbitals (sp³d²).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Using VBT, explain why [Ni(CN)₄]²⁻ is square planar and diamagnetic whereas [NiCl₄]²⁻ is tetrahedral and paramagnetic.',
              answer:
                'Both have Ni²⁺ (3d⁸). Strong-field CN⁻ forces pairing of the two unpaired electrons, vacating one 3d orbital → dsp² (square planar, n = 0, diamagnetic). Weak-field Cl⁻ does not pair them → sp³ (tetrahedral, n = 2, paramagnetic).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Using VBT, find the hybridisation and magnetic moment of [Mn(CN)₆]³⁻ (Z of Mn = 25).',
                answer:
                  'Mn³⁺ is 3d⁴. Strong CN⁻ pairs two electrons in 3d leaving 2 unpaired electrons and two empty 3d orbitals → d²sp³ (octahedral), n = 2, μ = √(2×4) = √8 = 2.83 BM.'
              },
              {
                year: 'CBSE 2024',
                prompt: 'Predict the geometry and magnetic nature of [CoF₆]³⁻ and [Fe(CN)₆]³⁻ using VBT.',
                answer:
                  '[CoF₆]³⁻: sp³d², octahedral, paramagnetic (n = 4).\n[Fe(CN)₆]³⁻: d²sp³, octahedral, paramagnetic (n = 1).'
              }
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
              'Weak-field ligand (Δo < P, High spin): The gap is small, so electrons jump up to eg before pairing (e.g. d⁴ = t₂g³ eg¹; d⁵ = t₂g³ eg²).',
              'Strong-field ligand (Δo > P, Low spin): The gap is large, so electrons pair up in the lower t₂g first (e.g. d⁴ = t₂g⁴ eg⁰; d⁵ = t₂g⁵ eg⁰).',
              'Why [Ti(H₂O)₆]³⁺ is purple/coloured: Ti³⁺ has 1 d-electron (3d¹, t₂g¹ eg⁰). It absorbs blue-green light to jump from t₂g to eg (d–d transition), transmitting purple.',
              'Effect of heating [Ti(H₂O)₆]³⁺: Removing the H₂O ligands removes crystal-field splitting, so d–d transition stops and the compound becomes colourless.',
              'Why low-spin tetrahedral complexes are NOT formed: Tetrahedral splitting Δt = (4/9) Δo, which is always smaller than pairing energy P—so electrons never force-pair in tetrahedral complexes.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write the d-orbital electronic configuration of a d⁵ metal ion in an octahedral field when: (i) Δo < P, (ii) Δo > P.',
              answer: '(i) High-spin weak field (Δo < P): t₂g³ eg² (5 unpaired e⁻).\n(ii) Low-spin strong field (Δo > P): t₂g⁵ eg⁰ (1 unpaired e⁻).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'In a coordination entity, the central metal ion configuration is t₂g³ eg¹. Is it high-spin or low-spin? Why are low-spin tetrahedral complexes not formed?',
                answer:
                  'High-spin complex (4th electron entered eg instead of pairing in t₂g, so Δo < P). Low-spin tetrahedral complexes are not formed because Δt = (4/9) Δo is always smaller than pairing energy P.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Explain why [Ti(H₂O)₆]³⁺ is purple in colour, while heating it to remove water makes it colourless.',
                answer:
                  'In [Ti(H₂O)₆]³⁺ (d¹), H₂O causes crystal-field splitting so d–d transition absorbs blue-green light (shows purple). Removing H₂O removes crystal-field splitting, so no d–d transition occurs → colourless.'
              }
            ]
          },
          {
            id: '5m-3-3',
            code: '3.3',
            title: 'IUPAC Naming & Isomerism (Ionisation, Linkage, Geometrical & Optical)',
            isBackup: true,
            simpleExplain:
              'Name the positive part first, then the negative part. Inside brackets, list ligands alphabetically, then the metal (add "-ate" ONLY if the bracket has a negative charge, e.g. Fe → ferrate) + Roman numeral oxidation state.',
            points: [
              'Common ligand names: NH₃ = ammine, H₂O = aqua, Cl⁻ = chlorido, CN⁻ = cyanido, C₂O₄²⁻ = oxalato (charge −2), NO₂⁻ = nitrito-N (charge −1), SO₄²⁻ = sulphato (charge −2).',
              'Ionisation isomerism (swapping a ligand inside with the counter-ion outside): Ionisation isomer of [Co(NH₃)₅(SO₄)]Cl is [Co(NH₃)₅Cl]SO₄ → Pentaamminechloridocobalt(III) sulphate.',
              'Linkage isomerism: Caused by an ambidentate ligand (two different donor atoms, like NO₂⁻ binding through N or O, or SCN⁻).',
              'Geometrical & Optical isomers of [Co(en)₂Cl₂]⁺: Forms cis (two Cl⁻ adjacent) and trans (two Cl⁻ opposite). ONLY the cis isomer is optically active (non-superimposable d and l mirror images); trans has a plane of symmetry so it is optically inactive.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write the IUPAC names of: (i) K₃[Fe(C₂O₄)₃], (ii) [Pt(NH₃)₂Cl(NO₂)].',
              answer:
                '(i) K₃ has +3 so bracket is −3; three oxalato = −6 ⇒ Fe is +3 (anionic → ferrate): Potassium trioxalatoferrate(III).\n(ii) Neutral complex, Cl⁻ (−1) + NO₂⁻ (−1) ⇒ Pt is +2; ligands alphabetically: Diamminechloridonitrito-N-platinum(II).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Draw the optical isomers of [Co(en)₂Cl₂]⁺. Which geometrical isomer of this complex is optically inactive and why?',
                answer:
                  'Draw the cis-[Co(en)₂Cl₂]⁺ pair as mirror images (d and l). The trans isomer is optically inactive because it has a plane of symmetry.'
              },
              {
                year: 'Sahodaya 2026',
                prompt: 'Write the IUPAC name of the ionisation isomer of [Co(NH₃)₅(SO₄)]Cl.',
                answer: 'Isomer is [Co(NH₃)₅Cl]SO₄ → Pentaamminechloridocobalt(III) sulphate.'
              }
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
            title: 'Transition Metal Reasoning (Variable OS, Colour, Catalysis, Alloys, Complexes)',
            isBackup: false,
            simpleExplain:
              'Almost every transition metal property comes from one root fact: small ionic size, incomplete d-subshells, and nearly equal energy of (n−1)d and ns orbitals.',
            points: [
              'Variable oxidation states: Very small energy gap between (n−1)d and ns electrons, so both participate in bonding.',
              'Coloured ions: Partially filled d-orbitals allow d–d electron jumps by absorbing visible light. Ions with empty d⁰ (Sc³⁺) or full d¹⁰ (Cu⁺, Zn²⁺) have NO d–d transition → colourless.',
              'Why Zn, Cd, Hg are NOT transition elements: They have completely full d¹⁰ shells in both their ground state and common +2 ionic state.',
              'Good catalysts: Variable oxidation states (form unstable intermediates) + large surface area to adsorb reactants.',
              'Complex & interstitial compounds: Small ionic size + high nuclear charge + vacant d-orbitals help form complexes; small atoms (H, C, N) trapped inside crystal lattice spaces (voids) form hard interstitial compounds.',
              'Alloy formation: Similar atomic radii allow atoms of one transition metal to easily replace another in the crystal lattice.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Give reasons: (i) Transition metals show variable oxidation states, (ii) Zn, Cd and Hg are not regarded as transition metals, (iii) Cu⁺ is colourless in aqueous solution.',
              answer:
                '(i) Small energy difference between (n−1)d and ns orbitals.\n(ii) They have full d¹⁰ configuration in both ground state and common +2 ionic state.\n(iii) Cu⁺ is 3d¹⁰ (no unpaired d-electrons for d–d transition).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Why do transition metals form a large number of complex compounds and interstitial compounds?',
                answer:
                  'Complexes: Small ionic size, high nuclear charge, and vacant d-orbitals to accept ligand lone pairs. Interstitial compounds: Small atoms (H, C, N) easily get trapped inside voids of their crystal lattices.'
              }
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
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'What is lanthanoid contraction? Why do Zr (4d) and Hf (5d) have almost identical atomic radii?',
              answer:
                'Steady decrease in atomic/ionic radii from La to Lu due to poor shielding by 4f electrons. Because 14 lanthanoids come just before Hf, lanthanoid contraction cancels the expected size increase down the group, making Zr ≈ Hf.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which is more basic: La(OH)₃ or Lu(OH)₃? Give reason.',
                answer: 'La(OH)₃ is more basic. Due to lanthanoid contraction, Lu³⁺ is smaller so Lu–OH bond is more covalent and releases OH⁻ less easily.'
              }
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
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Complete and balance: (i) MnO₄⁻ + C₂O₄²⁻ + H⁺ → ?  (ii) Cr₂O₇²⁻ + Fe²⁺ + H⁺ → ?',
              answer:
                '(i) 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O\n(ii) Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Complete the equation: 3MnO₄²⁻ + 4H⁺ → ?',
                answer: '3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O (disproportionation of manganate ion in acidic medium).'
              }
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
              'For any percentage completion problem, assume initial concentration [R]₀ = 100 and subtract % completed to get remaining [R]. Shortcuts: 75% complete = 2 half-lives; 87.5% = 3 half-lives.',
            equations: [
              'First-order rate constant: k = (2.303 / t) × log([R]₀ / [R])   |   Half-life: t₁/₂ = 0.693 / k',
              'For 99.9% completion: [R]₀ = 100, remaining [R] = 100 − 99.9 = 0.1',
              't₉₉.₉% = (2.303 / k) × log(100 / 0.1) = (2.303 / k) × log(1000) = (2.303 × 3) / k = 6.909 / k',
              'Ratio: t₉₉.₉% / t₁/₂ = (6.909 / k) ÷ (0.693 / k) = 10  ⇒  t₉₉.₉% = 10 × t₁/₂'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'A first-order reaction has a half-life of 20 minutes. Calculate the time required for 75% completion.',
              answer:
                '75% completion means 25% remains (two half-lives: 100% → 50% → 25%). So t₇₅% = 2 × 20 = 40 min.\n(Using formula: k = 0.693/20 = 0.03465 min⁻¹; t = (2.303/0.03465) log(100/25) = 40 min.)'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'A first-order reaction is 50% complete in 30 minutes. Calculate the time required for 90% completion.',
                answer:
                  'k = 0.693 / 30 = 0.0231 min⁻¹.\nt₉₀% = (2.303 / 0.0231) × log(100 / 10) = 99.7 min (≈ 100 min).'
              }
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
              'Use R = 8.314 J K⁻¹ mol⁻¹  (2.303 × R = 19.147; log 2 = 0.3010; log 4 = 0.6020)'
            ],
            points: [
              'Answer comes out in J mol⁻¹; divide by 1000 to write it cleanly in kJ mol⁻¹.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'The rate constant of a reaction doubles when temperature rises from 300 K to 310 K. Calculate Ea (R = 8.314 J K⁻¹ mol⁻¹, log 2 = 0.3010).',
              answer:
                '0.3010 = [Ea / 19.147] × [10 / (300 × 310)]\n⇒ Ea = 0.3010 × 19.147 × 9300 = 53,598 J/mol ≈ 53.6 kJ mol⁻¹.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'The rate of a reaction becomes four times when temperature changes from 293 K to 313 K. Calculate Ea (log 4 = 0.6020).',
                answer:
                  '0.6020 = (Ea / 19.147) × [20 / (293 × 313)] ⇒ Ea = 0.6020 × 19.147 × (91709 / 20) ≈ 52.86 kJ mol⁻¹.'
              }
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
              'Rearranged for solute mass: w₂ = (π × V × M₂) / (i × R × T)   (R = 0.082 L atm K⁻¹ mol⁻¹, V in L, T in K)'
            ],
            points: [
              'Isotonic solutions: Same osmotic pressure (0.9% w/v NaCl = normal saline matches blood fluid, so it is safe for IV injection).',
              'Hypertonic (saltier than 0.9% NaCl, e.g. 1.5% NaCl): Water flows OUT of RBCs → cells shrink (plasmolysis).',
              'Hypotonic (more dilute than blood/raisins, e.g. pure water): Water flows INTO cells/raisins → they swell (endosmosis).',
              'Reverse Osmosis (RO): Applying pressure GREATER than π pushes pure water out of salty water → used for desalination of sea water.',
              'Why π is best for finding molar mass of polymers/proteins: (1) Measured at room temperature so proteins don’t denature, (2) Gives a large measurable reading even for dilute solutions, (3) Uses molarity instead of molality.'
            ],
            sampleQuestion: {
              marks: '4M Case Sample',
              prompt: '(a) What happens when RBCs are placed in 1.5% NaCl solution? (b) Why is osmotic pressure preferred over ΔTb for determining molar mass of proteins? (c) Name the process used for desalination of sea water.',
              answer:
                '(a) 1.5% NaCl is hypertonic compared to 0.9% normal saline, so water moves out of RBCs and they shrink.\n(b) Measured at room temperature (proteins don’t denature) and gives measurable values even for dilute solutions.\n(c) Reverse osmosis.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Calculate the amount of CaCl₂ (i = 2.59, M = 111 g/mol) dissolved in 2.46 L of water such that its osmotic pressure is 0.70 atm at 27 °C (R = 0.082 L atm K⁻¹ mol⁻¹).',
                answer:
                  'T = 300 K. w₂ = (π × V × M₂) / (i × R × T) = (0.70 × 2.46 × 111) / (2.59 × 0.082 × 300) = 191.14 / 63.71 = 3.0 g.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'When raisins are kept in water, they swell. Name and explain the phenomenon.',
                answer: 'Endosmosis — water enters the raisin (higher solute concentration inside) from pure water (hypotonic outside) through its semipermeable skin.'
              }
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
              'Negative deviation (e.g. HNO₃ + water, or chloroform + acetone which form new H-bonds with each other): A–B attraction is stronger → vapour pressure is lower → forms maximum-boiling azeotrope.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why are aquatic species more comfortable in cold water than in warm water? Which type of azeotrope is formed by ethanol + water?',
              answer:
                'Cold water has lower KH, so more O₂ stays dissolved. Ethanol + water shows positive deviation from Raoult’s law and forms a minimum-boiling azeotrope.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'What type of deviation from Raoult’s law is shown by a mixture of chloroform and acetone? Give reason.',
                answer: 'Negative deviation — chloroform and acetone form new H-bonds with each other, making A–B attractions stronger and lowering vapour pressure.'
              }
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
              'Acidity order: p-nitrophenol > phenol > p-methoxyphenol > ethanol. Electron-withdrawing –NO₂ pulls charge away and increases acidity; electron-donating –CH₃ / –OCH₃ decreases acidity.'
            ],
            equations: [
              'Kolbe’s Reaction: Phenol + NaOH → Sodium phenoxide —(i. CO₂; ii. H⁺)→ Salicylic acid (2-hydroxybenzoic acid)',
              'Reimer–Tiemann Reaction: Phenol + CHCl₃ + aq. NaOH —(H⁺)→ Salicylaldehyde (2-hydroxybenzaldehyde)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Arrange ethanol, phenol, p-nitrophenol, and p-methoxyphenol in decreasing order of acidic strength and write Reimer–Tiemann reaction.',
              answer:
                'Order: p-nitrophenol > phenol > p-methoxyphenol > ethanol.\nReimer–Tiemann: Phenol + CHCl₃ + aq. NaOH —(H⁺)→ Salicylaldehyde.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Write the chemical equation involved in Kolbe’s reaction.',
                answer: 'Phenol + NaOH → C₆H₅ONa —(i. CO₂; ii. H⁺)→ 2-Hydroxybenzoic acid (Salicylic acid).'
              }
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
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Which set of reagents would you choose to prepare tert-butyl methyl ether by Williamson synthesis and why?',
              answer:
                'Use (CH₃)₃C–ONa (sodium tert-butoxide) + CH₃Br (1° halide). Using (CH₃)₃C–Br (3° halide) with CH₃ONa would cause elimination to give 2-methylpropene instead.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: '(i) Write products of: (CH₃)₃C–O–C₂H₅ + HI → ?  (ii) Write the equation to prepare ethoxybenzene by Williamson synthesis.',
                answer:
                  '(i) (CH₃)₃C–I + C₂H₅OH (3° carbocation forms via SN1, so 3° group gets iodine).\n(ii) C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr.'
              }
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
              'Why 3° alcohols resist oxidation: Oxidation requires removing a hydrogen from the carbon carrying the –OH group (α-H). Tertiary alcohols have NO α-hydrogen, so they do not oxidise.',
              'Effect of heating 3° alcohol over Cu at 573 K: Instead of oxidising, 3° alcohols undergo dehydration (lose H₂O) to form an alkene (e.g. tert-butyl alcohol → 2-methylpropene).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Name the reagent used to convert: (i) Butan-1-ol to Butanal, (ii) Butan-1-ol to Butanoic acid.',
              answer: '(i) PCC (or anhydrous CrO₃).  (ii) Alkaline KMnO₄ (or acidified K₂Cr₂O₇).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Why are tertiary alcohols resistant to oxidation? What product is formed when tert-butyl alcohol is heated over Cu at 573 K?',
                answer: 'They lack an α-hydrogen on the C–OH carbon. Over Cu at 573 K, they undergo dehydration to form an alkene (2-methylpropene).'
              }
            ]
          },
          {
            id: '4m-2-4',
            code: '2.4',
            title: 'Acid-Catalysed Dehydration Mechanism of Ethanol (443 K vs 413 K)',
            isBackup: true,
            simpleExplain:
              'Three simple steps at 443 K: (1) add H⁺ to –OH so water becomes a good leaving group, (2) water leaves to make a carbocation, (3) drop an H⁺ to form the C=C double bond.',
            equations: [
              'Step 1 (Protonation): CH₃–CH₂–OH + H⁺ ⇌ CH₃–CH₂–OH₂⁺',
              'Step 2 (Carbocation formation, slow): CH₃–CH₂–OH₂⁺ → CH₃–CH₂⁺ + H₂O',
              'Step 3 (Loss of proton): CH₃–CH₂⁺ → CH₂=CH₂ + H⁺'
            ],
            points: [
              'Temperature rule with conc. H₂SO₄: At 443 K ethanol forms Ethene (CH₂=CH₂); at 413 K (with excess ethanol) it forms Ethoxyethane (C₂H₅–O–C₂H₅).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the mechanism of acid-catalysed dehydration of ethanol to yield ethene at 443 K.',
              answer: 'Write the exact 3 steps above: Protonation → Carbocation formation (slow step) → Deprotonation to ethene.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'What product is formed when excess ethanol is heated with conc. H₂SO₄ at 413 K instead of 443 K?',
                answer: 'At 413 K, intermolecular dehydration gives Ethoxyethane (C₂H₅–O–C₂H₅); at 443 K it gives Ethene (CH₂=CH₂).'
              }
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
              'Globular proteins: Spherical/folded, soluble in water (insulin, albumins, and Haemoglobin — the oxygen-carrier protein in human blood).',
              'Effect of denaturation: Heat or pH change destroys 2° and 3° structures (biological activity is lost), while 1° structure (amino acid sequence) remains intact.',
              'DNA vs RNA: DNA has deoxyribose sugar, double strand, bases A, T, G, C. RNA has ribose sugar, single strand, bases A, U, G, C.',
              'Why DNA strands are complementary (not identical): Bases pair strictly by hydrogen bonds (A with T via 2 H-bonds; G with C via 3 H-bonds), so knowing one strand automatically fixes the opposite strand.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '(i) Differentiate fibrous and globular proteins (1 point + 1 example each). (ii) Which level of protein structure stays intact during denaturation?',
              answer:
                '(i) Fibrous = thread-like, insoluble (keratin); Globular = spherical, soluble (insulin/haemoglobin).\n(ii) Primary (1°) structure stays intact; 2° and 3° structures are destroyed.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Name the oxygen-carrier protein in the human body and its shape. Explain why the two strands of DNA are complementary, not identical.',
                answer:
                  'Haemoglobin (globular protein). DNA strands are complementary because H-bonding only pairs Adenine with Thymine (A=T) and Guanine with Cytosine (G≡C).'
              }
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
              'Check the Y-axis of the straight-line graph, or check the units of k to immediately spot the reaction order.',
            points: [
              'Zero order: Straight line for [R] vs t (slope = −k); units of k = mol L⁻¹ s⁻¹; t₁/₂ = [R]₀ / (2k).',
              'First order: Straight line for ln[R] vs t (slope = −k); units of k = s⁻¹; t₁/₂ = 0.693 / k (constant—independent of starting concentration).',
              'Second order: Units of k = L mol⁻¹ s⁻¹.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'For a reaction, a plot of ln[R] vs t is a straight line with slope −0.02 s⁻¹. Find the order and half-life.',
              answer: 'First-order reaction; k = −slope = 0.02 s⁻¹; t₁/₂ = 0.693 / 0.02 = 34.65 s.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Identify the order of reaction from rate constant units: (i) k = 2.3 × 10⁻⁵ L mol⁻¹ s⁻¹, (ii) k = 3 × 10⁻⁴ s⁻¹.',
                answer: '(i) Second order.  (ii) First order.'
              }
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
              'Remember w₂ is the solute mass (small number) and w₁ is the solvent mass (big number, in grams). For non-electrolytes like glucose, urea, or ethylene glycol, take i = 1. Pure water freezes at T°f = 273.15 K.',
            equations: [
              'ΔTb = Tb − T°b = i × Kb × (w₂ × 1000) / (M₂ × w₁)',
              'ΔTf = T°f − Tf = i × Kf × (w₂ × 1000) / (M₂ × w₁)',
              'Van’t Hoff factor: i = Normal molar mass / Observed (abnormal) molar mass'
            ],
            points: [
              'Complete dissociation (i > 1): Count total ions produced — e.g. NaCl → 2 ions (i = 2), K₂SO₄ → 2K⁺ + SO₄²⁻ = 3 ions (i = 3).',
              'Complete dimerisation / association (i < 1): 2 molecules join into 1 — e.g. Benzoic acid in benzene gives i = 0.5.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '45 g of ethylene glycol (M = 62 g/mol) is mixed with 600 g of water (Kf = 1.86 K kg/mol). Calculate the freezing point depression and freezing point of the solution.',
              answer:
                'ΔTf = 1.86 × (45 × 1000) / (62 × 600) = 2.25 K.\nFreezing point = 273.15 − 2.25 = 270.9 K.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: '1.5 g of a non-volatile solute dissolved in 90 g of benzene raised its boiling point from 353.23 K to 353.93 K (Kb = 2.52 K kg/mol). Calculate the molar mass of the solute.',
                answer:
                  'ΔTb = 353.93 − 353.23 = 0.70 K.\nM₂ = (2.52 × 1.5 × 1000) / (0.70 × 90) = 3780 / 63 = 60 g mol⁻¹.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'What is the Van’t Hoff factor (i) for K₂SO₄ assuming complete dissociation? What about benzoic acid completely dimerised in benzene?',
                answer: 'K₂SO₄ → 2K⁺ + SO₄²⁻ (3 ions) ⇒ i = 3. Benzoic acid dimer (2 molecules → 1) ⇒ i = 0.5.'
              }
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
              'If resistance R and cell constant G* are given first, find conductivity κ = G* / R. Then multiply κ by 1000 and divide by molarity M.',
            equations: [
              'κ = G* / R   (where cell constant G* = l / A = R × κ)',
              'Λm = (κ × 1000) / M   (units: S cm² mol⁻¹)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'The conductivity of 0.20 M KCl solution at 298 K is 0.0248 S cm⁻¹. Calculate its molar conductivity.',
              answer: 'Λm = (0.0248 × 1000) / 0.20 = 24.8 / 0.20 = 124 S cm² mol⁻¹.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Resistance of a conductivity cell filled with 0.1 M KCl is 100 Ω (cell constant = 1.29 cm⁻¹). Calculate conductivity κ and molar conductivity Λm.',
                answer: 'κ = G* / R = 1.29 / 100 = 0.0129 S cm⁻¹.\nΛm = (0.0129 × 1000) / 0.1 = 129 S cm² mol⁻¹.'
              }
            ]
          },
          {
            id: '3m-2-2',
            code: '2.2',
            title: 'Faraday’s Law Numerical',
            isBackup: true,
            simpleExplain:
              '1 Faraday (96500 C) equals 1 mole of electrons. For Cu²⁺ + 2e⁻ → Cu, n = 2; always convert time into seconds.',
            equations: [
              'Mass deposited: w = (Molar mass × I × t) / (n × 96500)   (t must be in seconds)',
              '1 mol MnO₄⁻ → Mn²⁺ needs 5 F  |  1 mol Cr₂O₇²⁻ → 2Cr³⁺ needs 6 F  |  1 mol Al³⁺ → Al needs 3 F'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'How much charge in Coulombs is required to reduce 1 mole of Cr₂O₇²⁻ to Cr³⁺?',
              answer: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O. Needs 6 F = 6 × 96500 = 579,000 C.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'A solution of CuSO₄ is electrolysed for 10 minutes with a current of 1.5 A. What mass of copper is deposited at the cathode? (Atomic mass of Cu = 63.5 g/mol)',
                answer: 't = 600 s, n = 2. w = (63.5 × 1.5 × 600) / (2 × 96500) = 57150 / 193000 = 0.296 g.'
              }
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
              'For a rate table, pick two runs where one reactant stays fixed and see how the rate reacts when the other doubles.',
            equations: [
              'General units of rate constant k for order n: (mol L⁻¹)¹⁻ⁿ s⁻¹   (so n=0 → mol L⁻¹ s⁻¹; n=1 → s⁻¹; n=2 → L mol⁻¹ s⁻¹; n=3 → L² mol⁻² s⁻¹)'
            ],
            points: [
              'If doubling [A] doubles the rate → order is 1; if rate becomes 4× → order is 2; if rate does not change → order is 0.',
              'Write Rate = k [A]ˣ [B]ʸ; Overall order = x + y. Plug any one row back in to find k.',
              'Straight-line downward plot of [R] vs t → Zero order, slope = −k, units of k = mol L⁻¹ s⁻¹.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'For A + B → Products: doubling [A] (keeping [B] fixed) doubles the rate; doubling [B] (keeping [A] fixed) makes the rate 4 times. Write the rate law, overall order, and units of k.',
              answer: 'Order in A = 1, order in B = 2. Rate = k [A]¹ [B]². Overall order = 3. Units of k = L² mol⁻² s⁻¹.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'A straight-line graph of Concentration [R] (Y-axis) vs Time t (X-axis) slopes downward. (i) Predict the order, (ii) What is the slope?, (iii) State units of k.',
                answer: '(i) Zero order.  (ii) Slope = −k.  (iii) Units of k = mol L⁻¹ s⁻¹.'
              }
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
              'Catalytic activity: Variable oxidation states (form intermediates) + large surface area for adsorption.',
              'Lanthanoid contraction: Poor shielding by 4f electrons causes radii to shrink from La to Lu, making 4d and 5d pairs like Zr and Hf almost identical in size.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why is the highest oxidation state of a transition metal usually exhibited in its oxide rather than its fluoride?',
              answer: 'Oxygen can form multiple bonds (pπ–dπ) with transition metals (e.g. Mn₂O₇ has +7), whereas fluorine can only form single bonds (MnF₄ has +4).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Account for: (i) Highest fluoride of Mn is MnF₄ whereas highest oxide is Mn₂O₇, (ii) Transition metals show catalytic properties.',
                answer:
                  '(i) Oxygen forms multiple bonds with Mn; fluorine forms only single bonds.\n(ii) Variable oxidation states (form intermediates) and large surface area.'
              }
            ]
          },
          {
            id: '3m-4-2',
            code: '4.2',
            title: 'KMnO₄ / K₂Cr₂O₇ Acidic Medium Ionic Equations',
            isBackup: false,
            simpleExplain:
              'Memorise these 5 balanced acidic-medium equations—they repeat verbatim in 2M/3M questions.',
            equations: [
              'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
              '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
              '2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O',
              'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O',
              '3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O   (disproportionation)'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write the balanced ionic equation for the reaction of acidified KMnO₄ with potassium iodide (I⁻).',
              answer: '2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Complete and balance: (i) Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → ?  (ii) 2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → ?',
                answer: '(i) 2Cr³⁺ + 6Fe³⁺ + 7H₂O.  (ii) 2Mn²⁺ + 10CO₂ + 8H₂O.'
              }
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
            title: 'SN1 vs SN2 Reactivity, Major Products & Why Haloarenes Resist SN',
            isBackup: false,
            simpleExplain:
              'SN1 prefers stable carbocations (3° or resonance-stabilised benzylic); SN2 prefers open 1° carbons. For major product questions, apply Markovnikov’s rule and remember phenolic –OH never reacts with HCl.',
            points: [
              'SN1: 2-step via carbocation, reactivity 3° > 2° > 1°, gives racemisation (50:50 mixture). More benzene rings attached to the carbocation = stronger resonance = faster SN1 (e.g. C₆H₅CH(Cl)C₆H₅ > C₆H₅CH₂Cl).',
              'SN2: 1-step backside attack, reactivity 1° > 2° > 3°, gives Walden inversion (umbrella flip).',
              'Why haloarenes (like chlorobenzene) resist nucleophilic substitution: (1) Resonance gives the C–Cl bond partial double-bond character, (2) sp² carbon holds Cl tighter, (3) Phenyl cation is unstable, (4) Electron-rich benzene ring repels nucleophiles.',
              'Major product rules: (1) HBr adds to unsymmetrical alkenes by Markovnikov’s rule (Br goes to the double-bonded carbon with FEWER hydrogens, e.g. 1-methylcyclohexene → 1-bromo-1-methylcyclohexane). (2) HCl/heat replaces an alcoholic –CH₂OH with –Cl, NEVER a phenolic –OH on the benzene ring.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Which compound in each pair reacts faster: (i) (CH₃)₃C–Br or CH₃CH₂Br in SN1? (ii) 1-Bromobutane or 2-Bromobutane in SN2? (iii) Why is chlorobenzene less reactive than chloroethane towards aq. NaOH?',
              answer:
                '(i) (CH₃)₃C–Br (forms stable 3° carbocation).\n(ii) 1-Bromobutane (1° halide has less steric hindrance).\n(iii) Partial double-bond character of C–Cl due to resonance + sp² carbon.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Out of C₆H₅CH₂Cl and C₆H₅CH(Cl)C₆H₅, which is more easily hydrolysed by aq. KOH (SN1) and why?',
                answer: 'C₆H₅CH(Cl)C₆H₅ — it forms a carbocation stabilised by resonance with TWO benzene rings (more stable than benzyl cation).'
              },
              {
                year: 'Sahodaya 2026',
                prompt: 'Draw major monohalo product: (i) 1-Methylcyclohexene + HBr → ?  (ii) p-HOCH₂–C₆H₄–OH + HCl (heat) → ?',
                answer:
                  '(i) 1-Bromo-1-methylcyclohexane (Markovnikov addition).\n(ii) p-ClCH₂–C₆H₄–OH (HCl replaces benzylic –CH₂OH, NOT phenolic –OH).'
              }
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
              'Finkelstein: R–Cl/Br + NaI —(dry acetone)→ R–I + NaX',
              'Swarts: R–Cl/Br + AgF (or Hg₂F₂) → R–F + AgX',
              'Wurtz–Fittig: C₆H₅–X + R–X + 2Na —(dry ether)→ C₆H₅–R + 2NaX',
              'Sandmeyer: C₆H₅N₂⁺Cl⁻ + Cu₂Cl₂/HCl → C₆H₅Cl + N₂   (or CuCN/KCN → C₆H₅CN)'
            ],
            points: [
              'Why dry acetone is used in Finkelstein reaction: NaCl / NaBr is insoluble in dry acetone and precipitates out, pushing the reaction forward (Le Chatelier’s principle) for high yield of R–I.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write equations for: (i) Swarts reaction to make ethyl fluoride, (ii) Wurtz–Fittig reaction to make toluene.',
              answer:
                '(i) CH₃CH₂Br + AgF → CH₃CH₂F + AgBr.\n(ii) C₆H₅Br + CH₃Br + 2Na —(dry ether)→ C₆H₅CH₃ + 2NaBr.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Why is dry acetone used as a solvent in Finkelstein reaction?',
                answer: 'NaCl / NaBr precipitates out in dry acetone, shifting equilibrium forward (Le Chatelier’s principle) to give high yield of R–I.'
              }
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
            title: 'Basicity Order of Amines (Gas vs Aqueous: 213 & 231) & pKb Rule',
            isBackup: false,
            simpleExplain:
              'Remember: Stronger base = LOWER pKb; Weaker base = HIGHER pKb. In gas phase only +I matters; in water, +I, solvation, and crowding combine to give 213 and 231.',
            points: [
              'Gas phase (pure +I effect): 3° > 2° > 1° > NH₃.',
              'Aqueous Methylamines (213): (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.',
              'Aqueous Ethylamines (231): (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.',
              'Why Aniline is weaker (higher pKb) than NH₃ and methylamine: The lone pair on nitrogen spreads into the benzene ring by resonance, making it less available to accept H⁺ (while –CH₃ pushes electrons onto N via +I).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Arrange in increasing order of basic strength in aqueous solution: C₆H₅NH₂, C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N.',
              answer: 'C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₃N < (C₂H₅)₂NH  (Aniline weakest; ethylamines follow 231 order).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Why is pKb of aniline higher than that of methylamine?',
                answer: 'Higher pKb means weaker base. In aniline, the nitrogen lone pair is delocalised into the benzene ring by resonance, whereas in methylamine the +I effect of –CH₃ increases electron density on N.'
              }
            ]
          },
          {
            id: '3m-6-2',
            code: '6.2',
            title: 'Diazonium Salt Conversions + Gabriel, Hoffmann, Acetylation & Carbylamine',
            isBackup: false,
            simpleExplain:
              'Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻) lets you swap –N₂⁺Cl⁻ for almost any group in one step. Also remember acetylation protects –NH₂ to give acetanilide.',
            equations: [
              'C₆H₅N₂⁺Cl⁻ —(Cu₂Cl₂/HCl)→ Chlorobenzene  |  —(H₃PO₂ + H₂O)→ Benzene  |  —(CuCN/KCN)→ Benzonitrile',
              'C₆H₅N₂⁺Cl⁻ —(warm H₂O)→ Phenol  |  —(HBF₄, heat)→ Fluorobenzene  |  —(Phenol/OH⁻)→ p-Hydroxyazobenzene (orange dye)',
              'Gabriel Phthalimide: Phthalimide + KOH + R–X + aq. NaOH → pure 1° aliphatic amine (cannot make aniline because aryl halides don’t undergo SN2)',
              'Hoffmann Bromamide: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O  (product has 1 carbon LESS)',
              'Acetylation of Aniline: C₆H₅NH₂ + (CH₃CO)₂O —(pyridine)→ C₆H₅NHCOCH₃ (Acetanilide) + CH₃COOH',
              'Carbylamine Test (1° amines only): R–NH₂ + CHCl₃ + 3KOH (heat) → R–NC (foul smell) + 3KCl + 3H₂O'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Why cannot aromatic primary amines (like aniline) be prepared by Gabriel phthalimide synthesis? Write the Hoffmann bromamide reaction for benzamide.',
              answer:
                'Aryl halides do not undergo nucleophilic substitution (SN2) with the phthalimide anion.\nHoffmann: C₆H₅CONH₂ + Br₂ + 4NaOH → C₆H₅NH₂ (aniline) + Na₂CO₃ + 2NaBr + 2H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'How will you obtain the following from benzenediazonium chloride: (a) Chlorobenzene, (b) Benzene, (c) Benzonitrile?',
                answer: '(a) Cu₂Cl₂ / HCl (Sandmeyer).  (b) H₃PO₂ + H₂O (or CH₃CH₂OH).  (c) CuCN / KCN.'
              },
              {
                year: 'Sahodaya 2026',
                prompt: 'Identify A and B: C₆H₅CONH₂ —(Br₂/NaOH)→ A —((CH₃CO)₂O/pyridine)→ B.',
                answer: 'A = Aniline (C₆H₅NH₂, via Hoffmann bromamide), B = Acetanilide (C₆H₅NHCOCH₃, via acetylation).'
              }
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
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the reactions of D-glucose with: (i) HI (heat), (ii) Br₂ water, (iii) Acetic anhydride. What does each prove?',
              answer:
                '(i) Gives n-hexane → 6 carbons in straight chain.\n(ii) Gives gluconic acid → presence of –CHO aldehyde group.\n(iii) Gives glucose pentaacetate → five –OH groups on different carbons.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: '(i) Give one structural difference between amylose and amylopectin. (ii) Name the vitamins whose deficiency causes: (a) Increased blood clotting time, (b) Convulsions.',
                answer:
                  '(i) Amylose is unbranched (C1–C4 only, water-soluble); Amylopectin is branched (C1–C4 and C1–C6, water-insoluble).\n(ii) (a) Vitamin K, (b) Vitamin B₆.'
              }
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
            title: 'Order vs Molecularity, Pseudo-First-Order & Units of k',
            isBackup: false,
            simpleExplain:
              'Order is found in the lab by experiment; molecularity is simply counting colliding molecules in a single-step reaction.',
            points: [
              'Order: Experimental sum of powers in the rate law; can be 0, fraction, or integer; applies to both elementary and complex reactions.',
              'Molecularity: Theoretical number of reacting species colliding in an elementary step; always a positive integer (1, 2, 3); has NO meaning for complex reactions.',
              'Pseudo-first-order reaction: A higher-order reaction that behaves like first order because one reactant is present in large excess (e.g. acid hydrolysis of ethyl acetate, or inversion of cane sugar).',
              'Units of k: Zero order = mol L⁻¹ s⁻¹  |  First order = s⁻¹  |  Second order = L mol⁻¹ s⁻¹.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'What is a pseudo-first-order reaction? Give one example.',
              answer: 'A higher-order reaction that behaves like a first-order reaction because one reactant is in large excess — e.g. acid hydrolysis of ethyl acetate (or inversion of cane sugar).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Write two differences between order of reaction and molecularity of reaction.',
                answer:
                  '(1) Order is experimental and can be zero/fractional; molecularity is theoretical and only a positive whole number.\n(2) Order applies to both elementary and complex reactions; molecularity applies only to elementary reactions.'
              }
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
              'Ti³⁺ (Z=22, 3d¹, n = 1) → 1.73 BM   |   V³⁺ (Z=23, 3d², n = 2) → 2.83 BM',
              'Cr³⁺ (Z=24, 3d³, n = 3) → 3.87 BM (MOST STABLE in aqueous solution due to half-filled t₂g³ level!)',
              'Mn³⁺ (Z=25, 3d⁴, n = 4) → 4.90 BM   |   Mn²⁺ (3d⁵, n = 5) → 5.92 BM',
              'Fe²⁺ (Z=26, 3d⁶, n = 4) → 4.90 BM   |   Co²⁺ (Z=27, 3d⁷, n = 3) → 3.87 BM   |   Cu²⁺ (Z=29, 3d⁹, n = 1) → 1.73 BM'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Calculate the spin-only magnetic moment of M²⁺(aq) ion if its atomic number is 27.',
              answer: 'Z = 27 is Co ([Ar] 3d⁷ 4s²). Co²⁺ is 3d⁷ → 3 unpaired electrons (n = 3). μ = √(3 × 5) = √15 = 3.87 BM.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Calculate the number of unpaired electrons in Mn³⁺, Cr³⁺, V³⁺ and Ti³⁺. Which one is most stable in aqueous solution?',
                answer: 'Unpaired electrons: Mn³⁺ = 4, Cr³⁺ = 3, V³⁺ = 2, Ti³⁺ = 1. Cr³⁺ is most stable in aqueous solution due to half-filled t₂g³ configuration.'
              }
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
              'Keep these 5 mini-tools in mind: HBr/peroxide puts Br on C-1; AgF swaps Br→F; SOCl₂ swaps –OH→–Cl; alc. KCN adds 1 carbon as –CN; Na/dry ether (Wurtz) doubles the carbon chain.',
            equations: [
              'Propene → 1-bromopropane: CH₃–CH=CH₂ + HBr —(peroxide)→ CH₃–CH₂–CH₂Br',
              'Propene → 1-fluoropropane: CH₃–CH=CH₂ —(HBr/peroxide)→ CH₃–CH₂–CH₂Br —(AgF, Swarts)→ CH₃–CH₂–CH₂F',
              'Chlorobenzene → 2-chlorotoluene: C₆H₅Cl + CH₃Cl —(anhyd. AlCl₃, Friedel–Crafts)→ 2-chlorotoluene (+ 4-chlorotoluene)',
              'Step-up by 1 carbon (nitrile): R–OH —(SOCl₂)→ R–Cl —(alc. KCN)→ R–CN',
              'Double carbon chain (Wurtz): 2 R–Br + 2Na —(dry ether)→ R–R + 2NaBr'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Convert: (i) Ethanol to Propanenitrile, (ii) Bromoethane to Butane.',
              answer:
                '(i) CH₃CH₂OH —(SOCl₂)→ CH₃CH₂Cl —(alc. KCN)→ CH₃CH₂CN (propanenitrile).\n(ii) 2 CH₃CH₂Br + 2Na —(dry ether, Wurtz)→ CH₃CH₂CH₂CH₃ (butane).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'How do you convert: (i) Prop-1-ene to 1-fluoropropane, (ii) Chlorobenzene to 2-chlorotoluene?',
                answer:
                  '(i) Prop-1-ene —(HBr/peroxide)→ 1-bromopropane —(AgF, Swarts)→ 1-fluoropropane.\n(ii) Chlorobenzene + CH₃Cl —(anhyd. AlCl₃, Friedel–Crafts)→ 2-chlorotoluene (+ 4-chlorotoluene).'
              }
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
            title: 'Friedel–Crafts Failure, Solubility of Aniline & Hinsberg Test',
            isBackup: false,
            simpleExplain:
              'Aniline is a base and AlCl₃ is an acid—they immediately neutralise each other before Friedel–Crafts can even start. And aniline’s bulky water-repelling benzene ring makes it insoluble in water.',
            points: [
              'Friedel–Crafts failure: Aniline reacts with Lewis acid catalyst AlCl₃ to form a salt (C₆H₅NH₂⁺–AlCl₃⁻). The positive charge on nitrogen strongly deactivates the benzene ring, stopping further substitution.',
              'Water solubility: Ethylamine easily forms hydrogen bonds with water (soluble), whereas in aniline the large hydrophobic (water-repelling) phenyl ring prevents H-bonding (insoluble).',
              'Hinsberg Test (using benzenesulphonyl chloride, C₆H₅SO₂Cl):',
              '• 1° Amine (e.g. ethylamine) → Forms sulphonamide that DISSOLVES in KOH (still has an acidic N–H proton).',
              '• 2° Amine (e.g. diethylamine) → Forms sulphonamide that is INSOLUBLE in KOH (no N–H proton left).',
              '• 3° Amine (e.g. triethylamine) → Does NOT react with Hinsberg reagent.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'How will you distinguish between ethylamine (1°), diethylamine (2°), and triethylamine (3°) using Hinsberg reagent?',
              answer:
                'Add C₆H₅SO₂Cl: Ethylamine gives precipitate soluble in KOH; Diethylamine gives precipitate insoluble in KOH; Triethylamine gives no reaction.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Give reasons: (i) Aniline does not undergo Friedel–Crafts reaction, (ii) Ethylamine is soluble in water whereas aniline is not.',
                answer:
                  '(i) Aniline forms a salt with Lewis acid AlCl₃, creating a positively charged deactivating group on the ring.\n(ii) Ethylamine forms H-bonds with water; in aniline the large hydrophobic phenyl group blocks H-bonding.'
              }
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
              'Why Vitamin C cannot be stored in our body: Vitamin C is water-soluble, so excess amounts are quickly excreted through urine and must be supplied regularly in the diet. (Exception among water-soluble B-vitamins: Vitamin B₁₂ IS stored in the liver!)',
              'Why glucose doesn’t give Schiff’s test, NaHSO₃, or 2,4-DNP test: Even though glucose has an aldehyde group, in solution it stays locked inside a cyclic hemiacetal ring (pyranose form), so no free –CHO group is available for these tests.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Despite having an aldehyde group, glucose does not react with NaHSO₃ or Schiff’s reagent. Why? Why must Vitamin C be supplied regularly in our diet?',
              answer:
                'Glucose exists mainly as a cyclic hemiacetal (pyranose) ring with no free –CHO group. Vitamin C is water-soluble and excreted in urine, so it cannot be stored in the body.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which water-soluble vitamin IS stored in our body (liver)?',
                answer: 'Vitamin B₁₂ (exception among water-soluble B-complex vitamins).'
              }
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
