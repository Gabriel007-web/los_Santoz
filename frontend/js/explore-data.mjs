export const styles = {
  minimal: { name:'Minimal Street', summary:'Tons neutros e peças versáteis.', traits:'Estampas discretas, composições simples e contrastes suaves.', looks:'Camiseta off-white, calça reta preta e tênis neutro.', image:'store/espinho.jpg', ids:['espinho','concreto'] },
  vintage: { name:'Vintage Street', summary:'Estampas retrô e texturas envelhecidas.', traits:'Malha lavada, referências gráficas e tons terrosos.', looks:'Camiseta ferrugem, jeans lavado e tênis de lona.', image:'store/subsolo.jpg', ids:['subsolo','concreto'] },
  skate: { name:'Skatewear', summary:'Modelagens amplas e referências das pistas.', traits:'Camisetas oversized, calça cargo e espaço para movimento.', looks:'Camiseta oversized, cargo ampla e tênis baixo.', image:'store/campanha.jpg', ids:['concreto','noturna'] },
  dark: { name:'Dark Street', summary:'Tons escuros e grafismos expressivos.', traits:'Preto lavado, verde escuro e composições monocromáticas.', looks:'Camiseta escura estampada, calça preta e um acessório em prata.', image:'store/noturna.jpg', ids:['noturna','concreto'] },
};

export const questions = [
  ['Qual estampa você prefere?', ['Pequena e discreta','Arte com aspecto retrô','Gráfico inspirado nas pistas','Grafismo forte sobre fundo escuro']],
  ['Qual paleta aparece mais no seu armário?', ['Off-white, cinza e preto','Ferrugem e tons desbotados','Neutros com um ponto de cor','Preto e tons fechados']],
  ['Que caimento você gosta de usar?', ['Reto e simples','Solto, com aparência de peça usada','Oversized e amplo','Amplo, com sobreposição escura']],
  ['Que referência mais chama sua atenção?', ['Design minimalista','Capas de disco e impressos antigos','Skate e fotografia de pista','Grafite e fotografia noturna']],
  ['Que combinação você escolheria?', ['Camiseta neutra e calça reta','Estampa retrô e jeans lavado','Camiseta ampla e calça cargo','Camiseta gráfica e calça preta']],
  ['Qual acabamento você prefere?', ['Limpo e discreto','Lavado e envelhecido','Gráfico e descontraído','Contraste forte e monocromático']],
];
export const styleIds = Object.keys(styles);
export function scoreStyles(answers) {
  const counts = styleIds.map(id => answers.filter(answer => answer === id).length);
  const max = Math.max(...counts);
  return max ? styleIds.filter((id,index) => counts[index] === max) : [];
}

