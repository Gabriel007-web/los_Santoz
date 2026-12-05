import { carousel, ticker } from './motion.mjs';
import { contactUrl, supportUrl, officialLink } from './support.mjs';
import { brand, brandMark, brandSignature, titleLines } from './brand.mjs';
import { favoriteButton, favoriteLink } from './favorites.mjs';
import { exploreHome } from './explore.mjs';
import { studioLink, hasStudioPreview } from './studio-data.mjs';
import { products, homeProducts, productTypes, typeName, sizes, available, catalogSegments, segments, money } from './catalog.mjs';
import { shipping } from './cart.mjs';
import { kitsSection } from './campaigns.mjs';

export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);
export const route = (page, value = '') => '#/' + page + (value ? '/' + encodeURIComponent(value) : '');
export const icons = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3"/></svg>',
};
const logo = `<span class="brand-lockup">${brandMark()}<span class="wordmark">LOS SANTOZ<span>.</span></span></span>`;
export function header() {
  return `<header class="site-header">
    <div class="nav-bar">
      <a href="#/" aria-label="Los Santoz, início">${logo}</a>
      <nav aria-label="Navegação principal"><a href="#/">Início</a><a href="#/catalogo">Loja</a>
        <details class="explore-menu"><summary>Explore</summary><div><a href="#/lookbook">Lookbook</a><a href="#/style-finder">LS Style Finder</a><a href="#/magazine">LS Magazine</a></div></details>
        <a href="#/universo">Universo LS</a><a href="#/sobre">Sobre</a></nav>
      <div class="header-tools">
        <button type="button" id="open-search" aria-label="Pesquisar produtos" aria-expanded="false" aria-controls="search-form">${icons.search}</button>
        ${favoriteLink()}
        <a href="#/carrinho" id="bag-link">${icons.bag}<span id="bag-count">0</span></a>
      </div>
    </div>
    <form id="search-form" class="search-form" role="search" hidden>
      <h2>ENCONTRE SEU ESTILO.</h2>
      <label for="search">O que você está procurando?</label>
      <div class="search-field"><input type="search" id="search" name="q" placeholder="Nome, cor ou estilo" autocomplete="off" maxlength="100"><button class="button" type="submit">Buscar</button></div>
      <p class="muted search-status" role="status"></p>
      <div class="search-content"></div>
    </form>
  </header>`;
}

const footerIcon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${path}"/></svg>`;
export const footer = () => `<footer class="site-footer">
  <div class="footer-grid wrap">
    <div><a href="#/" aria-label="Los Santoz, início">${logo}</a><p>${brand.slogan}</p>
      <div class="footer-social">
        ${officialLink('instagram', footerIcon('M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5-1h1'), true)}
        ${officialLink('whatsapp', footerIcon('M4 20l1-4a8 8 0 1 1 3 3l-4 1Zm5-12c0 4 3 7 7 7m-7-7 2 2-1 1m6 4-2-2-1 1'), true)}
      </div>
    </div>
    <div><h2>Suporte</h2><ul>
      <li><a href="${supportUrl('pedidos')}">Meus pedidos</a></li>
      <li><a href="${supportUrl('trocas')}">Trocas e devoluções</a></li>
      <li><a href="${supportUrl('faq')}">Dúvidas frequentes</a></li>
    </ul></div>
    <div class="footer-contact"><h2>Contato</h2><ul>
      <li><a href="${supportUrl('fornecedores')}">Fornecedores e parcerias</a></li>
    </ul><a class="button footer-cta" href="${contactUrl}">Fale Conosco</a></div>
  </div>
  <div class="footer-base wrap"><span>© Los Santoz</span><div><a href="#/privacidade">Privacidade</a><a href="#/termos">Termos de uso</a></div></div>
</footer>`;

export function card(product) {
  return `<article class="product-card" data-segment="${product.segment}"><a href="${route('produto', product.id)}">
    <div class="card-image"><img src="${product.image}" alt="${typeName(product)} ${product.name}, ${product.color}" loading="lazy" width="720" height="480">${product.detail ? `<img class="card-detail" src="${product.detail}" alt="" loading="lazy" width="520" height="360">` : ''}${product.demo ? '<span class="stock-tag">Demonstrativa</span>' : available(product) ? '' : '<span class="stock-tag">Esgotada</span>'}<span class="card-action" aria-hidden="true">Ver peça</span></div>
    <div class="card-meta"><h3>${product.name}</h3>${product.demo ? '' : `<span>${money(product.price)}</span>`}</div><p>${product.color} · ${product.fit}${available(product) ? ' · Em estoque' : ''}</p>
  </a>${favoriteButton(product)}</article>`;
}
export const grid = items => `<div class="product-grid">${items.map(card).join('')}</div>`;


