import React from 'react';

// ============================================================================
// CUSTOM VISUAL SVG DIAGRAMS FOR PSYCHOLOGY (037) BLUEPRINT GUIDE (Screen + PDF)
// ============================================================================

const PSY_ITEM_TO_VISUAL_ID = {
  'psy-6m-1-1': 'pass-model-units',
  'psy-6m-1-2': 'iq-npc-bell-curve',
  'psy-6m-2-1': 'freud-iceberg-model',
  'psy-6m-2-2': 'personality-assessment-compare',
  'psy-6m-3-1': 'schizophrenia-3-buckets',
  'psy-4m-1-1': 'selye-gas-curve',
  'psy-4m-1-2': 'lazarus-coping-map',
  'psy-4m-3-1': 'heider-pox-triangle',
  'psy-4m-3-2': 'attitude-abc-triangle',
  'psy-4m-2-1': 'diathesis-stress-flow',
  'psy-4m-4-1': 'ellis-abc-flow',
  'psy-6m-2-4': 'tuckman-5-stages',
  'psy-3m-4-1': 'social-influence-3way',
  'psy-2m-3-1': 'abnormal-4ds-map',
  'psy-case-1-1': 'disorder-spotter-matrix'
};

const PSY_VISUAL_TITLES = {
  'pass-model-units': 'Visual Flow: PASS Model — 3 Functional Neurological Units of Intelligence',
  'iq-npc-bell-curve': 'Visual Graph: Normal Probability Curve (NPC) of IQ Distribution & Disability Levels',
  'freud-iceberg-model': 'Visual Diagram: Freud’s Iceberg Model (Conscious / Preconscious / Unconscious + Id–Ego–Superego)',
  'personality-assessment-compare': 'Visual Comparison: Self-Report Inventories vs Projective Techniques vs Behavioural Analysis',
  'schizophrenia-3-buckets': 'Visual Breakdown: Schizophrenia Spectrum — Positive vs Negative vs Psychomotor Symptoms',
  'selye-gas-curve': 'Visual Graph: Hans Selye’s General Adaptation Syndrome (Alarm → Resistance → Exhaustion)',
  'lazarus-coping-map': 'Visual Flow: Lazarus Cognitive Appraisal (Primary → Secondary) & Coping Strategies',
  'heider-pox-triangle': 'Visual Diagram: Fritz Heider’s P–O–X Balance vs Imbalance Rule',
  'attitude-abc-triangle': 'Visual Diagram: ABC Components of Attitude + 4 Properties (Valence, Extremeness, Complexity, Centrality)',
  'diathesis-stress-flow': 'Visual Model: Diathesis–Stress Interaction Leading to Psychological Disorder',
  'ellis-abc-flow': 'Visual Flow: Cognitive & Behaviour Therapy (Ellis ABC + Systematic Desensitisation)',
  'tuckman-5-stages': 'Visual Flowchart: Tuckman’s 5 Stages of Group Formation',
  'social-influence-3way': 'Visual Comparison: Conformity vs Compliance vs Obedience (3-Second Spotter)',
  'abnormal-4ds-map': 'Visual Map: The 4 Ds of Abnormal Behaviour (Deviance, Distress, Dysfunction, Danger)',
  'disorder-spotter-matrix': 'Visual Case-Study Spotter: Panic Disorder vs PTSD vs GAD vs OCD'
};

