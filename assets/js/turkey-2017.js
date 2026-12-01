// Travel Memory — лонгрид «Турция, весна 2017». Все init-функции идемпотентны.

(function () {
  'use strict';

  var inited = false;

  function initReadProgress() { /* коммит №9 */ }
  function initReveal() { /* коммиты №6/№9 */ }
  function initTimeline() { /* коммит №6 */ }
  function initGallery() { /* коммит №8 */ }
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
