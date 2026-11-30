/**
 * Génère la police du site : un sous-ensemble sur mesure d'Archivo, bien plus
 * léger que le fichier d'origine.
 *
 *   npm run fonts
 *
 * Source : paquet Fontsource @fontsource-variable/archivo (licence SIL Open
 * Font License 1.1). Sortie : src/assets/fonts/archivo.woff2, fichier versionné.
 * Ce script ne sert que si l'on change le jeu de caractères ou les plages d'axes.
 *
 * Archivo est une police variable à deux axes. On garde :
 *  · la largeur (wdth) de 100 à 125 : 100 pour le texte, 112 pour les titres ;
 *    le logotype, lui, est vectorisé (src/assets/brand/) et n'utilise pas ce fichier ;
 *  · la graisse (wght) de 400 à 700.
 */

import subsetFont from 'subset-font';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'assets', 'fonts');
const source = path.join(
  root,
  'node_modules',
  '@fontsource-variable',
  'archivo',
  'files',
  'archivo-latin-wdth-normal.woff2',
);

// Tout ce qu'un texte français du site peut contenir.
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const accents = 'àâäæçéèêëîïôöœùûüÿÀÂÄÆÇÉÈÊËÎÏÔÖŒÙÛÜ';
const punctuation = '«»‹›‘’“”‚„–—…·•°€£×÷±−§©®™¹²³½¼¾′″→←↗';
const spaces = ' '; // espace insécable (U+00A0)
const CHARSET = ascii + accents + punctuation + spaces;

await mkdir(outDir, { recursive: true });
const input = await readFile(source);
const output = await subsetFont(input, CHARSET, {
  targetFormat: 'woff2',
  variationAxes: { wdth: { min: 100, max: 125 }, wght: { min: 400, max: 700 } },
});
await writeFile(path.join(outDir, 'archivo.woff2'), output);
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} Ko`;
console.log(`archivo.woff2  ${kb(input.length)} → ${kb(output.length)}`);
