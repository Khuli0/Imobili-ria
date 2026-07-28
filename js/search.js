/**
 * search.js
 * Controla a barra de pesquisa do Hero: monta a query string e
 * atualiza a listagem de imóveis na própria página (sem reload),
 * ou navega para index.html quando usada a partir de outra página.
 */

(function () {
  const form = document.querySelector('[data-search-form]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const filters = {
      type: formData.get('type') || '',
      city: formData.get('city') || '',
      purpose: formData.get('purpose') || '',
      maxPrice: formData.get('maxPrice') || ''
    };

    const isHome = !!document.querySelector('[data-properties-list]');

    if (isHome) {
      window.PropertiesController.activeFilters = filters;
      window.PropertiesController.loadList(filters, true);
      document.querySelector('#imoveis')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      const query = Utils.buildQueryString(filters);
      window.location.href = `index.html${query ? `?${query}` : ''}#imoveis`;
    }
  });
})();
