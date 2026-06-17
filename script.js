/* ═══════════════════════════════════════════════
   Yui Onsen & Wellness — script.js
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Navbar scroll state ── */
  const nav = document.getElementById('siteNav');
  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  /* ── Back to top ── */
  const btt = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Smooth in-page nav ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: 'smooth' });
        // collapse mobile menu if open
        const collapseEl = document.getElementById('navMenu');
        if (collapseEl && collapseEl.classList.contains('show') && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
        }
      }
    });
  });

  /* ── Reservation form validation + simulated submit ── */
  const form = document.getElementById('reserveForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');

      if (!name.value.trim()) {
        name.classList.add('is-invalid');
        valid = false;
      } else {
        name.classList.remove('is-invalid');
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        email.classList.add('is-invalid');
        valid = false;
      } else {
        email.classList.remove('is-invalid');
      }

      if (!valid) return;

      const btn = document.getElementById('submitBtn');
      const label = btn.querySelector('.btn-label');
      const loading = btn.querySelector('.btn-loading');
      label.classList.add('d-none');
      loading.classList.remove('d-none');
      btn.disabled = true;

      await new Promise(r => setTimeout(r, 1500));

      label.classList.remove('d-none');
      loading.classList.add('d-none');
      btn.disabled = false;

      const success = document.getElementById('formSuccess');
      success.classList.remove('d-none');
      form.reset();

      setTimeout(() => success.classList.add('d-none'), 6000);
    });

    // live-clear validation state
    ['name', 'email'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => el.classList.remove('is-invalid'));
    });
  }

  /* ── Newsletter form (footer) ── */
  const newsForm = document.getElementById('newsForm');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsForm.querySelector('input');
      const btn = newsForm.querySelector('button');
      const original = btn.textContent;
      btn.textContent = '✓';
      input.value = '';
      setTimeout(() => { btn.textContent = original; }, 2000);
    });
  }

})();
