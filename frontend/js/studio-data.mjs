import { byId, available } from './catalog.mjs';
import { styles } from './explore-data.mjs';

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
};

export function posesFor(character) {
  if (character === 'ambos') return people.jeje.poses.filter(pose => people.vtt.poses.some(item => item.key === pose.key));
  return people[character]?.poses ?? [];
}
export const characters = { jeje:'Jeje', vtt:'VTT', ambos:'Ambos' };
export const wardrobeCategories = {
  camiseta:'Camisetas', calca:'Calças', tenis:'Tênis', acessorios:'Acessórios',
  moletom:'Moletons', jaqueta:'Jaquetas', shorts:'Shorts', bolsa:'Bolsas',
};

// Each frame is anchored to one character and pose. Its transparent layers share
// the frame's full dimensions. A finished illustration can instead use "full".
const fittedOversized = ['concreto','espinho','subsolo','noturna','catedral','manifesto','ruptura','eclipse','distrito','asfalto'];
export const fittingAssets = Object.fromEntries(Object.entries(people).map(([person,{poses}])=>[
  person,{frente:Object.fromEntries(fittedOversized.map(id=>[
    'camiseta:'+id, {
      base:poses[0].path,
      layers:['tecido','estampa'].map(layer=>'./assets/ls-studio/roupas/'+person+'-'+id+'-'+layer+'.png'),
    },
  ]))},
]));
export function resolveFrames(character, pose, clothes) {
  const ids = Object.keys(wardrobeCategories).filter(category=>clothes[category]).sort()
    .map(category=>category+':'+clothes[category]).join('|');
  return (character === 'ambos' ? ['jeje','vtt'] : [character]).map(person => {
    const baseFrame = people[person].poses.find(item=>item.key===pose);
    const fitting = ids && fittingAssets[person]?.[pose]?.[ids];
    const sources = fitting ? fitting.full ? [fitting.full] : [fitting.base,...fitting.layers] : [baseFrame.path];
    return {...baseFrame, width:fitting?.width ?? baseFrame.width, height:fitting?.height ?? baseFrame.height,
      sources, fitted:Boolean(fitting), name:people[person].name};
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
  const look = {character,pose,clothes:{camiseta:byId(source.clothes?.camiseta)?.id ?? ''}};
  return look;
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
