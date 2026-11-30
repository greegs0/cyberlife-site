/** Prépare les fonds 3D locaux ; ne génère jamais d’image de remplacement. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const concepts = JSON.parse(await fs.readFile(path.join(root, 'src/data/game-concepts.json'), 'utf8'));
const onlyIndex = process.argv.indexOf('--only');
const only = onlyIndex >= 0 ? process.argv[onlyIndex + 1] : null;
if (onlyIndex >= 0 && !only) throw new Error('Indiquer un identifiant après --only.');
const selected = only
  ? concepts.filter((concept) => concept.id === only || concept.scene.startsWith(`${only}-`))
  : concepts;
if (!selected.length) throw new Error(`Capture inconnue : ${only}`);

const destination = path.join(root, 'src/assets/game-concepts/scenes');
await fs.mkdir(destination, { recursive: true });
for (const concept of selected) {
  const master = path.join(root, 'src/assets/game-concepts/masters/scenes', concept.scene.replace(/\.jpg$/, '.png'));
  try {
    await fs.access(master);
  } catch {
    throw new Error(`Scène générée manquante : ${master}. Aucun visuel de substitution n’est créé.`);
  }
  await sharp(master)
    .resize(1920, 1080, { fit: 'cover', position: 'centre' })
    .flatten({ background: '#0a0b0d' })
    .jpeg({ quality: 95, mozjpeg: true })
    .toFile(path.join(destination, concept.scene));
  console.log(`${concept.scene} — 1920 × 1080`);
}
