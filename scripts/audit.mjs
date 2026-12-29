import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import {
  ANCHOR_FILES,
  CH1_QUOTES,
  CH1_THINKING,
  CH1_TIPS,
  FAILURE_CASES,
  HARNESS_PILLARS_TABLE,
  ORCHESTRATION_SCENARIO_CASES,
  ORCHESTRATION_TABLE,
  REACT_TRACE_LOG,
  RL_MAPPING_TABLE,
  UPDATE_TIERS_TABLE,
} from '../src/data/ch1Data.js';
import { API_ROLES_TABLE, CH2_TIPS, COMPRESSION_TABLE, CONTEXT_LAYERS_TABLE } from '../src/data/ch2Data.js';
import { CH3_TIPS, FS_VS_VECTOR_TABLE, MEMORY_FORMS_TABLE, RETRIEVAL_COMPARE_TABLE, RRF_DOCS, calcRrfScore } from '../src/data/ch3Data.js';
import { CH4_TIPS, MCP_PRIMITIVES_TABLE, PERMISSION_LEVELS_TABLE, TOOL_CATEGORIES_TABLE, TOOL_FORMS_TABLE } from '../src/data/ch4Data.js';
import { API_VS_CODE_TABLE, CH5_TIPS, EDIT_MODES_TABLE, META_CAPABILITIES_TABLE } from '../src/data/ch5Data.js';
import { CH6_TIPS, EMBODIED_LAYERS_TABLE, SYNC_VS_ASYNC_TABLE, VOICE_PARADIGMS_TABLE } from '../src/data/ch6Data.js';
import { ABLATION_TABLE, CH7_TIPS, JUDGE_BIASES_TABLE, TRACE_FIELDS_TABLE, calcPassAtKApprox, calcPassPowK } from '../src/data/ch7Data.js';
import { CH8_TIPS, CREDIT_TABLE, SFT_VS_RL_TABLE, TRAINING_STAGES_TABLE } from '../src/data/ch8Data.js';
import { CH9_TIPS, EVOLUTION_LEVELS_TABLE, LESSON_ROUTING_CASES, SLEEP_PHASES_TABLE } from '../src/data/ch9Data.js';
import { CH10_TIPS, CTX_SHARE_TABLE, FINALE_BLUEPRINTS, SIX_FAILURES_TABLE, TOPOLOGIES_TABLE } from '../src/data/ch10Data.js';
import { GLOSSARY_TERMS } from '../src/data/glossary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walk(srcDir);
let errors = 0;
let checkedLatex = 0;

function fail(msg) {
  console.error('✗', msg);
  errors += 1;
}

