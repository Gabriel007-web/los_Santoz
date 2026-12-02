const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function initScrollScenes(signal) {
  const scenes = [...document.querySelectorAll('[data-typo-scene], .proposal .hero')].map(element => ({
    element,
    layers: [...element.querySelectorAll('[data-depth]')].map(layer => [layer, Number(layer.dataset.depth)]),
    top: 0,
    height: 1
  }));
  const lookup = new Map(scenes.map(scene => [scene.element, scene]));
  const visible = new Set();
  const inputs = new Set();
  const compact = matchMedia('(max-width: 600px)');
  const root = document.documentElement;
  const progressBar = document.querySelector('.progress');
  let frame = 0;
  let lastY = scrollY;
  let lastTime = 0;
  let pace = 0;
  let viewport = innerHeight;
  let range = 1;

  // As caixas são medidas na entrada e no resize. No scroll, o quadro lê só scrollY.
  function measure() {
    viewport = root.clientHeight;
    range = Math.max(1, root.scrollHeight - viewport);
    const y = scrollY;
    for (const scene of visible) {
      const box = scene.element.getBoundingClientRect();
      scene.top = box.top + y;
      scene.height = box.height;
    }
    queue();
  }

  function queue() {
    if (!frame && !signal.aborted && (visible.size || inputs.size || progressBar)) frame = requestAnimationFrame(render);
  }

  function render(now) {
    frame = 0;
    const y = scrollY;
    const elapsed = lastTime ? clamp(now - lastTime, 8, 64) : 16;

    // A posição controla a cena. A velocidade altera só a faixa durante o gesto.
    const current = compact.matches ? 0 : clamp((y - lastY) / elapsed / 1.8, -1, 1);
    pace += (current - pace) * (1 - Math.exp(-elapsed / 80));
    if (Math.abs(pace) < .003) pace = 0;
    lastY = y;
    lastTime = now;

    if (progressBar) root.style.setProperty('--progress', clamp(y / range).toFixed(4));
    for (const { element, top, height, layers } of visible) {
      const entered = y + viewport - top;
      const progress = clamp(entered / (viewport * .83 + height * .31));
      const center = viewport / 2 - (top - y + height / 2);
      const distance = clamp(center * (compact.matches ? .05 : .096), -32, 32);
      element.style.setProperty('--scene-p', progress.toFixed(5));
      element.style.setProperty('--scene-pace', pace.toFixed(4));
      element.style.setProperty('--scene-offset', distance.toFixed(2) + 'px');
      for (const [layer, depth] of layers) {
        layer.style.setProperty('--parallax', clamp(center * depth, -25, 25).toFixed(2) + 'px');
      }
    }
    for (const input of inputs) input();
    inputs.clear();
    if (pace && visible.size) queue();
    else lastTime = 0;
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const scene = lookup.get(entry.target);
      if (entry.isIntersecting) visible.add(scene);
      else visible.delete(scene);
      scene.element.classList.toggle('motion-in-view', entry.isIntersecting);
    }
    measure();
  });
  for (const scene of scenes) observer.observe(scene.element);

  const resize = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
  resize?.observe(document.body);
  window.addEventListener('scroll', queue, { signal, passive: true });
  window.addEventListener('resize', measure, { signal, passive: true });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    resize?.disconnect();
    cancelAnimationFrame(frame);
    for (const { element } of scenes) element.classList.remove('motion-in-view');
  }, { once: true });
  measure();

  return callback => {
    inputs.add(callback);
    queue();
  };
}
