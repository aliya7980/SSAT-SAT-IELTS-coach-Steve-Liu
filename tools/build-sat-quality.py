"""Package reviewed lessons; never generate pedagogy or infer keys here."""
from pathlib import Path
import json,hashlib,re
ROOT=Path(__file__).resolve().parents[1]/'pages/SAT';PREP=ROOT/'class-prep'
def jsdata(path):
 s=path.read_text();return json.loads(s[s.index('{'):s.rindex('}')+1])
lessons=jsdata(PREP/'quality-lessons.js');sources=PREP/'lesson-source';bundles=PREP/'lessons';bundles.mkdir(exist_ok=True)
for p in sorted(sources.glob('*.json')):
 data=json.loads(p.read_text());lessons.setdefault(p.stem,{}).update(data)
 notes=jsdata(PREP/'worked-notes.js');trims=jsdata(PREP/'class-trims.js')
 for qid,lesson in data.items():
  notes.setdefault(p.stem,{})[qid]=[lesson['reason'],lesson['trim']]
  trims.setdefault(p.stem,{})[qid]=lesson['trim']
 for name,value,var in [('worked-notes.js',notes,'SAT_WORKED_NOTES'),('class-trims.js',trims,'SAT_CLASS_TRIMS')]:
  (PREP/name).write_text('window.'+var+' = '+json.dumps(value,ensure_ascii=False,indent=2)+';\n')
 coverage={};conflicts=[];ambiguities=[];source_issues=[]
for folder in sorted((ROOT/'data').glob('*/metadata.json')):
 tid=folder.parent.name;qs=json.loads((folder.parent/'questions.json').read_text());key=json.loads((folder.parent/'answer-key.json').read_text())['answers']
 expected={f'm{m}q{q["n"]}':q for m,items in qs.items() for q in items};data=lessons.get(tid,{})
 for qid,lesson in data.items():
  q=expected[qid];payload=[q['passage'],q['prompt'],q['choices'],q.get('images',[])];digest=hashlib.sha256(json.dumps(payload,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
  assert lesson['sourceSnapshotHash']==digest,(tid,qid,'original question changed; re-review required')
  assert len(lesson['trim'].split())<=22,(tid,qid,'trim too long')
  assert set(lesson['distractors'])==set('ABCD')-{lesson['independentAnswer']},(tid,qid)
  if lesson['independentAnswer'] is None:
   assert lesson.get('sourceIssue') and lesson.get('reviewNote'),(tid,qid,'unresolved source requires explanation')
   source_issues.append(dict(testId=tid,questionId=qid,supplied=key[qid],note=lesson['reviewNote']))
  elif lesson['independentAnswer']!=key[qid]:
   assert lesson.get('reviewNote'),(tid,qid,'key discrepancy requires editorial explanation')
   conflicts.append(dict(testId=tid,questionId=qid,independent=lesson['independentAnswer'],supplied=key[qid],note=lesson['reviewNote']))
 disputed=[dict(questionId=qid,letters=[letter for letter,v in lesson['distractors'].items() if v.get('status')=='disputed'],key=key[qid],note=lesson.get('reviewNote','')) for qid,lesson in data.items() if any(v.get('status')=='disputed' for v in lesson['distractors'].values())]
 ambiguities.extend(dict(testId=tid,**item) for item in disputed)
 coverage[tid]=dict(reviewed=len(data),total=len(expected),complete=len(data)==len(expected),questionIds=list(data))
 if data:
  (bundles/(tid+'.js')).write_text('window.SAT_PREP_LESSONS = window.SAT_PREP_LESSONS || {};\nwindow.SAT_PREP_LESSONS['+json.dumps(tid)+'] = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n')
manifest=dict(reviewed=sum(v['reviewed'] for v in coverage.values()),total=sum(v['total'] for v in coverage.values()),sets=coverage,answerKeyConflicts=conflicts,answerChoiceAmbiguities=ambiguities,unresolvedSourceIssues=source_issues)
scope_path=PREP/'quality-scope.json'
if scope_path.exists():
 scope=json.loads(scope_path.read_text())
 for tid,ids in scope['baselineQuestionIds'].items():
  assert set(ids)<=set(coverage[tid]['questionIds']),(tid,'previously reviewed lessons removed')
 selected=scope['selectedQuestionIds'];pending={tid:[qid for qid in ids if qid not in coverage[tid]['questionIds']] for tid,ids in selected.items()}
 count=sum(map(len,selected.values()));remaining=sum(map(len,pending.values()))
 assert count==scope['selectedTotal']
 manifest['reviewScope']=dict(mode='harder-remaining-questions',baselineReviewed=scope['baselineReviewed'],selectedTotal=count,selectedReviewed=count-remaining,complete=remaining==0,pendingQuestionIds=pending,retainedEarlierNotes=manifest['total']-manifest['reviewed'])
(PREP/'quality-coverage.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(PREP/'quality-coverage.js').write_text('window.SAT_PREP_COVERAGE = '+json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+';\n')
print(f"Reviewed {manifest['reviewed']} / {manifest['total']} questions; {sum(v['complete'] for v in coverage.values())} complete sets; {len(conflicts)} key conflicts; {len(ambiguities)} choice overlaps.")
