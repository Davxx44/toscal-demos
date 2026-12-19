/* ==========================================================================
   Eder barber studios — Interactive Behavior (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Sticky Header Scroll State */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  const drawerClose = document.querySelector("[data-menu-close]");
  const drawerBackdrop = document.querySelector("[data-drawer-backdrop]");

  function setDrawerOpen(open) {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });
    if (drawerClose) {
      drawerClose.addEventListener("click", () => setDrawerOpen(false));
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
    }
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  /* 3. Scroll Reveal Animations */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window) {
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
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* 4. Live Opening Hours Status (Atlantic/Canary) */
  const statusEls = document.querySelectorAll("[data-open-status]");
  const scheduleRows = document.querySelectorAll("[data-day-index]");
  if (statusEls.length > 0 || scheduleRows.length > 0) {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Atlantic/Canary",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayIdx = dayMap[map.weekday];
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      let isOpen = false;
      if (dayIdx >= 1 && dayIdx <= 5) {
        isOpen = (mins >= 600 && mins < 810) || (mins >= 930 && mins < 1200);
      } else if (dayIdx === 6) {
        isOpen = mins >= 600 && mins < 1080;
      }

      statusEls.forEach((el) => {
        el.classList.remove("status-badge--open", "status-badge--closed");
        el.classList.add(isOpen ? "status-badge--open" : "status-badge--closed");
        const label = el.querySelector("[data-status-label]");
        if (label) {
          label.textContent = isOpen ? "Abierto ahora (hora canaria)" : "Cerrado ahora (hora canaria)";
        }
      });

      scheduleRows.forEach((row) => {
        if (parseInt(row.getAttribute("data-day-index"), 10) === dayIdx) {
          row.classList.add("is-today");
        }
      });
    } catch (_) {
      // Fallback gracefully if Intl timezone isn't supported
    }
  }

  /* 5. Gallery Filter & Lightbox Modal */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const galleryCards = Array.from(document.querySelectorAll("[data-gallery-item]"));

  if (filterBtns.length > 0 && galleryCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        galleryCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = target === "all" || cat === target;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  const lightbox = document.querySelector("[data-lightbox]");
  if (lightbox && galleryCards.length > 0) {
    const lbImg = lightbox.querySelector("[data-lightbox-img]");
    const lbCat = lightbox.querySelector("[data-lightbox-cat]");
    const lbTitle = lightbox.querySelector("[data-lightbox-title]");
    const lbClose = lightbox.querySelector("[data-lightbox-close]");
    const lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    const lbNext = lightbox.querySelector("[data-lightbox-next]");

    let visibleItems = [];
    let currentIndex = 0;

    function getVisibleCards() {
      return galleryCards.filter((c) => !c.classList.contains("is-hidden"));
    }

    function renderLightbox(index) {
      if (!visibleItems.length) return;
      currentIndex = (index + visibleItems.length) % visibleItems.length;
      const card = visibleItems[currentIndex];
      lbImg.src = card.getAttribute("data-full") || "";
      lbImg.alt = card.getAttribute("data-alt") || "";
      lbCat.textContent = card.getAttribute("data-cat-label") || "";
      lbTitle.textContent = card.getAttribute("data-caption") || "";
    }

    function openLightbox(card) {
      visibleItems = getVisibleCards();
      const idx = visibleItems.indexOf(card);
      renderLightbox(idx >= 0 ? idx : 0);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
    }

    galleryCards.forEach((card) => {
      card.addEventListener("click", () => openLightbox(card));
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

  /* 6. Client-side Contact Inquiry Form */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const feedback = contactForm.querySelector("[data-form-feedback]");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameInput = contactForm.querySelector("#nombre");
      const phoneInput = contactForm.querySelector("#telefono");
      const messageInput = contactForm.querySelector("#mensaje");

      const setErr = (id, msg) => {
        const el = contactForm.querySelector('[data-error-for="' + id + '"]');
        if (el) el.textContent = msg;
      };

      setErr("nombre", "");
      setErr("telefono", "");
      setErr("mensaje", "");

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setErr("nombre", "Por favor, indica tu nombre.");
        valid = false;
      }

      const digits = phoneInput.value.replace(/\D/g, "");
      if (digits.length < 9) {
        setErr("telefono", "Introduce un teléfono válido de al menos 9 dígitos.");
        valid = false;
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 8) {
        setErr("mensaje", "Cuéntanos brevemente en qué podemos ayudarte.");
        valid = false;
      }

      if (!valid) {
        feedback.className = "form-feedback form-feedback--error is-visible";
        feedback.textContent = "Revisa los campos marcados antes de enviar tu consulta.";
        return;
      }

      const clientName = nameInput.value.trim();
      feedback.className = "form-feedback form-feedback--success is-visible";
      feedback.innerHTML =
        "<strong>¡Gracias, " +
        clientName.replace(/[<>&"]/g, "") +
        "!</strong> Tu consulta se ha registrado correctamente. Para confirmar cita al instante, reserva directamente en <strong>Booksy</strong> o llámanos al <strong>672 27 18 53</strong>.";
      contactForm.reset();
    });
  }
})();
