import { byId, filterProducts, money } from './catalog.mjs';
import { createCart, shipping } from './cart.mjs';
import { pages } from './content.mjs';
import { mountMotion, reducedMotion } from './motion.mjs';
import { mountSupport, supportSection } from './support.mjs';
import { mountQuickSupport } from './quick-support.mjs';
import { aboutPage } from './about.mjs';
import { brandMark, brandSignature } from './brand.mjs';
import { header, footer, home, catalog, card, grid, productPage, cartPage, checkoutPage } from './views.mjs';
import { favoriteKey, favorites, favoritesPage, syncFavorites } from './favorites.mjs';
import { lookbookPage, finderPage, magazinePage, articlePage, creativeArchive, mountExplorer } from './explore.mjs';
import { studioPage, mountStudio } from './studio.mjs';
import { mountSearch } from './search.mjs';

const main = document.querySelector('main');
const cart = createCart();
document.querySelector('#header').innerHTML = header();
document.querySelector('#footer').innerHTML = footer();
mountQuickSupport(document.querySelector('#quick-support'), document.querySelector('.footer-contact'));
const closeSearch = mountSearch(document.querySelector('#search-form'), document.querySelector('#open-search'), url => {
  if (location.hash === url) render();
  else location.hash = url;
});
const exploreMenu = document.querySelector('.explore-menu');
const filterKeys = ['q', 'size', 'color', 'price', 'availability', 'segment', 'type', 'fit'];
let currentPage;
let receipt;
let noticeTimer;
let cleanupMotion;
let pageTransition;
let navigateSupport;
let cleanupExplorer;
let cleanupStudio;

function address() {
  const [path, query = ''] = (location.hash.startsWith('#/') ? location.hash.slice(2) : '').split('?');
  const [page, id] = path.split('/');
  const params = new URLSearchParams(query);
  const legacyContact = page === 'atendimento' || (!page && params.get('secao') === 'contato');
  return { page: legacyContact ? 'fale-conosco' : page || 'inicio', destination: params.get('destino'), id, params, filters: Object.fromEntries(filterKeys.map(key => [key, params.get(key) ?? ''])) };
}

