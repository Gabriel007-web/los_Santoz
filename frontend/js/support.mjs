import { reducedMotion } from './motion.mjs';

// Configure official destinations here. Leave null while a channel is unavailable.
export const channels = {
  whatsapp: { label: 'WhatsApp', url: null, value: null },
  instagram: { label: 'Instagram', url: null, value: null },
  email: { label: 'E-mail de atendimento', url: null, value: null },
  commercial: { label: 'E-mail comercial', url: null, value: null },
  hours: { label: 'Horário de atendimento', value: null },
  location: { label: 'Localização da operação', value: null },
};
export const contactUrl = '#/fale-conosco';
export const supportUrl = destination => contactUrl + '?destino=' + destination;

const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${path}"/></svg>`;
const arrow = icon('M4 12h15m-6-6 6 6-6 6');
const categories = {
  pedidos: {
    title:'Meus pedidos', description:'Acompanhe ou peça ajuda com uma compra.',
    icon:'M4 6h16v14H4zm0 5h16m-11 4h6',
    topics:[
      ['Acompanhar pedido', 'Use a referência da confirmação para identificar a compra no atendimento. O checkout demonstrativo não gera rastreamento.', 'form'],
      ['Problemas com pedidos', 'Descreva o que aconteceu e informe a referência do pedido, se disponível.', 'form'],
      ['Cancelamento de compras', 'Informe a referência e descreva sua solicitação. As condições oficiais de cancelamento ainda não foram definidas.', 'form'],
    ],
  },
  trocas: {
    title:'Trocas e devoluções', description:'Veja as condições ou prepare uma solicitação.',
    icon:'M4 8h15l-4-4m4 4-4 4m5 4H5l4-4m-4 4 4 4',
    topics:[
      ['Solicitar troca', 'Identifique a peça e informe o tamanho desejado.', 'form'],
      ['Solicitar devolução', 'Identifique a peça e descreva sua solicitação.', 'form'],
      ['Consultar condições', 'A política definitiva ainda precisa ser definida. A página de trocas reúne as condições ilustrativas da loja.', '#/trocas'],
    ],
  },
  produtos: {
    title:'Produtos e compras', description:'Encontre informações sobre peças, medidas e pagamento.',
    icon:'M8 4 4 6 2 11l5 2 1-2v9h8v-9l1 2 5-2-2-5-4-2a4 4 0 0 1-8 0Z',
    topics:[
      ['Guia de tamanhos', 'Abra a página da camiseta e compare o guia de medidas com uma peça sua, medida sobre uma superfície plana.', '#/catalogo'],
      ['Disponibilidade de produtos', 'Consulte o estoque por tamanho na página da peça ou filtre o catálogo por disponibilidade.', '#/catalogo?availability=ready'],
      ['Formas de pagamento', 'O checkout permite simular Pix ou cartão. Os meios oficiais ainda não foram definidos.'],
      ['Dúvidas sobre camisetas', 'Se precisar de mais detalhes sobre uma peça, inclua seu nome na mensagem.', 'form'],
    ],
  },
  atendimento: {
    title:'Atendimento', description:'Encontre um canal ou peça suporte técnico.',
    icon:'M4 13v-1a8 8 0 0 1 16 0v1m-16 0h4v6H4zm12 0h4v6h-4zm4 6v2h-6',
    topics:[
      ['WhatsApp', 'Consulte a disponibilidade do canal oficial.', 'whatsapp'],
      ['E-mail', 'Consulte a disponibilidade do e-mail de atendimento.', 'email'],
      ['Formulário de contato', 'Use o formulário demonstrativo para preparar uma mensagem geral.', 'form'],
      ['Suporte técnico', 'Descreva o problema e informe em qual página ele ocorreu.', 'form'],
    ],
  },
  fornecedores: {
    title:'Fornecedores e parcerias', description:'Apresente sua empresa ou proposta comercial.',
    icon:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-11 0v3h4v-3',
    topics:[
      ['Fornecimento de produtos', 'Apresente sua empresa e os produtos que gostaria de oferecer.', 'form'],
      ['Propostas comerciais', 'Descreva a proposta e como ela se relaciona com a Los Santoz.', 'form'],
      ['Parcerias com marcas', 'Apresente sua marca e a colaboração que você tem em mente.', 'form'],
      ['Distribuidores e fabricantes', 'Informe sua área de atuação e o tipo de produto que fabrica ou distribui.', 'form'],
    ],
  },
  faq: {
    title:'Dúvidas frequentes', description:'Respostas rápidas para as perguntas mais comuns.',
    icon:'M4 4h16v16H4zM9 9a3 3 0 1 1 4 3v2m0 2v1',
    topics:[
      ['Como realizar uma compra?', 'Escolha uma camiseta e um tamanho disponível, adicione a peça ao carrinho e siga até o checkout demonstrativo.', '#/catalogo'],
      ['Como acompanhar meu pedido?', 'Pedidos simulados não têm rastreamento. Consulte a opção Acompanhar pedido para localizar o assunto no atendimento.'],
      ['Onde vejo informações sobre entregas?', 'A página de entrega explica como o frete funciona na demonstração.', '#/entrega'],
      ['Quais são as formas de pagamento?', 'O checkout simula Pix e cartão. Os meios oficiais ainda precisam ser definidos.'],
      ['Como solicitar uma troca?', 'Abra Trocas e devoluções e selecione Solicitar troca. A política oficial ainda precisa ser definida.'],
    ],
  },
};
const destinations = {
  pedidos: ['pedidos', 0], trocas: ['trocas', 2], fornecedores: ['fornecedores', 0], entregas: ['faq', 2],
};

