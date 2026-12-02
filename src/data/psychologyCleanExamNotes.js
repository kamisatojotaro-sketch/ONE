// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED PSYCHOLOGY SYLLABUS (CHAPTERS 1–7)
// ============================================================================
// Trimmed to the 32 highest-yield CBSE Class 12 Psychology (037) subtopics
// across Part 1 (Ch 1–3) & Part 2 (Ch 4–7), enriched with accurately mapped
// point-wise Repeated Board Questions (2015–2025) and subtle case-vignette hints.
// ============================================================================

import { PSYCHOLOGY_CHAPTERS } from './psychologyNotes.js';
import { enrichSectionWithQa } from './cleanNotesHelper.js';

export const PSYCHOLOGY_D_IMPORTANT_TOPICS = {
  // Ch 1 — Variations in Psychological Attributes
  'psy-sub-1-2': 'Guaranteed 4M/6M: Spearman, Sternberg Triarchic, Gardner (8) & PASS Model',
  'psy-sub-1-3': 'Nature–Nurture Evidence & Integral (Buddhi) vs Technological Intelligence',
  'psy-sub-1-4': 'IQ = (MA/CA) × 100, Normal Curve & Culture-Fair vs Biased Tests',
  'psy-sub-1-5': 'Intellectual Disability (AAIDD Criteria) vs Giftedness',
  'psy-sub-1-8': 'Emotional Intelligence (EQ) & Salovey–Mayer / Goleman',

  // Ch 2 — Self and Personality
  'psy-sub-2-1': 'Self-Esteem, Bandura Self-Efficacy, Self-Regulation & Culture',
  'psy-sub-2-5': 'Type Approaches: Sheldon, Jung & Friedman–Rosenman Type A/B/C/D',
  'psy-sub-2-6': 'Trait Approaches: Allport, Cattell 16PF, Eysenck & Big Five (OCEAN)',
  'psy-sub-2-7': 'Guaranteed 4M/6M: Freud Id–Ego–Superego, Defence Mechanisms & Post-Freudians',
  'psy-sub-2-9': 'Humanistic Approach: Rogers Unconditional Positive Regard & Maslow',
  'psy-sub-2-10': 'Assessment: Self-Report vs Projective Techniques (Rorschach & TAT)',

  // Ch 3 — Meeting Life Challenges
  'psy-sub-3-1': 'Eustress vs Distress & Lazarus Primary / Secondary Cognitive Appraisal',
  'psy-sub-3-3': 'Guaranteed 4M/5M: Selye’s General Adaptation Syndrome (3 Stages)',
  'psy-sub-3-4': 'Psychoneuroimmunology: How Stress Affects White Blood Cells & Immunity',
  'psy-sub-3-5': 'Coping: Endler & Parker vs Lazarus & Folkman (Problem vs Emotion-Focused)',
  'psy-sub-3-6': 'Stress Management Techniques, Social Support & Kobasa Hardiness (3 Cs)',

  // Ch 4 — Psychological Disorders
  'psy-sub-4-1': 'The Four Ds of Abnormality & Diathesis–Stress Model',
  'psy-sub-4-3': 'Anxiety Disorders (GAD, Panic, Phobias), OCD & PTSD',
  'psy-sub-4-4': 'Somatic Symptom, Illness Anxiety, Conversion & Dissociative Disorders',
  'psy-sub-4-5': 'Guaranteed 6M: MDD, Suicide Prevention & Schizophrenia (Positive/Negative/Psychomotor)',
  'psy-sub-4-6': 'Neurodevelopmental (ADHD, Autism ASD) & Eating Disorders',

  // Ch 5 — Therapeutic Approaches
  'psy-sub-5-1': 'Therapeutic Alliance: Empathy, Unconditional Positive Regard & Trust',
  'psy-sub-5-2': 'Behaviour Therapy: Wolpe’s Systematic Desensitisation & Token Economy',
  'psy-sub-5-3': 'Guaranteed 4M: Albert Ellis RET (A-B-C) vs Aaron Beck’s Cognitive Therapy',
  'psy-sub-5-4': 'Humanistic-Existential: Frankl’s Logotherapy, Rogers & Gestalt',
  'psy-sub-5-5': 'Ethics, Alternative Therapies (Yoga/SKY) & Psychiatric Rehabilitation',

  // Ch 6 — Attitude and Social Cognition
  'psy-sub-6-1': 'A-B-C Components & 4 Properties (Valence, Extremeness, Multiplexity, Centrality)',
  'psy-sub-6-3': 'Guaranteed 4M: Heider P-O-X Balance, Festinger Cognitive Dissonance & Mohsin 2-Step',
  'psy-sub-6-5': 'Stereotypes, Prejudice vs Discrimination: Sources & Reduction Strategies',

  // Ch 7 — Social Influence and Group Processes
  'psy-sub-7-1': 'Group vs Crowd/Team, Why People Join Groups & Tuckman’s 5 Stages',
  'psy-sub-7-2': 'Group Structure (Roles, Norms, Status, Cohesiveness) & Janis’s Groupthink',
  'psy-sub-7-4': 'Guaranteed 4M: Social Loafing (Latané) & Group Polarisation (3 Reasons)'
};

