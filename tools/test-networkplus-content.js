#!/usr/bin/env node
'use strict';
// Content and runtime regressions for the curated Network+ repair.
// Run from any directory: node tools/test-networkplus-content.js
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'packs/networkplus-n10-009');
const data=fs.readFileSync(path.join(dir,'pack-data.js'),'utf8');
const ctx={};vm.runInNewContext(data+';this.p={PACK_META,OBJECTIVES,QUESTIONS,FLASHCARDS,PBQS,DRILL_SETS,REFERENCE_SECTIONS};',ctx);
const p=ctx.p,ledger=JSON.parse(fs.readFileSync(path.join(dir,'content-review.json'),'utf8'));
const allIDs=new Map();
for(const q of p.QUESTIONS){
  assert.ok(q.id&&q.source&&q.review,`metadata: ${q.id}`);
  assert.ok(q.obj in p.OBJECTIVES,`objective: ${q.id}`);
  assert.equal(new Set(q.c.map(c=>c.toLowerCase())).size,q.c.length,`duplicate choices: ${q.id}`);
  assert.ok(q.c.length>=2&&q.c.length<=8,`choice count: ${q.id}`);
  const keys=Array.isArray(q.a)?Array.from(q.a):[q.a];
  assert.equal(new Set(keys).size,keys.length,`duplicate answer indices: ${q.id}`);
  keys.forEach(k=>assert.ok(Number.isInteger(k)&&k>=0&&k<q.c.length,`answer: ${q.id}`));
  if(Array.isArray(q.a))assert.match(q.q,new RegExp(`Choose ${q.a.length}\\.`),`selection count: ${q.id}`);
  if(q.practice===false)assert.ok(q.scopeNote,`scope explanation: ${q.id}`);
  const text=[q.q,...q.c,q.e].join(' ');
  assert.doesNotMatch(text,/---|\*\*|\[[^\]]+\]\(https?:|\b(?:figure shown|shown in (?:the|this|a) figure|following figure|ipconfig results|Reproduced with permission)\b/i,`source debris: ${q.id}`);
  assert.doesNotMatch(q.e,/\b(?:option|choice|answer)s?\s+[A-H]\b/,`shuffled letter references: ${q.id}`);
  for(const id of [q.id,...(q.alsoFrom||[]).map(x=>x.id)]){assert.ok(!allIDs.has(id),`duplicate source ID: ${id}`);allIDs.set(id,q);}
}
assert.equal(ledger.sourceRecords.length,1213);
assert.equal(new Set(ledger.sourceRecords.map(x=>x.id)).size,1213);
for(const row of ledger.sourceRecords){const q=allIDs.get(row.id);assert.ok(q,`lost source item: ${row.id}`);assert.equal(q.id,row.duplicateOf||row.id);assert.ok(row.objective in p.OBJECTIVES);if(!row.duplicateOf)assert.equal(q.obj,row.objective);}
assert.equal(allIDs.size,ledger.counts.sourceRecords+ledger.counts.authoredRecords);
assert.equal(ledger.counts.liveQuestions,p.QUESTIONS.length);
assert.equal(ledger.counts.scoredQuestions,p.QUESTIONS.filter(q=>q.practice!==false).length);
assert.equal(ledger.counts.supplementalQuestions,p.QUESTIONS.filter(q=>q.practice===false).length);
assert.equal(ledger.counts.duplicateRecordsConsolidated,allIDs.size-p.QUESTIONS.length);
const sourcePath=path.join(dir,ledger.sourceFile);
if(fs.existsSync(sourcePath))assert.equal(ledger.sourceSHA256,crypto.createHash('sha256').update(fs.readFileSync(sourcePath)).digest('hex'));
else console.log('! Local-only source file absent; skipping source hash check (question IDs and ledger counts are still verified).');
function key(id){const q=allIDs.get(id);assert.ok(q,id);return [].concat(q.a).map(i=>q.c[i]).join(' | ');}
assert.match(key('n10-c1-q150'),/broadcast/i);
assert.match(key('n10-c1-q254'),/Teredo/);assert.match(key('n10-c1-q254'),/6to4/);assert.doesNotMatch(key('n10-c1-q254'),/NAT64/);assert.match(allIDs.get('n10-c1-q254').e,/translat/i);
assert.match(key('n10-c5-q230'),/SSH/);assert.match(key('n10-c5-q230'),/Telnet/);assert.doesNotMatch(key('n10-c5-q230'),/FTP/);
assert.match(key('n10-c5-q107'),/No; investigate/);
assert.match(key('n10-c5-q131'),/802\.11g/);
assert.match(key('n10-c2-q37'),/Longest matching prefix/);
assert.match(key('n10-c6-q87'),/farther|walls/i);
assert.equal(p.PBQS.find(x=>x.id==='troubleshoot-order').items.length,7);
assert.match(p.FLASHCARDS[9].back,/4\).*plan.*5\).*Implement.*6\).*Verify.*7\).*Document/);
assert.match(p.FLASHCARDS[0].back,/All People Seem To Need Data Processing/);
assert.equal(p.PBQS.find(x=>x.id==='troubleshoot-order').items[4],'Implement the solution or escalate as necessary');
for(const q of p.PBQS){if(q.pairs)assert.equal(new Set(q.pairs.map(x=>x[1])).size,q.pairs.length,`ambiguous matching targets: ${q.id}`);}
const ports=p.DRILL_SETS.find(d=>d.id==='ports');
for(const x of ports.items){assert.ok(!x.aka.length,`non-equivalent port aliases: ${x.name}`);assert.doesNotMatch(x.name+' '+x.desc,new RegExp(`\\b${x.cmd}\\b`),`port answer leaked: ${x.name}`);}
for(const [name,port] of [['FTP control connection','21'],['FTP active-mode data','20'],['DHCPv4 server','67'],['DHCPv4 client','68'],['SNMP agent queries','161'],['SNMP notifications','162'],['SIP without TLS','5060'],['SIP over TLS','5061']])assert.equal(ports.items.find(x=>x.name===name).cmd,port);
console.log('✓ Content structure, source accounting, corrected keys, seven-step method, and distinct port roles');

