import { available, byId } from './catalog.mjs';
import { styles, styleIds, questions, scoreStyles, topics, articles, art as archive, wallpapers } from './explore-data.mjs';
import { people, studioLink, presets } from './studio-data.mjs';

const image = (path, alt = '') => `<img src="./assets/${path}" alt="${alt}" loading="lazy" decoding="async">`;
const officialPoses = Object.fromEntries(Object.entries(people).map(([id,person])=>[
  id,person.poses.map(pose=>[pose.label,pose.path.replace('./assets/',''),person.name+' · '+pose.label]),
]));
const art = [['personagens','Jeje e Vittor no mural','store/jeje-vtt.png'],
  ...Object.values(officialPoses).flatMap(group=>group.map(([,path,description])=>['personagens',description,path])),
  ...archive.filter(([category])=>category!=='personagens')];
const styleStore = 'los-santoz-style-v1';
const route = id => '#/magazine/' + id;
const listProducts = (ids, onlyAvailable = false) => [...new Set(ids)].map(byId).filter(product => product && (!onlyAvailable || available(product)));
const intro = (label, title, description) => `<header class="studio-intro"><p class="kicker">${label}</p><h1>${title}</h1><p>${description}</p></header>`;
const link = (href,label,primary = false) => `<a class="button${primary ? ' button-primary' : ''}" href="${href}">${label}</a>`;
const filters = (entries, label) => `<div class="studio-filters" aria-label="${label}">${entries.map(([id,name],i)=>`<button type="button" class="button" data-studio-filter="${id}" aria-pressed="${i === 0}">${name}</button>`).join('')}</div>`;
const time = article => Math.max(1, Math.ceil([article.intro,...article.sections.flat()].join(' ').split(/\s+/).length / 200));
const articleCard = article => `<article class="studio-article-card" data-reveal><a href="${route(article.id)}">${image(article.image)}<p class="kicker">${article.tags[0]} · ${time(article)} min</p><h2>${article.title}</h2></a></article>`;
const galleryShell = '<dialog class="studio-lightbox" aria-labelledby="lightbox-title"><div class="studio-lightbox-head"><h2 id="lightbox-title"></h2><button class="button" type="button" data-gallery-close aria-label="Fechar ampliação">Fechar</button></div><img alt=""><div class="studio-actions"><button class="button" type="button" data-gallery-step="-1">Anterior</button><span data-gallery-count></span><button class="button" type="button" data-gallery-step="1">Próxima</button></div></dialog>';

const homeLink = (href,label) => `<a class="text-link home-editorial-link" href="${href}">${label} <span aria-hidden="true">→</span></a>`;
export const exploreHome = () => `<section class="wrap home-editorial" aria-labelledby="home-editorial-title">
  <header data-reveal><h2 id="home-editorial-title">PARA ALÉM DAS ROUPAS.</h2><p>Explore novas referências, descubra estilos e encontre outras formas de expressar sua identidade.</p></header>
  <div class="home-editorial-primary">
    <article data-reveal>
      <div class="home-editorial-media home-editorial-magazine">${image('store/campanha.jpg','Camiseta estampada em uma pista de skate')}</div>
      <h3>LS MAGAZINE.</h3><p class="home-editorial-lead">Cultura que se veste.</p>
      <p>Explore moda, arte, cultura urbana e diferentes estilos.</p>
      ${homeLink('#/magazine','EXPLORAR MAGAZINE.')}
    </article>
    <article data-reveal>
      <div class="home-editorial-media home-editorial-models">
        ${Object.entries(people).map(([id,person])=>{const pose=person.poses[0];return `<a href="${studioLink({modelo:id})}" aria-label="Montar um look com ${person.name}"><img src="${pose.path}" alt="" width="${pose.width}" height="${pose.height}" loading="lazy" decoding="async"><span>${person.name}</span></a>`;}).join('')}
      </div>
      <h3>UNIVERSO LS.</h3><p class="home-editorial-lead">Sua identidade. Suas escolhas.</p>
      <p>Combine peças, experimente diferentes estilos e crie seu próprio look.</p>
      ${homeLink(studioLink(),'CRIAR MEU LOOK.')}
    </article>
  </div>
  <div class="home-editorial-secondary">
    <article data-reveal><h3>ENCONTRE SUA INSPIRAÇÃO.</h3><p>Explore combinações e descubra novas referências de estilo.</p>${homeLink('#/lookbook','VER LOOKBOOK.')}</article>
    <article data-reveal><h3>QUAL É O SEU ESTILO?</h3><p>Descubra referências que combinam com suas preferências.</p>${homeLink('#/style-finder','DESCOBRIR MEU ESTILO.')}</article>
  </div>
</section>`;