export const home = () => {
  return `${carousel()}${ticker()}
<section class="wrap section home-selection" aria-labelledby="selection-title">
  <div class="section-head"><div><p class="kicker">${segments.streetwear.label} · Loja multimarcas</p><h2 id="selection-title">SELEÇÃO LS.</h2></div><a class="button" href="#/catalogo">EXPLORAR CATÁLOGO.</a></div>
  ${grid(homeProducts)}
</section>
${kitsSection()}
${exploreHome()}
<section class="wrap home-story" data-reveal aria-labelledby="home-story-title">
  <div><h2 id="home-story-title">DOIS AMIGOS. UMA VISÃO.</h2><p>Da amizade e da identificação com a cultura urbana nasceu a Los Santoz. Um projeto construído por dois amigos de infância que compartilham uma mesma visão.</p></div>
  <a class="text-link" href="#/sobre">CONHEÇA NOSSA HISTÓRIA. <span aria-hidden="true">→</span></a>
</section>
<div class="wrap home-signature" data-reveal><p>${titleLines(brand.vision, true)}</p><p class="kicker">${brandSignature}</p></div>`;
};

const options = (items, selected) => items.map(([value, label]) => `<option value="${escape(value)}"${selected === value ? ' selected' : ''}>${escape(label)}</option>`).join('');
export function catalog(filters) {
  const choices = catalogSegments();
  const unique = field => [...new Set(products.map(item=>item[field]))].map(value=>[value,value]);
  const extraFilterCount = ['size','color','type','fit','price','availability'].filter(key=>filters[key]).length;
  return `<section class="section wrap catalog-page">
    <p class="kicker">CURADORIA LOS SANTOZ</p><h1>CATÁLOGO.</h1>
    <nav class="catalog-segments" aria-label="Segmentos do catálogo">
      ${[['','Todos'], ...choices.map(([id,{name}])=>[id,name])].map(([id,label])=>{
        const params = new URLSearchParams(Object.entries({...filters,segment:id}).filter(([,value])=>value));
        return `<a class="button" href="#/catalogo${params.size ? '?' + params : ''}"${filters.segment===id ? ' aria-current="page"' : ''}>${label}</a>`;
      }).join('')}
    </nav>
    <form id="filters" class="filters catalog-filters" role="search" aria-label="Filtros do catálogo">
      <input type="hidden" name="segment" value="${escape(filters.segment)}">
      <label>Pesquisar<input type="search" name="q" value="${escape(filters.q)}" placeholder="Nome, cor ou estampa"></label>
      <button class="button catalog-filter-toggle" type="button" aria-expanded="false" aria-controls="catalog-extra-filters">Filtros${extraFilterCount ? ' (' + extraFilterCount + ')' : ''}</button>
      <div class="catalog-extra-filters" id="catalog-extra-filters">
      <label>Tamanho<select name="size">${options([['','Todos'], ...sizes.map(size => [size,size])], filters.size)}</select></label>
      <label>Cor<select name="color">${options([['','Todas'], ...unique('color')], filters.color)}</select></label>
      <label>Tipo de peça<select name="type">${options([['','Todos'], ...Object.entries(productTypes)], filters.type)}</select></label>
      <label>Modelagem<select name="fit">${options([['','Todas'], ...unique('fit')], filters.fit)}</select></label>
      <label>Preço<select name="price">${options([['','Qualquer preço'],['15000','Até R$ 150'],['16000','Até R$ 160'],['17000','Até R$ 170']], filters.price)}</select></label>
      <label>Disponibilidade<select name="availability">${options([['','Todas'],['ready','Disponíveis'],['sold','Esgotadas'],['demo','Demonstrativas']], filters.availability)}</select></label>
      </div>
      <button class="button" type="submit">Aplicar</button><a href="#/catalogo" class="text-link">Limpar</a>
    </form>
    <p id="result-count" class="muted" role="status"></p><div id="results"></div>
  </section>`;
}