function runtime(packFile,initialStore={}){
  const elements=new Map(),alerts=[],store={...initialStore};
  const mkEl=()=>({innerHTML:'',textContent:'',value:'',dataset:{},style:{},disabled:false,open:false,
    classList:{add(){},remove(){},toggle(){},contains(){return false;}},
    addEventListener(){},appendChild(){},insertBefore(){},insertAdjacentHTML(){},focus(){},click(){},scrollIntoView(){},
    setAttribute(){},removeAttribute(){},getAttribute(){return null;},
    querySelector(){return null;},querySelectorAll(){return [];},selectedOptions:[{textContent:'test'}],parentNode:{insertBefore(){}}});
  const el=id=>{if(!elements.has(id))elements.set(id,mkEl());return elements.get(id);};
  const doc={title:'',documentElement:el('documentElement'),getElementById:el,querySelector:()=>mkEl(),querySelectorAll(selector){
    if(selector==='#choices .choice')return [...el('quiz').innerHTML.matchAll(/data-orig="(\d+)"/g)].map(m=>({...mkEl(),dataset:{orig:m[1]}}));
    if(selector==='.pbq-select')return doc.pbqSelects||[];
    return [];
  },createElement:mkEl,addEventListener(){},body:mkEl()};
  const r={console,document:doc,window:{},matchMedia:()=>({matches:false,addEventListener(){}}),alert:m=>alerts.push(m),confirm:()=>true,
    localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]}};
  vm.createContext(r);vm.runInContext(fs.readFileSync(packFile,'utf8')+'\n'+fs.readFileSync(path.join(root,'engine/engine.js'),'utf8'),r);
  return {r,el,doc,store,alerts,run:s=>vm.runInContext(s,r)};
}
const old={'networkplus-n10-009_stats':JSON.stringify({'5.1':{correct:8,total:10}}),'networkplus-n10-009_cards':JSON.stringify({old:{reps:4}})};
const app=runtime(path.join(dir,'pack-data.js'),old);
assert.equal(app.run('Object.keys(stats).length'),0);assert.equal(app.store['networkplus-n10-009_stats'],old['networkplus-n10-009_stats']);
assert.match(app.el('dash').innerHTML,/Earlier scores and schedules remain saved separately/);
assert.equal(app.run('qKey(QUESTIONS[0])'),p.QUESTIONS[0].id);
for(const scope of ['all','weighted',...Object.keys(p.OBJECTIVES).map(o=>'obj'+o),'dom1','dom2','dom3','dom4','dom5']){
  app.r.scope=scope;
  for(const difficulty of ['all','balanced','foundation','exam','challenge']){
    app.r.diff=difficulty;
    const picked=app.run('pickQuestions(scope,90,diff,"all")');
    assert.ok(picked.every(q=>q.practice!==false),`scope leak: ${scope}/${difficulty}`);
    assert.equal(new Set(picked.map(q=>q.id)).size,picked.length);
  }
}
const weighted=app.run('pickQuestions("weighted",90,"all","all")');
assert.deepEqual(Object.fromEntries([1,2,3,4,5].map(d=>[d,weighted.filter(q=>q.obj.startsWith(d+'.')).length])),{1:21,2:18,3:17,4:13,5:21});
app.el('pbqscope').value='9';app.run('startPBQs()');assert.match(app.alerts.pop(),/No PBQs/);assert.equal(app.run('pbqSession'),null);
app.el('pbqscope').value='all';app.run('startPBQs()');assert.ok(app.run('pbqSession.items.length')>0);
app.run('pbqSession={items:[PBQS.find(p=>p.id==="troubleshoot-order")],i:0,score:0,answered:false,working:null};showPBQ();pbqSession.working=pbqSession.items[0].items.slice();checkPBQ();checkPBQ();');assert.equal(app.run('pbqSession.score'),1);
app.run('renderDrillSet("ports")');app.el('ports-scope').value='all';app.run('startDrill("ports")');assert.equal(app.el('ports-reference').open,false);assert.match(app.el('ports-area').innerHTML,/type the default port number/);
const drillCmd=app.run('drillDeck.ports.items[0].cmd');app.el('ports-input').value=drillCmd;
app.run('checkDrill("ports");checkDrill("ports");checkDrill("ports",true)');assert.equal(app.run('drillSession.ports.total'),1);assert.equal(app.run('drillSession.ports.correct'),1);
app.run('nextDrillItem("ports");checkDrill("ports",true);checkDrill("ports",true)');assert.equal(app.run('drillSession.ports.total'),2);
assert.equal(app.store['networkplus-n10-009_stats'],old['networkplus-n10-009_stats']);assert.ok(app.store['networkplus-n10-009_content-v2_stats']);
const supplemental=p.QUESTIONS.find(q=>q.practice===false);app.el('qbq').value=supplemental.q;app.run('qbSearch()');assert.match(app.el('qbResults').innerHTML,/Supplemental · excluded from scored practice/);
app.run('quiz={qs:[QUESTIONS[0]],i:0,score:1,scopeLabel:"test",results:[]};finishQuiz()');assert.doesNotMatch(app.el('quiz').innerHTML,/pass line|Passing,/);assert.match(app.el('quiz').innerHTML,/do not predict a scaled/);
const aplus=runtime(path.join(root,'packs/aplus-core2-1202/pack-data.js'),{'aplus-core2-1202_stats':JSON.stringify({'1.1':{correct:1,total:1}})});
assert.equal(aplus.run('stats["1.1"].total'),1);assert.equal(aplus.run('LS.stats'),'aplus-core2-1202_stats');
for(const fn of ['renderDash','renderQuizHome','renderCards','renderRef','renderPBQHome','renderPacks'])aplus.run(fn+'()');
// Exercise the actual quiz answer mapping after random display ordering.
app.run('quiz={qs:[QUESTIONS.find(q=>!Array.isArray(q.a)&&q.c.length>=5)],i:0,score:0,results:[]};renderQuestion();');
const correctPosition=app.run('quiz.order.indexOf(quiz.qs[0].a)');
app.r.position=correctPosition;app.run('pickDisplayed(position);answer(quiz.qs[0].a);');
assert.equal(app.run('quiz.score'),1);assert.equal(app.run('quiz.results.length'),1);
app.run('quiz={qs:[QUESTIONS.find(q=>Array.isArray(q.a))],i:0,score:0,results:[]};renderQuestion();quiz.sel=new Set(quiz.qs[0].a);submitMulti();submitMulti();');
assert.equal(app.run('quiz.score'),1);assert.equal(app.run('quiz.results.length'),1);
app.run('quiz={qs:[{obj:"1.4",q:"Keyboard regression",c:["a","b","c","d","e","f","g","h"],a:7,e:"eight choices"}],i:0,score:0,results:[]};renderQuestion();quiz.order=[0,1,2,3,4,5,6,7];');
// Use deterministic displayed order for the keyboard event.
app.el('quiz').innerHTML=Array.from({length:8},(_,i)=>'<button class="choice" data-orig="'+i+'"></button>').join('');
app.run('onQuizKey({key:"h",target:{tagName:"BODY"},preventDefault(){}});');assert.equal(app.run('quiz.score'),1);
assert.match(fs.readFileSync(path.join(dir,'cheatsheets/osi-and-topologies.md'),'utf8'),/\*\*A\*\*pplication · \*\*P\*\*resentation · \*\*S\*\*ession/);
console.log('✓ Scored-scope gating, domain weighting, empty PBQ handling, scoring guards, progress isolation, and A+ compatibility');
