// JS for Anand Industries site
// - Mobile nav toggle
// - Smooth scrolling (native CSS; JS closes the menu on click)
// - IntersectionObserver section reveals
// - Simple lightbox for images
// - Contact form client-side UX

(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on link click (mobile UX)
    navLinks.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.tagName === 'A' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Intersection Observer for reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });

    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Lightbox
  const lbRoot = document.getElementById('lightbox-root') || createLightboxRoot();
  function createLightboxRoot() {
    const el = document.createElement('div');
    el.id = 'lightbox-root';
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLImageElement && target.classList.contains('enlargeable')) {
      openLightbox(target.getAttribute('data-full') || target.src, target.alt || 'Image');
    }
  });

  function openLightbox(src, alt) {
    lbRoot.innerHTML = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    lbRoot.appendChild(img);
    lbRoot.hidden = false;
    lbRoot.setAttribute('aria-hidden', 'false');

    const onClose = (ev) => {
      if (ev.type === 'keydown' && ev.key !== 'Escape') return;
      lbRoot.innerHTML = '';
      lbRoot.hidden = true;
      lbRoot.setAttribute('aria-hidden', 'true');
      document.removeEventListener('keydown', onClose);
      lbRoot.removeEventListener('click', onClose);
    };
    document.addEventListener('keydown', onClose, { once: true });
    lbRoot.addEventListener('click', onClose, { once: true });
  }

  // Contact form UX (no backend; shows a success message)
  const form = document.getElementById('contact-form');
  const statusEl = document.querySelector('.form-status');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !email || !message) {
        setStatus('Please fill out all fields.');
        return;
      }

      // Replace this block with your fetch(...) to a backend or service (e.g., Formspree)
      await sleep(500);
      form.reset();
      setStatus('Thanks! Your message has been sent.');

      // Clear after a few seconds
      setTimeout(() => setStatus(''), 4000);
    });
  }

  function setStatus(msg) {
    if (statusEl) {
      statusEl.textContent = msg;
    }
  }

  function sleep(ms) { return new Promise((res) => setTimeout(res, ms)); }

  // Year in footer
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();