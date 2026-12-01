// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED ENGLISH CORE SYLLABUS (301)
// ============================================================================
// Trims multi-subtopic chapters down to core exam-tested themes & formats, and
// embeds all 25 curated high-frequency CBSE Board Questions + PYQs point-wise.
// ============================================================================

import {
  ENGLISH_CHAPTERS_FLAMINGO,
  ENGLISH_CHAPTERS_VISTAS,
  ENGLISH_CHAPTERS_WRITING
} from './englishNotes.js';
import { IMPORTANT_ENGLISH_QUESTIONS } from './englishImportantQuestionsData.js';
import { PYQ_DATABASE } from './pyqData.js';
import { enrichSectionWithQa, pyqToQaPair } from './cleanNotesHelper.js';

// High-yield subtopics kept per chapter in D-Version English Core
export const ENGLISH_D_IMPORTANT_TOPICS = {
  // Flamingo Prose & Poetry
  'eng-sub-1-3': 'Linguistic Chauvinism & Language as "Key to Prison" (99% Board Classic)',
  'eng-sub-1-4': 'Franz’s Transformation, Pigeons Metaphor & "Vive La France!"',
  'eng-sub-2-1': 'Saheb-e-Alam, Seemapuri & Irony of "Gold in Garbage"',
  'eng-sub-2-2': 'Mukesh’s Dream vs Firozabad’s Two Worlds & Vicious Circle',
  'eng-sub-3-3': 'Overcoming Fear: Instructor’s Step-by-Step Training & Roosevelt Quote (5M)',
  'eng-sub-4-1': 'World as a Rattrap Metaphor & Crofter’s 30 Kronor Hospitality',
  'eng-sub-4-3': 'Edla Willmansson’s Compassion & Captain von Stahle Redemption (5M)',
  'eng-sub-5-2': 'Champaran Civil Disobedience & Triumph at Motihari',
  'eng-sub-5-3': '25% Refund Logic, Self-Reliance (Charles Freer Andrews) & Social Uplift',
  'eng-sub-6-1': 'Ashen Corpse-Like Face vs Young Trees Sprinting & Merry Children',
  'eng-sub-6-2': 'Wan Pale Late Winter’s Moon Simile & Parting "Smile and Smile and Smile"',
  'eng-sub-7-1': 'Counting to Twelve, Exotic Silence & Universal Brotherhood',
  'eng-sub-7-3': 'Stillness vs Total Inactivity, Green/Fire Wars & Earth as Teacher',
  'eng-sub-8-2': 'Keats’s 7 Beauties vs Despondence & "Endless Fountain of Immortal Drink"',

  // Vistas Supplementary Reader
  'eng-sub-9-1': 'Third Level as Waking-Dream Wish Fulfilment & 1894 Galesburg',
  'eng-sub-9-3': 'Irony of Psychiatrist Sam’s 1894 First-Day Cover Letter',
  'eng-sub-10-1': 'Astrologer’s Prophecy, Dramatic Irony & 100-Tiger Obsession',
  'eng-sub-10-3': '50 Diamond Rings Satire & Ironical Wooden Toy Tiger Climax (5M)',
  'eng-sub-11-1': 'Gondwana Supercontinent & Why Antarctica Unlocks Earth’s Past/Present/Future',
  'eng-sub-11-2': '"Students on Ice" & Phytoplankton Parable (Take Care of Small Things)',

  // Reading & Creative Writing Skills (Official CBSE Formats)
  'eng-sub-12-1': 'Unseen Passages: Tone, Inference & Vocabulary Strategy',
  'eng-sub-13-1': 'Notice Writing: Boxed 50-Word CBSE Format & Marking Split (4M)',
  'eng-sub-14-1': 'Formal Card vs Letter Invitations & Formal/Informal Replies (4M)',
  'eng-sub-15-1': 'Letter to the Editor: Sender/Receiver Layout & 3-Paragraph Rule (5M)',
  'eng-sub-16-1': 'Job Application: Cover Letter + Boxed Tabular Bio-Data/CV (5M)'
};

