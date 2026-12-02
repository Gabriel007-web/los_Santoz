import { initScrollScenes } from './parallax.js';
import { initScrollReveal } from './scroll-reveal.js';
import { initInteractions } from './interactions.js';

export function initMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active;
  let generation = 0;

  function stop() {
    generation += 1;
    active?.abort();
    active = undefined;
    document.documentElement.classList.remove('motion-active');
  }

  async function sync() {
    stop();
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const run = generation;
    // Espera as fontes antes da primeira medição e limita a espera a um segundo.
    await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 1000))]);
    if (run !== generation || reduced.matches) return;

    active = new AbortController();
    const { signal } = active;
    const schedule = initScrollScenes(signal);
    initScrollReveal(signal);
    initInteractions(signal, schedule);
    document.documentElement.classList.add('motion-active');
  }

  reduced.addEventListener('change', sync);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', sync);
  sync();
}
