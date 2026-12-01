export function initParallax(signal) {
  const layers = [...document.querySelectorAll('[data-depth]')];
  let frame = 0;

  function render() {
    frame = 0;
    const viewport = document.documentElement.clientHeight;
    const range = document.documentElement.scrollHeight - viewport;
    const progress = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    document.documentElement.style.setProperty('--progress', progress);

    const offsets = layers.map(layer => {
      const box = layer.parentElement.getBoundingClientRect();
      const distance = viewport / 2 - (box.top + box.height / 2);
      return Math.max(-25, Math.min(25, distance * Number(layer.dataset.depth)));
    });
    layers.forEach((layer, index) => layer.style.setProperty('--parallax', `${offsets[index]}px`));
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener('scroll', queue, { signal, passive: true });
  window.addEventListener('resize', queue, { signal });
  signal.addEventListener('abort', () => cancelAnimationFrame(frame), { once: true });
  queue();
}

