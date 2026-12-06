#!/usr/bin/env node
'use strict';
// Engine robustness regressions, pack-agnostic.
// Run from any directory: node tools/test-engine-robustness.js
//
// Covers the storage and contract failures found in the 2026-12 adversarial
// review: throwing localStorage, wrong-typed saved state, markup injected via
// saved history, stale objective keys skewing dashboard math, unbounded
// history growth, SM-2 overflow corrupting the schedule, misconfigured PBQs
// scoring as correct, omitted optional globals, reserved drill-set ids, and
// keyboard selection beyond choice 8. Validator contract checks (pack id vs
// folder name, reserved ids, weight ranges, objective key format, drill hint)
// run tools/validate-pack.js against fixture packs.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');

const ccnaSrc = fs.readFileSync(path.join(root, 'packs/ccna-200-301/pack-data.js'), 'utf8');
const gctx = {};
vm.runInNewContext(ccnaSrc + ';this.g={OBJECTIVES};', gctx);
const ccnaObjCount = Object.keys(gctx.g.OBJECTIVES).length;

// Minimal synthetic pack: exercises the engine without any real content.
const SYNTH_BASE = `
const PACK_META = { id: "synthetic", title: "Synthetic pack", badge: "T" };
const OBJECTIVES = { "1.1": 'One "quoted" & special <name>' };
const DOMAINS = { 1: "Domain <A>&B" };
const DOMAIN_WEIGHT = { 1: 1 };
const QUESTIONS = [
  { obj: "1.1", q: "Pick the last one", c: ["a","b","c","d","e","f","g","h","i","j"], a: 9, e: "Because" },
  { obj: "1.1", q: "Choose 2.", c: ["x","y","z"], a: [0, 2], e: "Because" }
];
const FLASHCARDS = [{ obj: "1.1", front: "F one", back: "B one" }];
const DIFFICULTY_LABEL = { foundation: "Foundation", exam: "Exam", challenge: "Challenge" };
const KIND_LABEL = { recall: "Recall", scenario: "Scenario" };
const PBQS = [];
`;

