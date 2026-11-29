import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { chooseSelect } from './select-test-helper.mjs';

const origin = process.env.MARKETING_ORIGIN || process.argv[2] || 'http://localhost:3000';
const output = new URL('../../../artifacts/templates-qa/', import.meta.url);
await mkdir(output, { recursive: true });
const catalogResponse = await fetch(new URL('/api/template-catalog', origin));
assert.equal(catalogResponse.status, 200, 'Runtime catalog loads');
const catalog = await catalogResponse.json();
const count = catalog.entries.length;
const familyCount = family => catalog.entries.filter(entry => entry.family === family).length;
assert.ok(count > 0, 'Public catalog contains demos');
const browser = await chromium.launch({ headless: true });
const headerStyle = page => page.locator('.header-contact-link').first().evaluate(link => {
  const style = getComputedStyle(link);
  return Object.fromEntries(['borderRadius', 'backgroundColor', 'color', 'fontFamily', 'fontSize'].map(key => [key, style[key]]));
});
try {
  for (const width of [1440, 1024, 901, 768, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = [];
    const networkFailures = [];
    const consoleErrors = [];
    const fontResponses = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', request => networkFailures.push({ url: request.url(), type: request.resourceType(), error: request.failure()?.errorText }));
    page.on('response', response => {
      const request = response.request();
      if (request.resourceType() === 'font' || response.status() >= 400) fontResponses.push({ url: response.url(), status: response.status(), type: request.resourceType() });
    });
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
    await page.goto(`${origin}/contact`, { waitUntil: 'networkidle' });
    const baselineHeader = await headerStyle(page);
    await page.goto(`${origin}/templates`, { waitUntil: 'networkidle' });
    await page.locator('.site-loader').waitFor({ state: 'hidden' });
    assert.deepEqual(await headerStyle(page), baselineHeader, 'Gallery uses the shared header styles');
    const fontCheck = await page.locator('h1').evaluate(async heading => {
      const style = getComputedStyle(heading);
      // Loading the whole fallback stack also forces next/font's local Arial
      // metrics face to load, which need not exist on a Linux runner.
      const family = style.fontFamily.split(',')[0].trim();
      const font = `${style.fontWeight} ${style.fontSize} ${family}`;
      const describe = face => ({ family: face.family, status: face.status, weight: face.weight });
      let loaded = [];
      let error = null;
      try { loaded = await document.fonts.load(font, heading.textContent); }
      catch (failure) { error = String(failure); }
      return {
        ok: !error && loaded.length > 0 && loaded.every(face => face.status === 'loaded') && document.fonts.check(font, heading.textContent),
        font, stack: style.fontFamily, loaded: loaded.map(describe), error,
        faces: Array.from(document.fonts).map(describe),
        resources: performance.getEntriesByType('resource').filter(resource => /\.(woff2?|ttf|otf)(?:\?|$)/i.test(resource.name)).map(resource => resource.name),
      };
    });
    await writeFile(new URL(`gallery-${width}-diagnostics.json`, output), JSON.stringify({ url: page.url(), width, fontCheck, fontResponses, networkFailures, consoleErrors, errors }, null, 2));
    if (width === 1440 || width === 390 || !fontCheck.ok) {
      await page.screenshot({ path: new URL(`gallery-${width}-initial.png`, output).pathname.replace(/^\/([A-Z]:)/, '$1'), fullPage: true, animations: 'disabled' });
    }
    assert.ok(fontCheck.ok, `Heading web font loads: ${JSON.stringify(fontCheck)}; network: ${JSON.stringify(networkFailures)}`);
    assert.match(await page.locator('.templates-page__intro').evaluate(node => getComputedStyle(node).transitionDuration), /0.75s/, 'Gallery uses shared reveal motion');
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('.template-gallery__item').count(), count);
    assert.equal(await page.locator('.template-gallery__item.site-card[data-slot="card"]').count(), count, 'Every template uses the shared Card');
    const fieldStyle = locator => locator.evaluate(field => {
      const style = getComputedStyle(field);
      return Object.fromEntries(['height', 'borderRadius', 'borderColor', 'backgroundColor', 'fontFamily', 'fontSize', 'padding'].map(key => [key, style[key]]));
    });
    const gallerySelectStyle = await fieldStyle(page.locator('#template-family'));
    assert.equal(await page.locator('iframe').count(), 0, 'Gallery previews stay static');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `No overflow at ${width}px`);
    const desktopNav = page.locator('.header-desktop-nav');
    if (await desktopNav.isVisible()) {
      const bounds = await desktopNav.boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width, `Header fits at ${width}px`);
    } else {
      await page.locator('.header-menu-trigger').click();
      await page.locator('.header-sheet__nav a[href="/templates"]').click();
      await page.locator('.header-sheet').waitFor({ state: 'hidden' });
    }
    const family = page.getByLabel('Jenis template', { exact: true });
    await chooseSelect(page, family, 'cafe');
    assert.equal(await page.locator('.template-gallery__item').count(), familyCount('cafe'));
    assert.equal(await page.getByLabel('Mode demo', { exact: true }).count(), 0);
    await chooseSelect(page, family, 'commerce');
    assert.equal(await page.locator('.template-gallery__item').count(), familyCount('commerce'));
    await chooseSelect(page, page.getByLabel('Mode demo', { exact: true }), 'advanced');
    for (const href of await page.locator('.template-gallery__image').evaluateAll(links => links.map(link => link.href))) {
      assert.equal(new URL(href).searchParams.get('level'), 'advanced');
      assert.equal(new URL(href).searchParams.get('lang'), 'id');
    }
    const search = page.getByLabel('Cari template', { exact: true });
    await search.fill('Atelier');
    assert.equal(await page.locator('.template-gallery__item').count(), 1);
    await search.fill('tidak-ada-template-ini');
    assert.equal(await page.locator('.template-gallery__item').count(), 0);
    await page.getByRole('button', { name: 'Tampilkan semua', exact: true }).click();
    assert.equal(await page.locator('.template-gallery__item').count(), count);
    await page.locator('.template-gallery').scrollIntoViewIfNeeded();
    for (const image of await page.locator('.template-gallery__image img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(image => image.decode());
    }
    if (width === 1440 || width === 390) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForFunction(() => scrollY === 0);
      await page.screenshot({ path: new URL(`gallery-${width}.png`, output).pathname.replace(/^\/([A-Z]:)/, '$1'), fullPage: true, animations: 'disabled' });
    }
    await page.goto(`${origin}/paket`, { waitUntil: 'networkidle' });
    const standardToggle = page.getByRole('button', { name: 'Paket website sekali bayar', exact: true });
    await standardToggle.click();
    assert.equal(await standardToggle.getAttribute('aria-expanded'), 'true', 'Standard website packages open from the pricing accordion');
    const standardDomain = page.locator('#standard-estimate-domain');
    await standardDomain.waitFor({ state: 'visible' });
    await standardDomain.scrollIntoViewIfNeeded();
    assert.deepEqual(await fieldStyle(standardDomain), gallerySelectStyle, 'Pricing and gallery use the same select field appearance');
    assert.deepEqual(errors, [], 'No browser runtime errors');
    await page.close();
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await page.goto(`${origin}/templates`, { waitUntil: 'networkidle' });
  await page.getByRole('link', { name: 'EN: Switch to English', exact: true }).first().click();
  await page.waitForURL('**/en/templates');
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.getByRole('heading', { name: 'Website templates.', exact: true }).count(), 1);
  assert.equal(await page.locator('.template-gallery__item').count(), count);
  await chooseSelect(page, page.getByLabel('Template type', { exact: true }), 'cafe');
  assert.equal(await page.locator('.template-gallery__item').count(), familyCount('cafe'));
  await page.close();

  const recovery = await browser.newPage({ viewport: { width: 390, height: 844 } });
  let fail = true;
  const updated = structuredClone(catalog);
  updated.families.push({ id: "runtime-fixture", name: { id: "Contoh baru", en: "New example" } });
  updated.entries.push({
    ...updated.entries[0], id: "runtime-added", family: "runtime-fixture",
    name: { id: "Demo baru", en: "New demo" }, modeUrls: undefined,
  });
  updated.entries.push({ id: "private-fixture", visibility: "private", url: "https://private.example.test" });
  await recovery.route("**/api/template-catalog", route => route.fulfill({
    status: fail ? 503 : 200,
    contentType: "application/json",
    body: JSON.stringify(fail ? { error: "catalog_unavailable" } : updated),
  }));
  await recovery.goto(`${origin}/templates`, { waitUntil: "networkidle" });
  await recovery.getByText("Menampilkan daftar terakhir. Pembaruan belum berhasil.", { exact: true }).waitFor();
  assert.equal(await recovery.locator(".template-gallery__item").count(), count, "SSR catalog remains available during an outage");
  fail = false;
  await recovery.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await recovery.waitForFunction(expected => document.querySelectorAll(".template-gallery__item").length === expected, count + 1);
  assert.equal(await recovery.locator(".template-catalog-status").count(), 0, "Retry clears the stale status after recovery");
  await chooseSelect(recovery, recovery.getByLabel("Jenis template", { exact: true }), "runtime-fixture");
  assert.equal(await recovery.locator(".template-gallery__item").count(), 1, "A new family appears without a new page build");
  assert.equal(await recovery.getByText("private-fixture").count(), 0);
  await recovery.close();

  const noJs = await browser.newPage({ javaScriptEnabled: false });
  await noJs.goto(`${origin}/templates`, { waitUntil: "domcontentloaded" });
  assert.equal(await noJs.locator(".template-gallery__item").count(), count, "Public demos remain readable without JavaScript");
  await noJs.close();
  console.log('Verified template gallery filters, search, demo links, images, locale, reduced motion, and six responsive widths.');
} finally {
  await browser.close();
}

