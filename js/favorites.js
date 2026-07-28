/**
 * favorites.js
 * Gerencia a lista de imóveis favoritados pelo usuário via localStorage.
 */

const Favorites = (function () {
  const STORAGE_KEY = 'imobiliaria:favorites';

  function getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      console.error('[Favorites] Erro ao ler localStorage:', error);
      return [];
    }
  }

  function save(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateBadge();
    document.dispatchEvent(new CustomEvent('favorites:changed', { detail: { list } }));
  }

  function isFavorite(id) {
    return getAll().includes(String(id));
  }

  function toggle(id) {
    const list = getAll();
    const idx = list.indexOf(String(id));
    if (idx > -1) {
      list.splice(idx, 1);
      save(list);
      return false;
    }
    list.push(String(id));
    save(list);
    return true;
  }

  function count() {
    return getAll().length;
  }

  function updateBadge() {
    const badge = document.querySelector('[data-favorites-count]');
    if (!badge) return;
    const total = count();
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }

  return { getAll, isFavorite, toggle, count, updateBadge };
})();

document.addEventListener('DOMContentLoaded', Favorites.updateBadge);
