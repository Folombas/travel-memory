// Travel Memory — утилиты. window.TM.utils

window.TM = window.TM || {};

(function () {
  'use strict';

  /** Применить сохранённую тему до рендера (анти-FOUC минимально). */
  function applyThemeEarly() {
    var saved = null;
    try { saved = localStorage.getItem('tm-theme'); } catch (e) { /* file:// приватный режим */ }
    if (saved !== 'light' && saved !== 'dark') {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', saved);
  }

  applyThemeEarly();

  /** Экранирование строки при неизбежном innerHTML. */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Создать элемент с классами и (опционально) textContent. */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /** Скролл-reveal: IntersectionObserver, одноразовое срабатывание. */
  function observeReveals(root) {
    var scope = root || document;
    var targets = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(function (t) { t.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /** Count-up анимация числа. */
  function countUp(element, target, duration) {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || duration <= 0) { element.textContent = String(target); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  window.TM.utils = {
    escapeHtml: escapeHtml,
    el: el,
    observeReveals: observeReveals,
    countUp: countUp
  };
})();
