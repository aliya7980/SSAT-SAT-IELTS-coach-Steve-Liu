(() => {
  const test = window.SAT_ACTIVE_TEST;
  const $ = id => document.getElementById(id);
  const dashboard = new URL(`august-2026/teacher.html?test=${encodeURIComponent(test.id)}`, window.SAT_ROOT);
  $('teacher-dashboard').href = dashboard.href;
  $('sign-in-link').href = dashboard.href;
  $('set-title').textContent = test.name;
  try {
    if (sessionStorage.getItem('hd_sat_class_prep') !== 'open') return;
  } catch { return; }

  const patterns = {
    vocabulary: ['Words in context', 'Predict a plain-language substitute from the surrounding clues.', 'Check meaning, tone, and idiomatic fit in the original sentence.', 'Cross out a familiar synonym if it changes the relationship in the sentence.', 'word_in_context_tips.html'],
    boundaries: ['Sentence boundaries', 'Box the clauses on either side of the blank.', 'Decide whether each clause can stand alone, then test the join.', 'A comma alone cannot join two independent clauses.', 'grammar/sentence-linking/index.html'],
    grammar: ['Grammar and agreement', 'Read across the blank and mark the subject, verb, or modifier being tested.', 'Strip out interrupting phrases and test the exact form in the keyed choice.', 'Compare the grammatical differences in the choices before reading for style.', 'grammar/index.html'],
    transition: ['Transitions', 'Paraphrase the idea before and after the blank.', 'Name their relationship, then check that the transition expresses it in the right direction.', 'Group near-synonyms by function before choosing among them.', 'grammar/transition-logic/index.html'],
    synthesis: ['Rhetorical synthesis', 'Circle the student’s goal before reading the notes.', 'Use only the notes needed to meet that goal. Verify both content and emphasis in the answer.', 'A fact can be accurate and still fail the stated goal.'],
    graph: ['Quantitative evidence', 'Read the question’s comparison, then the axes or headers, units, and legend.', 'Point to the exact values or groups needed to check the answer.', 'Check group labels, year, direction, and denominator before accepting a claim.', 'special-practice/evidence/index.html'],
    cross: ['Cross-text connections', 'Write one line for each author’s claim about the shared topic.', 'Compare only the point requested. Test the keyed choice against both texts.', 'Shared subject matter is weaker than shared reasoning.', 'cross_text_connections.html'],
    function: ['Structure and purpose', 'Locate the marked words or identify the paragraph’s main claim.', 'Explain the job that detail does for the surrounding argument.', 'A choice can restate a detail accurately and still misidentify its function.'],
    evidence: ['Textual evidence', 'Underline the exact claim and identify what would support or weaken it.', 'Check whether the evidence bears on every necessary part of the claim.', 'Reject evidence that shares a topic but leaves the claim equally plausible.', 'special-practice/evidence/index.html'],
    inference: ['Inferences', 'Reduce the passage to the facts needed to complete the reasoning.', 'Say the most modest conclusion that connects those facts.', 'Cross out choices that reverse the direction or introduce an unsupported cause.', 'special-practice/inference/index.html'],
    main: ['Main idea', 'Name the topic and what the author says about it.', 'Check that the keyed answer covers the text’s central point.', 'A striking example often belongs under the main idea.', 'special-practice/details/index.html'],
    details: ['Reading for details', 'Turn the stem into a short search query for the passage.', 'Locate the matching line and compare its scope with the keyed paraphrase.', 'Verify who did what and watch for qualifier changes.', 'special-practice/details/index.html']
  };
  const plain = html => {
    const el = document.createElement('div');
    el.innerHTML = html;
    return el.textContent.replace(/\s+/g, ' ').trim();
  };
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const commonWords = new Set('about after again also another because before between both choice correct could does during each first found from have into more most other should since some such than that their them then there these they this those through under used were what when where which while will with would years'.split(' '));
  const terms = text => new Set((text.toLowerCase().match(/[a-z]{4,}/g) || []).filter(word => !commonWords.has(word)));
  function readingCue(passage, correct) {
    const words = terms(plain(correct));
    const lines = plain(passage).split(/(?<=[.!?])\s+/);
    let best = '';
    let high = 0;
    for (const sentence of lines) {
      const matches = [...terms(sentence)].filter(word => words.has(word)).length;
      if (matches > high && sentence.length <= 270) {
        best = sentence;
        high = matches;
      }
    }
    return high >= 2 ? best : '';
  }
  function patternFor(q) {
    const stem = plain(q.prompt).toLowerCase();
    const skill = q.skill.toLowerCase();
    if (q.images?.length || /uses? (the )?data from|data in the (graph|table)|text and (graph|table)/.test(stem)) return 'graph';
    if (/based on the texts|text 1.*text 2|text 2.*text 1/.test(stem) || skill.includes('cross-text')) return 'cross';
    if (stem.includes('most logical transition') || skill === 'transitions') return 'transition';
    if (stem.includes('the student wants') || /from the notes/.test(stem) || skill.includes('synthesis')) return 'synthesis';
    if (skill === 'boundaries') return 'boundaries';
    if (/conventions of standard english/.test(stem) || /grammar|form, structure|standard english/.test(skill)) {
      return q.choices.some(choice => /[;:—]|\.\s+[A-Z]/.test(plain(choice))) ? 'boundaries' : 'grammar';
    }
    if (/most logical and precise|as used in the text|most nearly mean/.test(stem) || skill.includes('words in context')) return 'vocabulary';
    if (/function|main purpose|overall structure|best describes the structure/.test(stem) || skill.includes('structure and purpose')) return 'function';
    if (/best states the main idea|best describes the main idea|central idea/.test(stem)) return 'main';
    if (/most logically completes|most reasonable inference|can be inferred/.test(stem) || skill.includes('inference')) return 'inference';
    if (/finding|quotation|supports? (the|this)|weakens?|which .*if true/.test(stem) || skill.includes('evidence')) return 'evidence';
    return 'details';
  }

  function answerFocus(type, correct, clue) {
    const keyed = plain(correct).trim();
    if (!keyed) return '';
    if (type === 'transition') {
      if (/^(however|nevertheless|nonetheless|in contrast|conversely|on the other hand|still|admittedly)\b/i.test(keyed)) {
        return 'Read the two ideas as a contrast or qualification. Point to the specific expectation the second idea changes.';
      }
      if (/^(therefore|thus|consequently|as a result|accordingly|hence)\b/i.test(keyed)) {
        return 'Read the first idea as the reason and the next as the result. Retell the relationship using “because.”';
      }
      if (/^(for example|for instance|to illustrate)\b/i.test(keyed)) {
        return 'State the broad idea first. Identify the specific case that makes the idea concrete.';
      }
      if (/^(similarly|likewise|in the same way)\b/i.test(keyed)) {
        return 'Name the feature shared by both cases. Make sure the next idea parallels the previous one.';
      }
      if (/^(moreover|furthermore|in addition|additionally|also)\b/i.test(keyed)) {
        return 'Check that the second idea adds information in the same direction without reversing or explaining the first.';
      }
    }
    if ((type === 'boundaries' || type === 'grammar' || type === 'vocabulary' || type === 'transition') && clue.includes('_____')) {
      return `Read the keyed wording in place: ${clue.replace('_____', keyed)}`;
    }
    return '';
  }

  const notes = window.SAT_WORKED_NOTES?.[test.id] || {};
  const trims = window.SAT_CLASS_TRIMS?.[test.id] || {};
  const questions = Object.entries(test.questions).flatMap(([module, items]) => items.map(q => {
    const id = `m${module}q${q.n}`;
    const type = patternFor(q);
    const answer = test.answerKey[id];
    const correct = q.choices['ABCD'.indexOf(answer)] || '';
    const marked = q.passage.match(/<u>([\s\S]*?)<\/u>/i)?.[1];
    const excerpt = q.passage.split(/_{3,}/);
    const clue = marked ? plain(marked) : excerpt.length > 1
      ? `${plain(excerpt[0]).split(' ').slice(-13).join(' ')} _____ ${plain(excerpt[1]).split(' ').slice(0,13).join(' ')}`.trim()
      : ((['details', 'main', 'evidence', 'inference'].includes(type) && readingCue(q.passage, correct)) || plain(q.prompt));
    const lesson = window.SAT_PREP_QUALITY?.get(test.id, id);
    return { q, module, id, type, answer, correct, clue, worked: notes[id], trim: trims[id] || notes[id]?.[1], lesson,
      search: `${id} question ${q.n} module ${module} ${q.skill} ${patterns[type][0]} ${plain(q.passage)} ${plain(q.prompt)} ${notes[id]?.join(' ') || ''} ${trims[id] || ''} ${lesson ? JSON.stringify(lesson) : ''}`.toLowerCase() };
  }));

  const noteKey = `hd_sat_${test.id}_prep_notes`;
  let personalNotes = {};
  try { personalNotes = JSON.parse(localStorage.getItem(noteKey) || '{}') || {}; } catch { /* Start with an empty draft. */ }
  const questionById = new Map(questions.map(item => [item.id, item]));
  const reviewedCount = questions.filter(item => item.lesson).length;
  const coverage = window.SAT_PREP_COVERAGE;
  const sourceIssueCount = questions.filter(item => item.lesson?.sourceIssue).length;
  $('quality-coverage').textContent = `${reviewedCount} of ${questions.length} questions in this set have reviewed detailed walkthroughs.${coverage ? ` Bank progress: ${coverage.reviewed} of ${coverage.total}.` : ''} ${reviewedCount === questions.length ? 'This set is complete.' : 'Other questions retain their earlier notes while review continues.'}`;
  if (sourceIssueCount) $('quality-coverage').textContent += ` ${sourceIssueCount} reviewed question(s) require source repair; see their warnings before teaching.`;
  if (coverage?.reviewScope?.complete && reviewedCount < questions.length) {
    $('quality-coverage').textContent = `${reviewedCount} of ${questions.length} questions in this set have reviewed detailed walkthroughs. Bank progress: ${coverage.reviewed} of ${coverage.total}. The selected harder-question review is complete (${coverage.reviewScope.selectedReviewed}/${coverage.reviewScope.selectedTotal} selected questions across the remaining sets). Other questions retain their earlier notes by design.`;
    if (sourceIssueCount) $('quality-coverage').textContent += ` ${sourceIssueCount} reviewed question(s) require source repair; see their warnings before teaching.`;
  }
  const option = (value, label) => new Option(label, value);
  const testPicker = $('prep-set');
  for (const id of window.SAT_TEST_IDS) {
    const label = id === 'august2026' ? 'August 2026 Asia-Pacific'
      : id.replace(/^([a-z])([a-z]+)(\d{4})-practice(\d+)$/, (_, initial, month, year, suite) =>
        `${initial.toUpperCase()}${month} ${year} ${['march', 'may', 'june'].includes(initial + month) ? 'Suite' : 'Practice'} ${suite}`);
    testPicker.add(option(id, id === test.id ? test.name : label));
  }
  testPicker.value = test.id;
  testPicker.onchange = () => location.assign(`?test=${encodeURIComponent(testPicker.value)}`);
  for (const module of Object.keys(test.questions)) $('prep-module').add(option(module, `Module ${module}`));
  for (const type of new Set(questions.map(item => item.type))) $('prep-skill').add(option(type, patterns[type][0]));

  function questionCard(item) {
    const { q, module, id, answer, correct, clue, type, worked, trim, lesson } = item;
    const [label, approach, verify, tip, practice] = patterns[type];
    const focus = answerFocus(type, correct, clue);
    const related = questions.filter(other => other.id !== id && other.type === type).slice(0,2);
    const links = related.map(other => `<a href="#${other.id}" data-jump="${other.id}">M${other.module} Q${other.q.n}</a>`);
    if (practice) links.push(`<a href="${new URL(practice, window.SAT_ROOT).href}">Skill practice</a>`);
    const images = (q.images || []).map(img => {
      const url = escape(new URL(img.src, window.SAT_ASSET_BASE).href);
      return `<figure class="question-visual"><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${escape(img.alt)}" loading="lazy"></a>${img.caption ? `<figcaption>${escape(img.caption)}</figcaption>` : ''}</figure>`;
    }).join('');
    const choices = q.choices.map((choice, index) => {
      const keyed = 'ABCD'[index] === answer;
      return `<li${keyed ? ' class="prep-key"' : ''}>${choice}${keyed ? ' <strong>✓</strong>' : ''}</li>`;
    }).join('');
    if (lesson) return `<details class="card prep-question" id="${id}"><summary>Module ${module} · Q${q.n} <small>· ${escape(lesson.pattern)} · Detailed walkthrough</small></summary>
      <div class="prep-body">
        ${window.SAT_PREP_QUALITY.renderSource(q, window.SAT_ASSET_BASE, `${test.id}-${id}`)}
        <div>
          ${q.source?.reviewNote ? `<div class="notice"><strong>Source review.</strong> ${escape(q.source.reviewNote)}</div>` : ''}
          ${window.SAT_PREP_QUALITY.renderLesson(lesson, q, answer, `${test.id}-${id}`)}
          <div class="prep-note-entry"><label for="note-${id}"><strong>My prep notes</strong></label>
            <textarea id="note-${id}" rows="3" data-note="${id}">${escape(personalNotes[id] || '')}</textarea>
            <p class="prep-note-status" aria-live="polite"></p></div>
        </div>
      </div></details>`;
    return `<details class="card prep-question" id="${id}"><summary>Module ${module} · Q${q.n} <small>· ${label}${worked ? ' · Worked note' : ''}</small></summary>
      <div class="prep-body">
        <section aria-label="Question">
          ${images}<div class="prep-passage">${q.passage}</div>
          <p><strong>${q.prompt}</strong></p><ol class="prep-choices" type="A">${choices}</ol>
        </section>
        <section aria-label="Teaching walkthrough">
          ${q.source?.reviewNote ? `<div class="notice"><strong>Source review.</strong> ${escape(q.source.reviewNote)}</div>` : ''}
          <h3>${answer ? `Answer ${answer}` : 'Answer key pending'}</h3>
          ${correct ? `<p>${correct}</p>` : ''}
          ${trim ? `<div class="notice prep-trim"><h4>Trim it for class.</h4>
            <p class="prep-logic">${escape(trim)}</p></div>` : ''}
          <h4>Teaching map</h4>
          <ol class="prep-map"><li><strong>Spot the pattern.</strong> ${approach}</li>
            <li><strong>Read and discuss.</strong> ${escape(clue)}</li>
            <li><strong>Verify the choice.</strong> ${verify}${focus ? `<p>${escape(focus)}</p>` : ''}</li></ol>
          <p><strong>Study tip.</strong> ${tip}</p>
          ${worked ? `<div class="notice prep-worked"><h4>Worked teaching notes</h4>
            <p><strong>Why it works.</strong> ${escape(worked[0])}</p></div>` : ''}
          ${links.length ? `<h4>Related practice</h4><p class="prep-practice">${links.join(' ')}</p>` : ''}
          <div class="prep-note-entry"><label for="note-${id}"><strong>My prep notes</strong></label>
            <textarea id="note-${id}" rows="3" data-note="${id}">${escape(personalNotes[id] || '')}</textarea>
            <p class="prep-note-status" aria-live="polite"></p></div>
        </section>
      </div></details>`;
  }

  const openCards = new Set();
  function render() {
    for (const card of $('prep-questions').querySelectorAll('details')) {
      if (card.open) openCards.add(card.id); else openCards.delete(card.id);
    }
    const search = $('prep-search').value.toLowerCase().trim();
    const module = $('prep-module').value;
    const skill = $('prep-skill').value;
    const visible = questions.filter(item => (!module || item.module === module) && (!skill || item.type === skill)
      && (!$('prep-priority').checked || item.worked) && item.search.includes(search));
    $('prep-count').textContent = `${visible.length} of ${questions.length} questions`;
    $('prep-jump').innerHTML = visible.map(item => `<a class="navnum" href="#${item.id}" data-jump="${item.id}">M${item.module} Q${item.q.n}</a>`).join(' ');
    $('prep-questions').innerHTML = visible.map(questionCard).join('') || '<p class="card">No questions match these filters.</p>';
    for (const card of $('prep-questions').querySelectorAll('details')) card.open = openCards.has(card.id);
    $('prep-expand').textContent = 'Expand all';
  }

  function jumpTo(id) {
    if (!questionById.has(id)) return;
    let card = $(id);
    if (!card) {
      $('prep-filters').reset();
      render();
      card = $(id);
    }
    card.open = true;
    card.scrollIntoView({ block: 'start' });
    card.querySelector('summary').focus({preventScroll: true});
  }

  $('prep-filters').addEventListener('input', render);
  $('prep-filters').addEventListener('submit', event => event.preventDefault());
  $('prep-content').addEventListener('click', event => {
    const link = event.target.closest('[data-jump]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', `#${link.dataset.jump}`);
    jumpTo(link.dataset.jump);
  });
  $('prep-questions').addEventListener('input', event => {
    const { note } = event.target.dataset;
    if (!note) return;
    personalNotes[note] = event.target.value;
    try {
      localStorage.setItem(noteKey, JSON.stringify(personalNotes));
      event.target.nextElementSibling.textContent = 'Saved in this browser.';
    } catch { event.target.nextElementSibling.textContent = 'Browser storage is unavailable. Copy your notes before leaving.'; }
  });
  $('prep-expand').onclick = () => {
    const cards = [...$('prep-questions').querySelectorAll('details.prep-question')];
    const expand = cards.some(card => !card.open);
    cards.forEach(card => { card.open = expand; });
    $('prep-expand').textContent = expand ? 'Collapse all' : 'Expand all';
  };
  $('prep-print').onclick = () => {
    const collapsed = [...$('prep-questions').querySelectorAll('details:not([open])')];
    collapsed.forEach(card => { card.open = true; });
    window.print();
    collapsed.forEach(card => { card.open = false; });
  };
  $('prep-sign-in').hidden = true;
  $('prep-content').hidden = false;
  render();
  jumpTo(location.hash.slice(1));
})();
