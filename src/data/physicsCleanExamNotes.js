// ============================================================================
// D-VERSION (CLEAN UI) EXAM-FOCUSED PHYSICS SYLLABUS (CHAPTERS 1–14)
// ============================================================================
// Only the important / repeated board topics are kept. Picked by cross-checking:
//   1. Starred topics from the student's handwritten revision notes
//      (HANDWRITTEN_IMPORTANT_SUBTOPICS in importantSubtopicsMapping.js)
//   2. The PYQ bank on the site (PYQ_DATABASE in pyqData.js)
//   3. The Important Questions bank (IMPORTANT_PHYSICS_QUESTIONS)
//   4. The 2026–27 sample paper
//   5. CBSE board papers 2015–2025 (repeat analysis, rationalised syllabus only)
//
// Subtopic and section IDs are unchanged, so ticks / progress carry over between
// the D and non-D versions, and the 4-part Physics view (definitions,
// derivations, numericals, etc.) keeps working because it is keyed by subtopic ID.
// ============================================================================

import { PHYSICS_CHAPTERS } from './physicsNotes.js';
import { PHYSICS_CHAPTERS_VOL2 } from './physicsVol2Notes.js';

// subtopicId -> why it is kept (shown as the subtopic's exam tag)
export const PHYSICS_D_IMPORTANT_TOPICS = {
  // Ch 1 — Electric Charges and Fields
  'phy-sub-1-4': 'Give-reason: why field lines never intersect (CBSE 2022)',
  'phy-sub-1-6': 'Derivation: dipole field on axial & equatorial line',
  'phy-sub-1-7': 'Derivation: torque & PE of a dipole in a uniform field',
  'phy-sub-1-9': "Gauss's law statement & flux through closed surfaces",
  'phy-sub-1-11': "Derivation: Gauss's law for wire, plane sheet & shell (CBSE 2023, 5M)",

  // Ch 2 — Electrostatic Potential and Capacitance
  'phy-sub-2-2': 'Derivation: potential due to a dipole',
  'phy-sub-2-3': 'Equipotential surfaces, E = −dV/dr (CBSE 2023)',
  'phy-sub-2-7': 'Derivation: parallel plate capacitor with dielectric slab; series & parallel',
  'phy-sub-2-8': 'Derivation: energy stored & energy density (CBSE 2020, 5M)',

  // Ch 3 — Current Electricity
  'phy-sub-3-5': 'Derivation: I = neAv_d, mobility & Ohm’s law (CBSE 2023)',
  'phy-sub-3-8': 'Derivation: internal resistance; cells in series & parallel',
  'phy-sub-3-9': 'Kirchhoff’s rules & Wheatstone bridge balance (CBSE 2022)',

  // Ch 4 — Moving Charges and Magnetism
  'phy-sub-4-2': 'Derivation: field on axis of circular loop (CBSE 2023, 5M)',
  'phy-sub-4-3': 'Ampere’s circuital law & applications',
  'phy-sub-4-4': 'Derivation: field inside solenoid & toroid',
  'phy-sub-4-5': 'Lorentz force F = q(v × B)',
  'phy-sub-4-6': 'Derivation: radius, period & pitch of charged particle',
  'phy-sub-4-7': 'Derivation: force on a current-carrying conductor',
  'phy-sub-4-8': 'Derivation: force between parallel wires & 1 ampere (CBSE 2020)',
  'phy-sub-4-9': 'Derivation: torque on a current loop',
  'phy-sub-4-10': 'Galvanometer → ammeter & voltmeter',

  // Ch 5 — Magnetism and Matter
  'phy-sub-5-1': 'Dia vs para field-line diagram (CBSE 2024, 2023)',
  'phy-sub-5-2': 'Paramagnetism & Curie’s law',
  'phy-sub-5-3': 'Ferromagnetic domains, soft vs hard (CBSE 2022, 2020)',

  // Ch 6 — Electromagnetic Induction
  'phy-sub-6-2': 'Faraday’s laws & total induced charge (CBSE 2024, 2020)',
  'phy-sub-6-3': 'Lenz’s law & energy conservation (CBSE 2023)',
  'phy-sub-6-4': 'Fleming’s right & left hand rules',
  'phy-sub-6-5': 'Derivation: motional EMF ε = Blv',
  'phy-sub-6-7': 'Self & mutual induction: definitions & units',
  'phy-sub-6-8': 'Derivation: L of solenoid & M of coaxial solenoids',
  'phy-sub-6-9': 'Derivation: energy stored in an inductor',
  'phy-sub-6-10': 'AC generator: principle, working & ε = NBAω sin ωt',

  // Ch 7 — Alternating Current
  'phy-sub-7-4': 'Derivation: series LCR impedance & phase angle (5M)',
  'phy-sub-7-5': 'Transformer: principle, turns ratio & energy losses',
  'phy-sub-7-6': 'Derivation: resonance condition & Q-factor (CBSE 2023, 5M)',
  'phy-sub-7-7': 'Derivation: average power, power factor & wattless current',
  'phy-sub-7-8': 'Derivation: I_rms = I₀/√2',

  // Ch 8 — Electromagnetic Waves
  'phy-sub-8-1': 'EM spectrum order & uses',
  'phy-sub-8-2': 'Maxwell’s 4 equations',
  'phy-sub-8-3': 'Displacement current & Ampere–Maxwell law (CBSE 2022)',

  // Ch 9 — Ray Optics and Optical Instruments
  'phy-sub-9-1': 'Derivation: f = R/2 & mirror equation',
  'phy-sub-9-2': 'TIR, critical angle, optical fibre (CBSE 2024)',
  'phy-sub-9-3': 'Derivation: spherical surface & lens maker’s formula (CBSE 2024, 2023, 5M)',
  'phy-sub-9-4': 'Derivation: prism minimum deviation (CBSE 2023, 2021, 5M)',
  'phy-sub-9-5': 'Microscope & telescope ray diagrams + magnifying power (5M)',

  // Ch 10 — Wave Optics
  'phy-sub-10-1': 'Huygens’ principle & wavefront types',
  'phy-sub-10-2': 'Proof: reflection & refraction using Huygens (CBSE 2024, 2022)',
  'phy-sub-10-3': 'Coherent sources & I = 4I₀ cos²(φ/2)',
  'phy-sub-10-4': 'Derivation: YDSE fringe width (CBSE 2023, 2020)',
  'phy-sub-10-5': 'Single slit diffraction vs interference (CBSE 2024, 2022)',

  // Ch 11 — Dual Nature of Radiation and Matter
  'phy-sub-11-2': 'Photoelectric graphs: intensity, potential & frequency',
  'phy-sub-11-3': 'Einstein’s equation & failure of wave theory (CBSE 2023, 2021)',
  'phy-sub-11-4': 'Derivation: de Broglie wavelength λ = h/√(2mqV)',

  // Ch 12 — Atoms
  'phy-sub-12-1': 'Rutherford model, closest approach & impact parameter',
  'phy-sub-12-2': 'Derivation: Bohr radius, velocity & energy (CBSE 2024)',
  'phy-sub-12-3': 'Spectral series & energy level diagram (CBSE 2024, 2022)',

  // Ch 13 — Nuclei
  'phy-sub-13-1': 'Proof: nuclear density is independent of A',
  'phy-sub-13-2': 'BE/A curve, mass defect, fission & fusion (CBSE 2023)',
  'phy-sub-13-3': 'Nuclear force U(r) curve (CBSE 2023)',

  // Ch 14 — Semiconductor Electronics
  'phy-sub-14-2': 'Energy bands, intrinsic vs n-type & p-type',
  'phy-sub-14-3': 'Depletion layer & V-I characteristics (CBSE 2024, 2021)',
  'phy-sub-14-4': 'Half-wave & full-wave rectifier (CBSE 2024, 2023, 5M)'
};

