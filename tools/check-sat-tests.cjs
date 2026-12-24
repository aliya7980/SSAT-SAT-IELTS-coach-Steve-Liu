const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'../pages/SAT');
const ids=['august2026','september2026-practice1','october2026-practice1', 'november2026-practice1', 'december2026-practice1', 'december2026-practice2', 'december2026-practice3', 'june2026-practice1', 'june2026-practice2', 'june2026-practice3', 'may2026-practice1', 'may2026-practice2', 'march2026-practice1', 'march2026-practice2', 'march2026-practice3'];
const configs={};for(const id of ids){const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'data',id+'.js'),'utf8'),c);configs[id]=c.window.SAT_TESTS[id];const test=configs[id];assert.equal(test.id,id);for(const m of Object.keys(test.questions)){assert.equal(test.questions[m].length,id==='march2026-practice3'?19:id==='june2026-practice3'?(m==='1'?23:14):27);test.questions[m].forEach((q,i)=>{assert.equal(q.n,i+1);assert(q.passage&&q.prompt);assert.equal(q.choices.length,4);for(const img of q.images||[])assert(fs.existsSync(path.join(root,'august-2026',img.src)),img.src);});}for(const [k,a]of Object.entries(test.answerKey)){assert(/^m[12]q([1-9]|1[0-9]|2[0-7])$/.test(k));assert(/^[ABCD]$/.test(a));}}
assert.equal(Object.keys(configs.august2026.answerKey).length,54);assert.equal(Object.keys(configs['september2026-practice1'].answerKey).length,54);
const manifest=JSON.parse(fs.readFileSync(path.join(root,'data/september2026-practice1/visual-manifest.json')));assert.equal(manifest.length,5);for(const row of manifest){const q=configs['september2026-practice1'].questions[row.module][row.questionNumber-1];assert(q.images.some(img=>img.src===row.imageFilename));assert.equal(q.source.pdfPageNumber,row.sourcePdfPageNumber);assert.equal(row.sourcePdfPageIndex,row.sourcePdfPageNumber-1);}
const memory={hd_sat_key:JSON.stringify({'m1q1':'A'}),hd_sat_attempts:'[]'};
function context(id,search=''){
 const elements={};function el(name){return elements[name]??={value:'missed',innerHTML:'',textContent:'',hidden:true,options:[{}],dataset:{},style:{},classList:{add(){},remove(){}},appendChild(){},addEventListener(){},querySelector(){return {addEventListener(){}};}};}
 const c={window:{createSATTeacherInk:()=>({unlock(){c.inkUnlocked=true;},render(key){c.inkQuestion=key;}}),SAT_ACTIVE_TEST:configs[id],SAT_ROOT:new URL('http://localhost/pages/SAT/'),SAT_ASSET_BASE:new URL('http://localhost/pages/SAT/august-2026/'),print(){}},document:{body:{dataset:{}},getElementById:el,querySelector:el,querySelectorAll:()=>[],createElement:()=>el('created'+Math.random())},localStorage:{getItem:k=>memory[k]??null,setItem:(k,v)=>memory[k]=v,removeItem:k=>delete memory[k]},location:{search,assign:url=>c.destination=url},URL,URLSearchParams,clearInterval(){},setInterval(){return 1;},alert(){},console};vm.createContext(c);return {c,elements};
}
const engine=fs.readFileSync(path.join(root,'shared/test.js'),'utf8'),review=fs.readFileSync(path.join(root,'shared/results.js'),'utf8');
for(const id of ids){
 const {c,elements}=context(id);vm.runInContext(engine,c);
 const modules=Object.keys(configs[id].questions);
 const total=Object.keys(configs[id].answerKey).length;
 const questionCount=modules.reduce((sum,m)=>sum+configs[id].questions[m].length,0);
 const pendingCount=questionCount-total;
 const lastModule=modules.at(-1),lastNumber=configs[id].questions[lastModule].at(-1).n;
 vm.runInContext(`state.name='Student';state.answers={1:{},2:{}};moduleNumbers.forEach(m=>QUESTIONS[m].forEach(q=>state.answers[m][q.n]=getKey()['m'+m+'q'+q.n]||'B'));state.answers[1][1]=getKey().m1q1==='A'?'B':'A';delete state.answers[moduleNumbers.at(-1)][QUESTIONS[moduleNumbers.at(-1)].at(-1).n];renderQuestion();`,c);
 assert.equal(c.inkQuestion,`${id}:m1q1`);
 c.document.getElementById('teacherCode').value='wrong';elements.teacherLoginBtn.onclick();assert(!c.inkUnlocked);
 c.document.getElementById('teacherCode').value='1201';elements.teacherLoginBtn.onclick();assert(c.inkUnlocked);
 elements.exitTeacher.onclick();assert.equal(c.inkQuestion,`${id}:m1q1`);
 assert(memory[`hd_sat_${id}_progress`]);assert.equal(JSON.parse(memory[`hd_sat_${id}_progress`]).testId,id);
 for(const module of modules){
  vm.runInContext('state.index=QUESTIONS[state.module].length-1;renderQuestion()',c);
  elements.nextBtn.onclick();
  assert.equal(elements.submitModuleBtn.textContent,Number(module)<modules.length?'Submit Module 1 and Continue':'Submit Test');
  elements.submitModuleBtn.onclick();
 }
 assert(!memory[`hd_sat_${id}_progress`]);assert(c.destination.includes('test='+id));
 const attempt=JSON.parse(memory[`hd_sat_${id}_attempts`])[0];assert.equal(attempt.testId,id);assert.equal(attempt.totalKnown,total);assert.equal(attempt.correct,total-2);
 c.location.search=new URL(c.destination).search;vm.runInContext(review,c);assert(elements.questionReview.innerHTML.includes('Question '+lastNumber));
 assert(elements.resultSummary.innerHTML.includes(`${total-2} / ${total}`));assert.equal((elements.questionReview.innerHTML.match(/<details /g)||[]).length,pendingCount?questionCount:2);
 elements.reviewFilter.value='missed';elements.reviewFilter.onchange();assert.equal((elements.questionReview.innerHTML.match(/<details /g)||[]).length,2+pendingCount);
 elements.reviewFilter.value='all';elements.reviewFilter.onchange();assert.equal((elements.questionReview.innerHTML.match(/<details /g)||[]).length,modules.reduce((sum,m)=>sum+configs[id].questions[m].length,0));
 console.log(id+': data, submit, results, pending keys, and filters passed');
}
assert.equal(JSON.parse(memory.hd_sat_august2026_attempts).length,1);assert.equal(JSON.parse(memory['hd_sat_september2026-practice1_attempts']).length,1);
// Saved responses from before the September key arrived now receive full scoring.
const id=ids[1];
const oldAttempt=JSON.parse(memory[`hd_sat_${id}_attempts`])[0];
oldAttempt.answerKey={};oldAttempt.totalKnown=0;oldAttempt.correct=0;oldAttempt.accuracy='—';
memory[`hd_sat_${id}_attempts`]=JSON.stringify([oldAttempt]);
const {c,elements}=context(id);vm.runInContext(review,c);
assert(elements.resultSummary.innerHTML.includes('52 / 54'));
// Retain correct pending-key behavior for future tests without guessing answers.
const suppliedKey=configs[id].answerKey;configs[id].answerKey={};
const pending=context(id);vm.runInContext(review,pending.c);
assert(pending.elements.resultSummary.innerHTML.includes('Answer key pending'));
assert(!pending.elements.questionReview.innerHTML.includes(' · Correct answer'));
configs[id].answerKey=suppliedKey;
// Resume preserves answers, timer, and test identity.
const resume=context(id);vm.runInContext(engine,resume.c);vm.runInContext(`state.name='Resume';state.module=2;state.index=8;state.seconds[2]=123;state.answers[2][9]='D';saveProgress();`,resume.c);const resumed=context(id);vm.runInContext(engine,resumed.c);resumed.elements.resumeBtn.onclick();assert.equal(vm.runInContext('state.seconds[2]',resumed.c),123);assert.equal(vm.runInContext('state.answers[2][9]',resumed.c),'D');
console.log('Cross-test isolation, legacy August migration, later-key scoring, resume, and five visual mappings passed.');

