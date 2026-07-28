/**
 * animations.js
 * Controla animações de entrada (scroll reveal) via IntersectionObserver
 * e a animação de contadores numéricos (seção "Sobre").
 */

const Animations = (function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  function observe(elements) {
    elements.forEach((el) => observer.observe(el));
  }

  function initReveal() {
    observe(document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right'));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      el.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('pt-BR') + (el.getAttribute('data-suffix') || '');
      }
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initCounters();
  });

  return { observe };
})();

window.Animations = Animations;
