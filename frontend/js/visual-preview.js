import { renderBrand } from './brand.js';
import { initMotion } from './motion/init.js';
import { loadMascots } from './motion/characters.js';

renderBrand({ pageTitle: 'Prévia visual' });
loadMascots();
initMotion();