const septemberExpected=['ADCDDABBABDCBCBAADDDBBDCADB','CDBDCDDBCCBBABADDBCD CDBACBC'.replace(/ /g,'')];
for(let m=1;m<=2;m++)assert.equal(Array.from({length:27},(_,i)=>configs[ids[1]].answerKey[`m${m}q${i+1}`]).join(''),septemberExpected[m-1]);
console.log('All 54 teacher-supplied September answer mappings verified.');

// August snapshots saved before image restoration must still show all four visuals.
const oldAugust=JSON.parse(memory.hd_sat_august2026_attempts)[0];
for(const module of [1,2])for(const question of oldAugust.questions[module])delete question.images;
memory.hd_sat_august2026_attempts=JSON.stringify([oldAugust]);
const restored=context('august2026');vm.runInContext(review,restored.c);
restored.elements.reviewFilter.value='all';restored.elements.reviewFilter.onchange();
for(const name of ['m1q10','m1q12','m2q10','m2q12'])assert(restored.elements.questionReview.innerHTML.includes('/images/august2026/'+name+'.png'));
console.log('Four restored August visuals are present in current data and older saved reviews.');

const octoberExpected=['ABCDBBCABBACADC BBAABCBBBCDA'.replace(/ /g,''),'AABCBAACDABDCABCCDCAABCDCAD'];
for(let m=1;m<=2;m++)assert.equal(Array.from({length:27},(_,i)=>configs['october2026-practice1'].answerKey[`m${m}q${i+1}`]).join(''),octoberExpected[m-1]);
const octoberManifest=JSON.parse(fs.readFileSync(path.join(root,'data/october2026-practice1/visual-manifest.json')));
assert.equal(octoberManifest.length,5);
for(const image of octoberManifest){
 const question=configs['october2026-practice1'].questions[image.module][image.questionNumber-1];
 assert(question.images.some(i=>i.src===image.imageFilename));
 assert.equal(question.source.pdfPageNumber,image.sourcePdfPageNumber);
 assert.equal(image.sourcePdfPageIndex,image.sourcePdfPageNumber-1);
}
assert(configs['october2026-practice1'].questions[1][11].choices[3].startsWith('those that filed Form 4720'));
assert.equal(configs['october2026-practice1'].questions[1][11].source.pdfPages.join(','),'8,9');
assert.equal(JSON.parse(memory['hd_sat_october2026-practice1_attempts']).length,1);
console.log('October: 54 source key mappings, five visuals, cross-page choice D, and isolated storage verified.');

