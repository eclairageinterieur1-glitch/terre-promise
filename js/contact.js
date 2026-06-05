/* contact.js */
'use strict';

/* FAQ dark variant */
document.querySelectorAll('.fq-dark').forEach(q => {
  q.addEventListener('click', () => {
    const isOpen = q.classList.contains('open');
    document.querySelectorAll('.fq-dark').forEach(x => {
      x.classList.remove('open');
      x.nextElementSibling.classList.remove('open');
    });
    if (!isOpen) {
      q.classList.add('open');
      q.nextElementSibling.classList.add('open');
    }
  });
});

/* Contact form */
const form    = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nom  = form.querySelector('#nom').value.trim();
    const mail = form.querySelector('#email').value.trim();
    const msg  = form.querySelector('#msg').value.trim();
    const ok   = form.querySelector('#consent').checked;

    if (!nom || !mail || !msg || !ok) {
      form.style.animation = 'shake .4s ease';
      form.addEventListener('animationend', () => form.style.animation = '', { once: true });
      return;
    }

    const btn = form.querySelector('.cf-submit');
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = 'Envoyer ma demande <i class="fas fa-paper-plane"></i>';
      btn.disabled  = false;
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1300);
  });
}

/* Shake animation */
const s = document.createElement('style');
s.textContent = `@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}`;
document.head.appendChild(s);
