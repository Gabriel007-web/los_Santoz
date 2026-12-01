import { initParallax } from './parallax.js';
import { initScrollReveal } from './scroll-reveal.js';
import { initInteractions } from './interactions.js';

export function initMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active;

  function stop() {
    active?.abort();
    active = undefined;
    document.documentElement.classList.remove('motion-active');
  }

  function sync() {
    stop();
    if (reduced.matches) return;

    active = new AbortController();
    const { signal } = active;
    initParallax(signal);
    initScrollReveal(signal);
    initInteractions(signal);
    document.documentElement.classList.add('motion-active');
  }

  reduced.addEventListener('change', sync);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', sync);
  sync();
}

