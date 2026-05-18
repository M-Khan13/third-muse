/* ============================================================
   Third Muse — Spec build JS
   ============================================================ */

const revealEls = document.querySelectorAll(
  '.hero__inner, .hero__strip, .story__title, .story__body, .story__quote, .menu__head, .dish, .paywall__inner, .visit__info, .visit__map'
);
revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// smooth scroll with sticky nav offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// subtle parallax on hero bg text
const bgText = document.querySelector('.hero__bg-text');
if (bgText && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      bgText.style.transform = `translateY(${y * 0.15}px)`;
    }
  }, { passive: true });
}