export function productPage(product) {
  const detail = product.detail;
  const alt = `${typeName(product)} ${product.name} em ${product.color}`;
  return `<div class="wrap section">
    <a class="text-link breadcrumb" href="#/catalogo">Catálogo</a>
    <section class="product-layout">
      <div class="gallery">
        <img id="product-photo" class="product-photo" src="${product.image}" alt="${alt}" width="720" height="480">
        ${detail ? `<div class="thumbnails" aria-label="Fotos da peça">
          <button type="button" data-photo="${product.image}" data-alt="${alt}" aria-pressed="true"><img src="${product.image}" alt="Ver peça inteira" width="100"></button>
          <button type="button" data-photo="${detail}" data-alt="Detalhe da estampa da ${product.name}" aria-pressed="false"><img src="${detail}" alt="Ver detalhe da estampa" width="100"></button>
        </div>` : ''}
      </div>
      <div class="product-info">
        ${favoriteButton(product)}
        ${hasStudioPreview(product.id) ? `<a class="text-link product-studio-link" href="${studioLink({produto:product.id})}">EXPERIMENTAR NO UNIVERSO LS.</a>` : ''}
        <p class="kicker">${segments[product.segment].label} · ${product.color} · ${product.fit}</p><h1>${product.name}.</h1>
        <p class="product-price">${product.demo ? 'Peça demonstrativa' : money(product.price)}</p><p>${product.description}</p>
        ${product.demo ? '<p class="muted">Imagem conceitual. Preço, estoque, fornecedores e especificações comerciais ainda precisam ser confirmados.</p>' : `<form id="add-product" data-id="${product.id}">
          <fieldset ${available(product) ? '' : 'disabled'}><legend>Tamanho</legend>
          <div class="size-list">${sizes.map(size => `<label><input type="radio" name="size" value="${size}" ${product.stock[size] ? 'required' : 'disabled'}><span>${size}</span></label>`).join('')}</div></fieldset>
          <p id="stock-message" role="status">${available(product) ? 'Selecione um tamanho para consultar o estoque.' : 'Todos os tamanhos estão esgotados.'}</p>
          <button class="button button-primary" ${available(product) ? '' : 'disabled'}>${available(product) ? 'Adicionar ao carrinho' : 'Esgotada'}</button>
        </form>
        <details><summary>Guia de medidas</summary><p>Meça uma camiseta estendida e compare os valores em centímetros.</p>
          <table><thead><tr><th scope="col">Tamanho</th><th scope="col">Largura</th><th scope="col">Comprimento</th></tr></thead>
          <tbody>${sizes.map((size, index) => `<tr><th scope="row">${size}</th><td>${54 + index * 3}</td><td>${69 + index * 3}</td></tr>`).join('')}</tbody></table>
        </details>
        <details><summary>Composição e cuidados</summary><p>Algodão 100%, 240 g/m². Lave do avesso em água fria e seque à sombra.</p></details>`}
      </div>
    </section>
    <section class="related"><div class="section-head"><h2>Veja também.</h2></div>${grid(products.filter(item => item.id !== product.id && item.segment === product.segment).slice(0,4))}</section>
  </div>`;
}

function summary(cart, checkout) {
  const subtotal = cart.subtotal();
  const freight = shipping(subtotal);
  return `<aside class="summary"><h2>Resumo</h2>
    <dl class="totals"><div><dt>Subtotal</dt><dd>${money(subtotal)}</dd></div><div><dt>Frete simulado</dt><dd>${money(freight)}</dd></div><div class="total"><dt>Total simulado</dt><dd>${money(subtotal + freight)}</dd></div></dl>
    ${checkout ? '' : '<a class="button button-primary" href="#/checkout">Ir para o checkout</a>'}
  </aside>`;
}