export function officialLink(key, content = channels[key].label, iconOnly = false) {
  const { label, url } = channels[key];
  if (url) return `<a href="${url}"${iconOnly ? ` aria-label="${label}"` : ''}>${content}</a>`;
  if (iconOnly) return `<span class="footer-unavailable" role="img" aria-label="${label} indisponível" title="${label} indisponível">${content}</span>`;
  return `<span class="footer-unavailable">${content} <small>Indisponível</small></span>`;
}

export function supportSection() {
  return `<section class="wrap section support" aria-labelledby="contact-title">
    <header class="support-intro">
      <p class="kicker">CENTRAL DE ATENDIMENTO.</p>
      <h1 id="contact-title" tabindex="-1">COMO PODEMOS AJUDAR?</h1>
      <p>Selecione o assunto que melhor descreve sua necessidade.</p>
    </header>
    <div class="support-topics" aria-label="Assuntos de atendimento">
      ${Object.entries(categories).map(([key, {title,description,icon:path}]) => `<button type="button" class="support-topic" data-support-category="${key}" aria-expanded="false" aria-controls="support-panel">
        ${icon(path)}<span class="support-topic-title">${title}</span><span class="support-topic-description">${description}</span><span class="support-arrow">${arrow}</span>
      </button>`).join('')}
    </div>
    <section id="support-panel" class="support-panel" hidden></section>
    <div class="support-direct">
      <div><h2>Não encontrou o que procurava?</h2><p>Entre em contato com nossa equipe.</p></div>
      <button class="button" type="button" data-support-direct aria-expanded="false" aria-controls="support-panel">Falar com atendimento</button>
    </div>
  </section>`;
}

const linkLabels = {
  '#/catalogo':'Abrir catálogo', '#/catalogo?availability=ready':'Ver produtos disponíveis',
  '#/trocas':'Ver informações sobre trocas', '#/entrega':'Ver informações sobre entregas',
};

function renderTopics(key, selected) {
  return categories[key].topics.map(([question, answer, action], index) => {
    const next = action === 'form'
      ? `<button type="button" class="support-link" data-support-form="${index}">Abrir formulário</button>`
      : Object.hasOwn(linkLabels, action)
        ? `<a class="support-link" href="${action}">${linkLabels[action]}</a>`
        : action ? officialLink(action) : '';
    return `<details class="support-faq" name="support-topics" ${index === selected ? 'open' : ''}><summary>${question}</summary><div class="support-answer"><p>${answer}</p>${next}</div></details>`;
  }).join('');
}

function renderChannels() {
  return `<dl class="support-channels">${Object.values(channels).map(({label,url,value}) => `<div><dt>${label}</dt><dd>${url ? `<a class="support-link" href="${url}">${value || label}</a>` : value || 'Indisponível no momento'}</dd></div>`).join('')}</dl>
    <button type="button" class="support-link" data-support-general>Usar formulário demonstrativo</button>`;
}

