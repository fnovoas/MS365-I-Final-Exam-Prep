/*
 * Light/dark theme toggle.
 * The initial theme is applied by a tiny inline script in <head> (to avoid a
 * flash of the light theme); it must use the same storage key as below.
 */
(function (ns) {
  'use strict';

  var THEME_KEY = 'wsis-theme';
  var root = document.documentElement;

  function isDark() {
    return root.getAttribute('data-theme') === 'dark';
  }

  function apply(button, dark) {
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    button.textContent = dark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) {}
  }

  ns.initTheme = function (button) {
    button.addEventListener('click', function () { apply(button, !isDark()); });
    try { if (localStorage.getItem(THEME_KEY) === 'dark') apply(button, true); } catch (e) {}
  };
})(window.QuizApp = window.QuizApp || {});
