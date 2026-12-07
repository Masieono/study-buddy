#!/usr/bin/env node
/* ==========================================================================
   validate-pack.js — static contract + coverage validator for a study-hub pack.
   Also runs an optional headless render smoke test (--render).

   Usage:
     node tools/validate-pack.js [packDir] [--render]
     (packDir defaults to packs/networkplus-n10-009; relative to repo root)

   Exit code: 0 = all checks passed, 1 = one or more failures, 2 = usage/load error.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const doRender = args.includes('--render');
const packArg = args.find((a) => !a.startsWith('--')) || 'packs/networkplus-n10-009';
const packDir = path.resolve(ROOT, packArg);
const dataFile = path.join(packDir, 'pack-data.js');

const DIFFICULTIES = ['foundation', 'exam', 'challenge'];
const KINDS = ['recall', 'scenario', 'procedure', 'command', 'interpretation'];
const REQUIRED = ['PACK_META', 'OBJECTIVES', 'DOMAINS', 'DOMAIN_WEIGHT', 'QUESTIONS',
  'FLASHCARDS', 'DIFFICULTY_LABEL', 'KIND_LABEL', 'PBQS', 'DRILL_SETS', 'REFERENCE_SECTIONS'];

let fails = 0, warns = 0;
const ok = (m) => console.log('  \u2713 ' + m);
const bad = (m) => { console.log('  \u2717 ' + m); fails++; };
const warn = (m) => { console.log('  ! ' + m); warns++; };
const section = (t) => console.log('\n== ' + t + ' ==');
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isInt = (v) => Number.isInteger(v);

if (!fs.existsSync(dataFile)) {
  console.error('pack-data.js not found at ' + dataFile);
  process.exit(2);
}

let src = fs.readFileSync(dataFile, 'utf8');
src += '\nglobalThis.__PACK__={PACK_META,OBJECTIVES,DOMAINS,DOMAIN_WEIGHT,QUESTIONS,FLASHCARDS,' +
  'DIFFICULTY_LABEL,KIND_LABEL,PBQS,DRILL_SETS,REFERENCE_SECTIONS};';
const ctx = { console };
vm.createContext(ctx);
try { vm.runInContext(src, ctx, { filename: dataFile }); }
catch (e) { console.error('LOAD FAIL: ' + e.message); process.exit(2); }
const P = ctx.__PACK__;

console.log('Validating ' + path.relative(ROOT, dataFile));

/* ---- required globals ---- */
section('required globals');
REQUIRED.forEach((k) => { if (k in P) ok(k + ' defined'); else bad(k + ' MISSING'); });
if (fails) { console.error('\nCannot continue without required globals.'); process.exit(1); }

/* ---- PACK_META ---- */
section('PACK_META');
const M = P.PACK_META;
if (typeof M === 'object' && M) {
  if (/^[a-z0-9][a-z0-9-]*$/.test(M.id || '')) ok('id is localStorage-safe: ' + M.id);
  else bad('id must match /^[a-z0-9][a-z0-9-]*$/ (got ' + JSON.stringify(M.id) + ')');
  // Every navigation URL is built from the id ("../<id>/index.html"), so an id
  // that differs from the folder name 404s the hub card and the pack switcher.
  if (M.id === path.basename(packDir)) ok('id matches the pack folder name');
  else bad('id must match the pack folder name (expected ' + JSON.stringify(path.basename(packDir)) + ', got ' + JSON.stringify(M.id) + ')');
  ['title', 'badge', 'refIntro'].forEach((k) => {
    if (isStr(M[k])) ok(k + ' present'); else bad('PACK_META.' + k + ' must be a non-empty string');
  });
} else bad('PACK_META must be an object');

