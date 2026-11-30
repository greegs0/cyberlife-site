/** Contrôle fonctionnel de la galerie dans Chrome, sur dev ou build publié. */
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.GALLERY_BASE_URL || 'http://localhost:4321/';
const label = process.env.GALLERY_LABEL || 'dev';
assert.match(label, /^[a-z0-9-]+$/);
const out = path.join(root, 'docs/verification/game-concepts', label);
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = { base, checkedAt: new Date().toISOString(), viewports: [], failures: [] };
const disclaimer =
  "Visuels conceptuels générés pour illustrer notre vision du jeu. Ils ne constituent pas des captures d'une version jouable.";
const normalize = (text) => text.replace(/\s+/g, ' ').trim();

async function active(page, expected, decode = false) {
  await page.waitForFunction((index) => {
    const slides = [...document.querySelectorAll('[data-gallery-slide]')];
    return slides.filter((slide) => !slide.hidden).length === 1 && !slides[index].hidden;
  }, expected);
  const state = await page.locator('[data-gallery-slide]').evaluateAll((slides) =>
    slides.map((slide) => ({
      visible: !slide.hidden,
      inert: slide.inert,
      ariaHidden: slide.getAttribute('aria-hidden'),
    })),
  );
  state.forEach((slide, index) => {
    assert.equal(slide.visible, index === expected);
    assert.equal(slide.inert, index !== expected);
    assert.equal(slide.ariaHidden, String(index !== expected));
  });
  assert.equal(await page.locator('[data-gallery-current]').textContent(), String(expected + 1).padStart(2, '0'));
  assert.equal(
    await page.locator('[data-gallery-page][aria-current="true"]').getAttribute('data-gallery-page'),
    String(expected),
  );
  if (decode)
    await page
      .locator('[data-gallery-slide]')
      .nth(expected)
      .locator('img')
      .evaluate((img) => img.decode());
}

async function gesture(cdp, from, to) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...from, id: 0 }] });
  for (let step = 1; step <= 6; step++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: from.x + ((to.x - from.x) * step) / 6, y: from.y + ((to.y - from.y) * step) / 6, id: 0 }],
    });
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

