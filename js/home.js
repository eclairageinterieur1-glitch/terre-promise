/* home.js — hero parallax, counter, slider, progress */
'use strict';

/* Hero image zoom */
const hi = document.getElementById('heroImg');
if (hi) { hi.complete ? hi.classList.add('loaded') : hi.addEventListener('load', () => hi.classList.add('loaded')); }

/* Parallax */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight && hi)
      hi.style.transform = `translateY(${window.scrollY * 0.28}px)`;
  }, { passive: true });
}

/* Counter */
(function () {
  const els = document.querySelectorAll('.count[data-target]');
  let done = false;
  const io = new IntersectionObserver(en => {
    if (!en[0].isIntersecting || done) return;
    done = true;
    els.forEach(el => {
      const target = +el.dataset.target, dur = 1800, start = performance.now();
      const run = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 4)) * target);
        if (p < 1) requestAnimationFrame(run); else el.textContent = target;
      };
      requestAnimationFrame(run);
    });
  }, { threshold: .5 });
  const hs = document.querySelector('.hero-stats');
  if (hs) io.observe(hs);
})();

/* Testimonials slider */
(function () {
  const cards = document.querySelectorAll('.testi-card');
  const dots  = document.querySelectorAll('#tdots .dot');
  const prev  = document.getElementById('tp');
  const next  = document.getElementById('tn');
  if (!cards.length) return;
  let cur = 0, timer;
  const go = i => {
    cards[cur].classList.remove('active'); dots[cur].classList.remove('active');
    cur = (i + cards.length) % cards.length;
    cards[cur].classList.add('active'); dots[cur].classList.add('active');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000); };
  prev && prev.addEventListener('click', () => { go(cur - 1); auto(); });
  next && next.addEventListener('click', () => { go(cur + 1); auto(); });
  dots.forEach(d => d.addEventListener('click', () => { go(+d.dataset.i); auto(); }));
  auto();
})();

/* Progress bar */
(function () {
  const fill = document.querySelector('.pb-fill');
  if (!fill) return;
  const io = new IntersectionObserver(en => {
    if (!en[0].isIntersecting) return;
    setTimeout(() => fill.style.width = (fill.dataset.w || 68) + '%', 300);
    io.disconnect();
  }, { threshold: .5 });
  io.observe(fill);
})();
