import { contactUrl, supportUrl } from './support.mjs';

export function mountQuickSupport(container, footerContact) {
  container.innerHTML = `<button class="quick-support-toggle" type="button" aria-label="Atendimento rápido" aria-expanded="false" aria-controls="quick-support-links">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 13v-1a8 8 0 0 1 16 0v1m-16 0h4v6H4zm12 0h4v6h-4zm4 6v2h-6"/></svg>
  </button>
  <nav id="quick-support-links" aria-label="Atalhos de atendimento" inert>
    <a href="${supportUrl('pedidos')}">Meus pedidos</a>
    <a href="${supportUrl('faq')}">Dúvidas frequentes</a>
    <a href="${contactUrl}">Fale Conosco</a>
  </nav>`;
  const toggle = container.querySelector('button');
  const panel = container.querySelector('nav');
  let open = false;

  function setOpen(next, restoreFocus = false) {
    open = next;
    if (restoreFocus) toggle.focus();
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
  }
  toggle.addEventListener('click', () => setOpen(!open));
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false, panel.contains(document.activeElement));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) {
      setOpen(false, container.contains(document.activeElement));
      if (container.contains(document.activeElement)) event.preventDefault();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (open && !container.contains(event.target)) setOpen(false);
  });
  window.addEventListener('hashchange', () => setOpen(false));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      container.classList.toggle('footer-in-view', visible);
      if (visible && !container.contains(document.activeElement)) setOpen(false);
    }, {threshold:0.4});
    observer.observe(footerContact);
  }
}
