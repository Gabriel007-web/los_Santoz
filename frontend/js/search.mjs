import { available, filterProducts, money, normalizeSearch, segments } from './catalog.mjs';

const historyKey = 'los-santoz-search-v1';
const suggestions = ['Streetwear','Oversized','Dry fit','Regatas','Camisetas básicas','Performance','Essentials','Preto','Vintage'];
const catalogLink = q => '#/catalogo?' + new URLSearchParams({q});

function readHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(historyKey));
    return Array.isArray(value) ? value.filter(term => typeof term === 'string' && term.trim()).slice(0,6) : [];
  } catch { return []; }
}

export function mountSearch(form, toggle, navigate) {
  const input = form.querySelector('#search');
  const status = form.querySelector('.search-status');
  const content = form.querySelector('.search-content');
  let history = readHistory();

  function writeHistory(next) {
    history = next;
    try { localStorage.setItem(historyKey, JSON.stringify(next)); } catch {}
  }

  function remember(term) {
    if (term) writeHistory([term, ...history.filter(item => normalizeSearch(item) !== normalizeSearch(term))].slice(0,6));
  }

  function render() {
    const q = input.value.trim();
    content.replaceChildren();
    status.textContent = '';
    if (!q) {
      content.innerHTML = '<h3>Sugestões de pesquisa</h3><div class="search-chips"></div>';
      const chips = content.querySelector('.search-chips');
      for (const term of suggestions) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'button';
        chip.dataset.term = term;
        chip.textContent = term;
        chips.append(chip);
      }
      if (!history.length) return;
      const recent = document.createElement('section');
      recent.innerHTML = '<div class="search-history-heading"><h3>Pesquisas recentes</h3><button type="button" class="text-link" data-clear>Limpar histórico</button></div><ul></ul>';
      history.forEach((term, index) => {
        const item = document.createElement('li');
        item.innerHTML = '<button type="button" class="text-link"></button><button type="button" class="button">Remover</button>';
        item.firstChild.dataset.term = term;
        item.firstChild.textContent = term;
        item.lastChild.dataset.remove = index;
        item.lastChild.setAttribute('aria-label', 'Remover pesquisa ' + term);
        recent.querySelector('ul').append(item);
      });
      content.append(recent);
      return;
    }
    const results = filterProducts({q});
    status.textContent = results.length === 1 ? '1 peça encontrada' : results.length + ' peças encontradas';
    if (!results.length) {
      content.innerHTML = '<h3>NENHUMA PEÇA ENCONTRADA.</h3><p>Experimente outro termo ou descubra novos estilos em nosso catálogo.</p><div class="search-chips">' +
        Object.entries(segments).map(([id, segment])=>`<a class="button" href="#/catalogo?segment=${id}">${segment.name}</a>`).join('') + '</div>';
      return;
    }
    content.innerHTML = `<ul class="search-results">${results.slice(0,4).map(product=>`<li><a data-result href="#/produto/${product.id}">
      <img src="${product.image}" width="72" height="48" alt=""><span><strong>${product.name}</strong><small>${segments[product.segment].name} · ${product.fit}</small></span>
      <span class="search-result-stock">${product.price !== null ? money(product.price) : ''}<small>${product.demo ? 'Demonstrativa' : available(product) ? 'Em estoque' : 'Esgotada'}</small></span>
    </a></li>`).join('')}</ul><a class="button search-all" data-result href="${catalogLink(q).replaceAll('&','&amp;')}">VER TODOS OS RESULTADOS.</a>`;
  }

  function setOpen(open, restoreFocus = false) {
    form.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) { render(); input.focus(); }
    else if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(form.hidden, true));
  input.addEventListener('input', render);
  form.addEventListener('submit', event => {
    event.preventDefault();
    remember(input.value.trim());
    setOpen(false);
    navigate(input.value.trim() ? catalogLink(input.value.trim()) : '#/catalogo');
  });
  form.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.dataset.term) { input.value = button.dataset.term; render(); input.focus(); }
    else if (button?.hasAttribute('data-clear') || button?.hasAttribute('data-remove')) {
      writeHistory(button.hasAttribute('data-clear') ? [] : history.filter((_, index)=>index !== Number(button.dataset.remove)));
      render();
      input.focus();
    } else if (event.target.closest('a')) {
      if (event.target.closest('[data-result]')) remember(input.value.trim());
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) setOpen(false, true);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !form.hidden && !event.defaultPrevented) setOpen(false, true);
  });
  document.addEventListener('pointerdown', event => {
    if (!form.hidden && !form.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  return () => setOpen(false);
}
