/*
 * Quiz engine: rendering, answering, scoring, filtering and results.
 * Knows nothing about the subject; it works on whatever question bank it
 * receives (see data/*.js for the schema).
 */
(function (ns) {
  'use strict';

  var esc = ns.esc, LETTERS = ns.LETTERS;

  ns.createQuiz = function (questions, options) {
    options = options || {};
    var reviewSession = options.reviewSession || 'Practice exam';

    var state = {};   // id -> {chosen:[...], correct:bool}
    var picks = {};   // id -> Set of pending selections (multi-select only)
    var filter = 'all';

    var $ = function (id) { return document.getElementById(id); };
    var quizEl = $('quiz');
    var emptyMsg = $('emptyMsg');
    var resultsEl = $('results');

    var isMulti = function (q) { return Array.isArray(q.correct); };
    var answerSet = function (q) { return isMulti(q) ? q.correct : [q.correct]; };

    function inFilter(q, f) { return f === 'all' || q.session === f || q.origin === f; }
    function currentList() { return questions.filter(function (q) { return inFilter(q, filter); }); }

    /* ---------- filters ---------- */

    function buildFilters() {
      var fb = $('filterbar'); if (!fb) return;
      var mods = [];
      questions.forEach(function (q) {
        if (q.session !== reviewSession && mods.indexOf(q.session) === -1) mods.push(q.session);
      });
      var mk = function (f, label) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'fbtn' + (f === filter ? ' active' : '');
        b.dataset.f = f; b.dataset.gleanId = 'filter-' + ns.slug(f);
        b.setAttribute('aria-pressed', f === filter ? 'true' : 'false');
        b.textContent = label + ' (' + questions.filter(function (q) { return inFilter(q, f); }).length + ')';
        fb.appendChild(b);
      };
      mk('all', 'All questions');
      mods.forEach(function (m) { mk(m, m); });

      fb.addEventListener('click', function (e) {
        var b = e.target.closest('.fbtn'); if (!b) return;
        filter = b.dataset.f;
        Array.prototype.forEach.call(document.querySelectorAll('.fbtn'), function (x) {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        hideResults();
        render(); updateScore(); window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ---------- rendering ---------- */

    function render() {
      quizEl.innerHTML = '';
      var list = currentList();
      emptyMsg.classList.toggle('hidden', list.length > 0);
      list.forEach(function (q) { quizEl.appendChild(renderCard(q)); });
    }

    function renderCard(q) {
      var card = document.createElement('div');
      card.className = 'qcard'; card.dataset.gleanId = 'question-' + q.id; card.id = 'q-' + q.id;
      var multi = isMulti(q);
      var tags = '<span class="tag">' + esc(q.topic) + '</span>' +
        '<span class="tag sess">' + esc(q.session) + '</span>';
      card.innerHTML =
        '<div class="qtop"><span class="qnum">Q' + q.id + '</span><div class="qtags">' + tags + '</div></div>' +
        '<p class="qtext">' + esc(q.question) + '</p>' +
        (multi ? '<p class="multi-hint">Select ' + ns.countWord(q.correct.length) + ' answers, then choose Check answer.</p>' : '') +
        '<div class="opts" id="opts-' + q.id + '"' + (multi ? ' role="group" aria-label="Select ' + q.correct.length + ' answers"' : '') + '></div>' +
        (multi ? '<div class="check-row"><button type="button" class="btn primary check" id="chk-' + q.id + '" data-glean-id="question-' + q.id + '-check" disabled>Check answer</button></div>' : '') +
        '<div class="explain" id="exp-' + q.id + '"></div>';

      var optsEl = card.querySelector('#opts-' + q.id);
      q.options.forEach(function (opt, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'opt'; b.dataset.gleanId = 'question-' + q.id + '-opt-' + i;
        if (multi) b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<span class="letter">' + LETTERS[i] + '</span><span class="otext">' + esc(opt) + '</span>';
        b.addEventListener('click', function () { if (multi) togglePick(q, i); else choose(q, [i]); });
        optsEl.appendChild(b);
      });

      if (multi) {
        card.querySelector('#chk-' + q.id).addEventListener('click', function () {
          var s = picks[q.id];
          if (s && s.size === q.correct.length) choose(q, Array.from(s));
        });
        if (!state[q.id]) paintPicks(q, card);
      }
      if (state[q.id]) paintAnswered(q, card);
      return card;
    }

    /* ---------- answering ---------- */

    function togglePick(q, i) {
      if (state[q.id]) return;
      var s = picks[q.id] || (picks[q.id] = new Set());
      if (s.has(i)) s.delete(i); else if (s.size < q.correct.length) s.add(i);
      paintPicks(q);
    }

    function paintPicks(q, scope) {
      scope = scope || document;
      var optsEl = scope.querySelector('#opts-' + q.id); if (!optsEl) return;
      var s = picks[q.id] || new Set();
      Array.prototype.forEach.call(optsEl.children, function (b, i) {
        b.classList.toggle('picked', s.has(i));
        b.setAttribute('aria-pressed', s.has(i) ? 'true' : 'false');
      });
      var chk = scope.querySelector('#chk-' + q.id);
      if (chk) chk.disabled = s.size !== q.correct.length;
    }

    function choose(q, chosen) {
      if (state[q.id]) return;
      var ans = answerSet(q);
      var ok = chosen.length === ans.length && chosen.every(function (c) { return ans.indexOf(c) !== -1; });
      state[q.id] = { chosen: chosen, correct: ok };
      delete picks[q.id];
      paintAnswered(q); updateScore();
    }

    function paintAnswered(q, scope) {
      scope = scope || document;
      var optsEl = scope.querySelector('#opts-' + q.id); if (!optsEl) return;
      var st = state[q.id], ans = answerSet(q);
      Array.prototype.forEach.call(optsEl.children, function (b, i) {
        b.classList.remove('picked'); b.classList.add('locked');
        if (ans.indexOf(i) !== -1) b.classList.add('correct');
        else if (st.chosen.indexOf(i) !== -1) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      var chk = scope.querySelector('#chk-' + q.id);
      if (chk) chk.parentNode.style.display = 'none';

      var letters = ans.slice().sort(function (a, b) { return a - b; }).map(function (i) { return LETTERS[i]; });
      var ansText = letters.length > 1
        ? letters.slice(0, -1).join(', ') + ' and ' + letters[letters.length - 1]
        : letters[0];
      var exp = scope.querySelector('#exp-' + q.id);
      exp.innerHTML = '<span class="ekey">Explanation</span>' +
        '<span class="verdict ' + (st.correct ? 'ok' : 'no') + '">' +
        (st.correct ? 'Correct.' : 'Not quite — answer is ' + ansText + '.') + '</span>' +
        esc(q.explanation) + '<span class="src">Source: ' + esc(q.source) + '</span>';
      exp.classList.add('show');
    }

    /* ---------- scoring & results ---------- */

    function updateScore() {
      var list = currentList(), ansd = 0, corr = 0;
      list.forEach(function (q) { var s = state[q.id]; if (s) { ansd++; if (s.correct) corr++; } });
      var total = list.length;
      $('sbAnswered').textContent = ansd + '/' + total;
      $('sbCorrect').textContent = corr;
      $('sbWrong').textContent = ansd - corr;
      $('sbPct').textContent = ansd ? Math.round(corr / ansd * 100) + '%' : '—';
      $('progFill').style.width = (total ? ansd / total * 100 : 0) + '%';
      $('btnReset').textContent = filter === 'all' ? 'Reset all' : 'Reset this section';
    }

    function showResults() {
      var list = currentList(), total = list.length;
      var ansd = 0, corr = 0, bySec = {}, byTopicWrong = {};
      list.forEach(function (q) {
        var s = state[q.id]; if (!s) return; ansd++;
        var k = q.session;
        bySec[k] = bySec[k] || { c: 0, t: 0 }; bySec[k].t++;
        if (s.correct) { corr++; bySec[k].c++; }
        else { byTopicWrong[q.topic] = (byTopicWrong[q.topic] || 0) + 1; }
      });
      var pct = ansd ? Math.round(corr / ansd * 100) : 0;
      var secHtml = '';
      Object.keys(bySec).sort().forEach(function (k) {
        secHtml += '<div class="rbcell"><div class="n">' + bySec[k].c + '/' + bySec[k].t + '</div><div class="l">' + esc(k) + '</div></div>';
      });
      var weak = Object.entries(byTopicWrong)
        .sort(function (a, b) { return b[1] - a[1]; })
        .slice(0, 5)
        .map(function (e) { return esc(e[0]) + ' (' + e[1] + ')'; })
        .join(', ') || 'None — great work!';
      resultsEl.innerHTML = '<h2>Your results' + (filter === 'all' ? '' : ' — ' + esc(filter)) + '</h2>' +
        '<div class="score-big">' + pct + '%</div>' +
        '<p class="sub">' + corr + ' correct out of ' + ansd + ' answered' + (ansd < total ? ' (' + (total - ansd) + ' unanswered)' : '') + '.</p>' +
        '<div class="rbreak">' + secHtml + '</div>' +
        '<p class="sub" style="margin-top:16px;"><strong>Topics to review:</strong> ' + weak + '</p>';
      resultsEl.classList.add('show');
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function hideResults() { resultsEl.classList.remove('show'); }

    /* ---------- bulk actions ---------- */

    function revealAll() {
      questions.forEach(function (q) {
        state[q.id] = { chosen: answerSet(q).slice(), correct: true };
        delete picks[q.id];
      });
      hideResults();
      render(); updateScore();
    }

    function resetCurrent() {
      currentList().forEach(function (q) { delete state[q.id]; delete picks[q.id]; });
      hideResults();
      updateScore(); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function start() {
      buildFilters();
      render(); updateScore();
    }

    return {
      start: start,
      revealAll: revealAll,
      showResults: showResults,
      resetCurrent: resetCurrent
    };
  };
})(window.QuizApp = window.QuizApp || {});