function runtime(packSrc, initialStore = {}, opts = {}) {
  const elements = new Map(), alerts = [], store = { ...initialStore };
  const mkEl = () => ({ innerHTML: '', textContent: '', value: '', dataset: {}, style: {}, disabled: false, open: false,
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, appendChild() {}, insertBefore() {}, insertAdjacentHTML() {}, focus() {}, click() {}, scrollIntoView() {},
    setAttribute() {}, removeAttribute() {}, getAttribute() { return null; },
    querySelector() { return null; }, querySelectorAll() { return []; }, selectedOptions: [{ textContent: 'test' }], parentNode: { insertBefore() {} } });
  const el = id => { if (!elements.has(id)) elements.set(id, mkEl()); return elements.get(id); };
  const doc = { title: '', documentElement: el('documentElement'), getElementById: el, querySelector: () => mkEl(), querySelectorAll(selector) {
    if (selector === '#choices .choice') return [...el('quiz').innerHTML.matchAll(/data-orig="(\d+)"/g)].map(m => ({ ...mkEl(), dataset: { orig: m[1] } }));
    if (selector === '.pbq-select') return doc.pbqSelects || [];
    return [];
  }, createElement: mkEl, addEventListener() {}, body: mkEl() };
  const warnings = [];
  const r = { console: { log() {}, warn: m => warnings.push(String(m)), error() {} }, document: doc, window: {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    alert: m => alerts.push(String(m)), confirm: () => true,
    localStorage: { getItem: k => store[k] ?? null,
      setItem: (k, v) => { if (opts.throwOnSave) throw new Error('QuotaExceededError: mock'); store[k] = String(v); },
      removeItem: k => { delete store[k]; } } };
  vm.createContext(r);
  vm.runInContext(packSrc + '\n' + fs.readFileSync(path.join(root, 'engine/engine.js'), 'utf8'), r);
  return { r, el, doc, store, alerts, warnings, run: s => vm.runInContext(s, r) };
}

/* ---- 1. a full or blocked localStorage must never crash a quiz ---- */
{
  const app = runtime(SYNTH_BASE, {}, { throwOnSave: true });
  let err = null;
  try { app.run('quiz={qs:[QUESTIONS[0]],i:0,score:0,results:[]};renderQuestion();answer(9);answer(9);'); }
  catch (e) { err = e; }
  assert.equal(err, null, 'answer() must survive a throwing localStorage.setItem');
  assert.equal(app.run('quiz.score'), 1, 'a failed save must not let a repeat click double-score');
  assert.equal(app.run('quiz.results.length'), 1);
  assert.ok(app.warnings.some(w => /could not be saved/.test(w)), 'a save failure should warn once, not spam');
  err = null;
  try { app.run('finishQuiz()'); } catch (e) { err = e; }
  assert.equal(err, null, 'finishQuiz() must survive a throwing save');
  assert.match(app.el('quiz').innerHTML, /Test complete/);
  err = null;
  try { app.run('startDeck("all");flip();grade(5);'); } catch (e) { err = e; }
  assert.equal(err, null, 'card grading must survive a throwing save');
}

/* ---- 2. wrong-typed saved state falls back instead of crashing ---- */
{
  const app = runtime(SYNTH_BASE, { synthetic_history: '{}' });
  let err = null;
  try { app.run('quiz={qs:[QUESTIONS[0]],i:0,score:1,results:[]};finishQuiz();'); } catch (e) { err = e; }
  assert.equal(err, null, 'history saved as an object must not crash finishQuiz');
  assert.ok(Array.isArray(app.run('history')));
}
{
  const app = runtime(ccnaSrc, { 'ccna-200-301_stats': '"hello"' });
  assert.doesNotMatch(app.el('dash').innerHTML, /NaN/, 'stats saved as a string must not render NaN');
  let err = null;
  try { app.run('quiz={qs:[QUESTIONS[0]],i:0,score:0,results:[]};renderQuestion();answer(quiz.qs[0].a);'); } catch (e) { err = e; }
  assert.equal(err, null, 'answering must work after corrupt stats were dropped');
}

/* ---- 3. markup injected through saved history must render inert ---- */
{
  const poisoned = JSON.stringify([{ mode: '<img src=x onerror=alert(1)>', score: 1, total: 1 }]);
  const app = runtime(ccnaSrc, { 'ccna-200-301_history': poisoned });
  const html = app.el('dash').innerHTML;
  assert.doesNotMatch(html, /<img src=x/, 'history.mode must be escaped, not injected as markup');
  assert.match(html, /&lt;img src=x/);
}

/* ---- 4. stale objective keys must not skew dashboard math ---- */
{
  const app = runtime(ccnaSrc, { 'ccna-200-301_stats': JSON.stringify({ '1.1': { correct: 1, total: 2 }, '9.9': { correct: 5, total: 5 } }) });
  const html = app.el('dash').innerHTML;
  assert.match(html, new RegExp('1/' + ccnaObjCount), 'only live objectives may count as touched');
  assert.match(html, /50%/, 'overall accuracy must exclude answers to retired objectives');
}
{
  // A stats entry with total 0, and a history entry with total 0, must not produce NaN.
  const app = runtime(ccnaSrc, {
    'ccna-200-301_stats': JSON.stringify({ '1.1': { correct: 0, total: 0 } }),
    'ccna-200-301_history': JSON.stringify([{ mode: 'x', score: 0, total: 0 }]) });
  assert.doesNotMatch(app.el('dash').innerHTML, /NaN/);
}

/* ---- 5. history is capped so localStorage cannot grow forever ---- */
{
  const app = runtime(SYNTH_BASE, {});
  app.run('history = Array.from({length:60},(_,i)=>({mode:"m"+i,score:1,total:2}));');
  app.run('quiz={qs:[QUESTIONS[0]],i:0,score:1,results:[]};finishQuiz();');
  assert.equal(app.run('history.length'), 50, 'history must be capped after a push');
}

/* ---- 6. SM-2 overflow must not corrupt the schedule permanently ---- */
{
  const app = runtime(ccnaSrc, {});
  app.run('for(let i=0;i<400;i++)gradeCard(FLASHCARDS[0],5);');
  const saved = app.store['ccna-200-301_cards'];
  assert.ok(saved, 'schedule should have been saved');
  assert.doesNotMatch(saved, /"dueTs":null/, 'a capped interval must serialize, not collapse to null');
  const app2 = runtime(ccnaSrc, { 'ccna-200-301_cards': saved });
  assert.equal(app2.run('isDue(FLASHCARDS[0])'), false, 'an easy card must not be permanently due after reload');
  assert.ok(app2.run('cardState[cardKey(FLASHCARDS[0])].dueTs - nowTs() <= 366*86400000'), 'intervals must stay within a year');
}

/* ---- 7. a match PBQ with no pairs must not score as correct ---- */
{
  const app = runtime(SYNTH_BASE + '\nconst PBQS2 = PBQS;\n');
  app.run('pbqSession={items:[{type:"match",obj:"1.1",title:"t",prompt:"p",pairs:[],explanation:"e"}],i:0,score:0,answered:false,working:null};showPBQ();checkPBQ();');
  assert.ok(app.alerts.some(a => /misconfigured/i.test(a)), 'an empty match drill should say so, not credit a correct answer');
  assert.equal(app.run('pbqSession.score'), 0);
  assert.equal(app.run('stats["1.1"]'), undefined, 'no objective stat may be credited by an unscoreable drill');
}

/* ---- 8. optional globals may be omitted entirely (PACK_FORMAT says so) ---- */
{
  let err = null;
  try { runtime(SYNTH_BASE); } catch (e) { err = e; }
  assert.equal(err, null, 'a pack without DRILL_SETS/REFERENCE_SECTIONS must still load');
}
{
  const app = runtime(SYNTH_BASE);
  let err = null;
  try { app.run('renderRef();renderPacks();'); } catch (e) { err = e; }
  assert.equal(err, null);
}

/* ---- 9. pack-authored strings are escaped at render sites ---- */
{
  const app = runtime(SYNTH_BASE, { 'synthetic_stats': JSON.stringify({ '1.1': { correct: 1, total: 1 } }) });
  const html = app.el('dash').innerHTML;
  assert.doesNotMatch(html, /special <name>/, 'objective names must be escaped');
  assert.match(html, /&quot;quoted&quot;/);
  assert.doesNotMatch(html, /Domain <A>&B>/, 'domain names must be escaped');
}

/* ---- 10. drill sets: missing hint, reserved id ---- */
{
  const src = SYNTH_BASE + `
const DRILL_SETS = [
  { id: "nohint", tabLabel: "N", title: "No hint", items: [{ cmd: "x", name: "n", desc: "d", obj: "1.1", cat: "c" }] },
  { id: "packs", tabLabel: "P", title: "Reserved", hint: "h", items: [{ cmd: "y", name: "n2", desc: "d2", obj: "1.1", cat: "c" }] }
];
const REFERENCE_SECTIONS = [];
`;
  const app = runtime(src);
  app.run('renderDrillSet("nohint")');
  assert.doesNotMatch(app.el('nohint').innerHTML, /undefined/, 'a drill set without a hint must not render "undefined"');
  assert.equal(app.run('tabs.filter(t=>t==="packs").length'), 1, 'a drill id colliding with the packs tab must be skipped');
}

/* ---- 11. overall accuracy with zero answers reads as no data ---- */
{
  const app = runtime(ccnaSrc, {});
  assert.doesNotMatch(app.el('dash').innerHTML, /<div class="n"[^>]*>0%<\/div><div class="l">Overall accuracy/,
    'an untouched bank must show no-data, not a red 0%');
}

/* ---- 12. keyboard selection works for more than 8 choices ---- */
{
  const app = runtime(SYNTH_BASE, {});
  app.run('quiz={qs:[QUESTIONS[0]],i:0,score:0,results:[]};renderQuestion();');
  app.el('quiz').innerHTML = Array.from({ length: 10 }, (_, i) => '<button class="choice" data-orig="' + i + '"></button>').join('');
  app.run('onQuizKey({key:"j",target:{tagName:"BODY"},preventDefault(){}});');
  assert.equal(app.run('quiz.score'), 1, 'letter key J must select the 10th choice');
}

/* ---- 13. validator contract: fixture packs must fail the right checks ---- */
{
  const FIXTURE = `
const PACK_META = { id: "IDVALUE", title: "Fixture", badge: "F", refIntro: "r" };
const OBJECTIVES = OBJVALUE;
const DOMAINS = DOMVALUE;
const DOMAIN_WEIGHT = WVALUE;
const QUESTIONS = [{ obj: "1.1", q: "Q", c: ["a", "b"], a: 0, e: "E" }];
const FLASHCARDS = [{ obj: "1.1", front: "F", back: "B" }];
const DIFFICULTY_LABEL = {};
const KIND_LABEL = {};
const PBQS = [];
const DRILL_SETS = DRILLVALUE;
const REFERENCE_SECTIONS = [{ title: "T", html: "<p>x</p>" }];
`;
  function runValidator(data) {
    const dir = path.join(os.tmpdir(), 'sb-fixture'); // basename must equal the fixture's pack id
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'pack-data.js'), data);
    try {
      const out = execFileSync('node', [path.join(root, 'tools/validate-pack.js'), dir], { encoding: 'utf8' });
      return { code: 0, out };
    } catch (e) { return { code: e.status, out: (e.stdout || '') + (e.stderr || '') }; }
  }
  const mk = (id, obj, dom, w, drill) => FIXTURE
    .replace('IDVALUE', id).replace('OBJVALUE', obj).replace('DOMVALUE', dom)
    .replace('WVALUE', w).replace('DRILLVALUE', drill);
  const goodDrill = '[{ id: "d1", tabLabel: "D", title: "T", hint: "h", items: [{ cmd: "x", name: "n", desc: "d", obj: "1.1", cat: "c" }] }]';

  // Sanity: the base fixture passes (its id matches the fixture folder name).
  const good = runValidator(mk('sb-fixture', '{ "1.1": "O" }', '{ 1: "D" }', '{ 1: 1 }', goodDrill));
  assert.equal(good.code, 0, 'base fixture should pass validation:\n' + good.out);

  const cases = [
    ['id must match the pack folder name', mk('not-the-folder', '{ "1.1": "O" }', '{ 1: "D" }', '{ 1: 1 }', goodDrill), /folder name/],
    ['drill id "packs" is reserved', mk('sb-fixture', '{ "1.1": "O" }', '{ 1: "D" }', '{ 1: 1 }',
      '[{ id: "packs", tabLabel: "D", title: "T", hint: "h", items: [{ cmd: "x", name: "n", desc: "d", obj: "1.1", cat: "c" }] }]'), /reserved/],
    ['domain weights must each be in (0,1]', mk('sb-fixture', '{ "1.1": "O" }', '{ 1: "A", 2: "B" }', '{ 1: -0.5, 2: 1.5 }', goodDrill), /weight/i],
    ['objective keys must be N.M', mk('sb-fixture', '{ "1.a": "O" }', '{ 1: "D" }', '{ 1: 1 }', goodDrill), /objective/],
    ['drill sets must declare a hint', mk('sb-fixture', '{ "1.1": "O" }', '{ 1: "D" }', '{ 1: 1 }',
      '[{ id: "d1", tabLabel: "D", title: "T", items: [{ cmd: "x", name: "n", desc: "d", obj: "1.1", cat: "c" }] }]'), /hint/],
  ];
  for (const [name, data, re] of cases) {
    const res = runValidator(data);
    assert.equal(res.code, 1, name + ' should fail validation');
    assert.match(res.out, re, name + ' should name the broken rule');
  }
}

console.log('✓ Storage hardening, escaping, caps, PBQ guard, optional globals, reserved ids, keyboard range, validator contract');