function renderPsychologySvg(visualId) {
  switch (visualId) {
    case 'personality-assessment-compare':
      return (
        <svg viewBox="0 0 760 142" className="w-full h-auto" role="img" aria-label="Self-Report vs Projective vs Behavioural Assessment">
          {[
            { x: 14, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', head: '1. SELF-REPORT (Direct)', l1: 'MMPI, EPQ, 16PF (Cattell)', l2: 'Structured True/False or ratings', l3: 'Trap: Social desirability & acquiescence' },
            { x: 266, bg: '#ECFDF5', br: '#34D399', t: '#065F46', head: '2. PROJECTIVE (Indirect)', l1: 'Rorschach (10 inkblots), TAT', l2: 'Vague stimuli → unconscious projects', l3: 'Hard to fake; needs expert scoring' },
            { x: 518, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', head: '3. BEHAVIOURAL ANALYSIS', l1: 'Interview, Observation, Ratings', l2: 'Watches real actions & role-play', l3: 'Trap: Halo effect & middle bias' }
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="14" width="228" height="114" rx="12" fill={b.bg} stroke={b.br} strokeWidth="2" />
              <text x={b.x + 114} y="38" textAnchor="middle" fill={b.t} fontSize="10.8" fontWeight="700">{b.head}</text>
              <text x={b.x + 114} y="64" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700">{b.l1}</text>
              <text x={b.x + 114} y="86" textAnchor="middle" fill="#334155" fontSize="9.8">{b.l2}</text>
              <text x={b.x + 114} y="110" textAnchor="middle" fill={b.t} fontSize="9.5" fontWeight="700">{b.l3}</text>
            </g>
          ))}
        </svg>
      );

    case 'lazarus-coping-map':
      return (
        <svg viewBox="0 0 760 132" className="w-full h-auto" role="img" aria-label="Lazarus Appraisal and Coping Strategies">
          <rect x="14" y="18" width="160" height="92" rx="11" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="2" />
          <text x="94" y="46" textAnchor="middle" fill="#1E40AF" fontSize="10.8" fontWeight="700">PRIMARY APPRAISAL</text>
          <text x="94" y="70" textAnchor="middle" fill="#334155" fontSize="9.8">Judge event:</text>
          <text x="94" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="9.8" fontWeight="700">Harm / Threat / Challenge</text>

          <text x="190" y="68" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">→</text>

          <rect x="206" y="18" width="174" height="92" rx="11" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
          <text x="293" y="46" textAnchor="middle" fill="#B45309" fontSize="10.8" fontWeight="700">SECONDARY APPRAISAL</text>
          <text x="293" y="70" textAnchor="middle" fill="#334155" fontSize="9.8">Do I have resources</text>
          <text x="293" y="88" textAnchor="middle" fill="#92400E" fontSize="9.8" fontWeight="700">to cope with this?</text>

          <text x="396" y="68" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">→</text>

          <rect x="412" y="14" width="334" height="100" rx="12" fill="#ECFDF5" stroke="#34D399" strokeWidth="2" />
          <text x="579" y="36" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">COPING STRATEGIES + HARDINESS (3 Cs)</text>
          <text x="428" y="60" fill="#0F172A" fontSize="10" fontWeight="700">• Task-Oriented (Plan &amp; solve stressor directly)</text>
          <text x="428" y="80" fill="#334155" fontSize="10">• Emotion-Oriented (Vent feelings / stay hopeful)</text>
          <text x="428" y="100" fill="#B91C1C" fontSize="10" fontWeight="600">• Avoidance-Oriented (Deny / distract via TV/phone)</text>
        </svg>
      );

    case 'attitude-abc-triangle':
      return (
        <svg viewBox="0 0 760 142" className="w-full h-auto" role="img" aria-label="ABC Components of Attitude">
          {[
            { x: 14, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', head: 'A — AFFECTIVE', txt: 'Feelings & emotions toward object' },
            { x: 204, bg: '#ECFDF5', br: '#34D399', t: '#065F46', head: 'B — BEHAVIOURAL', txt: 'Tendency to act (conative aspect)' },
            { x: 394, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', head: 'C — COGNITIVE', txt: 'Thoughts, facts & beliefs held' }
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y="18" width="176" height="104" rx="11" fill={c.bg} stroke={c.br} strokeWidth="2" />
              <text x={c.x + 88} y="48" textAnchor="middle" fill={c.t} fontSize="11" fontWeight="700">{c.head}</text>
              <text x={c.x + 88} y="78" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">{c.txt}</text>
            </g>
          ))}
          <rect x="584" y="18" width="162" height="104" rx="11" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="665" y="40" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">4 PROPERTIES:</text>
          <text x="600" y="60" fill="#334155" fontSize="9.8" fontWeight="600">1. Valence (+ or −)</text>
          <text x="600" y="76" fill="#334155" fontSize="9.8" fontWeight="600">2. Extremeness</text>
          <text x="600" y="92" fill="#334155" fontSize="9.8" fontWeight="600">3. Complexity</text>
          <text x="600" y="108" fill="#334155" fontSize="9.8" fontWeight="600">4. Centrality</text>
        </svg>
      );

    case 'diathesis-stress-flow':
      return (
        <svg viewBox="0 0 760 118" className="w-full h-auto" role="img" aria-label="Diathesis Stress Model">
          <rect x="18" y="22" width="210" height="74" rx="11" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="2" />
          <text x="123" y="50" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="700">DIATHESIS (Biological)</text>
          <text x="123" y="72" textAnchor="middle" fill="#334155" fontSize="9.8">Inherited / genetic vulnerability</text>

          <text x="250" y="64" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="700">+</text>

          <rect x="272" y="22" width="210" height="74" rx="11" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
          <text x="377" y="50" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">PATHOGENIC STRESSORS</text>
          <text x="377" y="72" textAnchor="middle" fill="#334155" fontSize="9.8">Trauma, loss, chronic life stress</text>

          <text x="506" y="64" textAnchor="middle" fill="#DC2626" fontSize="18" fontWeight="700">→</text>

          <rect x="530" y="22" width="212" height="74" rx="11" fill="#FEF2F2" stroke="#F87171" strokeWidth="2" />
          <text x="636" y="50" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">DISORDER MANIFESTS</text>
          <text x="636" y="72" textAnchor="middle" fill="#334155" fontSize="9.8">Depression, Anxiety, Schizophrenia</text>
        </svg>
      );

    case 'pass-model-units':
      return (
        <svg viewBox="0 0 760 150" className="w-full h-auto" role="img" aria-label="PASS Model 3 Brain Units">
          {[
            { x: 18, w: 222, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', title: '1. AROUSAL / ATTENTION', brain: 'Brain Stem & Thalamus', desc: 'Optimal arousal focuses attention on key stimuli' },
            { x: 268, w: 224, bg: '#ECFDF5', br: '#34D399', t: '#065F46', title: '2. SIMULTANEOUS & SUCCESSIVE', brain: 'Occipital–Parietal–Temporal', desc: 'Simultaneous = patterns | Successive = serial order' },
            { x: 520, w: 222, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', title: '3. PLANNING (CAS Test)', brain: 'Prefrontal Cortex', desc: 'Set goals, choose course of action, evaluate' }
          ].map((u, i) => (
            <g key={i}>
              <rect x={u.x} y="16" width={u.w} height="114" rx="12" fill={u.bg} stroke={u.br} strokeWidth="2" />
              <text x={u.x + u.w / 2} y="40" textAnchor="middle" fill={u.t} fontSize="11" fontWeight="700">{u.title}</text>
              <rect x={u.x + 14} y="50" width={u.w - 28} height="22" rx="6" fill="#FFFFFF" stroke={u.br} />
              <text x={u.x + u.w / 2} y="65" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700">{u.brain}</text>
              <text x={u.x + u.w / 2} y="96" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">{u.desc.split('|')[0]}</text>
              {u.desc.includes('|') && (
                <text x={u.x + u.w / 2} y="112" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">{u.desc.split('|')[1]}</text>
              )}
            </g>
          ))}
          <text x="254" y="76" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">⇄</text>
          <text x="506" y="76" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">⇄</text>
        </svg>
      );

    case 'freud-iceberg-model':
      return (
        <svg viewBox="0 0 760 170" className="w-full h-auto" role="img" aria-label="Freud Iceberg Structural Model">
          <line x1="20" y1="62" x2="360" y2="62" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 3" />
          <text x="348" y="56" textAnchor="end" fill="#2563EB" fontSize="9.5" fontWeight="700">Surface of Awareness</text>
          <polygon points="180,14 115,62 245,62" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <polygon points="115,62 245,62 295,156 65,156" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="180" y="46" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="700">CONSCIOUS</text>
          <text x="180" y="84" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">PRECONSCIOUS</text>
          <line x1="98" y1="94" x2="262" y2="94" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="180" y="128" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">UNCONSCIOUS (Largest)</text>
          <text x="180" y="144" textAnchor="middle" fill="#B91C1C" fontSize="9.5">Repressed wishes &amp; urges</text>

          <rect x="388" y="14" width="356" height="42" rx="9" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.6" />
          <text x="404" y="32" fill="#065F46" fontSize="11" fontWeight="700">EGO (Reality Principle)</text>
          <text x="404" y="48" fill="#334155" fontSize="10">Balances Id’s urges with real-world limits &amp; Superego</text>

          <rect x="388" y="64" width="356" height="42" rx="9" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.6" />
          <text x="404" y="82" fill="#1E40AF" fontSize="11" fontWeight="700">SUPEREGO (Moral Principle)</text>
          <text x="404" y="98" fill="#334155" fontSize="10">Internalised parental/social morals — right vs wrong</text>

          <rect x="388" y="114" width="356" height="42" rx="9" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.6" />
          <text x="404" y="132" fill="#991B1B" fontSize="11" fontWeight="700">ID (Pleasure Principle — 100% Unconscious)</text>
          <text x="404" y="148" fill="#334155" fontSize="10">Demands immediate satisfaction of instinctual desires</text>
        </svg>
      );

    case 'ellis-abc-flow':
      return (
        <svg viewBox="0 0 760 128" className="w-full h-auto" role="img" aria-label="Ellis RET ABC Analysis Flow">
          {[
            { x: 14, w: 162, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', code: 'A — Antecedent', desc: 'Triggering event happens' },
            { x: 204, w: 170, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', code: 'B — Irrational Belief', desc: '"I MUST be loved by all!"' },
            { x: 402, w: 162, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', code: 'C — Consequence', desc: 'Anxiety / Depression' },
            { x: 592, w: 154, bg: '#ECFDF5', br: '#34D399', t: '#065F46', code: 'D — Disputing B', desc: 'Replace with rational belief' }
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="24" width={s.w} height="78" rx="11" fill={s.bg} stroke={s.br} strokeWidth="2" />
              <text x={s.x + s.w / 2} y="52" textAnchor="middle" fill={s.t} fontSize="11" fontWeight="700">{s.code}</text>
              <text x={s.x + s.w / 2} y="76" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">{s.desc}</text>
            </g>
          ))}
          <text x="190" y="68" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">→</text>
          <text x="388" y="68" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">→</text>
          <text x="578" y="68" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="700">→</text>
        </svg>
      );

    case 'selye-gas-curve':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="Hans Selye General Adaptation Syndrome Curve">
          <rect x="70" y="18" width="160" height="114" fill="#FEF3C7" />
          <rect x="230" y="18" width="270" height="114" fill="#ECFDF5" />
          <rect x="500" y="18" width="225" height="114" fill="#FEF2F2" />

          <line x1="70" y1="18" x2="70" y2="132" stroke="#1E293B" strokeWidth="2" />
          <line x1="70" y1="132" x2="725" y2="132" stroke="#1E293B" strokeWidth="2" />
          <line x1="70" y1="88" x2="725" y2="88" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="64" y="92" textAnchor="end" fill="#475569" fontSize="9.5" fontWeight="700">Normal</text>

          <path d="M 70 88 Q 110 108 140 94 Q 195 40 265 40 L 495 42 Q 595 55 710 124" fill="none" stroke="#DC2626" strokeWidth="3" />

          <text x="150" y="34" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">1. ALARM REACTION</text>
          <text x="150" y="148" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="600">Fight-or-Flight Activation</text>

          <text x="365" y="34" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">2. RESISTANCE STAGE</text>
          <text x="365" y="148" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600">Body fights stressor using reserves</text>

          <text x="612" y="34" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">3. EXHAUSTION STAGE</text>
          <text x="612" y="148" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="600">Burnout → Stress-related illness</text>
        </svg>
      );

    case 'heider-pox-triangle':
      return (
        <svg viewBox="0 0 760 155" className="w-full h-auto" role="img" aria-label="Heider POX Balance Triangle">
          <rect x="16" y="10" width="350" height="135" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.8" />
          <text x="191" y="29" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">BALANCED (All + OR Two − &amp; One +)</text>
          <polygon points="191,44 106,118 276,118" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <circle cx="191" cy="44" r="13" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
          <text x="191" y="48" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">X</text>
          <circle cx="106" cy="118" r="13" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
          <text x="106" y="122" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">P</text>
          <circle cx="276" cy="118" r="13" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
          <text x="276" y="122" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">O</text>
          <text x="136" y="78" fill="#047857" fontSize="14" fontWeight="700">+</text>
          <text x="242" y="78" fill="#047857" fontSize="14" fontWeight="700">+</text>
          <text x="191" y="135" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700">+</text>

          <rect x="394" y="10" width="350" height="135" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.8" />
          <text x="569" y="29" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">IMBALANCED (1 − &amp; 2 + → Attitude Changes!)</text>
          <polygon points="569,44 484,118 654,118" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <circle cx="569" cy="44" r="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="569" y="48" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">X</text>
          <circle cx="484" cy="118" r="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="484" y="122" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">P</text>
          <circle cx="654" cy="118" r="13" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="654" y="122" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700">O</text>
          <text x="514" y="78" fill="#DC2626" fontSize="16" fontWeight="700">−</text>
          <text x="620" y="78" fill="#047857" fontSize="14" fontWeight="700">+</text>
          <text x="569" y="135" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700">+</text>
        </svg>
      );

    case 'iq-npc-bell-curve':
      return (
        <svg viewBox="0 0 760 165" className="w-full h-auto" role="img" aria-label="IQ Normal Probability Bell Curve">
          <line x1="40" y1="126" x2="720" y2="126" stroke="#1E293B" strokeWidth="2" />
          <path d="M 55 124 C 175 124 255 24 380 24 C 505 24 585 124 705 124" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
          {[
            { x: 145, iq: '70' },
            { x: 262, iq: '90' },
            { x: 380, iq: '100' },
            { x: 498, iq: '110' },
            { x: 615, iq: '130' }
          ].map((m, i) => (
            <g key={i}>
              <line x1={m.x} y1="30" x2={m.x} y2="126" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x={m.x} y="143" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="700">{m.iq}</text>
            </g>
          ))}
          <text x="90" y="92" textAnchor="middle" fill="#DC2626" fontSize="9.8" fontWeight="700">2.2% (&lt;70)</text>
          <text x="90" y="106" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="700">Deficiency</text>
          <text x="380" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">~50% AVERAGE (90–109)</text>
          <text x="380" y="18" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">Mean IQ = 100</text>
          <text x="670" y="92" textAnchor="middle" fill="#059669" fontSize="9.8" fontWeight="700">2.2% (&gt;130)</text>
          <text x="670" y="106" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">Gifted</text>
        </svg>
      );

    case 'tuckman-5-stages':
      return (
        <svg viewBox="0 0 760 118" className="w-full h-auto" role="img" aria-label="Tuckman 5 Stages of Group Formation">
          {[
            { x: 12, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', n: '1. FORMING', d: 'Meet & uncertainty' },
            { x: 162, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', n: '2. STORMING', d: 'Role/leader conflict' },
            { x: 312, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', n: '3. NORMING', d: 'Rules & unity set' },
            { x: 462, bg: '#ECFDF5', br: '#34D399', t: '#065F46', n: '4. PERFORMING', d: 'Goal achieved' },
            { x: 612, bg: '#F8FAFC', br: '#94A3B8', t: '#334155', n: '5. ADJOURNING', d: 'Group disbands' }
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="20" width="134" height="76" rx="10" fill={s.bg} stroke={s.br} strokeWidth="2" />
              <text x={s.x + 67} y="48" textAnchor="middle" fill={s.t} fontSize="10.5" fontWeight="700">{s.n}</text>
              <text x={s.x + 67} y="70" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">{s.d}</text>
              {i < 4 && <text x={s.x + 142} y="62" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">→</text>}
            </g>
          ))}
        </svg>
      );

    case 'social-influence-3way':
      return (
        <svg viewBox="0 0 760 126" className="w-full h-auto" role="img" aria-label="Conformity vs Compliance vs Obedience">
          {[
            { x: 16, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', title: 'CONFORMITY (Group Norm)', l1: 'Match peers to fit in', l2: 'No direct order given' },
            { x: 266, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', title: 'COMPLIANCE (Request)', l1: 'Say YES to a request', l2: 'Foot-in-door / Deadline' },
            { x: 516, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', title: 'OBEDIENCE (Authority)', l1: 'Follow direct ORDER', l2: 'Boss / Officer (Milgram)' }
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y="14" width="228" height="98" rx="12" fill={c.bg} stroke={c.br} strokeWidth="2" />
              <text x={c.x + 114} y="40" textAnchor="middle" fill={c.t} fontSize="11" fontWeight="700">{c.title}</text>
              <text x={c.x + 114} y="68" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="700">{c.l1}</text>
              <text x={c.x + 114} y="90" textAnchor="middle" fill="#475569" fontSize="10">{c.l2}</text>
            </g>
          ))}
        </svg>
      );

    case 'abnormal-4ds-map':
      return (
        <svg viewBox="0 0 760 118" className="w-full h-auto" role="img" aria-label="The 4 Ds of Abnormal Behaviour">
          {[
            { x: 14, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', d: '1. DEVIANCE', txt: 'Extreme / bizarre vs norms' },
            { x: 200, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', d: '2. DISTRESS', txt: 'Causes intense suffering' },
            { x: 386, bg: '#ECFDF5', br: '#34D399', t: '#065F46', d: '3. DYSFUNCTION', txt: 'Disrupts daily work/life' },
            { x: 572, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', d: '4. DANGER', txt: 'Harm risk to self or others' }
          ].map((item, i) => (
            <g key={i}>
              <rect x={item.x} y="18" width="174" height="82" rx="11" fill={item.bg} stroke={item.br} strokeWidth="2" />
              <text x={item.x + 87} y="48" textAnchor="middle" fill={item.t} fontSize="11" fontWeight="700">{item.d}</text>
              <text x={item.x + 87} y="74" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">{item.txt}</text>
            </g>
          ))}
        </svg>
      );

    case 'schizophrenia-3-buckets':
      return (
        <svg viewBox="0 0 760 144" className="w-full h-auto" role="img" aria-label="Schizophrenia Positive Negative and Psychomotor Symptoms">
          {[
            {
              x: 14,
              bg: '#FEF2F2',
              br: '#F87171',
              t: '#991B1B',
              head: '1. POSITIVE (Pathological Excesses)',
              l1: 'Delusions (persecution, grandeur)',
              l2: 'Hallucinations (auditory voices)',
              l3: 'Formal thought disorder, neologisms'
            },
            {
              x: 266,
              bg: '#EFF6FF',
              br: '#60A5FA',
              t: '#1E40AF',
              head: '2. NEGATIVE (Pathological Deficits)',
              l1: 'Alogia (poverty of speech)',
              l2: 'Blunted / Flat affect (no emotion)',
              l3: 'Avolition (apathy, no motivation)'
            },
            {
              x: 518,
              bg: '#FEF3C7',
              br: '#FBBF24',
              t: '#B45309',
              head: '3. PSYCHOMOTOR (Catatonia)',
              l1: 'Catatonic stupor (silent, still)',
              l2: 'Catatonic rigidity (stiff upright)',
              l3: 'Catatonic posturing (odd poses)'
            }
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="14" width="228" height="116" rx="12" fill={b.bg} stroke={b.br} strokeWidth="2" />
              <text x={b.x + 114} y="38" textAnchor="middle" fill={b.t} fontSize="10.2" fontWeight="700">{b.head}</text>
              <text x={b.x + 114} y="64" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="700">{b.l1}</text>
              <text x={b.x + 114} y="86" textAnchor="middle" fill="#334155" fontSize="9.8">{b.l2}</text>
              <text x={b.x + 114} y="108" textAnchor="middle" fill="#334155" fontSize="9.6">{b.l3}</text>
            </g>
          ))}
        </svg>
      );

    case 'disorder-spotter-matrix':
      return (
        <svg viewBox="0 0 760 124" className="w-full h-auto" role="img" aria-label="Case Study Disorder Spotter">
          {[
            { x: 14, bg: '#FEF2F2', br: '#F87171', t: '#991B1B', d: 'PANIC DISORDER', l1: 'Sudden 10–15 min attack', l2: 'Racing heart, fear of dying' },
            { x: 200, bg: '#FEF3C7', br: '#FBBF24', t: '#B45309', d: 'PTSD', l1: 'After accident / trauma', l2: 'Flashbacks + nightmares' },
            { x: 386, bg: '#EFF6FF', br: '#60A5FA', t: '#1E40AF', d: 'OCD', l1: 'Intrusive thoughts +', l2: 'Repetitive rituals' },
            { x: 572, bg: '#ECFDF5', br: '#34D399', t: '#065F46', d: 'GAD', l1: 'Chronic vague worry', l2: 'No single specific trigger' }
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y="14" width="174" height="96" rx="11" fill={c.bg} stroke={c.br} strokeWidth="2" />
              <text x={c.x + 87} y="38" textAnchor="middle" fill={c.t} fontSize="11" fontWeight="700">{c.d}</text>
              <text x={c.x + 87} y="64" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="700">{c.l1}</text>
              <text x={c.x + 87} y="84" textAnchor="middle" fill="#475569" fontSize="9.5">{c.l2}</text>
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}

export function PsychologyItemVisualDiagram({ itemId }) {
  const visualId = PSY_ITEM_TO_VISUAL_ID[itemId];
  if (!visualId) return null;
  const svg = renderPsychologySvg(visualId);
  if (!svg) return null;

  return (
    <div className="rounded-xl bg-[#FCFDFB] border border-[var(--border-default)] p-3 sm:p-3.5 space-y-2 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A5D3F]">
          {PSY_VISUAL_TITLES[visualId] || 'Visual Concept Diagram'}
        </span>
        <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EFF3EB] text-[#4A5D3F] border border-[#D4DFC8] whitespace-nowrap shrink-0">
          Visual Diagram
        </span>
      </div>
      <div className="w-full overflow-x-auto scrollbar-none pb-1 diagram-scroll-wrap">{svg}</div>
      <p className="sm:hidden text-[10px] font-mono text-[#64748B] text-right">Swipe diagram →</p>
    </div>
  );
}
