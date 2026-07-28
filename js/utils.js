/**
 * utils.js
 * Funções utilitárias reutilizáveis em todo o projeto.
 */

const Utils = {
  /**
   * Formata um valor numérico como moeda brasileira (BRL).
   */
  formatCurrency(value) {
    if (value === null || value === undefined) return 'Consulte';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  },

  /**
   * Formata área em m².
   */
  formatArea(value) {
    return `${value} m²`;
  },

  /**
   * Debounce genérico — evita disparo excessivo de eventos (ex: busca, scroll).
   */
  debounce(fn, delay = 300) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  /**
   * Throttle genérico — limita a frequência de execução (ex: scroll).
   */
  throttle(fn, limit = 200) {
    let waiting = false;
    return function throttled(...args) {
      if (!waiting) {
        fn.apply(this, args);
        waiting = true;
        setTimeout(() => { waiting = false; }, limit);
      }
    };
  },

  /**
   * Lê um parâmetro da query string atual.
   */
  getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  },

  /**
   * Monta a query string a partir de um objeto de filtros.
   */
  buildQueryString(params) {
    const clean = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined)
    );
    return new URLSearchParams(clean).toString();
  },

  /**
   * Gera a URL do WhatsApp com mensagem pré-preenchida.
   */
  buildWhatsAppUrl(phone, message) {
    const text = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${text}`;
  },

  /**
   * Escapa texto para prevenir injeção ao inserir via innerHTML.
   */
  escapeHtml(str = '') {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  /**
   * Cria um elemento a partir de uma string HTML.
   */
  createElementFromHTML(htmlString) {
    const template = document.createElement('template');
    template.innerHTML = htmlString.trim();
    return template.content.firstElementChild;
  },

  /**
   * Retorna a imagem principal de um imóvel ou um placeholder.
   */
  getPrimaryImage(property) {
    if (property.property_images && property.property_images.length) {
      const sorted = [...property.property_images].sort((a, b) => a.order - b.order);
      return sorted[0].image_url;
    }
    return property.image_url || '../assets/images/placeholder-property.jpg';
  },

  /**
   * Mapa de rótulos amigáveis para os tipos/finalidades de imóveis.
   */
  labels: {
    type: {
      casa: 'Casa',
      apartamento: 'Apartamento',
      terreno: 'Terreno',
      comercial: 'Comercial',
      cobertura: 'Cobertura'
    },
    purpose: {
      venda: 'Venda',
      aluguel: 'Aluguel',
      lancamento: 'Lançamento'
    }
  },

  translateType(type) {
    return this.labels.type[type] || type;
  },

  translatePurpose(purpose) {
    return this.labels.purpose[purpose] || purpose;
  }
};
