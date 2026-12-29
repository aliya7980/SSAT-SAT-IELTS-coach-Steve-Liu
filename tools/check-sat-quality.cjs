// Content integrity and rendering behavior for the five-question teaching pilot.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../pages/SAT');
const prep = path.join(root,'class-prep');
const ctx = vm.createContext({window:{SAT_ROOT:new URL('https://example.test/pages/SAT/')},URL});
for (const name of ['quality-lessons.js','quality.js','worked-notes.js','class-trims.js']) vm.runInContext(fs.readFileSync(path.join(prep,name),'utf8'),ctx);
const lessons = ctx.window.SAT_PREP_LESSONS;
const quality = ctx.window.SAT_PREP_QUALITY;
const expected = {august2026:{m1q13:'D'},'march2026-practice1':{m2q10:'D'},'march2026-practice2':{m2q17:'C',m1q24:'D'},'march2026-practice3':{m1q2:'B'}};
assert.equal(JSON.stringify(Object.keys(lessons).sort()),JSON.stringify(Object.keys(expected).sort()));
let count = 0;
const visualKinds = new Set();
for (const [testId,items] of Object.entries(lessons)) {
 assert.deepEqual(Object.keys(items).sort(),Object.keys(expected[testId]).sort());
 const questions = JSON.parse(fs.readFileSync(path.join(root,'data',testId,'questions.json')));
 const keys = JSON.parse(fs.readFileSync(path.join(root,'data',testId,'answer-key.json'))).answers;
 for (const [qid,lesson] of Object.entries(items)) {
  count++;
  const [,m,n] = qid.match(/^m(\d+)q(\d+)$/);
  const q = questions[m][Number(n)-1];
  const fingerprint = crypto.createHash('sha256').update(JSON.stringify([q.passage,q.prompt,q.choices,q.images||[]])).digest('hex');
  assert.equal(lesson.sourceSnapshotHash,fingerprint,`${testId} ${qid}: question changed; re-solve before publishing the lesson`);
  assert.equal(lesson.independentAnswer,expected[testId][qid]);
  assert.equal(lesson.independentAnswer,keys[qid]);
  assert.equal(lesson.keyAtReview,keys[qid]);
  assert.equal(Object.keys(lesson.distractors).sort().join(''),'ABCD'.replace(lesson.independentAnswer,''));
  assert(lesson.distractors[lesson.tempting]);
  for (const entry of Object.values(lesson.distractors)) for (const field of ['appeal','connection','error','test','tag']) assert(entry[field]?.length>8,`${qid}: ${field}`);
  for (const part of lesson.breakdown) for (const field of ['anchor','role','meaning']) assert(part[field]);
  assert(lesson.breakdown.length>=3);
  assert(lesson.strategy.steps.length>=2);
  assert(lesson.trim.split(/\s+/).length<=22);
  for(const field of ['domain','skill','pattern','task','prediction','reason','correctEvidence']) assert(lesson[field]?.trim());
  assert(['Information and Ideas','Craft and Structure','Expression of Ideas','Standard English Conventions'].includes(lesson.domain));
  for(const field of ['method','misconception','prompt','check']) assert(lesson.teacher[field]?.length>30);
  assert.equal(ctx.window.SAT_WORKED_NOTES[testId][qid][0],lesson.reason);
  assert.equal(ctx.window.SAT_WORKED_NOTES[testId][qid][1],lesson.trim);
  assert.equal(ctx.window.SAT_CLASS_TRIMS[testId][qid],lesson.trim);
  const target=JSON.parse(fs.readFileSync(path.join(root,'data',lesson.related.testId,'questions.json')));
  const [,rm,rn]=lesson.related.questionId.match(/^m(\d+)q(\d+)$/);
  assert(target[rm][Number(rn)-1]);
  const html=quality.renderLesson(lesson,q,keys[qid],`${testId}-${qid}`);
  for(const section of ['Passage breakdown','Map the reasoning','Predict before choosing','Compare all four choices','Transferable strategy','Teacher delivery','Trim it for class.']) assert(html.includes(section));
  assert.equal((html.match(/<li class="quality-choice /g)||[]).length,4);
  assert.equal((html.match(/Where it fails\./g)||[]).length,3);
  assert(!html.includes('Answer-key review required'));
  assert(html.includes(lesson.visual.caption));
  assert(!/\b(?:undefined|NaN)\b/.test(html));
  const source=quality.renderSource(q,new URL('https://example.test/pages/SAT/august-2026/'),qid);
  assert(source.includes(q.passage));
  q.choices.forEach(choice=>assert(source.includes(choice)));
  assert(source.includes('Reveal answer choices')&&!source.includes('prep-key'));
  const wrongKey=keys[qid]==='A'?'B':'A';
  const conflict=quality.renderLesson(lesson,q,wrongKey,qid);
  assert(conflict.includes('Answer-key review required'));
  assert(conflict.includes(`Independent answer ${lesson.independentAnswer}`));
  assert(conflict.includes(lesson.reason));
  visualKinds.add(lesson.visual.kind);
 }
}
assert.equal(count,5);
assert.equal(visualKinds.size,5);
// Safely render authored prose rather than executing its markup.
const sample=lessons.august2026.m1q13;
const sampleQ=JSON.parse(fs.readFileSync(path.join(root,'data/august2026/questions.json')))['1'][12];
assert(quality.renderLesson({...sample,title:'<script>alert(1)</script>'},sampleQ,'D','safe').includes('&lt;script&gt;'));

function pilot(open) {
 const nodes=new Map();
 const cards=[{open:true},{open:false},{open:false},{open:false},{open:false}];
 const nested=[{open:false},{open:true}];
 const get=id=>{
  if(!nodes.has(id)) nodes.set(id,{hidden:false,innerHTML:'',textContent:'',handlers:{},addEventListener(type,fn){this.handlers[type]=fn;},querySelectorAll(selector){return selector==='details.prep-question'?cards:[...cards,...nested].filter(card=>!card.open);}});
  return nodes.get(id);
 };
 const c=vm.createContext({window:{print(){assert([...cards,...nested].every(card=>card.open));}},sessionStorage:{getItem(){return open?'open':null;}},document:{currentScript:{src:'https://example.test/pages/SAT/class-prep/quality-pilot.js'},getElementById:get},URL});
 for(const tid of Object.keys(expected)) vm.runInContext(fs.readFileSync(path.join(root,'data',tid+'.js'),'utf8'),c);
 for(const name of ['quality-lessons.js','quality.js','quality-pilot.js']) vm.runInContext(fs.readFileSync(path.join(prep,name),'utf8'),c);
 return {get,cards,nested};
}
const locked=pilot(false);
assert.equal(locked.get('pilot-lessons').innerHTML,'');
const live=pilot(true);
assert.equal(live.get('pilot-content').hidden,false);
assert.equal(live.get('pilot-sign-in').hidden,true);
const rendered=live.get('pilot-lessons').innerHTML;
assert.equal((rendered.match(/class="card prep-question"/g)||[]).length,5);
const allIds=[...rendered.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(allIds).size,allIds.length);
live.get('pilot-expand').onclick();
assert(live.cards.every(card=>card.open));
assert.equal(live.nested[0].open,false); // Outer expansion does not force all disclosures.
live.get('pilot-expand').onclick();
assert(live.cards.every(card=>!card.open));
const previous=[...live.cards,...live.nested].map(card=>card.open);
live.get('pilot-print').onclick();
assert.deepEqual([...live.cards,...live.nested].map(card=>card.open),previous);
live.get('pilot-nav').handlers.click({target:{closest(){return {dataset:{pilot:'pilot-3'}};}}});
assert.equal(live.get('pilot-3').open,true);
const entry=fs.readFileSync(path.join(prep,'index.html'),'utf8');
assert(entry.includes('quality-pilot.html'));
for(const name of ['quality-lessons.js','quality.js']) assert(entry.indexOf(name)<entry.indexOf('../shared/load-test.js'));
console.log('Five teaching pilots: immutable source fingerprints, independent/key agreement, 15 individual distractors, five map types, transfer links, mismatch warnings, safe prose, access gate, expansion and print restoration passed.');
