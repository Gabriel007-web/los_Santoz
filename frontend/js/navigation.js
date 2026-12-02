const normalize = value => value.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase().trim();

export function initNavigation() {
  const menu = document.querySelector('[data-mobile-nav]');
  menu?.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  menu?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  const search = document.querySelector('#buscar');
  if (!search) return;
  search.closest('.catalog-search').hidden = false;
  document.querySelector('[data-search-shortcut]')?.addEventListener('click', event => {
    event.preventDefault();
    search.scrollIntoView({ block: 'center' });
    search.focus({ preventScroll: true });
  });
  const feedback = document.querySelector('#busca-status');
  const items = [...document.querySelectorAll('[data-catalog-item]')].map(item => ({
    item, label: normalize(item.querySelector('strong').textContent)
  }));

  function filter() {
    const query = normalize(search.value);
    let shown = 0;
    for (const { item, label } of items) {
      item.hidden = !label.includes(query);
      if (!item.hidden) shown += 1;
    }
    if (!query) feedback.textContent = '';
    else if (!shown) feedback.textContent = 'Nenhuma categoria encontrada.';
    else feedback.textContent = shown === 1 ? '1 categoria encontrada.' : shown + ' categorias encontradas.';
  }

  search.addEventListener('input', filter);
  for (const link of document.querySelectorAll('[data-category]')) {
    link.addEventListener('click', () => {
      search.value = '';
      filter();
    });
  }
  filter();
}
