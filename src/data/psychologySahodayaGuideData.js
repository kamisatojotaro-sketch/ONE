// ============================================================================
// CLASS 12 PSYCHOLOGY (037) — SET A 2026–27 & CBSE HIGH-YIELD VISUAL GUIDE
// ============================================================================
// Tuned directly to Psychology (037) 2026–27 Set A (70 Marks, 33 Questions):
// Sec A: 14×1M MCQs & A/R | Sec B: 5×2M VSA | Sec C: 4×3M SA | Sec D: 4×4M LA-I
// Sec E: 2×6M LA-II | Sec F: 2 Case Studies (1+2M each = 6M)
// ============================================================================

export const PSYCHOLOGY_EXAM_BLUEPRINT = [
  { sec: 'Sec A', detail: '14 MCQs & A/R', marks: '14M' },
  { sec: 'Sec B', detail: '5 VSA (2M)', marks: '10M' },
  { sec: 'Sec C', detail: '4 SA (3M)', marks: '12M' },
  { sec: 'Sec D', detail: '4 LA-I (4M)', marks: '16M' },
  { sec: 'Sec E', detail: '2 LA-II (6M)', marks: '12M' },
  { sec: 'Sec F', detail: '2 Case Studies', marks: '6M' }
];

export const PSYCHOLOGY_CHAPTER_INDEX = [
  { id: 'psy-ch-1', num: 1, name: 'Variations in Psychological Attributes' },
  { id: 'psy-ch-2', num: 2, name: 'Self and Personality' },
  { id: 'psy-ch-3', num: 3, name: 'Meeting Life Challenges' },
  { id: 'psy-ch-4', num: 4, name: 'Psychological Disorders' },
  { id: 'psy-ch-5', num: 5, name: 'Therapeutic Approaches' },
  { id: 'psy-ch-6', num: 6, name: 'Attitude and Social Cognition' },
  { id: 'psy-ch-7', num: 7, name: 'Social Influence and Group Processes' }
];