/* ---- OBJECTIVES / DOMAINS / weights ---- */
section('OBJECTIVES / DOMAINS / DOMAIN_WEIGHT');
const objs = Object.keys(P.OBJECTIVES || {});
const domIds = Object.keys(P.DOMAINS || {}).map(Number).sort((a, b) => a - b);
if (objs.length) ok(objs.length + ' objectives'); else bad('OBJECTIVES is empty');
// Objective keys are interpolated into onclick handlers and titles, and domOf
// splits them on ".", so they must be plain N.M tokens per PACK_FORMAT.md.
const badFormat = objs.filter((o) => !/^\d+\.\d+$/.test(o));
if (badFormat.length === 0) ok('objective keys are N.M tokens');
else bad('objective keys must be N.M numbers (got ' + badFormat.slice(0, 3).join(', ') + ')');
const badPrefix = objs.filter((o) => !domIds.includes(parseInt(o.split('.')[0], 10)));
if (badPrefix.length === 0) ok('every objective maps to a declared domain');
else bad('objectives with no matching domain: ' + badPrefix.join(', '));
const wKeys = Object.keys(P.DOMAIN_WEIGHT || {}).map(Number).sort((a, b) => a - b);
if (JSON.stringify(wKeys) === JSON.stringify(domIds)) ok('DOMAIN_WEIGHT keys match DOMAINS');
else bad('DOMAIN_WEIGHT keys [' + wKeys + '] != DOMAINS [' + domIds + ']');
const wVals = Object.values(P.DOMAIN_WEIGHT || {});
const wSum = wVals.reduce((a, b) => a + b, 0);
if (Math.abs(wSum - 1) < 1e-9) ok('DOMAIN_WEIGHT sums to 1'); else bad('DOMAIN_WEIGHT sums to ' + wSum);
// A sum of 1 alone admits negative weights, which the engine turns into
// negative question quotas (slice(0, -n) grabs the wrong end of the pool).
if (wVals.every((w) => typeof w === 'number' && w > 0 && w <= 1)) ok('each domain weight is within (0, 1]');
else bad('each DOMAIN_WEIGHT value must be a number in (0, 1]');

/* ---- QUESTIONS ---- */
section('QUESTIONS');
const Q = P.QUESTIONS || [];
if (!Array.isArray(Q)) { bad('QUESTIONS must be an array'); }
else {
  const seenQ = new Map();
  const seenIds = new Set();
  Q.forEach((q, i) => {
    const tag = 'Q#' + i + (q && q.obj ? ' (obj ' + q.obj + ')' : '');
    if (!q || typeof q !== 'object') { bad(tag + ' is not an object'); return; }
    if (!(q.obj in P.OBJECTIVES)) bad(tag + ' has unknown obj ' + JSON.stringify(q.obj));
    if (!isStr(q.q)) bad(tag + ' missing question text');
    if (!Array.isArray(q.c) || q.c.length < 2) bad(tag + ' needs >=2 choices');
    else if (!q.c.every(isStr)) bad(tag + ' has empty choice text');
    if (!isStr(q.e)) bad(tag + ' missing explanation');
    if (q.id != null) {
      if (!isStr(q.id) || seenIds.has(q.id)) bad(tag + ' invalid or duplicate stable ID');
      seenIds.add(q.id);
    }
    if (q.practice != null && typeof q.practice !== 'boolean') bad(tag + ' practice must be boolean');
    if (q.practice === false && !isStr(q.scopeNote)) bad(tag + ' supplemental item needs scopeNote');
    const n = Array.isArray(q.c) ? q.c.length : 0;
    if (Array.isArray(q.a)) {
      if (q.a.length < 2) bad(tag + ' multi-select needs >=2 answers');
      if (!q.a.every((x) => isInt(x) && x >= 0 && x < n)) bad(tag + ' has out-of-range answer index');
      if (new Set(q.a).size !== q.a.length) bad(tag + ' has duplicate answer indices');
    } else if (!isInt(q.a) || q.a < 0 || q.a >= n) bad(tag + ' has invalid answer index ' + JSON.stringify(q.a));
    if (q.difficulty && !DIFFICULTIES.includes(q.difficulty)) bad(tag + ' invalid difficulty ' + q.difficulty);
    if (q.kind && !KINDS.includes(q.kind)) bad(tag + ' invalid kind ' + q.kind);
    if (q.w != null) {
      if (typeof q.w !== 'object') bad(tag + ' w must be an object');
      else Object.keys(q.w).forEach((k) => {
        if (!isInt(+k) || +k < 0 || +k >= n) bad(tag + ' w key ' + k + ' is not a valid choice index');
      });
    }
    if (isStr(q.q)) { const k = q.q.trim(); seenQ.set(k, (seenQ.get(k) || 0) + 1); }
  });
  const dups = [...seenQ.entries()].filter(([, c]) => c > 1);
  if (dups.length) bad(dups.length + ' duplicate question text(s): ' + dups.slice(0, 3).map(([t]) => '"' + t.slice(0, 50) + '..."').join(', '));
  else ok('no duplicate question text');
}

/* ---- FLASHCARDS ---- */
section('FLASHCARDS');
const F = P.FLASHCARDS || [];
if (!Array.isArray(F)) bad('FLASHCARDS must be an array');
else {
  const keys = new Map();
  F.forEach((c, i) => {
    const tag = 'card#' + i + (c && c.obj ? ' (obj ' + c.obj + ')' : '');
    if (!c || typeof c !== 'object') { bad(tag + ' is not an object'); return; }
    if (!(c.obj in P.OBJECTIVES)) bad(tag + ' has unknown obj ' + JSON.stringify(c.obj));
    if (!isStr(c.front)) bad(tag + ' missing front');
    if (!isStr(c.back)) bad(tag + ' missing back');
    if (isStr(c.front)) { const k = c.obj + '|' + c.front.slice(0, 40); keys.set(k, (keys.get(k) || 0) + 1); }
  });
  const dup = [...keys.entries()].filter(([, c]) => c > 1);
  if (dup.length) bad(dup.length + ' card-key collision(s) within first 40 chars of front');
  else ok(F.length + ' cards, keys unique');
}

