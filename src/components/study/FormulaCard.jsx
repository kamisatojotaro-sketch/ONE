import { useState } from 'react';
import { Sparkles, BookOpen, ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react';
import katex from 'katex';
import { FormattedLatex } from './LatexView';
import ChemicalReactionDisplay from './ChemicalReactionDisplay';
import { isTopicCompleted } from '../../utils/studyTopicTicks';
import { resolveBiologyFormulaMetadata } from '../../data/biologyFormulaVariables';

// Curated dictionary of specific formulas and their exact, relevant variables
const FORMULA_METADATA = {
  // Chemistry 1: Solutions
  'molarity': {
    title: 'Molarity (Molar Concentration)',
    display: 'Molarity (M) = <span class="math-fraction"><span class="num">n<sub>solute</sub></span><span class="den">V<sub>solution</sub> (in Litres)</span></span> = <span class="math-fraction"><span class="num">w<sub>2</sub> × 1000</span><span class="den">M<sub>2</sub> × V<sub>mL</sub></span></span>',
    variables: [
      { sym: 'M', desc: 'Molarity of solution (moles/L or M)' },
      { sym: 'n<sub>solute</sub>', desc: 'Moles of solute (w₂ / M₂)' },
      { sym: 'w<sub>2</sub>', desc: 'Mass of solute taken (in grams)' },
      { sym: 'M<sub>2</sub>', desc: 'Molar mass of solute (g/mol)' },
      { sym: 'V', desc: 'Total volume of solution (in Litres or mL)' }
    ]
  },
  'molality': {
    title: 'Molality (Mass Concentration)',
    display: 'Molality (m) = <span class="math-fraction"><span class="num">n<sub>solute</sub></span><span class="den">W<sub>solvent</sub> (in kg)</span></span> = <span class="math-fraction"><span class="num">w<sub>2</sub> × 1000</span><span class="den">M<sub>2</sub> × w<sub>1</sub> (in g)</span></span>',
    variables: [
      { sym: 'm', desc: 'Molality of solution (moles/kg — temperature independent!)' },
      { sym: 'w<sub>2</sub>', desc: 'Mass of solute dissolved (in grams)' },
      { sym: 'M<sub>2</sub>', desc: 'Molar mass of solute (g/mol)' },
      { sym: 'w<sub>1</sub>', desc: 'Mass of solvent in grams' }
    ]
  },
  'mole fraction': {
    title: 'Mole Fraction (x)',
    display: 'x<sub>A</sub> = <span class="math-fraction"><span class="num">n<sub>A</sub></span><span class="den">n<sub>A</sub> + n<sub>B</sub></span></span>, &nbsp;&nbsp; x<sub>A</sub> + x<sub>B</sub> = 1',
    variables: [
      { sym: 'x<sub>A</sub>', desc: 'Mole fraction of component A' },
      { sym: 'w<sub>A</sub>, M<sub>A</sub>', desc: 'Mass and molar mass of component A (w<sub>A</sub> / M<sub>A</sub>)' },
      { sym: 'w<sub>B</sub>, M<sub>B</sub>', desc: 'Mass and molar mass of component B (w<sub>B</sub> / M<sub>B</sub>)' }
    ]
  },
  'henry': {
    title: "Henry's Law Equation",
    display: 'p = K<sub>H</sub> · x',
    variables: [
      { sym: 'p', desc: 'Partial pressure of gas in vapour phase above liquid' },
      { sym: 'K<sub>H</sub>', desc: "Henry's Law constant (varies inversely with gas solubility; higher in hot water)" },
      { sym: 'x', desc: 'Mole fraction of gas dissolved in the liquid' }
    ]
  },
  'raoult': {
    title: "Raoult's Law for Volatile Binary Solutions",
    display: 'p<sub>total</sub> = p<sub>A</sub> + p<sub>B</sub> = p°<sub>A</sub> x<sub>A</sub> + p°<sub>B</sub> x<sub>B</sub>',
    variables: [
      { sym: 'p<sub>total</sub>', desc: 'Total vapour pressure exerted by the binary solution' },
      { sym: 'p°<sub>A</sub>, p°<sub>B</sub>', desc: 'Vapour pressures of pure volatile components A and B' },
      { sym: 'x<sub>A</sub>, x<sub>B</sub>', desc: 'Mole fractions of components A and B in liquid solution' }
    ]
  },
  'boiling': {
    title: 'Elevation of Boiling Point',
    display: 'ΔT<sub>b</sub> = i · K<sub>b</sub> · m = <span class="math-fraction"><span class="num">i · 1000 · K<sub>b</sub> · w<sub>2</sub></span><span class="den">M<sub>2</sub> · w<sub>1</sub></span></span>',
    variables: [
      { sym: 'ΔT<sub>b</sub>', desc: 'Elevation in boiling point (T<sub>b</sub> − T°<sub>b</sub> in Kelvin)' },
      { sym: 'K<sub>b</sub>', desc: 'Molal elevation constant / ebullioscopic constant (K·kg/mol)' },
      { sym: 'm', desc: 'Molality of solution' },
      { sym: 'i', desc: "Van 't Hoff factor (corrects for dissociation or association)" }
    ]
  },
  'freezing': {
    title: 'Depression of Freezing Point',
    display: 'ΔT<sub>f</sub> = i · K<sub>f</sub> · m = <span class="math-fraction"><span class="num">i · 1000 · K<sub>f</sub> · w<sub>2</sub></span><span class="den">M<sub>2</sub> · w<sub>1</sub></span></span>',
    variables: [
      { sym: 'ΔT<sub>f</sub>', desc: 'Depression in freezing point (T°<sub>f</sub> − T<sub>f</sub> in Kelvin)' },
      { sym: 'K<sub>f</sub>', desc: 'Molal depression constant / cryoscopic constant (K·kg/mol)' },
      { sym: 'w<sub>2</sub>', desc: 'Mass of solute dissolved' },
      { sym: 'w<sub>1</sub>', desc: 'Mass of solvent in grams' }
    ]
  },
  'osmotic': {
    title: 'Osmotic Pressure Equation',
    display: 'Π = i · C R T = <span class="math-fraction"><span class="num">i · w<sub>2</sub> R T</span><span class="den">M<sub>2</sub> · V</span></span>',
    variables: [
      { sym: 'Π', desc: 'Osmotic pressure (in atmospheres or bar)' },
      { sym: 'C', desc: 'Molar concentration (moles/L)' },
      { sym: 'R', desc: 'Universal gas constant (0.0821 L·atm/(mol·K))' },
      { sym: 'T', desc: 'Absolute temperature in Kelvin' }
    ]
  },
  'van': {
    title: "Van 't Hoff Factor & Degree of Dissociation/Association",
    display: 'i = <span class="math-fraction"><span class="num">Normal Molar Mass</span><span class="den">Abnormal Molar Mass</span></span> = 1 + (n − 1)α',
    variables: [
      { sym: 'i', desc: "Van 't Hoff factor (i > 1 for dissociation; i < 1 for association)" },
      { sym: 'α', desc: 'Degree of dissociation or association of the solute' },
      { sym: 'n', desc: 'Number of ions produced per formula unit upon complete dissociation' }
    ]
  },

  // Chemistry 2: Electrochemistry
  'nernst': {
    title: 'Nernst Equation (at 298 K)',
    display: 'E<sub>cell</sub> = E°<sub>cell</sub> − <span class="math-fraction"><span class="num">0.0591</span><span class="den">n</span></span> log <span class="math-fraction"><span class="num">[Anode oxidation products]</span><span class="den">[Cathode reduction reactants]</span></span>',
    variables: [
      { sym: 'E<sub>cell</sub>', desc: 'Cell potential / EMF under non-standard concentrations (V)' },
      { sym: 'E°<sub>cell</sub>', desc: 'Standard cell potential (E°<sub>cathode</sub> − E°<sub>anode</sub>) at 1 M, 298 K' },
      { sym: 'n', desc: 'Number of moles of electrons transferred in balanced redox reaction' },
      { sym: '0.0591', desc: 'Value of (2.303 · R · T / F) at 298.15 K' }
    ]
  },
  'gibbs': {
    title: 'Standard Gibbs Free Energy & Equilibrium Constant',
    display: 'ΔG° = −n F E°<sub>cell</sub> = −2.303 R T log K<sub>c</sub>',
    variables: [
      { sym: 'ΔG°', desc: 'Standard Gibbs free energy change (Joules/mol)' },
      { sym: 'F', desc: 'Faraday constant (charge of 1 mole electrons ≈ 96500 C/mol)' },
      { sym: 'K<sub>c</sub>', desc: 'Chemical equilibrium constant of the cell reaction' }
    ]
  },
  'kohlrausch': {
    title: "Kohlrausch's Law of Independent Ionic Migration",
    display: 'Λ°<sub>m</sub> = ν<sub>+</sub> λ°<sub>+</sub> + ν<sub>−</sub> λ°<sub>−</sub>',
    variables: [
      { sym: 'Λ°<sub>m</sub>', desc: 'Limiting molar conductivity of electrolyte at infinite dilution (S·cm²/mol)' },
      { sym: 'λ°<sub>+</sub>, λ°<sub>−</sub>', desc: 'Limiting ionic molar conductivities of individual cation and anion' },
      { sym: 'ν<sub>+</sub>, ν<sub>−</sub>', desc: 'Number of cations and anions produced per formula unit' }
    ]
  },
  'zit': {
    title: "Faraday's First Law of Electrolysis",
    display: 'w = z · I · t = <span class="math-fraction"><span class="num">M · I · t</span><span class="den">n · 96500</span></span>',
    variables: [
      { sym: 'w', desc: 'Mass of substance deposited at electrode (in grams)' },
      { sym: 'z', desc: 'Electrochemical equivalent (z = M / (n·F) in g/C)' },
      { sym: 'I', desc: 'Steady electric current in Amperes (A)' },
      { sym: 't', desc: 'Time of current passage strictly in SECONDS (s)' },
      { sym: 'M', desc: 'Molar mass of substance deposited (g/mol)' },
      { sym: 'n', desc: 'Valence electron count transferred in redox reaction' },
      { sym: '96500', desc: 'Faraday constant F (Coulombs per mole of electrons)' }
    ]
  },
  'faraday constant': {
    title: "Faraday Constant (F)",
    display: '1 F = N<sub>A</sub> · e ≈ 96487 ≈ 96500 C/mol',
    variables: [
      { sym: 'F', desc: 'Faraday constant = absolute charge of 1 mole electrons (C/mol)' },
      { sym: 'N<sub>A</sub>', desc: 'Avogadro’s number (6.022 × 10²³ mol⁻¹)' },
      { sym: 'e', desc: 'Elementary electron charge (1.602 × 10⁻¹⁹ C)' }
    ]
  },

  // Physics 1: Electrostatics
  'coulomb': {
    title: "Coulomb's Law (Electrostatic Force)",
    display: 'F = <span class="math-fraction"><span class="num">1</span><span class="den">4πε<sub>0</sub></span></span> · <span class="math-fraction"><span class="num">q<sub>1</sub> q<sub>2</sub></span><span class="den">r<sup>2</sup></span></span>',
    variables: [
      { sym: 'F', desc: 'Electrostatic force between two stationary point charges (Newtons)' },
      { sym: 'q<sub>1</sub>, q<sub>2</sub>', desc: 'Magnitudes of charges in Coulombs (C)' },
      { sym: 'r', desc: 'Distance of separation between charges (meters)' },
      { sym: 'ε<sub>0</sub>', desc: 'Permittivity of free space (8.854 × 10⁻¹² C²/(N·m²))' },
      { sym: 'k', desc: 'Coulomb constant = 1 / (4πε₀) ≈ 9 × 10⁹ N·m²/C²' }
    ]
  },
  'electric field': {
    title: 'Electric Field Intensity',
    display: 'E = <span class="math-fraction"><span class="num">F</span><span class="den">q<sub>0</sub></span></span> = <span class="math-fraction"><span class="num">1</span><span class="den">4πε<sub>0</sub></span></span> · <span class="math-fraction"><span class="num">q</span><span class="den">r<sup>2</sup></span></span>',
    variables: [
      { sym: 'E', desc: 'Electric field intensity (N/C or V/m)' },
      { sym: 'q<sub>0</sub>', desc: 'Vanishingly small positive test charge (C)' },
      { sym: 'q', desc: 'Source charge producing the field' }
    ]
  },
  'dipole': {
    title: 'Electric Dipole Moment & Fields',
    display: 'p = q · 2a, &nbsp;&nbsp; E<sub>axial</sub> ≈ <span class="math-fraction"><span class="num">2 k p</span><span class="den">r<sup>3</sup></span></span>, &nbsp;&nbsp; E<sub>equatorial</sub> ≈ <span class="math-fraction"><span class="num">k p</span><span class="den">r<sup>3</sup></span></span>',
    variables: [
      { sym: 'p', desc: 'Electric dipole moment (q · 2a, directed from −q to +q, C·m)' },
      { sym: 'E<sub>axial</sub>', desc: 'Field along dipole axis (twice equatorial field for r >> a)' },
      { sym: 'E<sub>equatorial</sub>', desc: 'Field on perpendicular bisector (opposite to p vector)' }
    ]
  },
  'gauss': {
    title: "Gauss's Theorem (Electric Flux)",
    display: 'Φ = ∮ E · dA = <span class="math-fraction"><span class="num">q<sub>enclosed</sub></span><span class="den">ε<sub>0</sub></span></span>',
    variables: [
      { sym: 'Φ', desc: 'Total electric flux passing through closed Gaussian surface (N·m²/C)' },
      { sym: 'q<sub>enclosed</sub>', desc: 'Net electric charge enclosed inside the surface' },
      { sym: 'ε<sub>0</sub>', desc: 'Permittivity of free space' }
    ]
  },
  'drift': {
    title: 'Drift Velocity & Electric Current Relation',
    display: 'I = n A e v<sub>d</sub>, &nbsp;&nbsp; v<sub>d</sub> = <span class="math-fraction"><span class="num">e E τ</span><span class="den">m</span></span>',
    variables: [
      { sym: 'I', desc: 'Steady electric current flowing through conductor (A)' },
      { sym: 'n', desc: 'Number density of free conduction electrons (m⁻³)' },
      { sym: 'A', desc: 'Cross-sectional area of conductor wire (m²)' },
      { sym: 'e', desc: 'Elementary electron charge (1.602 × 10⁻¹⁹ C)' },
      { sym: 'v<sub>d</sub>', desc: 'Average drift velocity acquired by electrons under field (m/s)' },
      { sym: 'τ', desc: 'Average relaxation time between consecutive electron collisions (s)' }
    ]
  },
  'wheatstone': {
    title: 'Wheatstone Bridge Balance Condition',
    display: '<span class="math-fraction"><span class="num">P</span><span class="den">Q</span></span> = <span class="math-fraction"><span class="num">R</span><span class="den">S</span></span> &nbsp;&nbsp; (when I<sub>g</sub> = 0)',
    variables: [
      { sym: 'P, Q, R', desc: 'Known bridge arm resistance values (Ω)' },
      { sym: 'S', desc: 'Unknown resistance to be determined (Ω)' },
      { sym: 'I<sub>g</sub>', desc: 'Current through central galvanometer branch (0 at balance)' }
    ]
  },
  'biot': {
    title: 'Biot-Savart Law',
    display: 'dB = <span class="math-fraction"><span class="num">μ<sub>0</sub></span><span class="den">4π</span></span> · <span class="math-fraction"><span class="num">I dl sinθ</span><span class="den">r<sup>2</sup></span></span>',
    variables: [
      { sym: 'dB', desc: 'Magnetic field contribution of current element (Tesla, T)' },
      { sym: 'μ<sub>0</sub>', desc: 'Permeability of free space (4π × 10⁻⁷ T·m/A)' },
      { sym: 'I dl', desc: 'Current carrying infinitesimal wire element' },
      { sym: 'θ', desc: 'Angle between current element vector dl and position vector r' }
    ]
  },
  'resonance': {
    title: 'Electrical Resonance in Series LCR Circuit',
    display: 'X<sub>L</sub> = X<sub>C</sub> &nbsp; ⟹ &nbsp; ω<sub>0</sub> = <span class="math-fraction"><span class="num">1</span><span class="den">√(L C)</span></span>, &nbsp;&nbsp; f<sub>0</sub> = <span class="math-fraction"><span class="num">1</span><span class="den">2π √(L C)</span></span>',
    variables: [
      { sym: 'ω<sub>0</sub>', desc: 'Resonant angular frequency (rad/s) where Z = R (minimum impedance)' },
      { sym: 'L', desc: 'Inductance of inductor (Henrys, H)' },
      { sym: 'C', desc: 'Capacitance of capacitor (Farads, F)' },
      { sym: 'X<sub>L</sub>, X<sub>C</sub>', desc: 'Inductive and capacitive reactances that cancel at resonance' }
    ]
  },
  'rms': {
    title: 'RMS and Mean Values of Alternating Current',
    display: 'I<sub>rms</sub> = <span class="math-fraction"><span class="num">I<sub>0</sub></span><span class="den">√2</span></span> ≈ 0.707 I<sub>0</sub>, &nbsp;&nbsp; I<sub>mean</sub> = <span class="math-fraction"><span class="num">2 I<sub>0</sub></span><span class="den">π</span></span> ≈ 0.637 I<sub>0</sub>',
    variables: [
      { sym: 'I<sub>rms</sub>', desc: 'Root-mean-square effective current producing equivalent DC heating' },
      { sym: 'I<sub>0</sub>', desc: 'Peak amplitude of sinusoidal alternating current' },
      { sym: 'I<sub>mean</sub>', desc: 'Mean current value integrated over half a cycle' }
    ]
  },
  'faraday': {
    title: "Faraday's Law of Induction & Lenz's Law",
    display: 'ε = −N <span class="math-fraction"><span class="num">dΦ<sub>B</sub></span><span class="den">dt</span></span>, &nbsp;&nbsp; q = <span class="math-fraction"><span class="num">N · ΔΦ<sub>B</sub></span><span class="den">R</span></span>',
    variables: [
      { sym: 'ε', desc: 'Induced electromotive force (EMF) across circuit ends (Volts, V)' },
      { sym: 'N', desc: 'Number of turns in the coil' },
      { sym: 'Φ<sub>B</sub>', desc: 'Magnetic flux linked with coil (Φ = B · A · cosθ in Weber, Wb)' },
      { sym: 'dΦ<sub>B</sub> / dt', desc: 'Time rate of change of magnetic flux' },
      { sym: '− (negative sign)', desc: 'Lenz’s law: Induced EMF opposes the flux change causing it' },
      { sym: 'q', desc: 'Total induced electric charge (Coulombs) — INDEPENDENT of time and speed!' },
      { sym: 'R', desc: 'Total electrical resistance of closed circuit (Ω)' }
    ]
  },
  'dφ': {
    title: "Faraday's Law of Electromagnetic Induction",
    display: 'ε = −N <span class="math-fraction"><span class="num">dΦ<sub>B</sub></span><span class="den">dt</span></span>, &nbsp;&nbsp; I = <span class="math-fraction"><span class="num">ε</span><span class="den">R</span></span>',
    variables: [
      { sym: 'ε', desc: 'Induced EMF in Volts (V)' },
      { sym: 'N', desc: 'Number of turns in coil' },
      { sym: 'dΦ / dt', desc: 'Rate of change of magnetic flux (Wb/s)' },
      { sym: 'I', desc: 'Induced electric current in closed loop of resistance R' }
    ]
  },
  'magnetic flux': {
    title: 'Magnetic Flux (Φ)',
    display: 'Φ = B · A · cos θ = B · A',
    variables: [
      { sym: 'Φ', desc: 'Magnetic flux passing through coil surface (Weber, Wb or T·m²)' },
      { sym: 'B', desc: 'Uniform magnetic field strength (Tesla, T)' },
      { sym: 'A', desc: 'Surface area enclosed by coil loop (m²)' },
      { sym: 'θ', desc: 'Angle between magnetic field B and normal area vector A' }
    ]
  },
  'independent of time': {
    title: "Induced Charge (Time-Independent)",
    display: 'q = <span class="math-fraction"><span class="num">N · ΔΦ<sub>B</sub></span><span class="den">R</span></span>',
    variables: [
      { sym: 'q', desc: 'Total induced electric charge in Coulombs (C)' },
      { sym: 'ΔΦ<sub>B</sub>', desc: 'Net change in magnetic flux through coil (Wb)' },
      { sym: 'R', desc: 'Total circuit resistance (Ω)' },
      { sym: 'Golden Rule', desc: 'Total charge q is strictly independent of time and magnet velocity!' }
    ]
  }
};

// Helper to clean malformed LaTeX escapes (e.g., literal tabs from \text, \u000bec from \vec)
function cleanLatexMath(math) {
  if (!math) return '';
  return math
    .replace(/\u000bec/g, '\\vec')
    .replace(/[\t\s]ext\{/g, '\\text{')
    .replace(/(^|[^\\])text\{/g, '$1\\text{')
    .replace(/(^|[^\\a-zA-Z])ext\{/g, '$1\\text{');
}

// Universal formatter that converts LaTeX expressions, removes markdown asterisks, and renders typographic math
export function formatMathString(str) {
  if (!str) return '';

  let out = String(str);
  const katexTokens = [];

  // 1. Extract KaTeX block math $$...$$ and inline math $...$ into placeholders first
  //    so HTML generated by KaTeX never blocks or gets mangled by subscript formatting.
  out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, math) => {
    let html;
    try {
      const cleaned = cleanLatexMath(math.trim());
      html = `<span class="katex-render block my-2 text-center overflow-x-auto py-1 scrollbar-none">${katex.renderToString(cleaned, { displayMode: true, throwOnError: false, output: 'htmlAndMathml' })}</span>`;
    } catch {
      html = math;
    }
    const token = `\uE000MATH${katexTokens.length}\uE001`;
    katexTokens.push(html);
    return token;
  });

  out = out.replace(/\$([^\$\n]+?)\$/g, (_, math) => {
    let html;
    try {
      const cleaned = cleanLatexMath(math.trim());
      html = `<span class="katex-render inline-block align-middle px-0.5">${katex.renderToString(cleaned, { displayMode: false, throwOnError: false, output: 'htmlAndMathml' })}</span>`;
    } catch {
      html = math;
    }
    const token = `\uE000MATH${katexTokens.length}\uE001`;
    katexTokens.push(html);
    return token;
  });

  // 2. Remove markdown bold asterisks and render clean bold text
  out = out.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[var(--text-primary)]">$1</strong>');

  // 3. Process ONLY plain-text segments outside HTML tags and KaTeX placeholders
  out = out
    .split(/(<\/?(?:strong|em|b|i|u|sub|sup|span|div|p|br|code|small|mark|ul|ol|li|a|table|thead|tbody|tr|th|td|h[1-6])\b[^>]*>|\uE000MATH\d+\uE001)/gi)
    .map((part) => {
      if (
        !part ||
        /^<\/?(?:strong|em|b|i|u|sub|sup|span|div|p|br|code|small|mark|ul|ol|li|a|table|thead|tbody|tr|th|td|h[1-6])\b/i.test(part) ||
        part.startsWith('\uE000MATH')
      ) {
        return part;
      }
      return part
        .replace(/\\text\{\s*([^}]*)\s*\}/g, '$1')
        .replace(/->\[([^\]]+)\]/g, ' <span class="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--accent-primary)] px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] mx-1">[$1] ⟶</span> ')
        .replace(/⟶|-->|->/g, ' <span class="font-bold text-[var(--accent-primary)] px-1">⟶</span> ')
        .replace(/⇌|<=>/g, ' <span class="font-bold text-amber-500 px-1">⇌</span> ')
        .replace(/↑/g, '<sup>↑</sup>')
        .replace(/↓/g, '<sub>↓</sub>')
        .replace(/\u20d7/g, '')
        .replace(/([A-Za-z0-9α-ωΑ-ΩΦΔΛπμεσρλντχδ°)\]]+)_\{([^}]+)\}/g, '$1<sub>$2</sub>')
        .replace(/([A-Za-z0-9α-ωΑ-ΩΦΔΛπμεσρλντχδ°)\]]+)_\(([^)]+)\)/g, '$1<sub>$2</sub>')
        .replace(/([A-Za-z0-9α-ωΑ-ΩΦΔΛπμεσρλντχδ°)\]]+)_([A-Za-z0-9α-ωΑ-Ω°+−]+)/g, (match, base, sub) => {
          if (/^[a-z]{3,}$/.test(base) && /^[a-z0-9]{3,}$/.test(sub)) return match;
          if (/^(?:MLL|SQP|CBSE)_/i.test(match)) return match;
          return `${base}<sub>${sub}</sub>`;
        })
        .replace(/([A-Za-z0-9)\]]+)\^\{([^}]+)\}/g, '$1<sup>$2</sup>')
        .replace(/([A-Za-z0-9)\]]+)\^\(([^)]+)\)/g, '$1<sup>$2</sup>')
        .replace(/\b(amp|tet|[A-Za-z0-9])\^([A-Za-z0-9+−\-]+)\b/g, '$1<sup>$2</sup>')
        .replace(/\br\^2\b|\br²\b/g, 'r<sup>2</sup>')
        .replace(/\br\^3\b|\br³\b/g, 'r<sup>3</sup>')
        .replace(/\bx\^2\b|\bx²\b/g, 'x<sup>2</sup>')
        .replace(/\bx\^3\b|\bx³\b/g, 'x<sup>3</sup>')
        .replace(/\bV\^2\b|\bV²\b/g, 'V<sup>2</sup>')
        .replace(/\bI\^2\b|\bI²\b/g, 'I<sup>2</sup>')
        .replace(/\b10\^9\b|\b10⁹\b/g, '10<sup>9</sup>')
        .replace(/\b10\^-7\b|\b10⁻⁷\b/g, '10<sup>−7</sup>')
        .replace(/\b10\^-12\b|\b10⁻¹²\b/g, '10<sup>−12</sup>')
        .replace(/\b3 × 10\^8\b|\b3 × 10⁸\b/g, '3 × 10<sup>8</sup>');
    })
    .join('');

  // 4. Restore rendered KaTeX math
  out = out.replace(/\uE000MATH(\d+)\uE001/g, (_, idx) => katexTokens[Number(idx)] ?? '');

  return out;
}