export function lookbookPage(grid, initial) {
  const selected = Object.hasOwn(styles,initial) ? initial : 'all';
  return `<section class="wrap section studio" data-studio="lookbook">
  ${intro('LS LOOKBOOK.','VISTA SUA IDENTIDADE.','O estilo não precisa seguir regras. Explore novas combinações, encontre referências e construa sua própria identidade.')}
  ${filters([['all','Todos'],...styleIds.map(id=>[id,styles[id].name])],'Filtrar o Lookbook por estilo')}
  <div class="lookbook-list">${styleIds.map(id=>{ const style=styles[id]; return `<article class="lookbook-entry" data-style="${id}" ${selected !== 'all' && selected !== id ? 'hidden' : ''}>
  <button class="studio-art-button" type="button" data-gallery="looks" data-index="${styleIds.indexOf(id)}" aria-label="Ampliar ${style.name}">${image(style.image)}</button>
  <div><h2>${style.name}</h2><p>${style.summary} ${style.traits}</p><p>${style.looks}</p><p class="muted">Composição de referência. A seleção abaixo reúne as camisetas do catálogo.</p>
  ${id === 'dark' ? `<details><summary>Jeje e Vittor como referência visual</summary>${image('store/jeje-vtt.png','Jeje e Vittor em uma composição urbana')}</details>` : ''}
  <details><summary>Ver camisetas relacionadas</summary>${grid(listProducts(style.ids))}</details>
  ${presets[id].shirt ? `<a class="text-link" href="${studioLink({estilo:id})}">Montar esta inspiração no Universo LS</a>` : ''}</div></article>`;}).join('')}</div>
  ${galleryShell}</section>`;
}

export const finderPage = () => `<section class="wrap section studio" data-studio="finder">
  ${intro('LS STYLE FINDER.','QUAL É O SEU ESTILO?','Não existe uma única maneira de vestir a cultura. Descubra quais referências combinam com suas preferências.')}
  <div id="finder-area"><div class="studio-actions"><button class="button button-primary" type="button" data-finder="start">DESCOBRIR MEU ESTILO.</button></div></div>
</section>`;

export const magazinePage = () => `<section class="wrap section studio" data-studio="magazine">
  ${intro('LS MAGAZINE.','PARA ALÉM DAS ROUPAS.','Moda, arte, expressão e identidade. Um espaço para conhecer a cultura que inspira aquilo que vestimos.')}
  <label class="studio-search">Pesquisar artigos <input type="search" data-magazine-query placeholder="Título, tema ou palavra-chave"></label>
  ${filters([['all','Todas as categorias'],...topics.map(topic=>[topic,topic])],'Categorias da Magazine')}
  <p class="muted" data-magazine-count role="status"></p><div class="studio-editorial-grid" data-magazine-list>${articles.map(articleCard).join('')}</div>
  <p data-magazine-empty hidden>Nenhum artigo corresponde à busca.</p>
</section>`;

