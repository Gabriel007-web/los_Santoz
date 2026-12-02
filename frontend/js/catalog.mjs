const entries = [
  ['concreto', 'Concreto', 'Preto lavado', 15990, [3,5,4,0], 'Sol e linhas brutalistas impressos sobre algodão preto lavado. A lavagem deixa variações de tom ao longo da peça.'],
  ['espinho', 'Espinho', 'Off-white', 14990, [1,3,2,1], 'Ramos espinhosos em verde escuro sobre malha off-white, com modelagem de ombro caído.'],
  ['subsolo', 'Subsolo', 'Ferrugem', 16990, [0,2,3,1], 'Arte inspirada em capas de discos independentes, com impressão creme e acabamento desgastado em malha ferrugem.'],
  ['noturna', 'Noturna', 'Verde musgo', 15990, [0,0,0,0], 'Uma pista de skate em traços claros sobre verde musgo. Modelagem ampla e gola canelada.'],
];
export const sizes = ['P','M','G','GG'];
export const products = entries.map(([id, name, color, price, quantities, description]) => ({
  id, name, color, price, description,
  stock: Object.fromEntries(sizes.map((size, index) => [size, quantities[index]])),
  image: './assets/store/' + id + '.jpg',
}));
export const byId = id => products.find(product => product.id === id);
export const money = cents => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
export const available = product => Object.values(product.stock).some(Boolean);
export function filterProducts({ q = '', size = '', color = '', price = '', availability = '' }) {
  return products.filter(product => {
    const inStock = size ? Boolean(product.stock[size]) : available(product);
    return (!size || sizes.includes(size))
      && normalize(product.name + ' ' + product.color + ' ' + product.description).includes(normalize(q.trim()))
      && (!color || product.color === color) && (!price || product.price <= Number(price))
      && (availability === 'sold' ? !inStock : (!size && availability !== 'ready') || inStock);
  });
}