export const PSYCHOLOGY_EXAM_ANGLES = {
  'psy-sub-1-2': 'Often asked via a real-life career vignette (e.g., surgeon, poet, architect, or street-smart entrepreneur) asking you to identify the specific Gardner intelligence or Sternberg component.',
  'psy-sub-1-4': 'Expect a 1–2 mark IQ sum (IQ = MA/CA × 100) or asking why non-verbal/performance tests (like Raven’s Progressive Matrices) minimize cultural bias.',
  'psy-sub-2-6': 'Case vignettes frequently describe a person’s dominant life-defining trait (e.g., Gandhian non-violence → Allport’s Cardinal trait) or contrast Neuroticism vs Emotional Stability in Big Five (OCEAN).',
  'psy-sub-2-7': 'Very frequently tested via 1-paragraph stories where you must identify the exact Ego Defence Mechanism — watch the difference between Projection (attributing own trait to others) and Rationalisation (making plausible excuses).',
  'psy-sub-3-3': 'Draw the neat 3-stage GAS resistance-over-time graph (Alarm dip → Resistance plateau → Exhaustion collapse) even in 3–4 mark answers to secure full marks.',
  'psy-sub-4-3': 'Case-study staple: distinguish Panic Disorder (abrupt surge of terror + palpitations/choking) from GAD (prolonged 6+ months free-floating worry), and Obsessions (intrusive thoughts) from Compulsions (repetitive rituals).',
  'psy-sub-4-4': 'Common trap: Somatic Symptom Disorder involves persistent physical symptoms + excessive health worry, Illness Anxiety involves preoccupation with having a serious disease despite minimal somatic symptoms, and Conversion involves neurological motor/sensory loss.',
  'psy-sub-4-5': 'In Schizophrenia case studies, classify symptoms cleanly: Hallucinations & Delusions = Positive (pathological excesses); Alogia, Blunted/Flat Affect & Avolition = Negative (deficits).',
  'psy-sub-5-2': 'Often asked: Design a treatment plan for an adolescent with an intense phobia of dogs/heights — trace Wolpe’s Systematic Desensitisation (anxiety hierarchy + progressive relaxation + reciprocal inhibition).',
  'psy-sub-6-3': 'In Heider’s P-O-X problems, count the signs on the 3 sides of the triangle: balance occurs when ALL THREE sides are positive OR TWO sides are negative and ONE is positive.',
  'psy-sub-7-4': 'Watch the opposite effects: Social Loafing = reduced individual effort on an additive group task (tug-of-war), whereas Group Polarisation = initial risky/cautious leanings becoming extreme after group discussion.'
};

