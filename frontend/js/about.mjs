import { brand, brandMark, brandSignature, titleLines } from './brand.mjs';

const chapters = [
  {
    label:'01 — NOSSA ORIGEM.', title:['Dois amigos. Uma visão.'], lead:brand.origin,
    body:[
      'A Los Santoz nasce da amizade, da identificação com a cultura urbana e da vontade de compartilhar aquilo que as ruas representam.',
      'Somos Jeje e Vittor, dois amigos de infância que se consideram irmãos. Compartilhamos estilos, pensamentos e uma visão em comum. Dessa conexão surgiu a vontade de construir algo nosso, dando origem à Los Santoz.',
      'O que começou como uma amizade se transforma em um projeto que carrega nossa identidade, nossas ideias e nossa visão de futuro.',
    ],
  },
  {
    label:'02 — NOSSO PROPÓSITO.', title:[brand.culture], lead:brand.essence,
    body:[
      'Nosso propósito é aproximar o streetwear tanto de quem está descobrindo esse universo quanto de quem já vive e aprecia essa cultura.',
      'Acreditamos que o streetwear vai além das roupas. É uma forma de expressão, identidade, atitude e liberdade.',
      'Por meio da revenda de peças selecionadas, queremos ampliar o acesso a esse estilo, espalhando sua mensagem sem banalizar a arte, a essência e a autenticidade das ruas.',
      'Não queremos apenas vender camisetas. Queremos conectar pessoas através de uma cultura que carrega significado.',
    ],
  },
  {
    label:'03 — NOSSAS RAÍZES.', title:brand.roots,
    body:[
      'Respeitamos as origens da cultura que nos inspira e acreditamos que sua mensagem pode alcançar novos espaços, novas pessoas e novas gerações.',
      'Queremos levar o streetwear para além das ruas, sem esquecer de onde vem sua essência.',
      'Valorizamos a arte urbana como uma forma legítima de expressão, identidade e manifestação cultural.',
      'Nosso compromisso é disseminar essa cultura sem descaracterizar aquilo que ela representa.',
    ],
  },
  {
    label:'04 — NOSSA IDENTIDADE.', title:brand.identity,
    body:[
      'Valorizamos a originalidade, respeitamos quem veio antes de nós e buscamos construir uma identidade própria.',
      'Não queremos apenas acompanhar tendências. Queremos representar aquilo em que acreditamos e incentivar as pessoas a expressarem quem realmente são.',
      'Nossa essência é a irmandade. Nosso caminho é a autenticidade. Nosso horizonte é o futuro.',
    ],
  },
  {
    label:'05 — NOSSA TRAJETÓRIA.', title:brand.future,
    body:[
      'Ainda não temos uma longa história para contar. Temos uma história para construir.',
      'Cada ideia, cada escolha e cada passo fazem parte daquilo que queremos nos tornar.',
      'Nosso projeto começa com a vontade de compartilhar um estilo, mas nossa visão vai além disso.',
      'Acreditamos que o futuro é construído pelas decisões que tomamos no presente.',
      'A Los Santoz representa o início dessa caminhada.',
    ],
  },
];
const paragraphs = text => text.map(line => `<p>${line}</p>`).join('');
const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${path}"/></svg>`;
const values = ['Autenticidade', 'Irmandade', 'Originalidade', 'Respeito à cultura urbana', 'Liberdade de expressão', 'Acessibilidade', 'Identidade', 'Visão de futuro'];
const chapterLinks = [['origem','Origem'],['proposito','Propósito'],['identidade','Identidade'],['principios','Princípios'],['futuro','Futuro']];
const portrait = (alt = '') => `<figure class="manifesto-characters" data-reveal><img src="${brand.characters}" width="1536" height="1024" alt="${alt}" decoding="async" loading="lazy"></figure>`;