const SUBSCRIPT_DIGITS = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  'n': 'ₙ',
};

function normalizeChemicalReactionString(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/\\text\{\s*([^}]*)\s*\}/g, ' $1')
    .replace(/\\Delta/g, 'Heat')
    .replace(/\\implies/g, '  ──►  ')
    .replace(/\^+/g, '⁺')
    .replace(/->\[([^\]]+)\]/g, (_, reagent) => `  ──(${reagent.trim()})──►  `)
    .replace(/[ \t]*->[ \t]*/g, '  ──►  ')
    .replace(/_([0-9n]+)/g, (_, digits) =>
      digits
        .split('')
        .map((d) => SUBSCRIPT_DIGITS[d] || d)
        .join('')
    )
    .replace(/[ \t]{3,}/g, '  ')
    .trim();
}

// Find curated metadata for a formula or create clean default
function resolveFormulaMetadata(formulaStr) {
  if (formulaStr && typeof formulaStr === 'object') {
    if (formulaStr.reaction) {
      return {
        title: formulaStr.name || formulaStr.title || 'Chemical Reaction',
        reactionEquation: normalizeChemicalReactionString(formulaStr.reaction),
        display: null,
        description: formulaStr.description ? formatMathString(formulaStr.description) : null,
        variables: Array.isArray(formulaStr.variables) ? formulaStr.variables : []
      };
    }

    let rawEquation = String(formulaStr.formula || formulaStr.math || formulaStr.title || formulaStr.name || '');
    const isReactionLike =
      rawEquation.includes('──►') ||
      rawEquation.includes('──(') ||
      rawEquation.includes('->[') ||
      (rawEquation.includes('->') && !rawEquation.includes('\\frac') && !rawEquation.includes('\\log'));

    if (isReactionLike) {
      return {
        title: formulaStr.name || formulaStr.title || 'Chemical Reaction',
        reactionEquation: normalizeChemicalReactionString(rawEquation),
        display: null,
        description: formulaStr.description ? formatMathString(formulaStr.description) : null,
        variables: Array.isArray(formulaStr.variables) ? formulaStr.variables : []
      };
    }

    if (rawEquation.includes('\\') && !rawEquation.includes('$')) {
      rawEquation = `$${rawEquation}$`;
    }
    return {
      title: formulaStr.name || formulaStr.title || 'Formula Relation',
      display: formatMathString(rawEquation),
      description: formulaStr.description ? formatMathString(formulaStr.description) : null,
      variables: Array.isArray(formulaStr.variables) ? formulaStr.variables : []
    };
  }

  const safeStr = typeof formulaStr === 'string' ? formulaStr : String(formulaStr || '');
  const lower = safeStr.toLowerCase();

  const bioMeta = resolveBiologyFormulaMetadata(safeStr);
  if (bioMeta) {
    return {
      title: bioMeta.title,
      display: formatMathString(safeStr),
      variables: bioMeta.variables
    };
  }

  for (const [key, meta] of Object.entries(FORMULA_METADATA)) {
    const matched =
      key === 'rms'
        ? /(?:^|[^a-z])rms(?![a-z])/i.test(lower)
        : key === 'drift'
        ? lower.includes('drift') && !/gene flow|genetic drift/i.test(lower)
        : lower.includes(key);
    if (matched) {
      return meta;
    }
  }

  // Fallback: clean formatting with no hallucinated glossary
  return {
    title: 'Formula Relation',
    display: formatMathString(safeStr),
    variables: []
  };
}

