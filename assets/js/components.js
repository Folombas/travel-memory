// Travel Memory — UI-компоненты. window.TM.ui

window.TM = window.TM || {};

(function () {
  'use strict';

  var utils = window.TM.utils;

  /* ---------- Навигация и мобильное меню ---------- */

  function initNav() {
    var burger = document.querySelector('.nav-burger');
    var menu = document.querySelector('.nav-menu');
    if (!burger || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-locked', open);
    }

    burger.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        burger.focus();
      }
    });
  }

  /* ---------- Переключатель темы ---------- */

  function initTheme() {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;

    function label() {
      var current = document.documentElement.getAttribute('data-theme');
      btn.textContent = current === 'light' ? '🌙' : '☀️';
      btn.setAttribute('aria-label', current === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему');
    }

    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('tm-theme', next); } catch (e) { /* ignore */ }
      label();
    });

    label();
  }

  /* ---------- Карточка поездки ---------- */

  function createTripCard(trip) {
    var a = utils.el('a', 'trip-card glass reveal');
    a.href = 'trip.html?id=' + encodeURIComponent(trip.id);
    a.style.setProperty('--trip-accent', trip.accent);

    var media = utils.el('div', 'trip-card__media');
    var img = document.createElement('img');
    img.src = trip.cover;
    img.alt = 'Обложка: ' + trip.country;
    img.loading = 'lazy';
    media.appendChild(img);
    a.appendChild(media);

    var body = utils.el('div', 'trip-card__body');

    var badge = utils.el('span', 'date-badge', trip.dateLabel);
    body.appendChild(badge);

    var title = utils.el('h3', 'trip-card__title', trip.flag + ' ' + trip.country);
    body.appendChild(title);

    var sub = utils.el('p', 'trip-card__subtitle', trip.subtitle);
    body.appendChild(sub);

    trip.stopovers.forEach(function (s) {
      body.appendChild(utils.el('span', 'stopover-badge', '✈️ Стоповер: ' + s.city + ' ' + s.flag));
    });

    var stats = utils.el('p', 'trip-card__stats',
      '🗓 ' + trip.stats.days + ' дн · 📍 ' + trip.stats.cities + ' · 📷 ' + trip.stats.photos);
    body.appendChild(stats);

    a.appendChild(body);
    return a;
  }

  window.TM.ui = {
    initNav: initNav,
    initTheme: initTheme,
    createTripCard: createTripCard
  };
})();
