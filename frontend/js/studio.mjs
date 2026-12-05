import { products, byId, available, sizes, money, catalogSegments, productTypes, filterProducts, normalizeSearch } from './catalog.mjs';
import { escape } from './views.mjs';
import { characters, posesFor, resolveFrames, presets, normalizeLook, readLooks, writeLooks } from './studio-data.mjs';
import { sneakers, sneakerById, sneakerThumbnail } from './studio-sneakers.mjs';

const catalogLink = product => '#/produto/' + product.id;
const stockLabel = product => product.demo ? 'Demonstrativa' : available(product) ? 'Em estoque' : 'Esgotada';
const $ = (root, selector) => root.querySelector(selector);
const artDescription = (character, pose) => characters[character] + ' · ' + posesFor(character).find(item=>item.key===pose).label;
const option = (key, label, selected) => `<option value="${key}"${key===selected?' selected':''}>${label}</option>`;
const statusText = (shirt, frames) => shirt ? frames.every(frame=>frame.fitted)
  ? 'Arte compatível com a seleção atual.'
  : `Sem arte de ${shirt.name} para ${frames.filter(frame=>!frame.fitted).map(frame=>frame.name).join(' e ')} nesta pose. A peça fica na composição, separada da prévia.`
  : 'Visual original da ficha oficial.';

export function studioPage() {
  return `<section class="wrap section fitting-studio" data-fitting-studio>
    <header class="studio-intro">
      <p class="kicker">UNIVERSO LS — STYLE STUDIO.</p><h1>ESCOLHA. COMBINE. REPRESENTE.</h1>
      <p>Combine peças, explore diferentes estilos e monte seu próprio look com os modelos da Los Santoz.</p>
      <p class="fitting-tagline">Seu estilo. Suas escolhas.</p>
    </header>
    <div class="fitting-grid">
      <section class="fitting-preview" aria-labelledby="fitting-preview-title">
        <h2 id="fitting-preview-title" tabindex="-1">Prévia do look</h2>
        <div class="fitting-stage" data-studio-stage></div>
        <div class="fitting-model-controls" data-studio-model></div>
        <p class="muted" data-studio-compatibility role="status"></p>
      </section>
      <div class="fitting-wardrobe">
      <section class="fitting-controls" aria-labelledby="fitting-controls-title"><h2 id="fitting-controls-title">Guarda-roupa</h2><div data-studio-controls></div></section>
      <section class="fitting-summary" aria-labelledby="fitting-summary-title"><h2 id="fitting-summary-title">SEU LOOK.</h2><div data-studio-summary></div>
        <p class="fitting-status" data-studio-status role="status"></p></section>
      </div>
    </div>
    <details class="fitting-saved secondary-panel">
      <summary><strong>MEUS LOOKS.</strong> <span data-studio-saved-count></span></summary>
      <div class="secondary-panel-content"><p class="muted">Os looks ficam salvos neste navegador.</p><div data-studio-saved></div></div>
    </details>
    <section class="fitting-inspirations" aria-labelledby="fitting-inspirations-title">
      <h2 id="fitting-inspirations-title">EXPERIMENTE NOVAS COMBINAÇÕES.</h2>
      <div class="studio-filters">${['minimal','vintage','dark','original'].map(id=>`<button class="button" type="button" data-studio-preset="${id}" aria-pressed="false">${presets[id].label}</button>`).join('')}</div>
      <p class="muted fitting-preset-note" data-studio-preset-note></p>
    </section>
  </section>`;
}

function modelControls(look) {
  const models=Object.keys(characters).filter(id=>id!=='ambos' || look.character==='ambos');
  const options=posesFor(look.character);
  return `<div><label for="fitting-character">Modelo</label><select id="fitting-character">${models.map(id=>option(id,characters[id],look.character)).join('')}</select></div>
    <div><label for="fitting-pose">Pose</label><select id="fitting-pose">${options.map(({key,label})=>option(key,label+(look.clothes.camiseta && !resolveFrames(look.character,key,look.clothes).every(frame=>frame.fitted)?' · sem arte da peça':''),look.pose)).join('')}</select></div>
    `;
}

