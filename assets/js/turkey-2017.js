// Travel Memory — лонгрид «Турция, весна 2017». Все init-функции идемпотентны.

(function () {
  'use strict';

  var inited = false;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initReadProgress() { /* коммит №9 */ }

  function initReveal() {
    var targets = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      targets.forEach(function (t) { t.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.style.transitionDelay = Math.min(i * 60, 240) + 'ms';
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  }

  function initTimeline() {
    var timeline = document.querySelector('.timeline');
    if (!timeline || timeline.dataset.inited) return;
    timeline.dataset.inited = '1';

    var heads = Array.prototype.slice.call(timeline.querySelectorAll('.timeline__head'));
    var items = Array.prototype.slice.call(timeline.querySelectorAll('.timeline__item'));

    // Аккордеон
    heads.forEach(function (head) {
      head.addEventListener('click', function () {
        var expanded = head.getAttribute('aria-expanded') === 'true';
        head.setAttribute('aria-expanded', String(!expanded));
        var body = document.getElementById(head.getAttribute('aria-controls'));
        if (body) body.hidden = expanded;
      });
    });

    // Клавиатура: стрелки между пунктами
    timeline.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var idx = heads.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      var next = e.key === 'ArrowDown' ? (idx + 1) % heads.length : (idx - 1 + heads.length) % heads.length;
      heads[next].focus();
    });

    // Заполнение линии по скроллу
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      var fill = document.createElement('span');
      fill.className = 'timeline__fill';
      fill.setAttribute('aria-hidden', 'true');
      timeline.appendChild(fill);

      var update = function () {
        var rect = timeline.getBoundingClientRect();
        var anchor = window.innerHeight * 0.6;
        var progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
        fill.style.height = (progress * 100) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    } else {
      items.forEach(function (it) { it.classList.add('is-visible'); });
    }
  }

  function initGallery() {
    var dialog = document.getElementById('lightbox');
    var grid = document.querySelector('.gallery');
    if (!dialog || !grid || grid.dataset.inited) return;
    grid.dataset.inited = '1';

    var stage = dialog.querySelector('.lightbox__stage');
    var caption = dialog.querySelector('.lightbox__caption');
    var btnPrev = dialog.querySelector('.lightbox__prev');
    var btnNext = dialog.querySelector('.lightbox__next');
    var btnClose = dialog.querySelector('.lightbox__close');
    var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery__media'));
    var current = 0;
    var lastTrigger = null;

    function show(i) {
      current = (i + items.length) % items.length;
      var item = items[current];
      stage.textContent = item.querySelector('.gallery__ph').textContent;
      caption.textContent = item.dataset.caption + (item.dataset.type === 'video' ? ' · ролик хранится в альбоме ВК' : '');
    }

    function open(i, trigger) {
      lastTrigger = trigger || null;
      show(i);
      dialog.showModal();
      btnClose.focus();
    }

    function close() { dialog.close(); }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.gallery__media');
      if (btn) open(items.indexOf(btn), btn);
    });

    btnPrev.addEventListener('click', function () { show(current - 1); });
    btnNext.addEventListener('click', function () { show(current + 1); });
    btnClose.addEventListener('click', close);

    dialog.addEventListener('keydown', function (e) {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) close();
    });

    dialog.addEventListener('close', function () {
      if (lastTrigger) lastTrigger.focus();
      lastTrigger = null;
    });
  }

  function initCounters() { /* коммит №9 */ }

  function initDiaryLike() {
    var like = document.querySelector('.like');
    if (!like || like.dataset.inited) return;
    like.dataset.inited = '1';
    var count = like.querySelector('.like__count');
    var KEY = 'tm-like-turkey-2017';

    function render(pressed) {
      like.setAttribute('aria-pressed', String(pressed));
      count.textContent = pressed ? '2' : '1';
    }

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
    if (saved === '1') render(true);

    like.addEventListener('click', function () {
      var pressed = like.getAttribute('aria-pressed') !== 'true';
      render(pressed);
      try {
        if (pressed) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY);
      } catch (e) { /* ignore */ }
    });
  }

  function init() {
    if (inited) return;
    inited = true;
    initReadProgress();
    initReveal();
    initTimeline();
    initGallery();
    initCounters();
    initDiaryLike();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
