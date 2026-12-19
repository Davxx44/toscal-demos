/* ==========================================================================
   Andarife Gastrobar — Main Interactive Script (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Sticky Header Scroll State */
  const header = document.querySelector(".site-header");
  if (header && header.classList.contains("site-header--transparent")) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const menuClose = document.querySelector("[data-menu-close]");

  if (menuToggle && drawer) {
    const openDrawer = () => {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (menuClose) menuClose.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      menuToggle.focus();
    };

    menuToggle.addEventListener("click", openDrawer);
    if (menuClose) menuClose.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* 3. Subtle Scroll Reveal */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length > 0) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* 4. Interactive Menu Category Filters (carta.html) */
  const filterButtons = document.querySelectorAll("[data-menu-filter]");
  const menuSections = document.querySelectorAll("[data-menu-category]");
  const countLabel = document.querySelector("[data-menu-count]");

  if (filterButtons.length > 0 && menuSections.length > 0) {
    const updateFilter = (cat) => {
      let visibleItems = 0;

      menuSections.forEach((sec) => {
        const match = cat === "all" || sec.dataset.menuCategory === cat;
        sec.hidden = !match;
        if (match) {
          visibleItems += sec.querySelectorAll(".menu-item").length;
        }
      });

      filterButtons.forEach((btn) => {
        const active = btn.dataset.menuFilter === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (countLabel) {
        countLabel.textContent =
          visibleItems === 1 ? "1 referencia" : visibleItems + " referencias";
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateFilter(btn.dataset.menuFilter || "all");
      });
    });

    // Support hash deep-link like carta.html#bodega
    const hash = window.location.hash.replace("#", "");
    const matchingBtn = Array.from(filterButtons).find(
      (b) => b.dataset.menuFilter === hash
    );
    if (matchingBtn) {
      updateFilter(hash);
    } else {
      updateFilter("all");
    }
  }

  /* 5. Gallery Lightbox (nosotros.html) */
  const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  const lightbox = document.querySelector("[data-lightbox]");

  if (galleryTriggers.length > 0 && lightbox) {
    const lbImg = lightbox.querySelector("[data-lightbox-img]");
    const lbTitle = lightbox.querySelector("[data-lightbox-title]");
    const lbDesc = lightbox.querySelector("[data-lightbox-desc]");
    const lbCounter = lightbox.querySelector("[data-lightbox-counter]");
    const lbClose = lightbox.querySelector("[data-lightbox-close]");
    const lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    const lbNext = lightbox.querySelector("[data-lightbox-next]");

    let currentIndex = 0;
    let lastFocused = null;

    const renderLightbox = (index) => {
      currentIndex = (index + galleryTriggers.length) % galleryTriggers.length;
      const item = galleryTriggers[currentIndex];
      if (lbImg) {
        lbImg.src = item.dataset.lightboxSrc || "";
        lbImg.alt = item.dataset.lightboxTitle || "Fotografía de Andarife Gastrobar";
      }
      if (lbTitle) lbTitle.textContent = item.dataset.lightboxTitle || "";
      if (lbDesc) lbDesc.textContent = item.dataset.lightboxDesc || "";
      if (lbCounter) {
        lbCounter.textContent = (currentIndex + 1) + " / " + galleryTriggers.length;
      }
    };

    const openLightbox = (index) => {
      lastFocused = document.activeElement;
      renderLightbox(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    galleryTriggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => openLightbox(idx));
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => renderLightbox(currentIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => renderLightbox(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
    });
  }

  /* 6. Live Canary Islands Schedule Highlight & Open Status */
  const statusEl = document.querySelector("[data-live-status]");
  const dayRows = document.querySelectorAll("[data-day-index]");

  if (statusEl || dayRows.length > 0) {
    try {
      const now = new Date();
      const canaryFormatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Atlantic/Canary",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const parts = canaryFormatter.formatToParts(now);
      const weekdayStr = (parts.find((p) => p.type === "weekday") || {}).value;
      const hour = parseInt((parts.find((p) => p.type === "hour") || {}).value || "0", 10);
      const minute = parseInt((parts.find((p) => p.type === "minute") || {}).value || "0", 10);
      const mins = hour * 60 + minute;

      // Map weekday: 0=Sun, 1=Mon, ... 6=Sat
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const todayIdx = dayMap[weekdayStr];

      dayRows.forEach((row) => {
        if (Number(row.dataset.dayIndex) === todayIdx) {
          row.classList.add("is-today");
        }
      });

      if (statusEl && todayIdx !== undefined) {
        // Verified hours:
        // Mon(1)-Wed(3): Closed
        // Thu(4): 19:00-23:00
        // Fri(5)-Sat(6): 13:00-16:00, 19:00-23:00
        // Sun(0): 13:00-16:00
        const schedules = {
          0: [[13 * 60, 16 * 60]],
          1: [],
          2: [],
          3: [],
          4: [[19 * 60, 23 * 60]],
          5: [[13 * 60, 16 * 60], [19 * 60, 23 * 60]],
          6: [[13 * 60, 16 * 60], [19 * 60, 23 * 60]],
        };
        const slots = schedules[todayIdx] || [];
        const isOpen = slots.some(([start, end]) => mins >= start && mins < end);

        if (isOpen) {
          statusEl.classList.remove("status-pill--closed");
          statusEl.innerHTML = '<span class="status-dot"></span> Abierto ahora (hora canaria)';
        } else {
          statusEl.classList.add("status-pill--closed");
          statusEl.innerHTML = '<span class="status-dot"></span> Cerrado ahora · Consulta el horario';
        }
      }
    } catch (_err) {
      // Fallback silently if Intl timeZone is unavailable
    }
  }
})();
