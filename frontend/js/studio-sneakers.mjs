export const sneakers = [
  {id:'classic',name:'LS Classic',color:'Branco envelhecido',upper:'#e4ddd0',detail:'#b9b4a7',sole:'#dbd0bd'},
  {id:'shadow',name:'LS Shadow',color:'Preto e grafite',upper:'#303035',detail:'#55555b',sole:'#343437'},
  {id:'concrete',name:'LS Concrete',color:'Cinza e off-white',upper:'#828385',detail:'#d0cbbf',sole:'#b6b2a9'},
  {id:'retro',name:'LS Retro',color:'Bege e marrom',upper:'#bfa17a',detail:'#795b44',sole:'#b3916f'},
  {id:'district',name:'LS District',color:'Preto e branco',upper:'#29292c',detail:'#dedbd2',sole:'#dedbd2',highTop:true},
  {id:'crimson',name:'LS Crimson',color:'Preto e vermelho',upper:'#373236',detail:'#8f353c',sole:'#3e3537'},
];

export const sneakerById = id => sneakers.find(item=>item.id===id);
const supported = ['jeje','vtt','kaleo'];
export function sneakerLayer(character, pose, id) {
  const shoe=sneakerById(id);
  if (!shoe || shoe.highTop || pose!=='frente' || !supported.includes(character)) return null;
  return `./assets/ls-studio/roupas/${character}-${pose}-tenis-${id}.png`;
}

export function sneakerThumbnail(shoe) {
  const upper = shoe.highTop
    ? 'M16 42 20 12 42 12 48 29 62 36 99 45 108 55 104 62 19 62Z'
    : 'M16 42 23 32 38 34 49 25 62 37 99 45 108 55 104 62 19 62Z';
  return `<svg viewBox="0 0 124 80" width="124" height="80" aria-hidden="true" fill="none">
    <path d="${upper}" fill="${shoe.upper}" stroke="#161616" stroke-width="2"/>
    <path d="M18 54Q40 58 67 55L106 54 109 62 104 67H19L14 63Z" fill="${shoe.sole}" stroke="#161616" stroke-width="2"/>
    <path d="m20 46 17-3 21 10 22-10-16-4-10 5-16-8z" fill="${shoe.detail}" stroke="#161616"/>
    <path d="m48 31 8 7m-13-3 9 7m-15-3 11 7" stroke="${shoe.sole}" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
