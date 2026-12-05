import { brand, brandMark, titleLines } from './brand.mjs';
import { mountManifesto } from './about.mjs';
import { movingMessages } from './campaigns.mjs';
import { mountHeroDust } from './hero-dust.mjs';

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const slides = [
  ['Identidade da marca', titleLines(brand.arrival, true), 'Camisetas que carregam a rua na estampa.', 'Explorar camisetas', '#/catalogo', ['jeje-vtt.png']],
  ['Novidades', 'NOVO DROP.', 'Novas peças. A mesma essência urbana.', 'Ver novidades', '#/catalogo?availability=ready', ['subsolo.jpg', 'espinho.jpg']],
  ['Produtos em destaque', titleLines(['ESTAMPA COM', 'PRESENÇA.'], true), 'Peças que expressam identidade.', 'Explorar seleção', '#/catalogo', ['concreto.jpg', 'noturna.jpg']],
  ['Identidade streetwear', brand.secondary, 'Mais que uma camiseta. Uma forma de expressão.', 'Conheça a Los Santoz', '#/sobre', ['espinho-detalhe.jpg', 'subsolo-detalhe.jpg']],
];

export function carousel() {
  return `<section class="hero wrap" aria-label="Destaques da Los Santoz" aria-roledescription="carrossel">
    <canvas class="hero-dust" aria-hidden="true"></canvas>
    <h1 class="visually-hidden">Los Santoz</h1>
    <div class="slide-stage">
      ${slides.map(([label, title, description, action, href, images], i) => `
        <div class="slide" data-slide role="group" aria-roledescription="slide" aria-label="${i + 1} de ${slides.length} · ${label}" ${i ? 'inert aria-hidden="true"' : 'data-active'}>
          <div class="slide-copy">
            <p class="kicker${i === 0 ? ' slide-brand-label' : ''}">${i === 0 ? brandMark() : ''}${label}</p><h2>${title}</h2><p>${description}</p>
            <a class="button button-primary" href="${href}">${action}</a>
          </div>
          <div class="slide-art ${i ? 'slide-editorial' : 'slide-characters'}">
            ${images.map(file => `<img src="./assets/store/${file}" ${i ? 'alt="" loading="lazy"' : 'alt="Jeje e VTT, personagens oficiais da Los Santoz" width="1536" height="1024" fetchpriority="high"'}>`).join('')}
          </div>
        </div>`).join('')}
    </div>
    <div class="carousel-controls">
      <button type="button" data-step="-1" aria-label="Slide anterior">‹</button>
      ${slides.map(([label], i) => `<button type="button" class="slide-dot" data-go="${i}" aria-label="Mostrar ${label}" ${i ? '' : 'aria-current="true"'}><span></span></button>`).join('')}
      <button type="button" data-step="1" aria-label="Próximo slide">›</button>
      <button type="button" class="play-toggle" data-autoplay>Pausar</button>
      <span class="slide-progress" aria-hidden="true"><span></span></span>
    </div>
    <span class="visually-hidden" data-slide-status role="status"></span>
  </section>`;
}

const tickerPhrases = movingMessages.filter(message=>message.enabled).map(message=>message.text);
const tickerCopy = tickerPhrases.join('   ✦   ').toLocaleUpperCase('pt-BR');
export const ticker = () => tickerPhrases.length ? `<div class="ticker">
  <div class="ticker-window"><div class="ticker-track"><span>${tickerCopy}</span><span aria-hidden="true">${tickerCopy}</span><span aria-hidden="true">${tickerCopy}</span></div></div>
  <ul class="ticker-static" aria-label="Frases da Los Santoz">${tickerPhrases.map(phrase=>`<li>${phrase}</li>`).join('')}</ul>
  <button type="button" data-ticker-toggle aria-label="Pausar a faixa de texto">Pausar</button>
</div>` : '';

export function mountMotion(main) {
  const cleanup = new AbortController();
  const { signal } = cleanup;
  const manifesto = main.querySelector('.manifesto');
  if (manifesto) mountManifesto(manifesto, signal, reducedMotion);
  const hero = main.querySelector('.hero');
  const tickerButton = main.querySelector('[data-ticker-toggle]');
  const reveal = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
      if (!reducedMotion.matches) target.classList.add('revealed');
      reveal.unobserve(target);
    });
  }, { threshold: 0.12 }) : null;
  main.querySelectorAll('.section-head, .product-card, .story-inner, .support-topic, [data-reveal]').forEach(el => reveal?.observe(el));
  if (hero) {
    mountCarousel(hero, signal);
    mountHeroDust(hero, signal, reducedMotion);
  }
  if (tickerButton) {
    const toggleTicker = paused => {
      tickerButton.closest('.ticker').classList.toggle('ticker-paused', paused);
      tickerButton.textContent = paused ? 'Animar' : 'Pausar';
      tickerButton.setAttribute('aria-label', paused ? 'Animar a faixa de texto' : 'Pausar a faixa de texto');
    };
    tickerButton.addEventListener('click', () => toggleTicker(!tickerButton.closest('.ticker').classList.contains('ticker-paused')), { signal });
    reducedMotion.addEventListener('change', () => toggleTicker(reducedMotion.matches), { signal });
    toggleTicker(reducedMotion.matches);
  }
  return () => { cleanup.abort(); reveal?.disconnect(); };
}

