/** Prépare les JPG depuis les maîtres locaux, sans réseau ni réétalonnage. */
import sharp from 'sharp';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'docs/visuels-production.json'), 'utf8'));
for (const asset of manifest.assets) {
  const source = path.join(root, asset.master);
  const destination = path.join(root, asset.output);
  // Conserver la définition native ; ne jamais inventer des pixels par agrandissement.
  const info = await sharp(source).rotate().jpeg({ quality: 90, progressive: true, mozjpeg: true }).toFile(destination);
  const { size } = await stat(destination);
  console.log(`${asset.file}: ${info.width}×${info.height}, ${Math.round(size / 1024)} Ko`);
}
