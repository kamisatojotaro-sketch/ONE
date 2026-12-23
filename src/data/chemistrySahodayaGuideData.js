// ============================================================================
// CLASS 12 CHEMISTRY (043) — NON-D SAHODAYA HIGH-YIELD EXAM GUIDE
// ============================================================================
// Designed around UNIVERSAL PROBLEM-SOLVING PLAYBOOKS:
// Studying the method, decision rules, and general equations inside any item
// equips the student to solve ANY variation or twist of that question type—
// not just one memorised example.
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
            title: 'Identify ANY A, B, C, D Organic Word Problem',
            isBackup: false,
            simpleExplain:
              'Never memorise just one A→D problem. Every CBSE/Sahodaya A→D puzzle uses the SAME 4-step decoder below—apply these steps to ANY molecular formula and reagent chain:',
            howToSolve: [
              'Step 1 — Check the Formula (Ring vs Open Chain): If C and H numbers are close (like C₇H₆O, C₈H₈O, C₉H₁₀O), it almost certainly has a benzene ring (C₆H₅– uses 6 carbons; subtract 6 to see the side-chain). If H ≈ 2×C (like C₃H₆O, C₄H₈O, C₅H₁₀O), it is an open-chain (aliphatic) compound.',
              'Step 2 — Lock the Functional Group from Test Clues: 2,4-DNP orange-red ppt = carbonyl (aldehyde OR ketone) → Tollens’ (+) = aldehyde, Tollens’ (−) = ketone; Fehling’s (+) = aliphatic aldehyde ONLY; Iodoform (I₂ + NaOH, yellow ppt) = has CH₃–CO– or CH₃–CH(OH)–; NaHCO₃ fizz = –COOH; fruity smell = Ester.',
              'Step 3 — Trace Every Reagent Step (Forward or Backward): Work backward from known products! Hot KMnO₄/chromic acid turns ANY alkylbenzene side-chain into –COOH; LiAlH₄ reduces acid/ester to 1° alcohol; NaBH₄ reduces ONLY aldehyde/ketone; Zn–Hg/HCl or NH₂NH₂/KOH turns >C=O into >CH₂; O₃/Zn–H₂O splits C=C into two C=O fragments.',
              'Step 4 — Verify All Clues & Carbon Count: Check that your structure’s carbon count matches the formula AND obeys every test (e.g., Aldol needs α-H; Cannizzaro needs NO α-H).'
            ],
            points: [
              'Base Reactions: dil. NaOH (Aldol) → MUST have α-H on carbon next to C=O. conc. NaOH (Cannizzaro) → MUST have NO α-H (HCHO, C₆H₅CHO, (CH₃)₃C–CHO) and gives 1 alcohol + 1 carboxylate salt.',
              'Oxidation Ladder: 1° Alcohol —(PCC)→ Aldehyde; 1° Alcohol or Aldehyde —(KMnO₄ / K₂Cr₂O₇)→ Carboxylic Acid; 2° Alcohol —(CrO₃)→ Ketone; ANY benzene side-chain (–CH₃, –C₂H₅, –COCH₃) —(hot KMnO₄ or chromic acid)→ Benzoic acid (C₆H₅COOH).',
              'Alcohol ↔ Acid ↔ Ester Loop: 1° Alcohol —(alk. KMnO₄)→ Acid —(LiAlH₄)→ 1° Alcohol; Acid + Alcohol + conc. H₂SO₄ (heat) → Ester (fruity smell).',
              'Side-Chain Benzaldehyde Route: Alkylbenzene (e.g. Toluene) + CrO₃ / (CH₃CO)₂O → Gem-diacetate (Benzylidene diacetate) —(H₃O⁺)→ Benzaldehyde (C₆H₅CHO).',
              'Chain-Length Clues: Soda-lime (NaOH + CaO, heat) removes –CO₂ (1 carbon LESS); KCN / HCN adds 1 carbon (–CN hydrolyses to –COOH); PCl₅ / SOCl₂ turns –OH or –COOH into –Cl / –COCl.'
            ],
            equations: [
              'General Iodoform: R–CO–CH₃ + 3I₂ + 4NaOH → CHI₃ (yellow ppt) + R–COONa + 3NaI + 3H₂O',
              'General Esterification: R–COOH + R′–OH —(conc. H₂SO₄, heat)→ R–COOR′ (fruity smell) + H₂O',
              'General Cannizzaro (no α-H): 2 Ar–CHO + conc. NaOH → Ar–CH₂OH + Ar–COONa',
              'General Ozonolysis: R₂C=CR′₂ —(1. O₃; 2. Zn/H₂O)→ R₂C=O + O=CR′₂'
            ],
            sampleQuestion: {
              marks: '5M Sample',
              prompt:
                'An organic compound A (C₈H₈O) forms an orange-red ppt with 2,4-DNP and gives a yellow ppt with I₂ + NaOH, but does NOT reduce Tollens’ reagent. On drastic oxidation with chromic acid it gives benzoic acid (B). Identify A and B and write the iodoform reaction.',
              answer:
                '• Step 1 (Formula): C₈H₈O has C ≈ H → benzene ring (6C) + 2 carbons left.\n• Step 2 (Tests): 2,4-DNP (+) + Tollens’ (−) → Ketone. Iodoform (+) → CH₃–CO– group.\n• Step 3 (Oxidation): Gives benzoic acid (B = C₆H₅COOH) → monosubstituted ring.\n• Step 4 (Structure): C₆H₅– + –COCH₃ = C₈H₈O → A is Acetophenone (C₆H₅COCH₃).\n• Reaction: C₆H₅COCH₃ + 3I₂ + 4NaOH → CHI₃ (yellow ppt) + C₆H₅COONa + 3NaI + 3H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt:
                  'Compound A is prepared by oxidation of B with alkaline KMnO₄. Reduction of A with LiAlH₄ gives back B. Heating A with B in presence of conc. H₂SO₄ gives a fruity-smelling compound C. Name the families of A, B and C.',
                answer: 'Using the Alcohol ↔ Acid ↔ Ester loop: A = Carboxylic acid, B = Primary alcohol, C = Ester.'
              },
              {
                year: 'CBSE 2023',
                prompt:
                  'Identify A, B, C and D: Toluene + CrO₃/(CH₃CO)₂O → A —(H₃O⁺)→ B —(conc. NaOH)→ C + C₆H₅COONa; Toluene —(1. KMnO₄/KOH, 2. H⁺)→ D.',
                answer:
                  'A = Benzylidene diacetate [C₆H₅CH(OCOCH₃)₂], B = Benzaldehyde (C₆H₅CHO), C = Benzyl alcohol (C₆H₅CH₂OH, via Cannizzaro), D = Benzoic acid (C₆H₅COOH).'
              },
              {
                year: 'CBSE 2024',
                prompt:
                  'Compound A (C₅H₁₀O) gives 2,4-DNP test, does NOT reduce Tollens’, gives positive iodoform test, and on Zn–Hg/HCl reduction gives n-pentane. Identify A.',
                answer:
                  'C₅H₁₀O (H = 2C) → open chain. 2,4-DNP (+) + Tollens’ (−) → 5-carbon ketone. Zn–Hg/HCl gives straight-chain n-pentane (unbranched). Iodoform (+) → CH₃–CO– at C-2 → A is Pentan-2-one (CH₃COCH₂CH₂CH₃).'
              }
            ]
          },
          {
            id: '5m-1-2',
            code: '1.2',
            title: 'Master Name Reactions & Selective Reagents (Complete ANY Reaction)',
            isBackup: false,
            simpleExplain:
              'Organise name reactions by WHAT JOB THEY DO instead of memorising randomly. Then any "Write equation" or "Complete the reaction" prompt becomes an instant match:',
            howToSolve: [
              'Making an Aldehyde (–CHO): From acid chloride → Rosenmund (H₂/Pd–BaSO₄); from nitrile (–CN) → Stephen (SnCl₂/HCl, H₃O⁺) or DIBAL-H; from toluene → Etard (CrO₂Cl₂/CS₂) or CrO₃/(CH₃CO)₂O; from benzene → Gattermann–Koch (CO + HCl / anhyd. AlCl₃).',
              'Wiping Out C=O Completely (>C=O → >CH₂): Use Clemmensen (Zn–Hg/conc. HCl — acid medium) or Wolff–Kishner (NH₂NH₂ + KOH/glycol — base medium, use this if molecule has acid-sensitive –OH/double bonds).',
              'Joining Two Carbonyls or Disproportionation: Has α-H + dil. NaOH → Aldol (β-hydroxy carbonyl → α,β-unsaturated on heating); NO α-H + conc. NaOH → Cannizzaro (alcohol + salt).',
              'Selective Reduction / Oxidation Traps: NaBH₄ reduces ONLY aldehydes/ketones (never touches esters/acids); LiAlH₄ reduces ALMOST EVERYTHING (acids, esters, aldehydes, ketones); CrO₃ oxidises 2° alcohol → ketone cleanly; HVZ (X₂/red P) swaps ONLY the α-H of a carboxylic acid.'
            ],
            equations: [
              'Aldol (any carbonyl with α-H): 2 R–CH₂–CHO —(dil. NaOH)→ β-hydroxy aldehyde —(heat, −H₂O)→ α,β-unsaturated aldehyde',
              'Cannizzaro (any aldehyde with NO α-H): 2 R–CHO + conc. NaOH → R–CH₂OH + R–COONa',
              'Clemmensen: >C=O —(Zn–Hg / conc. HCl)→ >CH₂ + H₂O   |   Wolff–Kishner: >C=O —(NH₂NH₂; KOH/glycol, heat)→ >CH₂ + N₂ + H₂O',
              'Rosenmund: R–COCl + H₂ —(Pd–BaSO₄)→ R–CHO + HCl   |   Stephen: R–CN —(SnCl₂/HCl; H₃O⁺)→ R–CHO',
              'Etard: Ar–CH₃ —(i. CrO₂Cl₂ / CS₂; ii. H₃O⁺)→ Ar–CHO   |   Gattermann–Koch: C₆H₆ —(CO, HCl / anhyd. AlCl₃)→ C₆H₅CHO',
              'HVZ (any acid with α-H): R–CH₂–COOH —(i. X₂ / red P; ii. H₂O)→ R–CH(X)–COOH   (X = Cl, Br)',
              'Selective NaBH₄: R–CO–CH₂–COOR′ —(i. NaBH₄; ii. H⁺)→ R–CH(OH)–CH₂–COOR′   (ester untouched!)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write chemical equations for: (i) Rosenmund reduction of benzoyl chloride, (ii) Aldol condensation of ethanal, (iii) HVZ reaction of propanoic acid.',
              answer:
                '(i) C₆H₅COCl + H₂ —(Pd/BaSO₄)→ C₆H₅CHO + HCl\n(ii) 2 CH₃CHO —(dil. NaOH, heat)→ CH₃–CH=CH–CHO + H₂O\n(iii) CH₃CH₂COOH —(i. Cl₂ / red P; ii. H₂O)→ CH₃–CH(Cl)–COOH (2-chloropropanoic acid).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Write equations for: (i) Wolff–Kishner reduction of propanone, (ii) Etard reaction, (iii) Cannizzaro reaction of benzaldehyde.',
                answer:
                  '(i) CH₃COCH₃ —(NH₂NH₂ / KOH, glycol, heat)→ CH₃CH₂CH₃ + N₂ + H₂O\n(ii) C₆H₅CH₃ —(CrO₂Cl₂/CS₂, then H₃O⁺)→ C₆H₅CHO\n(iii) 2 C₆H₅CHO + conc. NaOH → C₆H₅CH₂OH + C₆H₅COONa.'
              },
              {
                year: 'Sahodaya 2026',
                prompt: 'Complete: (i) CH₃COCH₂COOC₂H₅ —(i. NaBH₄; ii. H⁺)→ ?  (ii) Cyclohexanol —(CrO₃)→ ?',
                answer:
                  '(i) NaBH₄ reduces only the ketone (leaves ester untouched) → CH₃CH(OH)CH₂COOC₂H₅.\n(ii) CrO₃ oxidises 2° alcohol → Cyclohexanone.'
              }
            ]
          },
          {
            id: '5m-1-3',
            code: '1.3',
            title: 'Chemical Distinction Tests (Distinguish ANY Two Organic Compounds)',
            isBackup: false,
            simpleExplain:
              'Never panic when given an unfamiliar pair to distinguish—just run the two compounds down this 5-test decision ladder until ONE says YES and the other says NO:',
            howToSolve: [
              '1. Is one a Carboxylic Acid (–COOH) and the other a Phenol / Alcohol / Aldehyde? → Use aq. NaHCO₃ (ONLY –COOH gives brisk CO₂ fizz).',
              '2. Is one a Phenol (Ar–OH) and the other an Alcohol (R–OH)? → Use Neutral FeCl₃ (Phenol gives violet/purple colour; alcohol does not) or Br₂ water (Phenol gives white ppt of 2,4,6-tribromophenol).',
              '3. Is one an Aldehyde (–CHO) and the other a Ketone (>C=O)? → Use Tollens’ reagent (ANY aldehyde gives silver mirror; ketone gives NO reaction).',
              '4. Is one an Aliphatic Aldehyde and the other an Aromatic Aldehyde (benzaldehyde)? → Use Fehling’s solution (Aliphatic aldehyde gives reddish-brown Cu₂O ppt; benzaldehyde does NOT).',
              '5. Do both belong to the SAME family (e.g. ethanal vs propanal, pentan-2-one vs pentan-3-one, ethanol vs propan-1-ol)? → Check for a CH₃–CO– or CH₃–CH(OH)– end and use the Iodoform test (I₂ + NaOH → yellow ppt of CHI₃)!'
            ],
            points: [
              'Always state BOTH sides in your exam answer: what happens with Compound A (e.g. silver mirror / yellow ppt / CO₂ effervescence) AND "No reaction" with Compound B.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Give one chemical test to distinguish between: (i) Propanal and Propanone, (ii) Benzaldehyde and Acetophenone.',
              answer:
                '(i) Tollens’ test: Propanal gives a silver mirror; Propanone gives no reaction.\n(ii) Iodoform test (I₂ + NaOH): Acetophenone (has CH₃CO–) gives yellow ppt of CHI₃; Benzaldehyde does not (or Tollens’ test: Benzaldehyde gives silver mirror).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Distinguish chemically between: (a) Phenol and Benzoic acid, (b) Pentan-2-one and Pentan-3-one.',
                answer:
                  '(a) Aq. NaHCO₃: Benzoic acid gives brisk CO₂ effervescence; Phenol gives no reaction.\n(b) Iodoform test (I₂ + NaOH): Pentan-2-one (has CH₃CO–) gives yellow ppt of CHI₃; Pentan-3-one does not.'
              },
              {
                year: 'CBSE 2020',
                prompt: 'Distinguish between: (a) Ethanal and Propanal, (b) Propanal and Benzaldehyde.',
                answer:
                  '(a) Iodoform test: Ethanal gives yellow ppt; Propanal does not.\n(b) Fehling’s test: Propanal (aliphatic aldehyde) gives reddish-brown ppt; Benzaldehyde (aromatic) does not.'
              }
            ]
          },
          {
            id: '5m-1-4',
            code: '1.4',
            title: 'Acidity Order, pKa, Ring Directing & Boiling Point Rules',
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Account for: (i) Chloroacetic acid has lower pKa than acetic acid, (ii) Benzoic acid is meta-directing, (iii) Carboxylic acids have higher BP than alcohols of similar mass.',
            answerLabel: 'Answer (4 Key Rules — Match 1 Point per Reason)',
            answerPoints: [
              '==Electron-Withdrawing Groups (EWG: –NO₂ > –CN > –F > –Cl > –Br > –I)== pull negative charge away via ==−I effect==, ==stabilising the carboxylate ion (–COO⁻)== → ==stronger acid (lower pKa)==. ==Electron-Donating Groups (–CH₃, –OCH₃)== push electrons (+I) → ==weaker acid (higher pKa)==.',
              '==Number & Distance rule==: More EWG atoms (Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH) AND closer to –COOH (==α-position > β-position==) produce a stronger ==−I effect== and lower pKa.',
              '==Aromatic Meta-Directing==: The ==–COOH group== withdraws electron density from ==ortho and para positions (−R effect)==, deactivating the ring and leaving the ==meta position== relatively electron-rich for electrophilic substitution.',
              '==Boiling Point Order==: ==Carboxylic acids > Alcohols > Aldehydes/Ketones > Alkanes== of comparable mass, because carboxylic acids form strong ==intermolecular H-bonded dimers==.'
            ],
            points: [
              'Trap check: "==Stronger acid==" = "==higher Ka==" = "==lower pKa==". Always verify increasing vs decreasing order!'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Arrange in increasing order of acidic strength with reason: CH₃COOH, ClCH₂COOH, FCH₂COOH, Cl₂CHCOOH.',
              answer:
                '==CH₃COOH < ClCH₂COOH < FCH₂COOH < Cl₂CHCOOH==. More electronegative F pulls harder than one Cl (==−I effect==), and two Cl atoms exert a stronger combined −I effect, best stabilising the ==carboxylate ion==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Account for: (i) Chloroacetic acid has lower pKa than acetic acid, (ii) Electrophilic substitution in benzoic acid takes place at meta position, (iii) Carboxylic acids have higher BP than alcohols of similar mass.',
                answer:
                  '(i) ==−I effect of Cl== stabilises ClCH₂COO⁻ (stronger acid = lower pKa).\n(ii) ==−R effect of –COOH== withdraws electrons from ortho & para, directing to ==meta==.\n(iii) Strong ==intermolecular H-bonding (dimers)== in carboxylic acids.'
              }
            ]
          },
          {
            id: '5m-1-5',
            code: '1.5',
            title: 'Nucleophilic Addition Reactivity: Aldehydes vs Ketones',
            marksTag: '2 Marks • Differentiate',
            isBackup: true,
            askedAs:
              'Why are aldehydes more reactive than ketones towards nucleophilic addition? Why is benzaldehyde less reactive than propanal?',
            comparisonTable: {
              headers: ['Aspect', 'Aldehydes (R–CHO)', 'Ketones (R–CO–R)'],
              rows: [
                ['Steric hindrance', 'Only ==one alkyl group== → ==less crowded==, easier nucleophilic attack.', '==Two bulky alkyl groups== → ==greater steric hindrance==, slower attack.'],
                ['Electronic effect (+I)', 'Only one +I group → ==higher δ⁺ charge (more electrophilic)== carbonyl carbon.', 'Two +I groups → ==reduces δ⁺ charge (less electrophilic)== carbonyl carbon.']
              ]
            },
            answerLabel: 'Aromatic Aldehyde Note',
            answerPoints: [
              '==Benzaldehyde== is less reactive than ==propanal== because the benzene ring donates electron density to C=O by ==resonance (+R effect)==, reducing its electrophilicity.'
            ],
            points: [
              'Reactivity ladder: ==HCHO > CH₃CHO > CH₃CH₂CHO > C₆H₅CHO > CH₃COCH₃ > CH₃COC₂H₅ > C₆H₅COCH₃ > C₆H₅COC₆H₅==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Arrange ethanal, propanal, propanone, and butanone in increasing order of reactivity towards HCN addition.',
              answer: '==Butanone < Propanone < Propanal < Ethanal== (less ==steric crowding== + fewer ==+I alkyl groups== = higher reactivity).'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Why is benzaldehyde less reactive than propanal in nucleophilic addition reactions?',
                answer: 'The benzene ring donates electron density to the carbonyl carbon by ==resonance (+R effect)==, reducing its electrophilicity compared to propanal.'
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
            title: 'Nernst Equation, ΔG°, log Kc & Coating Choice (ANY Electrochemical Cell)',
            isBackup: false,
            simpleExplain:
              'Every Nernst/EMF numerical follows the exact same 5-step pipeline regardless of which metals or ions appear in the exam:',
            howToSolve: [
              'Step 1 — Identify Cathode & Anode: In cell notation A | Aⁿ⁺ || Bᵐ⁺ | B, left = Anode (oxidised), right = Cathode (reduced). If only E° values are given, HIGHER E° = Cathode and LOWER E° = Anode. Always calculate E°cell = E°cathode − E°anode.',
              'Step 2 — Balance Electrons to Find n: Equalise electrons lost and gained (e.g. Al → Al³⁺ + 3e⁻ and Cu²⁺ + 2e⁻ → Cu ⇒ multiply by 2 and 3 ⇒ n = 6).',
              'Step 3 — Write Reaction Quotient Q: Q = [Product ions]^coeff / [Reactant ions]^coeff. ALWAYS set pure solids and pure liquids = 1.',
              'Step 4 — Plug into Nernst (298 K): Ecell = E°cell − (0.059 / n) × log Q. (Need E°cell instead? Flip the sign: E°cell = Ecell + (0.059 / n) × log Q.)',
              'Step 5 — Link to ΔG° / Kc / Coating: ΔG° = −nFE°cell (spontaneous if E°cell > 0 and ΔG° < 0); at equilibrium, log Kc = (n × E°cell) / 0.059. For anti-corrosion coating, pick the metal with a MORE NEGATIVE E° than the base metal (it oxidises first = sacrificial protection).'
            ],
            equations: [
              'E°cell = E°cathode − E°anode   |   Ecell = E°cell − (0.059 / n) × log Q   (at 298 K)',
              'ΔG° = −n × F × E°cell   (F = 96500 C mol⁻¹; ÷ 1000 for kJ mol⁻¹)',
              'log Kc = (n × E°cell) / 0.059'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Calculate Ecell at 298 K for: Mg(s) | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu(s), given E°cell = 2.71 V.',
              answer:
                'n = 2. Q = [Mg²⁺] / [Cu²⁺] = 10⁻³ / 10⁻⁴ = 10 → log 10 = 1.\nEcell = 2.71 − (0.059 / 2) × 1 = 2.71 − 0.0295 = 2.68 V.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Calculate E°cell at 298 K for: 2Al(s) + 3Cu²⁺(0.01 M) → 2Al³⁺(0.01 M) + 3Cu(s), given Ecell = 1.98 V.',
                answer:
                  'n = 6. Q = [Al³⁺]² / [Cu²⁺]³ = (10⁻²)² / (10⁻²)³ = 10² → log(10²) = 2.\nE°cell = 1.98 + (0.059 / 6) × 2 = 1.98 + 0.0197 = 2.00 V.'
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
            title: 'Kohlrausch’s Law, Λm, α & Ka (Solve ANY Electrolyte Numerical)',
            isBackup: false,
            simpleExplain:
              'No matter which weak acid, weak base, or salt is given (CH₃COOH, HCOOH, NH₄OH, CaCl₂, MgSO₄), follow this 4-step chain:',
            howToSolve: [
              'Step 1 — Get Λm at given concentration: If κ (S cm⁻¹) and M are given → Λm = (κ × 1000) / M. If resistance R is given first → κ = G* / R, then find Λm.',
              'Step 2 — Get Limiting Molar Conductivity Λ°m: Either add ion values directly (multiply each ion by its subscript: Λ°m(AₓBᵧ) = x λ°(A) + y λ°(B)), OR add the two strong electrolytes containing your needed ions and subtract the third strong electrolyte containing the unwanted ions.',
              'Step 3 — Find Degree of Dissociation: α = Λm / Λ°m (always between 0 and 1; × 100 for %).',
              'Step 4 — Find Dissociation Constant (if asked): Ka = (c × α²) / (1 − α) (where c is molarity M).'
            ],
            equations: [
              'Λ°m(AₓBᵧ) = x λ°(cation) + y λ°(anion)   |   Λ°m(HA) = Λ°m(NaA) + Λ°m(HCl) − Λ°m(NaCl)',
              'Λm = (κ × 1000) / M   |   α = Λm / Λ°m   |   Ka = (c × α²) / (1 − α)'
            ],
            points: [
              'Dilution curve difference: Strong electrolytes (KCl) show a small linear rise in Λm vs √c (ions already 100% free, only inter-ionic attraction drops). Weak electrolytes (CH₃COOH) show a steep upward curve because dilution sharply increases degree of dissociation (α).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Λ°m for NaCl, HCl and CH₃COONa are 126.4, 425.9 and 91.0 S cm² mol⁻¹ respectively. Calculate Λ°m for CH₃COOH.',
              answer: 'Needed ions: CH₃COO⁻ + H⁺ (unwanted: Na⁺ + Cl⁻) ⇒ Λ°m(CH₃COOH) = 91.0 + 425.9 − 126.4 = 390.5 S cm² mol⁻¹.'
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
                answer: 'At infinite dilution, Λ°m equals the sum of individual limiting ionic conductivities of cation and anion. On dilution, α increases sharply, creating many more free ions per mole.'
              }
            ]
          },
          {
            id: '5m-2-3',
            code: '2.3',
            title: 'Corrosion & Commercial Cells (Mercury, Lead Storage & Fuel Cell)',
            marksTag: '3–5 Marks • 4 Points',
            isBackup: true,
            askedAs:
              'Write the anode, cathode, and overall reactions for Lead storage battery, H₂–O₂ fuel cell, Mercury cell, or corrosion of iron/zinc.',
            answerLabel: 'Answer (4 Key Cell Types)',
            answerPoints: [
              '==Mercury Cell (Primary — non-rechargeable)==: Zn–Hg anode, HgO cathode; used in watches/transistors. Gives ==constant 1.35 V== because the overall reaction involves ==no ions in solution==.',
              '==Lead Storage Battery (Secondary — rechargeable)==: Pb anode, PbO₂ cathode, 38% H₂SO₄ electrolyte. Both electrodes convert to ==PbSO₄ during discharge==; reverse current restores them during charging.',
              '==H₂–O₂ Fuel Cell==: Converts chemical energy of fuel directly into electricity (==~70% efficiency==, ==pollution-free== — only byproduct is water; used in Apollo spacecraft).',
              '==Corrosion (electrochemical oxidation)==: Metal oxidises at anode (==M → Mⁿ⁺ + ne⁻==); O₂ reduces at cathode (acidic: O₂ + 4H⁺ + 4e⁻ → 2H₂O; moist/neutral: O₂ + 2H₂O + 4e⁻ → 4OH⁻).'
            ],
            equations: [
              'Lead Storage (Discharging): Anode: Pb + SO₄²⁻ → PbSO₄ + 2e⁻  |  Cathode: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O',
              'H₂–O₂ Fuel Cell: Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻  |  Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻  |  Overall: 2H₂ + O₂ → 2H₂O',
              'Mercury Cell: Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻  |  Cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻',
              'Iron Rusting: 2Fe → 2Fe²⁺ + 4e⁻ (Anode)  |  O₂ + 4H⁺ + 4e⁻ → 2H₂O (Cathode)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the anode, cathode, and overall reactions occurring in a Lead Storage Battery when it is in use (discharging).',
              answer:
                'Anode: ==Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻==\nCathode: ==PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l)==\nOverall: ==Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Name the cell generally used in transistors. Write its anode and cathode reactions. Why does its cell potential stay constant?',
                answer:
                  '==Mercury cell==. Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; Cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻. Potential stays constant (1.35 V) because the overall reaction involves ==no ions in solution==.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Write two advantages of H₂–O₂ fuel cell over ordinary thermal power plants.',
                answer: '(1) ==Higher efficiency (~70% vs ~40%)==, (2) ==Pollution-free== (only byproduct is water).'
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
            title: 'VBT Algorithm: Predict Hybridisation, Shape & Magnetism of ANY Complex',
            isBackup: false,
            simpleExplain:
              'Don’t memorise 15 separate complexes—use this 4-step VBT algorithm and you can solve ANY complex the exam throws at you:',
            howToSolve: [
              'Step 1 — Metal Oxidation State & d-Count: Find metal charge x, write neutral atom config ([Ar] 3dᵃ 4s², Z=21–30: Sc=d¹, Ti=d², V=d³, Cr=d⁵s¹, Mn=d⁵, Fe=d⁶, Co=d⁷, Ni=d⁸, Cu=d¹⁰s¹, Zn=d¹⁰), and ALWAYS remove 4s electrons FIRST.',
              'Step 2 — Check Ligand Strength: Strong-field (FORCE pairing): CO, CN⁻, en, NH₃ (note: NH₃ acts strong with Co³⁺/Cr³⁺, cannot pair d⁸ Ni²⁺ for 6 ligands). Weak-field (NO pairing): I⁻, Br⁻, Cl⁻, F⁻, H₂O, C₂O₄²⁻.',
              'Step 3 — Pick Hybridisation from Coordination Number (CN): CN = 4 → if 1 inner 3d orbital is empty → dsp² (Square planar); else → sp³ (Tetrahedral). CN = 6 → if 2 inner 3d orbitals are empty → d²sp³ (Octahedral, inner orbital/low spin); else → sp³d² (Octahedral, outer orbital/high spin).',
              'Step 4 — Magnetism: Count remaining unpaired electrons n. If n = 0 → Diamagnetic; if n > 0 → Paramagnetic with μ = √(n(n + 2)) BM.'
            ],
            points: [
              'Quick Reference Check: [Ni(CO)₄] → sp³, tetrahedral, diamagnetic (CO pushes 4s² into 3d¹⁰); [Ni(CN)₄]²⁻ → dsp², square planar, diamagnetic; [NiCl₄]²⁻ → sp³, tetrahedral, n=2; [Co(NH₃)₆]³⁺ → d²sp³, diamagnetic; [CoF₆]³⁻ → sp³d², n=4; [Fe(CN)₆]³⁻ → d²sp³, n=1; [Mn(CN)₆]³⁻ → d²sp³, n=2.',
              'Classic Inner vs Outer Orbital Trap: Why is [Co(NH₃)₆]³⁺ inner orbital while [Ni(NH₃)₆]²⁺ is outer orbital? Co³⁺ (d⁶) pairs all 6 electrons into 3 boxes, freeing TWO empty 3d orbitals for d²sp³. Ni²⁺ (d⁸) needs 4 boxes even when paired—it can NEVER free two 3d orbitals, so it must use outer 4d (sp³d²).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Using VBT, explain why [Ni(CN)₄]²⁻ is square planar and diamagnetic whereas [NiCl₄]²⁻ is tetrahedral and paramagnetic.',
              answer:
                'Both have Ni²⁺ (3d⁸). Strong CN⁻ forces pairing of the two unpaired electrons, vacating one 3d orbital → dsp² (square planar, n = 0, diamagnetic). Weak Cl⁻ does not pair them → sp³ (tetrahedral, n = 2, paramagnetic).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Using VBT, find the hybridisation and magnetic moment of [Mn(CN)₆]³⁻ (Z of Mn = 25).',
                answer:
                  'Step 1: Mn³⁺ = 3d⁴. Step 2: Strong CN⁻ pairs 2 e⁻ leaving 2 unpaired + 2 empty 3d orbitals. Step 3: d²sp³ (octahedral). Step 4: n = 2 → μ = √(2×4) = 2.83 BM.'
              },
              {
                year: 'CBSE 2024',
                prompt: 'Predict the geometry and magnetic nature of [CoF₆]³⁻ and [Fe(CN)₆]³⁻ using VBT.',
                answer:
                  '[CoF₆]³⁻ (Co³⁺ d⁶, weak F⁻): sp³d², octahedral, paramagnetic (n = 4).\n[Fe(CN)₆]³⁻ (Fe³⁺ d⁵, strong CN⁻): d²sp³, octahedral, paramagnetic (n = 1).'
              }
            ]
          },
          {
            id: '5m-3-2',
            code: '3.2',
            title: 'CFT Rules: Octahedral/Tetrahedral Splitting & Colour of ANY Ion',
            isBackup: false,
            simpleExplain:
              'In an octahedral complex, 5 d-orbitals split into 3 lower orbitals (t₂g) and 2 higher orbitals (eg) separated by Δo. Just follow these 3 universal rules for ANY d¹–d⁹ ion:',
            howToSolve: [
              'Rule 1 (Which d-counts actually change?): d¹, d², d³ (all go into t₂g) and d⁸, d⁹, d¹⁰ look IDENTICAL in both high and low spin. ONLY d⁴, d⁵, d⁶, d⁷ depend on Δo vs P!',
              'Rule 2 (Filling d⁴–d⁷): If Δo < P (weak ligand → High Spin), put electrons into eg BEFORE pairing in t₂g (e.g. d⁴ = t₂g³ eg¹, d⁵ = t₂g³ eg²). If Δo > P (strong ligand → Low Spin), pair up inside t₂g FIRST (e.g. d⁴ = t₂g⁴ eg⁰, d⁵ = t₂g⁵ eg⁰).',
              'Rule 3 (Colour & Tetrahedral Rule): An ion is COLOURED only if it has (a) d¹–d⁹ electrons AND (b) ligands attached so d–d splitting exists (d⁰, d¹⁰, or removing H₂O on heating → colourless). Tetrahedral splitting Δt = (4/9) Δo is ALWAYS less than P, so low-spin tetrahedral complexes never form.'
            ],
            points: [
              'Example — [Ti(H₂O)₆]³⁺: Ti³⁺ is 3d¹ (t₂g¹ eg⁰). Absorbs blue-green light for t₂g → eg jump (d–d transition) → looks purple. Heating removes H₂O → no splitting → turns colourless.'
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
                  'In [Ti(H₂O)₆]³⁺ (d¹), H₂O causes crystal-field splitting so d–d transition absorbs blue-green light (shows purple). Removing H₂O removes splitting, so no d–d transition occurs → colourless.'
              }
            ]
          },
          {
            id: '5m-3-3',
            code: '3.3',
            title: 'IUPAC Naming & Isomerism Detector (ANY Coordination Compound)',
            isBackup: true,
            simpleExplain:
              'Follow this universal naming order and 4-type isomerism detector to handle ANY formula or name in the exam:',
            howToSolve: [
              'IUPAC Order: (1) Positive ion first, negative ion last. (2) Inside [ ], list ligands ALPHABETICALLY (ignore di/tri/bis prefixes when alphabetising). (3) Use bis/tris for complex ligands like en (ethane-1,2-diamine). (4) Metal name + Roman numeral oxidation state — add "-ate" ONLY when the [ ] bracket is negatively charged (Fe → ferrate, Cu → cuprate, Ag → argentate, Co → cobaltate).',
              'Isomerism Detector: Counter-ion swaps inside/outside [ ] → Ionisation isomerism; H₂O swaps inside/outside → Solvate (Hydrate) isomerism; Ambidentate ligand (NO₂⁻, SCN⁻, CN⁻) → Linkage isomerism; Two complexes swap ligands → Coordination isomerism.',
              'Stereoisomerism Detector: MA₄B₂ or M(AA)₂B₂ → cis & trans; MA₃B₃ → fac & mer; Optical activity (non-superimposable d/l mirror images) → M(AA)₃ and cis-[M(AA)₂B₂] (trans has a plane of symmetry → optically inactive!).'
            ],
            points: [
              'Essential Ligand Key (Name & Charge): NH₃ = ammine (0), H₂O = aqua (0), CO = carbonyl (0), en = ethane-1,2-diamine (0), Cl⁻ = chlorido (−1), Br⁻ = bromido (−1), CN⁻ = cyanido (−1), NO₂⁻ = nitrito-N (−1), ONO⁻ = nitrito-O (−1), SO₄²⁻ = sulphato (−2), C₂O₄²⁻ = oxalato (−2).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write the IUPAC names of: (i) K₃[Fe(C₂O₄)₃], (ii) [Pt(NH₃)₂Cl(NO₂)].',
              answer:
                '(i) Bracket charge = −3; three oxalato = −6 ⇒ Fe is +3 (anionic → ferrate): Potassium trioxalatoferrate(III).\n(ii) Neutral complex, Cl⁻ (−1) + NO₂⁻ (−1) ⇒ Pt is +2; ligands alphabetically: Diamminechloridonitrito-N-platinum(II).'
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
                answer: 'Swap SO₄²⁻ and Cl⁻ → [Co(NH₃)₅Cl]SO₄ → Pentaamminechloridocobalt(III) sulphate.'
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
            title: 'Transition Metal Reasoning (Variable Oxidation, Colour, Catalysis, Alloys)',
            marksTag: '5 Marks • 5 Points',
            isBackup: false,
            askedAs:
              'Give reasons why transition metals show variable oxidation states, form coloured ions, act as catalysts, have high melting points, and form complexes/interstitial compounds.',
            answerLabel: 'Answer (5 Key Points)',
            answerPoints: [
              '==Variable oxidation states==: Small energy difference between ==(n−1)d and ns orbitals== allows both sets of electrons to participate in bonding.',
              '==Coloured ions==: ==Incompletely filled d-orbitals== allow ==d–d transitions== by absorbing visible light. Ions with ==d⁰ (Sc³⁺, Ti⁴⁺)== or ==d¹⁰ (Cu⁺, Zn²⁺)== are ==colourless==.',
              '==Catalytic activity==: Ability to adopt ==multiple oxidation states== (forming unstable intermediates) and provide a ==large surface area== for reactant adsorption.',
              '==High melting point & ΔaH==: Strong metallic bonding involving both ==ns and unpaired (n−1)d electrons==. ==Zn, Cd, Hg== have full d¹⁰ (no unpaired d-e⁻) → low MP, ==not regarded as transition elements==.',
              '==Complexes, Interstitials & Alloys==: Small size, high charge & ==vacant d-orbitals== form complexes; small ==H, C, N atoms== trapped in lattice voids form ==interstitial compounds==; similar atomic radii form ==alloys==.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Give reasons: (i) Transition metals show variable oxidation states, (ii) Zn, Cd and Hg are not regarded as transition metals, (iii) Cu⁺ is colourless in aqueous solution.',
              answer:
                '(i) Small energy difference between ==(n−1)d and ns orbitals==.\n(ii) Full ==d¹⁰ configuration== in ground state and common +2 ionic state.\n(iii) Cu⁺ is ==3d¹⁰== (no unpaired d-electrons for ==d–d transition==).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Why do transition metals form a large number of complex compounds and interstitial compounds?',
                answer:
                  'Complexes: ==Small ionic size, high nuclear charge, and vacant d-orbitals==. Interstitial compounds: ==Small atoms (H, C, N) trapped inside crystal lattice voids==.'
              }
            ]
          },
          {
            id: '5m-4-2',
            code: '4.2',
            title: 'Lanthanoid Contraction: Cause & Consequences',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'What is lanthanoid contraction? State its cause and two important consequences (e.g. Zr/Hf similar radii, basicity of Ln(OH)₃).',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Definition & Cause==: The steady decrease in atomic and ionic radii from ==La (57) to Lu (71)== due to ==poor shielding effect of 4f electrons== against steadily increasing nuclear charge.',
              '==Consequence 1 (4d ≈ 5d radii)==: Pairs of 4d and 5d metals like ==Zr and Hf== (and ==Nb/Ta==) have ==almost identical atomic radii== and similar chemical properties, making them hard to separate.',
              '==Consequence 2 (Basicity drops)==: Decreasing Ln³⁺ size increases ==covalent character of the Ln–OH bond== (Fajans’ rule), so basicity decreases from ==La(OH)₃ (most basic) to Lu(OH)₃ (least basic)==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'What is lanthanoid contraction? Why do Zr (4d) and Hf (5d) have almost identical atomic radii?',
              answer:
                'Steady decrease in radii from La to Lu due to ==poor shielding by 4f electrons==. It cancels the expected size increase down the group, making ==Zr ≈ Hf==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which is more basic: La(OH)₃ or Lu(OH)₃? Give reason.',
                answer: '==La(OH)₃== is more basic. Due to ==lanthanoid contraction==, Lu³⁺ is smaller so Lu–OH bond is ==more covalent== and releases OH⁻ less easily.'
              }
            ]
          },
          {
            id: '5m-4-3',
            code: '4.3',
            title: 'Balance ANY KMnO₄ or K₂Cr₂O₇ Ionic Equation in 3 Steps',
            isBackup: true,
            simpleExplain:
              'Don’t blindly cram coefficients—learn the electron-exchange trick so you can balance ANY KMnO₄ or K₂Cr₂O₇ redox reaction in 20 seconds:',
            howToSolve: [
              'Step 1 — Know the Oxidiser Half: In acidic medium, MnO₄⁻ → Mn²⁺ (gains 5 e⁻) and Cr₂O₇²⁻ → 2Cr³⁺ (gains 6 e⁻). (In neutral/faintly alkaline medium, MnO₄⁻ → MnO₂ gains 3 e⁻.)',
              'Step 2 — Know the Reducer Half: Fe²⁺ → Fe³⁺ (loses 1 e⁻); C₂O₄²⁻ → 2CO₂ (loses 2 e⁻); 2I⁻ → I₂ (loses 2 e⁻); S²⁻ → S (loses 2 e⁻); NO₂⁻ → NO₃⁻ (loses 2 e⁻).',
              'Step 3 — Cross-Multiply Electrons & Balance O/H: Multiply oxidiser & reducer so electrons gained = electrons lost, add H₂O on the side lacking oxygen, and add H⁺ on the opposite side!'
            ],
            equations: [
              'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
              '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
              '2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O',
              'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O',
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
            title: 'Solve ANY First-Order % Completion or Ratio Proof',
            isBackup: true,
            simpleExplain:
              'Whether the exam asks for 75%, 90%, 99%, or 99.9% completion—or asks you to prove t₉₉% = 2 t₉₀%—the exact same 3-step template solves EVERY one of them:',
            howToSolve: [
              'Step 1 — Set [R]₀ = 100 and Remaining [R] = 100 − (% completed). (For a fraction like 1/16 left, [R]₀/[R] = 16.)',
              'Step 2 — Plug into t = (2.303 / k) × log([R]₀ / [R]). If t₁/₂ is given instead of k, first compute k = 0.693 / t₁/₂.',
              'Step 3 — For "Show that tₓ = N × tᵧ" proofs: Write both expressions with k, then divide them so 2.303/k cancels cleanly! (Keep handy: log 2 = 0.301, log 4 = 0.602, log 10 = 1, log 100 = 2, log 1000 = 3.)'
            ],
            equations: [
              'k = (2.303 / t) × log([R]₀ / [R])   |   t₁/₂ = 0.693 / k',
              'Quick checks: t₇₅% = 2 × t₁/₂  |  t₈₇.₅% = 3 × t₁/₂  |  t₉₉% = 2 × t₉₀%  |  t₉₉.₉% = 10 × t₁/₂'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'A first-order reaction has a half-life of 20 minutes. Calculate the time required for 75% completion.',
              answer:
                '75% completion leaves [R] = 25 (two half-lives: 100 → 50 → 25). So t₇₅% = 2 × 20 = 40 min.\n(Formula check: k = 0.693/20 = 0.03465 min⁻¹; t = (2.303/0.03465) log(100/25) = 40 min.)'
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
            title: 'Solve ANY Arrhenius Equation Numerical (Find Ea, k₂, or T₂)',
            isBackup: true,
            simpleExplain:
              'Works for ANY two-temperature kinetics numerical—whether rate doubles (k₂/k₁ = 2), triples (3), quadruples (4), or gives exact k₁ and k₂ values:',
            howToSolve: [
              'Step 1 — Convert BOTH temperatures to Kelvin (T = °C + 273).',
              'Step 2 — Plug into log(k₂ / k₁) = (Ea / 19.147) × [(T₂ − T₁) / (T₁ × T₂)] (since 2.303 × 8.314 = 19.147).',
              'Step 3 — Solve for Ea in J mol⁻¹ and divide by 1000 to report in kJ mol⁻¹ (watch units if Ea is already given in kJ mol⁻¹ → multiply by 1000 first!).'
            ],
            equations: [
              'log(k₂ / k₁) = [Ea / (2.303 × R)] × [(T₂ − T₁) / (T₁ × T₂)]   (R = 8.314 J K⁻¹ mol⁻¹)',
              'Handy logs: log 2 = 0.3010  |  log 3 = 0.4771  |  log 4 = 0.6020'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'The rate constant of a reaction doubles when temperature rises from 300 K to 310 K. Calculate Ea (R = 8.314 J K⁻¹ mol⁻¹, log 2 = 0.3010).',
              answer:
                '0.3010 = (Ea / 19.147) × [10 / (300 × 310)]\n⇒ Ea = 0.3010 × 19.147 × 9300 = 53,598 J/mol ≈ 53.6 kJ mol⁻¹.'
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
            title: 'Osmotic Pressure, Osmosis & Van’t Hoff Factor (ANY Case Study)',
            isBackup: false,
            simpleExplain:
              'Water ALWAYS flows through a semipermeable membrane from the weaker (more dilute) side toward the stronger (saltier) side. Use this single rule to answer ANY biological or numerical osmosis question:',
            howToSolve: [
              'Numerical Check: Match units of R and π! If π is in atm → use R = 0.0821 L atm K⁻¹ mol⁻¹; if π is in bar → use R = 0.083 L bar K⁻¹ mol⁻¹. Always keep V in litres and T in Kelvin (+273).',
              'Isotonic Problems: Set C₁ = C₂ (or i₁C₁ = i₂C₂) → w₁/M₁ = w₂/M₂ to compare two isotonic solutions of equal volume.',
              'Cell / Food / Desalination Scenarios: Inside saltier than outside (hypotonic bath, e.g. raisins in water) → water enters → swells (endosmosis). Outside saltier than inside (hypertonic bath, e.g. RBCs in >0.9% NaCl, mangoes in brine) → water leaves → shrinks (exosmosis/plasmolysis). Apply P > π → Reverse Osmosis (desalination).'
            ],
            equations: [
              'π = i × C × R × T = i × (w₂ / M₂) × (R × T / V)   |   w₂ = (π × V × M₂) / (i × R × T)'
            ],
            points: [
              'Normal saline = 0.9% (w/v) NaCl (isotonic with blood fluid).',
              'Why π is best for molar mass of macromolecules (proteins/polymers): (1) Measured at room temp so biomolecules don’t denature, (2) Gives large measurable values even in dilute solutions, (3) Uses molarity instead of molality.'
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
            title: 'Henry’s Law & Raoult’s Law (Positive vs Negative Deviations)',
            marksTag: '4 Marks • Compare + Rules',
            isBackup: true,
            askedAs:
              'State Henry’s law and its applications. Differentiate positive and negative deviation from Raoult’s law with examples and azeotropes.',
            comparisonTable: {
              headers: ['Aspect', 'Positive Deviation', 'Negative Deviation'],
              rows: [
                ['A–B vs A–A / B–B', 'New ==A–B interactions are weaker== → molecules escape easily.', 'New ==A–B interactions are stronger== (new H-bonds) → less escape.'],
                ['ΔHmix & ΔVmix', '==ΔHmix > 0== (endothermic), ==ΔVmix > 0==.', '==ΔHmix < 0== (exothermic), ==ΔVmix < 0==.'],
                ['Azeotrope & Example', '==Minimum-boiling azeotrope== (e.g. ==ethanol + acetone / water==).', '==Maximum-boiling azeotrope== (e.g. ==chloroform + acetone, HNO₃ + water==).']
              ]
            },
            answerLabel: 'Henry’s Law (p = KH × x)',
            answerPoints: [
              'Higher ==KH== or higher ==temperature== means ==lower gas solubility== (so aquatic life prefers ==cold water==, and fizzy drinks go flat when warm).',
              'Higher ==pressure== dissolves ==more gas== — explains ==scuba diver bends== (air diluted with ==He==) and ==anoxia== at high altitude.'
            ],
            equations: [
              'Henry’s Law: p = KH × x   |   Raoult’s Law (ideal): Ptotal = P°A xA + P°B xB'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why are aquatic species more comfortable in cold water than in warm water? Which type of azeotrope is formed by ethanol + water?',
              answer:
                'Cold water has ==lower KH==, so ==more O₂ stays dissolved==. Ethanol + water shows ==positive deviation== and forms a ==minimum-boiling azeotrope==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'What type of deviation from Raoult’s law is shown by a mixture of chloroform and acetone? Give reason.',
                answer: '==Negative deviation== — chloroform and acetone form ==new H-bonds==, making A–B attractions stronger and lowering vapour pressure.'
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
            title: 'Phenol Acidity, Kolbe’s & Reimer–Tiemann Reactions',
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Why are phenols more acidic than alcohols? Arrange substituted phenols by acidity. Write Kolbe’s and Reimer–Tiemann reactions.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Phenoxide ion== is ==resonance-stabilised== (negative charge delocalised into benzene ring), whereas alkoxide ion is not — so ==phenols are stronger acids than alcohols== (alcohol order: 1° > 2° > 3°).',
              '==EWG on phenol ring (–NO₂, –CN, –Cl)== especially at ==ortho/para== stabilises phenoxide → ==stronger acid==; ==EDG (–CH₃, –OCH₃)== destabilises it → ==weaker acid==.',
              '==Ortho/Para activation==: –OH activates the ring via ==+R effect== (conc. HNO₃ → ==picric acid==; Br₂/H₂O → ==2,4,6-tribromophenol==; Br₂/CS₂ → ==p-bromophenol==).',
              '==Key Name Reactions==: ==Kolbe’s reaction== (CO₂ → ==salicylic acid==) and ==Reimer–Tiemann reaction== (CHCl₃/aq. NaOH → ==salicylaldehyde==).'
            ],
            equations: [
              'Kolbe’s Reaction: Phenol + NaOH → C₆H₅ONa —(i. CO₂; ii. H⁺)→ Salicylic acid (2-hydroxybenzoic acid)',
              'Reimer–Tiemann Reaction: Phenol + CHCl₃ + aq. NaOH —(H⁺)→ Salicylaldehyde (2-hydroxybenzaldehyde)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Arrange ethanol, phenol, p-nitrophenol, and p-methoxyphenol in decreasing order of acidic strength and write Reimer–Tiemann reaction.',
              answer:
                'Order: ==p-nitrophenol > phenol > p-methoxyphenol > ethanol==.\nReimer–Tiemann: ==Phenol + CHCl₃ + aq. NaOH —(H⁺)→ Salicylaldehyde==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Write the chemical equation involved in Kolbe’s reaction.',
                answer: '==Phenol + NaOH → C₆H₅ONa —(i. CO₂; ii. H⁺)→ 2-Hydroxybenzoic acid (Salicylic acid)==.'
              }
            ]
          },
          {
            id: '4m-2-2',
            code: '2.2',
            title: 'Williamson Synthesis & HI Cleavage (Predict ANY Ether Reaction)',
            isBackup: false,
            simpleExplain:
              'Two simple decision rules handle 100% of ether preparation and HI cleavage questions:',
            howToSolve: [
              'Williamson Ether Synthesis Rule (SN2): ALWAYS put the bulky/3°/aryl group on the alkoxide (R′–ONa) and keep the alkyl halide (R–X) PRIMARY (1°)! If you pick a 3° alkyl halide, strong base causes elimination → alkene instead of ether. (For aryl ethers like ethoxybenzene/anisole, ALWAYS use C₆H₅ONa + R–X, NEVER C₆H₅X.)',
              'HI Cleavage Rule (3 Cases): (1) Both groups 1°/2° → SN2 → SMALLER group gets I, bigger gets OH. (2) One group is 3° or benzyl → SN1 (stable carbocation) → 3°/BENZYL group gets I, other gets OH! (3) Aryl alkyl ether (Ar–O–R) → Ar–O bond NEVER breaks → ALWAYS gives Phenol (Ar–OH) + R–I.'
            ],
            equations: [
              'Williamson: R–X (1°) + R′–ONa → R–O–R′ + NaX   (e.g. C₆H₅ONa + C₂H₅Br → C₆H₅–O–C₂H₅ + NaBr)',
              'HI with 3° ether (SN1): (CH₃)₃C–O–C₂H₅ + HI → (CH₃)₃C–I + C₂H₅OH',
              'HI with aryl ether: C₆H₅–O–CH₃ + HI → C₆H₅OH + CH₃I'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Which set of reagents would you choose to prepare tert-butyl methyl ether by Williamson synthesis and why?',
              answer:
                'Use (CH₃)₃C–ONa (sodium tert-butoxide) + CH₃Br (1° halide). Using (CH₃)₃C–Br (3° halide) with CH₃ONa causes elimination to give 2-methylpropene instead.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: '(i) Write products of: (CH₃)₃C–O–C₂H₅ + HI → ?  (ii) Write the equation to prepare ethoxybenzene by Williamson synthesis.',
                answer:
                  '(i) (CH₃)₃C–I + C₂H₅OH (3° group forms stable carbocation via SN1, so 3° gets iodine).\n(ii) C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr.'
              }
            ]
          },
          {
            id: '4m-2-3',
            code: '2.3',
            title: 'Oxidation of 1°, 2°, 3° Alcohols & Lucas Test',
            marksTag: '3 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Name the reagents for oxidation of 1° alcohol to aldehyde vs carboxylic acid. Why do tertiary alcohols resist oxidation? Distinguish 1°, 2°, 3° alcohols.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==1° Alcohol (R–CH₂OH)==: Mild oxidiser (==PCC, anhyd. CrO₃, or Cu/573 K==) → ==aldehyde (R–CHO)==. Strong oxidiser (==alk. KMnO₄ or acidified K₂Cr₂O₇==) → ==carboxylic acid (R–COOH)==.',
              '==2° Alcohol (R₂CH–OH)==: ==CrO₃, PCC, or Cu/573 K== → ==ketone (R₂C=O)==.',
              '==3° Alcohol (R₃C–OH)==: Has ==no α-H on the C–OH carbon== → ==resists oxidation==. Over heated ==Cu at 573 K==, it undergoes ==dehydration to form an alkene==.',
              '==Lucas Test (conc. HCl + anhyd. ZnCl₂)==: ==3° alcohol== → immediate turbidity; ==2° alcohol== → turbidity in ~5 min; ==1° alcohol== → no turbidity at room temperature.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Name the reagent used to convert: (i) Butan-1-ol to Butanal, (ii) Butan-1-ol to Butanoic acid.',
              answer: '(i) ==PCC== (or anhydrous CrO₃).  (ii) ==Alkaline KMnO₄== (or acidified K₂Cr₂O₇).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Why are tertiary alcohols resistant to oxidation? What product is formed when tert-butyl alcohol is heated over Cu at 573 K?',
                answer: 'They ==lack an α-hydrogen== on the C–OH carbon. Over Cu at 573 K, they undergo ==dehydration to form an alkene== (2-methylpropene).'
              }
            ]
          },
          {
            id: '4m-2-4',
            code: '2.4',
            title: 'Acid-Catalysed Dehydration of Ethanol (443 K vs 413 K)',
            marksTag: '3 Marks • 3 Steps',
            isBackup: true,
            askedAs:
              'Write the mechanism of acid-catalysed dehydration of ethanol to ethene at 443 K. What happens at 413 K?',
            answerLabel: 'Answer (3 Mechanism Steps)',
            answerPoints: [
              '==Step 1 (Protonation)==: Ethanol is protonated by H⁺ to form the ==ethyl oxonium ion (CH₃–CH₂–OH₂⁺)==.',
              '==Step 2 (Carbocation formation — slow, RDS)==: Oxonium ion loses H₂O to form ==ethyl carbocation (CH₃–CH₂⁺)==.',
              '==Step 3 (Deprotonation)==: Loss of H⁺ forms ==ethene (CH₂=CH₂)== at ==443 K==. At ==413 K== (with excess ethanol), intermolecular dehydration forms ==ethoxyethane (ether)==.'
            ],
            equations: [
              'Step 1: CH₃–CH₂–OH + H⁺ ⇌ CH₃–CH₂–OH₂⁺',
              'Step 2 (slow): CH₃–CH₂–OH₂⁺ → CH₃–CH₂⁺ + H₂O',
              'Step 3: CH₃–CH₂⁺ → CH₂=CH₂ + H⁺'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the mechanism of acid-catalysed dehydration of ethanol to yield ethene at 443 K.',
              answer: 'Write the 3 steps above: ==Protonation → Carbocation formation (slow step) → Deprotonation to ethene==.'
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
        chapterName: 'Biomolecules — Carbohydrates (Ch 10)',
        isBackup: false,
        items: [
          {
            id: '4m-3-1',
            code: '1.1',
            title: 'Structural Proofs of Open-Chain D-Glucose',
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Write the reaction of D-glucose with HI, Br₂ water, acetic anhydride, or conc. HNO₃ and state what each proves.',
            answerLabel: 'Answer (4 Key Reactions — Write 1 Point per Reagent)',
            answerPoints: [
              '==HI + heat (prolonged)== → forms ==n-hexane==, proving all ==6 carbon atoms== are linked in a ==straight unbranched chain==.',
              '==Br₂ water (mild oxidising agent)== → forms ==gluconic acid==, proving the carbonyl group is an ==aldehyde (–CHO)== group.',
              '==Acetic anhydride ((CH₃CO)₂O)== → forms ==glucose pentaacetate==, proving the presence of ==five –OH groups== attached to different carbon atoms.',
              '==Conc. HNO₃ (strong oxidising agent)== → forms ==saccharic acid (dicarboxylic acid)==, proving the presence of one ==primary alcoholic (–CH₂OH)== group (plus HCN/NH₂OH proves a ==carbonyl >C=O== group).'
            ],
            equations: [
              'D-Glucose + HI —(Δ)→ n-Hexane (6-C straight chain)',
              'D-Glucose + Br₂ water → Gluconic acid (–CHO group)',
              'D-Glucose + (CH₃CO)₂O → Glucose pentaacetate (5 –OH groups)',
              'D-Glucose + conc. HNO₃ → Saccharic acid (1° –CH₂OH group)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Write the products formed when D-glucose reacts with: (i) HI, heat (ii) Br₂ water (iii) conc. HNO₃. What does each prove?',
              answer:
                '(i) ==n-hexane== → 6 carbons in a ==straight chain==.\n(ii) ==Gluconic acid== → ==aldehyde (–CHO)== group.\n(iii) ==Saccharic acid== → ==primary alcohol (–CH₂OH)== group.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'How do you explain: (a) Presence of a straight chain in glucose? (b) Presence of five –OH groups attached to different carbon atoms?',
                answer:
                  '(a) Prolonged heating with ==HI== gives ==n-hexane==.\n(b) Acetylation with ==acetic anhydride== gives ==glucose pentaacetate==.'
              }
            ]
          },
          {
            id: '4m-3-2',
            code: '1.2',
            title: 'Limitations of Open-Chain Structure of Glucose',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'Give two or three reactions that open-chain glucose cannot explain. Why does glucose not give Schiff’s test or react with NaHSO₃?',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              'Despite having a ==–CHO group==, D-glucose does ==not give Schiff’s test== and does ==not form the hydrogen sulphite addition product== with ==NaHSO₃== (nor 2,4-DNP test).',
              '==Glucose pentaacetate== does ==not react with hydroxylamine (NH₂OH)==, proving there is ==no free –CHO group== left in the molecule.',
              'D-glucose exists in ==two crystalline forms (α and β)== with different melting points and specific rotations (showing ==mutarotation==), proving the –CHO group forms a ==cyclic hemiacetal (pyranose) ring== with C-5 –OH.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why does glucose pentaacetate fail to react with NH₂OH, even though glucose does?',
              answer:
                'Because the ==–CHO group== is locked in a ==cyclic hemiacetal ring== with the C-5 –OH group, so ==no free aldehyde group== is available to react with ==NH₂OH==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'State two reactions of D-glucose which cannot be explained by its open-chain structure.',
                answer:
                  '(1) Does ==not give Schiff’s test== or react with ==NaHSO₃==.\n(2) ==Pentaacetate of glucose== does ==not react with NH₂OH==.'
              }
            ]
          },
          {
            id: '4m-3-3',
            code: '1.3',
            title: 'Haworth Pyranose Structure & Anomers (α-D vs β-D-Glucose)',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'Draw the pyranose structure of α-D-(+)-glucose or β-D-(+)-glucose. What are anomers?',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Anomers== are a pair of ==cyclic stereoisomers== of glucose (or sugars) that differ ==only in the configuration of –OH at the C-1 (anomeric) carbon==.',
              'In ==α-D-(+)-glucopyranose==, the ==–OH group at C-1 points DOWN== (below the ring, trans to –CH₂OH at C-5).',
              'In ==β-D-(+)-glucopyranose==, the ==–OH group at C-1 points UP== (above the ring, cis to –CH₂OH at C-5). Both are ==6-membered pyranose rings== (5 C + 1 O).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Define anomers with a suitable example from glucose.',
              answer:
                '==Anomers== differ only in configuration at the ==C-1 (anomeric) carbon== — e.g. ==α-D-(+)-glucose== (C-1 –OH down) and ==β-D-(+)-glucose== (C-1 –OH up).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Draw the pyranose structure of α-D-(+)-Glucose.',
                answer:
                  'Draw the 6-membered ==pyranose ring== with O at top-right, ==CH₂OH UP== at C-5, and ==–OH DOWN== at C-1 (C-2 down, C-3 up, C-4 down).'
              }
            ]
          },
          {
            id: '4m-3-4',
            code: '1.4',
            title: 'Reducing vs Non-Reducing Sugars & Invert Sugar',
            marksTag: '3 Marks • Compare + Define',
            isBackup: false,
            askedAs:
              'Differentiate reducing and non-reducing sugars. Why is sucrose a non-reducing sugar? What is invert sugar?',
            comparisonTable: {
              headers: ['Aspect', 'Reducing Sugars', 'Non-Reducing Sugars'],
              rows: [
                ['Tollens’ / Fehling’s test', '==Reduce== Tollens’ reagent and Fehling’s solution.', '==Do NOT reduce== Tollens’ reagent or Fehling’s solution.'],
                ['Free carbonyl group', 'Have a ==free aldehyde (–CHO)== or ==ketone (–C=O)== group.', 'Reducing groups (C-1 of glucose & C-2 of fructose) are ==bonded in glycosidic linkage==.'],
                ['Examples', 'All ==monosaccharides== (glucose, fructose), ==maltose==, ==lactose==.', '==Sucrose== (table sugar), ==starch==, ==cellulose==.']
              ]
            },
            answerLabel: 'Why Sucrose Is Non-Reducing & What Is Invert Sugar',
            answerPoints: [
              '==Sucrose== is ==non-reducing== because the ==C-1 reducing group of α-D-glucose== and ==C-2 reducing group of β-D-fructose== are linked together via a ==glycosidic bond==, leaving no free carbonyl group.',
              '==Invert sugar== is the ==equimolar mixture of D-glucose and D-fructose== obtained by hydrolysis of sucrose. The optical rotation ==inverts from dextrorotatory (+66.5°) to laevorotatory (−92.4° vs +52.5°)==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why is sucrose called a non-reducing sugar, and why is its hydrolysed product called invert sugar?',
              answer:
                'Both ==C-1 (glucose)== and ==C-2 (fructose)== are locked in the ==glycosidic linkage== (no free –CHO/–C=O). Hydrolysis reverses optical rotation from ==dextro to laevo==, giving ==invert sugar==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which disaccharide is non-reducing: sucrose, maltose, or lactose? Why?',
                answer:
                  '==Sucrose== — because its ==glycosidic bond== involves the reducing groups of both glucose (C-1) and fructose (C-2).'
              }
            ]
          },
          {
            id: '4m-3-5',
            code: '1.5',
            title: 'Disaccharides Hydrolysis & Glycosidic Linkage',
            marksTag: '3 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Write the hydrolysis products of sucrose, maltose, and lactose. Define glycosidic linkage.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Glycosidic linkage==: The ==oxide (–O–) linkage== formed between two monosaccharide units by the ==loss of a water molecule (H₂O)==.',
              '==Sucrose== + H₂O → ==α-D-glucose== + ==β-D-fructose== (non-reducing; C1–C2 linkage).',
              '==Maltose== + H₂O → ==two units of α-D-glucose== (reducing; C1–C4 linkage).',
              '==Lactose== + H₂O → ==β-D-galactose== + ==β-D-glucose== (reducing; C1–C4 linkage).'
            ],
            equations: [
              'Sucrose —(H₂O / H⁺)→ α-D-Glucose + β-D-Fructose',
              'Maltose —(H₂O / H⁺)→ α-D-Glucose + α-D-Glucose',
              'Lactose —(H₂O / H⁺)→ β-D-Galactose + β-D-Glucose'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Name the hydrolysis products of lactose and define glycosidic linkage.',
              answer:
                'Lactose gives ==β-D-galactose + β-D-glucose==. ==Glycosidic linkage== is the ==ether/oxide (–O–) bond== joining two monosaccharide units by losing H₂O.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'What are the hydrolysis products of lactose?',
                answer: '==β-D-galactose== and ==β-D-glucose==.'
              }
            ]
          },
          {
            id: '4m-3-6',
            code: '1.6',
            title: 'Amylose vs Amylopectin',
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Give two structural differences between amylose and amylopectin.',
            comparisonTable: {
              headers: ['Aspect', 'Amylose', 'Amylopectin'],
              rows: [
                ['Chain structure', 'Long ==unbranched (linear)== chain of α-D-glucose units.', '==Branched-chain== polymer of α-D-glucose units.'],
                ['Glycosidic linkage', 'Only ==C1–C4== glycosidic linkages.', '==C1–C4== in main chain and ==C1–C6== at branch points.'],
                ['Solubility & % in starch', '==Water-soluble==; forms ==15–20%== of starch.', '==Water-insoluble==; forms ==80–85%== of starch.']
              ]
            },
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write two differences between amylose and amylopectin (component of starch).',
              answer:
                '(1) ==Amylose== is ==unbranched (C1–C4 only)==; ==Amylopectin== is ==branched (C1–C4 & C1–C6)==.\n(2) ==Amylose== is ==water-soluble (15–20%)==; ==Amylopectin== is ==water-insoluble (80–85%)==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Give one structural difference between amylose and amylopectin.',
                answer:
                  '==Amylose== is a ==linear (unbranched)== polymer with C1–C4 linkages; ==Amylopectin== is a ==branched== polymer with C1–C4 and C1–C6 linkages.'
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
            title: 'Identify ANY Order from Graphs, Half-Life, or Units of k',
            isBackup: true,
            simpleExplain:
              'Three instant clues reveal the order of ANY reaction on sight:',
            howToSolve: [
              'Clue 1 (From Graph): Straight line for [R] vs t (slope −k) → Zero order. Straight line for ln[R] vs t (slope −k) or log([R]₀/[R]) vs t (slope k/2.303) → First order.',
              'Clue 2 (From Half-Life t₁/₂): Proportional to [R]₀ (t₁/₂ = [R]₀/2k) → Zero order. Independent of [R]₀ (t₁/₂ = 0.693/k) → First order.',
              'Clue 3 (From Units of k): Use (mol L⁻¹)¹⁻ⁿ s⁻¹ → n=0: mol L⁻¹ s⁻¹; n=1: s⁻¹; n=2: L mol⁻¹ s⁻¹; n=3: L² mol⁻² s⁻¹.'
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
            title: 'Solve ANY ΔTb, ΔTf, Molar Mass, or Van’t Hoff Factor (i) Numerical',
            isBackup: false,
            simpleExplain:
              'Every boiling-point or freezing-point numerical uses the exact same template—just watch which variable is unknown (M₂, ΔT, w₂, or i):',
            howToSolve: [
              'Step 1 — Label Given Data: Solute mass = w₂ (g), Solvent mass = w₁ (g), Boiling rise ΔTb = Tb − T°b, Freezing drop ΔTf = T°f − Tf (for pure water T°f = 273.15 K, T°b = 373.15 K).',
              'Step 2 — Check Van’t Hoff Factor (i): Non-electrolyte (glucose, urea, sucrose, glycol) → i = 1. Complete dissociation → i = number of ions (NaCl = 2, CaCl₂ = 3, K₂SO₄ = 3). Complete dimerisation (acids in benzene) → i = 0.5.',
              'Step 3 — Solve for Unknown: Use ΔT = i × K × (w₂ × 1000) / (M₂ × w₁). If asked for % dissociation (α) after finding i → α = (i − 1) / (n − 1); for dimerisation → α = 2(1 − i).'
            ],
            equations: [
              'ΔTb = i × Kb × (w₂ × 1000) / (M₂ × w₁)   |   ΔTf = i × Kf × (w₂ × 1000) / (M₂ × w₁)',
              'i = Normal molar mass / Observed molar mass   |   α(dissociation) = (i − 1) / (n − 1)'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: '45 g of ethylene glycol (M = 62 g/mol) is mixed with 600 g of water (Kf = 1.86 K kg/mol). Calculate the freezing point depression and freezing point of the solution.',
              answer:
                'Non-electrolyte → i = 1. ΔTf = 1.86 × (45 × 1000) / (62 × 600) = 2.25 K.\nFreezing point = 273.15 − 2.25 = 270.9 K.'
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
            title: 'Solve ANY Resistance / Cell Constant / Molar Conductivity Numerical',
            isBackup: false,
            simpleExplain:
              'Just connect Resistance (R), Cell Constant (G*), Conductivity (κ), and Molar Conductivity (Λm) in one straight chain:',
            howToSolve: [
              'Step 1 — Find Cell Constant (if 2 solutions are used in the same cell): G* = R₁ × κ₁ (G* is fixed for that cell!).',
              'Step 2 — Find Conductivity of the target solution: κ = G* / R (units: S cm⁻¹).',
              'Step 3 — Convert to Molar Conductivity: Λm = (κ × 1000) / M (units: S cm² mol⁻¹).'
            ],
            equations: [
              'G* = l / A = R × κ   ⇒   κ = G* / R   ⇒   Λm = (κ × 1000) / M'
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
            title: 'Solve ANY Faraday’s Law Electrolysis Numerical',
            isBackup: true,
            simpleExplain:
              'Every electrolysis numerical just converts electric charge Q = I × t into moles of electrons (Q / 96500) and then into mass of metal:',
            howToSolve: [
              'Step 1 — Write the reduction half-equation to find n (electrons per 1 mole of product: Ag⁺ = 1, Cu²⁺/Zn²⁺/Ni²⁺ = 2, Al³⁺ = 3, MnO₄⁻→Mn²⁺ = 5, Cr₂O₇²⁻→2Cr³⁺ = 6).',
              'Step 2 — Charge for 1 mole = n × F = n × 96500 C.',
              'Step 3 — For current I (amp) flowing for time t (ALWAYS convert minutes/hours to SECONDS): w = (Molar mass × I × t) / (n × 96500).'
            ],
            equations: [
              'Q = I × t   |   w = (M × I × t) / (n × 96500)   |   Charge for 1 mol = n × 96500 C'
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
                answer: 't = 600 s, n = 2 (Cu²⁺ + 2e⁻ → Cu). w = (63.5 × 1.5 × 600) / (2 × 96500) = 57150 / 193000 = 0.296 g.'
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
            title: 'Solve ANY Initial-Rate Table or Concentration–Time Graph',
            isBackup: false,
            simpleExplain:
              'Works for ANY 2-reactant or 3-reactant experimental table or graph:',
            howToSolve: [
              'From a Rate Table: Pick two rows where [B] stays constant; divide Rate₂ / Rate₁ = ([A]₂ / [A]₁)ˣ to find order x (doubling [A] → 1× rate means x=0; 2× rate means x=1; 4× rate means x=2; 8× rate means x=3). Repeat keeping [A] fixed to find y.',
              'Write Rate Law & Find k: Rate = k[A]ˣ[B]ʸ; Overall order n = x + y; units of k = (mol L⁻¹)¹⁻ⁿ s⁻¹; plug any row into the rate law to solve for k.',
              'From a Graph: Linear [R] vs t (slope −k) = Zero order; Linear ln[R] vs t (slope −k) = First order.'
            ],
            equations: [
              'Rate = k [A]ˣ [B]ʸ   |   Overall order n = x + y   |   Units of k = (mol L⁻¹)¹⁻ⁿ s⁻¹'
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
            title: 'Oxides vs Fluorides, Catalysis & Lanthanoid Contraction',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'Account for: (i) Highest fluoride of Mn is MnF₄ whereas highest oxide is Mn₂O₇, (ii) Transition metals act as catalysts, (iii) Lanthanoid contraction.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Oxides vs Fluorides==: ==Oxygen forms multiple (pπ–dπ) bonds== with transition metals (stabilising +7 in ==Mn₂O₇==), whereas ==fluorine forms only single bonds== (capping Mn at ==MnF₄==).',
              '==Catalytic property==: Ability to show ==variable oxidation states== (forming reaction intermediates) and provide a ==large surface area== for reactant adsorption.',
              '==Lanthanoid contraction==: ==Poor shielding by 4f electrons== shrinks radii from La to Lu, giving 4d & 5d pairs (==Zr/Hf==) nearly identical radii and decreasing basicity of hydroxides.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why is the highest oxidation state of a transition metal usually exhibited in its oxide rather than its fluoride?',
              answer: '==Oxygen forms multiple bonds (pπ–dπ)== with metals (Mn₂O₇ has +7), whereas ==fluorine forms only single bonds== (MnF₄ has +4).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Account for: (i) Highest fluoride of Mn is MnF₄ whereas highest oxide is Mn₂O₇, (ii) Transition metals show catalytic properties.',
                answer:
                  '(i) ==Oxygen forms multiple bonds== with Mn; ==fluorine forms only single bonds==.\n(ii) ==Variable oxidation states== (form intermediates) and ==large surface area==.'
              }
            ]
          },
          {
            id: '3m-4-2',
            code: '4.2',
            title: 'Complete & Balance ANY KMnO₄ / K₂Cr₂O₇ Ionic Equation',
            isBackup: false,
            simpleExplain:
              'Use this 3-step electron-exchange method to balance ANY KMnO₄ or K₂Cr₂O₇ ionic equation cleanly without memorising coefficients:',
            howToSolve: [
              'Step 1 — Write Oxidiser Electron Gain: Acidic MnO₄⁻ → Mn²⁺ (gains 5 e⁻); Acidic Cr₂O₇²⁻ → 2Cr³⁺ (gains 6 e⁻).',
              'Step 2 — Write Reducer Electron Loss: Fe²⁺ → Fe³⁺ (loses 1 e⁻); C₂O₄²⁻ → 2CO₂, 2I⁻ → I₂, S²⁻ → S, or NO₂⁻ → NO₃⁻ (each loses 2 e⁻).',
              'Step 3 — Cross-Multiply & Balance O/H: Match electrons lost = electrons gained, add H₂O on the side missing oxygen, and add H⁺ on the opposite side!'
            ],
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
            title: 'Predict SN1 vs SN2 & Major Monohalo Products (ANY Substrate)',
            isBackup: false,
            simpleExplain:
              'Four universal rules let you rank ANY pair of halides AND predict the major product of ANY halogenation/HX addition reaction:',
            howToSolve: [
              'SN1 Speed Rule (Carbocation Stability): Faster for 3° > 2° > 1°, and MUCH faster for allylic/benzylic halides (resonance-stabilised carbocation — two phenyl rings > one phenyl ring!). Leaving group: R–I > R–Br > R–Cl. Gives racemisation.',
              'SN2 Speed Rule (Least Crowding): Faster for Methyl > 1° > 2° > 3° (open backside for attack). Leaving group: R–I > R–Br > R–Cl. Gives Walden inversion.',
              'Why ANY Haloarene Resists SN: (1) Resonance gives C–X partial double-bond character, (2) sp² carbon holds X tighter, (3) Phenyl cation is unstable, (4) Electron-rich benzene ring repels nucleophiles. (Adding –NO₂ at ortho/para speeds it up!)',
              'Major Product Rules: (a) Alkene + HX (no peroxide) → Markovnikov (X goes to C=C carbon with FEWER H atoms); (b) Alkene + HBr + peroxide → Anti-Markovnikov (Br goes to MORE H carbon); (c) Br₂ / heat or UV on alkylbenzene → benzylic substitution (carbon attached to ring); (d) HCl/heat swaps aliphatic –OH → –Cl, NEVER phenolic –OH.'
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
                answer: 'C₆H₅CH(Cl)C₆H₅ — forms a carbocation stabilised by resonance with TWO benzene rings (more stable than benzyl cation).'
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
            title: 'Halogen Exchange & Coupling Reactions (Finkelstein, Swarts, Wurtz–Fittig, Sandmeyer)',
            marksTag: '3 Marks • 4 Reactions',
            isBackup: false,
            askedAs:
              'Write equations for Finkelstein, Swarts, Wurtz–Fittig, and Sandmeyer reactions. Why is dry acetone used in Finkelstein?',
            answerLabel: 'Answer (4 Named Reactions)',
            answerPoints: [
              '==Finkelstein reaction== (to make ==alkyl iodides R–I==): R–Cl/Br + ==NaI in dry acetone== → R–I + NaX. ==Dry acetone precipitates NaCl/NaBr==, driving the equilibrium forward (Le Chatelier’s principle).',
              '==Swarts reaction== (to make ==alkyl fluorides R–F==): R–Cl/Br + ==AgF / Hg₂F₂== → R–F + AgX.',
              '==Wurtz–Fittig reaction== (aryl + alkyl chain in ==dry ether==): Ar–X + R–X + 2Na → ==Ar–R== + 2NaX. (==Fittig== joins 2 Ar–X → biphenyl; ==Wurtz== joins 2 R–X → alkane.)',
              '==Sandmeyer reaction== (replace ==–N₂⁺Cl⁻==): + ==Cu₂Cl₂/HCl== → Ar–Cl; + ==Cu₂Br₂/HBr== → Ar–Br; + ==CuCN/KCN== → Ar–CN.'
            ],
            equations: [
              'Finkelstein: R–Cl/Br + NaI —(dry acetone)→ R–I + NaX   |   Swarts: R–Cl/Br + AgF → R–F + AgX',
              'Wurtz–Fittig: Ar–X + R–X + 2Na —(dry ether)→ Ar–R + 2NaX',
              'Sandmeyer: Ar–N₂⁺Cl⁻ + Cu₂Cl₂/HCl → Ar–Cl + N₂'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write equations for: (i) Swarts reaction to make ethyl fluoride, (ii) Wurtz–Fittig reaction to make toluene.',
              answer:
                '(i) ==CH₃CH₂Br + AgF → CH₃CH₂F + AgBr==.\n(ii) ==C₆H₅Br + CH₃Br + 2Na —(dry ether)→ C₆H₅CH₃ + 2NaBr==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Why is dry acetone used as a solvent in Finkelstein reaction?',
                answer: '==NaCl / NaBr precipitates out in dry acetone==, shifting equilibrium forward (==Le Chatelier’s principle==) to give high yield of R–I.'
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
            title: 'Basicity & pKb Order of Amines (Gas vs Aqueous & Aromatic)',
            marksTag: '3 Marks • Compare + Rules',
            isBackup: false,
            askedAs:
              'Arrange given amines in order of basic strength / pKb in aqueous or gas phase. Why is pKb of aniline higher than methylamine?',
            comparisonTable: {
              headers: ['Medium / Group', 'Basic Strength Order', 'Main Factor'],
              rows: [
                ['Gas phase', '==3° > 2° > 1° > NH₃==', 'Only ==+I inductive push== matters.'],
                ['Water — Methylamines', '==2° > 1° > 3° > NH₃ (213)==', '+I effect + ==H-bond solvation== + steric crowding.'],
                ['Water — Ethylamines', '==2° > 3° > 1° > NH₃ (231)==', 'Bigger ethyl groups make +I beat solvation between 3° & 1°.']
              ]
            },
            answerLabel: 'Aromatic vs Aliphatic Rule',
            answerPoints: [
              '==Aniline is weaker (higher pKb)== than aliphatic amines because its ==N lone pair is delocalised into the benzene ring by resonance==.',
              'On substituted anilines: ==EDG (–CH₃, –OCH₃)== ==increases basicity==; ==EWG (–NO₂, –Cl)== ==decreases basicity==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Arrange in increasing order of basic strength in aqueous solution: C₆H₅NH₂, C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N.',
              answer: '==C₆H₅NH₂ < C₂H₅NH₂ < (C₂H₅)₃N < (C₂H₅)₂NH== (aniline weakest; ethylamines follow ==231== order).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Why is pKb of aniline higher than that of methylamine?',
                answer: 'Higher pKb means ==weaker base==. In aniline, the ==N lone pair is delocalised into the benzene ring by resonance==, whereas +I effect of –CH₃ increases electron density on N in methylamine.'
              }
            ]
          },
          {
            id: '3m-6-2',
            code: '6.2',
            title: 'Amines Conversion Toolkit: Diazonium Hub, Gabriel, Hoffmann, Acetylation & Carbylamine',
            isBackup: false,
            simpleExplain:
              'Think of Aniline → Diazonium Salt (NaNO₂ + HCl, 273–278 K) as a central roundabout that reaches almost ANY benzene derivative in 1 step:',
            howToSolve: [
              'Diazonium Hub (C₆H₅N₂⁺Cl⁻ → target): + Cu₂Cl₂/HCl → C₆H₅Cl; + Cu₂Br₂/HBr → C₆H₅Br; + CuCN/KCN → C₆H₅CN; + KI → C₆H₅I; + HBF₄/heat → C₆H₅F; + H₃PO₂/H₂O (or C₂H₅OH) → Benzene; + warm H₂O → Phenol; + Phenol/OH⁻ → Orange azo dye.',
              'Step-Down by 1 Carbon (Amide → Amine): Hoffmann Bromamide (R–CONH₂ + Br₂ + 4NaOH → R–NH₂).',
              'Pure 1° Aliphatic Amine ONLY: Gabriel Phthalimide (fails for aniline because aryl halides don’t undergo SN2).',
              'Protect / Calm Down –NH₂ on Aniline: Acetylation with (CH₃CO)₂O / pyridine → Acetanilide (C₆H₅NHCOCH₃) so monobromination/mononitration happens cleanly.',
              'Detect ANY 1° Amine (aliphatic OR aromatic): Carbylamine test (CHCl₃ + alc. KOH, heat → foul-smelling isocyanide R–NC; 2° & 3° fail).'
            ],
            equations: [
              'Diazotisation: C₆H₅NH₂ + NaNO₂ + 2HCl —(273–278 K)→ C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O',
              'Hoffmann Bromamide: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O',
              'Acetylation: C₆H₅NH₂ + (CH₃CO)₂O —(pyridine)→ C₆H₅NHCOCH₃ (Acetanilide) + CH₃COOH',
              'Carbylamine (1° only): R–NH₂ + CHCl₃ + 3KOH (heat) → R–NC + 3KCl + 3H₂O'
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
        chapterName: 'Biomolecules — Amino Acids, Proteins & Nucleic Acids (Ch 10)',
        isBackup: false,
        items: [
          {
            id: '3m-7-1',
            code: '2.1',
            title: 'Essential vs Non-Essential Amino Acids & Zwitterion',
            marksTag: '3 Marks • Compare + Points',
            isBackup: false,
            askedAs:
              'Differentiate essential and non-essential amino acids with examples. Why are amino acids amphoteric and high-melting? Name the optically inactive amino acid.',
            comparisonTable: {
              headers: ['Aspect', 'Essential Amino Acids', 'Non-Essential Amino Acids'],
              rows: [
                ['Body synthesis', '==Cannot be synthesised== in the human body; must be taken in ==diet==.', '==Can be synthesised== inside the human body.'],
                ['Examples', '==Valine, Leucine, Lysine== (10 total).', '==Glycine, Alanine, Glutamic acid== (10 total).']
              ]
            },
            answerLabel: 'Why Amino Acids Are Amphoteric & High-Melting',
            answerPoints: [
              'In aqueous solution, amino acids form a dipolar ==zwitterion (⁺H₃N–CH(R)–COO⁻)== because –COOH loses H⁺ and –NH₂ gains H⁺.',
              'Due to ==both acidic (–NH₃⁺) and basic (–COO⁻) centres==, amino acids are ==amphoteric== (react with both acids and bases).',
              'Strong ==electrostatic forces between zwitterions== give them ==high melting points== and ==water solubility==. ==Glycine== is the only ==optically inactive== natural α-amino acid (has no chiral carbon).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why do amino acids behave like salts (high melting point, water-soluble) rather than simple amines or acids?',
              answer:
                'Because they exist as dipolar ==zwitterions (⁺H₃N–CH(R)–COO⁻)== held together by strong ==ionic/electrostatic attractions==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Name the only optically inactive naturally occurring α-amino acid and state why it is optically inactive.',
                answer: '==Glycine== — its α-carbon is attached to two H atoms, so it has ==no chiral carbon==.'
              }
            ]
          },
          {
            id: '3m-7-2',
            code: '2.2',
            title: 'Fibrous vs Globular Proteins & Peptide Linkage',
            marksTag: '3 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Differentiate fibrous and globular proteins with examples. Define peptide linkage.',
            comparisonTable: {
              headers: ['Aspect', 'Fibrous Proteins', 'Globular Proteins'],
              rows: [
                ['Shape & structure', 'Polypeptide chains run ==parallel== and are held by H and disulphide bonds into ==fibre-like (thread)== structures.', 'Polypeptide chains ==coil around== to give a ==spherical (compact)== shape.'],
                ['Solubility in water', 'Generally ==insoluble in water==.', 'Usually ==soluble in water==.'],
                ['Examples', '==Keratin== (hair, wool, silk), ==myosin== (muscles).', '==Insulin==, ==albumins==, ==haemoglobin== (oxygen carrier).']
              ]
            },
            answerLabel: 'Peptide Linkage Definition',
            answerPoints: [
              '==Peptide linkage== is the ==amide bond (–CO–NH–)== formed between the ==–COOH group== of one α-amino acid and the ==–NH₂ group== of another, with elimination of one ==H₂O molecule==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate fibrous and globular proteins (1 structural point + 1 example each).',
              answer:
                '==Fibrous==: parallel thread-like, ==insoluble== (==keratin, myosin==). ==Globular==: folded spherical, ==soluble== (==insulin, haemoglobin==).'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Name the protein and its shape present as the oxygen carrier in the human body.',
                answer: '==Haemoglobin== — ==globular== protein.'
              }
            ]
          },
          {
            id: '3m-7-3',
            code: '2.3',
            title: 'Denaturation of Proteins',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'What is denaturation of proteins? Give an example. Which structure stays intact during denaturation? Where does the water go after boiling an egg?',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              'When a native protein undergoes ==physical change (heat)== or ==chemical change (pH change)==, its ==hydrogen bonds are disturbed==, causing globules to unfold and helices to uncoil — the protein loses its ==biological activity==. This is ==denaturation== (e.g. ==coagulation of egg white== on boiling, ==curdling of milk== by lactic acid).',
              'During denaturation, ==secondary (2°) and tertiary (3°) structures are destroyed==, while the ==primary (1°) structure (amino acid sequence & peptide bonds) remains intact==.',
              'On boiling an egg, the ==water present in the egg is absorbed (bound) by the unfolded, coagulated protein chains via H-bonding==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Which level of protein structure remains intact during denaturation? Give one everyday example.',
              answer:
                '==Primary (1°) structure== stays intact; 2° and 3° structures are lost. Example: ==boiling of egg white== or ==curdling of milk==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'What is the effect of denaturation on the structure of proteins?',
                answer:
                  '==2° and 3° structures are destroyed== (protein unfolds and loses biological activity), while ==1° structure remains intact==.'
              }
            ]
          },
          {
            id: '3m-7-4',
            code: '2.4',
            title: 'Secondary Structure of Proteins: α-Helix vs β-Pleated Sheet',
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Differentiate between α-helix and β-pleated sheet structure of proteins.',
            comparisonTable: {
              headers: ['Aspect', 'α-Helix Structure', 'β-Pleated Sheet Structure'],
              rows: [
                ['Folding pattern', 'Single polypeptide chain coils into a ==right-handed spiral (screw)==.', 'Polypeptide chains lie ==side by side (stretched out)== like a pleated sheet.'],
                ['H-bonding type', '==Intramolecular H-bonds== between ==–NH== of one turn and ==–C=O== of adjacent turn in the same chain.', '==Intermolecular H-bonds== between adjacent parallel/antiparallel peptide chains.']
              ]
            },
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'State one structural difference between α-helix and β-pleated sheet structures of proteins.',
              answer:
                '==α-Helix== is a ==right-handed spiral== stabilised by ==intramolecular H-bonds==; ==β-pleated sheet== has stretched chains held side-by-side by ==intermolecular H-bonds==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which type of bonding stabilises the α-helix structure of proteins?',
                answer: '==Intramolecular hydrogen bonding== between ==–NH== and ==–C=O== groups of the same polypeptide chain.'
              }
            ]
          },
          {
            id: '3m-7-5',
            code: '4.1',
            title: 'Nucleoside vs Nucleotide & Phosphodiester Linkage',
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Differentiate between a nucleoside and a nucleotide. Name the linkage joining nucleotides.',
            comparisonTable: {
              headers: ['Aspect', 'Nucleoside', 'Nucleotide'],
              rows: [
                ['Composition', '==Nitrogenous base + Pentose sugar== (no phosphate).', '==Nitrogenous base + Pentose sugar + Phosphate group==.'],
                ['Bond / Unit', 'Sugar + Base linked at C-1′ carbon.', 'Formed by linking ==phosphoric acid== to C-5′ of nucleoside; monomer of DNA/RNA.']
              ]
            },
            answerLabel: 'Linkage Joining Nucleotides',
            answerPoints: [
              'Nucleotides are joined together by ==phosphodiester linkage== between the ==5′ and 3′ carbon atoms== of the pentose sugars.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'What is the difference between a nucleoside and a nucleotide? Name the bond linking two nucleotides.',
              answer:
                '==Nucleoside== = Base + Sugar. ==Nucleotide== = Base + Sugar + Phosphate. Joined by ==phosphodiester linkage==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Name the linkage which holds two nucleotides together in a polynucleotide chain.',
                answer: '==Phosphodiester linkage== (between 5′ and 3′ carbons of pentose sugar).'
              }
            ]
          },
          {
            id: '3m-7-6',
            code: '4.2',
            title: 'DNA vs RNA & Complete Hydrolysis Products',
            marksTag: '3 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Give two structural differences between DNA and RNA. Write the products of complete hydrolysis of DNA or RNA.',
            comparisonTable: {
              headers: ['Aspect', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)'],
              rows: [
                ['Pentose sugar', 'Contains ==β-D-2-deoxyribose== sugar.', 'Contains ==β-D-ribose== sugar.'],
                ['Nitrogenous bases', '==Adenine (A), Guanine (G), Cytosine (C), Thymine (T)==.', '==Adenine (A), Guanine (G), Cytosine (C), Uracil (U)==.'],
                ['Strand structure', 'Usually ==double-stranded helix==.', 'Usually ==single-stranded==.']
              ]
            },
            answerLabel: 'Products of Complete Hydrolysis',
            answerPoints: [
              'Complete hydrolysis of ==DNA or RNA== yields three products: a ==pentose sugar== (deoxyribose or ribose), ==phosphoric acid (H₃PO₄)==, and ==nitrogenous heterocyclic bases==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Write the three products obtained on complete hydrolysis of DNA.',
              answer:
                '(1) ==β-D-2-deoxyribose sugar==, (2) ==Phosphoric acid (H₃PO₄)==, and (3) ==Nitrogenous bases (A, G, C, T)==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Write two structural differences between DNA and RNA.',
                answer:
                  '(1) Sugar: ==deoxyribose (DNA)== vs ==ribose (RNA)==.\n(2) Base: ==Thymine (DNA)== vs ==Uracil (RNA)== (and DNA is double-stranded, RNA is single-stranded).'
              }
            ]
          },
          {
            id: '3m-7-7',
            code: '4.3',
            title: 'Complementary Strands of DNA',
            marksTag: '2 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'The two strands of DNA are not identical but are complementary. Explain.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              'The two strands of DNA are held together by ==specific hydrogen bonding== between nitrogenous bases — ==never between identical bases==.',
              '==Adenine (A)== pairs exclusively with ==Thymine (T)== through ==2 hydrogen bonds (A = T)==.',
              '==Guanine (G)== pairs exclusively with ==Cytosine (C)== through ==3 hydrogen bonds (G ≡ C)== — so knowing one strand automatically fixes the sequence of the other (==complementary, not identical==).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'If one DNA strand has the sequence 5′-ATGCAT-3′, write the complementary strand and explain why the two strands are complementary.',
              answer:
                'Complementary strand: ==3′-TACGTA-5′==. They are complementary because H-bonding pairs only ==A=T (2 H-bonds)== and ==G≡C (3 H-bonds)==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'The two strands of DNA are not identical but are complementary. Explain.',
                answer:
                  'Specific H-bonding pairs ==Adenine with Thymine (A=T, 2 H-bonds)== and ==Guanine with Cytosine (G≡C, 3 H-bonds)==, so the sequences complement rather than copy each other.'
              }
            ]
          }
        ]
      },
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
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Write two differences between order of reaction and molecularity of reaction. What is a pseudo-first-order reaction?',
            comparisonTable: {
              headers: ['Aspect', 'Order of Reaction', 'Molecularity of Reaction'],
              rows: [
                ['Nature & value', '==Experimental== quantity; can be ==zero, fractional, or integer==.', '==Theoretical== concept; always a ==positive whole number (1, 2, 3)==.'],
                ['Reaction type', 'Applies to ==both elementary and complex== reactions.', 'Applies ==only to elementary (single-step)== reactions; meaningless for complex ones.']
              ]
            },
            answerLabel: 'Pseudo-First-Order & Units of k',
            answerPoints: [
              '==Pseudo-first-order reaction==: A higher-order reaction that behaves like ==first order== because one reactant (usually ==water==) is in ==large excess== (e.g. ==acid hydrolysis of ethyl acetate==, ==inversion of cane sugar==).',
              '==Units of k==: Formula ==(mol L⁻¹)¹⁻ⁿ s⁻¹== → Zero order: ==mol L⁻¹ s⁻¹==; First order: ==s⁻¹==; Second order: ==L mol⁻¹ s⁻¹==.'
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
            title: 'Find Unpaired Electrons & Magnetic Moment for ANY 3d Ion (Z = 21 to 30)',
            isBackup: false,
            simpleExplain:
              'Don’t memorise a table blindly—use this 3-step method to find n and μ for ANY atomic number Z = 21 to 30:',
            howToSolve: [
              'Step 1 — Get 3d electrons fast: Take (Last digit of Z) + 2 − (ion charge) = total 3d electrons! Example: Co²⁺ (Z = 27) → 7 + 2 − 2 = 7 → 3d⁷. Cr³⁺ (Z = 24) → 4 + 2 − 3 = 3 → 3d³. (Works for ALL Z = 21–30 ions because 4s² empties first!)',
              'Step 2 — Count Unpaired Electrons (n): If d-count ≤ 5, then n = d-count (d¹→1, d²→2, d³→3, d⁴→4, d⁵→5). If d-count > 5, then n = 10 − d-count (d⁶→4, d⁷→3, d⁸→2, d⁹→1, d¹⁰→0)!',
              'Step 3 — Magnetic Moment: μ = √(n(n + 2)) BM → n=1: 1.73, n=2: 2.83, n=3: 3.87, n=4: 4.90, n=5: 5.92 BM. (In water, Cr³⁺ [3d³] is extra stable due to half-filled t₂g³!)'
            ],
            equations: [
              '3d electrons (for Z = 21–30) = (Z − 18) − ion charge   |   μ = √(n(n + 2)) BM'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Calculate the spin-only magnetic moment of M²⁺(aq) ion if its atomic number is 27.',
              answer: '3d electrons = (27 − 18) − 2 = 7 (3d⁷). Since 7 > 5, n = 10 − 7 = 3. μ = √(3 × 5) = √15 = 3.87 BM.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Calculate the number of unpaired electrons in Mn³⁺, Cr³⁺, V³⁺ and Ti³⁺. Which one is most stable in aqueous solution?',
                answer: 'Mn³⁺ (3d⁴, n=4), Cr³⁺ (3d³, n=3), V³⁺ (3d², n=2), Ti³⁺ (3d¹, n=1). Cr³⁺ is most stable in aqueous solution due to half-filled t₂g³ configuration.'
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
            title: 'Organic Conversion Toolkit (Solve ANY 1–2 Step Haloalkane Conversion)',
            isBackup: false,
            simpleExplain:
              'Treat organic conversions like LEGO blocks—just pick the reagent that does the exact move you need:',
            howToSolve: [
              'Move Double Bond → Halide: Add Br to middle carbon = HBr (Markovnikov); add Br to end carbon (C-1) = HBr + peroxide (anti-Markovnikov).',
              'Swap Halogen: –Cl/Br → –I = NaI/dry acetone (Finkelstein); –Cl/Br → –F = AgF (Swarts).',
              'Swap Alcohol ↔ Halide ↔ Alkene: R–OH → R–Cl = SOCl₂; R–X → R–OH = aq. KOH; R–X → Alkene = alc. KOH (dehydrohalogenation).',
              'Change Carbon Chain Length: Add +1 carbon = alc. KCN (makes R–CN → hydrolyse to R–COOH or reduce to R–CH₂NH₂); Double the chain = Na / dry ether (Wurtz); Attach –CH₃ to chlorobenzene = CH₃Cl / anhyd. AlCl₃ (Friedel–Crafts).'
            ],
            equations: [
              'End-carbon halide: CH₃–CH=CH₂ —(HBr / peroxide)→ CH₃–CH₂–CH₂Br —(AgF)→ CH₃–CH₂–CH₂F',
              'Step-up +1 carbon: R–OH —(SOCl₂)→ R–Cl —(alc. KCN)→ R–CN   |   Double chain: 2 R–Br + 2Na —(dry ether)→ R–R'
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
            title: 'Hinsberg Test (1°, 2°, 3° Amines) & Aniline Reasoning',
            marksTag: '2 Marks • Compare + Reasons',
            isBackup: false,
            askedAs:
              'How do you distinguish 1°, 2°, and 3° amines using Hinsberg reagent? Why does aniline not undergo Friedel–Crafts reaction?',
            comparisonTable: {
              headers: ['Amine Class', 'Reaction with Hinsberg Reagent (C₆H₅SO₂Cl)', 'Solubility in aq. KOH'],
              rows: [
                ['==1° Amine (R–NH₂)==', 'Forms ==N-alkylbenzenesulphonamide== (has acidic N–H).', '==SOLUBLE== in aq. KOH.'],
                ['==2° Amine (R₂NH)==', 'Forms ==N,N-dialkylbenzenesulphonamide== (no acidic H).', '==INSOLUBLE== in aq. KOH.'],
                ['==3° Amine (R₃N)==', '==NO reaction== with Hinsberg reagent.', '—']
              ]
            },
            answerLabel: 'Key Aniline Reasons',
            answerPoints: [
              '==No Friedel–Crafts==: Basic aniline forms a salt with Lewis acid ==AlCl₃ (C₆H₅NH₂⁺–AlCl₃⁻)==, giving N a positive charge that ==strongly deactivates the ring==.',
              '==Insoluble in water==: Bulky ==hydrophobic phenyl group== blocks H-bonding with water (unlike ethylamine). Nitration gives ==47% meta== due to ==anilinium ion (–NH₃⁺)==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'How will you distinguish between ethylamine (1°), diethylamine (2°), and triethylamine (3°) using Hinsberg reagent?',
              answer:
                'Add ==C₆H₅SO₂Cl==: Ethylamine gives precipitate ==soluble in KOH==; Diethylamine gives precipitate ==insoluble in KOH==; Triethylamine gives ==no reaction==.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Give reasons: (i) Aniline does not undergo Friedel–Crafts reaction, (ii) Ethylamine is soluble in water whereas aniline is not.',
                answer:
                  '(i) Aniline forms a ==salt with Lewis acid AlCl₃==, strongly deactivating the ring.\n(ii) Ethylamine ==forms H-bonds with water==; aniline has a large ==hydrophobic phenyl group==.'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'chem-ch-10',
        chapterName: 'Biomolecules — Vitamins, Enzymes & Hormones (Ch 10)',
        isBackup: false,
        items: [
          {
            id: '2m-5-1',
            code: '3.1',
            title: 'Vitamin Storage Rules (Water-Soluble vs Fat-Soluble)',
            marksTag: '2 Marks • 2 Points',
            isBackup: false,
            askedAs:
              'Why cannot Vitamin C be stored in our body? Which water-soluble vitamin is stored in the liver?',
            answerLabel: 'Answer (2 Key Points)',
            answerPoints: [
              '==Vitamin C== (and B-complex vitamins) is ==water-soluble==, so excess amounts are ==readily excreted in urine== and ==cannot be stored== — it must be supplied regularly in the diet.',
              '==Exception: Vitamin B₁₂== is the only ==water-soluble vitamin stored in the liver==. Fat-soluble vitamins (==A, D, E, K==) are stored in the ==liver and adipose (fat-storing) tissues==.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Why must Vitamin C be supplied regularly in diet? Name the water-soluble vitamin stored in the liver.',
              answer:
                'Vitamin C is ==water-soluble== and ==excreted in urine==. Exception stored in liver: ==Vitamin B₁₂==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Which water-soluble vitamin IS stored in our body (liver)?',
                answer: '==Vitamin B₁₂== (exception among water-soluble B-complex vitamins).'
              }
            ]
          },
          {
            id: '2m-5-2',
            code: '3.2',
            title: 'Vitamin Deficiency Diseases (Complete 7-Disease Reference)',
            marksTag: '2 Marks • Match Table',
            isBackup: false,
            askedAs:
              'Name the vitamin whose deficiency causes night blindness, beriberi, convulsions, pernicious anaemia, scurvy, rickets, or increased blood clotting time.',
            comparisonTable: {
              headers: ['Vitamin (Type)', 'Deficiency Disease', 'Key Exam Tip'],
              rows: [
                ['==Vitamin A== (Fat-soluble)', '==Night blindness== (xerophthalmia)', 'Hardening of cornea; vision in dim light.'],
                ['==Vitamin B₁== (Water-soluble)', '==Beriberi==', 'Loss of appetite, retarded growth.'],
                ['==Vitamin B₆== (Water-soluble)', '==Convulsions==', 'Tested in Sahodaya 2026!'],
                ['==Vitamin B₁₂== (Water-soluble)', '==Pernicious anaemia==', 'RBC deficiency; stored in liver.'],
                ['==Vitamin C== (Water-soluble)', '==Scurvy==', 'Bleeding gums; excreted in urine.'],
                ['==Vitamin D== (Fat-soluble)', '==Rickets== (children) / Osteomalacia (adults)', 'Bone deformities & soft bones.'],
                ['==Vitamin K== (Fat-soluble)', '==Increased blood clotting time==', 'Tested in Sahodaya 2026!']
              ]
            },
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Name the vitamin whose deficiency causes: (a) Pernicious anaemia, (b) Scurvy.',
              answer: '(a) ==Vitamin B₁₂==.  (b) ==Vitamin C==.'
            },
            pyqs: [
              {
                year: 'Sahodaya 2026',
                prompt: 'Name the vitamin responsible for: (a) Increased blood clotting time, (b) Convulsions.',
                answer: '(a) ==Vitamin K==.  (b) ==Vitamin B₆==.'
              }
            ]
          },
          {
            id: '2m-5-3',
            code: '5.1',
            title: 'Enzymes & Hormone Roles (Blood Glucose & Goitre)',
            marksTag: '2 Marks • Backup',
            isBackup: true,
            askedAs:
              'What are enzymes? Name the hormones that balance blood glucose level or cause goitre when deficient.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Enzymes== are ==biocatalysts== (mostly ==globular proteins==) that speed up biochemical reactions in living organisms — they are ==highly specific== and needed only in tiny amounts.',
              '==Insulin== (lowers high blood glucose) and ==glucagon== (raises low blood glucose) work together to ==balance blood glucose level==.',
              'Deficiency of iodine-containing ==thyroxine== (from thyroid gland) causes ==goitre== (enlargement of the thyroid gland) and lethargy.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Name the pair of hormones that regulates blood glucose level, and the hormone linked to goitre.',
              answer: 'Blood glucose: ==Insulin== & ==Glucagon==. Goitre: deficiency of ==Thyroxine==.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'What are enzymes? Why are they called biocatalysts?',
                answer: '==Enzymes== are ==globular proteins== that speed up biological reactions under mild physiological conditions without being consumed.'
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
  },
  {
    num: 11,
    trap: 'MnO₄⁻ + I⁻ gives I₂ in ACIDIC medium, but IO₃⁻ (iodate) in NEUTRAL / ALKALINE medium.',
    why: 'Classic CBSE 2025/26 trap! Acidic: 2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O. Alkaline/neutral: 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻.'
  },
  {
    num: 12,
    trap: 'Electrolysis of aq NaCl yields Cl₂ (not O₂) at the anode due to overpotential of O₂; EDTA⁴⁻ is hexadentate (2N + 4O).',
    why: 'Higher kinetic voltage is needed to liberate O₂, so Cl⁻ oxidises preferentially. EDTA⁴⁻ coordinates via 2 amine nitrogens and 4 carboxylate oxygens.'
  },
  {
    num: 13,
    trap: 'NaBH₄ reduces C=O selectively (spares esters); B₂H₆ reduces –COOH selectively (spares –NO₂); Fehling oxidises ALIPHATIC aldehydes only.',
    why: 'Aromatic benzaldehyde gives positive Tollens’ test but NEGATIVE Fehling’s test — favourite board distinction trap!'
  }
];
