import { byId, available, products } from './catalog.mjs';
import { styles } from './explore-data.mjs';
import { sneakerById, sneakerLayer, sneakers } from './studio-sneakers.mjs';

const base = (person, key, label, width, height) => ({
  key, label, path: './assets/ls-studio/' + person + '-' + key + '.png', width, height,
});
export const people = {
  jeje: { name:'Jeje', poses:[
    base('jeje','frente','Em pé',170,382), base('jeje','sentado','Sentado',230,382), base('jeje','perfil','Perfil',125,382),
    base('jeje','bracos','Braços cruzados',165,382), base('jeje','oculos','Ajustando os óculos',181,382),
  ] },
  vtt: { name:'VTT', poses:[
    base('vtt','frente','Em pé',170,394), base('vtt','sentado','Sentado',235,394), base('vtt','perfil','Perfil',129,394),
    base('vtt','gesto','Gesto com a mão',170,394), base('vtt','agachado','Agachado',221,394),
  ] },
  kaleo: { name:'Kaleo', poses:[
    base('kaleo','frente','Em pé',178,460), base('kaleo','sentado','Sentado',228,399), base('kaleo','perfil','Perfil',130,463),
    base('kaleo','bracos','Braços cruzados',164,462), base('kaleo','oculos','Ajustando os óculos',188,460),
  ] },
};

export function posesFor(character) {
  if (character === 'ambos') return people.jeje.poses.filter(pose => people.vtt.poses.some(item => item.key === pose.key));
  return people[character]?.poses ?? [];
}
export const characters = {...Object.fromEntries(Object.entries(people).map(([id,person])=>[id,person.name])), ambos:'Ambos'};
export const wardrobeCategories = {
  camiseta:'Camisetas', calca:'Calças', tenis:'Tênis', acessorios:'Acessórios',
  moletom:'Moletons', jaqueta:'Jaquetas', shorts:'Shorts', bolsa:'Bolsas',
};

// Each frame is anchored to one character and pose. Its transparent layers share
// the frame's full dimensions. A finished illustration can instead use "full".
const fittedOversized = ['concreto','espinho','subsolo','noturna','catedral','manifesto','ruptura','eclipse','distrito','asfalto'];
const oversizedAssets = Object.fromEntries(['jeje','vtt'].map(person=>[
  person,{frente:Object.fromEntries(fittedOversized.map(id=>[
    'camiseta:'+id, {
      base:people[person].poses[0].path,
      layers:['tecido','estampa-integrada'].map(layer=>'./assets/ls-studio/roupas/'+person+'-'+id+'-'+layer+'.png'),
    },
  ]))},
]));
const kaleoTanks = ['fluxo','essencia'];
const kaleoAssets = Object.fromEntries(people.kaleo.poses.map(({key,path})=>[
  key,Object.fromEntries((key==='frente' ? [...kaleoTanks,'origem','impulso',...fittedOversized] : kaleoTanks).map(id=>{
    const prefix=`./assets/ls-studio/roupas/kaleo-${key}-${id}`;
    const layers=[prefix+'-tecido.png'];
    if(fittedOversized.includes(id)) layers.push(prefix+'-estampa-integrada.png');
    return ['camiseta:'+id,{base:path,layers}];
  })),
]));
export const fittingAssets = {...oversizedAssets,kaleo:kaleoAssets};
export function fittingCompatibility() {
  return Object.entries(people).flatMap(([character, {poses}])=>poses.flatMap(pose=>products.map(product=>{
    const frame=resolveFrames(character,pose.key,{camiseta:product.id})[0];
    return { character, pose:pose.key, product:product.id, fit:product.fit,
      status:frame.fitted?'funcional':'pendente',
      resources:frame.sources,
      missing:frame.fitted?[]:['Arte da roupa alinhada à pose, com oclusão de braços e acessórios'] };
  })));
}
export function resolveFrames(character, pose, clothes) {
  const ids = Object.keys(wardrobeCategories).filter(category=>category!=='tenis' && clothes[category]).sort()
    .map(category=>category+':'+clothes[category]).join('|');
  return (character === 'ambos' ? ['jeje','vtt'] : [character]).map(person => {
    const baseFrame = people[person].poses.find(item=>item.key===pose);
    const fitting = ids && fittingAssets[person]?.[pose]?.[ids];
    const sources = fitting ? fitting.full ? [fitting.full] : [fitting.base,...fitting.layers] : [baseFrame.path];
    const shoe = !fitting?.full && sneakerLayer(person,pose,clothes.tenis);
    if(shoe) sources.splice(1,0,shoe);
    return {...baseFrame, width:fitting?.width ?? baseFrame.width, height:fitting?.height ?? baseFrame.height,
      sources, fitted:Boolean(fitting), shoeFitted:Boolean(shoe), name:people[person].name};
  });
}

export const studioLink = params => '#/universo' + (params ? '?' + new URLSearchParams(params) : '');
export const hasStudioPreview = id => Object.values(fittingAssets).some(poses =>
  Object.values(poses).some(items => Object.hasOwn(items, 'camiseta:' + id)));
export const presets = {
  ...Object.fromEntries(Object.entries(styles).map(([id,style])=>[
    id,{label:style.name,look:style.looks,shirt:style.ids.find(id=>hasStudioPreview(id) && available(byId(id))) ?? style.ids.find(hasStudioPreview)},
  ])),
  original:{label:'LS Original',look:'O visual oficial da ficha.',shirt:''},
};

export function normalizeLook(source = {}) {
  const character = Object.hasOwn(characters,source.character) ? source.character : 'jeje';
  const pose = posesFor(character).some(item=>item.key===source.pose) ? source.pose : 'frente';
  const look = {character,pose,clothes:{camiseta:byId(source.clothes?.camiseta)?.id ?? '',tenis:sneakerById(source.clothes?.tenis)?.id ?? ''}};
  return look;
}

export function sneakerCompatibility() {
  return Object.entries(people).flatMap(([character,{poses}])=>poses.flatMap(({key:pose})=>sneakers.map(({id})=>{
    const resource=sneakerLayer(character,pose,id);
    return {character,pose,sneaker:id,resource,status:resource?'funcional':'pendente'};
  })));
}

const key = 'los-santoz-studio-looks-v1';
export function readLooks() {
  try {
    const rows=JSON.parse(localStorage.getItem(key));
    return Array.isArray(rows) ? rows.filter(row=>row && typeof row.id==='string' && typeof row.name==='string')
      .map(row=>({id:row.id,name:row.name.slice(0,48),createdAt:typeof row.createdAt==='string' ? row.createdAt : null,...normalizeLook(row)})) : [];
  } catch { return []; }
}
export function writeLooks(rows) {
  try { localStorage.setItem(key,JSON.stringify(rows)); return true; }
  catch { return false; }
}
