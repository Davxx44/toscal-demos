/* ==========================================================================
   Moneiba Peluquería y Estética — Interacciones y Catálogo
   ========================================================================== */
(function () {
  "use strict";

  // 1. Header scroll state
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile drawer navigation
  const navToggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (navToggle && drawer) {
    const setOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        navToggle.focus();
      }
    });
  }

  // 3. Subtle reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Services interactive filter + live search (servicios.html)
  const catalogRoot = document.querySelector("[data-services-catalog]");
  if (catalogRoot) {
    const searchInput = document.querySelector("[data-service-search]");
    const filterButtons = Array.from(document.querySelectorAll("[data-category-filter]"));
    const categoryBlocks = Array.from(catalogRoot.querySelectorAll("[data-category-block]"));
    const countLabel = document.querySelector("[data-results-count]");
    const emptyState = document.querySelector("[data-empty-state]");
    const resetBtn = document.querySelector("[data-reset-filters]");

    let activeCategory = "all";

    const normalize = (str) =>
      (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const applyFilters = () => {
      const q = normalize(searchInput ? searchInput.value.trim() : "");
      let visibleServices = 0;
      let visibleCategories = 0;

      categoryBlocks.forEach((block) => {
        const catId = block.getAttribute("data-category-block");
        const matchesCat = activeCategory === "all" || activeCategory === catId;
        const cards = Array.from(block.querySelectorAll("[data-service-card]"));
        let catVisibleCount = 0;

        cards.forEach((card) => {
          const text = normalize(card.textContent);
          const matchesQuery = !q || text.includes(q);
          const show = matchesCat && matchesQuery;
          card.hidden = !show;
          if (show) {
            catVisibleCount++;
            visibleServices++;
          }
        });

        block.hidden = catVisibleCount === 0;
        if (catVisibleCount > 0) visibleCategories++;
      });

      if (countLabel) {
        countLabel.textContent =
          visibleServices === 1
            ? "1 servicio mostrado"
            : visibleServices + " servicios en " + visibleCategories + (visibleCategories === 1 ? " categoría" : " categorías");
      }

      if (emptyState) {
        emptyState.hidden = visibleServices > 0;
      }
    };

    const setActiveCategory = (cat, updateHash) => {
      activeCategory = cat;
      filterButtons.forEach((btn) => {
        const isMatch = btn.getAttribute("data-category-filter") === cat;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });
      applyFilters();
      if (updateHash) {
        if (cat === "all") {
          history.replaceState(null, "", window.location.pathname);
        } else {
          history.replaceState(null, "", "#" + cat);
        }
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveCategory(btn.getAttribute("data-category-filter"), true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        setActiveCategory("all", true);
        if (searchInput) searchInput.focus();
      });
    }

    // Apply initial hash if present (e.g. servicios.html#mechas)
    const initialHash = window.location.hash.replace("#", "");
    const hasHashCat = filterButtons.some((b) => b.getAttribute("data-category-filter") === initialHash);
    if (initialHash && hasHashCat) {
      setActiveCategory(initialHash, false);
    } else {
      applyFilters();
    }
  }

  // 5. Gallery filters + Lightbox (galeria.html)
  const galleryRoot = document.querySelector("[data-gallery-grid]");
  const lightbox = document.querySelector("[data-lightbox]");
  if (galleryRoot) {
    const filterBtns = Array.from(document.querySelectorAll("[data-gallery-filter]"));
    const items = Array.from(galleryRoot.querySelectorAll("[data-gallery-item]"));
    let activeList = items.slice();
    let currentIndex = 0;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-gallery-filter");
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        items.forEach((item) => {
          const itemCat = item.getAttribute("data-gallery-cat");
          item.hidden = cat !== "all" && itemCat !== cat;
        });
        activeList = items.filter((item) => !item.hidden);
      });
    });

    if (lightbox) {
      const lbImg = lightbox.querySelector("[data-lb-img]");
      const lbCat = lightbox.querySelector("[data-lb-cat]");
      const lbTitle = lightbox.querySelector("[data-lb-title]");
      const lbDesc = lightbox.querySelector("[data-lb-desc]");
      const lbClose = lightbox.querySelector("[data-lb-close]");
      const lbPrev = lightbox.querySelector("[data-lb-prev]");
      const lbNext = lightbox.querySelector("[data-lb-next]");
      let lastTrigger = null;

      const renderLightbox = (index) => {
        if (!activeList.length) return;
        currentIndex = (index + activeList.length) % activeList.length;
        const item = activeList[currentIndex];
        lbImg.src = item.getAttribute("data-src");
        lbImg.alt = item.getAttribute("data-alt") || "";
        lbCat.textContent = item.getAttribute("data-cat-label") || "";
        lbTitle.textContent = item.getAttribute("data-title") || "";
        lbDesc.textContent = item.getAttribute("data-desc") || "";
      };

      const openLightbox = (item) => {
        activeList = items.filter((it) => !it.hidden);
        const idx = activeList.indexOf(item);
        lastTrigger = item;
        renderLightbox(idx >= 0 ? idx : 0);
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        if (lbClose) lbClose.focus();
      };

      const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.style.overflow = "";
        if (lastTrigger) lastTrigger.focus();
      };

      items.forEach((item) => {
        item.addEventListener("click", () => openLightbox(item));
      });

      if (lbClose) lbClose.addEventListener("click", closeLightbox);
      if (lbPrev) lbPrev.addEventListener("click", () => renderLightbox(currentIndex - 1));
      if (lbNext) lbNext.addEventListener("click", () => renderLightbox(currentIndex + 1));

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      document.addEventListener("keydown", (e) => {
        if (lightbox.hidden) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
        if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
      });
    }
  }

  // 6. Highlight today's opening hours in Canary time (contacto.html)
  const hoursTable = document.querySelector("[data-hours-table]");
  if (hoursTable) {
    try {
      const weekday = new Intl.DateTimeFormat("es-ES", {
        weekday: "long",
        timeZone: "Atlantic/Canary",
      })
        .format(new Date())
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const row = hoursTable.querySelector('[data-day="' + weekday + '"]');
      if (row) row.classList.add("is-today");
    } catch (_) {
      // Fallback silently if Intl timeZone is unavailable
    }
  }
})();