function updateNavigation(page) {
  const active = { inicio: '#/', catalogo: '#/catalogo', produto: '#/catalogo', sobre: '#/sobre', universo: '#/universo', lookbook: '#/lookbook', 'style-finder': '#/style-finder', magazine: '#/magazine' }[page];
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
  cleanupExplorer?.();
  cleanupStudio?.();
  const { page, id, filters, destination, params } = address();
  const product = page === 'produto' ? byId(id) : undefined;
  const info = Object.hasOwn(pages, page) ? pages[page] : undefined;
  const views = {
    inicio: home,
    sobre: aboutPage,
    lookbook: () => lookbookPage(grid, params.get('estilo')),
    'style-finder': finderPage,
    favoritos: () => favoritesPage(card),
    magazine: () => id ? articlePage(id, grid) : magazinePage(),
    universo: () => !id || id === 'studio' ? studioPage() + creativeArchive() : '',
    'fale-conosco': supportSection,
    catalogo: () => catalog(filters),
    carrinho: () => cartPage(cart),
    checkout: () => checkoutPage(cart),
    confirmacao: () => receipt ? `<section class="wrap section prose"><p class="kicker">PEDIDO SIMULADO</p><h1>Pedido confirmado.</h1><p>Referência ${receipt.code} · Total ${money(receipt.total)}</p><p>Prazo ilustrativo de 4 a 8 dias úteis.</p><a href="#/catalogo" class="button">Voltar ao catálogo</a></section>` : checkoutPage(cart),
  };
  const missing = `<section class="wrap section route-missing">${brandMark()}<h1>Página indisponível.</h1><a class="button" href="#/catalogo">Ver catálogo</a></section>`;
  main.innerHTML = product ? productPage(product) : info ? `<section class="wrap section prose"><h1>${info.title}.</h1>${info.sections.map(([title, body]) => `<h2>${title}</h2><p>${body}</p>`).join('')}</section>` : (Object.hasOwn(views, page) && views[page]()) || missing;
  if (page === 'catalogo') {
    const toggle = main.querySelector('.catalog-filter-toggle');
    toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') === 'false')));
    const items = filterProducts(filters);
    document.querySelector('#result-count').textContent = items.length === 1 ? '1 peça' : items.length + ' peças';
    document.querySelector('#results').innerHTML = items.length ? grid(items) : '<p>Nenhuma peça corresponde aos filtros.</p><a href="#/catalogo" class="text-link">Ver todas as peças</a>';
  }
  updateNavigation(page);
  updateBag();
  cleanupExplorer = mountExplorer(main.querySelector('[data-studio]'), grid, params);
  cleanupStudio = mountStudio(main.querySelector('[data-fitting-studio]'), params);
  syncFavorites();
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

let hoverExplore = false;
exploreMenu.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && !exploreMenu.open) {
    hoverExplore = true;
    exploreMenu.open = true;
  }
});
exploreMenu.querySelector('summary').addEventListener('click', event => {
  if (event.detail && hoverExplore) {
    event.preventDefault();
    hoverExplore = false;
  }
});
exploreMenu.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && hoverExplore && !exploreMenu.contains(document.activeElement)) exploreMenu.open = false;
  hoverExplore = false;
});
exploreMenu.addEventListener('focusout', () => queueMicrotask(() => { if (!exploreMenu.contains(document.activeElement) && !exploreMenu.matches(':hover')) exploreMenu.open = false; }));
document.addEventListener('pointerdown', event => { if (!exploreMenu.contains(event.target)) exploreMenu.open = false; });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && exploreMenu.open) {
    exploreMenu.open = false;
    if (exploreMenu.contains(document.activeElement)) exploreMenu.querySelector('summary').focus();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

main.addEventListener('submit', event => {
  const form = event.target;
  event.preventDefault();
  if (form.id === 'filters') {
    const url = catalogUrl(form);
    if (location.hash !== url) location.hash = url;
  }
  if (form.id === 'add-product' || form.dataset.addFavorite || form.dataset.studioCart || form.dataset.addRecommendation) {
    const size = new FormData(form).get('size');
    const id = form.dataset.id || form.dataset.addFavorite || form.dataset.studioCart || form.dataset.addRecommendation;
    if (!byId(id)?.stock[size]) { notify('Este tamanho está indisponível.'); return; }
    const current=cart.quantity(id,size);
    if(current>=byId(id).stock[size]) { notify('O carrinho já contém o estoque desse tamanho.'); return; }
    cart.set(id, size, current + 1);
    if(form.dataset.addRecommendation){
      render({focus:false,keepScroll:true});
      main.querySelector('[data-cart-size][data-id="'+id+'"][data-size="'+size+'"]')?.focus({preventScroll:true});
    }
    notify('Camiseta adicionada ao carrinho.');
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
  const picker=event.target.closest('[data-cart-size]');
  if(picker){
    const {id,size}=picker.dataset;
    const next=picker.value;
    if(!cart.changeSize(id,size,next)){
      picker.value=size;
      notify('Não há unidades suficientes para este tamanho.');
      return;
    }
    render({focus:false,keepScroll:true});
    main.querySelector('[data-cart-size][data-id="'+id+'"][data-size="'+next+'"]')?.focus({preventScroll:true});
    notify('Tamanho atualizado.');
    return;
  }
  if (event.target.name === 'size' && event.target.form?.id === 'add-product') {
    const { stock } = byId(event.target.form.dataset.id);
    const count = stock[event.target.value];
    document.querySelector('#stock-message').textContent = count === 1 ? 'Última unidade neste tamanho.' : `${count} unidades disponíveis neste tamanho.`;
  }
});
main.addEventListener('click', event => {
  const recommendationControl=event.target.closest('[data-cart-scroll]');
  if(recommendationControl){
    const list=main.querySelector('.cart-suggestions');
    list.scrollBy({left:Number(recommendationControl.dataset.cartScroll)*list.clientWidth*.8,behavior:reducedMotion.matches?'auto':'smooth'});
  }
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const added = favorites.toggle(favorite.dataset.favorite);
    if (currentPage === 'favoritos' && !added) {
      render({focus:false,keepScroll:true});
      (main.querySelector('[data-favorite], .button') || main).focus({preventScroll:true});
    }
    syncFavorites();
    notify(added ? 'Camiseta salva nos favoritos.' : 'Camiseta removida dos favoritos.');
  }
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
  closeSearch();
  exploreMenu.open = false;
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
window.addEventListener('storage', event => {
  if (event.key !== favoriteKey && event.key !== null) return;
  favorites.refresh();
  if (currentPage === 'favoritos') render({focus:false,keepScroll:true});
  else syncFavorites();
});
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (navigateSupport && event.target.closest('a')?.getAttribute('href') === location.hash) {
    const { page, destination } = address();
    if (page === 'fale-conosco') navigateSupport(destination);
  }
});
render({ focus: false });