/* ---- PBQS ---- */
section('PBQS');
const PB = P.PBQS || [];
if (!Array.isArray(PB)) bad('PBQS must be an array');
else {
  const ids = new Set();
  PB.forEach((p, i) => {
    const tag = 'pbq#' + i + (p && p.id ? ' (' + p.id + ')' : '');
    if (!p || typeof p !== 'object') { bad(tag + ' is not an object'); return; }
    if (!isStr(p.id)) bad(tag + ' missing id'); else if (ids.has(p.id)) bad(tag + ' duplicate id'); else ids.add(p.id);
    if (!(p.obj in P.OBJECTIVES)) bad(tag + ' has unknown obj ' + JSON.stringify(p.obj));
    if (!isStr(p.title)) bad(tag + ' missing title');
    if (!isStr(p.prompt)) bad(tag + ' missing prompt');
    if (!isStr(p.explanation)) warn(tag + ' has no explanation');
    if (p.type === 'order') {
      if (!Array.isArray(p.items) || p.items.length < 2) bad(tag + ' order needs >=2 items');
      else if (!p.items.every(isStr)) bad(tag + ' has empty item text');
    } else if (p.type === 'match') {
      if (!Array.isArray(p.pairs) || p.pairs.length < 2) bad(tag + ' match needs >=2 pairs');
      else if (!p.pairs.every((x) => Array.isArray(x) && x.length === 2 && isStr(x[0]) && isStr(x[1]))) bad(tag + ' has a malformed pair');
    } else bad(tag + ' type must be "order" or "match" (got ' + JSON.stringify(p.type) + ')');
  });
  console.log('  \u2022 ' + PB.length + ' PBQ(s)');
}

/* ---- DRILL_SETS ---- */
section('DRILL_SETS');
const D = P.DRILL_SETS || [];
if (!Array.isArray(D)) bad('DRILL_SETS must be an array');
else {
  const ids = new Set(['dash', 'quiz', 'cards', 'packs', 'ref']); // 'packs' is engine-injected too
  D.forEach((d, i) => {
    const tag = 'drill#' + i + (d && d.id ? ' (' + d.id + ')' : '');
    if (!d || typeof d !== 'object') { bad(tag + ' is not an object'); return; }
    if (!isStr(d.id)) bad(tag + ' missing id');
    else if (!/^[a-z0-9][a-z0-9-]*$/.test(d.id)) bad(tag + ' id must be a lowercase token');
    else if (ids.has(d.id)) bad(tag + ' id collides with a reserved tab or another drill'); else ids.add(d.id);
    if (!isStr(d.tabLabel)) bad(tag + ' missing tabLabel');
    if (!isStr(d.title)) bad(tag + ' missing title');
    if (!isStr(d.hint)) bad(tag + ' missing hint');
    if (!Array.isArray(d.items) || !d.items.length) bad(tag + ' needs >=1 item');
    else d.items.forEach((it, j) => {
      const t = tag + ' item#' + j;
      if (!isStr(it.cmd)) bad(t + ' missing cmd');
      if (!(it.obj in P.OBJECTIVES)) bad(t + ' has unknown obj ' + JSON.stringify(it.obj));
      if (!isStr(it.name)) bad(t + ' missing name');
      if (!isStr(it.desc)) bad(t + ' missing desc');
    });
  });
  console.log('  \u2022 ' + D.length + ' drill set(s)');
}

/* ---- REFERENCE_SECTIONS ---- */
section('REFERENCE_SECTIONS');
const R = P.REFERENCE_SECTIONS || [];
if (!Array.isArray(R)) bad('REFERENCE_SECTIONS must be an array');
else {
  R.forEach((s, i) => {
    const tag = 'ref#' + i;
    if (!s || typeof s !== 'object') { bad(tag + ' is not an object'); return; }
    if (!isStr(s.title)) bad(tag + ' missing title');
    if (typeof s.html !== 'string' || !s.html.trim()) bad(tag + ' missing html');
  });
  console.log('  \u2022 ' + R.length + ' reference section(s)');
}

