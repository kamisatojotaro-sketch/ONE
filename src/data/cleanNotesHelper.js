// Pure helper for building D-Version (Clean UI) structured sections across
// Psychology, Biology, Standard Mathematics, Applied Mathematics, and English Core.

import { STRUCTURED_NOTES_DATA } from './structuredNotesData.js';

export function parseSectionExplanationToStructured(section = {}) {
  const definitions = [];
  const keyPoints = [];
  const rawLines = String(section.explanation || '')
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  rawLines.forEach((line) => {
    const cleanLine = line.replace(/^[•\-*]\s*/, '').trim();
    const colonMatch = cleanLine.match(/^([A-Za-z0-9\s()·\-]{3,35}):\s+(.+)$/);
    const defMatch = cleanLine.match(/^([A-Za-z0-9\s()·\-]{3,35})\s+(is defined as|refers to|is the)\s+(.+)$/i);

    if (colonMatch && colonMatch[2].length > 25) {
      definitions.push({
        term: colonMatch[1].trim(),
        definition: colonMatch[2].trim()
      });
    } else if (defMatch && defMatch[3].length > 20) {
      definitions.push({
        term: defMatch[1].trim(),
        definition: `${defMatch[2]} ${defMatch[3].trim()}`
      });
    } else {
      const sentences = cleanLine
        .split(/(?<=[.!?])\s+(?=[A-Z0-9•])/)
        .filter((s) => s.trim().length > 10);
      sentences.forEach((s) => keyPoints.push(s.trim()));
    }
  });

  return { definitions, keyPoints, comparisonTables: [], qaPairs: [] };
}

export function pyqToQaPair(pyq, idx = 0) {
  const cleanedLines = String(pyq.solution || '')
    .split(/\n+/)
    .map((l) => l.replace(/^\s*(?:•|-|\*|\d+\.\s*)/, '').trim())
    .filter((l) => l.length > 0 && !/:$/.test(l));

  return {
    number: `Q${idx + 1}`,
    badge: pyq.year || 'CBSE Past Paper',
    question: pyq.question,
    answer: cleanedLines.join('\n')
  };
}

export function enrichSectionWithQa(section, subId, extraQaPairs = []) {
  const base =
    section.structuredData ||
    STRUCTURED_NOTES_DATA[section.id] ||
    STRUCTURED_NOTES_DATA[subId] ||
    parseSectionExplanationToStructured(section);

  const existingQa = Array.isArray(base.qaPairs) ? base.qaPairs : [];
  const mergedQa = [...existingQa, ...extraQaPairs].map((qa, idx) => ({
    ...qa,
    number: qa.number || `Q${idx + 1}`
  }));

  const hasQa = mergedQa.length > 0;
  const trimmedDefs = (base.definitions || []).slice(0, hasQa ? 3 : 5);
  const trimmedKeyPoints = (base.keyPoints || []).slice(0, hasQa ? 4 : 6);

  return {
    ...section,
    textbookRef: null,
    structuredData: {
      ...(base.examBlueprintBadge ? { examBlueprintBadge: base.examBlueprintBadge } : {}),
      ...(base.visualDiagrams ? { visualDiagrams: base.visualDiagrams } : {}),
      definitions: trimmedDefs,
      keyPoints: trimmedKeyPoints,
      comparisonTables: base.comparisonTables || [],
      qaPairs: mergedQa
    }
  };
}