export const topics = ['Streetwear','Cultura urbana','Arte e grafite','Música e skate','Estilo casual','Moda esportiva','Tecidos e modelagens','Guias de estilo'];
export const articles = [
  {
    id:'streetwear-identidade', title:'Streetwear: uma identidade além das roupas', tags:['Streetwear','Cultura urbana'], image:'store/campanha.jpg',
    intro:'O streetwear é um jeito de vestir referências que já fazem parte da sua vida. Uma estampa, um tênis de skate ou uma camiseta ampla podem carregar sentidos diferentes para cada pessoa.',
    sections:[['Referências que conversam','Observe de onde vem a imagem que atrai você. Pode ser a composição de um grafite, a capa de um disco ou uma foto das pistas. Identificar essa origem ajuda a aproveitar a referência com respeito.'],['Um ponto de partida','Escolha uma peça que tenha significado para você. Combine com itens que já usa e experimente mudar apenas uma proporção ou uma cor por vez.']],
    products:['concreto','subsolo'], call:['#/lookbook','Descubra novas referências.'],
  },
  {
    id:'streetwear', title:'Streetwear não é apenas uma tendência', tags:['Streetwear','Cultura urbana'], image:'store/campanha.jpg',
    products:['concreto','espinho'], call:['#/lookbook','Descubra novas referências.'],
    intro:'O que vestimos pode mostrar de quais conversas queremos participar. No streetwear, essa escolha também passa pelas referências que circulam nas ruas.',
    sections:[['Vestir uma referência','Uma camiseta estampada pode remeter a uma pista, a uma arte ou à capa de um disco. O sentido da peça muda conforme quem a usa e o contexto em que aparece.'],['Identidade no cotidiano','Uma boa combinação parte do que você já usa. Observe quais texturas, cores e caimentos fazem você se sentir à vontade e use isso como ponto de partida.'],['Cultura além do visual','Acompanhar quem faz a arte, a música e as imagens que inspiram um visual ajuda a entender o que aquela referência representa.']],
  },
  {
    id:'pistas', title:'Das pistas para as ruas', tags:['Música e skate','Streetwear'], image:'store/campanha-mobile.jpg',
    products:['concreto','noturna'], call:['#/lookbook?estilo=skate','Explore referências Skatewear.'],
    intro:'O skate oferece um jeito de olhar para o vestuário em movimento. Caimento, resistência e liberdade para se mexer fazem parte dessa leitura.',
    sections:[['Espaço para movimento','Uma camiseta ampla e uma calça confortável podem formar uma silhueta que acompanha o corpo. Experimente sentar e caminhar com a combinação antes de decidir se o caimento funciona para você.'],['Do uso à composição','Tênis baixos, calças cargo e peças com gráficos fortes também funcionam fora da pista. Combine uma peça mais ampla com outra de corte simples para manter a composição legível.']],
  },
  {
    id:'arte', title:'A arte que ocupa as ruas', tags:['Arte e grafite','Cultura urbana'], image:'store/mural.jpg',
    call:['#/universo','Explore o Universo LS.'],
    intro:'Um grafite muda a forma como vemos um muro. As cores, o contorno das letras e o lugar que a pintura ocupa ajudam a construir seu significado.',
    sections:[['Leia a superfície','Veja como o artista aproveita rachaduras, desníveis, sombras ou texturas. A parede é parte da obra e muda a maneira como o desenho é percebido.'],['Referenciar com respeito','Ao levar esse vocabulário visual para a roupa, vale reconhecer o contexto e a autoria. Use a referência para entender a linguagem e procure o trabalho de quem a criou.']],
  },
  {
    id:'oversized', title:'Oversized: muito além do tamanho', tags:['Tecidos e modelagens','Streetwear'], image:'store/espinho.jpg',
    products:['espinho','concreto'], call:['#/magazine/oversized-regular-esportiva','Conheça outras modelagens.'],
    intro:'Uma camiseta oversized tem proporções pensadas para criar volume. A largura, a posição dos ombros e o comprimento das mangas são parte da modelagem.',
    sections:[['Observe o corte','Um ombro deslocado e uma manga mais longa mudam a silhueta de forma diferente de simplesmente subir um tamanho. Compare a largura e o comprimento com uma camiseta que você já usa.'],['Equilibre o visual','Se quiser destacar o volume da camiseta, experimente uma calça reta. Se preferir uma silhueta ampla por inteiro, teste a combinação com uma cargo e ajuste pelo comprimento da barra.']],
  },
  {
    id:'comecar', title:'Como começar no streetwear', tags:['Guias de estilo','Música e skate'], image:'store/subsolo.jpg',
    products:['subsolo','espinho'], call:['#/style-finder','Descubra seu estilo.'],
    intro:'Começar pelo que você já gosta torna mais fácil encontrar referências que façam sentido no seu dia a dia.',
    sections:[['Escolha um ponto de partida','Uma capa de disco, um clipe ou uma foto de rua pode sugerir uma cor ou textura. Procure esse detalhe em peças que já estão no seu armário.'],['Monte e ajuste','Escolha uma camiseta, combine com uma calça confortável e teste o conjunto com dois pares de tênis diferentes. A diferença de proporção ajuda a perceber o que você prefere.']],
  },
  {
    id:'alem', title:'Para além das ruas', tags:['Cultura urbana','Streetwear'], image:'store/jeje-vtt.png',
    call:['#/sobre','Conheça nossa história.'],
    intro:'A Los Santoz nasce da amizade de Jeje e Vittor, da identificação com a cultura urbana e da vontade de compartilhar aquilo que as ruas representam.',
    sections:[['Ampliar o acesso','Por meio da revenda de peças selecionadas, queremos aproximar o streetwear de quem está descobrindo esse universo e de quem já aprecia essa cultura.'],['Respeitar a origem','Valorizamos a arte urbana como expressão de identidade e queremos levar essa mensagem adiante sem descaracterizar sua essência. A Los Santoz representa o início dessa caminhada.']],
  },
  {
    id:'dry-fit', title:'Dry fit: conforto em movimento', tags:['Moda esportiva','Tecidos e modelagens'], image:'store/parede-fosca.jpg',
    intro:'Uma camiseta esportiva costuma ser projetada para lidar com a umidade durante o movimento. A expressão dry fit, por si só, não informa quanto tempo uma peça leva para secar.',
    sections:[['O que observar no tecido','Algumas malhas esportivas são projetadas para espalhar a umidade pela superfície, onde ela pode evaporar. O resultado depende da construção da malha, da espessura, das fibras e da circulação de ar.'],['Camiseta casual e camiseta esportiva','Compare a proposta de uso, a composição informada na etiqueta e o espaço para mover os braços. Uma camiseta casual pode servir para uma atividade leve. Já uma peça voltada ao treino pode priorizar leveza, mobilidade e manejo da umidade.']],
    source:['https://journals.sagepub.com/doi/10.1177/24723444241306468','Estudo sobre secagem em tecidos esportivos'],
    products:['impulso'], call:['#/catalogo?segment=performance','Explore LS Performance.'],
  },
  {
    id:'regatas', title:'Regatas: do treino ao cotidiano', tags:['Estilo casual','Moda esportiva'], image:'store/mural-mobile.jpg',
    intro:'A abertura dos braços e a largura da alça mudam tanto a sensação de movimento quanto a aparência da regata.',
    sections:[['Para se movimentar','Teste se a cava permite levantar e cruzar os braços sem repuxar. Confira como a barra se comporta ao sentar ou inclinar o corpo.'],['Para o cotidiano','Uma regata de alça mais larga funciona com jeans reto ou com uma camisa aberta por cima. Uma cava mais funda muda o volume lateral e permite experimentar sobreposições.']],
    products:['fluxo','essencia'], call:['#/catalogo?type=regata','Ver regatas no catálogo.'],
  },
  {
    id:'oversized-regular-esportiva', title:'Oversized, regular e esportiva', tags:['Tecidos e modelagens','Guias de estilo','Moda esportiva'], image:'store/concreto-detalhe.jpg',
    intro:'Oversized e regular descrevem proporções. Esportiva indica uma proposta de uso, que pode ter um corte rente ou amplo.',
    sections:[['Compare as proporções','Uma oversized costuma ter mais volume no tronco e nos ombros. Uma regular acompanha mais de perto a linha dos ombros, sem exigir que a peça fique justa. As medidas da etiqueta ajudam a comparar diferentes marcas.'],['Pense no uso','Uma camiseta esportiva pode priorizar liberdade de movimento ou um corte mais rente. Compare comprimento, mangas e largura com uma peça que você já usa para a mesma atividade.']],
    products:['espinho','concreto'], call:['#/catalogo','Explore peças relacionadas.'],
  },
  {
    id:'streetwear-sportswear', title:'Quando o streetwear encontra o sportswear', tags:['Streetwear','Moda esportiva','Guias de estilo'], image:'store/campanha-mobile.jpg',
    intro:'Uma peça esportiva pode mudar o ritmo de um visual urbano. A combinação funciona especialmente bem quando as proporções e os materiais têm espaço para aparecer.',
    sections:[['Comece por uma peça','Uma calça de treino de cor neutra deixa uma estampa em destaque. Um tênis de linhas esportivas pode completar uma camiseta ampla e uma calça reta.'],['Observe o contraste','Se a combinação tiver uma peça de acabamento liso, experimente outra com textura de malha. Repita uma cor em dois pontos para criar continuidade.']],
    products:['concreto'], call:['#/universo?estilo=skate','Monte sua combinação.'],
  },
  {
    id:'essencial-identidade', title:'O essencial também tem identidade', tags:['Estilo casual','Guias de estilo'], image:'store/espinho-detalhe.jpg',
    intro:'Uma camiseta básica pode ser o ponto de partida de um visual expressivo. O caimento e a combinação de tons ganham importância quando há poucos elementos.',
    sections:[['Deixe a proporção aparecer','Experimente uma camiseta reta com calça ampla ou uma parte de cima folgada com calça reta. Compare as duas combinações olhando a linha do ombro e a posição da barra.'],['Varie os neutros','Off-white, cinza e preto formam uma paleta simples. Uma textura diferente ou uma peça lavada pode criar contraste dentro da mesma família de cor.']],
    products:['origem'], call:['#/catalogo?segment=essentials','Explore LS Essentials.'],
  },
  {
    id:'diferentes-estilos', title:'Diferentes estilos. Uma mesma expressão.', tags:['Streetwear','Estilo casual','Cultura urbana'], image:'store/jeje-vtt.png',
    intro:'O streetwear é a raiz da Los Santoz. A proposta multimarcas abre espaço para outras maneiras de vestir no cotidiano e em movimento.',
    sections:[['O que conecta as escolhas','O ponto de partida é a expressão. Uma peça casual, uma camiseta ampla e uma referência esportiva podem conversar quando a combinação faz sentido para quem veste.'],['Uma curadoria em construção','LS Streetwear reúne a identidade urbana da loja. LS Performance e LS Essentials são direções de curadoria para peças esportivas e casuais, conforme novos produtos forem cadastrados.']],
    products:['espinho','subsolo'], call:['#/sobre','Conheça a história da Los Santoz.'],
  },
];

