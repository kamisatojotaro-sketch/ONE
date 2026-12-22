// ============================================================================
// CLASS 12 PSYCHOLOGY (037) — PREDICTED HIGH-YIELD BOARD & SAHODAYA BLUEPRINT
// ============================================================================
// Built from CBSE (037) 70-Mark Chapter Weightage (Ch 1: 13M, Ch 2: 13M,
// Ch 4: 12M, Ch 3: 9M, Ch 5: 9M, Ch 6: 8M, Ch 7: 6M) + 2020–2025 CBSE &
// Sahodaya PYQ repeat patterns + Set A 2026–27 rotation signals.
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
    fullTitle: '6-Mark Predicted Long Answers (Section E)',
    subtitle: '2 long answers (~200 words, BOTH with OR choice) — highest probability from Ch 1 (13M), Ch 2 (13M), Ch 4 (12M), Ch 5 (9M) + Ch 7 backup.',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Variations in Psychological Attributes (Ch 1 — 13 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-6m-1-1',
            code: '1.1',
            title: 'Theories of Intelligence: Psychometric vs Information-Processing (Sternberg, Gardner & PASS Model)',
            isBackup: false,
            simpleExplain:
              'Psychometric theories look at WHAT abilities make up intelligence (Spearman g+s, Thurstone 7 abilities, Guilford 180 cells), while Information-Processing theories explain HOW the brain solves problems (Sternberg, Gardner, PASS).',
            howToSolve: [
              'Psychometric Quick Contrast (if asked): Unifactor (Binet), Two-Factor (Spearman: general g + specific s), Primary Mental Abilities (Thurstone: 7 abilities), Hierarchical (Arthur Jensen: Level I associative vs Level II cognitive competence), Structure of Intellect (Guilford: Operations × Contents × Products = 180 cells).',
              'Sternberg’s Triarchic Theory (1985 — 3 Types): (1) Componential / Analytical (Knowledge Acquisition + Meta/Planning + Performance); (2) Experiential / Creative (using past experience creatively on novel tasks); (3) Contextual / Practical ("street-smart" — adapting to, shaping, or selecting environments).',
              'Gardner’s 8 Multiple Intelligences: Linguistic (poets), Logical-Mathematical (scientists), Spatial (pilots/architects), Musical, Bodily-Kinaesthetic (athletes/surgeons), Interpersonal (counsellors), Intrapersonal (philosophers), Naturalistic (botanists).',
              'PASS Model (Das, Naglieri & Kirby, 1994 — Always Name the 3 Brain Units!): (1) Arousal/Attention (Brain stem & Thalamus); (2) Simultaneous (linking patterns holistically — Raven’s Matrices) & Successive (serial recall — digits/tables) in Occipital–Parietal–Temporal lobes; (3) Planning (Prefrontal cortex — assessed by CAS battery, ages 5–18).'
            ],
            equations: [
              'PASS = Planning + Arousal/Attention + Simultaneous & Successive Processing',
              'Guilford Structure of Intellect: 6 Operations × 5 Contents × 6 Products = 180 Cells'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Differentiate between psychometric and information-processing approaches to intelligence. Explain Sternberg’s Triarchic theory and the PASS model of intelligence.',
              answer:
                '• Psychometric views intelligence as an aggregate of abilities (structure); Information-processing focuses on cognitive processes used in problem-solving.\n• Sternberg: Componential (analytical: knowledge acquisition, meta, performance), Experiential (creative), Contextual (practical/street-smart).\n• PASS: Arousal/Attention (brain stem/thalamus), Simultaneous & Successive processing (occipital-parietal-temporal), Planning (prefrontal cortex, CAS).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain the PASS model of intelligence with its three neurological units and differentiate simultaneous vs successive processing.',
                answer: 'Simultaneous links concepts into a meaningful pattern (e.g. Raven’s Matrices); Successive recalls items serially (e.g. multiplication tables). Planning evaluates goals in the prefrontal cortex.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'How did Howard Gardner challenge the unitary view of intelligence? Describe any four types of intelligence proposed by him.',
                answer: 'Gardner argued intelligence is 8 independent intelligences that interact — e.g. Linguistic, Spatial, Interpersonal, Bodily-Kinaesthetic.'
              }
            ]
          },
          {
            id: 'psy-6m-1-2',
            code: '1.2',
            title: 'Psychological Tests (5 Characteristics), IQ NPC Bell Curve & 4 Levels of Intellectual Disability',
            isBackup: false,
            simpleExplain:
              'A fair psychological test must be Objective, Standardised, Reliable (consistent), Valid (accurate), and have Norms. On the IQ Bell Curve (Mean = 100), IQ ≥ 130 is Gifted (2.2%) and IQ < 70 is Intellectual Disability (2.2%).',
            howToSolve: [
              'Psychological Test & Its 5 Characteristics: Objective, standardised measure of a behaviour sample: (1) Objectivity (scorer-independent), (2) Standardisation (uniform procedure/scoring), (3) Reliability (consistency — Test–Retest & Split-Half), (4) Validity (measures what it claims), (5) Norms (representative average scores). Examples: Stanford–Binet, Raven’s Progressive Matrices, Wechsler scales.',
              'IQ Formula (William Stern, 1912): IQ = (MA / CA) × 100. NPC Bell Curve: Average (90–109) = ~50%; Gifted (> 130) = 2.2% (Renzulli’s 3-ring model: High Ability + High Creativity + High Commitment).',
              '4 Levels of Intellectual Disability (IQ < 70 + adaptive behaviour deficits before age 18): Mild (55–69 — independent with minor support), Moderate (40–54 — supervised work & self-care), Severe (25–39) & Profound (< 25 — lifelong custodial care). Causes: Genetic/chromosomal (Down’s syndrome), prenatal infections/malnutrition, birth trauma.'
            ],
            equations: [
              'IQ = (MA / CA) × 100   |   Average: 90–109 (~50%)   |   Gifted: ≥ 130 (2.2%)   |   Disability: < 70 (2.2%)'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain the Normal Probability Curve (NPC) of IQ distribution and describe the four levels of intellectual disability with two features of intellectually gifted children.',
              answer: '• Symmetrical bell curve centred at IQ 100 (~50% between 90–109; 2.2% > 130; 2.2% < 70).\n• Levels: Mild (55–69), Moderate (40–54), Severe (25–39), Profound (< 25).\n• Giftedness: Advanced logical thinking, high creativity, independent non-conformist thinking, high intrinsic motivation.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'What is a psychological test? Explain its main characteristics with examples. (OR) What is intellectual disability? Describe its four levels and mention one cause.',
                answer: 'Test characteristics: objectivity, standardisation, reliability, validity, norms. Intellectual disability levels: Mild (55–69), Moderate (40–54), Severe (25–39), Profound (< 25); cause: chromosomal abnormality (Down’s syndrome) or prenatal injury.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-2',
        chapterName: 'Self and Personality (Ch 2 — 13 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-6m-2-1',
            code: '2.1',
            title: 'Freud’s Psychodynamic Theory (Consciousness, Id–Ego–Superego, 5 Defence Mechanisms & 5 Stages)',
            isBackup: false,
            simpleExplain:
              'Freud compared the mind to an iceberg where unconscious urges dominate. Id chases instant pleasure, Superego enforces strict morals, and Ego balances reality — deploying ego defence mechanisms whenever anxiety spikes.',
            howToSolve: [
              '3 Levels of Consciousness: Conscious (present awareness), Preconscious (recalled easily if attended to), Unconscious (repressed wishes/urges — largest part).',
              '3 Structural Parts: Id (Pleasure Principle — fully unconscious), Ego (Reality Principle — realistic mediator), Superego (Moral Principle — conscience & guilt).',
              '5 Ego Defence Mechanisms (Write crisp everyday examples!): Repression (pushing traumatic thoughts into unconscious), Projection (attributing your own unacceptable trait onto others), Denial (refusing to accept reality), Reaction Formation (behaving opposite to true feelings), Rationalisation (making logical excuses for failure).',
              '5 Psychosexual Stages (Exact Order): Oral (mouth) → Anal (toilet training) → Phallic (Oedipus/Electra complex) → Latency (focus on school/friends) → Genital (mature adult intimacy). Fixation = stuck at an earlier stage; Regression = slipping back to childish habits under stress.'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain Freud’s structural model of personality and describe any four ego defence mechanisms with everyday examples. What is meant by fixation?',
              answer: '• Id (pleasure), Ego (reality), Superego (moral).\n• Repression (forgetting trauma), Projection (hostile person accusing others of hostility), Rationalisation (blaming exam paper after failing), Reaction formation (being overly sweet to someone disliked).\n• Fixation: failure to pass successfully through a psychosexual stage leaves adult traits tied to it.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Describe the five stages of psychosexual development proposed by Freud and explain the role of the Oedipus/Electra complex in the phallic stage.',
                answer: 'Oral, Anal, Phallic, Latency, Genital. In the phallic stage (4–5 yrs), boys experience Oedipus complex (resolved by identifying with father) and girls Electra complex (identifying with mother).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Explain Freud’s structure of personality (Id, Ego, Superego).',
                answer: 'Id seeks immediate gratification (Pleasure Principle), Superego judges morality (Moral Principle), and Ego balances both with real-world demands (Reality Principle).'
              }
            ]
          },
          {
            id: 'psy-6m-2-2',
            code: '2.2',
            title: 'Personality Assessment: Self-Report Measures (MMPI, EPQ, 16PF) vs Projective Techniques (Rorschach, TAT)',
            isBackup: false,
            simpleExplain:
              'Self-report tests ask direct structured questions (quick to score, but people fake socially desirable answers), whereas Projective tests show vague inkblots or pictures so hidden unconscious motives project out naturally!',
            howToSolve: [
              'Self-Report Measures (Structured, Direct): (1) MMPI (Hathaway & McKinley — clinical psychopathology, 567 True/False items; Indian version: Jodhpur Multiphasic); (2) EPQ (Eysenck — Extraversion, Neuroticism, Psychoticism); (3) 16PF (Raymond Cattell — 16 source traits for career guidance). 2 Limitations: Social Desirability bias (faking good) & Acquiescence (tendency to say "Yes" to everything).',
              'Projective Techniques (Unstructured, Indirect — Reveal Unconscious): (1) Rorschach Inkblot Test (Hermann Rorschach — 10 cards: 5 B&W, 2 black+red, 3 pastel; Performance proper + Inquiry phases); (2) TAT — Thematic Apperception Test (Morgan & Murray — 30 B&W picture cards + 1 blank, make a story; Uma Chowdhury’s Indian adaptation); (3) Rosenzweig P–F Study (frustration cartoons); (4) Sentence Completion Test; (5) Draw-a-Person Test.',
              'Behavioural Analysis (if asked): Interview (structured/unstructured), Observation, Behavioural Ratings (watch for Halo Effect & Middle-Category Bias!), Nomination, Situational Tests (role-play).'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Compare self-report measures and projective techniques of personality assessment. Describe Rorschach’s Inkblot Test and Thematic Apperception Test (TAT) and mention two limitations of self-report inventories.',
              answer: '• Self-report uses direct structured items (MMPI, EPQ, 16PF) prone to social desirability & acquiescence.\n• Projective uses ambiguous stimuli so unconscious motives surface without faking: Rorschach (10 inkblot cards, Performance + Inquiry) and TAT (picture cards where client narrates past, present, future story).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'How do projective techniques overcome the limitations of self-report measures? Describe any two projective tests.',
                answer: 'Unstructured stimuli hide the true purpose so respondents cannot give socially desirable answers. Describe Rorschach Inkblot Test (10 cards) and TAT (Morgan & Murray).'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Explain Halo effect and Middle-category bias as limitations of behavioural rating scales.',
                answer: 'Halo effect = rating all traits positively/negatively based on one strong trait; Middle-category bias = avoiding extreme ratings and picking safe middle scores.'
              }
            ]
          },
          {
            id: 'psy-6m-2-3',
            code: '2.3',
            title: 'Type, Trait (Allport, Cattell, Eysenck, Big Five OCEAN) & Humanistic Approaches (Rogers & Maslow)',
            isBackup: true,
            simpleExplain:
              'Type theories sort people into neat boxes (Introvert/Extravert, Type A/B), Trait theories measure personality on sliding scales (Big Five OCEAN), and Humanistic theories view humans as naturally positive and driven toward Self-Actualisation.',
            howToSolve: [
              'Type Approaches: Charak Samhita Trigunas (Sattva = clean/truthful, Rajas = intensive activity/desire, Tamas = anger/laziness); Carl Jung (Extraverts vs Introverts); Friedman & Rosenman (Type A = impatient/competitive/coronary risk; Type B = relaxed; Type C = cooperative/unassertive/cancer-prone; Type D = depression-prone).',
              'Trait Approaches: Gordon Allport (Cardinal = single dominant trait like Gandhi’s non-violence; Central = general traits like warm/honest; Secondary = minor preferences); Cattell (16 source traits via factor analysis); Eysenck (Neuroticism, Extraversion, Psychoticism); Costa & McCrae Big Five (OCEAN: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism).',
              'Humanistic Approach: Carl Rogers (Fully Functioning Person — Real Self matching Ideal Self; needs Unconditional Positive Regard); Abraham Maslow (Hierarchy of needs peaking at Self-Actualisation).'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain the trait approach to personality with reference to Allport’s classification and Costa & McCrae’s Big Five model. How does Rogers’ humanistic approach view a healthy personality?',
              answer: '• Allport: Cardinal, Central, Secondary traits. Big Five: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.\n• Rogers: Healthy "fully functioning person" has congruence between Real Self and Ideal Self fostered by unconditional positive regard.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Describe the Big Five factors of personality (Costa & McCrae) and explain Carl Jung’s typology.',
                answer: 'OCEAN factors; Jung classified people into Extraverts (sociable/outgoing) and Introverts (quiet/reflective).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Kabir is outgoing and loves parties while Tara is quiet and prefers books (Q22). (i) Identify Jung’s types for both. (ii) Which Big Five factor does Kabir score high on?',
                answer: '(i) Kabir = Extravert, Tara = Introvert (Carl Jung). (ii) Extraversion (Big Five / OCEAN).'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-4',
        chapterName: 'Psychological Disorders (Ch 4 — 12 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-6m-3-1',
            code: '3.1',
            title: 'Schizophrenia Spectrum (Positive, Negative, Psychomotor) & Mood Disorders (Depressive vs Bipolar)',
            isBackup: false,
            simpleExplain:
              'Schizophrenia breaks into 3 clean buckets: Positive (abnormal extras added: delusions & hallucinations), Negative (normal functions missing: speech, emotion, drive), and Psychomotor (catatonia). Compare Depressive (low mood only) with Bipolar (mania + depression swings).',
            howToSolve: [
              'Schizophrenia — 3 Buckets: (1) Positive (pathological excesses): Delusions (persecution, reference, grandeur, control), Hallucinations (auditory voices = most common!), Formal thought disorders (derailment, neologisms); (2) Negative (deficits): Alogia (poverty of speech), Blunted/Flat affect, Avolition (apathy/no drive); (3) Psychomotor: Catatonic stupor (motionless/silent), Catatonic rigidity (stiff upright), Catatonic posturing (odd poses held for hours).',
              'Major Depressive Disorder (MDD) vs Bipolar I Disorder: MDD = prolonged depressed mood, loss of interest/pleasure (anhedonia), fatigue, sleep/appetite changes, feelings of worthlessness, suicidal thoughts (mention warning signs & prevention!). Bipolar I = alternating episodes of Mania (euphoric, hyper-talkative, sleepless, distractible, impulsive) and Depression.'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Describe the positive, negative, and psychomotor symptoms of schizophrenia with examples. How does Bipolar I Disorder differ from Major Depressive Disorder?',
              answer: '• Schizophrenia: Positive (delusions, hallucinations), Negative (alogia, blunted affect, avolition), Psychomotor (catatonic stupor, rigidity, posturing).\n• MDD involves persistent depressed mood alone; Bipolar I alternates between manic episodes (extreme elation/impulsivity) and depressive episodes.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Differentiate between positive and negative symptoms of schizophrenia with two examples of each.',
                answer: 'Positive = pathological excesses (delusions of persecution, auditory hallucinations); Negative = pathological deficits (alogia, flat affect, avolition).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Describe positive, negative, and psychomotor symptoms of schizophrenia (OR) differentiate Major Depressive Disorder and Bipolar Disorder.',
                answer: 'Give all 3 Schizophrenia buckets clearly; MDD = unipolar persistent sadness/anhedonia vs Bipolar = alternating mania and depression.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-5',
        chapterName: 'Therapeutic Approaches (Ch 5 — 9 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-4-1',
            code: '4.1',
            title: 'Behaviour Therapy (Systematic Desensitisation, Token Economy, Aversive) & Cognitive Therapy (Ellis RET, Beck, CBT)',
            isBackup: false,
            simpleExplain:
              'Behaviour therapy unlearns faulty habits through conditioning (like pairing deep relaxation with a fear ladder), while Cognitive therapy repairs irrational "must/should" beliefs and negative core schemas.',
            howToSolve: [
              'Behaviour Therapy Techniques (Learn ALL 5!): (1) Systematic Desensitisation (Wolpe — build anxiety hierarchy + teach deep muscle relaxation → Principle of Reciprocal Inhibition: relaxation & anxiety cannot coexist!); (2) Token Economy (operant positive reinforcement tokens traded for rewards); (3) Aversive Conditioning (pairing unwanted habit like alcohol with unpleasant stimulus); (4) Differential Reinforcement (reward wanted habit while ignoring unwanted); (5) Modelling (learning via role model).',
              'Cognitive Therapies: (1) Albert Ellis — Rational Emotive Therapy (RET): ABC analysis (Antecedent → Irrational "must/should" Belief → Consequence) challenged by gentle non-directive disputing; (2) Aaron Beck’s Cognitive Therapy: Childhood negative core schemas → cognitive distortions → automatic negative thoughts → repaired by Cognitive Restructuring; (3) CBT: Short, bio-psycho-social blend of cognitive restructuring + behavioural techniques (highly effective for anxiety, depression, panic).',
              'Humanistic–Existential Therapy (Rotation / OR): Carl Rogers’ Client-Centred Therapy (Non-directive, Empathy, Unconditional Positive Regard, Warmth → Self-actualisation); Viktor Frankl’s Logotherapy (finding meaning in life, existential anxiety); Fritz Perls’ Gestalt Therapy (here-and-now awareness & bodily expression).'
            ],
            equations: [
              'Systematic Desensitisation = Fear Hierarchy + Deep Relaxation (Principle: Reciprocal Inhibition)',
              'Ellis RET = A (Antecedent) → B (Irrational Belief) → C (Consequence) → Disputing B'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain Albert Ellis’s Rational Emotive Therapy (RET) and Aaron Beck’s Cognitive Therapy. How does Wolpe’s Systematic Desensitisation treat specific phobias?',
              answer: '• Ellis RET uses ABC analysis to dispute irrational "must/should" beliefs.\n• Beck fixes childhood negative core schemas & cognitive distortions through cognitive restructuring.\n• Systematic Desensitisation builds an anxiety hierarchy and pairs each step with deep muscle relaxation (Reciprocal Inhibition).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain Carl Rogers’ Client-Centred Therapy and Viktor Frankl’s Logotherapy under the Humanistic–Existential approach.',
                answer: 'Rogers uses non-directive empathy & unconditional positive regard to foster self-actualisation; Frankl’s Logotherapy helps clients find spiritual/life meaning to overcome existential anxiety.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Manoj fears lifts; therapist teaches relaxation, builds lift hierarchy, gradually exposes him while relaxed — name therapy, principle & working.',
                answer: 'Systematic Desensitisation; Principle of Reciprocal Inhibition (relaxation inhibits fear across the hierarchy).'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'psy-ch-7',
        chapterName: 'Social Influence and Group Processes (Ch 7 — 6 Marks Backup 6M Rotation)',
        isBackup: true,
        items: [
          {
            id: 'psy-6m-2-4',
            code: '5.1',
            title: 'Tuckman’s 5 Stages of Group Formation & 4 Group Structural Elements (Roles, Norms, Status, Cohesiveness)',
            isBackup: true,
            simpleExplain:
              'Unlike a random crowd, a real group has interdependence, shared goals, 4 structural elements (Roles, Norms, Status, Cohesiveness), and develops step-by-step through Tuckman’s 5 stages.',
            howToSolve: [
              'Tuckman’s 5 Stages (Exact Order): (1) Forming (uncertainty, getting acquainted); (2) Storming (conflict over leadership/roles); (3) Norming (norms & group identity develop); (4) Performing (structure set, working toward goal); (5) Adjourning (task complete, group disbands).',
              '4 Elements of Group Structure: Roles (expected duties), Norms (unspoken/written rules), Status (ascribed by seniority vs achieved by talent), Cohesiveness ("we-feeling" binding members — extreme cohesiveness risks Groupthink!).',
              'Why People Join Groups: Security, Status, Self-esteem, Satisfaction of psychological/social needs, Goal achievement, Knowledge & Information.'
            ],
            sampleQuestion: {
              marks: '6M Sample',
              prompt: 'Explain Tuckman’s five stages of group formation and describe any four characteristics of a group with examples.',
              answer: '• Stages: Forming, Storming, Norming, Performing, Adjourning.\n• Characteristics: Roles (captain leads), Norms (punctuality), Status (ascribed/achieved rank), Cohesiveness (team spirit / "we-feeling").'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Explain the stages of group formation given by Tuckman (OR) Define a group and explain norms, roles, status, and cohesiveness.',
                answer: 'Detail all 5 Tuckman stages sequentially OR define group + explain all 4 structural elements with concrete examples.'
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
    subtitle: '4 structured questions (~120 words, 1 with OR) — high-hit slots in Ch 3 (Stress/GAS/Coping), Ch 4 (Disorders/Causes), Ch 6 (Attitude Change/Prejudice), Ch 7 (Social Influence).',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-3',
        chapterName: 'Meeting Life Challenges (Ch 3 — 9 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-1-1',
            code: '1.1',
            title: 'Lazarus Cognitive Appraisal, Hans Selye’s GAS (3 Stages) & Psychoneuroimmunology (PNI)',
            isBackup: false,
            simpleExplain:
              'Stress depends on how YOU judge an event (Lazarus Primary & Secondary Appraisal). If stress drags on, your body moves through Selye’s 3 GAS stages (Alarm → Resistance → Exhaustion) and weakens immune Natural Killer cells (PNI).',
            howToSolve: [
              'Lazarus Cognitive Theory of Stress: Primary Appraisal = judging an event as positive, neutral, or negative (Harm, Threat, or Challenge). Secondary Appraisal = checking whether you have the coping resources (mental, physical, social) to handle it.',
              'Hans Selye’s GAS (3 Stages): (1) Alarm Reaction — adrenal–pituitary–cortex system triggers fight-or-flight hormones; (2) Resistance — parasympathetic system uses reserves cautiously to fight stressor; (3) Exhaustion — prolonged stress drains resources → stress-related diseases (ulcers, hypertension). Criticism: Selye gave too little role to cognitive/psychological appraisal!',
              'Psychoneuroimmunology (PNI): Studies links between mind (stress), brain, and immune system — chronic stress reduces cytotoxic activity of Natural Killer (NK) cells & T-cells (making you prone to infections & slower healing).'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain Hans Selye’s General Adaptation Syndrome (GAS) with its three stages and discuss how chronic stress affects the immune system (PNI).',
              answer: '• GAS: Alarm Reaction (fight-or-flight arousal), Resistance (sustained coping via reserves), Exhaustion (reserves depleted → illness).\n• PNI: Chronic stress releases stress hormones that reduce T-cell & Natural Killer (NK) cell activity, weakening immunity.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Distinguish between primary appraisal and secondary appraisal in Lazarus’s cognitive theory of stress.',
                answer: 'Primary appraisal evaluates whether an event is harm, threat, or challenge; secondary appraisal evaluates one’s available coping abilities and resources.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Explain the three stages of General Adaptation Syndrome (GAS) given by Selye.',
                answer: 'Alarm Reaction, Resistance Stage, Exhaustion Stage.'
              }
            ]
          },
          {
            id: 'psy-4m-1-2',
            code: '1.2',
            title: 'Coping Strategies (Endler & Parker vs Lazarus & Folkman) & Hardiness (3 Cs) / Life Skills',
            isBackup: false,
            simpleExplain:
              'Healthy copers tackle the root problem directly (Task-oriented / Problem-focused) and build Kobasa’s Stress-Resistant "Hardiness" (Commitment, Control, Challenge) rather than avoiding the issue.',
            howToSolve: [
              'Endler & Parker’s 3 Coping Strategies: (1) Task-Oriented (plan, prioritise, solve root problem directly); (2) Emotion-Oriented (vent anger, maintain hope, manage feelings); (3) Avoidance-Oriented (deny/minimise stress, watch TV or phone friends instead of acting).',
              'Lazarus & Folkman (2 Types): Problem-focused (alter the stressor itself) vs Emotion-focused (reduce emotional distress when stressor can’t be changed).',
              'Stress-Resistant Personality (Kobasa — Hardiness = 3 Cs): Commitment (deep involvement in work/family), Control (sense of purpose & control over life), Challenge (seeing changes as growth opportunities).',
              'Life Skills for Positive Health: Assertiveness, Time Management, Rational Thinking, Improving Relationships, Self-Care, Overcoming Unhelpful Habits (perfectionism, procrastination).'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain Endler & Parker’s three coping strategies with examples. What are the three Cs of Kobasa’s stress-resistant personality (Hardiness)?',
              answer: '• Task-oriented (making a study timetable), Emotion-oriented (talking out feelings/staying hopeful), Avoidance-oriented (binge-watching TV instead of studying).\n• Hardiness 3 Cs: Commitment, Control, Challenge.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'How do problem-focused and emotion-focused coping strategies differ according to Lazarus and Folkman?',
                answer: 'Problem-focused attacks the stressor directly to change the situation; emotion-focused manages internal emotional distress.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-6',
        chapterName: 'Attitude and Social Cognition (Ch 6 — 8 Marks)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-3-1',
            code: '2.1',
            title: 'Attitude Change Theories: Heider’s P–O–X Balance, Festinger’s Cognitive Dissonance & Mohsin’s Two-Step Concept',
            isBackup: false,
            simpleExplain:
              'Our minds dislike inner contradiction! Whether two thoughts clash inside you (Festinger) or your feelings clash with a friend’s opinion (Heider P–O–X), the tension pushes your attitude to shift.',
            howToSolve: [
              'Heider’s P–O–X Balance Triangle: Multiply the 3 signs (+ / −) between P (Person), O (Other), and X (Object): ALL 3 positive (+,+,+) OR 2 negative + 1 positive (−,−,+) = BALANCED! 1 negative + 2 positive (+,+,−) OR all 3 negative (−,−,−) = IMBALANCED → attitude changes to restore balance!',
              'Festinger’s Cognitive Dissonance: Discomfort when two cognitions clash (e.g. "Pan masala causes cancer" + "I eat pan masala") → resolved by changing behaviour (quitting) OR changing cognition ("I only eat a little").',
              'S.M. Mohsin’s Two-Step Concept: Step 1 — Target identifies with a liked/admired Source; Step 2 — Source demonstrates an attitude change, and the Target imitates it.',
              '4 Factors Influencing Attitude Change (Classic 4M Rotation!): (1) Existing attitude (valence, extremeness, simplicity, centrality — extreme/central attitudes resist change!); (2) Source (credibility + attractiveness); (3) Message (rational vs emotional appeal, moderate fear works best); (4) Target (persuasibility, strong prejudices, self-esteem).'
            ],
            equations: [
              'P–O–X Rule: (+)(+)(+) or (−)(−)(+) = BALANCED   |   (+)(+)(−) or (−)(−)(−) = IMBALANCED'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain Fritz Heider’s P–O–X balance theory and Leon Festinger’s cognitive dissonance theory of attitude change with one example each.',
              answer: '• Heider: P likes O (+), O supports dowry (+), P opposes dowry (−) → Imbalanced (+,+,−) → one link shifts to restore balance.\n• Festinger: Knowing smoking harms health yet smoking creates dissonance, resolved by quitting or rationalising.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain the factors that influence attitude change with reference to source characteristics and message characteristics.',
                answer: 'Source: high credibility (expertise/trust) and physical/social attractiveness persuade more. Message: rational/emotional appeal matching motives; moderate fear appeal works better than extreme fear.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Explain Festinger’s cognitive dissonance theory of attitude change with an example.',
                answer: 'Conflicting cognitions create mental discomfort (dissonance), motivating change in either belief or behaviour to restore consonance.'
              }
            ]
          },
          {
            id: 'psy-4m-3-2',
            code: '2.2',
            title: 'ABC Components of Attitude, Sources of Prejudice & Strategies to Reduce Prejudice',
            isBackup: true,
            simpleExplain:
              'Every attitude has 3 ABC parts (Affective feelings, Behavioural action tendency, Cognitive beliefs). When negative stereotypes harden into prejudice, education and equal-status cooperative contact break them down.',
            howToSolve: [
              'ABC Model + 4 Properties: Affective (emotions/feelings), Behavioural (conative action tendency), Cognitive (beliefs). Properties: Valence (+/−), Extremeness, Simplicity/Complexity (multiplexity), Centrality.',
              '5 Sources of Prejudice: Learning (family/media), Strong Social Identity & In-group bias, Scapegoating (blaming a weaker group for frustrations), Kernel of truth concept, Self-fulfilling prophecy.',
              'Strategies to Handle Prejudice: (1) Minimise opportunities for learning prejudice; (2) Education & accurate info; (3) Increasing equal-status cooperative intergroup contact; (4) De-emphasising narrow social identity; (5) Discouraging self-fulfilling prophecies.'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain the ABC components of attitude and discuss any four sources of prejudice.',
              answer: '• ABC: Affective (feelings), Behavioural (tendency to act), Cognitive (thoughts/beliefs).\n• Sources: Learning, Strong social identity/in-group bias, Scapegoating, Kernel of truth, Self-fulfilling prophecy.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Suggest four effective strategies for handling and reducing prejudice in society.',
                answer: 'Education & information, promoting equal-status intergroup contact with superordinate goals, de-emphasising narrow group identity, discouraging self-fulfilling prophecies.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-4',
        chapterName: 'Psychological Disorders — Causes, Somatic/Dissociative & Neurodevelopmental (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-4m-2-1',
            code: '3.1',
            title: 'Causal Factors (Diathesis–Stress Model), Somatic/Dissociative & Neurodevelopmental / Eating Disorders',
            isBackup: false,
            simpleExplain:
              'Disorders usually need TWO ingredients: an inherited biological vulnerability (diathesis) plus a real-life trigger (stress). Know the exact distinguishing features of Dissociative, Neurodevelopmental (ADHD/Autism), and Eating disorders!',
            howToSolve: [
              'Diathesis–Stress Model (3 Components): (1) Biological predisposition/vulnerability (genes/neurotransmitters — GABA low in anxiety, Dopamine high in schizophrenia, Serotonin low in depression!); (2) Predisposition places individual at risk; (3) Pathogenic stressors trigger onset of disorder.',
              'Somatic Symptom vs Dissociative Disorders: Somatic = real physical complaints without medical cause (Somatic Symptom Disorder, Illness Anxiety Disorder, Conversion Disorder — sudden paralysis/blindness after trauma). Dissociative = disconnect from identity/memory (Dissociative Amnesia, Dissociative Fugue — sudden travel + new identity, DID — Multiple Personality, Depersonalisation).',
              'Neurodevelopmental (Childhood): ADHD (Inattention + Hyperactivity/Impulsivity), Autism Spectrum Disorder (impaired social communication + restricted repetitive routines), Specific Learning Disorder (reading/writing/math deficits despite normal IQ).',
              'Eating Disorders: Anorexia Nervosa (distorted body image, relentless starvation), Bulimia Nervosa (binge eating + purging via vomiting/laxatives), Binge Eating Disorder (uncontrolled binges WITHOUT purging).'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Explain the Diathesis–Stress model of abnormal behaviour. Differentiate between Anorexia Nervosa and Bulimia Nervosa.',
              answer: '• Diathesis–Stress: Biological vulnerability + pathogenic stressors interact to trigger disorder.\n• Anorexia = extreme food restriction/starvation due to fear of weight gain; Bulimia = cycles of binge eating followed by compensatory purging.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain any two neurodevelopmental disorders seen in children (ADHD and Autism Spectrum Disorder).',
                answer: 'ADHD: persistent inattention + hyperactivity-impulsivity. Autism (ASD): severe deficits in social interaction/communication + restricted repetitive behaviours/interests.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Distinguish between Conversion Disorder and Dissociative Fugue.',
                answer: 'Conversion Disorder involves sudden loss of motor/sensory function (e.g. paralysis/blindness) after trauma with no organic cause; Dissociative Fugue involves unexpected travel away from home with loss of past identity and assumption of a new one.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-7',
        chapterName: 'Social Influence — Conformity, Compliance, Obedience & Social Loafing (Ch 7)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-4-1',
            code: '4.1',
            title: 'Conformity (Asch/Sherif), Compliance (3 Techniques), Obedience (Milgram), Social Loafing & Group Polarisation',
            isBackup: false,
            simpleExplain:
              'Match any scenario in 3 seconds: Matching the group to fit in = Conformity; Saying yes to a polite request = Compliance; Following a boss’s direct order = Obedience; Slacking off in a group = Social Loafing!',
            howToSolve: [
              'Conformity (Sherif autokinetic effect; Solomon Asch line-judgment study): Driven by Normative influence (wanting acceptance) & Informational influence (believing group knows better). Determinants: Group size, minority dissent (even 1 ally cuts conformity sharply!), nature of task, public vs private response.',
              'Compliance (3 Classic Techniques): (1) Foot-in-the-door (small request first → bigger request later); (2) Deadline technique ("Last day for discount!"); (3) Door-in-the-face (huge request refused → moderate real request accepted).',
              'Obedience (Milgram shock study — Why People Obey Authority): (1) Shifting responsibility onto authority ("just following orders"); (2) Authority status symbols (uniform/rank); (3) Gradual escalation of orders; (4) Fast-paced events leaving no time to reflect.',
              'Social Loafing (Latané) & Group Polarisation: Social loafing = less individual effort in groups (reduce by making individual work identifiable, increasing task value & cohesiveness). Group Polarisation = group choices become MORE extreme after discussion (persuasive arguments + bandwagon effect).'
            ],
            sampleQuestion: {
              marks: '4M Sample',
              prompt: 'Differentiate between conformity, compliance, and obedience. Explain Social Loafing and state two ways to reduce it.',
              answer: '• Conformity = yielding to group norms; Compliance = agreeing to a request; Obedience = obeying authority’s order.\n• Social Loafing = reduced individual effort in group work due to diffused responsibility; reduce by making each member’s effort identifiable and increasing cohesiveness.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'What is Group Polarisation? Explain why groups tend to make more extreme decisions after discussion.',
                answer: 'Strengthening of the group’s initial tendency after discussion, due to hearing fresh supporting arguments, bandwagon effect, and desire for approval from like-minded members.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'A manager orders a junior employee to delete safety records; employee obeys despite feeling uneasy. Identify the process and state two factors increasing it.',
                answer: 'Obedience. Factors: feeling authority bears responsibility, status/authority symbols, gradual escalation of orders.'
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
    subtitle: '4 crisp applied questions (~60 words) across EQ/Culture-Fair Tests, Self & Post-Freudians, Positive Health, and Psychotherapy Alliance/Rehabilitation.',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Culture-Fair Tests & Emotional Intelligence (Ch 1)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-1-1',
            code: '1.1',
            title: 'Verbal / Non-Verbal / Performance Tests, Culture-Fair vs Culture-Biased & Emotional Intelligence (EQ)',
            isBackup: false,
            simpleExplain:
              'Culture-fair tests (like Raven’s Progressive Matrices) use visual patterns instead of English/urban trivia so anyone from any background has an equal shot. EQ (Salovey & Mayer) is smartly reading and guiding emotions.',
            howToSolve: [
              'Types of Intelligence Tests: Verbal (needs reading/writing), Non-Verbal (pictures/patterns — Raven’s Progressive Matrices), Performance (manipulating physical blocks — Koh’s Block Design). Individual (1-on-1, sensitive) vs Group (many at once, faster).',
              'Culture-Biased vs Culture-Fair: Culture-biased favours one Western/urban schooling group; Culture-fair uses universal non-verbal experiences.',
              'Emotional Intelligence (Salovey & Mayer): Ability to monitor one’s own and others’ emotions, discriminate among them, and use this info to guide thinking and action (helps academic success, leadership, and stress control).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Differentiate between verbal, non-verbal, and performance intelligence tests with one example each, and define Emotional Intelligence.',
              answer: 'Verbal requires language; Non-verbal uses visual patterns (Raven’s Progressive Matrices); Performance manipulates objects (Koh’s Block Design). EQ = monitoring, discriminating, and using emotions to guide thought & action.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Why are culture-fair intelligence tests preferred in a diverse country like India? Give one example.',
                answer: 'They avoid language and urban cultural bias so children from rural or different linguistic backgrounds are assessed fairly (e.g. Raven’s Progressive Matrices).'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-2',
        chapterName: 'Self, Identity, Western vs Indian Self & Post-Freudians (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-2-1',
            code: '2.1',
            title: 'Self-Concept, Self-Esteem, Self-Efficacy, Western vs Indian Self & Post-Freudian Theorists',
            isBackup: false,
            simpleExplain:
              'Western culture draws a hard line between "Me" and "Others" (individualistic), whereas the Indian view sees a flexible boundary connecting self with family and nature (collectivistic).',
            howToSolve: [
              '4 Core Self Terms: Self-concept (how you perceive yourself), Self-esteem (value judgment of your worth), Self-efficacy (Bandura — belief you control outcomes/can succeed), Self-regulation (monitoring & delaying gratification — observation, self-instruction, self-reinforcement).',
              'Western vs Indian View of Self: Western = clear fixed boundary between self & others, dichotomous (individualistic); Indian = shifting boundary that expands to include family/society/cosmos (collectivistic, harmonious coexistence).',
              'Post-Freudian Theorists (1-Line Key Concept Each!): Carl Jung (Analytical Psychology — Collective Unconscious & Archetypes), Karen Horney (Basic Anxiety from disturbed parent-child ties & Optimism), Alfred Adler (Individual Psychology — Inferiority Complex & Striving for Superiority), Erik Erikson (Identity Crisis in adolescence).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Contrast the Western and Indian cultural perspectives on Self, and name one key contribution each of Carl Jung, Alfred Adler, and Erik Erikson.',
              answer: 'Western = rigid individual boundary; Indian = fluid boundary blending self with group/cosmos. Jung = Collective Unconscious/Archetypes; Adler = Inferiority Complex; Erikson = Identity Crisis.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Explain self-regulation and mention three psychological techniques of self-control.',
                answer: 'Ability to organise & monitor one’s own behaviour. Techniques: Observation of own behaviour, Self-instruction, and Self-reinforcement.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-5',
        chapterName: 'Psychotherapy Process, Ethics, Alternative Therapies & Rehabilitation (Ch 5)',
        isBackup: false,
        items: [
          {
            id: 'psy-3m-3-1',
            code: '3.1',
            title: 'Therapeutic Alliance, Ethics, Alternative Therapies (Yoga/Vipassana) & Rehabilitation of Mentally Ill',
            isBackup: false,
            simpleExplain:
              'Therapy succeeds on a warm trusting bond (Therapeutic Alliance), strict ethics (informed consent & confidentiality), holistic options like Yoga/Vipassana, and Rehabilitation that helps recovering patients rejoin society.',
            howToSolve: [
              'Therapeutic Alliance: Trusting, confiding client–therapist bond with 2 components — (1) Contractual nature, (2) Limited duration. Marked by Empathy, Warmth, Unconditional Positive Regard.',
              'Ethics in Psychotherapy (Any 3): Informed consent, Confidentiality, Alleviating personal distress, Integrity of practitioner–client relationship, Respect for human rights & dignity, Professional competence.',
              'Alternative Therapies: Yoga (Ashtanga yoga asanas + pranayama; Sudarshana Kriya Yoga / SKY for depression/PTSD; Kundalini Yoga for OCD) & Meditation (Vipassana / Mindfulness — passive observation of thoughts & breath).',
              'Rehabilitation (3 Steps): Occupational therapy (productive crafts for work discipline), Social skills training (role-play & interpersonal skills), Vocational training (job skills for self-sufficiency).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Explain the three components of rehabilitation of the mentally ill, and state two ethical standards in psychotherapy.',
              answer: 'Occupational therapy, Social skills training, and Vocational training (plus cognitive retraining). Ethics: Informed consent and strict client confidentiality.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'How do Yoga and Vipassana meditation serve as effective alternative therapies for psychological distress?',
                answer: 'Sudarshana Kriya Yoga (rapid breathing) lowers depression/stress; Kundalini yoga aids OCD; Vipassana mindfulness trains non-judgmental observation of thoughts and bodily sensations.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-6',
        chapterName: 'Factors Influencing Attitude Change & Types/Sources of Stress (Ch 6 & Ch 3)',
        isBackup: true,
        items: [
          {
            id: 'psy-3m-4-2',
            code: '4.1',
            title: 'Factors Influencing Attitude Change (Source, Message, Target) & 3 Types / Sources of Stress',
            isBackup: true,
            simpleExplain:
              'CBSE frequently rotates a 3-mark question on WHY an attitude changes (credible source, moderate-fear message, open target) or the 3 psychological/environmental sources of stress.',
            howToSolve: [
              'Factors Influencing Attitude Change (3 Pillars): (1) Characteristics of Existing Attitude (valence, extremeness, simplicity, centrality — simpler/extreme-free attitudes change more easily); (2) Source Characteristics (Credibility + Attractiveness); (3) Message Characteristics (Rational vs Emotional appeal, Motives activated, Mode of transmission — face-to-face beats mass media); (4) Target Characteristics (Persuasibility, strong prejudices, self-esteem, intelligence).',
              '3 Major Types of Stress (Ch 3): Physical & Environmental (noise, crowding, pollution, disasters), Psychological (Frustration = blocked goal, Conflicts = incompatible motives, Internal pressure = high self-expectations, Social pressure), and Social (strained family/peer relationships, bereavement).',
              '3 Sources of Stress: Life Events (major changes like moving/divorce), Hassles (daily irritants like traffic/water shortage), Traumatic Events (accidents, fires, natural disasters).'
            ],
            sampleQuestion: {
              marks: '3M Sample',
              prompt: 'Explain any three factors that influence attitude change (source, message, and target characteristics), OR distinguish between Life Events, Daily Hassles, and Traumatic Events as sources of stress.',
              answer: '• Attitude Change: Credible/attractive source, emotional/rational message via face-to-face mode, and high persuasibility/open target change attitudes faster.\n• Sources of Stress: Life Events (major planned/unplanned life shifts), Hassles (everyday petty irritants), Traumatic Events (extreme sudden shocks like accidents/disasters).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain the role of source characteristics and message characteristics in bringing about attitude change.',
                answer: 'Source credibility (expertise/trustworthiness) and attractiveness increase persuasion; messages combining rational facts with moderate emotional appeal delivered face-to-face are most effective.'
              },
              {
                year: 'CBSE 2023',
                prompt: 'Describe frustration, conflict, and internal pressure as sources of psychological stress.',
                answer: 'Frustration = blocking of needs/motives; Conflict = choosing between two or more incompatible goals; Internal pressure = unrealistic self-imposed expectations.'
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
    subtitle: '6 ultra-crisp 2-mark definitions & distinctions (~30 words each) combining CBSE repeaters and Sahodaya rotations across all 7 chapters.',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-1',
        chapterName: 'Aptitude, Interest, Creativity & Talent (Ch 1)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-1-1',
            code: '1.1',
            title: 'Aptitude vs Interest, Giftedness vs Talent & Creativity–Intelligence Link',
            isBackup: false,
            simpleExplain:
              'Aptitude = potential to learn a skill with training; Interest = liking an activity; Giftedness = broad general brilliance; Talent = standout skill in one narrow domain.',
            howToSolve: [
              'Aptitude vs Interest: Aptitude is underlying potential to acquire a specific skill after training; Interest is preference for engaging in an activity. Both are needed for career success.',
              'Giftedness vs Talent: Giftedness is exceptional general ability across wide areas; Talent is remarkable ability in a specific field (music, chess).',
              'Creativity & Intelligence: Positive correlation ONLY up to a minimum IQ threshold (Terman); high IQ does not guarantee creativity (creativity requires Divergent thinking).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate between giftedness and talent, and explain why high IQ alone does not guarantee creativity.',
              answer: 'Giftedness = exceptional general superior ability across wide areas vs Talent = remarkable skill in a specific field. Creativity needs divergent thinking (original ideas), so IQ correlates with creativity only up to a threshold (Terman).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'How is creativity related to intelligence? Mention one difference between creativity tests and intelligence tests.',
                answer: 'A certain minimum level of intelligence is needed for creativity, but beyond that high IQ does not guarantee creativity. Intelligence tests are closed-ended (convergent thinking); creativity tests are open-ended (divergent thinking).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Differentiate between aptitude and interest.',
                answer: 'Aptitude is underlying potential to acquire specific skills with training; interest is a preference for engaging in a particular activity.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-2',
        chapterName: 'Self-Concept vs Self-Esteem & Personal vs Social Identity (Ch 2)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-2-1',
            code: '2.1',
            title: 'Self-Concept vs Self-Esteem, Self-Efficacy & Personal vs Social Identity',
            isBackup: false,
            simpleExplain:
              'Self-concept describes WHAT you are; Self-esteem judges HOW WORTHY you feel; Self-efficacy is belief you CAN succeed. Personal identity makes you unique; Social identity links you to a group.',
            howToSolve: [
              'Self-Concept vs Self-Esteem: Self-concept = descriptive perception of one’s own attributes/competencies; Self-esteem = evaluative judgment of one’s personal worth.',
              'Self-Efficacy (Bandura): Extent to which a person believes they control life outcomes and can successfully perform a specific task.',
              'Personal vs Social Identity: Personal identity = unique individual qualities (name, talents); Social identity = aspects linking a person to a social/cultural group (Indian, student).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Distinguish between personal identity and social identity with one example each, and define self-efficacy.',
              answer: 'Personal identity = unique traits differentiating you (name, artistic skill); Social identity = attributes linking you to a social group (Indian, student). Self-efficacy = belief that you can perform a task and control outcomes.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Differentiate between personal identity and social identity with examples.',
                answer: 'Personal identity refers to unique qualities making a person distinct (e.g. "I am honest/a singer"); social identity connects a person to a cultural or social group (e.g. "I am a North Indian / school prefect").'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Distinguish between self-concept and self-esteem.',
                answer: 'Self-concept = perception of one’s own traits/competencies; Self-esteem = evaluative sense of personal worth.'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-3',
        chapterName: 'Eustress vs Distress & Social Support Types (Ch 3)',
        isBackup: true,
        items: [
          {
            id: 'psy-2m-6-1',
            code: '3.1',
            title: 'Eustress vs Distress, Life Skills (Assertiveness/Time Management) & 3 Types of Social Support',
            isBackup: true,
            simpleExplain:
              'Not all stress is bad: Eustress sharpens focus for peak performance, while Distress causes wear and tear. Social support buffers stress in 3 forms: Tangible (material help), Informational (advice), and Emotional (care).',
            howToSolve: [
              'Eustress vs Distress: Eustress = optimal positive level of stress that enhances energy and performance (e.g. pre-match excitement); Distress = excessive negative stress causing physiological/psychological wear and tear.',
              '3 Forms of Social Support: (1) Tangible support (money, goods, practical help); (2) Informational support (advice, study notes, guidance); (3) Emotional support (reassurance, love, empathy from loved ones).',
              'Key Life Skills (2M): Assertiveness (communicating feelings/needs clearly & confidently without hurting others) and Time Management (prioritising realistic goals).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Differentiate between eustress and distress, and explain any two forms of social support that buffer stress.',
              answer: 'Eustress = positive optimal arousal improving performance; Distress = harmful chronic wear and tear. Social support forms: Tangible (material/financial aid), Informational (helpful advice), Emotional (empathy/caring).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Explain tangible support and emotional support as stress buffers.',
                answer: 'Tangible support involves material aid like money or notes during crisis; emotional support provides empathy, reassurance, and belonging from family or friends.'
              }
            ]
          }
        ]
      },
      {
        num: '4',
        chapterId: 'psy-ch-4',
        chapterName: 'The 4 Ds & Delusion vs Hallucination (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-3-1',
            code: '4.1',
            title: 'The 4 Ds of Abnormal Behaviour (Deviance, Distress, Dysfunction, Danger) & Delusion vs Hallucination',
            isBackup: false,
            simpleExplain:
              'Abnormality is spotted by the 4 Ds: Deviance (unusual), Distress (upsetting), Dysfunction (breaks daily routine), Danger (unsafe). Delusion = false BELIEF; Hallucination = false PERCEPTION!',
            howToSolve: [
              '4 Ds: Deviance (extreme/unusual from norms), Distress (unpleasant/upsetting), Dysfunction (interferes with daily tasks), Danger (harm to self or others).',
              'Delusion vs Hallucination: Delusion is a false fixed belief held despite contrary evidence; Hallucination is a sensory perception without any external stimulus.'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Explain any two of the 4 Ds of abnormal behaviour and differentiate delusion from hallucination.',
              answer: 'Deviance = departure from social norms; Dysfunction = interferes with daily functioning. Delusion = false belief; Hallucination = perception without external stimulus.'
            },
            pyqs: [
              {
                year: 'CBSE 2023',
                prompt: 'Distinguish between delusions and hallucinations with one example each.',
                answer: 'Delusion = false fixed belief despite evidence (e.g. believing neighbours are spying); Hallucination = sensory perception without stimulus (e.g. hearing voices when alone).'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Explain any two of deviance, distress, dysfunction, danger (OR) differentiate delusion and hallucination.',
                answer: 'Give crisp 1-line definitions for each D; Delusion (false fixed belief) vs Hallucination (false perception without stimulus).'
              }
            ]
          }
        ]
      },
      {
        num: '5',
        chapterId: 'psy-ch-5',
        chapterName: 'Token Economy, ECT & Healing Factors (Ch 5)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-4-1',
            code: '5.1',
            title: 'Token Economy, Biomedical Therapy (ECT) & Factors Contributing to Healing in Psychotherapy',
            isBackup: false,
            simpleExplain:
              'Token economy rewards positive behaviour with exchangeable tokens; ECT is a medical/biomedical shock therapy under anaesthesia; and healing depends on catharsis, alliance, and technique.',
            howToSolve: [
              'Token Economy: Positive reinforcement giving tokens for desired behaviour that are later traded for rewards.',
              '4 Factors Contributing to Healing: (1) Techniques adopted by therapist, (2) Therapeutic alliance (warmth/empathy), (3) Catharsis (emotional unburdening), (4) Non-specific factors (patient motivation + therapist warmth).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Define catharsis and state two factors contributing to healing in psychotherapy.',
              answer: 'Catharsis is the process of emotional unburdening during therapy. Healing factors: specific therapeutic techniques, trusting therapeutic alliance, catharsis, and client motivation / therapist warmth.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'State any two factors that contribute to healing in psychotherapy.',
                answer: 'Techniques adopted by the therapist, trusting therapeutic alliance, emotional unburdening (catharsis), and non-specific client/therapist factors.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'What is meant by token economy?',
                answer: 'Behaviour therapy technique where tokens are awarded as positive reinforcement for wanted behaviours and exchanged for rewards.'
              }
            ]
          }
        ]
      },
      {
        num: '6',
        chapterId: 'psy-ch-6',
        chapterName: 'Stereotype, Prejudice & Group Types (Ch 6 & Ch 7)',
        isBackup: false,
        items: [
          {
            id: 'psy-2m-5-1',
            code: '6.1',
            title: 'Stereotype vs Prejudice vs Discrimination & Primary vs Secondary / In-Group vs Out-Group',
            isBackup: false,
            simpleExplain:
              'Stereotype = thought, Prejudice = feeling, Discrimination = unfair action. Primary groups (family) are warm and lifelong; Secondary groups (office/party) are impersonal and goal-driven.',
            howToSolve: [
              'Stereotype / Prejudice / Discrimination: Cognitive overgeneralisation → Negative affective attitude → Unfair behavioural action.',
              'Primary vs Secondary & In-Group vs Out-Group: Primary (pre-existing, face-to-face, warm — family) vs Secondary (impersonal, easy to leave — political party). In-group ("we", seen as diverse/favourable) vs Out-group ("they", seen negatively).'
            ],
            sampleQuestion: {
              marks: '2M Sample',
              prompt: 'Distinguish between primary and secondary groups with one example each.',
              answer: 'Primary groups are pre-existing with warm face-to-face ties (e.g. family); Secondary groups are impersonal, indirect, and joined for a goal (e.g. political party).'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Differentiate between in-group and out-group, and explain how stereotype differs from prejudice.',
                answer: 'In-group ("we") is viewed favourably and diversely while out-group ("they") is stereotyped negatively. Stereotype is the cognitive cluster of beliefs; prejudice is the negative affective attitude.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Ankit believes all people from a town are dishonest after meeting only two. Name this phenomenon and suggest one strategy to reduce prejudice.',
                answer: 'Stereotype (cognitive basis of prejudice). Strategy: education & positive equal-status intergroup contact.'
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
    subtitle: '2 scenario passages (1M identification + 2M features/strategies) — Universal spotters for Disorders (Ch 4), Stress/Burnout (Ch 3), and Defence/Group Cases (Ch 2/7).',
    chapters: [
      {
        num: '1',
        chapterId: 'psy-ch-4',
        chapterName: 'Case Pattern 1: Disorder Identification Vignettes (Ch 4)',
        isBackup: false,
        items: [
          {
            id: 'psy-case-1-1',
            code: '1.1',
            title: 'Universal Disorder Case Spotter: Panic vs PTSD vs OCD vs GAD vs Bipolar vs ADHD/Autism',
            isBackup: false,
            simpleExplain:
              'Match ANY clinical passage in 10 seconds using the signature symptom cue, then quote 2 exact phrases from the passage for guaranteed 3/3 marks!',
            howToSolve: [
              'Panic Disorder: Sudden unprovoked 10–15 min terror attacks — racing heart, sweating, trembling, breathlessness, fear of dying + fear of next attack / avoiding crowds.',
              'PTSD: Follows major trauma (accident/disaster) — flashbacks, nightmares, avoiding reminders, hyper-startle.',
              'OCD: Recurrent intrusive thoughts (Obsessions) + repetitive rituals like washing/checking (Compulsions).',
              'GAD: Prolonged, diffuse, vague worry + hypervigilance (no sudden attack peak).',
              'Bipolar I: Swings between manic euphoria/sleeplessness and deep depression. ADHD: Inattention + fidgety hyperactivity. Autism (ASD): Poor eye contact/social communication + rigid repetitive routines.'
            ],
            sampleQuestion: {
              marks: '3M Case Study',
              prompt:
                'Six months after surviving a highway crash, Meera still gets vivid daytime flashbacks and nightmares of the collision, refuses to sit in cars, and jumps violently at any horn sound.\n(i) Identify the disorder Meera is experiencing. [1]\n(ii) Quote two diagnostic features from the vignette supporting your answer. [2]',
              answer: '• (i) Post-Traumatic Stress Disorder (PTSD).\n• (ii) Recurrent intrusive flashbacks/nightmares after a life-threatening trauma + persistent avoidance of trauma reminders (cars) and heightened startle response.'
            },
            pyqs: [
              {
                year: 'Set A 2026–27',
                prompt: 'Case 1 (Ritu, Q30–31): Identify the disorder from sudden racing heart/trembling/fear of dying episodes + avoiding crowds [1] and state two supporting features [2].',
                answer: 'Panic Disorder. Supporting features: recurrent sudden physiological terror episodes + anticipatory worry/avoidance of crowds.'
              },
              {
                year: 'CBSE 2024',
                prompt: 'Case: A student checks door locks 20 times every night due to intrusive fear of burglary, causing severe distress. Identify the disorder and distinguish its two components.',
                answer: 'OCD. Obsession = intrusive recurring thought of burglary; Compulsion = repetitive ritual of checking locks 20 times.'
              }
            ]
          }
        ]
      },
      {
        num: '2',
        chapterId: 'psy-ch-3',
        chapterName: 'Case Pattern 2: Stress, Burnout & Management Techniques (Ch 3)',
        isBackup: false,
        items: [
          {
            id: 'psy-case-2-1',
            code: '2.1',
            title: 'Burnout vs Eustress/Distress & All 6 NCERT Stress Management Techniques',
            isBackup: false,
            simpleExplain:
              'When chronic overwork leaves someone physically, emotionally, and mentally drained, the exact NCERT term is BURNOUT — and you can pick any 2 of the 6 official NCERT stress management techniques for full marks!',
            howToSolve: [
              'Spot Burnout vs Eustress vs Distress: Eustress = positive optimal arousal boosting performance; Distress = harmful wear & tear; Burnout = state of physical, emotional & mental exhaustion after chronic stress.',
              '6 Official NCERT Stress Management Techniques (Memorise ANY 3!): (1) Relaxation Techniques (deep breathing / progressive muscle relaxation); (2) Meditation Procedures (yogic/mindful calm); (3) Biofeedback (monitoring physiological HR/BP to learn relaxation); (4) Creative Visualisation (calm mental imagery + realistic goals); (5) Cognitive Behavioural Techniques (Meichenbaum’s Stress Inoculation — replacing negative self-talk); (6) Regular Aerobic Exercise (walking, jogging, swimming).'
            ],
            sampleQuestion: {
              marks: '3M Case Study',
              prompt:
                'After working double shifts for eight months without a break, Dev feels chronically exhausted, catches frequent colds, feels cynical about patients he once cared for, and dreads going to work.\n(i) Name the stress-induced exhaustion state Dev is experiencing, and the field studying his frequent colds under stress. [1]\n(ii) Suggest any two NCERT stress management techniques to help him recover. [2]',
              answer: '• (i) Burnout (and Psychoneuroimmunology / PNI explains lowered immunity causing frequent colds).\n• (ii) Any two: Relaxation techniques (progressive muscle relaxation), Meditation/Yoga, Biofeedback, Creative visualisation, Cognitive behavioural techniques (Stress Inoculation), or Regular aerobic exercise.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'Case: An executive experiencing chronic job stress develops hypertension and recurring migraines. Explain which stage of Selye’s GAS he is approaching and suggest two stress-management techniques.',
                answer: 'Approaching Exhaustion stage (physiological resources depleted, stress-related diseases emerge). Suggest Biofeedback / Relaxation techniques / Aerobic exercise / CBT.'
              },
              {
                year: 'Set A 2026–27',
                prompt: 'Case 2 (Karan, Q32–33): Name the state of physical, emotional and mental exhaustion [1] and suggest any two stress management techniques [2].',
                answer: 'Burnout + any two NCERT stress management techniques (e.g. Relaxation techniques & Regular exercise / Meditation).'
              }
            ]
          }
        ]
      },
      {
        num: '3',
        chapterId: 'psy-ch-2',
        chapterName: 'Case Pattern 3: Ego Defence Mechanisms & Group Dynamics Vignettes (Ch 2 & Ch 7)',
        isBackup: true,
        items: [
          {
            id: 'psy-case-3-1',
            code: '3.1',
            title: 'Spot Any Applied Case: Defence Mechanisms, Social Loafing & Conformity/Obedience',
            isBackup: true,
            simpleExplain:
              'Board case passages also love short everyday stories testing Defence Mechanisms (blaming others = Projection; making excuses = Rationalisation) or Group Dynamics (slacking in a team = Social Loafing).',
            howToSolve: [
              'Defence Mechanism Cues: Making excuses for failing → Rationalisation; Accusing others of your own flaw → Projection; Acting super nice to someone you hate → Reaction Formation; Refusing to accept a medical diagnosis → Denial; Blocking out a painful memory → Repression.',
              'Group Dynamics Cues: Team output drops per person as group gets bigger → Social Loafing; Arguing over leader → Storming; Setting rules → Norming; Publicly matching peers to fit in → Conformity; Obeying boss’s command → Obedience.'
            ],
            sampleQuestion: {
              marks: '3M Case Study',
              prompt: 'After failing a driving test, Aarav insists the instructor was biased and the car’s brakes were faulty. (i) Identify the ego defence mechanism [1]. (ii) Define it and name one other defence mechanism [2].',
              answer: '• (i) Rationalisation.\n• (ii) Making unreasonable behaviour/failure seem logical and acceptable via excuses; other examples: Projection, Repression, Denial, Reaction formation.'
            },
            pyqs: [
              {
                year: 'CBSE 2024',
                prompt: 'In a group tug-of-war, each student pulls with less force than when pulling alone. Identify the phenomenon and give two reasons why it occurs.',
                answer: 'Social Loafing. Reasons: diffusion of responsibility, feeling individual effort won’t be evaluated, low group cohesiveness.'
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
    trap: 'Binet & Simon gave Mental Age (1908); William Stern gave the IQ formula (1912): IQ = (MA/CA) × 100.',
    why: 'Examiners love swapping Binet vs Stern — remember: Binet = MA, Stern = IQ formula.'
  },
  {
    num: 2,
    trap: 'IQ ≥ 130 + high ability = Gifted (2.2%); Average IQ = 90–109 (~50%); Intellectual Disability = IQ < 70 (2.2%).',
    why: 'Frequently tested directly in Section A MCQs (including Set A Q1) and NPC numericals.'
  },
  {
    num: 3,
    trap: 'Raven’s Progressive Matrices is NON-VERBAL & CULTURE-FAIR (measures simultaneous processing); Koh’s Block Design is a PERFORMANCE test.',
    why: 'Never classify Raven’s as verbal or culture-biased.'
  },
  {
    num: 4,
    trap: 'Self-efficacy (Bandura) = belief "I can perform this task"; Self-esteem = value judgment of self-worth; Self-concept = view of own attributes.',
    why: 'Classic Section A confusion trap (tested in Set A Q2 & Q16).'
  },
  {
    num: 5,
    trap: '16PF = Raymond Cattell; EPQ = Eysenck; Big Five (OCEAN) = Costa & McCrae; Cardinal/Central/Secondary = Allport.',
    why: 'Match each theorist cleanly — Cattell = 16PF, Costa & McCrae = Big Five, Allport = Cardinal/Central/Secondary.'
  },
  {
    num: 6,
    trap: 'Social Identity = self-concept from group membership; Personal Identity = unique personal traits.',
    why: 'Indian/student/team member = Social identity; name/height/talent = Personal identity.'
  },
  {
    num: 7,
    trap: 'Eustress = optimal positive arousal boosting performance; Chronic stress weakens immunity via lower NK cells (PNI).',
    why: 'Watch A/R traps: "Chronic stress weakens immunity" + "Yoga reduces stress" → BOTH are true, but R does NOT explain A → Option (b)!'
  },
  {
    num: 8,
    trap: 'Delusion = false fixed BELIEF; Hallucination = false PERCEPTION without stimulus; Alogia & Avolition are NEGATIVE symptoms of Schizophrenia.',
    why: 'Positive = abnormal extras ADDED (delusions, hallucinations); Negative = normal abilities MISSING.'
  },
  {
    num: 9,
    trap: 'Intrusive thoughts + rituals = OCD; Sudden 10-min terror attacks = Panic Disorder; Post-trauma flashbacks = PTSD; Vague chronic worry = GAD.',
    why: 'Memorise the exact 1-line cue for each anxiety/trauma disorder.'
  },
  {
    num: 10,
    trap: 'Biomedical therapy = Electroconvulsive Therapy (ECT) & Drugs — NOT Free Association, Token Economy, or Client-Centred Therapy.',
    why: 'ECT is a medical/physical procedure; the others are psychotherapies.'
  },
  {
    num: 11,
    trap: 'Carl Rogers’ Client-Centred Therapy = NON-DIRECTIVE; Systematic Desensitisation (Wolpe) uses RECIPROCAL INHIBITION.',
    why: 'Rogers lets the client lead growth with empathy & unconditional positive regard.'
  },
  {
    num: 12,
    trap: 'Balance Theory (P–O–X) = Fritz Heider; Cognitive Dissonance = Leon Festinger; Two-Step = S.M. Mohsin. (−, −, +) is BALANCED!',
    why: 'In P–O–X, ALL 3 positive OR TWO negative + ONE positive = Balanced!'
  },
  {
    num: 13,
    trap: 'Attitude ABC: Affective = feelings/emotions; Behavioural = tendency to act; Cognitive = beliefs/thoughts.',
    why: 'Direct MCQ favourite — Affect = Emotion/Feelings.'
  },
  {
    num: 14,
    trap: 'Matching peers to fit in = Conformity (Asch); Agreeing to a request = Compliance; Following a boss’s direct order = Obedience (Milgram).',
    why: 'Group acceptance without command = Conformity; Authority command = Obedience.'
  }
];
