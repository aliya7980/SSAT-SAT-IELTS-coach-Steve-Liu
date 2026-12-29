const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '../pages/SAT');
const ids = fs.readdirSync(root+'/data', {withFileTypes:true}).filter(f=>f.isDirectory()).map(f=>f.name);
const code = fs.readFileSync(root+'/class-prep/prep.js','utf8');
const notesCode = fs.readFileSync(root+'/class-prep/worked-notes.js','utf8');
const trimsCode = fs.readFileSync(root+'/class-prep/class-trims.js','utf8');
const qualityData = fs.readFileSync(root+'/class-prep/quality-lessons.js','utf8');
const qualityCode = fs.readFileSync(root+'/class-prep/quality.js','utf8');
const assets = new URL('https://example.test/pages/SAT/');
function run(id, open) {
 const nodes = new Map();
 const get = key => {
  if(!nodes.has(key)) nodes.set(key, {value:'', innerHTML:'', textContent:'', hidden:false, options:[], add(v){this.options.push(v);}, event:{}, addEventListener(k, fn){this.event[k]=fn;}, querySelectorAll(){return [];}});
  return nodes.get(key);
 };
 const store = {};
 const ctx = vm.createContext({
  window:{SAT_TEST_IDS:ids,SAT_ROOT:assets,SAT_ASSET_BASE:new URL('august-2026/',assets)},
  sessionStorage:{getItem(){return open?'open':null;}},
  localStorage:{getItem(k){return store[k];},setItem(k,v){store[k]=v;}},
  document:{getElementById:get,createElement(){return {set innerHTML(value){this.textContent=value.replace(/<[^>]+>/g,'');}};}},
  Option:function(text,value){this.text=text;this.value=value;},URL,location:{hash:''}
 });
 vm.runInContext(fs.readFileSync(`${root}/data/${id}.js`,'utf8'),ctx);
 vm.runInContext(notesCode,ctx);
 vm.runInContext(trimsCode,ctx);
 vm.runInContext(qualityData,ctx);
 vm.runInContext(qualityCode,ctx);
 const lessonFile = `${root}/class-prep/lessons/${id}.js`;
 if (fs.existsSync(lessonFile)) vm.runInContext(fs.readFileSync(lessonFile,'utf8'),ctx);
 vm.runInContext(fs.readFileSync(root+'/class-prep/quality-coverage.js','utf8'),ctx);
 ctx.window.SAT_ACTIVE_TEST = ctx.window.SAT_TESTS[id];
 vm.runInContext(code,ctx);
 return {get,store,ctx,test:ctx.window.SAT_ACTIVE_TEST};
}
let questionTotal = 0;
let noteTotal = 0;
for (const id of ids) {
 const locked = run(id,false);
 assert.equal(locked.get('prep-questions').innerHTML,'');
 assert(locked.get('sign-in-link').href.endsWith('?test='+id));
 const {get,store,ctx,test}=run(id,true);
 const rows = Object.entries(test.questions).flatMap(([module, list])=>list.map(q=>[module,q]));
 questionTotal+=rows.length;
 const html = get('prep-questions').innerHTML;
 assert.equal((html.match(/class="card prep-question"/g)||[]).length,rows.length);
 for (const [module,q] of rows) {
  const key = `m${module}q${q.n}`;
  assert(html.includes(`id="${key}"`));
  const lesson = ctx.window.SAT_PREP_LESSONS?.[id]?.[key];
  const overlap = lesson && Object.values(lesson.distractors).some(choice=>choice.status==='disputed');
  const label = lesson?.independentAnswer === null ? 'No valid stored option — teacher review' : lesson && lesson.independentAnswer !== test.answerKey[key] ? `Independent answer ${lesson.independentAnswer}` : overlap ? `Keyed answer ${test.answerKey[key]}` : `Answer ${test.answerKey[key]}`;
  assert(html.includes(test.answerKey[key] ? `<h3>${label}</h3>` : '<h3>Answer key pending</h3>'));
  if(/^(?:march|may|june)/.test(id)) {
   assert.equal(ctx.window.SAT_WORKED_NOTES[id][key]?.length,2);
   assert(ctx.window.SAT_WORKED_NOTES[id][key][0].length>45);
  }
  const trim = ctx.window.SAT_CLASS_TRIMS[id]?.[key];
  assert(trim && /[→—]/.test(trim), `${id} ${key}: missing logic trim`);
  assert(trim.split(/\s+/).length <= 22, `${id} ${key}: trim too long`);
  assert(html.includes(trim.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))));
  assert.equal((html.match(/Trim it for class\./g)||[]).length, rows.length);
  for (const img of q.images||[]) {
   assert(html.includes(img.src));
   if(img.caption) assert(html.includes(img.caption));
  }
  if(q.source?.reviewNote) assert(html.includes('Source review.') && html.includes(q.source.reviewNote.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))));
 }
 const notes = ctx.window.SAT_WORKED_NOTES[id];
 for (const key of Object.keys(notes)) {
  assert(rows.some(([m,q])=>`m${m}q${q.n}`===key),`${id} ${key}`);
  noteTotal++;
 }
 get('prep-priority').checked=true;
 get('prep-filters').event.input();
 assert.equal((get('prep-questions').innerHTML.match(/class="card prep-question"/g)||[]).length,Object.keys(notes).length);
 get('prep-priority').checked=false;
 get('prep-search').value='no possible test match expected 12345';
 get('prep-filters').event.input();
 assert(get('prep-questions').innerHTML.includes('No questions match'));
 get('prep-questions').event.input({target:{dataset:{note:'m1q1'},value:'Teaching plan',nextElementSibling:{}}});
 assert.equal(JSON.parse(store[`hd_sat_${id}_prep_notes`]).m1q1,'Teaching plan');
}
assert.equal(questionTotal,731);
assert(noteTotal>=441 && noteTotal<=731);
const entry = fs.readFileSync(root+'/class-prep/index.html','utf8');
assert(entry.indexOf('class-trims.js') < entry.indexOf('../shared/load-test.js'));
const trimContext = vm.createContext({window:{}});
vm.runInContext(trimsCode, trimContext);
const allTrims = Object.values(trimContext.window.SAT_CLASS_TRIMS).flatMap(items=>Object.values(items));
assert.equal(allTrims.length, questionTotal);
// Identical supplied questions may share a trim; unrelated questions may not.
const trimSources = new Map();
for(const id of ids){
 const source=JSON.parse(fs.readFileSync(`${root}/data/${id}/questions.json`,'utf8'));
 for(const [module,questions] of Object.entries(source))for(const q of questions){
  const trim=trimContext.window.SAT_CLASS_TRIMS[id][`m${module}q${q.n}`];
  const identity=JSON.stringify([q.passage,q.prompt,q.choices]);
  if(trimSources.has(trim))assert.equal(identity,trimSources.get(trim),`${id} m${module}q${q.n}: repeated trim for different questions`);
  else trimSources.set(trim,identity);
 }
}
console.log(`Class Prep: ${questionTotal} question cards, ${noteTotal} authored notes, 731 concise question-specific logic trims, sign-in route, worked filter, search, notes storage and image routes passed.`);
