(() => {
  try { if (sessionStorage.getItem('hd_sat_class_prep') !== 'open') return; } catch { return; }
  const $ = id => document.getElementById(id);
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const examples = [
    ['august2026', 'm1q13', 'Jupiter · hypothesis'],
    ['march2026-practice1', 'm2q10', 'Fossil dating · data'],
    ['march2026-practice2', 'm2q17', 'Drone · grammar'],
    ['march2026-practice2', 'm1q24', 'Comics · transition'],
    ['march2026-practice3', 'm1q2', 'Art · cross-text']
  ];
  const root = new URL('../', document.currentScript.src);
  window.SAT_ROOT = root;
  const assetBase = new URL('august-2026/', root);
  const quality = window.SAT_PREP_QUALITY;
  $('pilot-nav').innerHTML = examples.map(([, , label], index) => `<a href="#pilot-${index+1}" data-pilot="pilot-${index+1}">${index+1}. ${escape(label)}</a>`).join('');
  $('pilot-lessons').innerHTML = examples.map(([testId, qid], index) => {
    const test = window.SAT_TESTS[testId];
    const [, module, number] = qid.match(/^m(\d+)q(\d+)$/);
    const q = test.questions[module].find(item => item.n === Number(number));
    const instanceId = `pilot-${index+1}`;
    const prepLink = new URL(`class-prep/index.html?test=${testId}#${qid}`, root).href;
    return `<details class="card prep-question" id="${instanceId}"${index === 0 ? ' open' : ''}><summary>${index+1}. ${escape(test.name)} · M${module} Q${number}</summary>
      <div class="prep-body">${quality.renderSource(q, assetBase, instanceId)}<div>${quality.renderLesson(quality.get(testId,qid),q,test.answerKey[qid],instanceId)}
      <p><a class="quality-back" href="${escape(prepLink)}">Open this question in Class Prep to save personal notes →</a></p></div></div></details>`;
  }).join('');
  $('pilot-nav').addEventListener('click', event => {
    const target = event.target.closest('[data-pilot]');
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    $(target.dataset.pilot).open = true;
  });
  $('pilot-expand').onclick = () => {
    const cards = [...$('pilot-lessons').querySelectorAll('details.prep-question')];
    const expand = cards.some(card => !card.open);
    cards.forEach(card => { card.open = expand; });
    $('pilot-expand').textContent = expand ? 'Collapse all questions' : 'Expand all questions';
  };
  $('pilot-print').onclick = () => {
    const collapsed = [...$('pilot-lessons').querySelectorAll('details:not([open])')];
    collapsed.forEach(card => { card.open = true; });
    window.print();
    collapsed.forEach(card => { card.open = false; });
  };
  $('pilot-sign-in').hidden = true;
  $('pilot-content').hidden = false;
})();