function mountCarousel(hero, signal) {
  const panels = [...hero.querySelectorAll('[data-slide]')];
  const dots = [...hero.querySelectorAll('[data-go]')];
  const button = hero.querySelector('[data-autoplay]');
  const status = hero.querySelector('[data-slide-status]');
  const character = hero.querySelector('.slide-characters');
  const stage = hero.querySelector('.slide-stage');
  const progress = hero.querySelector('.slide-progress span');
  const controls = hero.querySelector('.carousel-controls');
  let index = 0;
  let enabled = !reducedMotion.matches;
  let hovering = false;
  let touching = false;
  let ticking;
  let gesture;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let animations = [];

  function syncPlayback() {
    button.textContent = enabled ? 'Pausar' : 'Retomar';
    button.setAttribute('aria-label', enabled ? 'Pausar carrossel' : 'Retomar carrossel');
    const focused = hero.contains(document.activeElement);
    if (enabled && !hovering && !touching && !focused && !document.hidden) ticking.play();
    else ticking.pause();
  }
  function restart() {
    ticking?.cancel();
    const easing = reducedMotion.matches ? 'steps(1, end)' : 'linear';
    ticking = progress.animate([{transform:'scaleX(0)'}, {transform:'scaleX(1)'}], {duration:6000, easing, fill:'both'});
    ticking.onfinish = () => select(index + 1, 1, false);
    syncPlayback();
  }
  function select(target, direction, manual = true) {
    const next = (target + panels.length) % panels.length;
    if (next === index) return;
    const previous = panels[index];
    const incoming = panels[next];
    if (previous.contains(document.activeElement)) controls.querySelector('[data-step="1"]').focus();
    previous.removeAttribute('data-active');
    previous.setAttribute('aria-hidden', 'true');
    previous.inert = true;
    incoming.setAttribute('data-active', '');
    incoming.removeAttribute('aria-hidden');
    incoming.inert = false;
    dots[index].removeAttribute('aria-current');
    dots[next].setAttribute('aria-current', 'true');
    animations.forEach(animation => animation.cancel());
    animations = [];
    if (!reducedMotion.matches) {
      const timing = {duration:360, easing:'cubic-bezier(.2,.65,.28,1)'};
      animations = [
        previous.animate([
          {opacity:1,visibility:'visible'},
          {opacity:0,visibility:'visible',transform:`translateX(${-direction*12}px)`,offset:.44},
          {opacity:0,visibility:'hidden'},
        ], timing),
        incoming.animate([
          {opacity:0,transform:`translateX(${direction*12}px)`},
          {opacity:0,transform:`translateX(${direction*12}px)`,offset:.43},
          {opacity:1,transform:'none'},
        ], timing),
      ];
    }
    index = next;
    if (manual) status.textContent = incoming.getAttribute('aria-label');
    restart();
  }
  controls.addEventListener('click', event => {
    const control = event.target.closest('button');
    if (!control) return;
    if (control === button) {
      enabled = !enabled;
      syncPlayback();
    } else if (control.dataset.go !== undefined) {
      const target = Number(control.dataset.go);
      select(target, Math.sign(target - index));
    } else {
      const step = Number(control.dataset.step);
      select(index + step, step);
    }
  }, { signal });
  hero.addEventListener('keydown', event => {
    const step = {ArrowLeft:-1, ArrowRight:1}[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    select(index + step, step);
  }, { signal });
  hero.addEventListener('focusin', syncPlayback, { signal });
  hero.addEventListener('focusout', () => queueMicrotask(() => { if (!signal.aborted) syncPlayback(); }), { signal });
  document.addEventListener('visibilitychange', syncPlayback, { signal });
  reducedMotion.addEventListener('change', () => { enabled = !reducedMotion.matches; restart(); }, { signal });

  function moveCharacter() {
    if (frame || reducedMotion.matches || index !== 0) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const scroll = Math.min(9, Math.max(0, -bounds.top * .045));
      character.style.setProperty('--character-x', `${pointerX}px`);
      character.style.setProperty('--character-y', `${pointerY + scroll}px`);
    });
  }
  hero.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovering = true;
    syncPlayback();
  }, { signal });
  hero.addEventListener('pointerleave', () => {
    hovering = false;
    pointerX = pointerY = 0;
    moveCharacter();
    syncPlayback();
  }, { signal });
  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches || index !== 0) return;
    const bounds = hero.getBoundingClientRect();
    pointerX = 9 * ((event.clientX - bounds.left) / bounds.width - .5);
    pointerY = 7 * ((event.clientY - bounds.top) / bounds.height - .5);
    moveCharacter();
  }, { signal, passive:true });
  window.addEventListener('scroll', moveCharacter, { signal, passive:true });
  stage.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) return;
    const { clientX, clientY } = event.touches[0];
    gesture = { clientX, clientY };
    touching = true;
    syncPlayback();
  }, { signal, passive:true });
  stage.addEventListener('touchend', event => {
    if (gesture && !event.touches.length) {
      const { clientX, clientY } = event.changedTouches[0];
      const x = clientX - gesture.clientX;
      const y = clientY - gesture.clientY;
      if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(y) * 1.25) {
        event.preventDefault();
        const step = x < 0 ? 1 : -1;
        select(index + step, step);
      }
    }
    gesture = undefined;
    touching = false;
    syncPlayback();
  }, { signal });
  stage.addEventListener('touchcancel', () => {
    gesture = undefined;
    touching = false;
    syncPlayback();
  }, { signal });
  signal.addEventListener('abort', () => { ticking?.cancel(); animations.forEach(animation => animation.cancel()); cancelAnimationFrame(frame); });
  restart();
}
