(() => {
  const ownScript = document.currentScript;
  const root = new URL('../', ownScript.src);
  const id = new URLSearchParams(location.search).get('test') || ownScript.dataset.defaultTest || 'august2026';
  const mode = ownScript.dataset.mode;
  const known = ['march2026-practice1', 'march2026-practice2', 'march2026-practice3', 'may2026-practice1', 'may2026-practice2', 'june2026-practice1', 'june2026-practice2', 'june2026-practice3', 'august2026', 'september2026-practice1', 'october2026-practice1', 'november2026-practice1', 'december2026-practice1', 'december2026-practice2', 'december2026-practice3'];
  const showError = message => {
    const p = document.createElement('p');p.className='card';p.setAttribute('role','alert');p.textContent=message;
    document.querySelector('main').prepend(p);
  };
  if (!known.includes(id)) { showError('Unknown mock test. Return to Mock Tests to choose a test.'); return; }
  if (mode === 'test' || mode === 'results') {
    const editable = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
    const deterCopy = event => {
      if (!event.target.closest?.(editable)) event.preventDefault();
    };
    for (const event of ['contextmenu', 'copy', 'cut', 'dragstart']) {
      document.addEventListener(event, deterCopy, true);
    }
  }
  window.SAT_ROOT = root;
  window.SAT_TEST_IDS = known;
  window.SAT_ASSET_BASE = new URL('august-2026/', root);
  const data = document.createElement('script');
  data.src = new URL(`data/${id}.js`, root).href;
  data.onerror = () => showError('The test data could not be loaded. Please reload this page.');
  data.onload = () => {
    window.SAT_ACTIVE_TEST = window.SAT_TESTS[id];
    const engine = document.createElement('script');
    const entry = { results: 'shared/results.js', prep: 'class-prep/prep.js' }[mode] || 'shared/test.js';
    engine.src = new URL(entry, root).href;
    engine.onerror = () => showError('The test could not start. Please reload this page.');
    if (mode === 'results' || mode === 'prep') {
      if (mode === 'prep' && window.SAT_PREP_COVERAGE?.sets[id]?.reviewed) {
        const lessons = document.createElement('script');
        lessons.src = new URL(`class-prep/lessons/${id}.js`, root).href;
        lessons.onload = () => document.head.appendChild(engine);
        lessons.onerror = () => {
          showError('The detailed teaching notes could not be loaded. Earlier notes remain available; reload to retry.');
          document.head.appendChild(engine);
        };
        document.head.appendChild(lessons);
      } else document.head.appendChild(engine);
    } else {
      const ink = document.createElement('script');
      ink.src = new URL('shared/teacher-ink.js', root).href;
      ink.onload = () => document.head.appendChild(engine);
      ink.onerror = () => showError('The marking controls could not be loaded. Please reload this page.');
      document.head.appendChild(ink);
    }
  };
  document.head.appendChild(data);
})();
