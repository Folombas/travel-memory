// Travel Memory — точка входа. Определяет страницу и запускает init.

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    window.TM.ui.initNav();
    window.TM.ui.initTheme();
    var page = document.body.dataset.page; // 'home' | 'trip'
    if (page === 'home') window.TM.home.init();
    if (page === 'trip') window.TM.trip.init();
  });
})();