// November answers are copied from the supplied answer listing, without explanations.
const novemberId='november2026-practice1';
const novemberExpected=['AAACAACDDDACAACBCDACBCBBCCA','BADBCCBDBABACDDAADABABADABD'];
assert.equal(Object.keys(configs[novemberId].answerKey).length,54);
for(let m=1;m<=2;m++)assert.equal(Array.from({length:27},(_,i)=>configs[novemberId].answerKey[`m${m}q${i+1}`]).join(''),novemberExpected[m-1]);
const novemberManifest=JSON.parse(fs.readFileSync(path.join(root,'data',novemberId,'visual-manifest.json')));
assert.equal(novemberManifest.length,3);
for(const image of novemberManifest){
 const question=configs[novemberId].questions[image.module][image.questionNumber-1];
 assert(question.images.some(i=>i.src===image.imageFilename));
 assert.equal(question.source.pdfPageNumber,image.sourcePdfPageNumber);
 assert.equal(image.sourcePdfPageIndex,image.sourcePdfPageNumber-1);
 assert(image.imageWidth>=780);
}
assert(configs[novemberId].questions[2][5].passage.includes('<u>Yet Zuni'));
for(const m of [1,2])for(const question of configs[novemberId].questions[m]){
 if(['Words in Context','Standard English Conventions','Transitions'].includes(question.skill))assert(question.passage.includes('_____'),`November M${m} Q${question.n}: missing blank`);
}
assert.equal(JSON.parse(memory[`hd_sat_${novemberId}_attempts`]).length,1);
console.log('November: 54 supplied answers, three source visuals, blanks, underlining, and isolated storage verified.');