function cartRecommendations(cart) {
  const selected=cart.items().map(item=>item.product);
  const affinity=(a,b)=>3*(a.segment===b.segment)+2*(a.fit===b.fit)+(a.color===b.color)+(a.type===b.type);
  const suggestions=products.filter(product=>!selected.includes(product))
    .map(product=>({product,score:Math.max(0,...selected.map(item=>affinity(product,item)))+4*available(product)}))
    .sort((a,b)=>b.score-a.score).slice(0,6);
  if(!suggestions.length)return '';
  return `<section class="cart-recommendations" aria-labelledby="cart-recommendations-title">
    <div class="section-head"><h2 id="cart-recommendations-title">APROVEITE E COMBINE.</h2>
    <div class="cart-scroll-controls"><button class="button" type="button" data-cart-scroll="-1" aria-label="Recomendações anteriores">←</button>
    <button class="button" type="button" data-cart-scroll="1" aria-label="Próximas recomendações">→</button></div></div>
    <ul class="cart-suggestions" tabindex="0" aria-label="Peças relacionadas">${suggestions.map(({product})=>`<li>
      <a href="${route('produto',product.id)}"><img src="${product.image}" width="720" height="480" alt="" loading="lazy"><strong>${product.name}</strong></a>
      <p>${product.demo?'Demonstrativa':money(product.price)}${!product.demo&&!available(product)?' · Esgotada':''}</p>
      ${available(product)?`<form data-add-recommendation="${product.id}">
        <label>Tamanho <span class="visually-hidden">de ${product.name}</span><select name="size" required><option value="">Escolha</option>${options(sizes.filter(size=>product.stock[size]).map(size=>[size,size]),'')}</select></label>
        <button class="button">Adicionar</button>
      </form>`:''}
    </li>`).join('')}</ul></section>`;
}

export function cartPage(cart) {
  return `<section class="wrap section"><h1>Carrinho.</h1>
    ${cart.count() ? `<div class="purchase-layout cart-page-layout"><div><ul class="cart-list">${cart.items().map(({product, size, quantity}) => {
      const label = product.name + ', tamanho ' + size;
      const item = `data-id="${product.id}" data-size="${size}"`;
      return `<li><a href="${route('produto',product.id)}"><img src="${product.image}" alt="${product.name}" width="112"></a>
        <div><h2><a href="${route('produto',product.id)}">${product.name}</a></h2><p>${product.color} · ${money(product.price)} por peça</p>
          <label class="cart-size">Tamanho <span class="visually-hidden">de ${label}</span><select ${item} data-cart-size>${options(sizes.filter(value=>value===size||product.stock[value]>=quantity+cart.quantity(product.id,value)).map(value=>[value,value]),size)}</select></label>
          <div class="quantity"><button type="button" ${item} data-qty="${quantity - 1}" aria-label="Diminuir quantidade de ${label}" ${quantity === 1 ? 'disabled' : ''}>−</button><span aria-label="Quantidade">${quantity}</span><button type="button" ${item} data-qty="${quantity + 1}" aria-label="Aumentar quantidade de ${label}" ${quantity >= product.stock[size] ? 'disabled' : ''}>+</button></div>
          <button type="button" class="text-link remove" ${item} data-qty="0" aria-label="Remover ${label}">Remover</button>
        </div><strong>${money(product.price * quantity)}</strong></li>`;
    }).join('')}</ul>${cartRecommendations(cart)}</div>${summary(cart, false)}</div>` : '<p>Seu carrinho está vazio.</p><a class="button" href="#/catalogo">Explorar camisetas</a>'}
  </section>`;
}

export function checkoutPage(cart) {
  return `<section class="wrap section"><h1>Checkout.</h1>${cart.count() ? `
    <p>Pedido demonstrativo. Use dados fictícios para experimentar a compra.</p>
    <div class="purchase-layout"><form id="checkout" class="checkout-form">
      <fieldset><legend>Contato</legend><label>Nome<input name="name" required value="Cliente Demo"></label><label>E-mail<input name="email" type="email" required value="cliente@example.com"></label></fieldset>
      <fieldset><legend>Entrega</legend><label>CEP<input name="postal" inputmode="numeric" pattern="[0-9]{5}-?[0-9]{3}" required value="01000-000" title="Informe 8 dígitos, com ou sem hífen"></label><label>Endereço e número<input name="address" required value="Rua Exemplo, 100"></label><label>Cidade e UF<input name="city" required value="São Paulo, SP"></label></fieldset>
      <fieldset><legend>Pagamento simulado</legend><label>Forma de pagamento<select name="payment"><option>Pix demonstrativo</option><option>Cartão demonstrativo</option></select></label></fieldset>
      <button class="button button-primary">Simular pedido</button>
    </form>${summary(cart, true)}</div>` : '<p>Adicione uma camiseta ao carrinho para simular o pedido.</p><a class="button" href="#/catalogo">Ver catálogo</a>'}</section>`;
}
