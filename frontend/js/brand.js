// Keep the local fallback here. When the /api/store-info contract is defined,
// resolve the name at the entry point and pass it to renderBrand.
export const brandName = 'Los Santoz';

export function renderBrand({ name = brandName, pageTitle } = {}) {
  for (const element of document.querySelectorAll('[data-brand]')) {
    element.textContent = name;
  }
  document.title = pageTitle ? `${name} | ${pageTitle}` : name;
}

