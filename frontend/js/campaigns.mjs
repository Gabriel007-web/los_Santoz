export const movingMessages = [
  'Mais que vestir. Representar.',
  'Explore o Universo LS.',
  'Streetwear • Performance • Essentials.',
  'Crie seu próprio look.',
  'Conheça nossa Magazine.',
  'Da rua pra rua.',
  'Para além das ruas.',
].map(text=>({text,enabled:true}));

const kits = [3,4,5].map(quantity=>({
  quantity, eligibleIds:null, regularPrice:null, promotionalPrice:null,
  startsAt:null, endsAt:null, available:false,
}));

export function kitsSection() {
  return `<section class="wrap section ls-kits" aria-labelledby="kits-title">
    <div class="section-head" data-reveal><div><h2 id="kits-title">MONTE SEU KIT.</h2><p>Diferentes peças. Uma identidade.</p></div></div>
    <div class="ls-kit-grid">${kits.map(kit=>`<article data-reveal>
      <h3>KIT ${String(kit.quantity).padStart(2,'0')}</h3>
      <p>Seleção de ${kit.quantity} peças.</p>
    </article>`).join('')}</div>
    <p class="muted">Composições demonstrativas. Condições comerciais ainda não definidas.</p>
    <a class="button" href="#/catalogo">Explore as peças <span aria-hidden="true">→</span></a>
  </section>`;
}
