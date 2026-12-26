'use strict';

/* Sample portfolio case-study content */
const PROJECTS = [
  {
    title: 'Maison Verre',
    category: 'Brand Identity · 2026',
    client: 'Maison Verre Skincare',
    year: '2026',
    scope: 'Strategy, Wordmark, Packaging',
    summary:
      'A serene visual identity and refillable glass packaging system for a botanical apothecary. Every label strips back cosmetic noise in favor of generous whitespace and tactile cotton stock.',
    outcome: 'Result: Unified 14 product SKUs ahead of the flagship showroom opening.'
  },
  {
    title: 'Kanso Architecture',
    category: 'Digital Experience · 2026',
    client: 'Kanso Architects',
    year: '2026',
    scope: 'UX Design, Responsive Build',
    summary:
      'An airy, photography-led digital archive structured like a printed monograph. Grid rhythm and restrained typography keep focus firmly on daylight, timber, and spatial proportion.',
    outcome: 'Result: Doubled qualified residential inquiry submissions in the first quarter.'
  },
  {
    title: 'Stillness Quarterly',
    category: 'Editorial & Print · 2025',
    client: 'Stillness Press',
    year: '2025',
    scope: 'Art Direction, Layout System',
    summary:
      'Complete editorial redesign for an independent journal exploring slow travel, craft, and interiors. Custom baseline grids pair quiet essay spreads with full-bleed documentary photography.',
    outcome: 'Result: Expanded print distribution across 28 independent bookshops.'
  },
  {
    title: 'Lumen Botanicals',
    category: 'Packaging & Identity · 2025',
    client: 'Lumen Tea House',
    year: '2025',
    scope: 'Visual Identity, Tin Packaging',
    summary:
      'Inspired by early morning light across tea terraces, the identity balances muted mineral greens with crisp embossed emblems for both retail tins and café signage.',
    outcome: 'Result: Adopted across three tasting rooms and an online subscription line.'
  },
  {
    title: 'Atelier North',
    category: 'Digital Showroom · 2025',
    client: 'Atelier North Furniture',
    year: '2025',
    scope: 'Digital Catalog, Design System',
    summary:
      'A quiet web catalog designed for trade architects and private collectors. Interactive finish swatches and clean specification sheets streamline bespoke furniture inquiries.',
    outcome: 'Result: Reduced sample-request turnaround time from days to minutes.'
  },
  {
    title: 'Monolith Monograph',
    category: 'Exhibition Book · 2024',
    client: 'Gallery 09',
    year: '2024',
    scope: 'Book Design, Production Supervision',
    summary:
      'A 240-page linen-bound exhibition catalogue documenting minimalist stone sculpture. Exposed Smyth-sewn binding allows every diptych to open completely flat.',
    outcome: 'Result: First edition print run of 1,500 copies sold out in six weeks.'
  }
];

/* 1. Footer year */
const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* 2. Sticky header scroll state */
const siteHeader = document.getElementById('siteHeader');
const updateHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
};
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

/* 3. Mobile navigation toggle */
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

const setMenuOpen = (isOpen) => {
  if (!navToggle || !primaryNav) return;
  navToggle.setAttribute('aria-expanded', String(isOpen));
  primaryNav.classList.toggle('is-open', isOpen);
};

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

/* 4. Active navigation link on scroll */
const sections = Array.from(document.querySelectorAll('main > section[id]'));

if ('IntersectionObserver' in window && sections.length > 0) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));
}

/* 5. Gentle scroll-reveal animations */
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

/* 6. Portfolio category filtering */
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const portfolioCards = Array.from(document.querySelectorAll('.portfolio-card'));

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });

    portfolioCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) {
        card.classList.add('is-visible');
      }
    });
  });
});

/* 7. Accessible project detail modal */
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalMedia = document.getElementById('modalMedia');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalClient = document.getElementById('modalClient');
const modalYear = document.getElementById('modalYear');
const modalScope = document.getElementById('modalScope');
const modalOutcome = document.getElementById('modalOutcome');

let lastFocusedTrigger = null;

const openProjectModal = (trigger) => {
  const index = Number(trigger.dataset.project);
  const project = PROJECTS[index];
  if (!modal || !project) return;

  lastFocusedTrigger = trigger;

  // Clone the card's artwork node so modal visual matches seamlessly
  const cardMedia = trigger.querySelector('.card-media');
  modalMedia.replaceChildren();
  if (cardMedia) {
    modalMedia.appendChild(cardMedia.cloneNode(true));
  }

  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;
  modalClient.textContent = project.client;
  modalYear.textContent = project.year;
  modalScope.textContent = project.scope;
  modalOutcome.textContent = project.outcome;

  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalClose?.focus();
};

const closeProjectModal = () => {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
};

document.querySelectorAll('.card-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => openProjectModal(trigger));
});

modalClose?.addEventListener('click', closeProjectModal);

modal?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLElement && event.target.dataset.closeModal === 'true') {
    closeProjectModal();
  }
});

/* Keyboard Escape handling */
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (modal && !modal.hidden) {
    closeProjectModal();
  } else if (primaryNav?.classList.contains('is-open')) {
    setMenuOpen(false);
    navToggle?.focus();
  }
});

/* 8. Copy email button */
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');

if (copyEmailBtn && emailText) {
  copyEmailBtn.addEventListener('click', async () => {
    const address = emailText.textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      copyEmailBtn.textContent = 'Copied';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    } catch {
      copyEmailBtn.textContent = 'Select email';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    }
  });
}

/* 9. Contact form validation & simulated send */
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

const setFieldError = (input, errorEl, message) => {
  if (!input || !errorEl) return;
  const wrapper = input.closest('.form-field');
  errorEl.textContent = message;
  wrapper?.classList.toggle('has-error', Boolean(message));
};

const clearFieldError = (input, errorEl) => setFieldError(input, errorEl, '');

nameInput?.addEventListener('input', () => clearFieldError(nameInput, nameError));
emailInput?.addEventListener('input', () => clearFieldError(emailInput, emailError));
messageInput?.addEventListener('input', () => clearFieldError(messageInput, messageError));

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const messageVal = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (!nameVal) {
    setFieldError(nameInput, nameError, 'Please enter your name.');
    isValid = false;
  }

  if (!emailVal || !emailPattern.test(emailVal)) {
    setFieldError(emailInput, emailError, 'Please enter a valid email address.');
    isValid = false;
  }

  if (messageVal.length < 10) {
    setFieldError(messageInput, messageError, 'Please share at least a brief message (10+ characters).');
    isValid = false;
  }

  if (!isValid) return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  // Demo-only delay; replace with fetch() to your backend or form endpoint
  window.setTimeout(() => {
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Inquiry';
    formStatus.textContent =
      'Thank you—your sample message was validated and captured locally (connect a form endpoint to receive emails).';
  }, 600);
});
