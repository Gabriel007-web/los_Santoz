export function initInteractions(signal) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  for (const card of document.querySelectorAll('[data-tilt]')) {
    const hitArea = card.parentElement;
    let frame = 0;
    let x, y;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    }

    hitArea.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = hitArea.getBoundingClientRect();
        card.style.setProperty('--rx', `${(0.5 - (y - box.top) / box.height) * 7}deg`);
        card.style.setProperty('--ry', `${((x - box.left) / box.width - 0.5) * 7}deg`);
      });
    }, { signal, passive: true });
    hitArea.addEventListener('pointerleave', reset, { signal });
    signal.addEventListener('abort', reset, { once: true });
  }
}

