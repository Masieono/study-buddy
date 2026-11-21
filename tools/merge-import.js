#!/usr/bin/env node
/* ==========================================================================
   merge-import.js — append the imported practice-test questions (chapter*_IMPORT.json)
   into the Network+ pack's QUESTIONS array. Backs up pack-data.js first and is
   idempotent (replaces a previous import block instead of duplicating it).

   Usage:  node tools/merge-import.js
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const PACK = path.join(ROOT, 'packs/networkplus-n10-009/pack-data.js');
const BACKUP = path.join(ROOT, 'packs/networkplus-n10-009/pack-data.backup.js');
const PQ = path.join(ROOT, 'packs/networkplus-n10-009/Helper Docs/Practice-Questions');
const MARK = '  // ================= Imported from Practice Tests (Exam N10-009) =================';

let src = fs.readFileSync(PACK, 'utf8');
const guard = {};
vm.runInNewContext(src + "\nthis.meta = PACK_META;", guard);
if (guard.meta.contentRevision) {
  console.error("Merge refused: this live pack has curated repairs. Edit pack-data.js directly; historical import drafts would reintroduce damaged content. See content-review.json.");
  process.exit(1);
}
fs.writeFileSync(BACKUP, src);

// drop any previous import block (marker .. the QUESTIONS-closing ])
const mi = src.indexOf(MARK);
if (mi >= 0) { const close = src.indexOf('];', mi); src = src.slice(0, mi) + src.slice(close); }

const files = fs.readdirSync(PQ).filter((f) => /_IMPORT\.json$/.test(f)).sort();
const records = [];
files.forEach((f) => { const j = JSON.parse(fs.readFileSync(path.join(PQ, f), 'utf8')); (j.questions || []).forEach((q) => records.push(q)); });

// dedupe against the pack's existing questions (authored + any prior import) and within the import
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(src + '\nglobalThis.__Q__=QUESTIONS;', ctx, { filename: PACK });
const seen = new Set((ctx.__Q__ || []).map((q) => q.q));
const deduped = [];
let skipped = 0;
records.forEach((r) => { if (seen.has(r.q)) { skipped++; return; } seen.add(r.q); deduped.push(r); });

function fmt(r) {
  const obj = JSON.stringify(r.obj), q = JSON.stringify(r.q);
  const c = '[' + r.c.map((x) => JSON.stringify(x)).join(',') + ']';
  const a = Array.isArray(r.a) ? '[' + r.a.join(',') + ']' : String(r.a);
  const e = JSON.stringify(r.e || '');
  return `  {obj:${obj},difficulty:${JSON.stringify(r.difficulty)},kind:${JSON.stringify(r.kind)},q:${q},\n   c:${c},a:${a},\n   e:${e}},`;
}

const idx = src.indexOf('const FLASHCARDS');
const close = src.lastIndexOf('];', idx);
const block = '\n' + MARK + '\n' + deduped.map(fmt).join('\n') + '\n';
fs.writeFileSync(PACK, src.slice(0, close) + block + src.slice(close));

console.log('merged ' + deduped.length + ' imported questions from ' + files.length + ' file(s) into pack-data.js'
  + (skipped ? ' (' + skipped + ' duplicate(s) skipped)' : ''));
console.log('backup written to ' + path.relative(ROOT, BACKUP));
