(() => {
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const lessons = window.SAT_PREP_LESSONS || {};
  const get = (testId, questionId) => lessons[testId]?.[questionId];
  const list = items => `<ol>${items.map(text => `<li>${escape(text)}</li>`).join('')}</ol>`;

  function visualMap(visual) {
    let content;
    if (visual.kind === 'evidence-table') {
      content = `<table><caption>Read-off checklist</caption><thead><tr><th scope="col">Check</th><th scope="col">Relevant source information</th></tr></thead><tbody>${visual.nodes.map(node => `<tr><th scope="row">${escape(node.label)}</th><td>${escape(node.text)}</td></tr>`).join('')}</tbody></table><p class="quality-map-foot">${escape(visual.contrast)}</p>`;
    } else if (visual.kind === 'syntax') {
      content = `<dl class="quality-syntax">${visual.nodes.map(node => `<div><dt>${escape(node.label)}</dt><dd>${escape(node.text)}</dd></div>`).join('')}</dl><p class="quality-map-foot">${escape(visual.contrast)}</p>`;
    } else if (visual.kind === 'calibration') {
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
    const unresolved = independent === null;
    const matches = independent === suppliedAnswer;
    const changedKey = suppliedAnswer !== lesson.keyAtReview;
    const disputed = Object.entries(lesson.distractors).filter(([, entry]) => entry.status === 'disputed').map(([letter]) => letter);
    const related = lesson.related;
    const prepRoot = window.SAT_ROOT || new URL('../', document.currentScript.src);
    const relatedUrl = related ? new URL(`class-prep/index.html?test=${encodeURIComponent(related.testId)}#${related.questionId}`, prepRoot).href : '';
    const discrepancies = unresolved
      ? `<p class="quality-warning" role="note"><strong>Source repair required.</strong> No valid answer can be established from the stored question. Supplied scoring key: ${escape(suppliedAnswer || 'pending')}. All four completions are reviewed below. The original question and scoring key remain unchanged.</p>`
      : !matches || changedKey
      ? `<p class="quality-warning" role="note"><strong>Answer-key review required.</strong> Independently solved: ${escape(independent)}. Current supplied key: ${escape(suppliedAnswer || 'pending')}. Key when reviewed: ${escape(lesson.keyAtReview)}. The analysis below explains ${escape(independent)}; it has not been rewritten to justify a conflicting key.</p>`
      : disputed.length ? `<p class="quality-warning quality-uncertain" role="note"><strong>Source answer overlap.</strong> Supplied key: ${escape(suppliedAnswer)}. Also defensible: ${escape(disputed.join(', '))}. Agreement with the supplied key does not establish a unique correct option; the scoring key remains unchanged.</p>`
      : `<p class="quality-verification">✓ Independently solved: ${escape(independent)} · supplied key: ${escape(suppliedAnswer)} · agreement</p>`;
    const choices = 'ABCD'.split('').map(letter => {
      if (letter === independent) return `<li class="quality-choice quality-correct"><h5>${letter} · ${disputed.length ? 'Keyed answer — see source overlap' : 'Correct — matches the prediction'}</h5><p class="quality-choice-wording">${q.choices['ABCD'.indexOf(letter)]}</p><p>${escape(lesson.correctEvidence)}</p></li>`;
      const entry = lesson.distractors[letter];
      if (entry.status === 'disputed') return `<li class="quality-choice quality-uncertain"><h5>${letter} · Also defensible — source ambiguity</h5><p class="quality-choice-wording">${q.choices['ABCD'.indexOf(letter)]}</p><p><strong>Why it also fits.</strong> ${escape(entry.appeal)}</p><p><strong>Review caution.</strong> ${escape(entry.error)}</p></li>`;
      return `<li class="quality-choice quality-error"><h5>${letter} · ${escape(entry.tag)}${letter === lesson.tempting ? ' · Most tempting' : ''}</h5>
        <p class="quality-choice-wording">${q.choices['ABCD'.indexOf(letter)]}</p>
        <p><strong>Why it attracts.</strong> ${escape(entry.appeal)}${entry.connection ? ` ${escape(entry.connection)}` : ''}</p>
        <p><strong>Where it fails.</strong> ${escape(entry.error)}${entry.test ? ` ${escape(entry.test)}` : ''}</p></li>`;
    }).join('');
    return `<section class="quality-lesson" aria-label="Teaching walkthrough">
      <p class="quality-eyebrow">Question-specific teaching walkthrough</p><h3>${escape(lesson.title)}</h3>
      ${lesson.reviewNote ? `<p class="quality-warning" role="note"><strong>Text review.</strong> ${escape(lesson.reviewNote)}</p>` : ''}
      <p class="quality-classification"><strong>${escape(lesson.domain)}</strong> · ${escape(lesson.skill)}</p>
      <p><strong>Pattern:</strong> ${escape(lesson.pattern)}${lesson.task !== lesson.prediction ? `<br><strong>Reasoning task:</strong> ${escape(lesson.task)}` : ''}</p>
      <div class="prep-trim quality-trim"><h4>Trim it for class.</h4><p class="prep-logic">${escape(lesson.trim)}</p></div>
      <details class="quality-detail" id="${escape(instanceId)}-breakdown"><summary>Passage breakdown · what each part does</summary><dl class="quality-breakdown">${lesson.breakdown.map(part => `<div><dt><span class="quality-role">${escape(part.role)}</span> ${escape(part.anchor)}</dt><dd>${escape(part.meaning)}</dd></div>`).join('')}</dl></details>
      ${lesson.visual ? `<h4>Map the reasoning</h4>${visualMap(lesson.visual)}` : ''}
      <h4>Predict before choosing</h4><p>${escape(lesson.prediction)}</p>
      <div class="${unresolved ? 'quality-warning' : 'quality-answer'}"><h3>${unresolved ? 'No valid stored option — teacher review' : disputed.length && matches ? `Keyed answer ${escape(independent)}` : matches ? `Answer ${escape(independent)}` : `Independent answer ${escape(independent)}`}</h3><p>${escape(lesson.reason)}</p></div>
      ${discrepancies}
      <details class="quality-detail" id="${escape(instanceId)}-analysis"><summary>Compare all four choices · why ${escape(lesson.tempting)} is tempting</summary><ol class="quality-choice-list">${choices}</ol></details>
      <h4>Transferable strategy · ${escape(lesson.strategy.name)}</h4>${list(lesson.strategy.steps)}<p class="quality-transfer"><strong>Next time:</strong> ${escape(lesson.strategy.transfer)}</p>
      ${related ? `<p class="quality-transfer"><a class="quality-practice" href="${escape(relatedUrl)}">${escape(related.label)} →</a><br>${escape(related.why)}</p>` : ''}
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