for (const file of files) {
  const rel = path.relative(rootDir, file);
  const content = fs.readFileSync(file, 'utf8');

  // Gate 1: forbid legacy .math-formula and <details className="math-deep-dive">
  if (/math-formula/.test(content)) fail(`${rel}: found legacy .math-formula`);
  if (/<details[^>]*math-deep-dive/.test(content)) fail(`${rel}: found legacy <details className="math-deep-dive">`);

  // Gate 2: forbid legacy FormulaBridge props (fromLabel/toLabel/reason/tone)
  const bridgeRe = /<FormulaBridge\b[\s\S]*?>/g;
  let bm;
  while ((bm = bridgeRe.exec(content)) !== null) {
    const badProp = bm[0].match(/\b(fromLabel|toLabel|reason|tone)\s*=/);
    if (badProp) {
      const ln = content.slice(0, bm.index).split('\n').length;
      fail(`${rel}:${ln}: <FormulaBridge> uses forbidden legacy prop "${badProp[1]}="`);
    }
  }

  // Gate 3: forbid legacy FormulaDetailFold label= prop (must use title=)
  const foldRe = /<FormulaDetailFold\b[\s\S]*?>/g;
  let fm;
  while ((fm = foldRe.exec(content)) !== null) {
    if (/\blabel\s*=/.test(fm[0])) {
      const ln = content.slice(0, fm.index).split('\n').length;
      fail(`${rel}:${ln}: <FormulaDetailFold> uses forbidden prop "label=" (use title=)`);
    }
  }

  // Gate 4: forbid bare <> Fragment inside .map(...) callback
  const mapFragRe = /\.map\s*\(\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*(?:\(\s*<>|<>|\{[\s\S]{0,400}?return\s*\(?\s*<>)/g;
  let mm;
  while ((mm = mapFragRe.exec(content)) !== null) {
    const ln = content.slice(0, mm.index).split('\n').length;
    fail(`${rel}:${ln}: bare <> Fragment inside .map() callback`);
  }

  // Gate 5: forbid raw LaTeX source leakage outside String.raw`...`
  const stripped = content.replace(/String\.raw`[\s\S]*?`/g, (s) => s.replace(/[^\n]/g, ' '));
  const leakRe = /_\{\x27|\\frac\{|\\mathrm\{/g;
  let lm;
  while ((lm = leakRe.exec(stripped)) !== null) {
    const ln = stripped.slice(0, lm.index).split('\n').length;
    fail(`${rel}:${ln}: possible raw LaTeX leakage "${lm[0]}" outside String.raw`);
  }

  // Gate 6a: verify String.raw`...` single-backslash commands + KaTeX parse
  const rawRe = /String\.raw`([\s\S]*?)`/g;
  let m;
  while ((m = rawRe.exec(content)) !== null) {
    const expr = m[1];
    const badDouble = expr.match(/\\\\(text|frac|dfrac|mathrm|operatorname|max|min|le|ge|approx|times|cdot|left|right|begin|end|sum|prod|sqrt|alpha|beta|pi|Delta|;)/);
    if (badDouble) {
      fail(`${rel}: accidental double backslash command "${badDouble[0]}" in String.raw`);
    }
    try {
      katex.renderToString(expr, { displayMode: true, throwOnError: true, strict: 'ignore' });
      checkedLatex += 1;
    } catch (err) {
      fail(`${rel}: KaTeX parse error in "${expr}" -> ${err.message}`);
    }
  }

  // Gate 6b: forbid wide single-line display KaTeX (>45 chars without aligned/cases/array)
  const texRe = /\btex=\{\s*String\.raw`([\s\S]*?)`\s*\}/g;
  let tm;
  while ((tm = texRe.exec(content)) !== null) {
    const expr = tm[1];
    const cleanLen = expr.replace(/\s+/g, '').length;
    if (cleanLen > 45 && !/\\begin\{(aligned|cases|array)\}/.test(expr)) {
      const ln = content.slice(0, tm.index).split('\n').length;
      fail(`${rel}:${ln}: wide single-line display KaTeX (${cleanLen} chars): ${expr.trim().slice(0, 60)}`);
    }
  }
}

// Chapter 1 handbook structure integrity checks
const checks = [
  ['Anchor directory has 4 real files', ANCHOR_FILES.length === 4, String(ANCHOR_FILES.length)],
  ['Glossary has >= 42 terms', GLOSSARY_TERMS.length >= 42, String(GLOSSARY_TERMS.length)],
  ['Ch1 RL mapping table has 3 core rows', RL_MAPPING_TABLE.length === 3, String(RL_MAPPING_TABLE.length)],
  ['Ch1 ReAct log has 4 concise beats', REACT_TRACE_LOG.length === 4, String(REACT_TRACE_LOG.length)],
  ['Ch1 Update tiers table has 3 rows', UPDATE_TIERS_TABLE.length === 3, String(UPDATE_TIERS_TABLE.length)],
  ['Ch1 Harness pillars table has 5 rows', HARNESS_PILLARS_TABLE.length === 5, String(HARNESS_PILLARS_TABLE.length)],
  ['Ch1 Failure cases cover 3 incidents', FAILURE_CASES.length === 3, String(FAILURE_CASES.length)],
  ['Ch1 Orchestration table has 8 modes', ORCHESTRATION_TABLE.length === 8, String(ORCHESTRATION_TABLE.length)],
  ['Ch1 Every orchestration mode has a concrete example', ORCHESTRATION_TABLE.every((m) => m.example?.title && m.example?.prompt && Array.isArray(m.example?.flow) && m.example.flow.length >= 3 && m.example?.why), String(ORCHESTRATION_TABLE.filter((m) => m.example?.flow?.length >= 3).length)],
  ['Ch1 Scenario cases cover strict/refine/explore with prompts', ['strict', 'refine', 'explore'].every((k) => ORCHESTRATION_SCENARIO_CASES[k]?.title && ORCHESTRATION_SCENARIO_CASES[k]?.basePrompt && ORCHESTRATION_SCENARIO_CASES[k]?.why), String(Object.keys(ORCHESTRATION_SCENARIO_CASES).length)],
  ['Ch1 Tips cover 4 practical takeaways', CH1_TIPS.length === 4, String(CH1_TIPS.length)],
  ['Ch1 Quotes & thinking question present', CH1_QUOTES.length === 3 && Boolean(CH1_THINKING?.answer), `${CH1_QUOTES.length} quotes`],
  ['Ch2 Tables & 4 tips complete', API_ROLES_TABLE.length === 4 && CONTEXT_LAYERS_TABLE.length === 3 && COMPRESSION_TABLE.length === 3 && CH2_TIPS.length === 4, `${CH2_TIPS.length} tips`],
  ['Ch3 Tables, RRF docs & 4 tips complete', MEMORY_FORMS_TABLE.length === 4 && RETRIEVAL_COMPARE_TABLE.length === 3 && FS_VS_VECTOR_TABLE.length === 4 && RRF_DOCS.length === 4 && CH3_TIPS.length === 4, `${RRF_DOCS.length} docs`],
  ['Ch3 RRF(1,3,60) exact > RRF(3,4,60)', calcRrfScore(1, 3, 60) > calcRrfScore(3, 4, 60) && Math.abs(calcRrfScore(1, 3, 60) - (1 / 61 + 1 / 63)) < 1e-9, calcRrfScore(1, 3, 60).toFixed(5)],
  ['Ch4 Tables & 4 tips complete', TOOL_CATEGORIES_TABLE.length === 3 && TOOL_FORMS_TABLE.length === 3 && MCP_PRIMITIVES_TABLE.length === 3 && PERMISSION_LEVELS_TABLE.length === 4 && CH4_TIPS.length === 4, `${CH4_TIPS.length} tips`],
  ['Ch5 Tables & 4 tips complete', API_VS_CODE_TABLE.length === 4 && EDIT_MODES_TABLE.length === 3 && META_CAPABILITIES_TABLE.length === 6 && CH5_TIPS.length === 4, `${META_CAPABILITIES_TABLE.length} caps`],
  ['Ch6 Tables & 4 tips complete', SYNC_VS_ASYNC_TABLE.length === 4 && VOICE_PARADIGMS_TABLE.length === 3 && EMBODIED_LAYERS_TABLE.length === 3 && CH6_TIPS.length === 4, `${CH6_TIPS.length} tips`],
  ['Ch7 Pass^5(0.8) ≈ 32.77% & Pass@5(0.8) ≈ 99.97%', Math.abs(calcPassPowK(0.8, 5) * 100 - 32.768) < 0.01 && Math.abs(calcPassAtKApprox(0.8, 5) * 100 - 99.968) < 0.01, `${(calcPassPowK(0.8, 5) * 100).toFixed(2)}% / ${(calcPassAtKApprox(0.8, 5) * 100).toFixed(2)}%`],
  ['Ch7 Tables & 4 tips complete', JUDGE_BIASES_TABLE.length === 4 && ABLATION_TABLE.length === 4 && TRACE_FIELDS_TABLE.length === 4 && CH7_TIPS.length === 4, `${CH7_TIPS.length} tips`],
  ['Ch8 Tables & 4 tips complete', TRAINING_STAGES_TABLE.length === 4 && SFT_VS_RL_TABLE.length === 4 && CREDIT_TABLE.length === 3 && CH8_TIPS.length === 4, `${CH8_TIPS.length} tips`],
  ['Ch9 Tables & 4 tips complete', EVOLUTION_LEVELS_TABLE.length === 4 && LESSON_ROUTING_CASES.length === 4 && SLEEP_PHASES_TABLE.length === 2 && CH9_TIPS.length === 4, `${CH9_TIPS.length} tips`],
  ['Ch10 6 failures, blueprints & 4 tips complete', CTX_SHARE_TABLE.length === 2 && TOPOLOGIES_TABLE.length === 3 && SIX_FAILURES_TABLE.length === 6 && Boolean(FINALE_BLUEPRINTS.academic && FINALE_BLUEPRINTS.pkm) && CH10_TIPS.length === 4, `${SIX_FAILURES_TABLE.length} failures`],
];

console.log(`Scanned ${files.length} source files, verified ${checkedLatex} KaTeX String.raw expressions.`);
for (const [label, ok, actual] of checks) {
  if (ok) console.log(`✓ ${label} (actual: ${actual})`);
  else fail(`${label} (actual: ${actual})`);
}

if (errors > 0) {
  console.error(`\nAudit failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('\n✓ All static & math audits passed!');
