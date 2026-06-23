/**
 * METALLUM ACADEMY — SCRIPT (script.js)
 * High-performance, clean, modular Vanilla JS for interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollAnimations();
  initActiveNavLinkOnScroll();
  initFormValidationAndSubmission();
});

/**
 * 1. Dynamic Header scroll logic
 * Adds/removes '.scrolled' class based on window vertical offset.
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Run once initially in case page loads scrolled down
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 2. Mobile Menu interactions & Accessibility
 * Toggles responsive side navigation and updates ARIA states.
 */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navToggle || !navMenu) return;

  const toggleMenu = (forceState) => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    const nextState = typeof forceState === 'boolean' ? forceState : !isExpanded;

    navToggle.setAttribute('aria-expanded', nextState);
    navMenu.classList.toggle('active', nextState);
    document.body.style.overflow = nextState ? 'hidden' : '';
  };

  // Click event to toggle menu
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu when clicking on any navigation link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close menu when clicking outside of navigation area
  document.addEventListener('click', (e) => {
    const isClickInsideMenu = navMenu.contains(e.target);
    const isClickInsideToggle = navToggle.contains(e.target);
    const isMenuActive = navMenu.classList.contains('active');

    if (!isClickInsideMenu && !isClickInsideToggle && isMenuActive) {
      toggleMenu(false);
    }
  });

  // Close menu on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      toggleMenu(false);
      navToggle.focus();
    }
  });
}

/**
 * 3. Scroll Reveal Entrance Animations
 * Triggers fade-in-up class when elements scroll into active viewport.
 */
function initScrollAnimations() {
  const animElements = document.querySelectorAll('.section-scroll-fade');
  if (animElements.length === 0) return;

  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.15 // trigger when 15% of element is visible
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        self.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, observerOptions);

  animElements.forEach(el => observer.observe(el));
}

/**
 * 4. Sync Navigation Links with active viewport section
 * Highlights the nav item corresponding to the section visible on screen.
 */
function initActiveNavLinkOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const spyScroll = () => {
    let currentActiveId = '';
    const scrollPosition = window.scrollY + 150; // offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentActiveId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentActiveId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', spyScroll, { passive: true });
  spyScroll(); // Initial run
}

/**
 * 5. High-fidelity Form Validation and Success Modal Triggering
 * Intercepts default submission, runs custom validation checks, and prompts success overlay.
 */
function initFormValidationAndSubmission() {
  const form = document.getElementById('contactForm');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (!form || !successModal || !closeModalBtn) return;

  // Regex rules
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const validateField = (input) => {
    const parent = input.parentElement;
    let isValid = true;

    // Reset error class
    parent.classList.remove('invalid');

    if (input.required) {
      if (input.value.trim() === '') {
        isValid = false;
      }
    }

    if (isValid && input.type === 'email') {
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
      }
    }

    if (!isValid) {
      parent.classList.add('invalid');
    }

    return isValid;
  };

  // Real-time validation inputs feedback
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventType, () => {
      validateField(input);
    });
    
    // Blur validation
    input.addEventListener('blur', () => {
      validateField(input);
    });
  });

  // Modal control functions
  const openModal = () => {
    successModal.classList.add('active');
    successModal.setAttribute('aria-hidden', 'false');
    closeModalBtn.focus();
    document.body.style.overflow = 'hidden'; // lock scroll
  };

  const closeModal = () => {
    successModal.classList.remove('active');
    successModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // restore scroll
    
    // Redirect scroll or focus to the hero section or top
    const formSection = document.getElementById('inscripcion');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Submit Listener
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    let firstInvalidElement = null;

    // Validate all elements
    inputs.forEach(input => {
      const fieldValid = validateField(input);
      if (!fieldValid) {
        isFormValid = false;
        if (!firstInvalidElement) {
          firstInvalidElement = input;
        }
      }
    });

    if (isFormValid) {
      // Open success feedback overlay modal
      openModal();
      // Reset form
      form.reset();
      // Remove any lingering invalid styles (just in case)
      form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('invalid');
      });
    } else if (firstInvalidElement) {
      // Focus on the first element containing errors
      firstInvalidElement.focus();
    }
  });

  // Close modal click event
  closeModalBtn.addEventListener('click', closeModal);

  // Close modal click outside card
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeModal();
    }
  });

  // Close modal on escape press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
      closeModal();
    }
  });
}
