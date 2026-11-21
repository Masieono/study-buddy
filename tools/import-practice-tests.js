#!/usr/bin/env node
/* ==========================================================================
   import-practice-tests.js — parse a "Practice Tests" markdown source into a
   normalized question JSON (provenance for the import track).

   Usage:  node tools/import-practice-tests.js [--write]
           (--write also emits Helper Docs/Practice-Questions/*_IMPORT.json)
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'packs/networkplus-n10-009/Helper Docs/Sources/CompTIA Network+ Practice Tests (Exam N10-009).md');

const raw = fs.readFileSync(SRC, 'utf8');
const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length);

// locate chapter headers and the appendix
const heads = [];
lines.forEach((l, i) => { const m = l.match(/^#\s+Chapter\s+(\d+)\s*(.*)$/); if (m) heads.push({ n: +m[1], title: m[2], i }); });
const appIdx = lines.findIndex((l) => /^##\s+Appendix Answers to Review Questions/.test(l));

function parseQuestions(body) {
  const out = []; let cur = null, choice = null;
  for (const line of body) {
    let m;
    if ((m = line.match(/^(\d+)\.\s+(.*)$/))) {
      cur = { num: +m[1], q: [m[2]], choices: [] }; choice = null; out.push(cur);
    } else if (cur && (m = line.match(/^([A-E])\.\s+(.*)$/))) {
      choice = { letter: m[1], text: [m[2]] }; cur.choices.push(choice);
    } else if (choice) { choice.text.push(line); }
    else if (cur) { cur.q.push(line); }
  }
  const join = (a) => a.join(' ').replace(/\s+/g, ' ').trim();
  return out.map((q) => ({ num: q.num, q: join(q.q), choices: q.choices.map((c) => ({ letter: c.letter, text: join(c.text) })) }));
}

function parseAnswers(body) {
  const out = {}; let last = null;
  for (const line of body) {
    const m = line.match(/^(\d+)\.\s+([A-E](?:\s*,\s*[A-E])*)\.\s*(.*)$/);
    if (m) { last = +m[1]; out[last] = { letters: m[2].split(/\s*,\s*/), expl: m[3] }; }
    else if (last != null && out[last]) { out[last].expl += ' ' + line; }
  }
  return out;
}

// split appendix into per-chapter sections
const appSections = {}; let curCh = null;
for (const line of lines.slice(appIdx + 1)) {
  const m = line.match(/^#+\s*\**\s*Chapter\s+(\d+):/);
  if (m) { curCh = +m[1]; appSections[curCh] = []; continue; }
  if (curCh != null) appSections[curCh].push(line);
}

// chapter body slices
heads.forEach((h, k) => {
  const end = k + 1 < heads.length ? heads[k + 1].i : (appIdx > 0 ? appIdx : lines.length);
  const qs = parseQuestions(lines.slice(h.i + 1, end));
  const ans = parseAnswers(appSections[h.n] || []);
  const answered = qs.filter((q) => ans[q.num]);
  const badChoice = qs.filter((q) => q.choices.length < 2);
  const multi = Object.entries(ans).filter(([, v]) => v.letters.length > 1);
  const sizes = {};
  qs.forEach((q) => { sizes[q.choices.length] = (sizes[q.choices.length] || 0) + 1; });
  console.log(`Chapter ${h.n} "${h.title.trim()}": ${qs.length} questions, ${answered.length} answered`
    + `, choices ${JSON.stringify(sizes)}`
    + (badChoice.length ? `, ${badChoice.length} with <2 choices` : '')
    + (multi.length ? `, ${multi.length} multi-answer` : ''));
  if (k === 0 && answered[0]) {
    console.log('  sample:', JSON.stringify({ ...answered[0], choices: answered[0].choices.map((c) => c.letter + '. ' + c.text.slice(0, 40)) }, null, 1));
  }
});
// build a normalized, soundness-classified model
const chapters = heads.map((h, k) => {
  const end = k + 1 < heads.length ? heads[k + 1].i : appIdx;
  const qs = parseQuestions(lines.slice(h.i + 1, end));
  const ans = parseAnswers(appSections[h.n] || []);
  return {
    n: h.n, title: h.title.trim(),
    questions: qs.map((q) => {
      const a = ans[q.num];
      const letters = a ? a.letters : [];
      const indices = letters.map((L) => q.choices.findIndex((c) => c.letter === L)).filter((i) => i >= 0);
      let issue = null;
      if (!a) issue = 'no-answer';
      else if (q.choices.length < 2) issue = 'too-few-choices';
      else if (indices.length !== letters.length) issue = 'answer-not-in-choices';
      return { num: q.num, q: q.q, choices: q.choices.map((c) => c.text), letters, indices, expl: a ? a.expl : '', issue };
    })
  };
});
let tot = 0, sound = 0, multi = 0; const reasons = {};
chapters.forEach((c) => c.questions.forEach((q) => {
  tot++;
  if (q.issue) reasons[q.issue] = (reasons[q.issue] || 0) + 1;
  else { sound++; if (q.indices.length > 1) multi++; }
}));
console.log('\nSOUNDNESS: total ' + tot + ' | sound ' + sound + ' | multi-select ' + multi + ' | issues ' + JSON.stringify(reasons));
const multiQ = []; chapters.forEach((c) => c.questions.forEach((q) => { if (!q.issue && q.indices.length > 1) multiQ.push(q); }));
console.log('multi-select items mentioning "choose/select": '
  + multiQ.filter((q) => /choose|select (all|two|three|four)/i.test(q.q)).length + ' of ' + multiQ.length);

if (process.argv.includes('--write')) {
  const OUTDIR = path.join(ROOT, 'packs/networkplus-n10-009/Helper Docs/Practice-Questions');
  fs.mkdirSync(OUTDIR, { recursive: true });
  chapters.forEach((c) => fs.writeFileSync(path.join(OUTDIR, 'chapter' + c.n + '_PARSED.json'),
    JSON.stringify({ chapter: c.n, title: c.title, source: path.basename(SRC), questions: c.questions }, null, 2)));
  console.log('wrote per-chapter JSON to ' + path.relative(ROOT, OUTDIR));
}