export const PSYCHOLOGY_D_QA_PAIRS = {
  'psy-sub-1-2': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2020 (6M)',
      question: 'Compare Sternberg’s Triarchic Theory of Intelligence with Howard Gardner’s Theory of Multiple Intelligences.',
      answer:
        'Sternberg’s Triarchic Theory (Information-Processing Approach) views intelligence as adapting, shaping, and selecting environments via three components:\n' +
        '1. Componential (Analytical): Problem-solving via Knowledge-Acquisition, Meta/Higher-Order (planning), and Performance components.\n' +
        '2. Experiential (Creative): Using past experiences originally to handle novel situations.\n' +
        '3. Contextual (Practical): Street-smart adaptation to daily environmental demands.\n' +
        'Gardner’s Theory of Multiple Intelligences rejects a single g-factor and proposes 8 independent, interacting intelligences: Linguistic (poets), Logical-Mathematical (scientists), Spatial (pilots/surgeons), Musical, Bodily-Kinaesthetic (athletes/dancers), Interpersonal (therapists), Intrapersonal (philosophers), and Naturalistic (botanists/farmers).'
    },
    {
      number: 'Q2',
      badge: 'CBSE 2022, 2019 (3M)',
      question: 'Explain the PASS Model of Intelligence (Das, Naglieri & Kirby) and name its assessment battery.',
      answer:
        'Intellectual activity involves the interdependent functioning of three neurological units:\n' +
        '1. Arousal / Attention (Brain Stem & Thalamus): Optimal arousal directs attention to relevant stimuli.\n' +
        '2. Simultaneous & Successive Processing (Occipital, Parietal & Temporal Lobes): Simultaneous integrates relations into whole patterns (e.g., Raven’s Matrices); Successive recalls serial order (e.g., digits, alphabets).\n' +
        '3. Planning (Prefrontal Cortex): Goal-setting, strategy selection, execution, and evaluation — assessed by the Cognitive Assessment System (CAS) for ages 5–18.'
    }
  ],
  'psy-sub-1-3': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2019 (4M)',
      question: 'Differentiate between Technological Intelligence (Western) and Integral Intelligence / Buddhi (Indian tradition).',
      answer:
        'Technological Intelligence (Western societies): Emphasises cognitive skills of attention, observation, analysis, speed, achievement orientation, and individualistic performance.\n' +
        'Integral Intelligence / Buddhi (Indian tradition): Holistic view emphasising connectivity with the social and world environment.\n' +
        'Four facets of Indian Integral Intelligence: Cognitive capacity (problem-solving), Social competence (respect for elders, commitment to needy), Emotional competence (self-regulation, honesty), and Entrepreneurial competence (patience, vigilance, hard work).'
    }
  ],
  'psy-sub-1-4': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023 (4M)',
      question: 'State William Stern’s IQ formula, describe the Normal Probability Curve (NPC) of IQ, and distinguish Culture-Fair from Culture-Biased tests.',
      answer:
        'IQ = (Mental Age [MA] / Chronological Age [CA]) × 100 (devised by William Stern, 1912; e.g., if MA = 12 and CA = 10, IQ = 120).\n' +
        'Normal Probability Curve (NPC): Symmetrical bell-shaped distribution centred at Mean IQ = 100; ~50% of population scores 90–110 (Average), while only 2.2% score above 130 (Very Superior/Gifted) and 2.2% below 70 (Intellectually Disabled).\n' +
        'Culture-Biased tests favour urban/middle-class language and norms, whereas Culture-Fair tests (non-verbal/performance tests like Raven’s Progressive Matrices or Kohs’ Block Design) avoid language and remain valid across diverse cultures.'
    }
  ],
  'psy-sub-1-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2022, 2020 (4M)',
      question: 'Differentiate between Intellectual Disability and Intellectual Giftedness. State the three AAIDD diagnostic criteria for intellectual disability.',
      answer:
        'AAIDD Criteria for Intellectual Disability: (1) Significantly sub-average intellectual functioning (IQ below 70), (2) Deficits in adaptive behaviour (daily independent living skills), and (3) Manifestation during the developmental period (0–18 years).\n' +
        'Levels of Intellectual Disability: Mild (IQ 55–69), Moderate (40–54), Severe (25–39), Profound (below 25).\n' +
        'Intellectual Giftedness (IQ ≥ 130): Exceptional potential arising from the combination of three rings (Renzulli) — High General Ability, High Creativity, and High Task Commitment (intrinsic motivation).'
    }
  ],
  'psy-sub-1-8': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (3M)',
      question: 'Define Emotional Intelligence (Salovey & Mayer) and list four characteristics of emotionally intelligent persons.',
      answer:
        'Salovey & Mayer define Emotional Intelligence as the ability to monitor one’s own and others’ emotions, discriminate among them, and use the information to guide thinking and actions (expressed as EQ).\n' +
        'Key characteristics: (1) Sensitive to own feelings and emotions, (2) Accurately read others’ emotions via body language/voice tone, (3) Relate emotions to thoughts while solving problems, and (4) Regulate emotional intensity to maintain harmony and handle stress.'
    }
  ],
  'psy-sub-2-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2021 (4M)',
      question: 'Explain Self-Esteem, Self-Efficacy (Bandura), and Self-Regulation as cognitive and behavioural aspects of the Self.',
      answer:
        'Self-Esteem: Value judgement a person makes about their own worth or adequacy (shapes academic, social, and athletic confidence by age 6–7).\n' +
        'Self-Efficacy (Albert Bandura’s Social Learning Theory): Extent to which individuals believe they themselves control their life outcomes and can master specific challenges.\n' +
        'Self-Regulation: Ability to organise and monitor one’s own behaviour; delaying gratification of immediate needs is called Self-Control (achieved via observation of own behaviour, self-instruction, and self-reinforcement).'
    }
  ],
  'psy-sub-2-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2019 (3M)',
      question: 'Contrast Type-A, Type-B, Type-C, and Type-D personalities (Friedman, Rosenman & Morris).',
      answer:
        'Type-A (Friedman & Rosenman): High motivation, impatience, always in a hurry, inability to slow down — prone to hypertension and Coronary Heart Disease (CHD).\n' +
        'Type-B: Absence of Type-A traits; relaxed, patient, and unhurried.\n' +
        'Type-C (Morris): Cooperative, unassertive, patient, suppresses negative emotions (anger) and complies with authority — prone to cancer.\n' +
        'Type-D: Proneness to depression, chronic anxiety, and emotional distress.'
    }
  ],
  'psy-sub-2-6': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2021 (4M)',
      question: 'Explain Gordon Allport’s Trait Hierarchy and Costa & McCrae’s Five-Factor Model (OCEAN) of personality.',
      answer:
        'Allport’s Trait Hierarchy: (1) Cardinal traits — pervasive master dispositions defining an entire life (e.g., Gandhian non-violence), (2) Central traits — 5–10 core descriptive traits (warm, sincere) used in recommendation letters, (3) Secondary traits — least generalised preferences (food/clothing).\n' +
        'Costa & McCrae’s Big Five Factors (OCEAN): Openness to experience (imaginative/curious vs rigid), Conscientiousness (dependable/hardworking vs impulsive), Extraversion (sociable/outgoing vs shy), Agreeableness (cooperative/helpful vs hostile), and Neuroticism (emotionally unstable/anxious vs calm/well-adjusted).'
    }
  ],
  'psy-sub-2-7': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2021 (6M)',
      question: 'Explain Sigmund Freud’s structural model of personality (Id, Ego, Superego) and describe four Ego Defence Mechanisms with examples.',
      answer:
        'Id: Unconscious biological reservoir of instinctual drives (libido); operates on the Pleasure Principle demanding immediate gratification.\n' +
        'Ego: Executive mediator operating on the Reality Principle; channels Id impulses safely in accordance with external reality.\n' +
        'Superego: Moral branch representing internalised parental/societal ideals (Morality Principle); induces guilt when standards are violated.\n' +
        'Ego Defence Mechanisms (unconscious distortion of reality to reduce anxiety): (1) Repression — dismissing anxiety-provoking impulses completely from consciousness; (2) Projection — attributing one’s own unacceptable traits (e.g., aggression) onto others; (3) Denial — refusing to accept painful reality; (4) Reaction Formation — adopting behaviour opposite to true feelings; (5) Rationalisation — making unreasonable feelings seem logical and acceptable.'
    }
  ],
  'psy-sub-2-9': [
    {
      number: 'Q1',
      badge: 'CBSE 2022, 2021 (4M)',
      question: 'Explain Carl Rogers’ Humanistic Theory of Personality, highlighting Fully Functioning Person and Unconditional Positive Regard.',
      answer:
        'Carl Rogers assumed fulfilment of potential (Self-Actualisation) is the primary motivator of human behaviour.\n' +
        'Fully Functioning Person: Open to experience, flexible, self-trusting, and living in harmony with deepest capacities.\n' +
        'Congruence vs Incongruence: Well-adjusted mental health arises when the Real Self aligns closely with the Ideal Self (congruence), whereas large discrepancy breeds dissatisfaction and anxiety.\n' +
        'Unconditional Positive Regard: An atmosphere of warmth and non-judgemental acceptance essential for enhancing self-concept (utilised in Client-Centred Therapy).'
    }
  ],
  'psy-sub-2-10': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2022 (4M)',
      question: 'Differentiate between Self-Report Inventories and Projective Techniques of personality assessment, giving two examples and limitations of each.',
      answer:
        'Self-Report Inventories (e.g., MMPI, Eysenck’s EPQ, Cattell’s 16PF): Structured objective questionnaires scored quantitatively; limited by Social Desirability (faking good) and Acquiescence (tendency to agree regardless of content).\n' +
        'Projective Techniques (e.g., Rorschach Inkblot Test [10 cards], Thematic Apperception Test / TAT [30 cards + 1 blank]): Use unstructured/ambiguous stimuli to uncover unconscious motives and bypass conscious defences; limited by subjective scoring, extensive training requirements, and time-intensive interpretation.'
    }
  ],
  'psy-sub-3-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (4M)',
      question: 'Explain Richard Lazarus’s Cognitive Theory of Stress (Primary and Secondary Appraisal) and distinguish Eustress from Distress.',
      answer:
        'Eustress is moderate, motivating, performance-enhancing stress, whereas Distress is excessive, overwhelming stress that causes wear-and-tear and impairs functioning.\n' +
        'Primary Appraisal: Perceiving a new changing environment as positive, neutral, or negative — negative events are appraised for Harm (damage already done), Threat (anticipated future damage), or Challenge (confident expectation of growth/mastery).\n' +
        'Secondary Appraisal: Assessing one’s own coping resources and abilities (mental, physical, financial, social) to meet the perceived harm, threat, or challenge.'
    }
  ],
  'psy-sub-3-3': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2020 (5M)',
      question: 'Describe Hans Selye’s General Adaptation Syndrome (GAS) and the physiological changes across its three stages.',
      answer:
        'Stage 1 — Alarm Reaction: Noxious stressor activates the adrenal-pituitary-cortex system, releasing adrenaline and cortisol for an immediate Fight-or-Flight response.\n' +
        'Stage 2 — Resistance Stage: Under prolonged stress, parasympathetic system calls for cautious use of body resources while the organism actively confronts and resists the stressor.\n' +
        'Stage 3 — Exhaustion Stage: Continued, unremitting stress drains adaptive physiological reserves completely, causing alarm/resistance mechanisms to fail and leading to stress-related diseases (hypertension, ulcers, burnout).'
    }
  ],
  'psy-sub-3-4': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2022 (3M)',
      question: 'What is Psychoneuroimmunology? How does chronic stress impair the human immune system?',
      answer:
        'Psychoneuroimmunology studies the functional links between the mind (psycho), the brain/nervous system (neuro), and the immune system.\n' +
        'White blood cells (leucocytes) defend against pathogens: T-cells destroy invaders, T-helper cells boost immunological response, B-cells produce antibodies, and Natural Killer (NK) cells fight both viruses and tumours.\n' +
        'Chronic stress elevates stress hormones that suppress NK-cell cytotoxicity and leucocyte activity, lowering resistance to infections and cancer.'
    }
  ],
  'psy-sub-3-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (4M)',
      question: 'Compare Endler & Parker’s three coping strategies with Lazarus & Folkman’s two coping conceptualisations.',
      answer:
        'Endler & Parker (Individual Trait Differences): (1) Task-oriented Strategy — gathering information, setting priorities, and acting directly to solve the problem; (2) Emotion-oriented Strategy — maintaining hope, venting anger, or controlling emotions; (3) Avoidance-oriented Strategy — denying/minimising seriousness via distraction (watching TV, calling friends).\n' +
        'Lazarus & Folkman (Dynamic Process): (1) Problem-Focused Coping — attacking the stressor itself to alter the event and increase awareness/options; (2) Emotion-Focused Coping — psychological changes designed to limit emotional disruption without altering the external stressor.'
    }
  ],
  'psy-sub-3-6': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2021 (4M)',
      question: 'Explain Kobasa’s stress-resistant personality (Hardiness) and four practical Stress Management Techniques.',
      answer:
        'Kobasa’s Hardiness (3 Cs): High stress-tolerant people show Commitment (sense of purpose in work/family), Control (belief in personal agency over life direction), and Challenge (viewing change as normal opportunity rather than threat).\n' +
        'Stress Management Techniques: (1) Relaxation Techniques (deep breathing + progressive muscle relaxation from feet upward), (2) Meditation & Creative Visualisation, (3) Biofeedback (monitoring physiological feedback to control heart rate/BP under stress), and (4) Cognitive Behavioural Techniques (replacing negative irrational thoughts with positive rational ones) + Regular Exercise.'
    }
  ],
  'psy-sub-4-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (3M)',
      question: 'Explain the Four Ds of abnormality and the Diathesis–Stress model of psychological disorders.',
      answer:
        'Four Ds of Abnormality: Deviance (extreme, unusual, violating social norms), Distress (unpleasant and upsetting to the person/others), Dysfunction (interfering with daily constructive life/work), and Danger (risk of harm to self or others).\n' +
        'Diathesis–Stress Model: Psychological disorders develop when an inherited biological predisposition (diathesis / vulnerability) interacts with pathogenic environmental stressors; both must combine to trigger psychopathology.'
    }
  ],
  'psy-sub-4-3': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2022 (4M)',
      question: 'Differentiate between Generalised Anxiety Disorder (GAD), Panic Disorder, Phobias, and Obsessive-Compulsive Disorder (OCD).',
      answer:
        'GAD: Prolonged, vague, unexplained and intense fears not attached to any particular object, accompanied by hypervigilance and motor tension.\n' +
        'Panic Disorder: Recurrent anxiety attacks where terror rises abruptly with physiological symptoms (breathlessness, palpitations, dizziness, fear of dying/going crazy).\n' +
        'Phobias: Irrational fears attached to specific objects/interactions — Specific Phobias, Social Anxiety Disorder (fear of scrutiny/embarrassment), and Agoraphobia (fear of unfamiliar/inescapable public places).\n' +
        'OCD: Inability to stop thinking persistent, intrusive, shameful thoughts (Obsessions) coupled with repetitive ritualistic behaviours like washing/counting/checking (Compulsions).'
    }
  ],
  'psy-sub-4-4': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2021 (4M)',
      question: 'Distinguish Somatic Symptom Disorder, Illness Anxiety Disorder, and Conversion Disorder from Dissociative Disorders.',
      answer:
        'Somatic Symptom Disorder: Persistent physical/body symptoms (like pain or fatigue) paired with excessive, distressing worry about health.\n' +
        'Illness Anxiety Disorder: Ongoing fear of having or catching a serious illness despite mild or no physical symptoms and normal medical test results.\n' +
        'Conversion Disorder: Sudden loss of basic bodily functions (like paralysis, blindness, or deafness) shortly after a severe stress event, with no physical medical cause.\n' +
        'Dissociative Disorders: A mental disconnect between thoughts, memories, and identity creating a sense of unreality — includes Dissociative Amnesia (selective memory loss + Dissociative Fugue / unexpected travel), Dissociative Identity Disorder (distinct alternate personalities linked to childhood trauma), and Depersonalisation/Derealisation (feeling detached from oneself or surroundings).'
    }
  ],
  'psy-sub-4-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2021 (6M)',
      question: 'Classify the symptoms of Schizophrenia Spectrum Disorders into Positive, Negative, and Psychomotor symptoms with clinical examples.',
      answer:
        'Positive Symptoms (extra/unusual behaviours or thoughts added on): (1) Delusions — fixed false beliefs not changed by proof (e.g., someone is plotting against me); (2) Hallucinations — sensing things that aren’t really there (hearing voices is most common); (3) Formal Thought Disorder — jumping off-topic (derailment) or inventing made-up words (neologisms).\n' +
        'Negative Symptoms (normal abilities missing or reduced): (1) Alogia — very little speech; (2) Blunted/Flat Affect — showing almost no emotion on the face or in tone; (3) Avolition — severe lack of drive to start or finish everyday tasks.\n' +
        'Psychomotor (Body-Movement / Catatonic) Symptoms: Catatonic stupor (staying completely still and silent for hours), Catatonic rigidity (holding a stiff upright posture), and Catatonic posturing (holding odd, uncomfortable body positions).'
    }
  ],
  'psy-sub-4-6': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2022 (4M)',
      question: 'Describe the core clinical features of ADHD, Autism Spectrum Disorder (ASD), and Eating Disorders (Anorexia vs Bulimia).',
      answer:
        'ADHD: Persistent Inattention (difficulty sustaining focus, disorganisation, forgetfulness) and Hyperactivity-Impulsivity (fidgeting, inability to wait turn, acting without thinking).\n' +
        'Autism Spectrum Disorder (ASD): Widespread impairments in social interaction and communication skills (~70% also show intellectual disabilities), restricted interests, and repetitive stereotyped motor behaviours.\n' +
        'Eating Disorders: Anorexia Nervosa involves distorted body image and relentless self-starvation causing dangerously low weight; Bulimia Nervosa involves recurrent episodes of binge eating followed by compensatory purging (self-induced vomiting, laxatives, fasting).'
    }
  ],
  'psy-sub-5-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (3M)',
      question: 'What is a Therapeutic Alliance? State its two major properties and explain Empathy vs Sympathy.',
      answer:
        'Therapeutic Alliance is the special partnership formed willingly between client and therapist to overcome psychological distress.\n' +
        'Two key properties: (1) Contractual nature — two consenting individuals partner with explicit goals; (2) Limited duration — lasts only until client autonomously handles problems.\n' +
        'Built on trust, strict confidentiality, unconditional positive regard, and Empathy (stepping into the client’s shoes to understand their plight from their perspective — unlike sympathy, which is mere pity/compassion from outside).'
    }
  ],
  'psy-sub-5-2': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2022 (4M)',
      question: 'Explain Wolpe’s Systematic Desensitisation and Token Economy as Behavioural Therapy techniques.',
      answer:
        'Wolpe’s Systematic Desensitisation (for phobias): Based on Reciprocal Inhibition (relaxation inhibits anxiety, as two mutually opposing forces cannot operate simultaneously). Steps: (1) Construct an ascending hierarchy of anxiety-provoking scenes with client, (2) Train client in progressive muscular relaxation, (3) Ask relaxed client to visualise least-feared item upward until desensitised.\n' +
        'Token Economy (Operant Positive Reinforcement): Institutionalised patients earn tokens whenever wanted adaptive behaviour occurs, which can later be exchanged for desired rewards/privileges.'
    }
  ],
  'psy-sub-5-3': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2022 (4M)',
      question: 'Compare Albert Ellis’s Rational Emotive Therapy (RET) with Aaron Beck’s Cognitive Therapy.',
      answer:
        'Albert Ellis’s RET (A-B-C Analysis): Antecedent events (A) do not directly cause emotional Consequences (C); rather, irrational Beliefs (B) marked by "musts" and "shoulds" distort perception. Therapist uses vigorous, directive questioning to dispute irrational beliefs.\n' +
        'Aaron Beck’s Cognitive Therapy: Childhood family/social experiences shape negative Core Schemas ("I am unwanted/ugly"); critical life incidents trigger automatic Dysfunctional Cognitive Structures causing anxiety/depression. Unlike Ellis, Beck uses gentle, non-threatening Socratic questioning so the client discovers and restructures cognitive distortions collaboratively.'
    }
  ],
  'psy-sub-5-4': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2021 (4M)',
      question: 'Explain Victor Frankl’s Logotherapy and Gestalt Therapy (Freiderick & Laura Perls).',
      answer:
        'Logotherapy (Victor Frankl — "Therapy for Meaning"): Life-threatening/modern alienation produces Spiritual Anieties and Existential Neurosis (loss of meaning). Therapist helps client find meaning even in unavoidable suffering, emphasising personal responsibility and openness in the present.\n' +
        'Gestalt Therapy (Perls — "Whole"): Goal is increasing self-awareness and self-acceptance by teaching clients to recognise blocked bodily processes and express suppressed emotions in the immediate present (often through role-play/fantasy).'
    }
  ],
  'psy-sub-5-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2019 (3M)',
      question: 'Why is Rehabilitation required after clinical symptom reduction in severe mental disorders, and what are its three components?',
      answer:
        'In severe disorders like Schizophrenia, treatment reduces active symptoms (delusions/hallucinations), but negative deficits (apathy, poor social skills) persist; Rehabilitation empowers patients to become self-sufficient productive members of society.\n' +
        'Three core components: (1) Occupational Therapy — work habits like candle/paper-bag making and weaving; (2) Social Skills Training — interpersonal communication, eye contact, and cooperation via role-play; (3) Vocational Training & Cognitive Retraining — improving attention/memory and job-ready skills.'
    }
  ],
  'psy-sub-6-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (4M)',
      question: 'Explain the A-B-C components of an attitude with a unified example (e.g., green environment) and define its four significant properties.',
      answer:
        'A-B-C Components: Affective (emotional feeling — happiness seeing greenery / distress seeing felled trees), Behavioural (tendency to act — participating in a tree-plantation drive), and Cognitive (thought/belief — knowing greenery reduces pollution).\n' +
        'Four Properties: (1) Valence — positivity or negativity of the attitude; (2) Extremeness — how far from neutral (e.g., 1 or 5 on a 5-point scale); (3) Simplicity vs Complexity (Multiplexity) — single vs multiple member attitudes inside an attitude system; (4) Centrality — pivotal role of a specific attitude in shaping the rest of the system.'
    }
  ],
  'psy-sub-6-3': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023, 2020 (4M)',
      question: 'Explain Fritz Heider’s P-O-X Balance Theory, Leon Festinger’s Cognitive Dissonance, and S.M. Mohsin’s Two-Step Concept of attitude change.',
      answer:
        'Heider’s P-O-X Triangle: P (person), O (other person), X (topic). Liking/disliking mismatch feels awkward and pushes a change toward balance — balanced when ALL THREE signs are +ve OR TWO are −ve and ONE is +ve.\n' +
        'Festinger’s Cognitive Dissonance: Mental discomfort from holding two clashing beliefs/actions ("Pan masala causes cancer" + "I eat pan masala"), which motivates changing one belief or behaviour (Festinger & Carlsmith’s $1 vs $20 study).\n' +
        'S.M. Mohsin’s Two-Step Concept: Step 1 — Listener admires/identifies with the speaker; Step 2 — Speaker shows a changed attitude first, and the listener imitates and adopts that same change.'
    }
  ],
  'psy-sub-6-5': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2021 (4M)',
      question: 'Distinguish Stereotypes, Prejudice, and Discrimination, and outline four strategies for handling prejudice.',
      answer:
        'Prejudice is a negative preconception/attitude toward an outgroup: its Cognitive component is a Stereotype (overgeneralised cluster of ideas resistant to new facts), Affective component is dislike/hatred, and Behavioural component is Discrimination.\n' +
        'Strategies for handling prejudice (minimising learning opportunities, changing attitudes, de-emphasising narrow social identity): (1) Education and information dissemination to correct stereotypes, (2) Increasing intergroup contact under cooperative equal-status conditions, (3) Highlighting individual identity rather than group category.'
    }
  ],
  'psy-sub-7-1': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2022 (4M)',
      question: 'Differentiate a Group from a Crowd and a Team, and explain Bruce Tuckman’s five stages of group formation.',
      answer:
        'Group vs Crowd vs Team: A Crowd is a chance collection lacking structure/interdependence; a Group has mutual interdependence, shared goals, roles, and belongingness; a Team goes further with complementary skills, positive synergy, and both individual and mutual accountability.\n' +
        'Tuckman’s 5 Stages: (1) Forming — uncertainty, politeness, getting acquainted; (2) Storming — intragroup conflict over leadership, hierarchy, and strategy; (3) Norming — cohesiveness, shared norms, positive group identity; (4) Performing — structure settles and energy focuses on task goal execution; (5) Adjourning — task completion and disbanding.'
    }
  ],
  'psy-sub-7-2': [
    {
      number: 'Q1',
      badge: 'CBSE 2023, 2020 (4M)',
      question: 'Describe the four elements of Group Structure and explain Irving Janis’s concept of Groupthink and how to counteract it.',
      answer:
        'Four Elements of Group Structure: Roles (socially expected behaviours for specific positions), Norms (unspoken rules/standards regulating member conduct), Status (relative prestige/rank — ascribed or achieved), and Cohesiveness (togetherness/binding mutual attraction).\n' +
        'Groupthink (Irving Janis): Extreme cohesiveness causes members to prioritise unanimity over realistic appraisal of alternatives, ignoring outside criticism and creating an illusion of invulnerability.\n' +
        'Prevention: Encourage critical thinking and devil’s advocacy, welcome external expert feedback, and never suppress dissent.'
    }
  ],
  'psy-sub-7-4': [
    {
      number: 'Q1',
      badge: 'CBSE 2024, 2023 (4M)',
      question: 'Explain Social Loafing (causes & ways to reduce it) and Group Polarisation (three mechanisms behind extreme group decisions).',
      answer:
        'Social Loafing: Reduction in individual effort when working on a collective additive task (e.g., Latané’s clapping experiment). Occurs due to diffusion of responsibility, unidentifiable individual effort, and lower coordination. Reduced by making individual efforts identifiable, increasing commitment/value of task, and strengthening group cohesiveness.\n' +
        'Group Polarisation: Group discussion strengthens members’ initial leanings toward an extreme risky or cautious pole. Three causes: (1) Exposure to newer persuasive arguments favouring your initial view, (2) Perceiving wider cultural validation/support from like-minded peers (bandwagon effect), and (3) Categorising like-minded peers into your ingroup and conforming to its norm.'
    }
  ]
};