function controls(filter, segment, type, color, q, fit) {
  const shoes=type==='tenis';
  return `<div class="fitting-wardrobe-heading">
    <div class="fitting-search"><label for="fitting-search">Pesquisar peças</label><input type="search" id="fitting-search" value="${escape(q)}" placeholder="Nome, cor ou estilo"></div>
    <div><label for="fitting-type">Tipo</label><select id="fitting-type">${option('','Todos',type)}${[...Object.entries(productTypes),['tenis','Tênis']].map(([id,label])=>option(id,label,type)).join('')}</select></div>
    ${shoes?'':`<div><label for="fitting-segment">Segmento</label><select id="fitting-segment">${option('','Todos',segment)}${catalogSegments().map(([id,item])=>option(id,item.name,segment)).join('')}</select></div>`}
    <div><label for="fitting-color">Cor</label><select id="fitting-color">${option('','Todas',color)}${[...new Set((shoes?sneakers:products).map(product=>product.color))].map(value=>option(value,value,color)).join('')}</select></div>
    ${shoes?'':`<div><label for="fitting-fit">Modelagem</label><select id="fitting-fit">${option('','Todas',fit)}${[...new Set(products.map(product=>product.fit))].map(value=>option(value,value,fit)).join('')}</select></div>`}
    ${shoes?'':`<div><label for="fitting-filter">Disponibilidade</label><select id="fitting-filter">${option('all','Todas',filter)}${option('available','Em estoque',filter)}</select></div>`}</div>
    <div data-studio-list></div>`;
}
function wardrobeItems(look, visible, shoes, displayed) {
  return visible.length || shoes.length ? `<div class="fitting-shirts" tabindex="0" role="region" aria-label="Peças do guarda-roupa">
      ${visible.map(product=>`<button class="fitting-shirt" type="button" data-shirt="${product.id}" aria-pressed="${look.clothes.camiseta===product.id}">
        <img src="${product.image}" width="720" height="480" alt="" loading="lazy"><span>${product.name}</span><small>${stockLabel(product)}</small>
        ${look.clothes.camiseta===product.id ? `<small class="fitting-selected-label">${displayed?.frames.every(frame=>frame.fitted)?'Equipado':'Na composição'}</small>` : ''}
      </button>`).join('')}
      ${shoes.map(shoe=>`<button class="fitting-shirt" type="button" data-sneaker="${shoe.id}" aria-pressed="${look.clothes.tenis===shoe.id}">
        ${sneakerThumbnail(shoe)}<span>${shoe.name}</span><small>Demonstrativo · ${shoe.color}</small>
        ${look.clothes.tenis===shoe.id ? `<small data-sneaker-badge>${displayed?.frames.every(frame=>frame.shoeFitted)?'Equipado':'Na composição'}</small>` : ''}
      </button>`).join('')}
    </div>` : '<p class="muted fitting-empty" role="status">Nenhuma peça corresponde aos filtros.</p>';
}

function stage(frames, label) {
  return `<figure class="fitting-figure" aria-label="${label}">
    ${frames.map(frame=>`<div class="fitting-frame" style="--pose-width:${frame.width};--pose-height:${frame.height}">
      ${frame.sources.map((path,index)=>`<img src="${path}" width="${frame.width}" height="${frame.height}" alt="${index?'':frame.name}" decoding="async">`).join('')}
    </div>`).join('')}
  </figure>`;
}

