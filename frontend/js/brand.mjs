export const brand = {
  name: 'Los Santoz',
  slogan: 'Para além das ruas.',
  secondary: 'Da rua pra rua.',
  origin: 'Nascidos das ruas, movidos por ideias.',
  essence: 'Nossa essência não segue padrões.',
  culture: 'A cultura não é uma tendência.',
  brotherhood: 'Dois irmãos de caminhada. Uma visão. Los Santoz.',
  arrival: ['Nascidos das ruas.', 'Movidos por ideias.'],
  expression: ['Mais que vestir.', 'Representar.'],
  roots: ['Raízes nas ruas.', 'Olhos no futuro.'],
  identity: ['Não seguimos referências.', 'Construímos a nossa.'],
  future: ['Moldando o presente.', 'Construindo o futuro.'],
  vision: ['Nossa visão de hoje.', 'A referência de amanhã.'],
  characters: './assets/store/jeje-vtt.png',
};
export const brandSignature = brand.name + ' — ' + brand.slogan;
export const titleLines = (lines, brush = false) => lines.map((line, index) =>
  `<span class="brand-line${brush && index === lines.length - 1 ? ' type-brush' : ''}">${line}</span>`
).join(' ');
export const brandMark = () => '<img class="brand-mark" src="./assets/brand/ls-multimarcas-monochrome.webp" width="640" height="509" alt="" decoding="async">';