const field = (key, label, input) => `<div class="contact-field">
  <label for="contact-${key}">${label}</label>${input}
  <small id="contact-${key}-error" class="contact-error"></small>
</div>`;
function renderForm(key, topic) {
  const commercial = key === 'fornecedores';
  const order = key === 'pedidos' || key === 'trocas';
  return `<p class="support-context">${categories[key].title} · ${categories[key].topics[topic][0]}</p>
    <p class="support-demo">Formulário demonstrativo. Use dados fictícios.</p>
    <form id="contact-form" class="contact-form" autocomplete="off" novalidate>
      ${field('name','Nome','<input id="contact-name" name="name" required maxlength="100" aria-describedby="contact-name-error">')}
      ${field('email','E-mail','<input id="contact-email" name="email" type="email" required maxlength="150" aria-describedby="contact-email-error">')}
      ${order ? field('order','Número do pedido (opcional)','<input id="contact-order" name="order" maxlength="50" aria-describedby="contact-order-error">') : ''}
      ${commercial ? field('company','Nome da empresa','<input id="contact-company" name="company" required maxlength="120" aria-describedby="contact-company-error">') : ''}
      ${field('message',commercial ? 'Resumo da proposta' : 'Mensagem','<textarea id="contact-message" name="message" rows="4" required maxlength="2000" aria-describedby="contact-message-error"></textarea>')}
      <button type="submit" class="button button-primary">Validar demonstração</button>
      <p class="contact-feedback" role="status"></p>
    </form>
    <button type="button" class="support-link" data-support-back>Voltar aos assuntos</button>`;
}
const errors = { name:'Informe seu nome.', email:'Informe um e-mail válido.', company:'Informe o nome da empresa.', message:'Preencha este campo.' };
function showError(input, message) {
  if (message) input.setAttribute('aria-invalid','true');
  else input.removeAttribute('aria-invalid');
  document.getElementById(input.id + '-error').textContent = message;
}
function focusTarget(element, instant = false) {
  element.focus({preventScroll:true});
  if (element.getBoundingClientRect().top < 0 || element.getBoundingClientRect().bottom > innerHeight || instant) {
    element.scrollIntoView({behavior:instant || reducedMotion.matches ? 'instant' : 'smooth', block:'start'});
  }
}

export function mountSupport(section) {
  if (!section) return;
  const panel = section.querySelector('#support-panel');
  const cards = [...section.querySelectorAll('[data-support-category]')];
  const direct = section.querySelector('[data-support-direct]');
  let current;
  let topic;
  let formSource;

  function show(key, selected, {form = false, instant = false} = {}) {
    current = key;
    topic = selected;
    cards.forEach(card => card.setAttribute('aria-expanded', String(card.dataset.supportCategory === key)));
    direct.setAttribute('aria-expanded', String(key === 'direct'));
    const title = form ? 'Formulário de atendimento' : key === 'direct' ? 'Canais de atendimento' : categories[key].title;
    const content = form ? renderForm(key === 'direct' ? 'atendimento' : key, selected) : key === 'direct' ? renderChannels() : renderTopics(key, selected);
    panel.innerHTML = `<div class="support-panel-content">
      <div class="support-panel-head"><h2 id="support-panel-title" tabindex="-1">${title}</h2><button class="support-link" type="button" data-support-close>Fechar</button></div>
      ${content}
    </div>`;
    panel.hidden = false;
    panel.setAttribute('aria-labelledby', 'support-panel-title');
    focusTarget(panel.querySelector('h2'), instant);
  }
  function close(returnFocus = true) {
    const trigger = current === 'direct' ? direct : cards.find(card => card.dataset.supportCategory === current);
    if (returnFocus) trigger?.focus();
    current = topic = formSource = undefined;
    panel.hidden = true;
    panel.replaceChildren();
    panel.removeAttribute('aria-labelledby');
    cards.forEach(card => card.setAttribute('aria-expanded','false'));
    direct.setAttribute('aria-expanded','false');
  }
  section.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { supportCategory, supportForm } = button.dataset;
    if (supportCategory) {
      if (current === supportCategory) close();
      else show(supportCategory);
    } else if (button === direct) {
      if (current === 'direct') close();
      else show('direct');
    } else if (button.hasAttribute('data-support-close')) {
      close();
    } else if (supportForm !== undefined || button.hasAttribute('data-support-general')) {
      formSource = current;
      show(current, supportForm === undefined ? 2 : Number(supportForm), {form:true});
    } else if (button.hasAttribute('data-support-back')) {
      show(formSource, formSource === 'direct' ? undefined : topic);
    }
  });
  section.addEventListener('input', event => {
    const input = event.target;
    if (input.form?.id !== 'contact-form') return;
    showError(input, '');
    input.form.querySelector('.contact-feedback').textContent = '';
  });
  section.addEventListener('submit', event => {
    const form = event.target;
    if (form.id !== 'contact-form') return;
    event.preventDefault();
    let firstInvalid;
    for (const input of form.querySelectorAll('[required]')) {
      const valid = Boolean(input.value.trim()) && input.validity.valid;
      showError(input, valid ? '' : errors[input.name]);
      if (!valid) firstInvalid ??= input;
    }
    form.querySelector('.contact-feedback').textContent = firstInvalid
      ? 'Revise os campos indicados.'
      : 'Dados validados nesta demonstração. Nenhuma mensagem foi enviada.';
    firstInvalid?.focus();
  });
  return (destination, instant = false) => {
    if (Object.hasOwn(destinations, destination)) {
      const [key, selected] = destinations[destination];
      show(key, selected, {instant});
    } else if (Object.hasOwn(categories, destination)) {
      show(destination, undefined, {instant});
    } else {
      close(false);
      focusTarget(section.querySelector('h1'), true);
    }
  };
}