function enrichPsychologyChapter(chapter) {
  const subchapters = (chapter.subchapters || [])
    .filter((sub) => PSYCHOLOGY_D_IMPORTANT_TOPICS[sub.id])
    .map((sub) => {
      const qaList = PSYCHOLOGY_D_QA_PAIRS[sub.id] || [];
      const sections = (sub.sections || []).map((sec, sIdx) =>
        enrichSectionWithQa(sec, sub.id, sIdx === 0 ? qaList : [])
      );

      return {
        ...sub,
        isImportant: true,
        examTag: PSYCHOLOGY_D_IMPORTANT_TOPICS[sub.id],
        sections
      };
    });

  return {
    ...chapter,
    subchapters,
    tag: `${subchapters.length} important topics • PYQ & Case Focus`
  };
}

export const CLEAN_PSYCHOLOGY_CHAPTERS = PSYCHOLOGY_CHAPTERS.map(enrichPsychologyChapter);

export const CLEAN_PSYCHOLOGY_SYLLABUS = {
  id: 'psychology',
  name: 'Psychology',
  code: '037',
  accentColor: '#8E44AD',
  description: 'Exam-Focused CBSE Psychology (037): Repeated Board Questions, Theories, Clinical Differentiation & Case Angles (Ch 1–7)',
  volumes: [
    {
      id: 'psy-vol-1',
      title: 'NCERT Psychology Part 1 (Foundations & Stress)',
      subtitle: 'Intelligence, Self & Personality, Meeting Life Challenges (Ch 1–3 • Important only)',
      chapters: CLEAN_PSYCHOLOGY_CHAPTERS.slice(0, 3)
    },
    {
      id: 'psy-vol-2',
      title: 'NCERT Psychology Part 2 (Clinical & Social Psychology)',
      subtitle: 'Psychological Disorders, Therapies, Attitude & Group Processes (Ch 4–7 • Important only)',
      chapters: CLEAN_PSYCHOLOGY_CHAPTERS.slice(3)
    }
  ]
};
