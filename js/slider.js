/**
 * slider.js
 * Carrossel automático de depoimentos.
 */

const TestimonialsSlider = (function () {
  let track, dotsWrap, slides = [], current = 0, timer = null;

  function renderStars(rating) {
    return Array.from({ length: 5 }).map((_, i) => `
      <svg viewBox="0 0 24 24" fill="${i < rating ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
        <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1L12 2z"/>
      </svg>`).join('');
  }

  function renderSlide(t) {
    return `
      <div class="testimonial-slide">
        <div class="testimonial-card reveal-scale is-visible">
          <div class="testimonial-stars">${renderStars(t.rating)}</div>
          <p class="testimonial-comment">"${Utils.escapeHtml(t.comment)}"</p>
          <div class="testimonial-author">
            <img src="${t.photo || '../assets/team/placeholder.jpg'}" alt="${Utils.escapeHtml(t.client)}" loading="lazy" />
            <div>
              <strong>${Utils.escapeHtml(t.client)}</strong>
              <span>Cliente verificado</span>
            </div>
          </div>
        </div>
      </div>`;
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((dot, i) => dot.classList.toggle('is-active', i === current));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  }

  async function init() {
    const wrap = document.querySelector('[data-testimonials]');
    if (!wrap) return;

    track = wrap.querySelector('[data-testimonials-track]');
    dotsWrap = wrap.querySelector('[data-testimonials-dots]');

    const { data } = await SupabaseAPI.getTestimonials();
    const testimonials = data && data.length ? data : [];

    if (!testimonials.length) {
      wrap.style.display = 'none';
      return;
    }

    slides = testimonials;
    track.innerHTML = testimonials.map(renderSlide).join('');
    dotsWrap.innerHTML = testimonials
      .map((_, i) => `<button aria-label="Ir para depoimento ${i + 1}" class="${i === 0 ? 'is-active' : ''}"></button>`)
      .join('');

    dotsWrap.querySelectorAll('button').forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAutoplay(); }));

    wrap.querySelector('[data-testimonials-prev]')?.addEventListener('click', () => { prev(); startAutoplay(); });
    wrap.querySelector('[data-testimonials-next]')?.addEventListener('click', () => { next(); startAutoplay(); });

    wrap.addEventListener('mouseenter', () => clearInterval(timer));
    wrap.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { goTo, next, prev };
})();
