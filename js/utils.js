/* Shared helpers. Exposed on the global `QuizApp` namespace. */
(function (ns) {
  'use strict';

  ns.LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  ns.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  ns.slug = function (s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };

  ns.countWord = function (n) {
    return ({ 2: 'two', 3: 'three', 4: 'four' })[n] || n;
  };
})(window.QuizApp = window.QuizApp || {});
