// Travel Memory — страница поездки: роутинг, рендер, галерея, лайтбокс. window.TM.trip

window.TM = window.TM || {};

(function () {
  'use strict';

  var utils = window.TM.utils;

  function getTripFromUrl() {
    var id = new URLSearchParams(window.location.search).get('id');
    return window.TRAVEL_DATA.trips.find(function (t) { return t.id === id; }) || null;
  }

  function sortedTrips() {
    return window.TRAVEL_DATA.trips.slice().sort(function (a, b) {
      return a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0;
    });
  }

  /* ---------- Not found ---------- */

  function renderNotFound(root) {
    document.title = 'Маршрут не найден · Travel Memory';
    var card = utils.el('section', 'not-found glass');
    card.appendChild(utils.el('h1', 'not-found__title', '🧭 Маршрут не найден'));
    card.appendChild(utils.el('p', 'not-found__text',
      'Такого путешествия в дневнике нет. Может, оно ещё впереди?'));
    var back = utils.el('a', 'btn btn--primary', '← Вернуться на главную');
    back.href = 'index.html';
    card.appendChild(back);
    root.appendChild(card);
  }

  /* ---------- Секции страницы поездки ---------- */

  function renderHero(root, trip) {
    var hero = utils.el('section', 'trip-hero');
    hero.style.setProperty('--trip-accent', trip.accent);

    var media = utils.el('div', 'trip-hero__media');
    var img = document.createElement('img');
    img.src = trip.cover;
    img.alt = 'Обложка: ' + trip.country;
    media.appendChild(img);
    var shade = utils.el('div', 'trip-hero__shade');
    media.appendChild(shade);
    hero.appendChild(media);

    var inner = utils.el('div', 'container trip-hero__inner');
    inner.appendChild(utils.el('span', 'date-badge', trip.dateLabel));
    inner.appendChild(utils.el('h1', 'trip-hero__title', trip.flag + ' ' + trip.country));
    inner.a
ppendChild(utils.el('p', 'trip-hero__subtitle', trip.subtitle));
    inner.appendChild(utils.el('p', 'trip-hero__cities', trip.cities.join(' · ')));
    trip.stopovers.forEach(function (s) {
      inner.appendChild(utils.el('span', 'stopover-badge', '✈️ Стоповер: ' + s.city + ' ' + s.flag));
    });
    hero.appendChild(inner);
    root.appendChild(hero);
  }

  function renderStory(root, trip) {
    var section = utils.el('section', 'trip-section reveal');
    section.appendChild(utils.el('h2', null, '📖 История'));
    section.appendChild(utils.el('p', 'trip-story', trip.story));
    root.appendChild(section);
  }

  function renderHighlightsAndStats(root, trip) {
    var grid = utils.el('section', 'trip-section trip-columns reveal');

    var hl = utils.el('div', 'trip-highlights');
    hl.appendChild(utils.el('h2', null, '⭐ Яркие моменты'));
    var list = utils.el('ul', 'highlight-list');
    trip.highlights.forEach(function (h) {
      list.appendChild(utils.el('li', 'highlight-item', '⭐ ' + h));
    });
    hl.appendChild(list);
    grid.appendChild(hl);

    var st = utils.el('div', 'trip-stats');
    st.appendChild(utils.el('h2', null, '📊 Цифры'));
    var stats = utils.el('div', 'stats-row');
    [
      ['🗓', trip.stats.days, 'дней'],
      ['📍', trip.stats.cities, 'городов/стран'],
      ['📷', trip.stats.photos, 'фото']
    ].forEach(function (s) {
      var chip = utils.el('div', 'stat-chip glass');
      chip.appendChild(utils.el('span', 'stat-chip__icon', s[0]));
      chip.appendChild(utils.el('span', 'stat-chip__value', String(s[1])));
      chip.appendChild(utils.el('span', 'stat-chip__label', s[2]));
      stats.appendChild(chip);
    });
    st.appendChild(stats);
    var tags = utils.el('p', 'trip-tags');
    trip.tags.forEach(function (t) { tags.appendChild(utils.el('span', 'tag', '#' + t)); });
    st.appendChild(tags);
    grid.appendChild(st);

    root.appendChild(grid);
  }

  /* ---------- Галерея + лайтбокс ---------- */

  function rende
rGallery(root, trip) {
    var section = utils.el('section', 'trip-section reveal');
    section.appendChild(utils.el('h2', null, '🖼 Галерея'));
    var grid = utils.el('div', 'gallery-grid');
    trip.gallery.forEach(function (photo, i) {
      var btn = utils.el('button', 'gallery-thumb');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Открыть фото ' + (i + 1) + ': ' + photo.alt);
      btn.dataset.index = String(i);
      var img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = 'lazy';
      btn.appendChild(img);
      grid.appendChild(btn);
    });
    section.appendChild(grid);
    root.appendChild(section);
    initLightbox(grid, trip.gallery);
  }

  function initLightbox(grid, photos) {
    var dialog = document.getElementById('lightbox');
    if (!dialog) return;
    var img = dialog.querySelector('.lightbox__img');
    var counter = dialog.querySelector('.lightbox__counter');
    var btnPrev = dialog.querySelector('.lightbox__prev');
    var btnNext = dialog.querySelector('.lightbox__next');
    var btnClose = dialog.querySelector('.lightbox__close');
    var current = 0;
    var lastTrigger = null;

    function show(i) {
      current = (i + photos.length) % photos.length;
      img.src = photos[current].src;
      img.alt = photos[current].alt;
      counter.textContent = (current + 1) + ' / ' + photos.length;
    }

    function open(i, trigger) {
      lastTrigger = trigger || null;
      show(i);
      dialog.showModal();
    }

    function close() {
      dialog.close();
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.gallery-thumb');
      if (btn) open(parseInt(btn.dataset.index, 10), btn);
    });

    btnPrev.addEventListener('click', function () { show(current - 1); });
    btnNext.addEventListener('click', function () { show(current + 1); });
    btnClose.addEventListener('click', close);

    dialog.addEventListener('keydow
n', function (e) {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) close(); // клик по затемнению
    });

    dialog.addEventListener('close', function () {
      if (lastTrigger) lastTrigger.focus();
      lastTrigger = null;
    });
  }

  /* ---------- Prev / Next ---------- */

  function renderNav(root, trip) {
    var trips = sortedTrips();
    var idx = trips.findIndex(function (t) { return t.id === trip.id; });
    var prev = idx > 0 ? trips[idx - 1] : null;
    var next = idx < trips.length - 1 ? trips[idx + 1] : null;

    var nav = utils.el('nav', 'trip-nav reveal');
    nav.setAttribute('aria-label', 'Навигация между путешествиями');

    function card(href, text) {
      var a = utils.el('a', 'trip-nav__card glass', text);
      a.href = href;
      return a;
    }

    nav.appendChild(prev
      ? card('trip.html?id=' + prev.id, '← Предыдущее: ' + prev.flag + ' ' + prev.country)
      : card('index.html', '🏠 Все путешествия'));
    nav.appendChild(next
      ? card('trip.html?id=' + next.id, 'Следующее: ' + next.flag + ' ' + next.country + ' →')
      : card('index.html', '🏠 Все путешествия'));

    root.appendChild(nav);
  }

  /* ---------- Init ---------- */

  function init() {
    var root = document.getElementById('trip-root');
    if (!root) return;
    var trip = getTripFromUrl();
    if (!trip) { renderNotFound(root); return; }

    document.title = trip.country + ' · Travel Memory';
    renderHero(root, trip);
    renderStory(root, trip);
    renderHighlightsAndStats(root, trip);
    renderGallery(root, trip);
    renderNav(root, trip);

    if (trip.longread) {
      var banner = utils.el('a', 'longread-banner glass reveal');
      banner.href = trip.longread;
      banner.appendChild(utils.el('span', 'longread-banner__kicker', '📖 Лонгрид'));
      banner.appendChild(utils.el('span', 'longread-banner__title', 'Турция, весна 2017 — интерактивный дневник поездки'));
      root.appendChild(banner);
    }

    utils.observeReveals();
  }

  window.TM.trip = {
    init: init,
    getTripFromUrl: getTripFromUrl
  };
})();