export const poses = {
  ambos: [['Arte conjunta','store/jeje-vtt.png','Jeje e Vittor juntos na parede de grafite.']],
  jeje: [['Em pé','studio/jeje-pe.png','Óculos claros, corrente e camiseta ampla.'],['Sentado','studio/jeje-sentado.png','Pose sentada sobre o bloco de concreto.'],['Perfil','studio/jeje-perfil.png','Vista lateral do corte da roupa e dos acessórios.']],
  vittor: [['Em pé','studio/vittor-pe.png','Camiseta ampla, corrente e tênis claros.'],['Sentado','studio/vittor-sentado.png','Pose sentada sobre o bloco de concreto.'],['Perfil','studio/vittor-perfil.png','Vista lateral da camiseta, da calça e dos acessórios.']],
};
export const art = [
  ['personagens','Jeje e Vittor no mural','store/jeje-vtt.png'],
  ...[['jeje','Jeje'],['vittor','Vittor']].flatMap(([id,name])=>poses[id].map(([pose,path])=>['personagens',name+' — '+pose,path])),
  ['grafite','Mural Los Santoz','store/mural.jpg'],
  ['grafite','Mural vertical','store/mural-mobile.jpg'],
  ['marca','LS Multimarcas monocromático','brand/ls-multimarcas-monochrome.webp'],
  ['marca','LS Multimarcas original','brand/ls-multimarcas-original.webp'],
];
export const wallpapers = [
  ['Desktop','Mural Los Santoz','1920 × 1080','studio/mural-desktop-1920x1080.jpg','store/mural.jpg'],
  ['Mobile','Mural Los Santoz vertical','1080 × 1920','studio/mural-mobile-1080x1920.jpg','store/mural-mobile.jpg'],
];