export const PSYCHOLOGY_SAHODAYA_SECTIONS = [
  {
    id: '6m',
    label: '6 Marks',
    fullTitle: '6-Mark Long Answer Questions (Section E)',
    subtitle: '2 long answers (~200 words, both with OR choice) — Ch 1 (Assessment/IQ/Intellectual Disability) & Ch 7 (Tuckman Stages/Group Features) + core rotations Ch 2/4/5.',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Variations in Psychological Attributes (Ch 1)',
        isBackup: false,
        items: [
          {
            id: 'psy-6m-1-1',
            code: '1.1',
            title: 'Psychological Tests (Characteristics), IQ NPC Bell Curve & 4 Levels of Intellectual Disability',
            isBackup: false,
            simpleExplain:
              'A psychological test is a fair, objective ruler for measuring traits like IQ or personality — it must be Reliable (consistent), Valid (measures what it claims), and Standardised (same rules & Norms). On the IQ Bell Curve (Mean = 100), IQ > 130 is Gifted and IQ < 70 is Intellectual Disability.',
            howToSolve: [
              'What is a Psychological Test & Its 5 Characteristics: Objective, standardised measure of a sample of behaviour. Explain all 5: (1) Objectivity (same score no matter who grades it), (2) Standardisation (uniform instructions, timing & scoring), (3) Reliability (consistency across retests/halves — Test–Retest & Split-Half), (4) Validity (actually measures the trait it claims to measure), (5) Norms (average reference scores of a representative group). Give examples: Stanford–Binet, Raven’s Progressive Matrices (culture-fair/non-verbal), MMPI.',
              'Intellectual Disability (IQ < 70 + deficits in adaptive behaviour, onset before age 18) — All 4 Levels (Memorise Exact IQ Cutoffs!):',
              '• Mild (IQ 55–69): Slower development, can hold jobs & live independently with slight support.',
              '• Moderate (IQ 40–54): Lag in language/motor skills, can learn simple self-care & work under supervision.',
              '• Severe (IQ 25–39) & Profound (IQ < 25): Major physical/speech deficits, need lifelong care & supervision. Causes: Chromosomal/genetic (Down’s syndrome), prenatal infections/malnutrition, birth trauma.',
              'IQ Formula & Giftedness: IQ = (MA / CA) × 100 (William Stern). Mean = 100, Average (90–109) = ~50%, Gifted (IQ ≥ 130) = 2.2% (Renzulli’s 3-ring model: High Ability + High Creativity + High Commitment).'
            ],
            equations: [
              'IQ = (MA / CA) × 100   |   Average: 90–109 (~50%)   |   Gifted: ≥ 130 (2.2%)   |   Deficiency: < 70 (2.2%)'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'What is a psychological test? Explain its main characteristics (objectivity, standardisation, reliability, validity, norms) with suitable examples.',
              answer:
                '• Definition: An objective and standardised measure of an individual’s mental or behavioural characteristics.\n• Characteristics: (1) Objectivity — independent of scorer bias; (2) Standardisation — uniform administration and scoring procedures; (3) Reliability — consistency of scores (test–retest, split-half); (4) Validity — measures what it intends to measure; (5) Norms — standard average scores for comparison.\n• Examples: Raven’s Progressive Matrices (non-verbal, culture-fair), Wechsler scales, MMPI.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'What is a psychological test? Explain its main characteristics with suitable examples. (OR) What is intellectual disability? Describe its four levels and mention one cause.',
                answer: 'Psychological test: objective standardised measure with objectivity, standardisation, reliability, validity, norms. Intellectual disability (IQ < 70 + adaptive deficits): Mild (55–69), Moderate (40–54), Severe (25–39), Profound (< 25). Cause: genetic/chromosomal abnormality (e.g. Down’s syndrome) or prenatal brain injury.'
              }
            ]
          },
          {
            id: 'psy-6m-1-2',
            code: '1.2',
            title: 'PASS Model of Intelligence (3 Brain Units — Backup 6M Rotation)',
            isBackup: true,
            simpleExplain:
              'Das, Naglieri & Kirby’s PASS model explains intelligence as three brain teams working together: waking up your focus (Arousal/Attention), sorting patterns or order (Simultaneous & Successive), and making a game plan (Planning).',
            howToSolve: [
              'Unit 1 — Arousal / Attention (Brain Stem & Thalamus): Optimal arousal keeps you focused on relevant details (too high or too low hurts performance).',
              'Unit 2 — Simultaneous & Successive Processing (Occipital–Parietal–Temporal Lobes): Simultaneous links pieces into one holistic pattern (Raven’s Progressive Matrices); Successive recalls items in serial order (digits, multiplication tables).',
              'Unit 3 — Planning (Prefrontal Cortex): Sets goals, picks strategies, monitors results — assessed via CAS (Cognitive Assessment System, ages 5–18).'
            ],
            equations: [
              'PASS = Planning + Arousal/Attention + Simultaneous & Successive Processing'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain the PASS model of intelligence along with its three functional neurological units and the Cognitive Assessment System (CAS).',
              answer:
                '• Arousal/Attention (brain stem/thalamus) focuses attention.\n• Simultaneous (holistic relations) and Successive (serial recall) processing encode knowledge.\n• Planning (prefrontal cortex) sets goals, executes, and evaluates actions. CAS measures these processes for ages 5–18.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'How do simultaneous and successive processing differ in the PASS model of intelligence?',
                answer: 'Simultaneous processing integrates concepts into a meaningful whole pattern (e.g. Raven’s matrices), whereas successive processing recalls information serially where one item cues the next (e.g. phone numbers, tables).'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-7',
        chapterName: 'Social Influence and Group Processes (Ch 7)',
        isBackup: false,
        items: [
          {
            id: 'psy-6m-2-1',
            code: '2.1',
            title: 'Tuckman’s 5 Stages of Group Formation & Group Characteristics (Norms, Roles, Status, Cohesiveness)',
            isBackup: false,
            simpleExplain:
              'A group is NOT just a random crowd at a bus stop — it has shared goals, interdependence, and 4 clear building blocks (Roles, Norms, Status, Cohesiveness), and every group grows through Tuckman’s 5 predictable stages.',
            howToSolve: [
              'Tuckman’s 5 Stages of Group Formation (Exact Order!): (1) Forming (uncertainty, getting acquainted, testing boundaries); (2) Storming (conflict over leadership, power & roles); (3) Norming (shared rules/norms emerge, group identity strengthens); (4) Performing (structure set, full energy on achieving the group goal); (5) Adjourning (goal finished, group disbands).',
              'Definition & 4 Essential Group Characteristics (With Crisp Examples!):',
              '• Roles: Expected behaviour patterns for a position (e.g. team captain leads strategy, goalkeeper defends).',
              '• Norms: Unspoken or written rules of acceptable behaviour (e.g. raising hand in class, arriving on time).',
              '• Status: Relative social prestige/rank inside the group (Ascribed = by age/seniority; Achieved = earned via talent/hard work).',
              '• Cohesiveness: "We-feeling" or mutual attraction keeping members stuck together (extreme cohesiveness can trigger Groupthink!).',
              'Bonus 2M/3M Concepts: Social Loafing (working less in a group due to diffused responsibility — reduce by making individual effort identifiable) & Group Polarisation (group choices turn MORE extreme after discussion).'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Define a group and explain its four main structural characteristics — roles, norms, status, and cohesiveness — with everyday examples.',
              answer:
                '• Group: Two or more interdependent people with shared goals, mutual interaction, and sense of belonging.\n• Roles (e.g. class monitor maintains order), Norms (e.g. dress code/punctuality), Status (ascribed by seniority vs achieved by skill), Cohesiveness (team spirit / "we-feeling" that binds members).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain the stages of group formation as given by Tuckman. (OR) Define a group. Explain its characteristics — norms, roles, status and cohesiveness — with examples.',
                answer: 'Tuckman’s 5 stages: Forming (uncertainty), Storming (intragroup conflict), Norming (rules & unity), Performing (goal execution), Adjourning (disbanding). Group characteristics: Roles (expected duties), Norms (group rules), Status (rank/prestige), Cohesiveness ("we-feeling").'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '4m',
    label: '4 Marks',
    fullTitle: '4-Mark Long Answer-I Questions (Section D)',
    subtitle: '4 structured questions (~120 words, 1 with OR choice) — Ch 4 (Schizophrenia / Mood), Ch 2 (Freud), Ch 6 (Cognitive Dissonance / Balance), Ch 5 (Therapies).',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-4',
        chapterName: 'Psychological Disorders (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-1-1',
            code: '1.1',
            title: 'Schizophrenia (Positive, Negative, Psychomotor) & Major Depressive vs Bipolar Disorder',
            isBackup: false,
            simpleExplain:
              'Split Schizophrenia into 3 neat buckets: Positive = abnormal extras ADDED (delusions, hallucinations), Negative = normal skills MISSING (speech, emotion, drive), Psychomotor = odd frozen/rigid postures.',
            howToSolve: [
              'Schizophrenia — 3 Symptom Buckets:',
              '• Positive (Excesses): Delusions (false fixed beliefs — persecution, reference, grandeur, control), Hallucinations (perceptions without stimulus — Auditory voices most common!), Formal thought disorders (derailment, neologisms).',
              '• Negative (Deficits): Alogia (poverty of speech), Blunted/Flat affect (reduced/no emotion), Avolition (apathy / inability to start tasks), Social withdrawal.',
              '• Psychomotor (Catatonia): Catatonic stupor (motionless/silent), Catatonic rigidity (stiff upright posture), Catatonic posturing (awkward poses held for long periods).',
              'Major Depressive Disorder (MDD) vs Bipolar I Disorder: MDD = persistent sadness, loss of interest/pleasure, fatigue, sleep/appetite changes, worthlessness/suicidal thoughts (unipolar low mood only). Bipolar = alternating episodes of Mania (euphoric, hyper-talkative, sleepless, impulsive) AND Depression.'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Describe the positive, negative, and psychomotor symptoms of schizophrenia with two examples of each.',
              answer:
                '• Positive: Delusions (e.g. persecution, grandeur) and Hallucinations (e.g. auditory voices).\n• Negative: Alogia (poverty of speech), Blunted/Flat affect, Avolition (lack of drive).\n• Psychomotor: Catatonic stupor, rigidity, and awkward posturing.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Describe the positive, negative and psychomotor symptoms of schizophrenia. (OR) Differentiate between major depressive disorder and bipolar disorder with reference to their symptoms.',
                answer: 'Schizophrenia: Positive (delusions, hallucinations), Negative (alogia, flat affect, avolition), Psychomotor (catatonic stupor/rigidity/posturing). MDD shows persistent depressed mood/anhedonia alone; Bipolar alternates between manic episodes (euphoria, grandiosity, impulsivity) and depressive episodes.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-2',
        chapterName: 'Self and Personality (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-2-1',
            code: '2.1',
            title: 'Freud’s Structure of Personality (Id, Ego, Superego), Defence Mechanisms & 5 Stages',
            isBackup: false,
            simpleExplain:
              'Freud pictured the mind like an iceberg: Id (unconscious pleasure-seeker) and Superego (strict moral judge) pull in opposite directions, while Ego acts as the realistic referee in the middle.',
            howToSolve: [
              'Structure of Personality (Core 4M Answer): (1) Id — operates on Pleasure Principle (immediate gratification of instinctual urges, fully unconscious); (2) Ego — operates on Reality Principle (balances Id with real-world consequences, conscious/preconscious); (3) Superego — Moral branch / conscience (internalised parental rules of right & wrong, triggers guilt).',
              '3 Levels of Consciousness: Conscious (current awareness), Preconscious (easily recalled), Unconscious (repressed wishes/memories — largest part).',
              'Ego Defence Mechanisms (if asked): Repression (pushing painful thoughts down), Projection (blaming others for your own faults), Denial (refusing reality), Reaction Formation (acting opposite to true feeling), Rationalisation (making excuses).'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain Freud’s structure of personality (Id, Ego, Superego) and how they interact to manage conflict.',
              answer:
                '• Id seeks instant pleasure without caring about rules (Pleasure Principle).\n• Superego enforces moral standards and perfection (Moral Principle).\n• Ego mediates realistically between Id, Superego, and reality (Reality Principle), using ego defence mechanisms when anxiety rises.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain Freud’s structure of personality.',
                answer: 'Detail Id (Pleasure Principle, instinctual unconscious urges), Ego (Reality Principle, practical executive balancing Id and reality), and Superego (Moral Principle, internalised conscience/ideals) with how their balance shapes healthy vs anxious personality.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-6',
        chapterName: 'Attitude and Social Cognition (Ch 6)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-3-1',
            code: '3.1',
            title: 'Festinger’s Cognitive Dissonance, Heider’s P–O–X Balance & Mohsin’s Two-Step Concept',
            isBackup: false,
            simpleExplain:
              'Our brains hate clashing thoughts and feelings! Whenever a belief clashes with our action (Cognitive Dissonance) or our friend’s opinion (P–O–X Imbalance), mental tension forces an attitude change.',
            howToSolve: [
              'Festinger’s Cognitive Dissonance (Direct 4M Favourite!): Occurs when two cognitions (thoughts/beliefs/actions) clash, creating uncomfortable tension → person changes one cognition or action to achieve consonance. Classic NCERT Example: Cognition 1 = "Pan masala causes mouth cancer" + Cognition 2 = "I eat pan masala" → Dissonance! Resolved by quitting pan masala OR rationalising ("I will cut down soon").',
              'Heider’s P–O–X Balance Triangle: P (Person), O (Other), X (Object). Multiply the 3 signs: (+,+,+) or (−,−,+) = BALANCED; (+,+,−) or (−,−,−) = IMBALANCED → attitude shifts to restore balance.',
              'Mohsin’s Two-Step Concept: Step 1 — Target identifies with an admired Source; Step 2 — Source changes their attitude, and Target copies the change.'
            ],
            equations: [
              'Cognitive Dissonance: Clashing Belief + Action → Discomfort → Change Belief OR Behaviour',
              'P–O–X Balance: (+)(+)(+) or (−)(−)(+) = Balanced   |   (+)(+)(−) or (−)(−)(−) = Imbalanced'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain Festinger’s cognitive dissonance theory of attitude change with a clear everyday example.',
              answer:
                '• Leon Festinger proposed that cognitive components of an attitude must be logically consistent (consonant). When two cognitions clash (e.g. "Smoking kills" vs "I smoke daily"), psychological discomfort (dissonance) arises.\n• To reduce dissonance, the person either stops smoking (changes behaviour) or changes belief ("Only heavy smoking is dangerous").'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain Festinger’s cognitive dissonance theory of attitude change with an example.',
                answer: 'State Festinger’s principle of cognitive consistency, define dissonance as mental discomfort from two conflicting cognitions, give the pan masala/smoking example, and explain both ways dissonance is resolved (changing behaviour or altering belief).'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-5',
        chapterName: 'Therapeutic Approaches (Ch 5)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-4-1',
            code: '4.1',
            title: 'Behaviour Therapy (Systematic Desensitisation + Reciprocal Inhibition) & Cognitive Therapies (RET / Beck / CBT)',
            isBackup: false,
            simpleExplain:
              'You cannot feel deeply relaxed and terrified at the exact same second (Reciprocal Inhibition!). Systematic Desensitisation climbs a fear ladder step-by-step while staying relaxed until the phobia disappears.',
            howToSolve: [
              'Systematic Desensitisation (Wolpe — Classic 4M Case Study!): Step 1 — Interview client & build an Anxiety Hierarchy (least scary → scariest, e.g. imagining a lift → seeing photo → standing near lift → riding it); Step 2 — Teach deep muscle relaxation; Step 3 — Pair relaxation with each step of the hierarchy one by one until anxiety vanishes.',
              'Underlying Principle: Reciprocal Inhibition — two mutually opposing responses (relaxation and anxiety) CANNOT occur at the same time; relaxation inhibits fear.',
              'Other High-Yield Therapies (Rotation / OR): Albert Ellis’s RET (ABC analysis: Antecedent → Irrational "must/should" Belief → Consequence → Disputing); Aaron Beck’s Cognitive Therapy (fixing negative core schemas/distortions); CBT (combines cognitive + behavioural); Carl Rogers’ Client-Centred Therapy (Non-directive, empathy, unconditional positive regard).'
            ],
            equations: [
              'Systematic Desensitisation = Anxiety Hierarchy + Deep Relaxation (Principle: Reciprocal Inhibition)',
              'Ellis RET = A (Event) → B (Irrational Belief) → C (Consequence) → Disputing B'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'How does Systematic Desensitisation cure a specific phobia? Name its underlying principle and explain the three steps involved.',
              answer:
                '• Principle: Reciprocal Inhibition (relaxation and anxiety cannot coexist).\n• Steps: (1) Construct fear hierarchy from least to most fearful; (2) Train client in deep muscle relaxation; (3) Gradually expose client to each step while relaxed until fear is extinguished.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Manoj has an intense fear of lifts. His therapist teaches deep muscle relaxation, lists lift situations from least to most fearful, and gradually exposes him while relaxed. (i) Name the therapy. (ii) State its underlying principle. (iii) Explain how it helps Manoj overcome fear.',
                answer: '(i) Systematic Desensitisation (Behaviour therapy by Wolpe). (ii) Principle of Reciprocal Inhibition. (iii) At each step of the hierarchy, relaxation inhibits the fear response; once calm at step 1, he advances gradually until entering a real lift causes zero panic.'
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
    subtitle: '4 applied short answers (~60 words, 1 with OR choice) — Ch 1 (Gardner/Sternberg), Ch 3 (Selye GAS), Ch 2 (Jung + Big Five), Ch 7 (Obedience/Conformity).',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Theories of Intelligence — Gardner & Sternberg (Ch 1)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-1-1',
            code: '1.1',
            title: 'Gardner’s 8 Multiple Intelligences & Sternberg’s Triarchic Theory (3 Components)',
            isBackup: false,
            simpleExplain:
              'Gardner says there are 8 independent kinds of smart (not just book smarts). Sternberg groups intelligence into 3 practical pieces: Analytical (book smart), Creative (original), and Practical (street-smart).',
            howToSolve: [
              'Gardner’s 8 Intelligences (Write any 3 with 1-line meaning + profession): Linguistic (poets), Logical-Mathematical (scientists), Spatial (architects/pilots), Musical, Bodily-Kinaesthetic (athletes/surgeons), Interpersonal (counsellors), Intrapersonal (philosophers), Naturalistic (botanists).',
              'Sternberg’s 3 Components (Triarchic Theory, 1985): (1) Componential / Analytical (Knowledge Acquisition + Meta/Planning + Performance); (2) Experiential / Creative (using past experience creatively on new problems); (3) Contextual / Practical ("street-smart" — adapting to, shaping, or selecting environments).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Explain the three components of Sternberg’s Triarchic Theory of Intelligence.',
              answer: 'Componential (analytical problem-solving: knowledge acquisition, meta, performance), Experiential (creative integration of past experiences for novel tasks), Contextual (practical/street-smart adaptation, selection, or shaping of environment).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Describe any three types of intelligence proposed by Gardner in his theory of multiple intelligences. (OR) Explain the three components of Sternberg’s triarchic theory of intelligence.',
                answer: 'Gardner (any 3): e.g. Linguistic (word fluency — poets), Spatial (mental images — pilots/architects), Interpersonal (understanding others — psychologists). Sternberg: Componential (analytical), Experiential (creative), Contextual (practical).'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-3',
        chapterName: 'General Adaptation Syndrome — Selye (Ch 3)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-2-1',
            code: '2.1',
            title: 'Hans Selye’s GAS Model (Alarm → Resistance → Exhaustion) & Coping Strategies',
            isBackup: false,
            simpleExplain:
              'Under prolonged stress, your body shifts through 3 stages: Alarm (adrenaline rush), Resistance (holding the fort using reserves), and Exhaustion (reserves run dry → illness).',
            howToSolve: [
              '3 Stages of GAS (1M each = crisp 3M answer!): (1) Alarm Reaction — noxious stressor activates adrenal–pituitary–cortex system, fight-or-flight hormones surge; (2) Resistance — parasympathetic nervous system calls for cautious use of reserves as body fights back; (3) Exhaustion — prolonged stress drains physiological resources, causing stress-related diseases (hypertension, ulcers).',
              'Bonus (Endler & Parker’s 3 Coping Strategies): Task-oriented (solve problem directly), Emotion-oriented (manage anger/hope), Avoidance-oriented (deny/distract).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Explain the three stages of General Adaptation Syndrome (GAS) proposed by Hans Selye.',
              answer: '1. Alarm Reaction: adrenal–pituitary–cortex activation prepares body for fight-or-flight. 2. Resistance: body fights stressor using cautious physiological reserves. 3. Exhaustion: reserves deplete under continued stress, making the person prone to stress-related diseases.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain the three stages of the General Adaptation Syndrome (GAS) given by Selye.',
                answer: 'Alarm reaction (fight-or-flight mobilisation), Resistance (sustained coping via parasympathetic balance), and Exhaustion (depletion of bodily resources leading to stress-related illness).'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-2',
        chapterName: 'Type & Trait Theories — Jung & Big Five (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-3-1',
            code: '3.1',
            title: 'Jung’s Typology (Introvert vs Extravert), Big Five (OCEAN) & Assessment (16PF / Projective)',
            isBackup: false,
            simpleExplain:
              'Carl Jung split people by where they recharge: Extraverts are outgoing and people-focused; Introverts are quiet, reflective, and prefer solitude/books. Costa & McCrae’s Big Five uses 5 core traits (OCEAN).',
            howToSolve: [
              'Carl Jung’s 2 Personality Types: (1) Extraverts — sociable, outgoing, drawn to action & interacting with people; (2) Introverts — quiet, reserved, prefer solitude, inner thoughts & books over crowds.',
              'Big Five Factors (Costa & McCrae — Mnemonic OCEAN): Openness to experience (imaginative/curious), Conscientiousness (disciplined/dependable), Extraversion (outgoing/assertive), Agreeableness (helpful/cooperative), Neuroticism (anxious/emotionally unstable).',
              'Personality Tests Quick Recall: 16PF = Raymond Cattell; EPQ = Eysenck; MMPI = Hathaway & McKinley; Projective (unconscious motives) = Rorschach Inkblot & TAT (Morgan & Murray).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Distinguish between Jung’s Introverts and Extraverts, and list the Big Five factors of personality.',
              answer: 'Extraverts are outgoing, sociable, and action-oriented; Introverts are quiet, reserved, and prefer solitary reflection. Big Five (OCEAN): Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Kabir is outgoing, talkative and enjoys being with people. His friend Tara is quiet, reserved and prefers books to parties. (i) According to Jung, which type does each represent? (ii) Name the Big Five factor on which Kabir would score high.',
                answer: '(i) According to Carl Jung, Kabir is an Extravert and Tara is an Introvert. (ii) Kabir would score high on Extraversion.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-7',
        chapterName: 'Social Influence — Obedience, Conformity & Compliance (Ch 7)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-4-1',
            code: '4.1',
            title: 'Obedience (Why People Obey Authority — Milgram), Conformity (Asch) & Compliance',
            isBackup: false,
            simpleExplain:
              'Keep the 3 social influences crystal clear: Conformity = following the GROUP norm to fit in; Compliance = saying yes to a REQUEST (even without authority); Obedience = following a direct ORDER from an AUTHORITY figure.',
            howToSolve: [
              '3-Way Spotter Rule for ANY Scenario Question:',
              '• Conformity: Changing behaviour to match group pressure / be accepted (no direct order — e.g. agreeing with seniors in canteen).',
              '• Compliance: Agreeing to a polite/persuasive request (Foot-in-the-door, Deadline, Door-in-the-face techniques).',
              '• Obedience: Following a direct ORDER from a boss/teacher/authority figure (even when uneasy — Milgram’s shock experiment!).',
              'Why People Obey Authority (Write any 2–3 factors for 3M!): (1) Belief that authority takes responsibility for consequences ("I was just following orders"); (2) Authority displays visible symbols of status (uniform, title, rank); (3) Escalation of orders (starting with small orders and gradually increasing); (4) Fast-moving events leaving little time to think.'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Differentiate between conformity, compliance, and obedience. Give two reasons why people obey authority figures even when orders feel wrong.',
              answer: 'Conformity = yielding to group norms; Compliance = agreeing to a request; Obedience = following an authority’s direct order. Reasons for obedience: shifting responsibility onto authority, status symbols of authority, gradual escalation of orders.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'A manager orders a junior employee to delete some safety records. Though uneasy, the employee does so because the order comes from his boss. (i) Identify the social influence process. (ii) State any two factors that increase this behaviour.',
                answer: '(i) Obedience. (ii) Factors: (1) Feeling that the authority figure (manager) is responsible for the outcome, (2) Visible authority/status symbols and fear of punishment/job loss, (3) Gradual escalation of commands.'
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
    fullTitle: '2-Mark Very Short Answers (Section B)',
    subtitle: '5 crisp 2-mark definitions & differences (~30 words each) — exact slots from Ch 1, 2, 4, 5 & 6.',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Aptitude vs Interest & Creativity (Ch 1)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-1-1',
            code: '1.1',
            title: 'Aptitude vs Interest & Creativity vs Intelligence',
            isBackup: false,
            simpleExplain:
              'Aptitude is your natural POTENTIAL to learn a skill with training; Interest is what you LIKE doing — both are checked together in career guidance.',
            howToSolve: [
              'Aptitude vs Interest: Aptitude = underlying potential to acquire specific skills after training (e.g. mechanical aptitude); Interest = preference for engaging in one or more specific activities relative to others.',
              'Creativity: Ability to produce novel, original, and useful ideas (divergent thinking); linked to intelligence only up to a minimum threshold.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate between aptitude and interest with one example.',
              answer: 'Aptitude is an individual’s underlying potential to acquire a skill after training (e.g. musical aptitude), whereas interest is a preference for engaging in a particular activity (e.g. enjoying listening to music).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Differentiate between aptitude and interest.',
                answer: 'Aptitude = potential to acquire specific skills with training; Interest = preference for choosing and engaging in a specific activity.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-2',
        chapterName: 'Self-Concept, Self-Esteem & Self-Efficacy (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-2-1',
            code: '2.1',
            title: 'Self-Concept vs Self-Esteem, Self-Efficacy & Personal vs Social Identity',
            isBackup: false,
            simpleExplain:
              'Self-concept is WHAT you think you are (facts/views about yourself); Self-esteem is HOW GOOD/WORTHY you feel about it; Self-efficacy is believing "I can pull this task off!"',
            howToSolve: [
              'Self-Concept vs Self-Esteem: Self-concept = how we perceive ourselves and our ideas about our own competencies & attributes (e.g. "I am good at maths, shy in crowds"); Self-esteem = the VALUE judgment we make about our own worth or value ("I feel proud/worthy of myself").',
              'Self-Efficacy (Bandura): Extent to which a person believes they themselves control life outcomes and can succeed at a task.',
              'Personal vs Social Identity: Personal identity = attributes making you unique (name, abilities); Social identity = aspects linking you to a social/cultural group (Indian, student, football team member).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Distinguish between self-concept and self-esteem.',
              answer: 'Self-concept is the way we perceive ourselves and our attributes/abilities (descriptive), whereas self-esteem is the value judgment we pass on our own worth (evaluative — high or low self-worth).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Distinguish between self-concept and self-esteem.',
                answer: 'Self-concept refers to one’s perception and ideas about their own attributes and competencies; self-esteem is the evaluative judgment of one’s own personal worth or value.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-4',
        chapterName: '4 Ds of Abnormal Behaviour & Delusion vs Hallucination (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-3-1',
            code: '3.1',
            title: 'The 4 Ds (Deviance, Distress, Dysfunction, Danger) & Delusion vs Hallucination',
            isBackup: false,
            simpleExplain:
              'Psychologists check 4 simple D-words to tell if behaviour is abnormal: Is it unusual (Deviance), upsetting (Distress), disrupting daily life (Dysfunction), or unsafe (Danger)?',
            howToSolve: [
              'The 4 Ds of Abnormal Behaviour: (1) Deviance — behaviour that is different, extreme, unusual, or bizarre compared to social norms; (2) Distress — behaviour that causes severe personal upset/suffering to the person or others; (3) Dysfunction — interferes with ability to carry out daily life/work/study; (4) Danger — poses risk of harm to self or others.',
              'Delusion vs Hallucination: Delusion = false, fixed BELIEF held firmly despite clear proof against it (e.g. believing neighbours are plotting against you); Hallucination = false sensory PERCEPTION in the absence of any external stimulus (e.g. hearing voices when alone).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Explain any two of the 4 Ds used to define abnormal behaviour, and differentiate between a delusion and a hallucination.',
              answer: 'Deviance = unusual/extreme departure from social norms; Dysfunction = disrupts daily functioning. Delusion = false fixed belief; Hallucination = false sensory perception without external stimulus.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain any two of the following in the context of abnormal behaviour: deviance, distress, dysfunction, danger. (OR) Differentiate between a delusion and a hallucination.',
                answer: 'Deviance (different/extreme from norms), Distress (unpleasant/upsetting), Dysfunction (interferes with daily tasks), Danger (harm to self/others). Delusion = false belief; Hallucination = perception without external stimulus.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-5',
        chapterName: 'Token Economy & Biomedical Therapy (Ch 5)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-4-1',
            code: '4.1',
            title: 'Token Economy, Therapeutic Alliance & Biomedical Therapy (ECT)',
            isBackup: false,
            simpleExplain:
              'Token economy works like earning reward stars/coupons for good habits that can later be traded for real treats — a classic operant-conditioning behaviour technique.',
            howToSolve: [
              'Token Economy: A behaviour therapy technique based on positive reinforcement where persons with behavioural problems receive tokens/points every time they show a wanted behaviour; tokens are collected and exchanged for tangible rewards (e.g. outing, treats).',
              'Biomedical Therapy Quick Fact: Uses medical interventions like medication or Electroconvulsive Therapy (ECT — controlled electric shock under anaesthesia for severe depression), NOT talk therapy!'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'What is meant by token economy in behaviour therapy?',
              answer: 'Token economy gives tokens as positive reinforcement whenever a client displays desired behaviour; these collected tokens can be exchanged for rewards such as treats or outings.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'What is meant by token economy?',
                answer: 'A behaviour therapy technique using positive reinforcement where tokens are awarded for each occurrence of a desired behaviour and later exchanged for a reward.'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'psy-ch-6',
        chapterName: 'Stereotype, Prejudice & Reduction Strategies (Ch 6)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-5-1',
            code: '5.1',
            title: 'Stereotype vs Prejudice & Strategies to Reduce Prejudice',
            isBackup: false,
            simpleExplain:
              'Stereotype = a fixed mental label about an entire group ("all people from X town are dishonest"); Prejudice = negative emotional attitude built on that stereotype; Discrimination = unfair action.',
            howToSolve: [
              'Identify the Term: Fixed overgeneralised belief about all members of a group → Stereotype (Cognitive component of prejudice).',
              'Strategies to Reduce Prejudice (Write any 1–2): (1) Education and accurate information correcting false stereotypes; (2) Increasing equal-status intergroup contact with shared cooperative goals; (3) De-emphasising narrow social identity; (4) Minimising opportunities for learning prejudice.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate between stereotype and prejudice, and suggest one strategy to reduce prejudice.',
              answer: 'Stereotype is a cluster of fixed cognitive beliefs about a group; prejudice is a negative affective attitude toward that group. Strategy: promote education and equal-status cooperative intergroup contact.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Ankit holds the fixed belief that all people from a particular town are dishonest, although he has met only two of them. (i) What is this called? (ii) Suggest one strategy to reduce the resulting prejudice.',
                answer: '(i) Stereotype (leading to prejudice). (ii) Strategy: Increasing positive intergroup contact / education and information to correct false generalisations.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'case',
    label: 'Case Studies (Sec F)',
    fullTitle: 'Case-Based Questions (Section F — 2 Cases × 3M = 6 Marks)',
    subtitle: '2 short passages with Q30–33 (1M identification + 2M features/techniques) — almost always Ch 4 (Disorder Identification) & Ch 3 (Stress/Burnout Management).',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-4',
        chapterName: 'Case 1: Identifying Psychological Disorders from Symptoms (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-case-1-1',
            code: '1.1',
            title: 'Instant Disorder Spotter: Panic Disorder vs PTSD vs GAD vs OCD vs Phobia',
            isBackup: false,
            simpleExplain:
              'Section F Case 1 almost always gives a 4-line story of a student/adult and asks (1) Name the disorder [1M] and (2) Quote 2 clues from the passage [2M]. Match the exact keyword cue!',
            howToSolve: [
              'Panic Disorder: Sudden intense terror episodes lasting minutes WITHOUT warning — racing heart, sweating, trembling, shortness of breath, fear of dying + fear of next attack / avoiding crowds.',
              'PTSD (Post-Traumatic Stress Disorder): Happens AFTER a major trauma (road accident, disaster) — recurrent flashbacks, nightmares, avoiding reminders, hyper-startle response.',
              'GAD (Generalised Anxiety Disorder): Prolonged, vague, unexplained chronic worry + hypervigilance (no sudden 10-min peak attack, no single specific trigger).',
              'OCD: Unwanted intrusive recurring thoughts (Obsessions) + repetitive rituals like handwashing/checking (Compulsions).',
              'Always Quote 2 Exact Lines from the Passage for Q31 [2M] so you never lose a single mark!'
            ],
            sampleQuestion: {
              marks: '3M Case Study',
              prompt:
                'Ritu (16) has sudden episodes without warning where her heart races, she sweats, trembles, struggles to breathe, and feels she is about to die (lasting 10–15 min). She now worries constantly about another attack and avoids crowded places.\n(i) Identify the disorder. [1]\n(ii) State any two features in the case supporting your answer. [2]',
              answer:
                '• (i) Panic Disorder.\n• (ii) Supporting features: (1) Sudden recurrent episodes of intense terror with physiological symptoms (racing heart, sweating, trembling, breathlessness, fear of dying) lasting 10–15 minutes; (2) Persistent worry about future attacks and avoidance of crowded places.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Case 1 (Ritu, Q30–31): Identify the disorder Ritu is most likely suffering from [1] and state any two features in the case that support your answer [2].',
                answer: 'Panic Disorder. Features: sudden unprovoked attacks of racing heart, breathlessness, trembling & fear of dying lasting 10–15 minutes; constant fear of another attack and avoidance of crowds.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-3',
        chapterName: 'Case 2: Burnout & Stress Management Techniques (Ch 3)',
        isBackup: false,
        items: [
          {
            id: 'psy-case-2-1',
            code: '2.1',
            title: 'Burnout (Physical, Emotional & Mental Exhaustion) + 6 NCERT Stress Management Techniques',
            isBackup: false,
            simpleExplain:
              'When chronic stress drags on for months without rest, it leads to BURNOUT — feeling completely drained physically, emotionally, and mentally. Pair it with 2 clear NCERT stress management techniques for easy full 3/3 marks!',
            howToSolve: [
              'Spot Burnout Instantly: Keywords = "physically, emotionally, and mentally drained/exhausted", chronic fatigue, irritability/snapping, loss of interest/motivation after prolonged overwork.',
              '6 NCERT Stress Management Techniques (Pick ANY 2 clearly for 2M!):',
              '1. Relaxation Techniques (deep breathing / progressive muscle relaxation starting from lower body up to facial muscles).',
              '2. Meditation Procedures (yogic focus/mindfulness calming autonomic arousal).',
              '3. Biofeedback (monitoring physiological heart rate/BP signals to learn voluntary relaxation).',
              '4. Creative Visualisation (using calm positive mental imagery + setting realistic goals).',
              '5. Cognitive Behavioural Techniques (Meichenbaum’s Stress Inoculation Training — replacing negative self-talk with rational thoughts).',
              '6. Regular Aerobic Exercise (walking, jogging, cycling — reduces stress hormones & boosts mood/sleep).'
            ],
            sampleQuestion: {
              marks: '3M Case Study',
              prompt:
                'Karan (Class 12) sleeps only 4 hours/night for months. He feels physically and emotionally drained, has frequent headaches, lost interest in studies, and snaps at family.\n(i) Name the state of physical, emotional and mental exhaustion he is experiencing. [1]\n(ii) Suggest any two stress management techniques that could help him. [2]',
              answer:
                '• (i) Burnout.\n• (ii) Any two: (1) Relaxation techniques (deep breathing/muscle relaxation) to calm physiological tension and headaches; (2) Regular physical exercise and healthy sleep routine / Meditation / Cognitive behavioural techniques (replacing anxious thoughts).'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Case 2 (Karan, Q32–33): Name the state of physical, emotional and mental exhaustion Karan is experiencing [1]. Suggest any two stress management techniques that could help him [2].',
                answer: 'Burnout. Stress management techniques (any 2): Relaxation techniques (deep breathing), Meditation/Yoga, Biofeedback, Creative visualisation, Cognitive behavioural techniques, or Regular exercise.'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const PSYCHOLOGY_MCQ_TRAPS = [
  {
    num: 1,
    trap: 'IQ ≥ 130 + high ability = Gifted (2.2%); Average IQ = 90–109 (~50%); Intellectual Disability = IQ < 70.',
    why: 'Direct Q1 on Set A 2026–27! Giftedness combines high IQ/ability with creativity and commitment.'
  },
  {
    num: 2,
    trap: 'Self-efficacy (Bandura) = belief "I can perform this task & get the outcome"; Self-esteem = value judgment of self-worth.',
    why: 'Direct Q2 on Set A 2026–27! Do not confuse self-efficacy with self-concept or self-esteem.'
  },
  {
    num: 3,
    trap: 'Balance theory (P–O–X) = Fritz Heider; Cognitive Dissonance = Leon Festinger; Two-Step = S.M. Mohsin.',
    why: 'Direct Q3 on Set A 2026–27! Examiners love swapping Heider and Festinger in MCQs.'
  },
  {
    num: 4,
    trap: 'Recurrent intrusive thoughts + repetitive rituals = OCD; Sudden 10-min terror attacks = Panic Disorder; Post-accident flashbacks = PTSD.',
    why: 'Directly tested in Q4, Q13, and Case 1 on Set A 2026–27!'
  },
  {
    num: 5,
    trap: 'Biomedical therapy = Electroconvulsive Therapy (ECT) / Drugs — NOT Free Association, Token Economy, or Client-Centred Therapy.',
    why: 'Direct Q5 on Set A 2026–27! ECT is a physical/biomedical procedure; the others are psychotherapies.'
  },
  {
    num: 6,
    trap: 'Attitude ABC: A (Affective) = feelings/emotions; B (Behavioural) = tendency to act; C (Cognitive) = beliefs/thoughts.',
    why: 'Direct Q6 on Set A 2026–27! Affect = Emotion/Feelings.'
  },
  {
    num: 7,
    trap: 'Social Identity = self-concept from belonging to a social group; Personal Identity = unique personal traits.',
    why: 'Direct Q7 on Set A 2026–27!'
  },
  {
    num: 8,
    trap: '16PF Questionnaire = Raymond Cattell; EPQ = Eysenck; Big Five = Costa & McCrae; Cardinal/Central/Secondary = Allport.',
    why: 'Direct Q8 on Set A 2026–27! Memorise each personality theorist’s exact test/model.'
  },
  {
    num: 9,
    trap: 'Eustress A/R: Beneficial BECAUSE it gives optimal arousal boosting motivation & performance → Option (a) Both true & R explains A.',
    why: 'Direct Q9 on Set A 2026–27! Contrast with Q10: "Chronic stress weakens immunity" + "Yoga reduces stress" → BOTH are true, but R does NOT explain A → Option (b)!'
  },
  {
    num: 10,
    trap: 'Carl Rogers’ Client-Centred Therapy = NON-DIRECTIVE (warmth, empathy, unconditional positive regard).',
    why: 'Direct Q11 on Set A 2026–27! The client leads the growth; therapist never gives orders.'
  },
  {
    num: 11,
    trap: 'Unusual/original solutions despite average routine exam marks = Creativity (divergent thinking).',
    why: 'Direct Q12 on Set A 2026–27! Creativity ≠ high routine rote marks.'
  },
  {
    num: 12,
    trap: 'Publicly agreeing with seniors to be accepted by the group = Conformity; Following boss’s direct order = Obedience.',
    why: 'Direct Q14 & Q23 on Set A 2026–27! Group acceptance = Conformity; Direct authority command = Obedience.'
  }
];