export function aboutPage() {
  const [origin, purpose, roots, identity, future] = chapters;
  const chapter = ({label,title,lead,body}, id, variant = '', extra = '') => `<section id="${id}" class="manifesto-chapter ${variant}" aria-labelledby="${id}-title">
    <div class="manifesto-heading" data-reveal><p class="kicker">${label}</p>
      <h2 id="${id}-title" tabindex="-1">${titleLines(title)}</h2>
      ${lead ? `<p class="manifesto-lead">${lead}</p>` : ''}
    </div>
    ${id === 'origem' ? portrait('Jeje e Vittor, fundadores da Los Santoz') : ''}
    <div class="manifesto-copy" data-reveal>${paragraphs(body)}${extra}</div>
  </section>`;
  return `<article class="wrap manifesto" aria-labelledby="manifesto-title">
    <header class="manifesto-opening" data-reveal>
      <p class="kicker">CONHEÇA NOSSA ESSÊNCIA.</p>
      <h1 id="manifesto-title">${titleLines(brand.expression)}</h1>
      <p class="manifesto-signature">${brandMark()}${brandSignature}</p>
      <a class="text-link manifesto-continue" href="#/sobre?capitulo=origem" data-chapter="origem">Conheça a origem <span aria-hidden="true">↓</span></a>
    </header>
    <div class="manifesto-layout">
    <aside class="manifesto-rail">
      <nav aria-label="Capítulos do manifesto">${chapterLinks.map(([id,label], index) => `<a href="#/sobre?capitulo=${id}" data-chapter="${id}"><span aria-hidden="true">0${index + 1}</span> ${label}</a>`).join('')}</nav>
      <progress class="manifesto-progress" max="100" value="0" aria-label="Progresso de leitura"></progress>
    </aside>
    <div class="manifesto-story">
    ${chapter(origin,'origem','manifesto-origin')}
    ${chapter(purpose,'proposito','manifesto-purpose')}
    ${chapter({...roots,label:'03 — NOSSA IDENTIDADE.'},'identidade','manifesto-identity',`<h3>${titleLines(identity.title)}</h3>${paragraphs(identity.body)}`)}
    <section id="principios" class="manifesto-pillars" aria-labelledby="principios-title" data-reveal>
      <p class="kicker">04 — NOSSOS PRINCÍPIOS.</p>
      <h2 id="principios-title" tabindex="-1">Missão, visão e valores</h2>
      <div class="manifesto-pillars-grid">
        <div class="manifesto-principle">${icon('M12 2v20M2 12h20m-10-7a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z')}<h3>Missão.</h3>
          <p>Democratizar o acesso ao streetwear, conectando pessoas à moda e à cultura urbana sem descaracterizar suas origens.</p>
          <details><summary>Como colocamos isso em prática</summary><p>Espalhar a mensagem e o estilo das ruas, respeitando sua arte, sua essência e sua autenticidade.</p></details></div>
        <div class="manifesto-principle">${icon('M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z')}<h3>Visão.</h3>
          <p>Tornar a Los Santoz uma referência no universo streetwear, construindo uma marca reconhecida pela autenticidade, pela identidade urbana e pelo respeito à cultura das ruas.</p></div>
        <div class="manifesto-principle">${icon('M3 8l4-4h10l4 4-9 12-9-12Zm0 0h18M7 4l5 16L17 4')}<h3>Valores.</h3>
          <ul>${values.map(value => `<li>${value}</li>`).join('')}</ul></div>
      </div>
    </section>
    ${chapter(future,'futuro','manifesto-direction')}
    <section class="manifesto-closing" aria-labelledby="manifesto-future" data-reveal>
      <p class="kicker">NOSSA HISTÓRIA ESTÁ SÓ COMEÇANDO.</p>
      <h2 id="manifesto-future">${titleLines(brand.vision, true)}</h2>
      ${portrait()}
      <div class="manifesto-copy">
        ${paragraphs(['Ainda estamos escrevendo nossa história, e cada pessoa que se identifica com nossa proposta pode fazer parte dela.', 'A Los Santoz nasce de uma amizade, cresce através de ideias e caminha em direção a um futuro que queremos construir juntos.'])}
        <p class="manifesto-lead">${brand.brotherhood}</p>
      </div>
      <a href="#/catalogo" class="button button-primary">CONHEÇA NOSSA LOJA.</a>
      <p class="manifesto-signature">${brandMark()}<span><strong>${brand.name}.</strong> ${brand.slogan}</span></p>
    </section>
    </div></div>
  </article>`;
}

export function mountManifesto(article, signal, reducedMotion) {
  const links = [...article.querySelectorAll('.manifesto-rail a')];
  const sections = links.map(link => article.querySelector('#' + link.dataset.chapter));
  const progress = article.querySelector('progress');
  let frame = 0;
  let active;
  function update() {
    frame = 0;
    const bounds = article.getBoundingClientRect();
    const value = Math.round(100 * Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - innerHeight))));
    if (progress.value !== value) progress.value = value;
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .37);
    if (active === current) return;
    if (active >= 0) links[active].removeAttribute('aria-current');
    if (current >= 0) links[current].setAttribute('aria-current','location');
    active = current;
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function go(id, instant = false) {
    const target = sections.find(section => section.id === id);
    if (!target) return;
    target.querySelector('h2').focus({preventScroll:true});
    target.scrollIntoView({behavior:instant || reducedMotion.matches ? 'instant' : 'smooth'});
  }
  article.addEventListener('click', event => {
    const link = event.target.closest('[data-chapter]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(link.dataset.chapter);
  }, {signal});
  window.addEventListener('scroll',schedule,{signal,passive:true});
  window.addEventListener('resize',schedule,{signal});
  const resize = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
  resize?.observe(article);
  signal.addEventListener('abort',()=>{
    cancelAnimationFrame(frame);
    resize?.disconnect();
  });
  const chapter = new URLSearchParams(location.hash.split('?')[1]).get('capitulo');
  frame = requestAnimationFrame(() => {
    if (chapter) go(chapter,true);
    update();
  });
}