const toCleanChapter = (chapter) => {
  const subchapters = (chapter.subchapters || [])
    .filter((sub) => PHYSICS_D_IMPORTANT_TOPICS[sub.id])
    .map((sub) => ({
      ...sub,
      isImportant: true,
      examTag: PHYSICS_D_IMPORTANT_TOPICS[sub.id]
    }));

  return {
    ...chapter,
    subchapters,
    tag: `${subchapters.length} important topics • PYQ & repeated`
  };
};

export const CLEAN_PHYSICS_VOL1_CHAPTERS = PHYSICS_CHAPTERS.map(toCleanChapter);
export const CLEAN_PHYSICS_VOL2_CHAPTERS = PHYSICS_CHAPTERS_VOL2.map(toCleanChapter);

export const CLEAN_PHYSICS_CHAPTERS = [
  ...CLEAN_PHYSICS_VOL1_CHAPTERS,
  ...CLEAN_PHYSICS_VOL2_CHAPTERS
];

export const CLEAN_PHYSICS_SYLLABUS = {
  id: 'physics',
  name: 'Physics',
  code: '042',
  accentColor: '#5B7B9A',
  description: 'Important & repeated board questions only (PYQs 2015–2025, revision-note stars, sample paper)',
  volumes: [
    {
      id: 'phy-vol-1',
      title: 'NCERT Physics Volume 1',
      subtitle: 'Electrostatics, Current, Magnetism, EMI, AC & EM Waves (Ch 1–8 • Important only)',
      chapters: CLEAN_PHYSICS_VOL1_CHAPTERS
    },
    {
      id: 'phy-vol-2',
      title: 'NCERT Physics Volume 2',
      subtitle: 'Ray Optics, Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors (Ch 9–14 • Important only)',
      chapters: CLEAN_PHYSICS_VOL2_CHAPTERS
    }
  ]
};
