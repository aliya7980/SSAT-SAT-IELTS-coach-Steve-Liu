(() => {
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const lessons = window.SAT_PREP_LESSONS || {};
  const get = (testId, questionId) => lessons[testId]?.[questionId];
  const list = items => `<ol>${items.map(text => `<li>${escape(text)}</li>`).join('')}</ol>`;

  function visualMap(visual) {
    let content;
    if (visual.kind === 'calibration') {
      content = `<div class="quality-table-scroll" tabindex="0" role="region" aria-label="Site age comparison"><table>
        <caption>Two checks: within Hh4? Which site is younger?</caption>
        <thead><tr>${visual.headers.map(h => `<th scope="col">${escape(h)}</th>`).join('')}</tr></thead>
        <tbody>${visual.rows.map(row => `<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map(v => `<td>${escape(v)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div><p class="quality-map-foot">${escape(visual.foot)}</p>`;
    } else if (visual.kind === 'sentence') {
      content = `<div class="quality-sentence">
        <div class="quality-skeleton"><span><small>Subject</small>${escape(visual.subject)}</span><b aria-label="connects to">→</b><span><small>Main predicate</small>${escape(visual.predicate)}</span></div>
        <dl><div><dt>Attached to drone</dt><dd>[${escape(visual.modifier)}]</dd></div>
        <div><dt>Attached to landscape</dt><dd>[${escape(visual.interruption)}]</dd></div></dl>
      </div><p class="quality-map-foot">${escape(visual.foot)}</p>`;
    } else if (visual.kind === 'comparison') {
      content = `<div class="quality-comparison">${[visual.left, visual.right].map(side => `<div><h5>${escape(side.label)}</h5><p><strong>${escape(side.claim)}</strong></p><p>${escape(side.qualification)}</p></div>`).join('')}</div>
        <p class="quality-map-foot">${escape(visual.foot)}</p>`;
    } else {
      content = `<ol class="quality-flow quality-flow-${escape(visual.kind)}">${visual.nodes.map(node => `<li><span class="quality-role">${escape(node.label)}</span><strong>${escape(node.text)}</strong></li>`).join('')}</ol>
        <p class="quality-map-foot">${escape(visual.contrast)}</p>`;
    }
    return `<figure class="quality-visual">${content}<figcaption>${escape(visual.caption)}</figcaption></figure>`;
  }

  function renderSource(q, assetBase, instanceId) {
    const images = (q.images || []).map(img => {
      const url = escape(new URL(img.src, assetBase).href);
      return `<figure class="question-visual"><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${escape(img.alt)}" loading="lazy"></a>${img.caption ? `<figcaption>${escape(img.caption)}</figcaption>` : ''}</figure>`;
    }).join('');
    return `<section aria-label="Original question"><h3 class="quality-source-title">Original question</h3>${images}<div class="prep-passage">${q.passage}</div>
      <p><strong>${q.prompt}</strong></p>
      <details class="quality-source-choices" id="${escape(instanceId)}-choices"><summary>Reveal answer choices</summary><ol class="prep-choices" type="A">${q.choices.map(choice => `<li>${choice}</li>`).join('')}</ol></details>
    </section>`;
  }

  function renderLesson(lesson, q, suppliedAnswer, instanceId) {
    const independent = lesson.independentAnswer;
    const matches = independent === suppliedAnswer;
    const changedKey = suppliedAnswer !== lesson.keyAtReview;
    const related = lesson.related;
    const prepRoot = window.SAT_ROOT || new URL('../', document.currentScript.src);
    const relatedUrl = new URL(`class-prep/index.html?test=${encodeURIComponent(related.testId)}#${related.questionId}`, prepRoot).href;
    const discrepancies = !matches || changedKey
      ? `<p class="quality-warning" role="note"><strong>Answer-key review required.</strong> Independently solved: ${escape(independent)}. Current supplied key: ${escape(suppliedAnswer || 'pending')}. Key when reviewed: ${escape(lesson.keyAtReview)}. The analysis below explains ${escape(independent)}; it has not been rewritten to justify a conflicting key.</p>`
      : `<p class="quality-verification">✓ Independently solved: ${escape(independent)} · supplied key: ${escape(suppliedAnswer)} · agreement</p>`;
    const choices = 'ABCD'.split('').map(letter => {
      if (letter === independent) return `<li class="quality-choice quality-correct"><h5>${letter} · Correct — matches the prediction</h5><p class="quality-choice-wording">${q.choices['ABCD'.indexOf(letter)]}</p><p>${escape(lesson.correctEvidence)}</p></li>`;
      const entry = lesson.distractors[letter];
      return `<li class="quality-choice quality-error"><h5>${letter} · ${escape(entry.tag)}${letter === lesson.tempting ? ' · Most tempting' : ''}</h5>
        <p class="quality-choice-wording">${q.choices['ABCD'.indexOf(letter)]}</p>
        <p><strong>Why it attracts.</strong> ${escape(entry.appeal)} ${escape(entry.connection)}</p>
        <p><strong>Where it fails.</strong> ${escape(entry.error)} ${escape(entry.test)}</p></li>`;
    }).join('');
    return `<section class="quality-lesson" aria-label="Teaching walkthrough">
      <p class="quality-eyebrow">Five-question teaching pilot</p><h3>${escape(lesson.title)}</h3>
      <p class="quality-classification"><strong>${escape(lesson.domain)}</strong> · ${escape(lesson.skill)}</p>
      <p><strong>Pattern:</strong> ${escape(lesson.pattern)}<br><strong>Reasoning task:</strong> ${escape(lesson.task)}</p>
      <div class="prep-trim quality-trim"><h4>Trim it for class.</h4><p class="prep-logic">${escape(lesson.trim)}</p></div>
      <details class="quality-detail" id="${escape(instanceId)}-breakdown"><summary>Passage breakdown · what each part does</summary><dl class="quality-breakdown">${lesson.breakdown.map(part => `<div><dt><span class="quality-role">${escape(part.role)}</span> ${escape(part.anchor)}</dt><dd>${escape(part.meaning)}</dd></div>`).join('')}</dl></details>
      <h4>Map the reasoning</h4>${visualMap(lesson.visual)}
      <h4>Predict before choosing</h4><p>${escape(lesson.prediction)}</p>
      <div class="quality-answer"><h3>${matches ? `Answer ${escape(independent)}` : `Independent answer ${escape(independent)}`}</h3><p>${escape(lesson.reason)}</p></div>
      ${discrepancies}
      <details class="quality-detail" id="${escape(instanceId)}-analysis"><summary>Compare all four choices · why ${escape(lesson.tempting)} is tempting</summary><ol class="quality-choice-list">${choices}</ol></details>
      <h4>Transferable strategy · ${escape(lesson.strategy.name)}</h4>${list(lesson.strategy.steps)}<p class="quality-transfer"><strong>Next time:</strong> ${escape(lesson.strategy.transfer)}</p>
      <p class="quality-transfer"><a class="quality-practice" href="${escape(relatedUrl)}">${escape(related.label)} →</a><br>${escape(related.why)}</p>
      <details class="quality-detail" id="${escape(instanceId)}-teacher"><summary>Teacher delivery · prompts and misconceptions</summary><dl class="quality-teacher">
        <div><dt>Efficient route</dt><dd>${escape(lesson.teacher.method)}</dd></div>
        <div><dt>Likely misconception</dt><dd>${escape(lesson.teacher.misconception)}</dd></div>
        <div><dt>Ask the class</dt><dd>${escape(lesson.teacher.prompt)}</dd></div>
        <div><dt>Check understanding</dt><dd>${escape(lesson.teacher.check)}</dd></div>
      </dl></details>
    </section>`;
  }
  window.SAT_PREP_QUALITY = { get, renderSource, renderLesson };
})();
