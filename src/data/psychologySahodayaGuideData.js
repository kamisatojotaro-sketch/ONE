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
            marksTag: '6 Marks • Compare + 6 Points',
            isBackup: false,
            askedAs:
              'Differentiate between psychometric and information-processing approaches to intelligence. Explain Sternberg’s Triarchic theory, Gardner’s theory, and the PASS model of intelligence.',
            comparisonTable: {
              headers: ['Aspect', 'Psychometric Approach', 'Information-Processing Approach'],
              rows: [
                ['Main focus', 'Considers intelligence as an ==aggregate of abilities== (expresses ==what== makes up intelligence).', 'Describes the ==cognitive processes== people use in reasoning and problem solving (==how== the brain works).'],
                ['Key theories', '==Unifactor (Binet)==, ==Two-Factor (Spearman: g + s)==, ==Primary Mental Abilities (Thurstone: 7)==, ==Hierarchical (Jensen)==, ==Guilford (180 cells)==.', '==Triarchic Theory (Sternberg)==, ==Multiple Intelligences (Gardner)==, ==PASS Model (Das, Naglieri & Kirby)==.']
              ]
            },
            answerLabel: 'Answer (6 Key Points for Full Marks)',
            answerPoints: [
              '==Sternberg’s Triarchic Theory (1985)== defines 3 types: ==Componential / Analytical== (Knowledge Acquisition, Meta/Planning, Performance components), ==Experiential / Creative== (using past experience creatively on novel tasks), and ==Contextual / Practical== ("street-smart" — adapting to, shaping, or selecting environments).',
              '==Gardner’s 8 Multiple Intelligences== argue that intelligence is NOT one entity, but 8 independent, interacting types: ==Linguistic== (poets), ==Logical-Mathematical== (scientists), ==Spatial== (pilots/architects), ==Musical==, ==Bodily-Kinaesthetic== (athletes/surgeons), ==Interpersonal== (counsellors), ==Intrapersonal== (philosophers), and ==Naturalistic== (botanists).',
              '==PASS Model — Unit 1 (Arousal / Attention)==: Located in the ==brain stem and thalamus==; optimal arousal focuses attention on key stimuli and filters distractions.',
              '==PASS Model — Unit 2 (Simultaneous Processing)==: Located in ==occipital–parietal–temporal lobes==; integrates concepts into a meaningful holistic pattern (e.g. ==Raven’s Progressive Matrices==).',
              '==PASS Model — Unit 2 (Successive Processing)==: Remembers information ==serially== so recall of one item cues the next (e.g. digits, alphabets, multiplication tables).',
              '==PASS Model — Unit 3 (Planning)==: Located in the ==prefrontal cortex==; allows us to think of possible courses of action, implement them, and evaluate effectiveness. Assessed by ==CAS (Cognitive Assessment System, ages 5–18)==.'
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
            marksTag: '6 Marks • 6 Points',
            isBackup: false,
            askedAs:
              'What is a psychological test? Explain its main characteristics with examples. OR Describe the Normal Probability Curve (NPC) of IQ and the four levels of intellectual disability.',
            answerLabel: 'Answer (6 Key Points)',
            answerPoints: [
              '==Psychological Test Definition==: An ==objective and standardised measure== of a sample of an individual’s mental/behavioural characteristics (e.g. ==Stanford–Binet==, ==Raven’s Progressive Matrices==, ==Wechsler scales==).',
              '==Objectivity & Standardisation==: ==Objectivity== ensures two independent scorers give the same score; ==Standardisation== enforces uniform administration instructions, time limits, and scoring procedures.',
              '==Reliability & Validity==: ==Reliability== measures consistency of scores over time (==Test–Retest== & ==Split-Half==); ==Validity== checks whether the test actually measures what it claims to measure.',
              '==Norms==: The normal/average performance of a ==representative group== used as a benchmark to compare an individual’s score.',
              '==IQ Formula & NPC Bell Curve==: William Stern (1912) gave ==IQ = (MA / CA) × 100==. On the symmetrical NPC (mean = 100): ==Average (90–109) = ~50%==, ==Gifted (≥ 130) = 2.2%== (==Renzulli’s 3-ring model==: High Ability + High Creativity + High Commitment), ==Intellectual Disability (< 70) = 2.2%==.',
              '==4 Levels of Intellectual Disability== (IQ < 70 + adaptive deficits before age 18): ==Mild (55–69)== (independent with minor support), ==Moderate (40–54)== (supervised work & self-care), ==Severe (25–39)== & ==Profound (< 25)== (lifelong custodial care). Causes: ==genetic/chromosomal (Down’s syndrome)==, prenatal infections, birth trauma.'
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
            marksTag: '6 Marks • 6 Points',
            isBackup: false,
            askedAs:
              'Explain Freud’s levels of consciousness and structural model of personality. Describe any four ego defence mechanisms with examples and the five psychosexual stages.',
            answerLabel: 'Answer (6 Key Points)',
            answerPoints: [
              '==3 Levels of Consciousness== (Iceberg Model): ==Conscious== (thoughts/feelings in present awareness), ==Preconscious== (easily recalled with effort), and ==Unconscious== (largest hidden part storing repressed wishes & traumatic memories).',
              '==Id (Pleasure Principle)==: Entirely ==unconscious==; seeks immediate gratification of primitive instinctual needs (==libido== / life instinct) without caring about reality or morals.',
              '==Ego (Reality Principle)==: Mediates realistically between ==Id urges, Superego morals, and external reality== to satisfy desires in socially acceptable ways.',
              '==Superego (Moral Principle)==: Acts as the ==conscience==; enforces internalised parental/social rules and creates feelings of ==guilt== when violated.',
              '==5 Ego Defence Mechanisms==: ==Repression== (pushing painful thoughts into unconscious), ==Projection== (attributing own unacceptable trait onto others), ==Denial== (refusing to accept reality), ==Reaction Formation== (behaving opposite to true feelings), ==Rationalisation== (making logical excuses for failure).',
              '==5 Psychosexual Stages==: ==Oral== (mouth) → ==Anal== (toilet training) → ==Phallic== (==Oedipus / Electra complex==) → ==Latency== (school/friends) → ==Genital== (mature adult intimacy). ==Fixation== = stuck at an earlier stage; ==Regression== = slipping back to childish habits under stress.'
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
            title: 'Personality Assessment: Self-Report Measures vs Projective Techniques',
            marksTag: '6 Marks • Compare + Tests',
            isBackup: false,
            askedAs:
              'Compare self-report measures and projective techniques of personality assessment. Describe Rorschach’s Inkblot Test, TAT, and limitations of self-report inventories.',
            comparisonTable: {
              headers: ['Aspect', 'Self-Report Measures (Direct)', 'Projective Techniques (Indirect)'],
              rows: [
                ['Nature of stimuli', '==Structured, direct questions== (True/False or rating scales).', '==Unstructured, ambiguous stimuli== (inkblots, vague pictures).'],
                ['What it reveals', 'Conscious self-reported traits; quick objective scoring.', '==Hidden unconscious motives & conflicts== (hard to fake).'],
                ['Examples', '==MMPI== (Hathaway & McKinley, 567 items), ==EPQ== (Eysenck), ==16PF== (Cattell).', '==Rorschach Inkblot Test==, ==TAT== (Morgan & Murray), ==Rosenzweig P–F Study==.'],
                ['Key limitations', '==Social desirability bias== ("faking good") & ==Acquiescence== (saying "Yes").', 'Requires ==expert qualitative scoring==; lower reliability/standardisation.']
              ]
            },
            answerLabel: 'Key Tests to Explain (3 Points)',
            answerPoints: [
              '==Rorschach Inkblot Test== (Hermann Rorschach): ==10 inkblot cards== (5 B&W, 2 black+red, 3 pastel) administered in 2 phases — ==Performance Proper== (what do you see?) and ==Inquiry== (where & why?).',
              '==Thematic Apperception Test (TAT)== (Morgan & Murray): ==30 B&W picture cards + 1 blank card==; client writes a story with past, present, and future (==Uma Chowdhury’s Indian adaptation==).',
              '==Behavioural Analysis== (Interview, Observation, Ratings): Watch for ==Halo effect== (judging all traits from one strong trait) and ==Middle-category bias== (picking safe middle scores).'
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
            title: 'Type, Trait (Allport, Cattell, Eysenck, Big Five OCEAN) & Humanistic Approaches',
            marksTag: '6 Marks • 6 Points',
            isBackup: true,
            askedAs:
              'Explain the trait approach to personality (Allport, Cattell, Big Five OCEAN) and how Rogers’ humanistic approach views a healthy personality.',
            answerLabel: 'Answer (6 Key Points)',
            answerPoints: [
              '==Trigunas (Indian Type Approach — Charak Samhita)==: ==Sattva== (clean, truthful, disciplined), ==Rajas== (intensive activity, desire, envy), and ==Tamas== (anger, arrogance, laziness).',
              '==Carl Jung & Friedman–Rosenman Types==: Jung divided people into ==Extraverts== (sociable/outgoing) vs ==Introverts== (quiet/reflective). Friedman–Rosenman gave ==Type A== (competitive/impatient — heart risk), ==Type B== (relaxed), ==Type C== (unassertive/cancer-prone), and ==Type D== (depression-prone).',
              '==Gordon Allport’s Trait Classification==: ==Cardinal traits== (single dominating trait, e.g. Gandhi’s non-violence), ==Central traits== (general building blocks like warm/honest), and ==Secondary traits== (minor situational preferences).',
              '==Cattell & Eysenck==: ==Raymond Cattell== identified ==16 source traits== using factor analysis (==16PF==). ==Eysenck== grouped traits into 3 dimensions: ==Neuroticism vs Emotional Stability==, ==Extraversion vs Introversion==, and ==Psychoticism==.',
              '==Big Five Model (Costa & McCrae — OCEAN)==: ==Openness== (imaginative), ==Conscientiousness== (organised/dependable), ==Extraversion== (sociable), ==Agreeableness== (helpful/cooperative), and ==Neuroticism== (anxious/moody).',
              '==Humanistic Approach (Rogers & Maslow)==: ==Carl Rogers== says a ==fully functioning person== has congruence between ==Real Self and Ideal Self== nurtured by ==unconditional positive regard==; ==Abraham Maslow== emphasises reaching ==self-actualisation==.'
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
            marksTag: '6 Marks • Points + Compare',
            isBackup: false,
            askedAs:
              'Describe the positive, negative, and psychomotor symptoms of schizophrenia with examples. OR Differentiate between Major Depressive Disorder and Bipolar Disorder.',
            answerLabel: 'Schizophrenia Symptoms (3 Core Buckets)',
            answerPoints: [
              '==Positive Symptoms (pathological excesses)==: ==Delusions== (false fixed beliefs — persecution, reference, grandeur, control), ==Hallucinations== (false sensory perceptions — ==auditory voices== most common), and ==Formal Thought Disorders== (derailment, ==neologisms==).',
              '==Negative Symptoms (pathological deficits)==: ==Alogia== (poverty of speech), ==Blunted / Flat affect== (reduced or no emotional expression), and ==Avolition== (apathy / inability to initiate goal-directed activity).',
              '==Psychomotor Symptoms (catatonia)==: ==Catatonic stupor== (motionless & silent for long periods), ==Catatonic rigidity== (rigid upright posture), and ==Catatonic posturing== (awkward bizarre poses held for hours).'
            ],
            comparisonTable: {
              headers: ['Aspect', 'Major Depressive Disorder (MDD)', 'Bipolar I Disorder'],
              rows: [
                ['Polarity & episodes', '==Unipolar== — prolonged depressed mood alone.', 'Alternates between ==Manic episodes== and ==Depressive episodes==.'],
                ['Key symptoms', 'Persistent sadness, ==anhedonia== (loss of pleasure), fatigue, sleep/appetite changes, worthlessness, ==suicidal ideation==.', '==Mania==: euphoric mood, hyper-talkativeness, sleeplessness, distractibility, impulsive decisions (alternating with depression).']
              ]
            },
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
            title: 'Behaviour, Cognitive & Humanistic–Existential Therapies',
            marksTag: '6 Marks • 6 Points',
            isBackup: false,
            askedAs:
              'Explain Wolpe’s Systematic Desensitisation, Ellis’s Rational Emotive Therapy (RET), and Aaron Beck’s Cognitive Therapy. OR Explain Rogers’ Client-Centred Therapy & Frankl’s Logotherapy.',
            answerLabel: 'Answer (6 Key Points)',
            answerPoints: [
              '==Systematic Desensitisation (Wolpe)==: Builds an ==anxiety hierarchy== (least to most fearful) and pairs each step with ==deep muscle relaxation==. Works on the ==Principle of Reciprocal Inhibition== (relaxation & anxiety cannot coexist).',
              '==Other Behaviour Techniques==: ==Token Economy== (positive reinforcement tokens traded for rewards), ==Aversive Conditioning== (pairing unwanted habit like alcohol with unpleasant stimulus), ==Differential Reinforcement== (reward wanted, ignore unwanted), and ==Modelling== (imitating a role model).',
              '==Ellis’s Rational Emotive Therapy (RET)==: Uses ==ABC analysis== (==Antecedent event → Irrational "must/should" Belief → Consequence==) and challenges irrational beliefs through gentle ==non-directive disputing==.',
              '==Aaron Beck’s Cognitive Therapy==: Identifies childhood ==negative core schemas== that trigger ==cognitive distortions== and ==automatic negative thoughts== — repaired via ==cognitive restructuring==.',
              '==Cognitive Behaviour Therapy (CBT)==: Short, ==bio-psycho-social approach== combining cognitive restructuring + behavioural techniques (highly effective for anxiety, depression, panic).',
              '==Humanistic–Existential Therapies==: ==Carl Rogers’ Client-Centred Therapy== (==non-directive==, ==empathy==, ==unconditional positive regard==, warmth → self-actualisation); ==Viktor Frankl’s Logotherapy== (finding ==meaning in life== for existential anxiety); ==Fritz Perls’ Gestalt Therapy== (here-and-now awareness).'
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
            title: 'Tuckman’s 5 Stages of Group Formation & 4 Group Structural Elements',
            marksTag: '6 Marks • 6 Points',
            isBackup: true,
            askedAs:
              'Explain Tuckman’s five stages of group formation. OR Define a group and explain its four structural elements (roles, norms, status, cohesiveness) with examples.',
            answerLabel: 'Answer (6 Key Points)',
            answerPoints: [
              '==Stage 1 — Forming==: Members meet for the first time with ==uncertainty== about purpose, structure, and leadership while getting acquainted.',
              '==Stage 2 — Storming==: ==Intragroup conflict== arises over leadership, power, and who will perform which tasks.',
              '==Stage 3 — Norming==: Conflicts resolve; ==shared norms and group identity== ("we-feeling") develop.',
              '==Stage 4 — Performing==: Group structure is fully functional and members focus energy on ==achieving the common goal==.',
              '==Stage 5 — Adjourning==: Once the task is completed, the ==group disbands== (temporary committees/projects).',
              '==4 Elements of Group Structure==: ==Roles== (socially defined duties like captain), ==Norms== (unspoken/written rules like punctuality), ==Status== (==ascribed== by seniority vs ==achieved== by talent), and ==Cohesiveness== (togetherness — extreme cohesiveness risks ==Groupthink==!).'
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
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Distinguish between primary and secondary appraisal in Lazarus’s cognitive theory. Explain Hans Selye’s GAS stages and how chronic stress affects immunity (PNI).',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Lazarus Cognitive Appraisal==: ==Primary appraisal== evaluates an event as positive, neutral, or negative (==Harm, Threat, or Challenge==). ==Secondary appraisal== assesses whether one has the ==coping abilities & resources== (mental, physical, social) to handle it.',
              '==GAS Stage 1 — Alarm Reaction==: Presence of a noxious stressor activates the ==adrenal–pituitary–cortex system==, releasing ==fight-or-flight hormones== (adrenaline, cortisol).',
              '==GAS Stage 2 — Resistance Stage==: The ==parasympathetic nervous system== calls for cautious use of bodily reserves to confront the stressor continuously.',
              '==GAS Stage 3 — Exhaustion Stage & PNI==: Prolonged stress drains reserves, causing ==stress-related diseases== (ulcers, hypertension). ==Psychoneuroimmunology (PNI)== shows chronic stress reduces ==Natural Killer (NK) cell & T-cell== activity, weakening immunity.'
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
            title: 'Coping Strategies (Endler & Parker vs Lazarus & Folkman) & Hardiness (3 Cs)',
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Explain Endler & Parker’s three coping strategies with examples. What are the three Cs of Kobasa’s stress-resistant personality (Hardiness)?',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Task-Oriented Coping (Endler & Parker)==: Obtaining information and ==acting directly== to prioritise and solve the stressful problem (e.g. making a study timetable).',
              '==Emotion-Oriented Coping==: Efforts to ==manage emotions & maintain hope== by venting anger/frustration or comforting oneself (e.g. talking to a close friend).',
              '==Avoidance-Oriented Coping==: ==Denying or minimising== the seriousness of the stress by substituting distractions (e.g. binge-watching TV instead of studying).',
              '==Lazarus & Folkman + Kobasa’s Hardiness (3 Cs)==: ==Problem-focused== alters the stressor; ==Emotion-focused== eases distress. ==Hardiness== = ==Commitment== (deep involvement), ==Control== (sense of purpose & influence), and ==Challenge== (seeing changes as growth).'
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
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Explain Fritz Heider’s P–O–X balance theory and Leon Festinger’s cognitive dissonance theory of attitude change with one example each.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Heider’s P–O–X Balance Theory==: Attitudes among ==P (Person)==, ==O (Other)==, and ==X (Object)== are ==BALANCED== when all three links are positive ==(+,+,+)== or ==two negative + one positive (−,−,+)==.',
              '==Imbalance & Change==: Configurations ==(+,+,−)== or ==(−,−,−)== create psychological tension (==imbalance==), pushing one link to change until balance is restored.',
              '==Festinger’s Cognitive Dissonance==: Mental discomfort when ==two cognitions clash== (e.g. "Pan masala causes cancer" + "I eat pan masala"). Restored by ==changing behaviour== (quitting) OR ==changing cognition== ("I only eat a little").',
              '==S.M. Mohsin’s Two-Step Concept==: ==Step 1== — Target identifies with a liked/admired ==Source==; ==Step 2== — Source exhibits an attitude change, and the Target ==imitates== it to stay aligned.'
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
            marksTag: '4 Marks • 4 Points',
            isBackup: true,
            askedAs:
              'Explain the ABC components of attitude and discuss four sources of prejudice OR four strategies to reduce prejudice.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==ABC Components of Attitude==: ==Affective== (emotions/feelings toward object), ==Behavioural / Conative== (tendency to act), and ==Cognitive== (beliefs/thoughts held about it).',
              '==4 Properties of Attitude==: ==Valence== (+ or −), ==Extremeness== (mild to extreme), ==Simplicity / Complexity (Multiplexity)==, and ==Centrality== (role in the attitude system).',
              '==Sources of Prejudice==: ==Learning== (family/peers/media), ==Strong Social Identity & In-group bias==, ==Scapegoating== (blaming a weaker group for frustrations), ==Kernel of truth==, and ==Self-fulfilling prophecy==.',
              '==Strategies to Handle Prejudice==: (1) ==Education & accurate information==, (2) ==Equal-status cooperative intergroup contact== (superordinate goals), (3) ==De-emphasising narrow social identity==, (4) ==Minimising learning of prejudice== & discouraging self-fulfilling prophecies.'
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
            marksTag: '4 Marks • 4 Points',
            isBackup: false,
            askedAs:
              'Explain the Diathesis–Stress model of abnormal behaviour. Differentiate Somatic vs Dissociative disorders, or describe ADHD, Autism, Anorexia, and Bulimia.',
            answerLabel: 'Answer (4 Key Points)',
            answerPoints: [
              '==Diathesis–Stress Model==: Disorders develop when ==biological predisposition (diathesis)== (genes/neurotransmitters: ==low GABA== in anxiety, ==high Dopamine== in schizophrenia, ==low Serotonin== in depression) interacts with ==pathogenic stressors== to trigger onset.',
              '==Somatic Symptom Disorders==: Real physical complaints ==without organic medical cause== — e.g. ==Somatic Symptom Disorder==, ==Illness Anxiety Disorder==, and ==Conversion Disorder== (sudden paralysis/blindness after trauma).',
              '==Dissociative Disorders==: Sudden disconnect in identity, memory, or consciousness — e.g. ==Dissociative Amnesia==, ==Dissociative Fugue== (unexpected travel + new identity), ==DID (Multiple Personality)==, and ==Depersonalisation==.',
              '==Neurodevelopmental & Eating Disorders==: ==ADHD== (inattention + hyperactivity-impulsivity), ==Autism / ASD== (poor social communication + rigid repetitive routines). ==Anorexia Nervosa== (relentless starvation/fear of weight gain) vs ==Bulimia Nervosa== (binge eating + ==purging==).'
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
            title: 'Conformity, Compliance, Obedience, Social Loafing & Group Polarisation',
            marksTag: '4 Marks • Compare + Points',
            isBackup: false,
            askedAs:
              'Differentiate between conformity, compliance, and obedience. Explain Social Loafing (and ways to reduce it) and Group Polarisation.',
            comparisonTable: {
              headers: ['Process', 'Core Meaning', 'Key Researcher / Techniques'],
              rows: [
                ['==Conformity==', 'Yielding to ==group norms== without a direct order to fit in or be right.', '==Sherif== (autokinetic), ==Asch== (line judgment); ==Normative & Informational== influence.'],
                ['==Compliance==', 'Agreeing to a ==direct request== from someone without authority.', '==Foot-in-the-door==, ==Deadline technique==, ==Door-in-the-face==.'],
                ['==Obedience==', 'Following a ==direct order from an authority figure==.', '==Stanley Milgram== (shock experiment); status symbols & diffused responsibility.']
              ]
            },
            answerLabel: 'Social Loafing & Group Polarisation',
            answerPoints: [
              '==Social Loafing (Latané)==: Individuals exert ==less effort when working in a group== than alone due to ==diffusion of responsibility==. Reduce by making individual effort ==identifiable==, increasing task value, and building cohesiveness.',
              '==Group Polarisation==: A group’s initial tendency becomes ==more extreme after discussion== because of ==persuasive arguments==, ==bandwagon effect==, and desire for approval from like-minded peers.'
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
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'Differentiate between verbal, non-verbal, and performance intelligence tests with examples. Why are culture-fair tests preferred in India? Define Emotional Intelligence.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Types of Intelligence Tests==: ==Verbal tests== require reading/writing language; ==Non-verbal tests== use pictures/patterns (e.g. ==Raven’s Progressive Matrices==); ==Performance tests== require manipulating objects (e.g. ==Koh’s Block Design==). Tests may also be ==Individual== (1-on-1) or ==Group== (administered to many at once).',
              '==Culture-Biased vs Culture-Fair==: ==Culture-biased tests== favour one Western/urban educated group; ==Culture-fair tests== use universal non-verbal experiences, avoiding language/cultural bias in a diverse country like India.',
              '==Emotional Intelligence (Salovey & Mayer)==: The ability to ==monitor one’s own and others’ emotions==, discriminate among them, and ==use this information to guide thinking and action== (aids leadership, academic success, and stress management).'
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
            title: 'Self Terms, Western vs Indian View of Self & Post-Freudian Theorists',
            marksTag: '3 Marks • Compare + Points',
            isBackup: false,
            askedAs:
              'Contrast the Western and Indian cultural views of Self, and explain self-regulation techniques or key contributions of Post-Freudian theorists (Jung, Horney, Adler, Erikson).',
            comparisonTable: {
              headers: ['Aspect', 'Western View of Self', 'Indian View of Self'],
              rows: [
                ['Boundary of self', '==Clear, fixed boundary== between "self" and "others" (dichotomous).', '==Shifting, fluid boundary== that expands to include family, society & cosmos.'],
                ['Orientation', '==Individualistic== — self and group stay separate.', '==Collectivistic== — harmonious coexistence with others & nature.']
              ]
            },
            answerLabel: 'Self-Regulation & Post-Freudians',
            answerPoints: [
              '==Self-Regulation== (monitoring & delaying gratification) uses 3 techniques: ==Observation of own behaviour==, ==Self-instruction==, and ==Self-reinforcement==.',
              '==Post-Freudian Theorists==: ==Carl Jung== (==Collective Unconscious & Archetypes==), ==Karen Horney== (==Basic Anxiety== from disturbed parent–child ties), ==Alfred Adler== (==Inferiority Complex== & striving for superiority), ==Erik Erikson== (==Identity Crisis== in adolescence).'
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
            title: 'Therapeutic Alliance, Ethics, Alternative Therapies (Yoga/Vipassana) & Rehabilitation',
            marksTag: '3 Marks • 3 Points',
            isBackup: false,
            askedAs:
              'Explain the components of rehabilitation of the mentally ill, ethical standards in psychotherapy, or how Yoga & Vipassana work as alternative therapies.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Therapeutic Alliance & Ethics==: A trusting, confiding client–therapist bond marked by ==contractual nature==, ==limited duration==, empathy, and warmth. Key ethics: ==informed consent==, ==strict confidentiality==, alleviating distress, and professional competence.',
              '==Alternative Therapies==: ==Yoga== (Ashtanga yoga asanas + pranayama; ==Sudarshana Kriya Yoga / SKY== for depression/PTSD; ==Kundalini Yoga== for OCD) and ==Meditation== (==Vipassana / Mindfulness== — non-judgmental observation of thoughts and breath).',
              '==Rehabilitation of the Mentally Ill (3 Steps)==: ==Occupational therapy== (productive crafts for work discipline), ==Social skills training== (role-play & interpersonal skills), and ==Vocational training== (job skills for self-sufficiency).'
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
            title: 'Factors Influencing Attitude Change (Source, Message, Target) & Types / Sources of Stress',
            marksTag: '3 Marks • 3 Points',
            isBackup: true,
            askedAs:
              'Explain the factors influencing attitude change (source, message, target), OR distinguish between Life Events, Daily Hassles, and Traumatic Events as sources of stress.',
            answerLabel: 'Answer (3 Key Points)',
            answerPoints: [
              '==Factors Influencing Attitude Change==: ==Existing attitude== (simpler, non-extreme attitudes change easier), ==Source== (high ==credibility== & attractiveness), ==Message== (rational/emotional appeal + moderate fear; ==face-to-face== beats mass media), and ==Target== (persuasibility, self-esteem, lack of strong prejudice).',
              '==3 Major Types of Stress (Ch 3)==: ==Physical & Environmental== (noise, crowding, pollution), ==Psychological== (==Frustration== = blocked goal, ==Conflicts== = incompatible motives, ==Internal & Social pressure==), and ==Social== (bereavement, strained relationships).',
              '==3 Sources of Stress==: ==Life Events== (major changes like moving or divorce), ==Daily Hassles== (petty everyday irritants like traffic/water shortage), and ==Traumatic Events== (extreme sudden shocks like accidents or natural disasters).'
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
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Differentiate between aptitude and interest, OR between giftedness and talent. How is creativity related to intelligence?',
            comparisonTable: {
              headers: ['Pair', 'First Term', 'Second Term'],
              rows: [
                ['==Aptitude vs Interest==', '==Aptitude==: underlying ==potential== to acquire a skill after training.', '==Interest==: ==preference== for engaging in a particular activity.'],
                ['==Giftedness vs Talent==', '==Giftedness==: exceptional ==general superior ability== across wide areas.', '==Talent==: remarkable skill in ==one specific field== (music, chess).']
              ]
            },
            answerLabel: 'Creativity & Intelligence Link',
            answerPoints: [
              'Positive correlation holds ==only up to a minimum IQ threshold (Terman)==; beyond that, high IQ does not guarantee creativity because creativity requires ==divergent thinking== (open-ended, original ideas).'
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
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Distinguish between self-concept and self-esteem, OR between personal identity and social identity with examples. Define self-efficacy.',
            comparisonTable: {
              headers: ['Pair', 'First Term', 'Second Term'],
              rows: [
                ['==Self-Concept vs Self-Esteem==', '==Self-concept==: ==descriptive perception== of own traits & abilities.', '==Self-esteem==: ==evaluative value judgment== of own personal worth.'],
                ['==Personal vs Social Identity==', '==Personal identity==: ==unique qualities== making you distinct (name, talent).', '==Social identity==: traits linking you to a ==social/cultural group== (Indian, student).']
              ]
            },
            answerLabel: 'Self-Efficacy Definition',
            answerPoints: [
              '==Self-efficacy (Bandura)==: The extent to which a person believes they can ==control life outcomes and successfully perform a specific task==.'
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
            title: 'Eustress vs Distress, Life Skills & 3 Types of Social Support',
            marksTag: '2 Marks • Compare + Points',
            isBackup: true,
            askedAs:
              'Differentiate between eustress and distress, and explain the forms of social support that buffer stress.',
            comparisonTable: {
              headers: ['Aspect', 'Eustress', 'Distress'],
              rows: [
                ['Effect & arousal', '==Optimal positive level of stress== that boosts energy & ==peak performance==.', '==Excessive negative stress== causing physiological & psychological ==wear and tear==.']
              ]
            },
            answerLabel: '3 Types of Social Support & Life Skills',
            answerPoints: [
              '==Tangible support== (material aid like money/notes), ==Informational support== (advice/guidance), and ==Emotional support== (empathy, love & reassurance).',
              '==Key Life Skills==: ==Assertiveness== (expressing needs clearly & confidently without hurting others) and ==Time Management== (prioritising realistic goals).'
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
            title: 'The 4 Ds of Abnormal Behaviour & Delusion vs Hallucination',
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Explain any two of deviance, distress, dysfunction, and danger. OR Differentiate between a delusion and a hallucination.',
            comparisonTable: {
              headers: ['Aspect', 'Delusion', 'Hallucination'],
              rows: [
                ['Core nature', 'A ==false, fixed belief== firmly held despite contrary evidence.', 'A ==sensory perception without any external stimulus==.'],
                ['Example', 'Believing neighbours are spying on you (==delusion of persecution==).', 'Hearing voices talking when alone (==auditory hallucination==).']
              ]
            },
            answerLabel: 'The 4 Ds of Abnormal Behaviour',
            answerPoints: [
              '==Deviance== (extreme/unusual from social norms), ==Distress== (unpleasant/upsetting to person), ==Dysfunction== (interferes with daily tasks), and ==Danger== (harm risk to self or others).'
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
            title: 'Token Economy, Biomedical Therapy (ECT) & Healing Factors',
            marksTag: '2 Marks • 2 Points',
            isBackup: false,
            askedAs:
              'What is meant by token economy? Define catharsis and state two factors contributing to healing in psychotherapy.',
            answerLabel: 'Answer (2 Key Points)',
            answerPoints: [
              '==Token Economy==: A ==behaviour therapy technique== where ==tokens== are awarded as ==positive reinforcement== for desired behaviour and later exchanged for rewards.',
              '==4 Factors Contributing to Healing==: (1) ==Therapeutic techniques== adopted, (2) ==Therapeutic alliance== (warmth/empathy), (3) ==Catharsis== (emotional unburdening), and (4) ==Non-specific factors== (client motivation + therapist warmth). (==ECT== = biomedical shock therapy under anaesthesia.)'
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
            title: 'Stereotype vs Prejudice vs Discrimination & Primary vs Secondary Groups',
            marksTag: '2 Marks • Differentiate',
            isBackup: false,
            askedAs:
              'Differentiate between stereotype, prejudice, and discrimination. OR Distinguish between primary and secondary groups (or in-group vs out-group).',
            comparisonTable: {
              headers: ['Pair', 'First Term', 'Second Term'],
              rows: [
                ['==Primary vs Secondary==', '==Primary group==: pre-existing, ==warm face-to-face ties== (e.g. ==family==).', '==Secondary group==: ==impersonal, goal-driven==, easy to leave (e.g. ==political party==).'],
                ['==In-Group vs Out-Group==', '==In-group ("we")==: seen as ==favourable & diverse==.', '==Out-group ("they")==: seen as ==negative & homogeneous==.']
              ]
            },
            answerLabel: 'Stereotype → Prejudice → Discrimination',
            answerPoints: [
              '==Stereotype== = cognitive overgeneralised belief (thought) → ==Prejudice== = negative affective attitude (feeling) → ==Discrimination== = unfair behavioural action.'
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
            title: 'Disorder Identification Vignettes: Panic vs PTSD vs OCD vs GAD vs Bipolar vs ADHD/Autism',
            marksTag: '3 Marks • Identify + 2 Cues',
            isBackup: false,
            askedAs:
              'Read the clinical passage: (i) Identify the disorder [1]. (ii) State any two features in the case that support your answer [2].',
            answerLabel: 'Quick Cue Guide (Identify & Quote 2 Features)',
            answerPoints: [
              '==Panic Disorder==: Sudden unprovoked ==10–15 min terror attacks== — racing heart, sweating, trembling, breathlessness, fear of dying + avoiding crowds.',
              '==PTSD==: Follows ==major trauma== (accident/disaster) — ==flashbacks, nightmares==, avoiding reminders, hyper-startle.',
              '==OCD==: Recurrent intrusive thoughts (==Obsessions==) + repetitive rituals like washing/checking (==Compulsions==).',
              '==GAD==: Prolonged, diffuse, vague worry + hypervigilance. ==Bipolar I==: Mania ↔ depression swings. ==ADHD==: Inattention + hyperactivity. ==Autism (ASD)==: Poor social communication + rigid repetitive routines.'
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
            title: 'Stress, Burnout & All 6 NCERT Stress Management Techniques',
            marksTag: '3 Marks • Identify + 2 Techniques',
            isBackup: false,
            askedAs:
              'Read the stress case: (i) Name the state of physical, emotional and mental exhaustion [1]. (ii) Suggest any two stress management techniques [2].',
            answerLabel: 'Key Terms & 6 NCERT Techniques',
            answerPoints: [
              '==Burnout==: State of ==physical, emotional, and mental exhaustion== caused by prolonged chronic stress (distinct from ==Eustress== = positive optimal arousal and ==Distress== = harmful wear & tear).',
              '==Techniques 1–3==: ==Relaxation techniques== (deep breathing / progressive muscle relaxation), ==Meditation procedures== (yogic/mindful calm), and ==Biofeedback== (monitoring HR/BP to learn relaxation).',
              '==Techniques 4–6==: ==Creative visualisation== (calm mental imagery + realistic goals), ==Cognitive Behavioural Techniques (Stress Inoculation — Meichenbaum)==, and ==Regular aerobic exercise==.'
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
            title: 'Applied Cases: Defence Mechanisms, Social Loafing & Conformity / Obedience',
            marksTag: '3 Marks • Backup Case Pattern',
            isBackup: true,
            askedAs:
              'Read the everyday scenario: (i) Identify the ego defence mechanism or group phenomenon [1]. (ii) Define it and give two reasons/examples [2].',
            answerLabel: 'Quick Spotter (2 Core Groups)',
            answerPoints: [
              '==Defence Mechanism Cues==: Making excuses for failure → ==Rationalisation==; accusing others of your own flaw → ==Projection==; acting super nice to someone disliked → ==Reaction Formation==; refusing reality → ==Denial==; blocking painful memory → ==Repression==.',
              '==Group Dynamics Cues==: Less effort per person in team → ==Social Loafing==; arguing over leader → ==Storming==; setting rules → ==Norming==; matching peers to fit in → ==Conformity==; obeying authority’s order → ==Obedience==.'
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
