/**
 * properties.js
 * Orquestra a busca de imóveis (via SupabaseAPI) e a renderização (via Cards)
 * nas diferentes páginas do site.
 */

const PropertiesController = {
  currentOffset: 0,
  activeFilters: {},

  /**
   * Lê filtros da URL (?type=&city=&purpose=&minPrice=&maxPrice=) e decide
   * se a listagem inicial deve mostrar imóveis em destaque ou resultado de busca.
   */
  initFromUrl() {
    const container = document.querySelector('[data-properties-list]');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const filters = {
      type: params.get('type') || '',
      city: params.get('city') || '',
      purpose: params.get('purpose') || '',
      minPrice: params.get('minPrice') || '',
      maxPrice: params.get('maxPrice') || ''
    };
    const hasFilters = Object.values(filters).some(Boolean);

    this.loadList(hasFilters ? filters : {}, true);

    const loadMoreBtn = document.querySelector('[data-load-more]');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => this.loadList(this.activeFilters, false));
    }
  },

  /**
   * Carrega e pagina a listagem de imóveis (destaques ou resultado de busca).
   */
  async loadList(filters = {}, reset = true) {
    const container = document.querySelector('[data-properties-list]');
    if (!container) return;

    if (reset) {
      this.currentOffset = 0;
      container.innerHTML = Array(6).fill(Cards.renderSkeleton()).join('');
    }

    this.activeFilters = filters;

    const { data, error } = await SupabaseAPI.getProperties({
      ...filters,
      limit: CONFIG.PROPERTIES_PER_PAGE,
      offset: this.currentOffset
    });

    if (error || !data) {
      this.renderFallback(container);
      return;
    }

    if (reset) {
      Cards.mount(container, data);
    } else {
      const html = data.map(Cards.render).join('');
      container.insertAdjacentHTML('beforeend', html);
      if (window.Animations) window.Animations.observe(container.querySelectorAll('.reveal:not(.is-visible)'));
    }

    this.currentOffset += data.length;

    const loadMoreBtn = document.querySelector('[data-load-more]');
    if (loadMoreBtn) {
      loadMoreBtn.style.display = data.length < CONFIG.PROPERTIES_PER_PAGE ? 'none' : 'inline-flex';
    }
  },

  /**
   * Placeholder amigável quando o Supabase ainda não está configurado
   * ou a consulta falha — evita tela vazia/quebrada para quem está avaliando o projeto.
   */
  renderFallback(container) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7"/><path d="M9 22V12h6v10"/></svg>
        <p>Não foi possível carregar os imóveis agora.<br>Verifique a configuração do Supabase em <code>config/config.js</code>.</p>
      </div>`;
  },

  /**
   * Carrega os dados completos de um imóvel para a página de detalhes.
   */
  async loadDetail(id) {
    const { data, error } = await SupabaseAPI.getPropertyById(id);
    if (error || !data) return null;
    return data;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  PropertiesController.initFromUrl();
});

window.PropertiesController = PropertiesController;
