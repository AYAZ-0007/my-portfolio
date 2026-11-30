/**
 * Editorial Minimalist Portfolio Interactions
 * Author: Ayaz Mazrun
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbarScroll();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initContactForm();
});

/* ==========================================================================
   1. Top Reading / Scroll Progress Bar
   ========================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${progress}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ==========================================================================
   2. Navbar Elevation on Scroll
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function checkScroll() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll();
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggle || !menu) return;

  function setMenuState(isOpen) {
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.classList.toggle('is-open', isOpen);
    menu.setAttribute('aria-hidden', String(!isOpen));
  }

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

/* ==========================================================================
   4. ScrollSpy: Highlight Active Section in Navigation
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('data-section') === currentId);
          });
        }
      });
    },
    {
      root: null,
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   5. Staggered Viewport Fade-In & Card Cascade
   ========================================================================== */
function initScrollReveal() {
  const sections = document.querySelectorAll('.fade-in');
  const cardContainers = document.querySelectorAll(
    '.skills-grid, .oss-grid, .projects-grid, .timeline-grid, .achievements-grid, .contact-links-panel'
  );

  // Tag cards for staggered cascade
  cardContainers.forEach((container) => {
    const items = container.children;
    Array.from(items).forEach((item, index) => {
      item.classList.add('reveal-item');
      item.style.transitionDelay = `${Math.min(index, 5) * 65}ms`;
    });
  });

  const allTargets = document.querySelectorAll('.fade-in, .reveal-item');
  if (!allTargets.length) return;

  if (!('IntersectionObserver' in window)) {
    allTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);

          // Clear stagger delay after entrance so hover transitions stay instant
          if (entry.target.classList.contains('reveal-item')) {
            setTimeout(() => {
              entry.target.style.transitionDelay = '0ms';
            }, 600);
          }
        }
      });
    },
    {
      root: null,
      threshold: 0.08
    }
  );

  allTargets.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   6. Contact Form Validation & Submission Feedback
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (!form || !feedback || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      showFeedback('Please fill out all fields before sending.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
      <span>Sending...</span>
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
      showFeedback(`Thank you, ${name}. Your message has been received.`, 'success');
      form.reset();
    }, 900);
  });

  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className = `form-feedback ${type}`;
    feedback.style.display = 'block';
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (type === 'success') {
      setTimeout(() => {
        feedback.style.display = 'none';
      }, 6000);
    }
  }
}
