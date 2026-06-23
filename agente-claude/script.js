/* ============================================================
   METALLUM ACADEMY — script.js
   Vanilla JS | IntersectionObserver | Scroll Header | Form Validation
   ============================================================ */

(function () {
  'use strict';

  /* ---- Utility: query helpers ---- */
  const qs  = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ============================================================
     1. HEADER SCROLL EFFECT
     Adds/removes `.scrolled` class when user scrolls past threshold.
     CSS applies backdrop-filter: blur(10px) on `.scrolled`.
     ============================================================ */
  (function initScrollHeader() {
    const header    = qs('#header');
    const threshold = 60;

    if (!header) return;

    function onScroll() {
      const past = window.scrollY > threshold;
      header.classList.toggle('scrolled', past);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load in case of deep-link
  })();

  /* ============================================================
     2. FADE-IN ON SCROLL — IntersectionObserver
     All elements with `.fade-in-element` are watched.
     When they cross the viewport threshold they receive `.visible`,
     triggering the CSS opacity/transform transition in style.css.
     ============================================================ */
  (function initFadeIn() {
    const elements = qsa('.fade-in-element');

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // fire once per element
          }
        });
      },
      {
        threshold:  0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  })();

  /* ============================================================
     3. SMOOTH SCROLL — CTA & NAV LINKS
     Intercepts anchor clicks and scrolls smoothly to targets,
     compensating for the fixed header height.
     ============================================================ */
  (function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      const headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '64',
        10
      );

      const targetTop =
        target.getBoundingClientRect().top + window.scrollY - headerH - 8;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      // close mobile menu if open
      const navMenu   = qs('#navMenu');
      const navToggle = qs('#navToggle');
      if (navMenu && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  /* ============================================================
     4. MOBILE NAV TOGGLE
     ============================================================ */
  (function initMobileNav() {
    const toggle  = qs('#navToggle');
    const navMenu = qs('#navMenu');

    if (!toggle || !navMenu) return;

    toggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  })();

  /* ============================================================
     5. CONTACT FORM VALIDATION
     Real-time field validation with accessible error messages.
     Simulates a successful submission (no back-end).
     ============================================================ */
  (function initFormValidation() {
    const form    = qs('#contactForm');
    const success = qs('#formSuccess');

    if (!form) return;

    /* Validation rules per field */
    const rules = {
      nombre: {
        validate: function (v) { return v.trim().length >= 2; },
        error:    'Por favor ingresá tu nombre (mínimo 2 caracteres).',
      },
      email: {
        validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
        error:    'Ingresá un correo electrónico válido.',
      },
      instrumento: {
        validate: function (v) { return v !== ''; },
        error:    'Elegí tu instrumento de interés.',
      },
      mensaje: {
        validate: function (v) { return v.trim().length >= 10; },
        error:    'El mensaje debe tener al menos 10 caracteres.',
      },
    };

    /* Show/hide error for a given field */
    function setFieldState(field, isValid, errorMsg) {
      const errorEl = qs('#' + field.id + 'Error');

      field.classList.toggle('input-error', !isValid);
      field.classList.toggle('input-valid',  isValid);

      if (errorEl) {
        errorEl.textContent = isValid ? '' : errorMsg;
      }
    }

    /* Validate a single field; returns bool */
    function validateField(field) {
      const rule = rules[field.name];
      if (!rule) return true;

      const valid = rule.validate(field.value);
      setFieldState(field, valid, rule.error);
      return valid;
    }

    /* Lazy validation: only show errors after first blur */
    Object.keys(rules).forEach(function (name) {
      const field = form.elements[name];
      if (!field) return;

      field.addEventListener('blur', function () {
        validateField(field);
      });

      field.addEventListener('input', function () {
        if (field.classList.contains('input-error') ||
            field.classList.contains('input-valid')) {
          validateField(field);
        }
      });
    });

    /* Submit handler */
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let allValid = true;

      Object.keys(rules).forEach(function (name) {
        const field = form.elements[name];
        if (field && !validateField(field)) {
          allValid = false;
        }
      });

      if (!allValid) {
        /* Focus first invalid field */
        const firstInvalid = form.querySelector('.input-error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* Simulate sending — disable button & show spinner text */
      const submitBtn  = form.querySelector('[type="submit"]');
      const btnText    = qs('.btn__text', submitBtn);
      const originalTx = btnText ? btnText.textContent : 'Enviar Audición';

      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Enviando...';

      setTimeout(function () {
        form.reset();

        /* Clear validation classes */
        Object.keys(rules).forEach(function (name) {
          const field = form.elements[name];
          if (field) {
            field.classList.remove('input-error', 'input-valid');
          }
        });

        /* Clear inline errors */
        qsa('.form-error', form).forEach(function (el) {
          el.textContent = '';
        });

        submitBtn.disabled = false;
        if (btnText) btnText.textContent = originalTx;

        if (success) {
          success.removeAttribute('hidden');
          success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

          /* Auto-hide after 6 s */
          setTimeout(function () {
            success.setAttribute('hidden', '');
          }, 6000);
        }
      }, 1200);
    });
  })();

  /* ============================================================
     6. ACTIVE NAV LINK HIGHLIGHT (scroll-spy)
     Marks the current section's nav link as active based on
     which section is closest to the top of the viewport.
     ============================================================ */
  (function initScrollSpy() {
    const sections = qsa('main section[id]');
    const navLinks = qsa('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const headerH = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h') || '64',
      10
    );

    function getCurrentSection() {
      let current = sections[0];

      sections.forEach(function (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerH + 40) {
          current = section;
        }
      });

      return current;
    }

    function updateActiveLink() {
      const active = getCurrentSection();

      navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        const isActive = href === '#' + active.id;
        link.classList.toggle('nav-link--active', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  })();

})();
