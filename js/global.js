/* ============================================================
   TERRE PROMISE IMMO — global.js
   Composants partagés : navbar, reveal, back-to-top, wa-float
   ============================================================ */
'use strict';

/* ---- Debounce ---- */
function debounce(fn, ms = 100) {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* ---- NAVBAR ---- */
(function () {
  const nb  = document.getElementById('navbar');
  const ham = document.getElementById('hamburger');
  const nl  = document.getElementById('navLinks');
  if (!nb) return;

  window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
  nb.classList.toggle('scrolled', window.scrollY > 60);

  ham && ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    nl.classList.toggle('open');
    document.body.style.overflow = nl.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      ham && ham.classList.remove('open');
      nl && nl.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* Active link by current page */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(l => {
    const href = l.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) l.classList.add('active');
  });
})();

/* ---- REVEAL ON SCROLL ---- */
(function () {
  const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
  const io  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const delay = parseInt(e.target.dataset.delay || 0, 10);
      setTimeout(() => e.target.classList.add('in'), delay);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ---- BACK TO TOP ---- */
(function () {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  window.addEventListener('scroll', debounce(() => {
    btn.classList.toggle('show', window.scrollY > 500);
  }), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---- SMOOTH SCROLL anchors ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
  });
});

/* ---- FAQ ACCORDION ---- */
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const open = q.classList.contains('open');
    document.querySelectorAll('.faq-question').forEach(x => {
      x.classList.remove('open');
      x.nextElementSibling.classList.remove('open');
    });
    if (!open) {
      q.classList.add('open');
      q.nextElementSibling.classList.add('open');
    }
  });
});
