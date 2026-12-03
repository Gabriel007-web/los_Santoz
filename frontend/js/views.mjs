import { carousel, ticker } from './motion.mjs';
import { contactUrl, supportUrl, officialLink } from './support.mjs';
import { brand, brandMark, titleLines } from './brand.mjs';
import { products, sizes, available, money } from './catalog.mjs';
import { shipping } from './cart.mjs';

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
    <div class="announcement">Frete grátis a partir de R$ 299</div>
    <div class="nav-bar">
      <a href="#/" aria-label="Los Santoz, início">${logo}</a>
      <nav aria-label="Navegação principal"><a href="#/">Início</a><a href="#/catalogo">Loja</a><a href="#/sobre">Sobre</a></nav>
      <div class="header-tools">
        <button type="button" id="open-search" aria-label="Pesquisar produtos" aria-expanded="false" aria-controls="search-form">${icons.search}</button>
        <a href="#/carrinho" id="bag-link">${icons.bag}<span id="bag-count">0</span></a>
      </div>
    </div>
    <form id="search-form" class="search-form" role="search" hidden>
      <label for="search">Pesquisar camisetas</label>
      <div><input type="search" id="search" name="q" placeholder="Nome, cor ou estampa"><button class="button" type="submit">Buscar</button></div>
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
  return `<article class="product-card"><a href="${route('produto', product.id)}">
    <div class="card-image"><img src="${product.image}" alt="Camiseta ${product.name}, ${product.color}" loading="lazy" width="720" height="480"><img class="card-detail" src="${product.image.replace('.jpg', '-detalhe.jpg')}" alt="" loading="lazy" width="520" height="360">${available(product) ? '' : '<span class="stock-tag">Esgotada</span>'}<span class="card-action" aria-hidden="true">Ver camiseta</span></div>
    <div class="card-meta"><h3>${product.name}</h3><span>${money(product.price)}</span></div><p>${product.color} · Oversized${available(product) ? ' · Em estoque' : ''}</p>
  </a></article>`;
}
export const grid = items => `<div class="product-grid">${items.map(card).join('')}</div>`;


export const home = () => `${carousel()}${ticker()}
<section class="wrap section home-selection" aria-labelledby="selection-title">
  <div class="section-head"><div><p class="kicker">SELEÇÃO LOS SANTOZ</p><h2 id="selection-title">${brand.secondary}</h2></div><a class="text-link" href="#/catalogo">Ver catálogo</a></div>
  ${grid(products)}
  <p class="home-essence">${brand.essence}</p>
</section>
<section class="story"><div class="wrap story-inner">
  <img src="./assets/store/concreto-detalhe.jpg" alt="Detalhe da tinta creme na malha preta lavada da Concreto" loading="lazy" width="520" height="360">
  <div><h2>${titleLines(brand.future)}</h2><p>Dois amigos de infância. Uma visão compartilhada. Conheça quem está por trás da Los Santoz.</p><a class="text-link" href="#/sobre">Conheça nossa história.</a></div>
</div></section>
<p class="wrap home-signature" data-reveal>${titleLines(brand.vision, true)}</p>`;

const options = (items, selected) => items.map(([value, label]) => `<option value="${escape(value)}"${selected === value ? ' selected' : ''}>${escape(label)}</option>`).join('');
export function catalog(filters) {
  return `<section class="section wrap">
    <p class="kicker">CURADORIA LOS SANTOZ</p><h1>CAMISETAS.</h1>
    <form id="filters" class="filters" role="search" aria-label="Filtros de camisetas">
      <label>Pesquisar<input type="search" name="q" value="${escape(filters.q)}" placeholder="Nome, cor ou estampa"></label>
      <label>Tamanho<select name="size">${options([['','Todos'], ...sizes.map(size => [size,size])], filters.size)}</select></label>
      <label>Cor<select name="color">${options([['','Todas'], ...products.map(({color}) => [color,color])], filters.color)}</select></label>
      <label>Preço<select name="price">${options([['','Qualquer preço'],['15000','Até R$ 150'],['16000','Até R$ 160'],['17000','Até R$ 170']], filters.price)}</select></label>
      <label>Estoque<select name="availability">${options([['','Todos'],['ready','Disponíveis'],['sold','Esgotadas']], filters.availability)}</select></label>
      <button class="button" type="submit">Aplicar</button><a href="#/catalogo" class="text-link">Limpar</a>
    </form>
    <p id="result-count" class="muted" role="status"></p><div id="results"></div>
  </section>`;
}

