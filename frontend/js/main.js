import { byId, filterProducts, money } from './catalog.mjs';
import { createCart, shipping } from './cart.mjs';
import { pages } from './content.mjs';
import { mountMotion, reducedMotion } from './motion.mjs';
import { mountSupport, supportSection } from './support.mjs';
import { mountQuickSupport } from './quick-support.mjs';
import { aboutPage } from './about.mjs';
import { brandMark, brandSignature } from './brand.mjs';
import { header, footer, home, catalog, grid, productPage, cartPage, checkoutPage } from './views.mjs';

const main = document.querySelector('main');
const cart = createCart();
document.querySelector('#header').innerHTML = header();
document.querySelector('#footer').innerHTML = footer();
mountQuickSupport(document.querySelector('#quick-support'), document.querySelector('.footer-contact'));
const searchForm = document.querySelector('#search-form');
const searchButton = document.querySelector('#open-search');
const filterKeys = ['q', 'size', 'color', 'price', 'availability'];
let currentPage;
let receipt;
let noticeTimer;
let cleanupMotion;
let pageTransition;
let navigateSupport;

function address() {
  const [path, query = ''] = (location.hash.startsWith('#/') ? location.hash.slice(2) : '').split('?');
  const [page, id] = path.split('/');
  const params = new URLSearchParams(query);
  const legacyContact = page === 'atendimento' || (!page && params.get('secao') === 'contato');
  return { page: legacyContact ? 'fale-conosco' : page || 'inicio', destination: params.get('destino'), id, filters: Object.fromEntries(filterKeys.map(key => [key, params.get(key) ?? ''])) };
}

