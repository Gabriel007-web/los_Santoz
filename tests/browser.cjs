const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const base = new URL('/', process.env.LS_QA_URL || 'http://localhost:5600/');
const out = path.resolve(process.env.LS_QA_OUTPUT || 'test-artifacts');
const widths = [360, 390, 430, 768, 1280];

async function noOverflow(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await page.url());
}

async function scroll(page, y) {
  await page.evaluate(value => scrollTo(0, value), y);
  await page.waitForTimeout(140);
}

async function capture(page, filename, selector) {
  const location = path.join(out, filename + '.png');
  if (selector) await page.locator(selector).screenshot({ path: location });
  else await page.screenshot({ path: location });
}

async function check(page, width) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url() + ' ' + response.status());
  });

  await page.goto(base.href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.documentElement.classList.contains('motion-active'));
  await noOverflow(page);
  assert.equal(await page.title(), 'LS Multimarcas');
  assert(await page.getByRole('img', { name: 'Logo LS Multimarcas' }).isVisible());
  if ([390, 1280].includes(width)) {
    await page.waitForTimeout(650);
    await capture(page, 'home-' + width);
  }

  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'conteudo');
  await scroll(page, 0);

  if (width < 768) {
    const menu = page.locator('[data-mobile-nav]');
    await page.getByText('Menu', { exact: true }).click();
    assert(await menu.getByRole('navigation').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('open'), null);
    await page.getByText('Menu', { exact: true }).click();
    await menu.getByRole('link', { name: 'Cultura' }).click();
    assert.equal(new URL(page.url()).hash, '#cultura');
    assert.equal(await menu.getAttribute('open'), null);
  }

  await page.getByRole('link', { name: 'Buscar no catálogo' }).click();
  const search = page.getByRole('searchbox', { name: 'Buscar categoria' });
  assert(await search.evaluate(node => node === document.activeElement));
  await search.fill('calca');
  assert.equal(await page.locator('[data-catalog-item]:visible').count(), 1);
  assert.equal(await page.locator('[data-catalog-item]:visible strong').textContent(), 'Calças');
  await search.fill('xyz');
  assert.equal(await page.locator('#busca-status').textContent(), 'Nenhuma categoria encontrada.');
  await page.locator('.category-tile').first().click();
  assert.equal(new URL(page.url()).hash, '#camisetas');
  assert.equal(await page.locator('[data-catalog-item]:visible').count(), 3);

  const hero = page.locator('.home .hero');
  const mascot = hero.locator('.hero-jeje');
  const transform = () => mascot.evaluate(node => getComputedStyle(node).transform);

  await scroll(page, 0);
  const start = await transform();
  await scroll(page, 220);
  assert.notEqual(await transform(), start);
  await scroll(page, 0);
  assert.equal(await transform(), start);

  const pass = page.locator('.campaign-pass');
  await pass.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('.home .hero').classList.contains('motion-in-view'));
  assert((await pass.locator('.campaign-sprite img').getAttribute('src')).includes('sentado'));
  if ([390, 1280].includes(width)) {
    await page.waitForTimeout(250);
    await capture(page, 'passagem-' + width, '.campaign-pass');
    await capture(page, 'lookbook-' + width, '.lookbook');
  }
  await scroll(page, 0);
  await page.waitForFunction(() => document.querySelector('.home .hero').classList.contains('motion-in-view'));
  assert.equal(await transform(), start);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => !document.documentElement.classList.contains('motion-active'));
  await scroll(page, 220);
  assert.equal(await transform(), 'none');
  assert.equal(await hero.locator('.type-line > span').first().evaluate(node => getComputedStyle(node).opacity), '1');
  const fontBytes = await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(resource => resource.name.endsWith('.woff2')).reduce((sum, resource) => sum + resource.encodedBodySize, 0));
  assert(fontBytes <= 160000);

  await page.goto(new URL('pages/visual-preview.html', base).href);
  await page.evaluate(() => document.fonts.ready);
  await noOverflow(page);
  assert.deepEqual(errors, []);
  console.log(width + ' px OK | fontes: ' + fontBytes + ' B');
}

async function main() {
  await fs.mkdir(out, { recursive: true });
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: width < 601 ? 844 : 900 } });
      await check(page, width);
      await page.close();
    }

    const zoom = await browser.newPage({ viewport: { width: 640, height: 450 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    for (const route of ['', 'pages/visual-preview.html']) {
      await zoom.goto(new URL(route, base).href);
      await zoom.evaluate(() => document.fonts.ready);
      await noOverflow(zoom);
      await zoom.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await noOverflow(zoom);
    }
    await zoom.close();

    const plain = await browser.newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    await plain.goto(base.href);
    await plain.getByText('Menu', { exact: true }).click();
    await plain.getByRole('navigation', { name: 'Navegação móvel' }).getByRole('link', { name: 'Coleção' }).click();
    assert.equal(new URL(plain.url()).hash, '#colecao');
    assert.equal(await plain.locator('[data-catalog-item]:visible').count(), 3);
    assert(await plain.getByRole('img', { name: 'Logo LS Multimarcas' }).isVisible());
    assert((await plain.locator('.whatsapp-dock').getAttribute('href')).startsWith('https://wa.me/5579996537441'));
    console.log('Zoom simulado e navegação sem JavaScript OK');
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
