/**
 * modal.js
 * Modal de galeria de imagens (lightbox) reutilizável, usado na página do imóvel.
 */

const ImageModal = (function () {
  let overlay, imgEl, images = [], current = 0;

  function build() {
    if (overlay) return;
    overlay = Utils.createElementFromHTML(`
      <div class="modal-overlay" data-modal-overlay>
        <div class="modal-box">
          <button class="modal-close" data-modal-close aria-label="Fechar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
          <button class="modal-nav modal-prev" data-modal-prev aria-label="Anterior">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>
          </button>
          <img data-modal-image src="" alt="Imagem do imóvel" />
          <button class="modal-nav modal-next" data-modal-next aria-label="Próxima">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    `);
    document.body.appendChild(overlay);
    imgEl = overlay.querySelector('[data-modal-image]');

    overlay.querySelector('[data-modal-close]').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('[data-modal-prev]').addEventListener('click', () => show(current - 1));
    overlay.querySelector('[data-modal-next]').addEventListener('click', () => show(current + 1));

    document.addEventListener('keydown', (e) => {
      if (!overlay.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  function show(index) {
    current = (index + images.length) % images.length;
    imgEl.src = images[current];
  }

  function open(imageList, startIndex = 0) {
    build();
    images = imageList;
    show(startIndex);
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  return { open, close };
})();

window.ImageModal = ImageModal;
