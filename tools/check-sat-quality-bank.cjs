// Verify completed editorial work, without counting fallback text as reviewed.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../pages/SAT'),prep=path.join(root,'class-prep');
const coverage=JSON.parse(fs.readFileSync(path.join(prep,'quality-coverage.json')));
const c=vm.createContext({window:{SAT_ROOT:new URL('https://example.test/pages/SAT/')},URL});
for(const name of ['quality-lessons.js','quality.js','worked-notes.js','class-trims.js'])vm.runInContext(fs.readFileSync(path.join(prep,name),'utf8'),c);
let total=0,reviewed=0,complete=0,choiceAnalyses=0;
for(const [testId,entry] of Object.entries(coverage.sets)){
 const questions=JSON.parse(fs.readFileSync(path.join(root,'data',testId,'questions.json')));
 const keys=JSON.parse(fs.readFileSync(path.join(root,'data',testId,'answer-key.json'))).answers;
 const ids=Object.entries(questions).flatMap(([m,items])=>items.map(q=>`m${m}q${q.n}`));
 assert.equal(entry.total,ids.length);total+=ids.length;
 if(entry.reviewed){
  vm.runInContext(fs.readFileSync(path.join(prep,'lessons',testId+'.js'),'utf8'),c);
  const lessons=c.window.SAT_PREP_LESSONS[testId];
  assert.deepEqual(Object.keys(lessons).sort(),entry.questionIds.slice().sort());
  assert.equal(Object.keys(lessons).length,entry.reviewed);
  for(const [qid,lesson] of Object.entries(lessons)){
   assert(ids.includes(qid));
   const [,m,n]=qid.match(/^m(\d+)q(\d+)$/),q=questions[m][Number(n)-1];
   const hash=crypto.createHash('sha256').update(JSON.stringify([q.passage,q.prompt,q.choices,q.images||[]])).digest('hex');
   assert.equal(lesson.sourceSnapshotHash,hash,`${testId} ${qid}: source changed`);
   assert.equal(lesson.keyAtReview,keys[qid]);
   const unresolved=lesson.independentAnswer===null;
   choiceAnalyses+=Object.keys(lesson.distractors).length;
   assert(unresolved ? lesson.sourceIssue && lesson.reviewNote : 'ABCD'.includes(lesson.independentAnswer));
   if(lesson.independentAnswer!==keys[qid])assert(lesson.reviewNote);
   assert.equal(Object.keys(lesson.distractors).sort().join(''),unresolved?'ABCD':'ABCD'.replace(lesson.independentAnswer,''));
   assert(lesson.distractors[lesson.tempting]);
   for(const v of Object.values(lesson.distractors))for(const f of ['appeal','error','tag'])assert(v[f]?.trim());
   for(const f of ['domain','skill','title','pattern','prediction','reason','trim','sourceSnapshotHash'])assert(lesson[f]?.trim());
   assert(lesson.breakdown.length>=2);
   for(const u of lesson.breakdown)for(const f of ['role','anchor','meaning'])assert(u[f]?.trim());
   for(const f of ['method','misconception','prompt','check'])assert(lesson.teacher[f]?.trim());
   assert(lesson.strategy.steps.length>=2 && lesson.strategy.transfer);
   if(lesson.visual)assert(lesson.visual.caption);
   assert(lesson.trim.split(/\s+/).length<=22);
   assert.equal(c.window.SAT_WORKED_NOTES[testId][qid][0],lesson.reason);
   assert.equal(c.window.SAT_CLASS_TRIMS[testId][qid],lesson.trim);
   const html=c.window.SAT_PREP_QUALITY.renderLesson(lesson,q,keys[qid],`${testId}-${qid}`);
   const disputed=Object.values(lesson.distractors).filter(v=>v.status==='disputed').length;
   assert.equal((html.match(/Where it fails\./g)||[]).length,(unresolved?4:3)-disputed);
   if(unresolved)assert(html.includes('Source repair required.') && !html.includes('Independent answer null') && !html.includes('quality-correct'));
   assert.equal((html.match(/Also defensible — source ambiguity/g)||[]).length,disputed);
   if(disputed)assert(html.includes('Source answer overlap.')&&html.includes('Keyed answer'));
   assert.equal((html.match(/class="quality-choice /g)||[]).length,4);
   assert(!/\bundefined\b/.test(html));
   if(lesson.reviewNote)assert(html.includes('Text review.'));
   reviewed++;
  }
 }
 assert.equal(entry.complete,entry.reviewed===entry.total);
 if(entry.complete)complete++;
}
assert.equal(total,731);assert.equal(coverage.total,total);assert.equal(coverage.reviewed,reviewed);
if(process.argv.includes('--require-scope')){
 const scope=JSON.parse(fs.readFileSync(path.join(prep,'quality-scope.json')));
 assert.equal(coverage.reviewScope.selectedTotal,scope.selectedTotal);
 let selectedCount=0;
 for(const [tid,ids] of Object.entries(scope.selectedQuestionIds)){
  for(const qid of ids){assert(coverage.sets[tid].questionIds.includes(qid),`${tid} ${qid}: selected harder question pending`);selectedCount++;}
 }
 for(const [tid,ids] of Object.entries(scope.baselineQuestionIds))for(const qid of ids)assert(coverage.sets[tid].questionIds.includes(qid),'Completed work must be retained');
 assert.equal(selectedCount,33);assert.equal(coverage.reviewScope.selectedReviewed,selectedCount);assert(coverage.reviewScope.complete);
 assert.equal(coverage.reviewScope.retainedEarlierNotes,total-reviewed);
 assert(reviewed>=scope.baselineReviewed+selectedCount,'The completed scope must be retained; later selective upgrades are allowed.');
 assert.equal(coverage.answerKeyConflicts.length,1);
 const conflict=coverage.answerKeyConflicts[0];assert.equal(conflict.testId,'november2026-practice1');assert.equal(conflict.questionId,'m2q12');assert.equal(conflict.independent,'C');assert.equal(conflict.supplied,'A');
 assert.equal(coverage.unresolvedSourceIssues.length,1);assert.equal(coverage.unresolvedSourceIssues[0].questionId,'m1q20');
 console.log(`Revised scope complete: ${selectedCount}/${selectedCount} selected harder questions; ${total-reviewed} simpler questions retain earlier notes.`);
}
if(process.argv.includes('--require-complete')){
 assert.equal(reviewed,731,'The approved bank-wide upgrade is not complete yet.');
 assert.equal(complete,15,'Every test must be fully reviewed before completion.');
}
const authored=new Set();
for(const tid of Object.keys(coverage.sets)){
 const p=path.join(prep,'lesson-source',tid+'.json');
 if(fs.existsSync(p))for(const qid of Object.keys(JSON.parse(fs.readFileSync(p))))authored.add(`${tid}:${qid}`);
}
assert(authored.size>0);
// Real loader orchestration: lesson bundle precedes prep engine; failures preserve fallback.
const loader=fs.readFileSync(path.join(root,'shared/load-test.js'),'utf8');
for(const fail of [false,true]){
 const appended=[],alerts=[];
 const context=vm.createContext({window:{SAT_PREP_COVERAGE:coverage,SAT_TESTS:{}},location:{search:'?test=march2026-practice1'},URL,URLSearchParams,document:{currentScript:{src:'https://example.test/pages/SAT/shared/load-test.js',dataset:{mode:'prep'}},createElement(){return {dataset:{},setAttribute(){}};},head:{appendChild(node){appended.push(node);}},querySelector(){return {prepend(node){alerts.push(node);}};}}});
 vm.runInContext(loader,context);
 assert.equal(appended.length,1);appended[0].onload();
 assert.equal(appended.length,2);assert(appended[1].src.endsWith('class-prep/lessons/march2026-practice1.js'));
 if(fail)appended[1].onerror();else appended[1].onload();
 assert.equal(appended.length,3);assert(appended[2].src.endsWith('class-prep/prep.js'));
 assert.equal(alerts.length,fail?1:0);
}
console.log(`Quality bank: ${reviewed}/${total} reviewed questions, ${complete}/15 complete sets, ${choiceAnalyses} individual choice analyses; source integrity, rendering, coverage accounting and per-set loading/fallback passed.`);
