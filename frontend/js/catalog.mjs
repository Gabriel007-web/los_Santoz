export const segments = {
  streetwear: {name:'Streetwear', label:'LS Streetwear', description:'Cultura urbana, camisetas amplas, estampas e referências vintage e de skate.'},
  performance: {name:'Performance', label:'LS Performance', description:'Dry fit, regatas esportivas e roupas para atividades físicas.'},
  essentials: {name:'Essentials', label:'LS Essentials', description:'Peças básicas, regatas casuais e combinações para o cotidiano.'},
};
const entries = [
  ['concreto', 'Concreto', 'Preto lavado', 15990, [3,5,4,0], 'Sol e linhas brutalistas impressos sobre algodão preto lavado. A lavagem deixa variações de tom ao longo da peça.'],
  ['espinho', 'Espinho', 'Off-white', 14990, [1,3,2,1], 'Ramos espinhosos em verde escuro sobre malha off-white, com modelagem de ombro caído.'],
  ['subsolo', 'Subsolo', 'Ferrugem', 16990, [0,2,3,1], 'Arte inspirada em capas de discos independentes, com impressão creme e acabamento desgastado em malha ferrugem.'],
  ['noturna', 'Noturna', 'Verde musgo', 15990, [0,0,0,0], 'Uma pista de skate em traços claros sobre verde musgo. Modelagem ampla e gola canelada.'],
];
export const sizes = ['P','M','G','GG'];
const existing = entries.map(([id, name, color, price, quantities, description]) => ({
  id, name, color, price, description, segment:'streetwear', type:'camiseta', fit:'Oversized', demo:false,
  stock: Object.fromEntries(sizes.map((size, index) => [size, quantities[index]])),
  image: './assets/store/' + id + '.jpg',
  detail: './assets/store/' + id + '-detalhe.jpg',
}));
const concepts = [
  ['catedral','Catedral','Preto estonado','streetwear','camiseta','Oversized','Arquitetura gótica em uma camiseta estonada, com referência urbana vintage.'],
  ['manifesto','Manifesto','Off-white','streetwear','camiseta','Oversized','Grafite tipográfico preto sobre fundo off-white.'],
  ['ruptura','Ruptura','Vinho escuro','streetwear','camiseta','Oversized','Estampa abstrata com elementos espinhosos em uma camiseta vinho.'],
  ['eclipse','Eclipse','Azul noturno','streetwear','camiseta','Oversized','Estampa celestial com acabamento visual vintage.'],
  ['distrito','Distrito','Verde militar','streetwear','camiseta','Oversized','Estruturas industriais em uma estampa de inspiração underground.'],
  ['asfalto','Asfalto','Cinza lavado','streetwear','camiseta','Oversized','Traçados e referências de pista inspirados no automobilismo.'],
  ['impulso','Impulso','Preto','performance','camiseta','Esportiva','Conceito de camiseta dry fit preta com detalhes vermelhos.'],
  ['fluxo','Fluxo','Cinza grafite','performance','regata','Esportiva','Conceito de regata esportiva grafite, com linhas minimalistas.'],
  ['origem','Origem','Bege areia','essentials','camiseta','Regular','Camiseta básica bege areia, lisa e com corte regular.'],
  ['essencia','Essência','Preto','essentials','regata','Regular','Regata casual preta de estética urbana minimalista.'],
];
export const products = [...existing,...concepts.map(([id,name,color,segment,type,fit,description])=>({
  id,name,color,segment,type,fit,description,demo:true,price:null,stock:{},
  image:'./assets/catalogo-demo/'+id+'.jpg',
}))];
export const homeProducts = existing;
export const productTypes = {camiseta:'Camisetas',regata:'Regatas'};
export const typeName = product => product.type === 'regata' ? 'Regata' : 'Camiseta';
export const byId = id => products.find(product => product.id === id);
export const money = cents => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
export const normalizeSearch = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\b(camisetas|regatas|basicas|basicos)\b/g, word=>word.slice(0,-1));
const searchAliases = {
  streetwear:'moda urbana', performance:'academia treino atividade física sportswear', essentials:'cotidiano casual minimalista',
  impulso:'dryfit', origem:'básico básica essencial', noturna:'skatewear', concreto:'brutalismo',
};
const searchIndex = new Map(products.map(product=>[product.id,normalizeSearch([
  product.name,product.color,product.fit,typeName(product),product.segment,product.description,
  searchAliases[product.segment],searchAliases[product.id],
].join(' '))]));
export function matchesProduct(product, query) {
  const terms = normalizeSearch(query);
  return !terms || terms.split(' ').every(term=>searchIndex.get(product.id).includes(term));
}
export const available = product => Boolean(product && !product.demo && Object.values(product.stock).some(Boolean));
export const availableSegments = () => Object.entries(segments).filter(([id]) => products.some(product=>product.segment===id && available(product)));
export const catalogSegments = () => Object.entries(segments).filter(([id]) => products.some(product=>product.segment===id));
export function filterProducts({ q = '', size = '', color = '', price = '', availability = '', segment = '', type = '', fit = '' }) {
  return products.filter(product => {
    const inStock = size ? Boolean(product.stock[size]) : available(product);
    return (!size || (sizes.includes(size) && !product.demo))
      && matchesProduct(product, q)
      && (!color || product.color === color) && (!price || (product.price !== null && product.price <= Number(price)))
      && (!segment || product.segment === segment) && (!type || product.type === type) && (!fit || product.fit === fit)
      && (availability === 'demo' ? product.demo : availability === 'sold' ? !product.demo && !inStock : (!size && availability !== 'ready') || inStock);
  });
}