const decemberId = 'december2026-practice1';
const december = configs[decemberId];
const decemberExpected = ['CBBB CABAAACACDDCBAADBADBDCB', 'BCDDCCCBADDCCBBBCDADBCBCBCA'];
for (const module of [1, 2]) {
 const letters = december.questions[module].map(question => december.answerKey[`m${module}q${question.n}`]).join('');
 assert.equal(letters, decemberExpected[module - 1].replace(/ /g, ''));
}
const decemberManifest = JSON.parse(fs.readFileSync(path.join(root, 'data', decemberId, 'visual-manifest.json')));
assert.deepEqual(decemberManifest.map(image => [image.module, image.questionNumber, image.sourcePdfPageNumber]), [[1, 9, 12], [1, 11, 14], [2, 10, 33]]);
for (const image of decemberManifest) {
 const question = december.questions[image.module][image.questionNumber - 1];
 assert(question.images.some(visual => visual.src === image.imageFilename));
 assert.equal(question.source.pdfPageNumber, image.sourcePdfPageNumber);
}
assert(december.questions[2][3].passage.includes('<u>pine from your own yard</u>'));
assert.equal(JSON.parse(memory[`hd_sat_${decemberId}_attempts`]).length, 1);
console.log('December: 54 supplied answers, three source visuals, and isolated storage verified.');

const newDecemberSets = [
 {id:'december2026-practice2', key:['BBCDACDCBACBADCADABCCDCDCDA','ACBDBBDDDCAACAACDCBBDCACBBC'], visuals:[[1,9,13],[1,11,15],[2,11,36],[2,13,38]]},
 {id:'december2026-practice3', key:['AACCDBCACBBCBAABCDBADCADDBA'], visuals:[]}
];
for (const {id,key,visuals} of newDecemberSets) {
 const test = configs[id];
 assert.equal(Object.keys(test.questions).length, key.length);
 assert.equal(Object.keys(test.answerKey).length, 27 * key.length);
 const manifest = JSON.parse(fs.readFileSync(path.join(root,'data',id,'visual-manifest.json')));
 assert.deepEqual(manifest.map(row => [row.module,row.questionNumber,row.sourcePdfPageNumber]), visuals);
 for (const row of manifest) {
  assert(test.questions[row.module][row.questionNumber-1].images.some(img => img.src === row.imageFilename));
 }
 for (const [index, letters] of key.entries()) {
  const module = index+1;
  assert.equal(test.questions[module].map(q => test.answerKey[`m${module}q${q.n}`]).join(''),letters);
  for (const q of test.questions[module]) {
   assert(!/wechat|hdfedu|sat_\s*\d|additional SAT study materials|<a\b/i.test([q.passage,q.prompt,...q.choices].join('\n')));
  }
 }
 assert.equal(JSON.parse(memory[`hd_sat_${id}_attempts`]).length,1);
}
console.log('December Suites 2 and 3: answer keys, crop mappings and ad removal verified.');

const vendorContact = /wechat|hdfedu|haodefen|shishengshuo|sat_\s*\d|additional SAT\s+study materials/i;
for (const id of ids) {
 for (const question of Object.values(configs[id].questions).flat()) {
  assert(!vendorContact.test([question.passage, question.prompt, ...question.choices].join('\n')), `${id} Q${question.n}`);
 }
}
const legacyAttemptKey = 'hd_sat_september2026-practice1_attempts';
const legacyAttempts = JSON.parse(memory[legacyAttemptKey]);
legacyAttempts[0].questions[1][0].passage = 'Start. (For additional SAT study materials, contact wechat: 13311268274.) End.';
memory[legacyAttemptKey] = JSON.stringify(legacyAttempts);
const legacyReview = context('september2026-practice1');
vm.runInContext(review, legacyReview.c);
legacyReview.elements.reviewFilter.value = 'all';
legacyReview.elements.reviewFilter.onchange();
assert(legacyReview.elements.questionReview.innerHTML.includes('Start. End.'));
assert(!vendorContact.test(legacyReview.elements.questionReview.innerHTML));
console.log('Vendor promotions absent from all mock tests and filtered from older results snapshots.');