function summary(shirt, shoe, editing, size, label) {
  return `<p class="muted fitting-summary-model">${label}</p>${shirt ? `<div class="fitting-item"><img src="${shirt.image}" width="720" height="480" alt="">
      <div><a class="text-link" href="${catalogLink(shirt)}">${shirt.name}</a><p>${shirt.demo ? 'Demonstrativa · Preço e estoque a confirmar' : money(shirt.price)+' · '+stockLabel(shirt)}</p></div></div>`
    : '<p class="muted">Roupa superior original.</p>'}
    ${shirt?'<button type="button" class="text-link fitting-reset" data-studio-remove="camiseta">Remover roupa superior</button>':''}
    <div class="fitting-summary-shoe"><strong>Tênis</strong><p>${shoe?shoe.name+' · Demonstrativo':'Calçado original'}</p>
    ${shoe?'<button type="button" class="text-link fitting-reset" data-studio-remove="tenis">Restaurar calçado</button>':''}</div>
    <p class="muted fitting-original-note">Composição artística, sem previsão de tamanho ou caimento. As peças inferiores, os tênis e os acessórios da ficha são referências visuais.</p>
    ${shirt && available(shirt) ? `<div class="fitting-total"><span>Total das peças em estoque</span><strong>${money(shirt.price)}</strong></div>` : ''}
    ${shirt && available(shirt) ? `<form class="fitting-cart" data-studio-cart="${shirt.id}">
      <label for="fitting-size">Tamanho</label><select id="fitting-size" name="size" required>${option('','Selecione',size)}${sizes.filter(item=>shirt.stock[item]).map(item=>option(item,item,size)).join('')}</select>
      <button class="button">Adicionar ao carrinho</button></form>` : ''}
    <form class="fitting-save" data-studio-save>
      <label for="fitting-name">Nome do look</label><input id="fitting-name" name="name" required maxlength="48" placeholder="Ex.: Meu look LS">
      <button class="button button-primary">${editing?'Atualizar look':'Salvar meu look'}</button>
      ${editing ? '<button class="button" type="button" data-studio-new>Novo look</button>' : ''}
    </form>
    <div class="fitting-secondary-actions">
      ${shirt || shoe ? '<button class="text-link fitting-reset" type="button" data-studio-reset="summary">Restaurar visual</button>' : ''}
      <a class="text-link" href="${shirt ? catalogLink(shirt) : '#/catalogo'}">Ver produtos</a>
      <button type="button" class="text-link fitting-reset" data-studio-download disabled>Baixar meu look</button>
    </div>`;
}

function savedRows(rows) {
  return rows.length ? `<ul>${rows.map(row=>`<li data-look-row="${escape(row.id)}"><div><strong>${escape(row.name)}</strong><small>${[artDescription(row.character,row.pose),byId(row.clothes.camiseta)?.name,sneakerById(row.clothes.tenis)?.name].filter(Boolean).join(' · ')}</small></div>
    <div class="studio-actions"><button type="button" class="button" data-look-action="restore">Restaurar</button><button type="button" class="button" data-look-action="edit">Editar ou renomear</button><button type="button" class="button" data-look-action="download">Baixar PNG</button><button type="button" class="button" data-look-action="delete">Excluir</button></div></li>`).join('')}</ul>`
    : '<p class="muted">Você ainda não tem looks salvos.</p>';
}

