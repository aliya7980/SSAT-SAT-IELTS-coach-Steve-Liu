"""Build browser lessons from individually reviewed editorial records.

This helper formats authored reasoning; it does not infer answers or manufacture
choice analyses from a supplied key. The caller supplies an independently solved
letter, logical units, prediction and each distractor's attraction/error.
"""
from pathlib import Path
import json,hashlib,re
ROOT=Path(__file__).resolve().parents[1]/'pages/SAT'
PREP=ROOT/'class-prep'
def jsdata(path):
 s=path.read_text();return json.loads(s[s.index('{'):s.rindex('}')+1])
STRATEGIES={
 'vocabulary':('Predict the relation before naming the word',['Translate the local clue into a simple meaning before looking at options.','Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity.'],'A plausible topic word still fails if it changes the relationship.'),
 'purpose':('Separate the paragraph’s job from one supporting detail',['Label the opening, example and final claim by function.','Choose the purpose that covers their relationship without inventing history, advocacy or a new subject.'],'An example explains the main purpose; it is not automatically the purpose itself.'),
 'structure':('Describe moves in order',['Reduce each major sentence to its argumentative job.','Match every move, in sequence; reject a choice that gets the opening right but invents the ending.'],'A description of the topic is weaker than an accurate description of how the argument develops.'),
 'main':('Match subject, central claim and scope',['State the repeated topic and the claim connecting the supporting details.','Reject an answer that substitutes one example, adds an unsupported cause, or broadens beyond the passage.'],'A central idea must explain why the details belong together.'),
 'evidence':('Test every part of the exact claim',['Turn the claim into separate conditions the evidence must satisfy.','Compare each candidate with those conditions; shared subject matter alone establishes no support.'],'Evidence for half a compound claim is not enough.'),
 'graph':('Match label, coordinate and required condition',['Translate the claim into a concrete test such as zero, greater than, or change over time.','Find the named series and coordinate before comparing values; verify every time or group named.'],'Do not replace “absent” with “small,” or a range with an invented exact value.'),
 'inference':('Carry the stated relationship one step further',['Connect only the facts and mechanism actually provided.','Choose the smallest conclusion that follows; reject invented timing, quantities or causes.'],'A plausible outside fact is not an inference unless the supplied premises license it.'),
 'grammar':('Locate the controlling structure',['Strip away intervening modifiers and identify the controlling subject, verb or clause.','Compare what each choice changes and restore the complete sentence to check that structure.'],'A nearby plural noun or natural-sounding phrase does not determine the required form.'),
 'boundaries':('Classify both sides of the proposed boundary',['Mark the complete clause and any dependent clause or appositive around the blank.','Test the punctuation against that structure before judging rhythm or length.'],'Long sentences do not automatically need a semicolon; grammatical units determine the boundary.'),
 'transition':('Name the relationship between claims',['Restate the ideas on each side without the transition.','Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective.'],'Repeated topic words cannot by themselves establish the relationship.'),
 'synthesis':('Translate the requested goal into answer conditions',['Identify whether the task asks for a definition, example, contrast, generalization or complication.','Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient.'],'Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer.'),
 'cross':('Match claim, author and target',['State each author’s position on the exact shared issue.','Test whether the response assigns each view to the right author and preserves its strength and scope.'],'A phrase copied from one text can be wrong when assigned to the other author.')
}
DOMAINS={'vocabulary':('Craft and Structure','Words in Context'),'purpose':('Craft and Structure','Text Structure and Purpose'),'structure':('Craft and Structure','Text Structure and Purpose'),'main':('Information and Ideas','Central Ideas and Details'),'evidence':('Information and Ideas','Command of Evidence · Textual'),'graph':('Information and Ideas','Command of Evidence · Quantitative'),'inference':('Information and Ideas','Inferences'),'grammar':('Standard English Conventions','Form, Structure, and Sense'),'boundaries':('Standard English Conventions','Boundaries'),'transition':('Expression of Ideas','Transitions'),'synthesis':('Expression of Ideas','Rhetorical Synthesis'),'cross':('Craft and Structure','Cross-Text Connections')}
class Author:
 def __init__(self,test_id):
  self.id=test_id;folder=ROOT/'data'/test_id
  self.questions=json.loads((folder/'questions.json').read_text());self.keys=json.loads((folder/'answer-key.json').read_text())['answers']
  self.notes=jsdata(PREP/'worked-notes.js').get(test_id,{})
  self.trims=jsdata(PREP/'class-trims.js').get(test_id,{})
  self.lessons={}
  p=PREP/'lesson-source'/f'{test_id}.json'
  if p.exists():self.lessons=json.loads(p.read_text())
 def add(self,qid,answer,kind,title,pattern,units,prediction,wrong,tempting,ask,*,reason=None,trim=None,related=None,caution=None,strategy=None,teacher=None,visual=None):
  m,n=qid[1:].split('q');q=self.questions[m][int(n)-1]
  assert (answer is None or answer in 'ABCD') and set(wrong)==set('ABCD')-{answer},qid
  if reason is None:reason=self.notes[qid][0]
  trim=trim or self.trims[qid];assert len(trim.split())<=22,(qid,trim)
  breakdown=[dict(role=r,anchor=a,meaning=t) for r,a,t in units];assert len(breakdown)>=2
  distractors={}
  for letter,(tag,appeal,error) in wrong.items():
   assert all([tag,appeal,error]);distractors[letter]=dict(tag=tag,appeal=appeal,error=error)
  name,steps,transfer=STRATEGIES[kind];domain,skill=DOMAINS[kind]
  lesson=dict(title=title,domain=domain,skill=skill,pattern=pattern,task=prediction,independentAnswer=answer,keyAtReview=self.keys[qid],breakdown=breakdown,prediction=prediction,reason=reason,visual=visual or dict(kind='logic',caption='Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.',nodes=[dict(label=u['role'],text=u['anchor']) for u in breakdown],contrast=trim),distractors=distractors,tempting=tempting,strategy=strategy or dict(name=name,steps=steps,transfer=transfer),trim=trim,teacher=teacher or dict(method='Build the labeled chain: '+' → '.join(x[1] for x in units)+'. Then ask students to predict the required relationship before revealing choices.',misconception=wrong[tempting][1]+' '+wrong[tempting][2],prompt=ask,check='Ask students to reject '+tempting+' by identifying its exact failed condition, then explain the deciding evidence for '+str(answer or 'source review')+'.'),correctEvidence=units[-1][1]+' — '+units[-1][2],reviewStatus='reviewed')
  if related:lesson['related']=related
  if caution:lesson['reviewNote']=caution
  if answer is None:
   assert caution and reason,qid
   lesson['sourceIssue']='No valid option in stored question'
   lesson['teacher']['check']='Ask students to identify the defect in each supplied completion. Do not present the scoring key as a valid grammatical solution.'
  payload=[q['passage'],q['prompt'],q['choices'],q.get('images',[])];lesson['sourceSnapshotHash']=hashlib.sha256(json.dumps(payload,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
  if visual is None:
   if kind in ['vocabulary','synthesis','main']:lesson['visual']=None
   elif kind in ['grammar','boundaries']:lesson['visual']['kind']='syntax'
   elif kind=='graph':lesson['visual']['kind']='evidence-table'
   elif kind=='transition':lesson['visual']['kind']='relation'
  self.lessons[qid]=lesson
 def save(self):
  out=PREP/'lesson-source';out.mkdir(exist_ok=True)
  (out/(self.id+'.json')).write_text(json.dumps(self.lessons,ensure_ascii=False,indent=2)+'\n')
  print(self.id,len(self.lessons),'authored lessons saved')
