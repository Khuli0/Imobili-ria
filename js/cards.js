/**
 * cards.js
 * Responsável por gerar o HTML dos cards de imóveis.
 */

const Cards = {
  /**
   * Retorna a string HTML de um card de imóvel.
   * @param {object} property
   */
  render(property, basePath = 'pages/imovel.html') {
    const image = Utils.getPrimaryImage(property);
    const isFav = Favorites.isFavorite(property.id);
    const detailUrl = `${basePath}?id=${property.id}`;

    return `
      <article class="property-card reveal" data-property-id="${property.id}">
        <div class="property-media">
          <img src="${image}" alt="${Utils.escapeHtml(property.title)}" loading="lazy" />
          <span class="property-badge">${Utils.translatePurpose(property.purpose)}</span>
          <button class="property-fav ${isFav ? 'is-active' : ''}" data-fav-toggle="${property.id}" aria-label="Favoritar imóvel">
            <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
              <path d="M12 21s-7.2-4.6-9.7-9.1C.6 8.6 2 5 5.6 4.4c2-.3 3.8.6 4.9 2.2 1.1-1.6 2.9-2.5 4.9-2.2C18.9 5 20.3 8.6 18.6 11.9 16.1 16.4 12 21 12 21z"/>
            </svg>
          </button>
        </div>
        <div class="property-body">
          <div class="property-price">${Utils.formatCurrency(property.price)}${property.purpose === 'aluguel' ? '<span>/mês</span>' : ''}</div>
          <h3 class="property-title">${Utils.escapeHtml(property.title)}</h3>
          <div class="property-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>
            <span>${Utils.escapeHtml(property.city)}, ${Utils.escapeHtml(property.state)}</span>
          </div>
          <div class="property-specs">
            <span title="Área">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
              ${Utils.formatArea(property.area)}
            </span>
            <span title="Quartos">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10V6a1 1 0 0 1 1-1h5v5"/><path d="M3 10h18v9H3z"/><path d="M9 13v5"/></svg>
              ${property.bedrooms}
            </span>
            <span title="Banheiros">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z"/><path d="M6 12V6a2 2 0 0 1 3-1.7"/></svg>
              ${property.bathrooms}
            </span>
            <span title="Garagem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 20V10l3-6h12l3 6v10"/><path d="M3 12h18"/></svg>
              ${property.garage}
            </span>
          </div>
          <a href="${detailUrl}" class="btn btn-ghost btn-block">Ver detalhes</a>
        </div>
      </article>
    `;
  },

  /**
   * Renderiza um card "skeleton" enquanto os dados carregam.
   */
  renderSkeleton() {
    return `
      <div class="property-card">
        <div class="skeleton" style="aspect-ratio:4/3;"></div>
        <div class="property-body">
          <div class="skeleton" style="height:22px;width:60%;"></div>
          <div class="skeleton" style="height:16px;width:90%;"></div>
          <div class="skeleton" style="height:16px;width:70%;"></div>
        </div>
      </div>
    `;
  },

  /**
   * Injeta cards em um container e ativa o toggle de favoritos.
   */
  mount(container, properties, basePath = 'pages/imovel.html') {
    if (!properties || !properties.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <p>Nenhum imóvel encontrado com esses filtros.</p>
        </div>`;
      return;
    }

    container.innerHTML = properties.map((p) => this.render(p, basePath)).join('');
    container.querySelectorAll('[data-fav-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-fav-toggle');
        const active = Favorites.toggle(id);
        btn.classList.toggle('is-active', active);
        Toast[active ? 'success' : 'info'](active ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
      });
    });

    if (window.Animations) window.Animations.observe(container.querySelectorAll('.reveal'));
  }
};
