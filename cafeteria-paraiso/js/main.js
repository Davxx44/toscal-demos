/* ==========================================================================
   Cafetería Paraíso — Interactive behavior (vanilla JS, zero dependencies)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initCanaryHoursStatus();
  initMenuFilters();
  initGalleryAndLightbox();
  initFaqAccordion();
  initScrollReveal();
});

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* Live open/closed calculation in Atlantic/Canary timezone */
function initCanaryHoursStatus() {
  const statusEls = document.querySelectorAll('[data-open-status]');
  const dayRows = document.querySelectorAll('[data-day-index]');
  if (!statusEls.length && !dayRows.length) return;

  // Schedule: 0=Sun, 1=Mon ... 5=Fri, 6=Sat (closed)
  const schedule = {
    0: { open: 9 * 60, close: 23 * 60, label: '09:00 – 23:00' },
    1: { open: 8 * 60, close: 23 * 60, label: '08:00 – 23:00' },
    2: { open: 8 * 60, close: 23 * 60, label: '08:00 – 23:00' },
    3: { open: 8 * 60, close: 23 * 60, label: '08:00 – 23:00' },
    4: { open: 8 * 60, close: 23 * 60, label: '08:00 – 23:00' },
    5: { open: 8 * 60, close: 23 * 60, label: '08:00 – 23:00' },
    6: null // Sábado cerrado
  };

  let dayIdx = new Date().getDay();
  let minutes = new Date().getHours() * 60 + new Date().getMinutes();

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Atlantic/Canary',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    if (map.weekday in days) dayIdx = days[map.weekday];
    const h = parseInt(map.hour, 10);
    const m = parseInt(map.minute, 10);
    if (!Number.isNaN(h) && !Number.isNaN(m)) {
      minutes = (h === 24 ? 0 : h) * 60 + m;
    }
  } catch (_) {
    // Fallback to browser local time
  }

  dayRows.forEach((row) => {
    const idx = Number(row.getAttribute('data-day-index'));
    row.classList.toggle('is-today', idx === dayIdx);
  });

  const todaySlot = schedule[dayIdx];
  const isOpen = Boolean(todaySlot && minutes >= todaySlot.open && minutes < todaySlot.close);

  let text = '';
  if (isOpen) {
    text = `Abierto ahora · Hoy hasta las 23:00 (hora canaria)`;
  } else if (dayIdx === 6) {
    text = 'Cerrado hoy (sábado) · Abrimos domingo a las 09:00';
  } else if (todaySlot && minutes < todaySlot.open) {
    const openHour = dayIdx === 0 ? '09:00' : '08:00';
    text = `Cerrado ahora · Hoy abrimos a las ${openHour}`;
  } else {
    const nextText = dayIdx === 5 ? 'Abrimos domingo a las 09:00' : 'Abrimos mañana a las 08:00';
    text = `Cerrado ahora · ${nextText}`;
  }

  statusEls.forEach((el) => {
    el.classList.toggle('is-closed', !isOpen);
    const label = el.querySelector('[data-status-text]');
    if (label) label.textContent = text;
  });
}

/* Interactive Menu Filtering & Search */
function initMenuFilters() {
  const tabs = document.querySelectorAll('[data-menu-filter]');
  const sections = document.querySelectorAll('[data-menu-category]');
  const searchInput = document.querySelector('[data-menu-search]');
  const emptyState = document.querySelector('[data-menu-empty]');
  if (!tabs.length || !sections.length) return;

  let activeCat = 'all';
  let query = '';

  const applyFilter = () => {
    let visibleCount = 0;
    const normalized = query.trim().toLowerCase();

    sections.forEach((sec) => {
      const cat = sec.getAttribute('data-menu-category');
      const catMatch = activeCat === 'all' || cat === activeCat;

      if (!catMatch) {
        sec.classList.add('is-hidden');
        return;
      }

      const items = sec.querySelectorAll('[data-menu-item]');
      let secVisible = 0;
      items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const match = !normalized || text.includes(normalized);
        item.classList.toggle('is-hidden', !match);
        if (match) secVisible++;
      });

      sec.classList.toggle('is-hidden', secVisible === 0);
      visibleCount += secVisible;
    });

    if (emptyState) {
      emptyState.classList.toggle('is-visible', visibleCount === 0);
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCat = tab.getAttribute('data-menu-filter') || 'all';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value || '';
      applyFilter();
    });
  }
}

/* Gallery Filtering & Accessible Lightbox */
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const items = Array.from(document.querySelectorAll('[data-gallery-item]'));
  const lightbox = document.querySelector('[data-lightbox]');
  if (!items.length) return;

  let visibleItems = [...items];
  let currentIndex = 0;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-gallery-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      items.forEach((item) => {
        const cat = item.getAttribute('data-gallery-category');
        const show = filter === 'all' || cat === filter;
        item.classList.toggle('is-hidden', !show);
      });
      visibleItems = items.filter((i) => !i.classList.contains('is-hidden'));
    });
  });

  if (!lightbox) return;

  const imgEl = lightbox.querySelector('[data-lightbox-img]');
  const titleEl = lightbox.querySelector('[data-lightbox-title]');
  const descEl = lightbox.querySelector('[data-lightbox-desc]');
  const countEl = lightbox.querySelector('[data-lightbox-count]');
  const closeBtn = lightbox.querySelector('[data-lightbox-close]');
  const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
  const nextBtn = lightbox.querySelector('[data-lightbox-next]');

  const renderSlide = (idx) => {
    if (!visibleItems.length) return;
    currentIndex = (idx + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const src = item.getAttribute('data-src');
    const title = item.getAttribute('data-title') || '';
    const desc = item.getAttribute('data-desc') || '';

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = title;
    }
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (countEl) countEl.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
  };

  const openLightbox = (item) => {
    visibleItems = items.filter((i) => !i.classList.contains('is-hidden'));
    const idx = visibleItems.indexOf(item);
    renderSlide(idx >= 0 ? idx : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  items.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
}

/* FAQ Accordion */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('[data-faq-trigger]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/* Subtle Reveal on Scroll */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach((el) => io.observe(el));
}