export const ENGLISH_EXAM_ANGLES = {
  'eng-sub-1-3': 'Recent CBSE papers love comparative 5M prompts pairing two chapters — e.g. comparing M. Hamel’s linguistic loss in The Last Lesson with Saheb/Mukesh’s lost childhood in Lost Spring.',
  'eng-sub-3-3': 'Often framed as a diary entry or speech by William Douglas advising students on resilience: always quote Roosevelt ("All we have to fear is fear itself").',
  'eng-sub-4-3': 'Frequently asked: Why did the peddler sign himself as "Captain von Stahle" at the end? (Edla treated him with the dignity of a real captain, empowering him to rise to that moral standard).',
  'eng-sub-5-3': 'Classic 2–3M give-reason: Why did Gandhi agree to only a 25% refund? (For Gandhi, breaking the British landlords’ prestige and freeing peasants from fear mattered far more than the money).',
  'eng-sub-6-2': 'Extract-based MCQ/SA staple: Identify poetic devices — Simile ("as a late winter’s moon"), Personification ("trees sprinting"), Metaphor ("merry children spilling"), Repetition ("smile and smile and smile").',
  'eng-sub-13-1': 'Strict CBSE format check: Draw a neat rectangular box around the entire Notice, include Issuing Authority, NOTICE in caps, Date, Catchy Heading, 5Ws (What/When/Where/Who/Whom), and stay within 50 words.',
  'eng-sub-16-1': 'In Job Applications, NEVER write just a letter — you must include BOTH (1) the Covering Letter and (2) the structured Bio-Data / Resume (with Name, Qualifications table, Experience, and 2 References).'
};

function mapImportantEnglishToQa(chapterId) {
  return IMPORTANT_ENGLISH_QUESTIONS.filter((q) => q.chapterId === chapterId).map((q, idx) => ({
    number: `Q${idx + 1}`,
    badge: `${q.marks} • ${q.category || 'Board Classic'}`,
    question: q.questionPrompt,
    answer: (q.theory || []).join('\n')
  }));
}

function enrichEnglishVolume(chapters) {
  return (chapters || []).map((ch) => {
    const keptSubs = (ch.subchapters || []).filter((sub) => ENGLISH_D_IMPORTANT_TOPICS[sub.id]);
    const chapterIqQa = mapImportantEnglishToQa(ch.id);

    const subchapters = keptSubs.map((sub, subIdx) => {
      const subPyqs = (PYQ_DATABASE?.english || [])
        .filter((q) => q.subtopicId === sub.id)
        .map((q, idx) => pyqToQaPair(q, idx));

      // Attach chapter-level curated Important Questions to the last kept subtopic of the chapter
      // (or distribute cleanly if 2 kept subtopics and 2 IQs!)
      let assignedIq = [];
      if (keptSubs.length === 1) {
        assignedIq = chapterIqQa;
      } else if (keptSubs.length === 2 && chapterIqQa.length === 2) {
        assignedIq = [chapterIqQa[subIdx]];
      } else if (subIdx === keptSubs.length - 1) {
        assignedIq = chapterIqQa;
      }

      const combinedQa = [...assignedIq, ...subPyqs].map((qa, idx) => ({
        ...qa,
        number: `Q${idx + 1}`
      }));

      const sections = (sub.sections || []).map((sec, sIdx) =>
        enrichSectionWithQa(sec, sub.id, sIdx === 0 ? combinedQa : [])
      );

      return {
        ...sub,
        isImportant: true,
        examTag: ENGLISH_D_IMPORTANT_TOPICS[sub.id],
        sections
      };
    });

    return {
      ...ch,
      subchapters,
      tag: `${subchapters.length} key focus • Themes & Model Answers`
    };
  });
}

export const CLEAN_ENGLISH_FLAMINGO = enrichEnglishVolume(ENGLISH_CHAPTERS_FLAMINGO);
export const CLEAN_ENGLISH_VISTAS = enrichEnglishVolume(ENGLISH_CHAPTERS_VISTAS);
export const CLEAN_ENGLISH_WRITING = enrichEnglishVolume(ENGLISH_CHAPTERS_WRITING);

export const CLEAN_ENGLISH_SYLLABUS = {
  id: 'english',
  name: 'English Core',
  code: '301',
  accentColor: '#D97706',
  description: 'Exam-Focused CBSE English Core (301): Key Themes, Poetic Devices, Official Writing Formats & 25 Model Board Answers',
  volumes: [
    {
      id: 'eng-vol-1',
      title: 'Flamingo (Prose & Poetry)',
      subtitle: 'Core Themes, Poetic Devices & Repeated 3M/5M Answers (Flamingo)',
      chapters: CLEAN_ENGLISH_FLAMINGO
    },
    {
      id: 'eng-vol-2',
      title: 'Vistas (Supplementary Reader)',
      subtitle: 'Third Level, Tiger King & Journey to the End of the Earth (Important Focus)',
      chapters: CLEAN_ENGLISH_VISTAS
    },
    {
      id: 'eng-vol-3',
      title: 'Reading & Creative Writing Skills',
      subtitle: 'Official CBSE Boxed Formats: Notice, Invitations, Editor Letter & Job Bio-Data',
      chapters: CLEAN_ENGLISH_WRITING
    }
  ]
};