try {
  for (const [width, height] of [
    [360, 800],
    [390, 844],
    [768, 1024],
    [1440, 1000],
    [1920, 1080],
  ]) {
    const entry = { width, height, checks: [], errors: [], imageRequests: [] };
    report.viewports.push(entry);
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: width < 768 ? 2 : 1,
      hasTouch: width <= 768,
      isMobile: width < 768,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    page.on('pageerror', (error) => entry.errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) entry.errors.push(`HTTP ${response.status()} ${response.url()}`);
      if (response.request().resourceType() === 'image') entry.imageRequests.push(response.url());
    });
    try {
      await page.goto(base, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('[data-gallery-slide]').count(), 8);
      await page.locator('[data-game-gallery]').scrollIntoViewIfNeeded();
      await active(page, 0, true);
      const initial = await page.locator('[data-gallery-slide] img').evaluateAll((images) =>
        images.map((img) => ({
          src: img.getAttribute('src'),
          srcset: img.getAttribute('srcset'),
          currentSrc: img.currentSrc,
          loading: img.loading,
          width: img.width,
          height: img.height,
        })),
      );
      assert.equal(initial[0].loading, 'lazy');
      assert(
        initial.slice(1).every((img) => !img.src && !img.srcset && !img.currentSrc),
        'Une image inactive a déjà une source',
      );
      const initialRequests = entry.imageRequests.filter((url) => /(?:0[1-8]-|game-concepts\/)/.test(url));
      assert.equal(
        initialRequests.length,
        1,
        `Images de galerie chargées avant interaction : ${initialRequests.length}`,
      );
      entry.initialRequests = initialRequests;
      entry.checks.push('Une seule capture chargée avant interaction ; sept sources différées');
      assert.equal(normalize(await page.locator('#game-gallery-disclaimer').textContent()), disclaimer);

      for (let index = 0; index < 8; index++) {
        await page.locator('[data-gallery-page]').nth(index).click();
        await active(page, index, true);
        assert.equal(
          await page.evaluate(() => document.activeElement?.getAttribute('data-gallery-page')),
          String(index),
        );
        const animations = await page
          .locator('[data-gallery-slide]')
          .nth(index)
          .evaluate((slide) => slide.getAnimations().length);
        assert.equal(animations, 0, 'Animation active malgré reduced-motion');
        if (width === 1440)
          await page.locator('[data-game-gallery]').screenshot({
            path: path.join(out, `1440-capture-${index + 1}.png`),
            style: '[data-top] { visibility: hidden !important; }',
          });
      }
      entry.checks.push('Huit captures décodées ; état aria/inert, pagination et focus stables ; reduced-motion');
      await page.locator('[data-game-gallery]').focus();
      for (const [key, expected] of [
        ['Home', 0],
        ['End', 7],
        ['ArrowRight', 0],
        ['ArrowLeft', 7],
        ['Home', 0],
      ]) {
        await page.keyboard.press(key);
        await active(page, expected);
      }
      await page.locator('[data-gallery-next]').click();
      await active(page, 1);
      assert(await page.locator('[data-gallery-next]').evaluate((button) => button === document.activeElement));
      await page.locator('[data-gallery-prev]').click();
      await active(page, 0, true);
      entry.checks.push('Boutons, flèches clavier, Home/End et bouclage');

      const overflow = await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      assert(overflow.document <= overflow.viewport, JSON.stringify(overflow));
      const imageRatio = await page
        .locator('[data-gallery-slide]:not([hidden]) .game-gallery__image')
        .evaluate((el) => {
          const box = el.getBoundingClientRect();
          return box.width / box.height;
        });
      assert(Math.abs(imageRatio - 16 / 9) < 0.01, `Ratio ${imageRatio}`);
      await page.locator('.game-gallery').screenshot({
        path: path.join(out, `${width}-gallery.png`),
        style: '[data-top] { visibility: hidden !important; }',
      });
      entry.checks.push('Aucun débordement de page ; image 16:9');

      if (width === 390) {
        const cdp = await context.newCDPSession(page);
        await page.locator('[data-gallery-slide]:not([hidden]) .game-gallery__image').scrollIntoViewIfNeeded();
        let box = await page.locator('[data-gallery-slide]:not([hidden]) .game-gallery__image').boundingBox();
        await gesture(
          cdp,
          { x: box.x + box.width * 0.8, y: box.y + box.height / 2 },
          { x: box.x + box.width * 0.2, y: box.y + box.height / 2 },
        );
        await active(page, 1, true);
        box = await page.locator('[data-gallery-slide]:not([hidden]) .game-gallery__image').boundingBox();
        const before = await page.evaluate(() => scrollY);
        await gesture(
          cdp,
          { x: box.x + box.width / 2, y: box.y + box.height * 0.8 },
          { x: box.x + box.width / 2, y: box.y + box.height * 0.2 },
        );
        await page.waitForTimeout(200);
        await active(page, 1);
        assert((await page.evaluate(() => scrollY)) > before + 10, 'Le défilement vertical tactile est bloqué');
        entry.checks.push('Swipe horizontal CDP ; défilement vertical tactile conservé');
      }

      const openButton = page.locator('[data-gallery-open]');
      await openButton.click();
      const modal = page.locator('[data-gallery-dialog]');
      assert(await modal.evaluate((element) => element.open && element.matches(':modal')));
      assert(await page.locator('[data-dialog-close]').evaluate((button) => button === document.activeElement));
      assert.equal(normalize(await page.locator('.game-gallery-dialog__disclaimer').textContent()), disclaimer);
      await page.locator('[data-dialog-image]').evaluate((image) => image.decode());
      await modal.screenshot({ path: path.join(out, `${width}-dialog.png`) });
      await page.locator('[data-dialog-zoom]').click();
      const zoom = await page.locator('[data-dialog-viewport]').evaluate((element) => ({
        width: element.clientWidth,
        scrollWidth: element.scrollWidth,
        height: element.clientHeight,
        scrollHeight: element.scrollHeight,
      }));
      assert.equal(await page.locator('[data-dialog-zoom]').getAttribute('aria-pressed'), 'true');
      assert(zoom.scrollWidth >= 1920 && zoom.scrollHeight >= 1080, `Zoom insuffisant : ${JSON.stringify(zoom)}`);
      const edges = await page.locator('[data-dialog-viewport]').evaluate((element) => {
        const image = element.querySelector('img');
        const box = element.getBoundingClientRect();
        element.scrollTo(0, 0);
        const left = image.getBoundingClientRect().left - box.left;
        element.scrollTo(99999, 99999);
        const right = image.getBoundingClientRect().right - box.right;
        const bottom = image.getBoundingClientRect().bottom - box.bottom;
        return { left, right, bottom };
      });
      assert(
        Math.abs(edges.left) < 1 && Math.abs(edges.right) < 1 && Math.abs(edges.bottom) < 1,
        `Bords inaccessibles : ${JSON.stringify(edges)}`,
      );
      await page.locator('[data-dialog-viewport]').evaluate((element) => element.scrollTo(150, 150));
      if (width < 1920)
        assert((await page.locator('[data-dialog-viewport]').evaluate((element) => element.scrollLeft)) > 0);
      await modal.screenshot({ path: path.join(out, `${width}-dialog-details.png`) });
      await page.locator('[data-dialog-next]').click();
      assert.equal(await page.locator('[data-dialog-zoom]').getAttribute('aria-pressed'), 'false');
      assert(await page.locator('[data-dialog-next]').evaluate((button) => button === document.activeElement));
      await page.keyboard.press('End');
      assert.equal(await page.locator('[data-dialog-current]').textContent(), '08');
      await page.keyboard.press('Home');
      assert.equal(await page.locator('[data-dialog-current]').textContent(), '01');
      await page.locator('[data-dialog-close]').focus();
      await page.keyboard.press('Shift+Tab');
      // Chrome peut rendre le focus à son interface ; aucun élément de la page derrière ne doit le recevoir.
      assert(
        await modal.evaluate((element) => !document.hasFocus() || element.contains(document.activeElement)),
        'Le focus atteint la page derrière le dialog',
      );
      await page.keyboard.press('Tab');
      assert(
        await modal.evaluate((element) => element.contains(document.activeElement)),
        'Le focus ne revient pas dans le dialog',
      );
      const dialogOverflow = await modal.evaluate((element) => ({
        width: element.clientWidth,
        scroll: element.scrollWidth,
      }));
      assert(dialogOverflow.scroll <= dialogOverflow.width, `Débordement modal ${JSON.stringify(dialogOverflow)}`);
      await page.keyboard.press('Escape');
      assert.equal(await modal.evaluate((element) => element.open), false);
      // L’événement natif close est distribué après la fermeture et restaure le défilement.
      await page.waitForFunction(() => document.body.style.overflow === '');
      assert(await openButton.evaluate((button) => button === document.activeElement));
      assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      await active(page, 0, true);
      entry.checks.push('Dialog natif, focus piégé, zoom/pan 1920×1080, navigation, Échap et retour du focus');
      assert.deepEqual(entry.errors, []);
      console.log(`${width}px : OK (${entry.checks.length} groupes de contrôles)`);
    } catch (error) {
      entry.failure = error.stack;
      report.failures.push(`${width}px : ${error.message}`);
      console.error(`${width}px : ${error.message}`);
      await page.screenshot({ path: path.join(out, `${width}-failure.png`), fullPage: true }).catch(() => {});
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  await writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
}
if (report.failures.length) throw new Error(report.failures.join('\n'));
console.log(`Rapport et captures : ${path.relative(root, out)}`);
