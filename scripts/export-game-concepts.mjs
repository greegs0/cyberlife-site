/**
 * Compose les scènes générées et le HUD déterministe en français.
 *
 *   node scripts/export-game-concepts.mjs
 *   node scripts/export-game-concepts.mjs --only premiers-pas
 *   node scripts/export-game-concepts.mjs --only 01
 *
 * Les sources et les PNG maîtres sont conservés ; les WebP servent au site.
 * Prérequis : Google Chrome, playwright-core et sharp déjà présents au projet.
 */

import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { createGameCaptureHtml } from './game-hud.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assetDirectory = path.join(root, 'src/assets/game-concepts');
const mastersDirectory = path.join(assetDirectory, 'masters/compositions');
const source = JSON.parse(await readFile(path.join(root, 'src/data/game-concepts.json'), 'utf8'));
const captures = Array.isArray(source) ? source : source.captures;
if (!Array.isArray(captures) || !captures.length)
  throw new Error('game-concepts.json doit contenir un tableau de captures.');

const args = process.argv.slice(2);
const selectorIndex = args.findIndex((argument) => argument === '--only' || argument === '--id');
const requestedId =
  args
    .find((argument) => argument.startsWith('--only=') || argument.startsWith('--id='))
    ?.split('=')
    .slice(1)
    .join('=') ?? (selectorIndex >= 0 ? args[selectorIndex + 1] : undefined);
if (requestedId !== undefined && !/^[a-z0-9-]+$/i.test(requestedId))
  throw new Error('Le sélecteur de capture doit être un identifiant simple.');
if (selectorIndex >= 0 && !requestedId) throw new Error('--only attend un identifiant ou un numéro de capture.');
const selected = requestedId
  ? captures.filter(
      (capture, index) =>
        String(capture.id) === requestedId ||
        String(index + 1).padStart(2, '0') === requestedId ||
        String(capture.scene).startsWith(`${requestedId}-`),
    )
  : captures;
if (!selected.length) throw new Error(`Capture introuvable : ${requestedId}`);

function fileName(value, extension, label) {
  if (typeof value !== 'string' || path.basename(value) !== value || !extension.test(value)) {
    throw new Error(`${label} doit être un simple nom de fichier (${String(value)}).`);
  }
  return value;
}

const font = await readFile(path.join(root, 'src/assets/fonts/archivo.woff2'));
const fontDataUri = `data:font/woff2;base64,${font.toString('base64')}`;
await mkdir(mastersDirectory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
const report = [];

try {
  for (const capture of selected) {
    const scene = fileName(capture.scene, /\.jpe?g$/i, 'scene');
    const image = fileName(capture.image, /\.webp$/i, 'image');
    const scenePath = path.join(assetDirectory, 'scenes', scene);
    let sceneBuffer;
    try {
      sceneBuffer = await readFile(scenePath);
    } catch (error) {
      if (error.code === 'ENOENT')
        throw new Error(`Scène manquante pour ${capture.id} : ${path.relative(root, scenePath)}`);
      throw error;
    }
    const sceneDataUri = `data:image/jpeg;base64,${sceneBuffer.toString('base64')}`;
    const html = createGameCaptureHtml(capture, { sceneDataUri, fontDataUri });
    const page = await context.newPage();
    try {
      await page.setContent(html, { waitUntil: 'load' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((image) => image.decode()));
      });
      const issues = await page.evaluate(() => {
        const issues = [];
        for (const selector of ['.quests', '.application', '.phone']) {
          const element = document.querySelector(selector);
          if (
            element &&
            (element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1)
          )
            issues.push(`Débordement ${selector}`);
        }
        if (!document.fonts.check('16px Archivo')) issues.push('Police Archivo non chargée');
        return issues;
      });
      if (issues.length) throw new Error(`Capture ${capture.id} : ${issues.join(', ')}`);
      let png = await page.screenshot({ type: 'png', animations: 'disabled' });
      if (capture.id === 'boutique-compromise') {
        // L'écran occupe moins de 200 pixels de large : le suréchantillonnage
        // améliore ses caractères et sa perspective sans modifier le reste du HUD.
        const detailedContext = await browser.newContext({
          viewport: { width: 1920, height: 1080 },
          deviceScaleFactor: 3,
          reducedMotion: 'reduce',
        });
        try {
          const detailedPage = await detailedContext.newPage();
          await detailedPage.setContent(html, { waitUntil: 'load' });
          await detailedPage.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all([...document.images].map((image) => image.decode()));
          });
          const detailed = await detailedPage.screenshot({ type: 'png', animations: 'disabled' });
          const screen = await sharp(detailed)
            .resize(1920, 1080, { kernel: 'lanczos3' })
            .extract({ left: 1053, top: 372, width: 210, height: 170 })
            .png()
            .toBuffer();
          png = await sharp(png)
            .composite([{ input: screen, left: 1053, top: 372 }])
            .png()
            .toBuffer();
        } finally {
          await detailedContext.close();
        }
      }
      const stem = image.replace(/\.webp$/i, '');
      const pngPath = path.join(mastersDirectory, `${stem}.png`);
      const imagePath = path.join(assetDirectory, image);
      await writeFile(pngPath, png);
      const output = await sharp(png).webp({ quality: 90, effort: 6, smartSubsample: true }).toBuffer();
      await writeFile(imagePath, output);
      const metadata = await sharp(output).metadata();
      report.push({
        id: capture.id,
        source: scene,
        image,
        width: metadata.width,
        height: metadata.height,
        bytes: output.length,
        master: path.relative(assetDirectory, pngPath),
      });
      console.log(
        `${capture.id} · ${image} · ${metadata.width}×${metadata.height} · ${(output.length / 1024).toFixed(0)} Ko`,
      );
    } finally {
      await page.close();
    }
  }
  await writeFile(
    path.join(mastersDirectory, requestedId ? `export-report-${requestedId}.json` : 'export-report.json'),
    `${JSON.stringify(report, null, 2)}\n`,
  );
} finally {
  await context.close();
  await browser.close();
}

console.log(
  `${report.length} capture${report.length > 1 ? 's' : ''} exportée${report.length > 1 ? 's' : ''} ; PNG maîtres conservés dans ${path.relative(root, mastersDirectory)}.`,
);
