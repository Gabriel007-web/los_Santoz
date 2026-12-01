export function initScrollReveal(signal) {
  if (!('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('[data-reveal], .hero');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const { target, isIntersecting, boundingClientRect, rootBounds } = entry;
      if (target.matches('.hero')) {
        target.classList.toggle('is-visible', isIntersecting);
        continue;
      }
      const midpoint = (rootBounds?.height ?? innerHeight) / 2;
      target.style.setProperty('--entry-offset', boundingClientRect.top < midpoint ? '-12px' : '12px');
      target.classList.toggle('entered', isIntersecting);
    }
  }, { threshold: 0 });

  targets.forEach(target => observer.observe(target));
  signal.addEventListener('abort', () => {
    observer.disconnect();
    targets.forEach(target => target.classList.remove('entered', 'is-visible'));
  }, { once: true });
}

