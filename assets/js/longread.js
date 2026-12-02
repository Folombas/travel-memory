window.TM = window.TM || {};
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  function initReadingProgress() {
    const bar = document.getElementById("reading-bar");
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.width = (p * 100).toFixed(2) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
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

  function initTimeline() {
    const timeline = document.getElementById("trip-timeline");
    const nodes = timeline.querySelectorAll(".tl-node");

    function updateProgress() {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const passed = Math.min(rect.height, Math.max(0, vh * 0.6 - rect.top));
      const p = rect.height > 0 ? (passed / rect.height) * 100 : 0;
      timeline.style.setProperty("--tl-progress", p.toFixed(2) + "%");
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("is-active", entry.isIntersecting));
      }, { rootMargin: "-35% 0px -45% 0px" });
      nodes.forEach(n => io.observe(n));
    }
  }

  function initTilt() {
    const pass = document.getElementById("boarding-pass");
    pass.addEventListener("pointermove", e => {
      const r = pass.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      pass.style.transform = "perspective(900px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg) translateY(-4px)";
    });
    pass.addEventListener("pointerleave", () => { pass.style.transform = ""; });
  }

  function initGallery() {
    const buttons = Array.from(document.querySelectorAll(".media-btn"));
    const dialog = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");

    let index = 0;
    let lastFocus = null;

    function show(i) {
      index = (i + buttons.length) % buttons.length;
      const source = buttons[index].querySelector("img");
      const figcaption = buttons[index].closest("figure").querySelector("figcaption");
      img.src = source.src;
      img.alt = source.alt;
      caption.textContent = figcaption ? figcaption.textContent : source.alt;
      counter.textContent = (index + 1) + " / " + buttons.length;
    }

    function open(i, trigger) {
      lastFocus = trigger || document.activeElement;
      show(i);
      dialog.showModal();
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    buttons.forEach((btn, i) => btn.addEventListener("click", () => open(i, btn)));
    dialog.querySelector("[data-lightbox-close]").addEventListener("click", close);
    dialog.querySelector("[data-lightbox-prev]").addEventListener("click", () => show(index - 1));
    dialog.querySelector("[data-lightbox-next]").addEventListener("click", () => show(index + 1));
    dialog.addEventListener("click", e => { if (e.target === dialog) close(); });
    dialog.addEventListener("close", () => { if (lastFocus) lastFocus.focus(); });
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    });
  }

  function initParallax() {
    const aurora = document.querySelector(".bg-aurora");
    window.addEventListener("scroll", () => {
      aurora.style.transform = "translate3d(0," + (window.scrollY * 0.04) + "px,0)";
    }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initReadingProgress();
    initReveal();
    initNav();
    initTimeline();
    initTilt();
    initGallery();
    initParallax();
  });

  window.TM.longread = { initGallery, initTimeline };
})();