export function articlePage(id, grid) {
  const article = articles.find(item=>item.id===id);
  if (!article) return '';
  const related = articles.filter(item=>item.id!==id && item.tags.some(tag=>article.tags.includes(tag))).slice(0,2);
  const pieces = listProducts(article.products ?? []).filter(product=>available(product) || product.demo);
  return `<article class="wrap section studio magazine-article" data-studio="article">
  <progress max="100" value="0" aria-label="Progresso de leitura"></progress>
  <a href="#/magazine" class="text-link">Voltar à Magazine</a>
  ${intro(article.tags.join(' · ')+' · '+time(article)+' min',article.title,article.intro)}
  ${image(article.image)}
  <div class="magazine-copy">${article.sections.map(([heading,copy])=>`<section data-reveal><h2>${heading}</h2><p>${copy}</p></section>`).join('')}
  ${article.source ? `<p class="magazine-source"><a class="text-link" href="${article.source[0]}">${article.source[1]}</a></p>` : ''}
  </div>
  <div class="studio-actions"><button class="button" type="button" data-share>Compartilhar artigo</button><p data-share-status role="status"></p></div>
  ${pieces.length || article.call ? `<section class="magazine-discovery" aria-labelledby="magazine-discovery-title"><h2 id="magazine-discovery-title">${pieces.length?'Peças relacionadas':'Continue explorando'}</h2>
    ${pieces.length ? grid(pieces) : ''}
    ${article.call ? `<a class="text-link" href="${article.call[0]}">${article.call[1]}</a>` : ''}
  </section>` : ''}
  <section class="studio-block"><h2>Continue a leitura</h2><div class="studio-editorial-grid studio-home-articles">${related.map(articleCard).join('')}</div></section></article>`;
}

export const creativeArchive = () => `<details class="wrap creative-archive" data-studio="universe">
  <summary><strong>ARQUIVO CRIATIVO LS.</strong><span>Explore as artes, ilustrações e elementos visuais da Los Santoz.</span></summary>
  <div class="creative-archive-content">
  ${filters([['all','Todas'],['personagens','Personagens'],['grafite','Grafite'],['marca','Marca']],'Filtrar as artes')}
  <div class="studio-art-grid">${art.map(([category,name,path],i)=>`<figure data-art-category="${category}"><button class="studio-art-button" type="button" data-gallery="art" data-index="${i}" aria-label="Ampliar ${name}">${image(path)}</button><figcaption>${name}</figcaption></figure>`).join('')}</div>
  <section class="archive-wallpapers"><h2>Wallpapers</h2>
  <div class="studio-wallpapers">${wallpapers.map(([category,name,resolution,path,preview],i)=>`<article><p class="kicker">${category}</p>${image(preview)}<h3>${name}</h3><p>${resolution}</p><div class="studio-actions"><button class="button" type="button" data-gallery="wallpapers" data-index="${i}">Visualizar</button><a class="button" href="./assets/${path}" download>Baixar</a></div></article>`).join('')}</div></section>
${galleryShell}</div></details>`;

