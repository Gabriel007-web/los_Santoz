export function initInteractions(signal, schedule) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  for (const card of document.querySelectorAll('[data-tilt]')) {
    const hitArea = card.parentElement;
    let point;

    function reset() {
      point = undefined;
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    }

    function render() {
      if (!point) return;
      const box = hitArea.getBoundingClientRect();
      const [x, y] = point;
      card.style.setProperty('--rx', ((0.5 - (y - box.top) / box.height) * 7) + 'deg');
      card.style.setProperty('--ry', (((x - box.left) / box.width - 0.5) * 7) + 'deg');
    }

    hitArea.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      point = [event.clientX, event.clientY];
      schedule(render);
    }, { signal, passive: true });
    hitArea.addEventListener('pointerleave', reset, { signal });
    signal.addEventListener('abort', reset, { once: true });
  }
}