export function productPage(product) {
  const detail = product.image.replace('.jpg', '-detalhe.jpg');
  const alt = `Camiseta ${product.name} em ${product.color}`;
  return `<div class="wrap section">
    <a class="text-link breadcrumb" href="#/catalogo">Catálogo</a>
    <section class="product-layout">
      <div class="gallery">
        <img id="product-photo" class="product-photo" src="${product.image}" alt="${alt}" width="720" height="480">
        <div class="thumbnails" aria-label="Fotos da camiseta">
          <button type="button" data-photo="${product.image}" data-alt="${alt}" aria-pressed="true"><img src="${product.image}" alt="Ver peça inteira" width="100"></button>
          <button type="button" data-photo="${detail}" data-alt="Detalhe da estampa da ${product.name}" aria-pressed="false"><img src="${detail}" alt="Ver detalhe da estampa" width="100"></button>
        </div>
      </div>
      <div class="product-info">
        <p class="kicker">${product.color} · OVERSIZED</p><h1>${product.name}.</h1>
        <p class="product-price">${money(product.price)}</p><p>${product.description}</p>
        <form id="add-product" data-id="${product.id}">
          <fieldset ${available(product) ? '' : 'disabled'}><legend>Tamanho</legend>
          <div class="size-list">${sizes.map(size => `<label><input type="radio" name="size" value="${size}" ${product.stock[size] ? 'required' : 'disabled'}><span>${size}</span></label>`).join('')}</div></fieldset>
          <p id="stock-message" role="status">${available(product) ? 'Selecione um tamanho para consultar o estoque.' : 'Todos os tamanhos estão esgotados.'}</p>
          <button class="button button-primary" ${available(product) ? '' : 'disabled'}>${available(product) ? 'Adicionar ao carrinho' : 'Esgotada'}</button>
        </form>
        <details><summary>Guia de medidas</summary><p>Meça uma camiseta estendida e compare os valores em centímetros.</p>
          <table><thead><tr><th scope="col">Tamanho</th><th scope="col">Largura</th><th scope="col">Comprimento</th></tr></thead>
          <tbody>${sizes.map((size, index) => `<tr><th scope="row">${size}</th><td>${54 + index * 3}</td><td>${69 + index * 3}</td></tr>`).join('')}</tbody></table>
        </details>
        <details><summary>Composição e cuidados</summary><p>Algodão 100%, 240 g/m². Lave do avesso em água fria e seque à sombra.</p></details>
      </div>
    </section>
    <section class="related"><div class="section-head"><h2>Veja também.</h2></div>${grid(products.filter(item => item.id !== product.id))}</section>
  </div>`;
}

function summary(cart, checkout) {
  const subtotal = cart.subtotal();
  const freight = shipping(subtotal);
  return `<aside class="summary"><h2>Resumo</h2>
    <dl class="totals"><div><dt>Subtotal</dt><dd>${money(subtotal)}</dd></div><div><dt>Frete simulado</dt><dd>${freight ? money(freight) : 'Grátis'}</dd></div><div class="total"><dt>Total</dt><dd>${money(subtotal + freight)}</dd></div></dl>
    ${checkout ? '' : '<a class="button button-primary" href="#/checkout">Ir para o checkout</a>'}
  </aside>`;
}

export function cartPage(cart) {
  return `<section class="wrap section"><h1>Carrinho.</h1>
    ${cart.count() ? `<div class="purchase-layout"><ul class="cart-list">${cart.items().map(({product, size, quantity}) => {
      const label = product.name + ', tamanho ' + size;
      const item = `data-id="${product.id}" data-size="${size}"`;
      return `<li><a href="${route('produto',product.id)}"><img src="${product.image}" alt="${product.name}" width="112"></a>
        <div><h2><a href="${route('produto',product.id)}">${product.name}</a></h2><p>${product.color} · ${size}</p>
          <div class="quantity"><button type="button" ${item} data-qty="${quantity - 1}" aria-label="Diminuir quantidade de ${label}" ${quantity === 1 ? 'disabled' : ''}>−</button><span aria-label="Quantidade">${quantity}</span><button type="button" ${item} data-qty="${quantity + 1}" aria-label="Aumentar quantidade de ${label}" ${quantity >= product.stock[size] ? 'disabled' : ''}>+</button></div>
          <button type="button" class="text-link remove" ${item} data-qty="0" aria-label="Remover ${label}">Remover</button>
        </div><strong>${money(product.price * quantity)}</strong></li>`;
    }).join('')}</ul>${summary(cart, false)}</div>` : '<p>Seu carrinho está vazio.</p><a class="button" href="#/catalogo">Explorar camisetas</a>'}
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