function readStyles() {
  try {
    const saved = JSON.parse(localStorage.getItem(styleStore));
    return Array.isArray(saved) ? [...new Set(saved.filter(id=>Object.hasOwn(styles,id)))] : [];
  } catch { return []; }
}
function persistStyles(ids) {
  try { if (ids.length) localStorage.setItem(styleStore,JSON.stringify(ids)); else localStorage.removeItem(styleStore); } catch {}
}
function mountFinder(area, grid, signal) {
  let step=0, answers=[], saved=readStyles();
  const focus = () => area.querySelector('[tabindex="-1"]')?.focus();
  const renderStart = () => {
    area.innerHTML=`<div class="studio-actions"><button class="button button-primary" type="button" data-finder="start">DESCOBRIR MEU ESTILO.</button>
      ${saved.length ? '<button class="button" type="button" data-finder="saved">Ver último resultado</button><button class="button" type="button" data-finder="clear">Apagar preferência</button>' : ''}</div><p role="status"></p>`;
  };
  const renderQuestion = () => {
    const [question, options]=questions[step];
    area.innerHTML=`<form class="finder-form"><p class="kicker">Pergunta ${step+1} de ${questions.length}</p><progress value="${step+1}" max="${questions.length}" aria-label="Progresso do questionário"></progress>
    <fieldset><legend tabindex="-1">${question}</legend><div class="finder-options">${options.map((option,index)=>`<label><input type="radio" name="style" value="${styleIds[index]}" required ${answers[step]===styleIds[index]?'checked':''}><span>${step===0 ? image(styles[styleIds[index]].image) : ''}${option}</span></label>`).join('')}</div></fieldset>
    <div class="studio-actions"><button class="button" type="button" data-finder="back" ${!step?'disabled':''}>Voltar</button><button class="button button-primary">${step===questions.length-1?'Ver resultado':'Avançar'}</button><button class="button" type="button" data-finder="restart">Reiniciar</button></div></form>`;
    focus();
  };
  const result = ids => {
    area.innerHTML=`<section class="finder-result"><h2 tabindex="-1">${ids.map(id=>styles[id].name).join(' + ')}</h2><p>Seu resultado é uma sugestão de inspiração. Experimente as referências que fizerem sentido para você.</p>
      <div class="studio-editorial-grid studio-home-articles">${ids.map(id=>{const style=styles[id];return `<article>${image(style.image)}<h3>${style.name}</h3><p>${style.summary} ${style.traits}</p><p>${style.looks}</p><div class="studio-actions"><a class="text-link" href="#/lookbook?estilo=${id}">Ver no Lookbook</a><a class="text-link" href="${studioLink({estilo:id})}">Montar no LS Studio</a></div></article>`;}).join('')}</div>
      <h3 id="finder-picks" tabindex="-1">Camisetas disponíveis</h3>${grid(listProducts(ids.flatMap(id=>styles[id].ids),true))}
      <div class="studio-actions"><button class="button button-primary" type="button" data-finder="picks">Explorar meu estilo</button><button class="button" type="button" data-finder="restart">Refazer teste</button><button class="button" type="button" data-finder="clear">Apagar preferência</button></div></section>`;
    focus();
  };
  renderStart();
  area.addEventListener('click',event=>{
    const action=event.target.closest('[data-finder]')?.dataset.finder;
    if (action==='start'||action==='restart') { step=0; answers=[]; renderQuestion(); }
    if (action==='back'&&step) {
      const selection=area.querySelector('input:checked');
      if(selection) answers[step]=selection.value;
      step--; renderQuestion();
    }
    if(action==='saved') result(saved);
    if(action==='picks') area.querySelector('#finder-picks').focus();
    if(action==='clear'){saved=[];persistStyles([]);renderStart();area.querySelector('p').textContent='Preferência apagada.';area.querySelector('button').focus();}
  },{signal});
  area.addEventListener('submit',event=>{
    event.preventDefault();
    answers[step]=new FormData(event.target).get('style');
    if(++step<questions.length) renderQuestion(); else { saved=scoreStyles(answers);persistStyles(saved);result(saved); }
  },{signal});
}
function mountGallery(root, signal) {
  const dialog = root.querySelector('dialog');
  const collections = {
    looks: styleIds.map(id=>[styles[id].name,styles[id].image]),
    art: art.map(([,name,path])=>[name,path]),
    wallpapers: wallpapers.map(([,name,,path])=>[name,path]),
  };
  let index=0, items=[], trigger, swipe;
  function show(next) {
    index = (next + items.length) % items.length;
    const [name,path]=items[index];
    dialog.querySelector('h2').textContent=name;
    const photo=dialog.querySelector('img');
    photo.src='./assets/'+path; photo.alt=name;
    dialog.querySelector('[data-gallery-count]').textContent=`${index+1} / ${items.length}`;
    for(const button of dialog.querySelectorAll('[data-gallery-step]')) button.disabled=items.length<2;
  }
  root.addEventListener('click',event=>{
    const opener=event.target.closest('[data-gallery]');
    if (!opener) return;
    trigger=opener;
    const group=opener.dataset.gallery;
    const visible=[...root.querySelectorAll(`[data-gallery="${group}"]`)].filter(button=>!button.closest('[hidden]'));
    items=visible.map(button=>collections[group][Number(button.dataset.index)]);
    show(visible.indexOf(opener)); dialog.showModal();
    dialog.querySelector('[data-gallery-close]').focus();
  },{signal});
  dialog.addEventListener('click',event=>{
    if(event.target===dialog||event.target.closest('[data-gallery-close]')) dialog.close();
    const button=event.target.closest('[data-gallery-step]');
    if(button)show(index+Number(button.dataset.galleryStep));
  },{signal});
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1));}
  },{signal});
  dialog.addEventListener('touchstart',event=>{swipe=event.changedTouches[0].clientX;},{passive:true,signal});
  dialog.addEventListener('touchend',event=>{
    const delta=event.changedTouches[0].clientX-swipe;
    if(Math.abs(delta)>45)show(index+(delta<0?1:-1));
  },{passive:true,signal});
  dialog.addEventListener('close',()=>trigger?.focus(),{signal});
  signal.addEventListener('abort',()=>{if(dialog.open)dialog.close();});
}

