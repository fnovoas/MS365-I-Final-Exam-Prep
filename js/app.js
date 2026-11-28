/*
 * Entry point: fills the page text from the question bank's `meta`,
 * starts the quiz engine and wires up the toolbar buttons.
 */
(function (ns) {
  'use strict';

  var data = window.QUIZ_DATA;
  if (!data || !Array.isArray(data.questions)) {
    console.error('QUIZ_DATA not found: check the question bank <script> in index.html.');
    return;
  }

  function fillMeta(meta) {
    if (!meta) return;
    if (meta.pageTitle) document.title = meta.pageTitle;
    var setText = function (id, text) { var el = document.getElementById(id); if (el && text != null) el.textContent = text; };
    setText('heroTitle', meta.heading);
    setText('heroDesc', meta.description);
    setText('footerText', meta.footer);
    var chipsEl = document.getElementById('heroChips');
    if (chipsEl && Array.isArray(meta.chips)) {
      chipsEl.innerHTML = '';
      meta.chips.forEach(function (c) {
        var span = document.createElement('span');
        span.className = 'chip'; span.textContent = c;
        chipsEl.appendChild(span);
      });
    }
  }

  fillMeta(data.meta);

  var quiz = ns.createQuiz(data.questions, { reviewSession: data.meta && data.meta.reviewSession });

  ns.initTheme(document.getElementById('btnTheme'));
  document.getElementById('btnReveal').addEventListener('click', quiz.revealAll);
  document.getElementById('btnResults').addEventListener('click', quiz.showResults);
  document.getElementById('btnReset').addEventListener('click', quiz.resetCurrent);

  quiz.start();

  // PDF export (only active inside Glean; harmless elsewhere)
  window.GleanBridge && window.GleanBridge.postMessage({ actionId: 'export-pdf', type: 'glean-add-menu', metadata: { label: 'Export as PDF', icon: 'export' } });
  window.GleanBridge && window.GleanBridge.onMessage('action', function (d) { if (d.actionId === 'export-pdf') window.print(); });
})(window.QuizApp = window.QuizApp || {});