export default function FormulaCard({
  formulaList,
  derivations,
  defaultMinimized = false,
  sectionId = null,
  completedSections = [],
  onToggleTopic = null,
  onToggleTopicGroup = null,
  allSectionTopicIds = []
}) {
  const [isMinimized, setIsMinimized] = useState(defaultMinimized);
  if (!formulaList || formulaList.length === 0) return null;

  const formulaTopicIds = sectionId
    ? formulaList.map((_, idx) => `${sectionId}::eq-${idx}`)
    : [];
  const completedCount = sectionId
    ? formulaTopicIds.filter((tId) => isTopicCompleted(tId, sectionId, completedSections)).length
    : 0;
  const allFormulasDone = sectionId && formulaTopicIds.length > 0 && completedCount === formulaTopicIds.length;

  return (
    <div data-pdf-unwrap="true" className="rounded-2xl sm:rounded-3xl border border-[var(--border-default)] bg-[var(--bg-elevated)]/65 p-3.5 sm:p-6 md:p-7 space-y-3.5 sm:space-y-5 transition-all">
      {/* Pinterest-inspired Editorial Header (Collapsible Dropdown + Group Tick) */}
      <div
        data-pdf-section-header="true"
        className={`flex items-center justify-between gap-2 ${
          !isMinimized ? 'border-b border-[var(--border-subtle)] pb-3 sm:pb-4' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => setIsMinimized((prev) => !prev)}
          className="text-left flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 cursor-pointer group"
          aria-expanded={!isMinimized}
        >
          <div data-no-print="true" className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[var(--text-accent)]/15 border border-[var(--text-accent)]/30 flex items-center justify-center text-[var(--text-accent)] shrink-0">
            <Sparkles size={15} />
          </div>
          <div className="min-w-0 flex-1">
            <h5 className="font-serif text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
              Core Formulas &amp; Variable Meanings ({formulaList.length})
            </h5>
            <span data-no-print="true" className="text-[11px] sm:text-xs font-cursive text-[var(--text-muted)] block">
              key mathematical relations with variable definitions
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0" data-no-print="true">
          {sectionId && onToggleTopicGroup && (
            <button
              type="button"
              onClick={() => onToggleTopicGroup(formulaTopicIds, sectionId, allSectionTopicIds)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] sm:text-[11px] font-mono font-bold transition-all cursor-pointer ${
                allFormulasDone
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)] shadow-2xs'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border-[var(--border-default)] hover:border-[var(--accent-primary)]'
              }`}
              title={allFormulasDone ? 'Untick all formulas in this card' : 'Tick all formulas in this card completed'}
            >
              {allFormulasDone ? <CheckCircle2 size={13} /> : <Circle size={13} />}
              <span>{completedCount}/{formulaList.length}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] hover:bg-[var(--accent-primary)]/15 border border-[var(--border-default)] text-[10px] sm:text-[11px] font-mono font-bold text-[var(--accent-primary)] shrink-0 transition-colors cursor-pointer"
          >
            <span>{isMinimized ? 'Expand' : 'Minimize'}</span>
            {isMinimized ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
          </button>
        </div>
      </div>

      {/* Aesthetic Formula Cards */}
      <div data-print-expand="true" className={`${isMinimized ? 'hidden' : 'block'} space-y-3 sm:space-y-4`}>
        {formulaList.map((formula, idx) => {
          const meta = resolveFormulaMetadata(formula);
          const topicId = sectionId ? `${sectionId}::eq-${idx}` : null;
          const isEqDone = topicId ? isTopicCompleted(topicId, sectionId, completedSections) : false;

          return (
            <div
              key={idx}
              data-pdf-keep="true"
              data-pdf-card="true"
              className={`p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border shadow-xs space-y-3 sm:space-y-4 transition-all ${
                isEqDone
                  ? 'border-[var(--accent-primary)] shadow-sm'
                  : 'border-[var(--border-default)] hover:border-[var(--accent-primary)]/50'
              }`}
            >
              {/* Equation Title Tag + Individual Topic Completion Tick */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] sm:text-xs font-mono font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[var(--bg-elevated)] text-[var(--accent-primary)] border border-[var(--border-subtle)] truncate"
                  dangerouslySetInnerHTML={{ __html: formatMathString(meta.title) }}
                />
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] sm:text-[11px] font-mono text-[var(--text-muted)]">
                    Eq {idx + 1}
                  </span>
                  {topicId && onToggleTopic && (
                    <button
                      type="button"
                      data-no-print="true"
                      onClick={() => onToggleTopic(topicId, sectionId, allSectionTopicIds)}
                      className={`p-1 rounded-full transition-all cursor-pointer flex items-center justify-center ${
                        isEqDone
                          ? 'bg-[var(--accent-primary)] text-white shadow-2xs scale-105'
                          : 'border border-[var(--border-default)] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
                      }`}
                      title={isEqDone ? `Mark Eq ${idx + 1} incomplete` : `Mark Eq ${idx + 1} completed`}
                    >
                      {isEqDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    </button>
                  )}
                </div>
              </div>

              {/* Big, Clean Mathematical Typography or Chemical Reaction Structural Display */}
              {meta.reactionEquation ? (
                <div className="py-3 px-3 sm:px-4 rounded-xl bg-[var(--bg-base)]/60 border border-[var(--border-subtle)] overflow-x-auto scrollbar-none touch-pan-x flex justify-center">
                  <ChemicalReactionDisplay formula={meta.reactionEquation} />
                </div>
              ) : (
                <div className="py-2 px-2.5 sm:px-3 rounded-xl bg-[var(--bg-base)]/60 border border-[var(--border-subtle)] overflow-x-auto scrollbar-none touch-pan-x">
                  <div
                    className="font-serif text-sm sm:text-lg md:text-xl font-bold tracking-wide text-[var(--text-primary)] text-center py-1 sm:py-2 min-w-min"
                    dangerouslySetInnerHTML={{ __html: meta.display }}
                  />
                </div>
              )}

              {meta.description && (
                <div
                  className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-3 border-l-2 border-[var(--accent-primary)]/40"
                  dangerouslySetInnerHTML={{ __html: formatMathString(meta.description) }}
                />
              )}

              {/* Curated, Accurate Variable Breakdown (Only actual variables from this formula!) */}
              {meta.variables && meta.variables.length > 0 && (
                <div className="pt-2.5 sm:pt-3 border-t border-[var(--border-subtle)] space-y-1.5 sm:space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-bold block">
                    Where:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 sm:gap-2">
                    {meta.variables.map((v, vIdx) => (
                      <div
                        key={vIdx}
                        className="flex items-start gap-2 p-1.5 sm:p-2 rounded-xl bg-[var(--bg-elevated)]/60 border border-[var(--border-subtle)] text-xs"
                      >
                        <span
                          className="font-serif font-bold text-[var(--text-primary)] px-1.5 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-default)] shrink-0 font-mono text-[11px] sm:text-xs"
                          dangerouslySetInnerHTML={{ __html: formatMathString(v.sym) }}
                        />
                        <span
                          className="text-[var(--accent-primary)] font-bold text-xs shrink-0 self-center"
                          aria-hidden="true"
                        >
                          →
                        </span>
                        <span
                          className="font-sans text-[var(--text-secondary)] text-[11px] sm:text-xs leading-snug self-center"
                          dangerouslySetInnerHTML={{ __html: formatMathString(v.desc) }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mathematical Proof / Derivations Card if present */}
      {derivations && (
        <div data-pdf-keep="true" data-pdf-card="true" className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent-primary)] uppercase tracking-wider">
            <BookOpen size={14} />
            <span>Derivation Steps & Mathematical Notes</span>
          </div>
          {derivations.includes('$') || derivations.includes('\\') ? (
            <div className="font-sans text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap pl-3 border-l-2 border-[var(--accent-primary)] break-words">
              <FormattedLatex content={derivations} />
            </div>
          ) : (
            <div
              className="font-sans text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap pl-3 border-l-2 border-[var(--accent-primary)] break-words"
              dangerouslySetInnerHTML={{ __html: formatMathString(derivations) }}
            />
          )}
        </div>
      )}
    </div>
  );
}