// June imports: preserve exact source counts, answer mappings, crops, and review flags.
const juneExpected = {
 'june2026-practice1': [
  'B C A A C A C C D C D B C B C B B B D D C C C C B D C',
  'B C B C C A B A D D D B B A A C D D B C C C C A A C C'
 ],
 'june2026-practice2': [
  'B B B B B B B B C B C B C A C B A B B B C B C C C C C',
  'B B B B C C D B C C C C B C B A C C C D B B A B B B C'
 ],
 'june2026-practice3': [
  'B A A A C D C D A A D B B D C B D A A A C C D',
  'C B A B A B D B A D A B B D'
 ]
};
for (const [testId, modules] of Object.entries(juneExpected)) {
 const test = configs[testId];
 modules.forEach((expected, index) => {
  assert.equal(test.questions[index + 1].map(q => test.answerKey[`m${index+1}q${q.n}`] || '?').join(' '), expected);
 });
 const visuals = JSON.parse(fs.readFileSync(path.join(root, 'data', testId, 'visual-manifest.json')));
 assert.equal(visuals.length, testId.endsWith('1') ? 4 : 3);
 for (const visual of visuals) {
  const question = test.questions[visual.module][visual.questionNumber - 1];
  assert(question.images.some(img => img.src === visual.imageFilename));
  assert.equal(question.source.pdfPageNumber, visual.sourcePdfPageNumber);
  assert.equal(visual.sourcePdfPageIndex, visual.sourcePdfPageNumber - 1);
 }
 for (const list of Object.values(test.questions)) for (const question of list) {
  if (['Standard English Conventions', 'Transitions', 'Inferences'].includes(question.skill)) assert(question.passage.includes('_____'));
  assert(!/wechat|sat_\d|hdfedu|HaoDeFen|Shishengshuo|contact vx:/i.test(JSON.stringify(question)));
 }
 for (const route of ['index', 'results', 'teacher']) {
  const html = fs.readFileSync(path.join(root, `june-2026-suite-${testId.at(-1)}`, route+'.html'), 'utf8');
  assert(html.includes(`data-default-test="${testId}"`));
 }
}
assert.equal(configs['june2026-practice1'].answerKey.m2q15,'A');
assert(configs['june2026-practice1'].questions[2][14].source.reviewNote.includes('editorial key correction'));
assert(configs['june2026-practice3'].questions[1][10].source.reviewNote.includes('category mapping'));
console.log('June Suites 1–3: 145 questions, 145 scored keys, ten source crops, source review flags, and entry routes passed.');
const catalog = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const testId of Object.keys(juneExpected)) {
 for (const route of ['index', 'results', 'teacher']) assert(catalog.includes(`june-2026-suite-${testId.at(-1)}/${route}.html?test=${testId}`));
}
for (const directory of fs.readdirSync(root, {withFileTypes:true}).filter(entry=>entry.isDirectory())) {
 for (const name of ['index.html', 'teacher.html', 'authentic_sat_2026_august_asia_pacific_answers.html']) {
  const file = path.join(root, directory.name, name);
  if (!fs.existsSync(file)) continue;
  const picker = fs.readFileSync(file, 'utf8').match(/<select id="testSelector">([\s\S]*?)<\/select>/);
  if (!picker) continue;
  const options = [...picker[1].matchAll(/<option value="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(options, ['march2026-practice1', 'march2026-practice2', 'march2026-practice3', 'may2026-practice1', 'may2026-practice2', 'june2026-practice1', 'june2026-practice2', 'june2026-practice3', ...ids.filter(id=>!id.startsWith('june')&&!id.startsWith('may')&&!id.startsWith('march'))], file);
 }
}
console.log('Catalog links and every student/teacher test selector contain all fifteen distinct sets.');

// Repairs appear in test, prep, and old completed reviews without rewriting saved answers.
const chartQuestion = configs['june2026-practice3'].questions[1][10];
const chartContext = context('june2026-practice3');
vm.runInContext(engine, chartContext.c);
chartContext.c.captionQuestion = chartQuestion;
assert(vm.runInContext('questionImages(captionQuestion)', chartContext.c).includes(chartQuestion.images[0].caption));
for (const [testId, module, number, originalText] of [
 ['june2026-practice2', 2, 15, 'the concept of authorship and the happiness associated with the author’s role are mediated by the contexts within which works are written and published.'],
 ['june2026-practice3', 2, 10, 'but much of the landscape in this area is noticeably susceptible']
]) {
 const storageKey = `hd_sat_${testId}_attempts`;
 const saved = JSON.parse(memory[storageKey]);
 const question = saved[0].questions[module][number-1];
 const selected = saved[0].answers[module][number];
 delete question.source.revision;
 if (testId.endsWith('2')) question.choices[1] = originalText;
 else question.passage = question.passage.replace('but much of the landscape in this area appears suitable for these cacti', originalText);
 saved[0].questions[1][0].passage += ' Unrevised snapshot detail.';
 memory[storageKey] = JSON.stringify(saved);
 const before = memory[storageKey];
 const repaired = context(testId);
 vm.runInContext(review, repaired.c);
 repaired.elements.reviewFilter.value = 'all';
 repaired.elements.reviewFilter.onchange();
 const html = repaired.elements.questionReview.innerHTML;
 assert(!html.includes(originalText));
 assert(html.includes('documented source correction'));
 assert(html.includes('Unrevised snapshot detail.'));
 assert.equal(memory[storageKey], before);
 assert.equal(JSON.parse(memory[storageKey])[0].answers[module][number], selected);
 if (testId.endsWith('3')) assert(html.includes(chartQuestion.images[0].caption));
}
const correctedKeyStorage = 'hd_sat_june2026-practice1_attempts';
const keyAttempt = JSON.parse(memory[correctedKeyStorage]);
delete keyAttempt[0].answerKey.m2q15;
keyAttempt[0].answers[2][15] = 'A';
memory[correctedKeyStorage] = JSON.stringify(keyAttempt);
const keyReview = context('june2026-practice1');
vm.runInContext(review, keyReview.c);
assert(keyReview.elements.resultSummary.innerHTML.includes('52 / 54'));
console.log('Restored chart captions, repaired older question snapshots, current-key rescoring, and unchanged saved responses passed.');

const mayExpected = {
 'may2026-practice1': [
  'D A D A D A C A D C C A D A B B B D B A C B C A B D A',
  'C D B A C A B A C B D C B B B A B D D C D D B D C D B'
 ],
 'may2026-practice2': [
  'B B B B A A D B C D B D B D D C B B B B B A D B A A C',
  'D D A B A C B A C A B B D A D B A A C A B A A B A C B'
 ]
};
for (const [testId, keys] of Object.entries(mayExpected)) {
 const test = configs[testId];
 assert.equal(Object.keys(test.answerKey).length,54);
 keys.forEach((key,m)=>assert.equal(test.questions[m+1].map(q=>test.answerKey[`m${m+1}q${q.n}`]).join(' '),key));
 const visualRows=JSON.parse(fs.readFileSync(path.join(root,'data',testId,'visual-manifest.json')));
 assert.equal(visualRows.length,testId.endsWith('1')?3:4);
 for(const row of visualRows){
  const q=test.questions[row.module][row.questionNumber-1];
  assert(q.images.some(img=>img.src===row.imageFilename));
  assert.equal(q.source.pdfPageNumber,row.sourcePdfPageNumber);
 }
 for(const list of Object.values(test.questions))for(const q of list){
  if(['Standard English Conventions','Transitions','Inferences'].includes(q.skill))assert(q.passage.includes('_____'));
  if(q.prompt.includes('underlined'))assert(q.passage.includes('<u>'));
  assert(!/wechat|HDF institution|sat_\d|Shishengshuo/i.test(q.passage));
 }
 for(const route of ['index','results','teacher']){
  const relative=`may-2026-suite-${testId.at(-1)}/${route}.html`;
  assert(catalog.includes(`${relative}?test=${testId}`));
  assert(fs.readFileSync(path.join(root,relative),'utf8').includes(`data-default-test="${testId}"`));
 }
}
assert(configs['may2026-practice1'].questions[1][11].passage.includes('core components'));
assert(configs['may2026-practice1'].questions[2][10].images[0].caption.includes('Lake Baikal'));
assert.equal(configs['may2026-practice2'].answerKey.m1q25,'A');
assert(catalog.indexOf('<h2>May 2026 Suite 1')<catalog.indexOf('<h2>June 2026 Suite 1'));
console.log('May Suites 1–2: 108 source keys, seven direct crops, complete blanks/underlining, source repairs, and chronological routes passed.');

// March uses source counts: two full suites and the 19-question standalone Suite 3.
const marchExpected = {
 'march2026-practice1': [
  'C D B A C D D B A A D B A C D D C C B C C B D B B C C',
  'D B B C D A C A B D C B C D D B C B B B D C C D C B D'
 ],
 'march2026-practice2': [
  'B A B C B D D A D D C A A D C C A D C B D B D D B C A',
  'A A D A A A C C A D C D D B D B C C D A A A A C C B C'
 ],
 'march2026-practice3': ['D B B D D C B C A C B C D B C C B C D']
};
for(const [testId,keys] of Object.entries(marchExpected)) {
 const test=configs[testId];
 assert.equal(Object.keys(test.questions).length,keys.length);
 assert.equal(Object.keys(test.answerKey).length,testId.endsWith('3')?19:54);
 keys.forEach((expected,m)=>assert.equal(test.questions[m+1].map(q=>test.answerKey[`m${m+1}q${q.n}`]).join(' '),expected));
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'data',testId,'visual-manifest.json')));
 assert.equal(manifest.length,testId.endsWith('3')?0:3);
 for(const row of manifest){
  const q=test.questions[row.module][row.questionNumber-1];
  assert(q.images.some(img=>img.src===row.imageFilename));
  assert.equal(q.source.pdfPageNumber,row.sourcePdfPageNumber);
  assert.equal(q.source.printedPageNumber,row.printedPageNumber);
  assert.equal(row.sourcePdfPageIndex,row.sourcePdfPageNumber-1);
 }
 for(const list of Object.values(test.questions)) for(const q of list){
  if(['Standard English Conventions','Transitions','Inferences'].includes(q.skill)) assert(q.passage.includes('_____'),`${testId} ${q.n}: blank`);
  if(q.prompt.includes('underlined')) assert(q.passage.includes('<u>'));
  assert(!/wechat|HDF institution|sat_\d|Shishengshuo|whx111|mailto:|haodefen/i.test(JSON.stringify(q)));
  assert(!/•\s*•/.test(q.passage));
 }
 for(const route of ['index','results','teacher']){
  const relative=`march-2026-suite-${testId.at(-1)}/${route}.html`;
  assert(catalog.includes(`${relative}?test=${testId}`));
  assert(fs.readFileSync(path.join(root,relative),'utf8').includes(`data-default-test="${testId}"`));
 }
 const source=JSON.parse(fs.readFileSync(path.join(root,'data',testId,'source-metadata.json')));
 assert.equal(source.sources.length,2);
 assert(source.sources.every(item=>item.filename.endsWith('.pdf')&&item.libraryFileId&&item.sha256.length===64));
 assert.deepEqual(source.answerKeyDiscrepancies,[]);
}
assert.deepEqual(configs['march2026-practice2'].questions[2][15].choices,['return','return;','return.','return,']);
assert(configs['march2026-practice1'].questions[2][9].passage.includes('⁸⁷Sr/⁸⁶Sr'));
assert(configs['march2026-practice2'].questions[2][0].passage.includes('Night is worn.\nAnd the morn'));
assert(!configs['march2026-practice2'].questions[2][12].images[0].caption.includes('dominates'));
assert(catalog.indexOf('<h2>March 2026 Suite 1')<catalog.indexOf('<h2>March 2026 Suite 2'));
assert(catalog.indexOf('<h2>March 2026 Suite 2')<catalog.indexOf('<h2>March 2026 Suite 3'));
assert(catalog.indexOf('<h2>March 2026 Suite 3')<catalog.indexOf('<h2>May 2026 Suite 1'));
const registryText=fs.readFileSync(path.join(root,'shared/load-test.js'),'utf8');
const registryIds=JSON.parse(registryText.match(/const known = (\[[^\n]+\]);/)[1].replace(/'/g,'"'));
assert.deepEqual(registryIds.slice(0,5),['march2026-practice1','march2026-practice2','march2026-practice3','may2026-practice1','may2026-practice2']);
console.log('March Suites 1–3: 127 source keys, six direct crops, 19-question single-module flow, source caveats and chronological routes passed.');
