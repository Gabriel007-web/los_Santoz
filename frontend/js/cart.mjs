import { byId } from './catalog.mjs';

const key = 'los-santoz-cart-v1';
const legacyKey = 'los-santos-cart-v1';
function restore() {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? localStorage.getItem(legacyKey));
    return Array.isArray(stored) ? stored : [];
  } catch { return []; }
}
export function createCart(initial = restore()) {
  let lines = [];
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(lines)); } catch { /* Session state remains available. */ }
  };
  function set(id, size, quantity) {
    const product = byId(id);
    if (!product || product.demo) return false;
    const limit = product.stock[size];
    if (!Number.isInteger(limit) || !Number.isInteger(quantity)) return false;
    const next = Math.min(limit, Math.max(0, quantity));
    const index = lines.findIndex(line => line.id === id && line.size === size);
    if (index >= 0) {
      if (next) lines[index] = { id, size, quantity: next };
      else lines.splice(index, 1);
    } else if (next) lines.push({ id, size, quantity: next });
    save();
    return next === quantity;
  }
  initial.forEach(line => { if (line) set(line.id, line.size, line.quantity); });
  function changeSize(id, from, to) {
    const source=lines.find(line=>line.id===id && line.size===from);
    if(!source)return false;
    if(from===to)return true;
    const target=lines.find(line=>line.id===id && line.size===to);
    const quantity=source.quantity+(target?.quantity ?? 0);
    const limit=byId(id)?.stock[to];
    if(!Number.isInteger(limit)||quantity>limit)return false;
    if(target){
      target.quantity=quantity;
      lines=lines.filter(line=>line!==source);
    }else source.size=to;
    save();
    return true;
  }
  return {
    set,
    changeSize,
    quantity: (id, size) => lines.find(line => line.id === id && line.size === size)?.quantity ?? 0,
    items: () => lines.map(line => ({ ...line, product: byId(line.id) })),
    count: () => lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: () => lines.reduce((sum, line) => sum + line.quantity * byId(line.id).price, 0),
    clear() { lines = []; save(); },
  };
}
export const shipping = subtotal => subtotal === 0 || subtotal >= 29900 ? 0 : 1990;
