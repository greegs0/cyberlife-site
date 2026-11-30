/**
 * Exporte les images de l'identité à partir des fichiers maîtres :
 *
 *   npm run brand
 *
 *  · brand/banner.png        : la bannière (3 000 × 1 000), pour la plateforme Epitech ;
 *  · brand/monogramme.png    : le monogramme CL (1 024 × 1 024) ;
 *  · public/og.jpg           : l'image de partage (1 200 × 630) ;
 *  · public/apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico.
 *
 * À relancer après `npm run logo` ou un changement de photo.
 * Prérequis : Google Chrome installé (Playwright l'utilise sans rien télécharger).
 */

import { chromium } from 'playwright-core';
import { mkdtemp, readFile, writeFile, copyFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = await mkdtemp(path.join(tmpdir(), 'cyberlife-brand-'));
await copyFile(path.join(root, 'src/assets/photos/retour-chez-soi.jpg'), path.join(tmp, 'trajet.jpg'));
await copyFile(path.join(root, 'brand/logotype-sombre.svg'), path.join(tmp, 'logotype.svg'));
await copyFile(path.join(root, 'src/assets/fonts/archivo.woff2'), path.join(tmp, 'archivo.woff2'));

const monogram = await readFile(path.join(root, 'brand/monogramme.svg'), 'utf8');
const monogramSmall = await readFile(path.join(root, 'brand/monogramme-petit.svg'), 'utf8');
// Pour les icônes d'appareil : carré plein (le système arrondit lui-même)
const square = (svg) => svg.replace(/rx="[\d.]+"/, 'rx="0"');

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function shoot(name, html, { width, height, scale = 1, type = 'png', quality, transparent = false }) {
  const file = path.join(tmp, `${name}.html`);
  await writeFile(file, html);
  const page = await (await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale })).newPage();
  await page.goto(`file://${file}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const buffer = await page.screenshot({ type, quality, omitBackground: transparent });
  await page.close();
  return buffer;
}

/** La bannière : la photo du trajet, le logotype et l'accroche */
const banner = (w, h, { logo, tagline }) => `<!doctype html><html><head><style>
@font-face{font-family:Archivo;src:url(archivo.woff2) format('woff2');font-weight:400 700;font-stretch:100% 125%}
*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden;background:#0a0b0d;font-family:Archivo,sans-serif}
.b{position:relative;width:100%;height:100%;overflow:hidden}
.ph{position:absolute;width:100%;height:100%;object-fit:cover;object-position:50% 55%}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,11,13,.05) 15%,rgba(10,11,13,.15) 35%,rgba(10,11,13,.75) 58%,rgba(10,11,13,.94) 100%),linear-gradient(0deg,rgba(10,11,13,.35),rgba(10,11,13,0) 40%)}
.in{position:absolute;left:52%;top:50%;translate:0 -50%;width:${logo}%}
.in img{display:block;width:100%}
.in p{margin-top:7%;font-size:${tagline}px;line-height:1.5;letter-spacing:.01em;color:#b9b8b3}
.in span{display:block}
</style></head><body><div class="b"><img class="ph" src="trajet.jpg"><div class="sh"></div>
<div class="in"><img src="logotype.svg"><p><span>Une vie à reconstruire.</span><span>Un monde numérique à comprendre.</span></p></div></div></body></html>`;

const icon = (svg, size) =>
  `<!doctype html><html><body style="margin:0;background:transparent"><div style="width:${size}px;height:${size}px">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div></body></html>`;

const out = {
  'brand/banner.png': await shoot('banner', banner(1500, 500, { logo: 41.5, tagline: 23 }), {
    width: 1500,
    height: 500,
    scale: 2,
  }),
  'public/og.jpg': await shoot('og', banner(1200, 630, { logo: 41.5, tagline: 22 }), {
    width: 1200,
    height: 630,
    type: 'jpeg',
    quality: 82,
  }),
  'brand/monogramme.png': await shoot('mono', icon(monogram, 1024), { width: 1024, height: 1024, transparent: true }),
  'public/apple-touch-icon.png': await shoot('apple', icon(square(monogramSmall), 180), { width: 180, height: 180 }),
  'public/icon-192.png': await shoot('i192', icon(square(monogramSmall), 192), { width: 192, height: 192 }),
  'public/icon-512.png': await shoot('i512', icon(square(monogram), 512), { width: 512, height: 512 }),
};
const fav16 = await shoot('f16', icon(monogramSmall, 16), { width: 16, height: 16, transparent: true });
const fav32 = await shoot('f32', icon(monogramSmall, 32), { width: 32, height: 32, transparent: true });
await browser.close();

/** favicon.ico : conteneur ICO qui embarque deux PNG (16 et 32 px) */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}
out['public/favicon.ico'] = ico([
  { size: 16, data: fav16 },
  { size: 32, data: fav32 },
]);

for (const [name, data] of Object.entries(out)) {
  await writeFile(path.join(root, name), data);
  console.log(`${name.padEnd(28)} ${(data.length / 1024).toFixed(0)} Ko`);
}