/* ---- coverage report ---- */
section('coverage by objective');
console.log('  Scored: ' + Q.filter(q => q.practice !== false).length + ' | supplemental: ' + Q.filter(q => q.practice === false).length);
const perObj = {};
objs.forEach((o) => (perObj[o] = { q: 0, f: 0 }));
(Q || []).forEach((q) => { if (q && q.obj in perObj) perObj[q.obj].q++; });
(F || []).forEach((c) => { if (c && c.obj in perObj) perObj[c.obj].f++; });
const perDom = {};
domIds.forEach((d) => (perDom[d] = 0));
objs.forEach((o) => { perDom[parseInt(o.split('.')[0], 10)] += perObj[o].q; });
domIds.forEach((d) => {
  console.log('  Domain ' + d + ' (' + P.DOMAINS[d] + ', ' + Math.round(P.DOMAIN_WEIGHT[d] * 100) + '%): ' +
    perDom[d] + ' questions across ' + objs.filter((o) => parseInt(o.split('.')[0], 10) === d).length + ' objectives');
});
const gaps = objs.filter((o) => perObj[o].q === 0);
console.log('  Total questions: ' + (Q || []).length + ' | flashcards: ' + (F || []).length +
  ' | PBQs: ' + (PB || []).length + ' | drill sets: ' + (D || []).length + ' | reference sections: ' + (R || []).length);
if (gaps.length) warn(gaps.length + ' objective(s) with 0 questions: ' + gaps.join(', '));
else ok('every objective has at least one question');

/* ---- optional render smoke test ---- */
if (doRender) {
  section('render smoke test');
  const elements = new Map();
  const mkEl = () => ({ innerHTML: '', textContent: '', value: '', dataset: {}, style: {}, disabled: false, open: false,
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, appendChild() {}, insertBefore() {}, insertAdjacentHTML() {},
    querySelectorAll() { return []; }, querySelector() { return null; }, scrollIntoView() {}, focus() {},
    setAttribute() {}, removeAttribute() {}, getAttribute() { return null; },
    selectedOptions: [{ textContent: 'x' }], parentNode: { insertBefore() {} } });
  // Shared element cache: the old stub returned a fresh object per lookup, so
  // no cross-call state existed and missing shell elements were invisible.
  const el = id => { if (!elements.has(id)) elements.set(id, mkEl()); return elements.get(id); };
  const store = {};
  const rctx = {
    console,
    alert: (m) => { throw new Error('unexpected alert: ' + m); },
    window: {},
    document: { title: '', documentElement: el('documentElement'), getElementById: el, querySelector: () => mkEl(), querySelectorAll(selector) {
      if (selector === '#choices .choice') return [...el('quiz').innerHTML.matchAll(/data-orig="(\d+)"/g)].map(m => ({ ...mkEl(), dataset: { orig: m[1] } }));
      return [];
    }, createElement: mkEl, addEventListener() {}, body: mkEl() },
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    __el: el
  };
  vm.createContext(rctx);
  const enginePath = path.join(ROOT, 'engine', 'engine.js');
  const combined = src.replace(/\nglobalThis\.__PACK__=.*$/s, '') + '\n' +
    fs.readFileSync(enginePath, 'utf8') + `
renderDash();renderQuizHome();renderCards();renderRef();renderPBQHome();renderPacks();
DRILLS.forEach(function(d){renderDrillSet(d.id);});
(function(){ // one full quiz: start, answer (single or multi), finish
  __el('qscope').value='all';__el('qcount').value='10';__el('qdifficulty').value='all';__el('qkind').value='all';
  startQuiz();
  if(Array.isArray(quiz.qs[0].a)){quiz.sel=new Set(quiz.qs[0].a);submitMulti();}else answer(quiz.qs[0].a);
  finishQuiz();
})();
if(FLASHCARDS.length){startDeck('all');flip();grade(4);} // one flashcard round-trip
if(PBQS.length){ // one PBQ through check + finish
  pbqSession={items:PBQS.slice(0,1),i:0,score:0,answered:false,working:null};
  showPBQ();checkPBQ();nextPBQ();
}
`;
  try {
    vm.runInContext(combined, rctx, { filename: 'render.js' });
    ok('pack-data.js + engine.js loaded; dashboard, tests, cards, drills, PBQ, packs, and reference rendered');
    ok('one quiz, flashcard, and PBQ flow completed without throwing');
    ok('document.title = ' + JSON.stringify(rctx.document.title));
  } catch (e) { bad('render failed: ' + (e && e.message)); }
}

/* ---- summary ---- */
console.log('\n' + (fails ? '\u2717 ' + fails + ' FAILURE(S)' : '\u2713 ALL CHECKS PASSED') +
  (warns ? '  (' + warns + ' warning(s))' : ''));
process.exit(fails ? 1 : 0);