export function mountExplorer(root, grid, params) {
  if(!root)return;
  const controller = new AbortController();
  const {signal}=controller;
  const mode=root.dataset.studio;
  let category='all';
  const press=(selector,attribute,value)=>root.querySelectorAll(selector).forEach(button=>button.setAttribute('aria-pressed',String(button.dataset[attribute]===value)));
  function applyFilter() {
    press('[data-studio-filter]','studioFilter',category);
    if(mode==='lookbook') root.querySelectorAll('[data-style]').forEach(item=>item.hidden=category!=='all'&&item.dataset.style!==category);
    if(mode==='universe') root.querySelectorAll('[data-art-category]').forEach(item=>item.hidden=category!=='all'&&item.dataset.artCategory!==category);
    if(mode==='magazine') {
      const normalize=value=>value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
      const query=normalize(root.querySelector('[data-magazine-query]').value.trim());
      const filtered=articles.filter(article=>(category==='all'||article.tags.includes(category))&&normalize([article.title,...article.tags,article.intro,...article.sections.flat()].join(' ')).includes(query));
      root.querySelector('[data-magazine-list]').innerHTML=filtered.map(articleCard).join('');
      root.querySelector('[data-magazine-count]').textContent=filtered.length+' '+(filtered.length===1?'artigo':'artigos');
      root.querySelector('[data-magazine-empty]').hidden=Boolean(filtered.length);
    }
  }
  if(mode==='finder') mountFinder(root.querySelector('#finder-area'),grid,signal);
  if(mode==='lookbook'||mode==='magazine'||mode==='universe') {
    if(mode==='lookbook'&&Object.hasOwn(styles,params.get('estilo'))) category=params.get('estilo');
    applyFilter();
    root.addEventListener('input',event=>{if(event.target.matches('[data-magazine-query]'))applyFilter();},{signal});
    root.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button)return;
      if(button.dataset.studioFilter){category=button.dataset.studioFilter;applyFilter();}
    },{signal});
  }
  if(root.querySelector('dialog'))mountGallery(root,signal);
  if(mode==='article'){
    const progress=root.querySelector('progress');
    const copy=root.querySelector('.magazine-copy');
    let frame=0;
    const update=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        const bounds=copy.getBoundingClientRect();
        progress.value=100*Math.max(0,Math.min(1,(innerHeight*.6-bounds.top)/Math.max(1,bounds.height)));
        frame=0;
      });
    };
    window.addEventListener('scroll',update,{signal,passive:true});
    window.addEventListener('resize',update,{signal});
    signal.addEventListener('abort',()=>cancelAnimationFrame(frame));
    update();
    root.querySelector('[data-share]').addEventListener('click',async()=>{
      const status=root.querySelector('[data-share-status]');
      const url=location.href;
      try {
        if(navigator.share && navigator.canShare?.({url})){await navigator.share({title:root.querySelector('h1').textContent,url});return;}
        await navigator.clipboard.writeText(url);
        status.textContent='Link copiado.';
      } catch (error) {
        if(error.name==='AbortError')return;
        status.textContent='Copie o endereço do artigo.';
        const field=document.createElement('input');field.readOnly=true;field.value=url;field.setAttribute('aria-label','Endereço do artigo');
        status.append(field);field.focus();field.select();
      }
    },{signal});
  }
  return ()=>controller.abort();
}