async function exportLook(name, frames, label, shirt) {
  const load = async src => { const image = new Image(); image.src=src; await image.decode(); return image; };
  const [wall, logo, ...frameImages] = await Promise.all([
    load('./assets/store/parede-fosca.jpg'), load('./assets/brand/ls-multimarcas-monochrome.webp'),
    ...frames.map(frame=>Promise.all(frame.sources.map(load))), ...(shirt ? [load(shirt.image)] : []),
  ]);
  const canvas=document.createElement('canvas');
  canvas.width=1080; canvas.height=1350;
  const ctx=canvas.getContext('2d');
  function contain(image,x,y,w,h) {
    const scale=Math.min(w/image.width,h/image.height);
    const dw=image.width*scale,dh=image.height*scale;
    ctx.drawImage(image,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
  }
  function text(value,x,y,font,max) {
    ctx.fillStyle='#e5e1d8';ctx.font=font;ctx.fillText(value,x,y,max);
  }
  const scale=Math.max(canvas.width/wall.width,canvas.height/wall.height);
  ctx.drawImage(wall,(canvas.width-wall.width*scale)/2,(canvas.height-wall.height*scale)/2,wall.width*scale,wall.height*scale);
  ctx.fillStyle='rgba(10,10,10,.32)';ctx.fillRect(0,0,1080,1350);
  contain(logo,776,46,225,155);
  text('LS STUDIO.',72,112,'bold 53px sans-serif',650);
  text(name,72,185,'bold 42px sans-serif',650);
  text(label,72,237,'27px sans-serif',880);
  const viewWidth=frames.length===1?570:465;
  for (const [index, images] of frameImages.slice(0,frames.length).entries()) {
    const x=frames.length===1?(1080-viewWidth)/2:75+index*viewWidth;
    for (const image of images) contain(image,x,270,viewWidth,shirt?670:846);
  }
  if (shirt) {
    contain(frameImages.at(-1),72,960,230,220);
    text(shirt.name,330,1030,'bold 38px sans-serif',660);
    text(frames.every(frame=>frame.fitted)?'Peça da composição':'Peça de referência • fora da prévia',330,1084,'24px sans-serif',660);
  }
  ctx.fillStyle='#b51c24';ctx.fillRect(72,1225,150,4);
  text('LOS SANTOZ — PARA ALÉM DAS RUAS.',72,1289,'bold 29px sans-serif',936);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if (!blob) throw new Error('Não foi possível gerar a imagem.');
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.download='los-santoz-' + (name.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'look') + '.png';
  link.href=url;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30_000);
}

