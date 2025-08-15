// Mobile navigation toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navElement = document.getElementById('primary-navigation');

if (navToggleButton && navElement) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = navElement.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav when clicking a link
  navElement.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      if (navElement.classList.contains('open')) {
        navElement.classList.remove('open');
        navToggleButton.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Intersection Observer for reveal animations
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => observer.observe(el));

// Update footer year
const yearTarget = document.getElementById('year');
if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

// Smooth scroll fallback for browsers without CSS support
const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style;
if (!supportsSmoothScroll) {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 60;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// Simple contact form handler (no backend)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.textContent = 'Please complete all fields.';
        formStatus.style.color = '#b00020';
      }
      return;
    }

    // If you want to use a hosted form service, set the form action in HTML and remove this handler.
    // For now, we just simulate a send and show a success state for the user.
    try {
      if (formStatus) {
        formStatus.textContent = 'Sending...';
        formStatus.style.color = '#2b3954';
      }

      await new Promise((resolve) => setTimeout(resolve, 800));

      if (formStatus) {
        formStatus.textContent = 'Thanks! Your message has been sent.';
        formStatus.style.color = '#1b5e20';
      }

      contactForm.reset();
    } catch (err) {
      if (formStatus) {
        formStatus.textContent = 'Sorry, there was an error. Please try again later.';
        formStatus.style.color = '#b00020';
      }
    }
  });
}