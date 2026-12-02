window.TM = window.TM || {};
(function () {
  "use strict";

  const data = window.TRAVEL_DATA;
  const grid = document.getElementById("trip-grid");
  const dialog = document.getElementById("trip-dialog");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastFocus = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function createCard(trip) {
    const card = el("article", "trip-card reveal" + (trip.page ? " trip-card--featured" : ""));
    card.style.setProperty("--accent", trip.accent);

    const img = el("img", "trip-card__cover");
    img.src = trip.cover;
    img.alt = trip.country + " · " + trip.dateLabel;
    img.loading = "lazy";
    card.appendChild(img);

    const body = el("div", "trip-card__body");
    body.appendChild(el("span", "trip-card__date", trip.dateLabel));
    body.appendChild(el("h3", "trip-card__title", trip.flag + " " + trip.country));
    body.appendChild(el("p", "trip-card__sub", trip.subtitle));

    const meta = el("div", "trip-card__meta");
    meta.appendChild(el("span", "chip", trip.season + " " + trip.year));
    if (trip.stopovers.length) {
      meta.appendChild(el("span", "chip chip-sand", "✈️ " + trip.stopovers.map(s => s.city).join(", ")));
    }
    if (trip.stats.cities) meta.appendChild(el("span", "chip", "🏙️ " + trip.stats.cities));
    body.appendChild(meta);

    if (trip.page) {
      const link = el("a", "trip-card__cta", "Открыть лонгрид →");
      link.href = trip.page;
      body.appendChild(link);
    } else {
      const btn = el("button", "trip-card__cta", "Смотреть карточку →");
      btn.type = "button";
      btn.dataset.tripId = trip.id;
      body.appendChild(btn);
    }

    card.appendChild(body);
    return card;
  }

  function render(filter) {
    grid.innerHTML = "";
    const trips = data.trips
      .slice()
      .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
      .filter(t => filter === "all" || String(t.year) === filter);
    trips.forEach(t => grid.appendChild(createCard(t)));
    observeReveals(grid.querySelectorAll(".reveal"));
  }

  function openDialog(trip, trigger) {
    lastFocus = trigger || document.activeElement;
    document.getElementById("trip-dialog-cover").src = trip.cover;
    document.getElementById("trip-dialog-cover").alt = trip.country;
    document.getElementById("trip-dialog-date").textContent = trip.dateLabel;
    document.getElementById("trip-dialog-title").textContent = trip.flag + " " + trip.country;
    document.getElementById("trip-dialog-story").textContent = trip.story;

    const facts = document.getElementById("trip-dialog-facts");
    facts.innerHTML = "";
    const rows = [
      ["Сезон", trip.season + " " + trip.year],
      ["Маршрут", trip.cities.join(" · ")],
      ["Стоповеры", trip.stopovers.length ? trip.stopovers.map(s => s.city + " " + s.flag).join(", ") : "нет"],
      ["Стран в главе", String(trip.countryCount)]
    ];
    rows.forEach(([k, v]) => {
      const row = el("div");
      row.appendChild(el("dt", null, k));
      row.appendChild(el("dd", null, v));
      facts.appendChild(row);
    });

    const tags = document.getElementById("trip-dialog-tags");
    tags.innerHTML = "";
    trip.highlights.forEach(h => tags.appendChild(el("span", "chip chip-sea", h)));
    trip.tags.forEach(t => tags.appendChild(el("span", "chip", "#" + t)));

    dialog.showModal();
  }

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  function observeReveals(nodes) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(n => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    nodes.forEach(n => io.observe(n));
  }

  function initFilters() {
    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(b => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        render(btn.dataset.filter);
      });
    });
  }

  function initGridEvents() {
    grid.addEventListener("click", e => {
      const btn = e.target.closest("[data-trip-id]");
      const trip = data.trips.find(t => t.id === btn.dataset.tripId);
      openDialog(trip, btn);
    });
    if (dialog) {
      dialog.querySelector("[data-close]").addEventListener("click", closeDialog);
      dialog.addEventListener("click", e => { if (e.target === dialog) closeDialog(); });
      dialog.addEventListener("close", () => { if (lastFocus) lastFocus.focus(); });
    }
  }

  function initNav() {
    const links = document.querySelectorAll("[data-nav]");
    const sections = document.querySelectorAll("[data-section]");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.setAttribute("aria-current", String(l.dataset.nav === entry.target.dataset.section)));
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    sections.forEach(s => io.observe(s));
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(c => { c.textContent = c.dataset.count; });
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const node = entry.target;
        const target = Number(node.dataset.count);
        const start = performance.now();
        const dur = 900;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          node.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(node);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  }

  function initParallax() {
    const aurora = document.querySelector(".bg-aurora");
    window.addEventListener("scroll", () => {
      aurora.style.transform = "translate3d(0," + (window.scrollY * 0.04) + "px,0)";
    }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    render("all");
    initFilters();
    initGridEvents();
    initNav();
    initCounters();
    initParallax();
    observeReveals(document.querySelectorAll(".reveal"));
  });

  window.TM.home = { render, openDialog };
})();
