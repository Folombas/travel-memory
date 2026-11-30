// Travel Memory — логика главной страницы. window.TM.home

window.TM = window.TM || {};

(function () {
  'use strict';

  var utils = window.TM.utils;

  function sortedTrips() {
    return window.TRAVEL_DATA.trips.slice().sort(function (a, b) {
      return a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0;
    });
  }

  /* ---------- Hero-статистика ---------- */

  function countryCount(trips) {
    var set = new Set();
    var BALKANS = { 'balkans-2018': 3 }; // Балканы = 3 страны
    trips.forEach(function (t) {
      var n = BALKANS[t.id] || 1;
      for (var i = 0; i < n; i++) set.add(t.id + '#' + i);
    });
    trips.forEach(function (t) {
      t.stopovers.forEach(function (s) { set.add('stop:' + s.city); }); // Китай, Катар
    });
    return set.size;
  }

  function initStats() {
    var trips = window.TRAVEL_DATA.trips;
    var years = trips.map(function (t) { return t.year; });
    var stats = [
      { value: trips.length, label: 'путешествий' },
      { value: countryCount(trips), label: 'стран' },
      { value: Math.max.apply(null, years) - Math.min.apply(null, years) + 1, label: 'года' },
      { value: 3, label: 'континента' }
    ];

    var container = document.querySelector('#hero .hero-stats');
    if (!container) return;

    stats.forEach(function (s) {
      var item = utils.el('div', 'hero-stat glass');
      var num = utils.el('span', 'hero-stat__num', '0');
      num.dataset.target = String(s.value);
      var lab = utils.el('span', 'hero-stat__label', s.label);
      item.appendChild(num);
      item.appendChild(lab);
      container.appendChild(item);
    });

    function animateAll() {
      container.querySelectorAll('.hero-stat__num').forEach(function (num) {
        utils.countUp(num, parseInt(num.dataset.target, 10), 1200);
      });
    }

    if (!('IntersectionObserver' in window)) { animateAll(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        animateAll();
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(container);
  }

  /* ---------- Сетка карточек ---------- */

  function renderGrid() {
    var grid = document.querySelector('#trips .trip-grid');
    if (!grid) return;
    var ui = window.TM.ui;
    sortedTrips().forEach(function (trip) {
      grid.appendChild(ui.createTripCard(trip));
    });
  }

  /* ---------- Таймлайн по годам ---------- */

  function renderTimeline() {
    var wrap = document.querySelector('#timeline .timeline');
    if (!wrap) return;
    var trips = sortedTrips();
    var byYear = {};
    trips.forEach(function (t) {
      (byYear[t.year] = byYear[t.year] || []).push(t);
    });

    Object.keys(byYear).sort().forEach(function (year) {
      var group = utils.el('div', 'timeline__group');
      group.appendChild(utils.el('h3', 'timeline__year', year));
      var line = utils.el('ol', 'timeline__line');
      byYear[year].forEach(function (trip) {
        var li = utils.el('li', 'timeline__item');
        var dot = utils.el('span', 'timeline__dot');
        dot.style.setProperty('--trip-accent', trip.accent);
        var a = utils.el('a', 'timeline__link');
        a.href = 'trip.html?id=' + encodeURIComponent(trip.id);
        a.appendChild(utils.el('span', 'timeline__flag', trip.flag));
        a.appendChild(utils.el('span', 'timeline__country', trip.country));
        a.appendChild(utils.el('span', 'date-badge', trip.dateLabel));
        li.appendChild(dot);
        li.appendChild(a);
        line.appendChild(li);
      });
      group.appendChild(line);
      wrap.appendChild(group);
    });
  }

  function init() {
    initStats();
    renderGrid();
    renderTimeline();
    utils.observeReveals();
  }

  window.TM.home = { init: init };
})();
