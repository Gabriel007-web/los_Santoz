// Quando existir um contrato de /api/store-info, passe o nome retornado à entrada do frontend.
export const brandName = 'LS Multimarcas';

export function renderBrand({ name = brandName, pageTitle } = {}) {
  const [initials, ...rest] = name.trim().split(/\s+/u);
  const parts = { initials, name: rest.join(' ') };

  for (const element of document.querySelectorAll('[data-brand]')) {
    const fields = element.querySelectorAll('[data-brand-part]');
    if (fields.length === 0) {
      if (element.textContent !== name) element.textContent = name;
      continue;
    }
    for (const field of fields) {
      const value = parts[field.dataset.brandPart];
      if (field.textContent !== value) field.textContent = value;
    }
  }
  document.title = pageTitle ? `${name} | ${pageTitle}` : name;
}
