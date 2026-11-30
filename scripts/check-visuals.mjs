/** Captures et contrôles dans le vrai navigateur, sur dev ou preview. */
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.VISUAL_BASE_URL || 'http://localhost:4321/';
const label = process.env.VISUAL_LABEL || 'dev';
if (!/^[a-z0-9-]+$/.test(label)) throw new Error('VISUAL_LABEL doit être un nom simple.');
const out = path.join(root, 'docs/verification', label);
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { base, label, checkedAt: new Date().toISOString(), viewports: [], pages: [], failures: [] };
const sizes = [
  [1440, 1000],
  [1920, 1080],
  [768, 1024],
  [390, 844],
  [360, 800],
];

try {
  for (const [width, height] of sizes) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.__visualCLS = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__visualCLS += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const errors = [];
    const resources = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
      if (response.request().resourceType() === 'image') resources.push(response.url());
    });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const hero = await page.locator('.hero__photo img').evaluate(async (img) => {
      await img.decode();
      return {
        currentSrc: img.currentSrc,
        width: img.naturalWidth,
        height: img.naturalHeight,
        loading: img.loading,
        priority: img.fetchPriority,
      };
    });
    await page.screenshot({ path: path.join(out, `${width}-hero.png`) });
    // Déclencher puis attendre les images différées avant la capture complète.
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(async (element) => {
        if (element.loading === 'lazy') element.loading = 'eager';
        await element.decode();
      });
    }
    for (const [name, selector] of Object.entries({
      incidents: '.incidents',
      jeu: '.jeu__intro',
      progression: '.progression',
      recrutement: '.rejoindre__band',
      contact: '.contact',
    })) {
      await page.locator(selector).screenshot({
        path: path.join(out, `${width}-${name}.png`),
        style: '[data-top] { visibility: hidden !important; }',
      });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: path.join(out, `${width}-page.png`), fullPage: true });
    const metrics = await page.evaluate(() => ({
      viewport: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      layoutShift: window.__visualCLS,
      brokenImages: [...document.images]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc),
      missingAnchors: [...document.querySelectorAll('a[href^="#"]')]
        .filter((a) => !document.getElementById(a.getAttribute('href').slice(1)))
        .map((a) => a.getAttribute('href')),
      imageRequests: performance
        .getEntriesByType('resource')
        .filter((entry) => entry.initiatorType === 'img')
        .map((entry) => ({ url: entry.name, durationMs: Math.round(entry.duration), bytes: entry.transferSize })),
    }));
    if (metrics.documentWidth > width) errors.push('Débordement horizontal');
    if (metrics.layoutShift > 0.01) errors.push('Décalage de mise en page au chargement');
    if (metrics.brokenImages.length) errors.push('Image manquante');
    if (metrics.missingAnchors.length) errors.push('Ancre manquante');
    if (hero.loading !== 'eager' || hero.priority !== 'high') errors.push('Priorité du Hero incorrecte');
    const heroMobile = /retour-chez-soi-mobile/.test(hero.currentSrc);
    if (width <= 992 !== heroMobile) errors.push('Mauvais cadrage du Hero');
    if (width <= 992 && resources.some((url) => /retour-chez-soi\./.test(url)))
      errors.push('Téléchargement du Hero desktop sur mobile');
    if (resources.some((url) => new URL(url).pathname.includes('/_image/')))
      errors.push('Transformation d’image à la requête');
    report.viewports.push({ width, height, hero, metrics, resources, errors });
    report.failures.push(...errors.map((error) => `${width}px : ${error}`));
    console.log(`${width}px : ${errors.length ? errors.join(', ') : 'OK'}, Hero ${hero.width}×${hero.height}`);
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const controls = await page.evaluate(() => ({ popover: document.querySelector('[popover]')?.id }));
  if (controls.popover) {
    await page.locator(`[popovertarget="${controls.popover}"]`).first().click();
    if (!(await page.locator(`#${controls.popover}`).evaluate((el) => el.matches(':popover-open'))))
      report.failures.push('Menu mobile fermé après clic');
    await page.keyboard.press('Escape');
  }
  const firstQuestion = page.locator('details').first();
  await firstQuestion.locator('summary').click();
  if (!(await firstQuestion.evaluate((el) => el.open))) report.failures.push('FAQ ne s’ouvre pas');
  const dprHero = await page.locator('.hero__photo img').evaluate((img) => img.currentSrc);
  report.mobileRetina = { deviceScaleFactor: 2, hero: dprHero };
  for (const route of ['credits/', '404.html']) {
    const url = new URL(route, base).href;
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    const expected = route === '404.html' ? [200, 404] : [200];
    if (!expected.includes(response.status())) report.failures.push(`${route} : HTTP ${response.status()}`);
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(async (el) => {
        el.loading = 'eager';
        await el.decode();
      });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: path.join(out, `390-${route.replace(/[/.]/g, '')}.png`), fullPage: true });
    report.pages.push({ route, status: response.status() });
  }
  // Vérifier les ressources et liens internes présents dans le HTML compilé.
  await page.goto(base, { waitUntil: 'networkidle' });
  const links = await page.locator('a[href]').evaluateAll((elements) => elements.map((el) => el.href));
  for (const href of [...new Set(links)]) {
    const url = new URL(href);
    if (url.origin !== new URL(base).origin || url.hash || !/^https?:$/.test(url.protocol)) continue;
    const response = await context.request.get(href);
    if (response.status() >= 400) report.failures.push(`Lien interne ${href} : ${response.status()}`);
  }
  for (const asset of [
    'og.jpg',
    'favicon.svg',
    'site.webmanifest',
    'licences/visuels-cyberlife.txt',
    'licences/OFL-Archivo.txt',
  ]) {
    const response = await context.request.get(new URL(asset, base).href);
    if (response.status() !== 200) report.failures.push(`Ressource ${asset} : ${response.status()}`);
  }
  await context.close();
} finally {
  await browser.close();
  await writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
}
if (report.failures.length) throw new Error(report.failures.join('\n'));
console.log(`Captures et rapport : ${path.relative(root, out)}`);