export function mountStudio(root, params) {
  if (!root) return;
  const controller=new AbortController();
  const {signal}=controller;
  let preset=Object.hasOwn(presets,params.get('estilo'))?params.get('estilo'):'';
  let look=normalizeLook({character:params.get('modelo'),clothes:{camiseta:params.get('produto') || presets[preset]?.shirt}});
  if(params.has('produto')) preset='';
  let filter='all', segment='', type='', color='', q='', fit='', size='', name='', editing=null, renderId=0;
  let displayed = null;
  let lastValid = null;
  const feedback=$(root,'[data-studio-status]');
  function status(message) {
    feedback.textContent=message;
  }
  function updateWardrobe() {
    const list=$(root,'[data-studio-list]');
    const priorScroll=list.querySelector('.fitting-shirts')?.scrollTop ?? 0;
    const tops=type==='tenis'?[]:filterProducts({q,segment,type,color,fit,availability:filter==='available'?'ready':''});
    const showShoes=type==='tenis'||(!type&&!segment&&!fit&&filter==='all');
    const shoes=showShoes?sneakers.filter(shoe=>(!color||shoe.color===color)&&normalizeSearch(shoe.name+' '+shoe.color+' tenis').includes(normalizeSearch(q))):[];
    list.innerHTML=wardrobeItems(look,tops,shoes,displayed);
    const shirts=list.querySelector('.fitting-shirts');
    if(shirts)shirts.scrollTop=priorScroll;
  }
  $(root,'[data-studio-controls]').innerHTML=controls(filter,segment,type,color,q,fit);
  function render(focusSelector) {
    const version=++renderId;
    const requestedLook=normalizeLook(look);
    displayed=null;
    const shirt=byId(look.clothes.camiseta);
    const shoe=sneakerById(look.clothes.tenis);
    const frames=resolveFrames(look.character,look.pose,look.clothes);
    $(root,'[data-studio-model]').innerHTML=modelControls(look);
    updateWardrobe();
    const preview=$(root,'[data-studio-stage]');
    const label=artDescription(look.character,look.pose);
    const fitted=Boolean(shirt && frames.every(frame=>frame.fitted));
    const next = document.createElement('div');
    next.innerHTML=stage(frames,label);
    if (!preview.firstElementChild) preview.innerHTML=stage(resolveFrames(look.character,look.pose,{}),label);
    const compatibility=fitted?'Aplicando a prévia da peça…':statusText(shirt,frames);
    if($(root,'[data-studio-compatibility]').textContent!==compatibility) $(root,'[data-studio-compatibility]').textContent=compatibility;
    $(root,'[data-studio-summary]').innerHTML=summary(shirt,shoe,editing,size,label);
    $(root,'#fitting-name').value=name;
    const rows=readLooks();
    $(root,'[data-studio-saved]').innerHTML=savedRows(rows);
    $(root,'[data-studio-saved-count]').textContent=rows.length ? '('+rows.length+')' : '';
    for(const button of root.querySelectorAll('[data-studio-preset]')) {
      button.setAttribute('aria-pressed',String(button.dataset.studioPreset===preset));
    }
    $(root,'[data-studio-preset-note]').textContent=preset ? presets[preset].look : '';
    if(focusSelector) ($(root,focusSelector) || $(root,'#fitting-name')).focus({preventScroll:true});
    Promise.all([...next.querySelectorAll('img')].map(image=>image.decode())).then(()=>{
      if(signal.aborted || version!==renderId)return;
      preview.replaceChildren(next.firstElementChild);
      displayed={frames,label,shirt,look:requestedLook};
      lastValid=displayed;
      $(root,'[data-studio-download]').disabled=false;
      const shoeFitted=shoe && frames.every(frame=>frame.shoeFitted);
      $(root,'[data-studio-compatibility]').textContent=[
        shirt||!shoe?statusText(shirt,frames):'',
        shoe?(shoeFitted?shoe.name+' aplicado.':shoe.name+' sem arte para este modelo e pose. A prévia mantém o calçado original.'):'',
      ].filter(Boolean).join(' ');
      const badge=$(root,'.fitting-selected-label');
      if(fitted && badge)badge.textContent='Equipado';
      const shoeBadge=$(root,'[data-sneaker-badge]');
      if(shoeFitted && shoeBadge)shoeBadge.textContent='Equipado';
    }).catch(()=>{
      if(signal.aborted || version!==renderId)return;
      if(lastValid) {
        look=lastValid.look;
        displayed=lastValid;
        $(root,'[data-studio-model]').innerHTML=modelControls(look);
        $(root,'[data-studio-summary]').innerHTML=summary(lastValid.shirt,sneakerById(look.clothes.tenis),editing,size,lastValid.label);
        $(root,'#fitting-name').value=name;
        $(root,'[data-studio-download]').disabled=false;
        updateWardrobe();
      }
      $(root,'[data-studio-compatibility]').textContent='A arte não carregou. A última prévia continua visível.';
    });
  }
  root.addEventListener('input',event=>{
    if(event.target.id==='fitting-name') name=event.target.value;
    if(event.target.id==='fitting-search') { q=event.target.value; updateWardrobe(); }
  },{signal});
  root.addEventListener('change',event=>{
    const {id,value}=event.target;
    if (id==='fitting-size') { size=value;return; }
    if (id==='fitting-character') look=normalizeLook({...look,character:value});
    else if (id==='fitting-pose') look.pose=value;
    else {
      if (id==='fitting-filter') filter=value;
      else if (id==='fitting-segment') segment=value;
      else if (id==='fitting-type') {
        if(type==='tenis'||value==='tenis') color='';
        type=value;
        $(root,'[data-studio-controls]').innerHTML=controls(filter,segment,type,color,q,fit);
        $(root,'#fitting-type').focus();
      }
      else if (id==='fitting-color') color=value;
      else if (id==='fitting-fit') fit=value;
      else return;
      updateWardrobe();
      return;
    }
    render('#'+id);
  },{signal});
  root.addEventListener('submit',event=>{
    if (!event.target.matches('[data-studio-save]')) return;
    event.preventDefault();
    const nextName=name.trim();
    if (!nextName) { status('Informe um nome para salvar o look.');$(root,'#fitting-name').focus();return; }
    const rows=readLooks();
    const id=editing ?? crypto.randomUUID();
    const index=rows.findIndex(row=>row.id===id);
    const entry={id,name:nextName,createdAt:index<0 ? new Date().toISOString() : rows[index].createdAt,...look};
    if(index>=0)rows[index]=entry;else rows.push(entry);
    if(!writeLooks(rows)){status('O navegador não permitiu salvar este look.');return;}
    editing=id;name=nextName;render('[data-studio-save] .button-primary');status('Look salvo neste navegador.');
  },{signal});
  root.addEventListener('click',async event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-shirt')){
      const clothes={...look.clothes,camiseta:button.dataset.shirt};
      const nextFrames=resolveFrames(look.character,look.pose,clothes);
      if(displayed?.frames.every(frame=>frame.fitted) && !nextFrames.every(frame=>frame.fitted)) {
        $(root,'[data-studio-compatibility]').textContent=statusText(byId(clothes.camiseta),nextFrames).replace(' A peça fica na composição, separada da prévia.','')+' A composição atual foi mantida.';
        return;
      }
      look=normalizeLook({...look,clothes});
      preset='';size='';
      render('[data-shirt="'+button.dataset.shirt+'"]');
    } else if(button.hasAttribute('data-sneaker')) {
      look=normalizeLook({...look,clothes:{...look.clothes,tenis:button.dataset.sneaker}});
      preset='';
      render('[data-sneaker="'+button.dataset.sneaker+'"]');
    } else if(button.hasAttribute('data-studio-remove')) {
      look=normalizeLook({...look,clothes:{...look.clothes,[button.dataset.studioRemove]:''}});
      preset='';
      render('#fitting-name');
    } else if(button.hasAttribute('data-studio-reset')) {
      look=normalizeLook({...look,pose:'frente',clothes:{}});
      preset='';size='';
      render('#fitting-character');
    } else if(button.dataset.studioPreset) {
      preset=button.dataset.studioPreset;
      look=normalizeLook({...look,pose:'frente',clothes:preset==='original'?{}:{...look.clothes,camiseta:presets[preset].shirt}});
      size='';
      render('#fitting-preview-title');
      $(root,'#fitting-preview-title').scrollIntoView({block:'start'});
      status(presets[preset].label+' aplicada à composição.');
    } else if(button.hasAttribute('data-studio-new')) {
      editing=null;name='';render('#fitting-name');status('Nova combinação pronta para salvar.');
    } else if(button.dataset.lookAction) {
      const rows=readLooks();
      const saved=rows.find(row=>row.id===button.closest('[data-look-row]').dataset.lookRow);
      if(!saved)return;
      if(button.dataset.lookAction==='download'){
        button.disabled=true;
        try {
          await exportLook(saved.name,resolveFrames(saved.character,saved.pose,saved.clothes),artDescription(saved.character,saved.pose),byId(saved.clothes.camiseta));
          status('Imagem preparada para download.');
        } catch { status('Não foi possível exportar este look.'); }
        finally { button.disabled=false; }
        return;
      }
      if(button.dataset.lookAction==='delete'){
        if(!writeLooks(rows.filter(row=>row.id!==saved.id))){status('O navegador não permitiu excluir este look.');return;}
        if(editing===saved.id){editing=null;name='';}
        render('[data-look-action="restore"]');status('Look excluído.');return;
      }
      look=normalizeLook(saved);preset='';size='';name=saved.name;
      editing=button.dataset.lookAction==='edit'?saved.id:null;
      render(editing?'#fitting-name':'#fitting-character');
      $(root,editing?'#fitting-name':'#fitting-character').scrollIntoView({block:'nearest'});
      status(editing?'Edite a composição ou o nome e atualize o look.':'Composição restaurada.');
    } else if(button.hasAttribute('data-studio-download')) {
      if(!displayed)return;
      const {frames,label,shirt}=displayed;
      button.disabled=true;feedback.textContent='Preparando imagem…';
      try {
        await exportLook(name.trim() || 'Meu look LS', frames, label, shirt);
        if(!signal.aborted)status('Imagem preparada para download.');
      } catch { if(!signal.aborted)status('Não foi possível exportar a imagem. Tente novamente.'); }
      finally { button.disabled=false; }
    }
  },{signal});
  render();
  return ()=>controller.abort();
}
