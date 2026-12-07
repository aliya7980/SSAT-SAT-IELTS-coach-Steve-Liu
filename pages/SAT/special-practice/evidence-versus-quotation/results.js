(() => {
'use strict';
const P=EvidenceQuotationPractice,key=EVIDENCE_QUOTATION_ANSWER_KEY,answers=P.state.answers;
const total=key.length,answered=answers.filter(Boolean).length,correct=answers.filter((a,i)=>a===key[i]).length;
document.getElementById('resultsStudent').textContent=P.state.studentName||'Your saved practice attempt';
document.getElementById('accuracyCount').textContent=correct+' / '+answered;
document.getElementById('accuracyPercent').textContent=answered?Math.round(correct/answered*100)+'% of answered questions correct':'No questions answered yet';
P.meta(document.getElementById('resultsStats'),[['Answered',answered+' / '+total],['Incorrect',answered-correct],['Unanswered',total-answered]]);
document.getElementById('overallCount').textContent='Full-set total: '+correct+' / '+total+' correct';
const resume=Math.min(total,Math.max(1,P.state.lastQuestion||1));document.getElementById('continuePractice').href='question.html?q='+resume;
for(let i=0;i<total;i++){
 const selected=answers[i],status=selected===null?'Unanswered':selected===key[i]?'Correct':'Incorrect';
 const symbol=status==='Correct'?'✓':status==='Incorrect'?'✕':'—';
 const link=document.createElement('a');link.href='question.html?q='+(i+1);link.className='result-tile '+status.toLowerCase();link.setAttribute('aria-label','Question '+(i+1)+': '+status);const number=document.createElement('strong'),label=document.createElement('span');number.textContent=i+1;label.textContent=symbol+' '+status;link.append(number,label);document.getElementById('resultGrid').append(link);
 const row=document.createElement('tr'),first=document.createElement('th'),question=document.createElement('a');first.setAttribute('scope','row');question.href=link.href;question.textContent='Question '+(i+1);first.append(question);row.append(first);
 for(const text of [selected||'Unanswered',symbol+' '+status,key[i]]){const cell=document.createElement('td');cell.textContent=text;row.append(cell)}document.getElementById('resultRows').append(row);
}
})();
