/**
 * app.js
 * Ponto de entrada geral do site: inicializa comportamentos que não
 * pertencem a um módulo específico (FAQ, WhatsApp, newsletter, etc.)
 */

(function () {
  /* ---------------------- WhatsApp / links dinâmicos ---------------------- */
  function initDynamicLinks() {
    document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
      const message = link.getAttribute('data-whatsapp-message') || 'Olá! Vi o site e gostaria de mais informações.';
      link.href = Utils.buildWhatsAppUrl(CONFIG.COMPANY.whatsapp, message);
    });

    document.querySelectorAll('[data-company-phone]').forEach((el) => { el.textContent = CONFIG.COMPANY.phone; });
    document.querySelectorAll('[data-company-email]').forEach((el) => { el.textContent = CONFIG.COMPANY.email; el.href = `mailto:${CONFIG.COMPANY.email}`; });
    document.querySelectorAll('[data-company-address]').forEach((el) => { el.textContent = CONFIG.COMPANY.address; });
    document.querySelectorAll('[data-company-name]').forEach((el) => { el.textContent = CONFIG.COMPANY.name; });
    document.querySelectorAll('[data-company-instagram]').forEach((el) => { el.href = CONFIG.COMPANY.instagram; });
    document.querySelectorAll('[data-company-facebook]').forEach((el) => { el.href = CONFIG.COMPANY.facebook; });
    document.querySelectorAll('[data-company-youtube]').forEach((el) => { el.href = CONFIG.COMPANY.youtube; });
  }

  /* ---------------------- FAQ Accordion ---------------------- */
  function initFaq() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!question || !answer) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        item.parentElement.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      });
    });
  }

  /* ---------------------- Botão voltar ao topo ---------------------- */
  function initBackToTop() {
    const btn = document.querySelector('[data-back-to-top]');
    if (!btn) return;

    window.addEventListener('scroll', Utils.throttle(() => {
      btn.classList.toggle('is-visible', window.scrollY > 480);
    }, 120));

    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------------- Newsletter (rodapé) ---------------------- */
  function initNewsletter() {
    const form = document.querySelector('[data-newsletter-form]');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value) return;
      Toast.success('Inscrição realizada com sucesso!');
      form.reset();
    });
  }

  /* ---------------------- Formulário de contato ---------------------- */
  function initContactForm() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      Toast.success('Mensagem enviada! Em breve entraremos em contato.');
      form.reset();
    });
  }

  /* ---------------------- Ano dinâmico no rodapé ---------------------- */
  function initYear() {
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------------- Compartilhar imóvel ---------------------- */
  function initShareButtons() {
    document.querySelectorAll('[data-share]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const shareData = { title: document.title, url: window.location.href };
        try {
          if (navigator.share) {
            await navigator.share(shareData);
          } else {
            await navigator.clipboard.writeText(window.location.href);
            Toast.success('Link copiado para a área de transferência!');
          }
        } catch (error) {
          // usuário cancelou o compartilhamento — não é necessário tratar
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDynamicLinks();
    initFaq();
    initBackToTop();
    initNewsletter();
    initContactForm();
    initYear();
    initShareButtons();
  });
})();
