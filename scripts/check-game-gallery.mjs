/** Vérifie les flèches, le clavier et le swipe de la galerie dans Chrome. */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.GALLERY_BASE_URL || 'http://localhost:4321/';
const label = process.env.GALLERY_LABEL || 'dev';
assert.match(label, /^[a-z0-9-]+$/);
const output = path.join(root, 'docs/verification/game-concepts', label);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function gesture(cdp, start, end) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...start, id: 0 }] });
  for (let step = 1; step <= 6; step++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [
        { x: start.x + ((end.x - start.x) * step) / 6, y: start.y + ((end.y - start.y) * step) / 6, id: 0 },
      ],
    });
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

try {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 1000],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: width < 768,
      isMobile: width < 768,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${response.url()}`);
    });
    try {
      const response = await page.goto(base, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200);
      const carousel = page.locator('[data-game-gallery]');
      const slides = carousel.locator('[data-gallery-slide]');
      assert.equal(await slides.count(), 8);
      assert.equal(await carousel.locator('button').count(), 2);
      await carousel.scrollIntoViewIfNeeded();
      await slides
        .nth(0)
        .locator('img')
        .evaluate((image) => image.decode());
      assert.equal(await slides.locator('img[src]').count(), 1, 'Seule la première image doit être chargée');
      const stage = await carousel.locator('.game-gallery__image').first().boundingBox();
      for (const selector of ['[data-gallery-prev]', '[data-gallery-next]']) {
        const arrow = await carousel.locator(selector).boundingBox();
        assert(Math.abs(arrow.y + arrow.height / 2 - (stage.y + stage.height / 2)) < 2, 'Flèche mal centrée');
      }
      for (let index = 1; index < 8; index++) {
        await carousel.locator('[data-gallery-next]').click();
        assert.equal(await slides.nth(index).isVisible(), true);
        assert.equal(await slides.nth(index).getAttribute('aria-hidden'), 'false');
        await slides
          .nth(index)
          .locator('img')
          .evaluate((image) => image.decode());
      }
      await carousel.locator('[data-gallery-next]').click();
      assert.equal(await slides.nth(0).isVisible(), true);
      await carousel.locator('[data-gallery-prev]').click();
      assert.equal(await slides.nth(7).isVisible(), true);
      await carousel.focus();
      await page.keyboard.press('Home');
      assert.equal(await slides.nth(0).isVisible(), true);
      await page.keyboard.press('ArrowRight');
      assert.equal(await slides.nth(1).isVisible(), true);
      await page.keyboard.press('End');
      assert.equal(await slides.nth(7).isVisible(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.deepEqual(errors, []);
      if (width === 390) {
        const cdp = await context.newCDPSession(page);
        const visibleImage = slides.nth(7).locator('.game-gallery__image');
        await visibleImage.scrollIntoViewIfNeeded();
        const box = await visibleImage.boundingBox();
        await gesture(
          cdp,
          { x: box.x + box.width * 0.8, y: box.y + box.height / 2 },
          { x: box.x + box.width * 0.2, y: box.y + box.height / 2 },
        );
        assert.equal(await slides.nth(0).isVisible(), true, 'Swipe horizontal');
      }
      await carousel.screenshot({ path: path.join(output, `${width}-fleches.png`), animations: 'disabled' });
      console.log(`${width}px : 8 images, flèches, clavier et mise en page OK`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
