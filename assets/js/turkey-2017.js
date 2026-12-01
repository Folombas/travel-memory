// Travel Memory — лонгрид «Турция, весна 2017». Все init-функции идемпотентны.

(function () {
  'use strict';

  var inited = false;

  function initReadProgress() { /* коммит №9 */ }
  function initReveal() { /* коммиты №6/№9 */ }
  function initTimeline() { /* коммит №6 */ }
  function initGallery() { /* коммит №8 */ }
  function initCounters() { /* коммит №9 */ }
  function initDiaryLike() { /* коммит №7 */ }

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