function updateNavigation(page) {
  const active = { inicio: '#/', catalogo: '#/catalogo', produto: '#/catalogo', sobre: '#/sobre' }[page];
  for (const link of document.querySelectorAll('.nav-bar nav a')) {
    if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function catalogUrl(form) {
  const params = new URLSearchParams();
  for (const [key, value] of new FormData(form)) if (value.trim()) params.set(key, value.trim());
  return '#/catalogo' + (params.size ? '?' + params : '');
}

function setSearch(open) {
  searchForm.hidden = !open;
  searchButton.setAttribute('aria-expanded', String(open));
  if (open) document.querySelector('#search').focus();
}

function notify(message) {
  const notice = document.querySelector('#aviso');
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('visible'), 3400);
}

function updateBag() {
  const count = cart.count();
  const badge = document.querySelector('#bag-count');
  if (badge.textContent !== String(count)) {
    badge.textContent = count;
    if (!reducedMotion.matches) badge.animate([{ opacity: .5, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], 220);
  }
  document.querySelector('#bag-link').setAttribute('aria-label', `Carrinho, ${count} ${count === 1 ? 'peça' : 'peças'}`);
}

function render({ focus = true, keepScroll = false } = {}) {
  cleanupMotion?.();
  const { page, id, filters, destination } = address();
  const product = page === 'produto' ? byId(id) : undefined;
  const info = Object.hasOwn(pages, page) ? pages[page] : undefined;
  const views = {
    inicio: home,
    sobre: aboutPage,
    'fale-conosco': supportSection,
    catalogo: () => catalog(filters),
    carrinho: () => cartPage(cart),
    checkout: () => checkoutPage(cart),
    confirmacao: () => receipt ? `<section class="wrap section prose"><p class="kicker">PEDIDO SIMULADO</p><h1>Pedido confirmado.</h1><p>Referência ${receipt.code} · Total ${money(receipt.total)}</p><p>Prazo ilustrativo de 4 a 8 dias úteis.</p><a href="#/catalogo" class="button">Voltar ao catálogo</a></section>` : checkoutPage(cart),
  };
  const missing = `<section class="wrap section route-missing">${brandMark()}<h1>Página indisponível.</h1><a class="button" href="#/catalogo">Ver catálogo</a></section>`;
  main.innerHTML = product ? productPage(product) : info ? `<section class="wrap section prose"><h1>${info.title}.</h1>${info.sections.map(([title, body]) => `<h2>${title}</h2><p>${body}</p>`).join('')}</section>` : Object.hasOwn(views, page) ? views[page]() : missing;
  if (page === 'catalogo') {
    const items = filterProducts(filters);
    document.querySelector('#result-count').textContent = items.length === 1 ? '1 camiseta' : items.length + ' camisetas';
    document.querySelector('#results').innerHTML = items.length ? grid(items) : '<p>Nenhuma camiseta corresponde aos filtros.</p><a href="#/catalogo" class="text-link">Ver todas as camisetas</a>';
  }
  updateNavigation(page);
  updateBag();
  document.title = page === 'inicio' ? brandSignature : page === 'sobre' ? 'Sobre — Los Santoz' : main.querySelector('h1').textContent + ' — Los Santoz';
  currentPage = page;
  navigateSupport = mountSupport(main.querySelector('.support'));
  cleanupMotion = mountMotion(main);
  if (navigateSupport && destination) navigateSupport(destination, true);
  else {
    if (focus) main.focus({ preventScroll: true });
    if (!keepScroll) window.scrollTo(0, 0);
  }
}

searchButton.addEventListener('click', () => setSearch(searchForm.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !searchForm.hidden) {
    setSearch(false);
    searchButton.focus();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  setSearch(false);
  const url = catalogUrl(searchForm);
  if (location.hash === url) render();
  else location.hash = url;
});

main.addEventListener('submit', event => {
  const form = event.target;
  event.preventDefault();
  if (form.id === 'filters') {
    const url = catalogUrl(form);
    if (location.hash !== url) location.hash = url;
  }
  if (form.id === 'add-product') {
    const size = new FormData(form).get('size');
    const id = form.dataset.id;
    notify(cart.set(id, size, cart.quantity(id, size) + 1) ? 'Camiseta adicionada ao carrinho.' : 'O carrinho já contém o estoque desse tamanho.');
    updateBag();
  }
  if (form.id === 'checkout' && cart.count()) {
    const subtotal = cart.subtotal();
    receipt = { code: 'LS-' + Date.now().toString(36).toUpperCase(), total: subtotal + shipping(subtotal) };
    cart.clear();
    location.hash = '#/confirmacao';
  }
});
main.addEventListener('change', event => {
  if (event.target.name === 'size' && event.target.form?.id === 'add-product') {
    const { stock } = byId(event.target.form.dataset.id);
    const count = stock[event.target.value];
    document.querySelector('#stock-message').textContent = count === 1 ? 'Última unidade neste tamanho.' : `${count} unidades disponíveis neste tamanho.`;
  }
});
main.addEventListener('click', event => {
  const photo = event.target.closest('button[data-photo]');
  if (photo) {
    const image = document.querySelector('#product-photo');
    image.src = photo.dataset.photo;
    image.alt = photo.dataset.alt;
    for (const thumb of main.querySelectorAll('button[data-photo]')) thumb.setAttribute('aria-pressed', String(thumb === photo));
  }
  const quantity = event.target.closest('button[data-qty]');
  if (quantity) {
    const { id, size, qty } = quantity.dataset;
    cart.set(id, size, Number(qty));
    render({ focus: false, keepScroll: true });
    const buttons = [...main.querySelectorAll(`button[data-id="${id}"][data-size="${size}"]`)];
    const sameControl = buttons.find(button => button.className === quantity.className && button.textContent === quantity.textContent && !button.disabled);
    (sameControl ?? buttons.find(button => !button.disabled) ?? main.querySelector('button:not(:disabled), .button') ?? main).focus({ preventScroll: true });
    notify(qty === '0' ? 'Camiseta removida do carrinho.' : 'Quantidade atualizada.');
  }
});
window.addEventListener('hashchange', () => {
  setSearch(false);
  const { page, destination } = address();
  const sameCatalog = currentPage === 'catalogo' && page === 'catalogo';
  pageTransition?.skipTransition();
  if (currentPage === 'fale-conosco' && page === 'fale-conosco' && navigateSupport) {
    navigateSupport(destination);
    return;
  }
  const update = () => render({ keepScroll: sameCatalog });
  if (sameCatalog || reducedMotion.matches) {
    update();
  } else if (document.startViewTransition) {
    pageTransition = document.startViewTransition(update);
    // An interrupted visual transition can reject ready while still rendering the route.
    pageTransition.ready.catch(() => {});
  } else {
    update();
    main.animate([{ opacity: .45, transform: 'translateX(5px)' }, { opacity: 1, transform: 'none' }], 180);
  }
});
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (navigateSupport && event.target.closest('a')?.getAttribute('href') === location.hash) {
    const { page, destination } = address();
    if (page === 'fale-conosco') navigateSupport(destination);
  }
});
render({ focus: false });
