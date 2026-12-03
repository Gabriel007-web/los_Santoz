import { byId, available, sizes } from './catalog.mjs';

export const favoriteKey = 'los-santoz-favorites-v1';
const heart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20S3 14.8 3 8.9C3 4.4 8.8 3.1 12 7c3.2-3.9 9-2.6 9 1.9C21 14.8 12 20 12 20Z"/></svg>';
function read() {
  try {
    const value = JSON.parse(localStorage.getItem(favoriteKey));
    return new Set(Array.isArray(value) ? value.filter(id => byId(id)) : []);
  } catch { return new Set(); }
}
let ids = read();
export const favorites = {
  refresh() { ids = read(); },
  has: id => ids.has(id),
  list: () => [...ids].map(byId),
  toggle(id) {
    if (!byId(id)) return false;
    try { if (localStorage.getItem(favoriteKey) !== null) ids = read(); } catch {}
    if (ids.has(id)) ids.delete(id); else ids.add(id);
    try { localStorage.setItem(favoriteKey, JSON.stringify([...ids])); } catch {}
    return ids.has(id);
  },
};
export const favoriteLink = () => `<a id="favorites-link" href="#/favoritos" aria-label="Favoritos">${heart}<span id="favorites-count" hidden></span></a>`;
export const favoriteButton = product => `<button type="button" class="favorite-toggle" data-favorite="${product.id}" aria-label="Favoritar ${product.name}" aria-pressed="${favorites.has(product.id)}">${heart}</button>`;
export function syncFavorites(root = document) {
  for (const button of root.querySelectorAll('[data-favorite]')) button.setAttribute('aria-pressed', String(favorites.has(button.dataset.favorite)));
  const count = favorites.list().length;
  const badge = document.querySelector('#favorites-count');
  badge.hidden = !count;
  badge.textContent = count;
  document.querySelector('#favorites-link').setAttribute('aria-label', count ? `Favoritos, ${count} peças salvas` : 'Favoritos');
}
export function favoritesPage(card) {
  const items = favorites.list();
  return `<section class="wrap section"><h1>SUA SELEÇÃO.</h1><p>Peças que carregam sua identidade. Guarde suas favoritas e explore no seu tempo.</p>
    ${items.length ? `<div class="product-grid favorites-grid">${items.map(product => `<div>${card(product)}${available(product) ? `
      <form class="favorite-buy" data-add-favorite="${product.id}">
        <label>Tamanho de ${product.name}<select name="size" required><option value="">Selecione</option>${sizes.filter(size => product.stock[size]).map(size => `<option>${size}</option>`).join('')}</select></label>
        <button class="button">Adicionar ao carrinho</button>
      </form>` : '<p class="muted">Indisponível para compra.</p>'}</div>`).join('')}</div>
    <p><a class="text-link" href="#/catalogo">Continuar explorando o catálogo</a></p>` : `
      <div class="favorites-empty"><div><h2>SUA SELEÇÃO AINDA ESTÁ VAZIA.</h2><p>Explore a loja e salve as peças que mais combinam com você.</p><a class="button button-primary" href="#/catalogo">EXPLORAR CAMISETAS.</a></div>
      <img src="./assets/studio/jeje-sentado.png" alt="Jeje sentado no bloco de concreto" width="413" height="700" loading="lazy"></div>`}
  </section>`;
}
