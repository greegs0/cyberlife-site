/**
 * Vectorise le logotype CyberLife (variante F, « ton sur ton ») et ses déclinaisons.
 *
 *   npm run logo
 *
 * Le logotype : CYBERLIFE en capitales Archivo, largeur 125.
 *  · CYBER en graisse 300, gris : le monde numérique ;
 *  · LIFE en graisse 800, blanc cassé : la vie.
 * Réglages optiques : CYBER agrandi de 1,2 % (son trait fin paraît plus petit),
 * approche de 6 %, écart R|L égal à l'écart moyen des lettres des deux mots.
 * Une version « petite taille » (sous 24 px de haut) nourrit le trait fin et
 * ouvre l'approche. Le monogramme CL sert aux icônes et au favicon.
 *
 * Sorties :
 *  · src/data/logo.ts       : tracés et cadrages, pour le composant Logo ;
 *  · brand/*.svg            : fichiers maîtres (sombre, clair, blanc, noir…) ;
 *  · public/favicon.svg     : le monogramme petite taille.
 * Les PNG (bannière, icônes, image de partage) : `npm run brand`.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as hb from 'harfbuzzjs';
import subsetFont from 'subset-font';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');

export const COLORS = {
  night: '#0a0b0d',
  ink: '#ecebe7',
  grey: '#8f8e8a',
  greySmall: '#a8a7a1',
  paper: '#f1efea',
  inkOnPaper: '#131416',
  greyOnPaper: '#6e6d68',
  greySmallOnPaper: '#64635e',
};

const fontData = await readFile(SOURCE);
const cache = new Map();
async function instance(wght, wdth = 125) {
  const key = `${wdth}/${wght}`;
  if (!cache.has(key)) {
    const ttf = await subsetFont(fontData, 'CYBERLIFE', { targetFormat: 'truetype', variationAxes: { wdth, wght } });
    const face = new hb.Face(new hb.Blob(ttf), 0);
    cache.set(key, { font: new hb.Font(face), upem: face.upem });
  }
  return cache.get(key);
}

const fmt = (n) => (Math.round(n * 100) / 100).toString();

function shape(font, text) {
  const buffer = new hb.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  hb.shape(font, buffer);
  const pos = buffer.getGlyphPositions();
  return buffer.getGlyphInfos().map((info, i) => ({ pos: pos[i], cmds: font.glyphToJson(info.codepoint) }));
}
function bbox(cmds) {
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const c of cmds)
    for (let k = 0; k < c.values.length; k += 2) {
      x0 = Math.min(x0, c.values[k]);
      x1 = Math.max(x1, c.values[k]);
      y0 = Math.min(y0, c.values[k + 1]);
      y1 = Math.max(y1, c.values[k + 1]);
    }
  return { x0, y0, x1, y1 };
}
function pathOf(cmds, dx, s = 1) {
  let d = '';
  for (const c of cmds) {
    const pts = [];
    for (let k = 0; k < c.values.length; k += 2) pts.push(`${fmt(dx + c.values[k] * s)} ${fmt(-c.values[k + 1] * s)}`);
    d += c.type + pts.join(' ');
  }
  return d;
}
/** Compose un texte ; renvoie le tracé et les boîtes des lettres */
function set(inst, text, { x = 0, tracking = 0, scale = 1 } = {}) {
  let cx = x,
    d = '';
  const boxes = [];
  for (const g of shape(inst.font, text)) {
    const b = bbox(g.cmds);
    boxes.push({ x0: cx + b.x0 * scale, x1: cx + b.x1 * scale });
    d += pathOf(g.cmds, cx + g.pos.xOffset * scale, scale);
    cx += (g.pos.xAdvance + tracking) * scale;
  }
  return { d, boxes, x0: boxes[0].x0, x1: boxes.at(-1).x1 };
}
const meanGap = (boxes) => boxes.slice(1).reduce((s, b, i) => s + b.x0 - boxes[i].x1, 0) / (boxes.length - 1);

async function wordmark({ thin, bold, track, optical }) {
  const a = await instance(thin),
    b = await instance(bold);
  const cyber = set(a, 'CYBER', { tracking: track * a.upem, scale: optical });
  const probe = set(b, 'LIFE', { tracking: track * b.upem });
  const gap = (meanGap(cyber.boxes) + meanGap(probe.boxes)) / 2;
  const life = set(b, 'LIFE', { tracking: track * b.upem, x: cyber.x1 + gap - probe.x0 });
  return frame([cyber.d, life.d]);
}
async function monogram({ thin, bold, gap }) {
  const c = set(await instance(thin), 'C');
  const bi = await instance(bold);
  const probe = set(bi, 'L');
  const l = set(bi, 'L', { x: c.x1 + (c.x1 - c.x0) * gap - probe.x0 });
  return frame([c.d, l.d]);
}
/** Cadre serré autour des tracés : origine ramenée à 0, viewBox exacte */
function frame(paths) {
  const nums = paths
    .join(' ')
    .match(/-?[\d.]+/g)
    .map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0),
    ys = nums.filter((_, i) => i % 2 === 1);
  const minX = Math.min(...xs),
    minY = Math.min(...ys);
  const shift = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${fmt(x - minX)} ${fmt(y - minY)}`);
  const width = Math.ceil(Math.max(...xs) - minX),
    height = Math.ceil(Math.max(...ys) - minY);
  return { width, height, paths: paths.map(shift) };
}

const logos = {
  standard: await wordmark({ thin: 300, bold: 800, track: 0.06, optical: 1.012 }),
  small: await wordmark({ thin: 420, bold: 820, track: 0.075, optical: 1 }),
  monogram: await monogram({ thin: 300, bold: 820, gap: 0.1 }),
  monogramSmall: await monogram({ thin: 540, bold: 900, gap: 0.08 }),
};

// Données du composant Logo
const ts = `/**
 * Tracés du logotype CyberLife (généré par \`npm run logo\`, ne pas modifier à la main).
 * paths[0] : CYBER (ou C), paths[1] : LIFE (ou L).
 */
export interface LogoShape {
  width: number;
  height: number;
  paths: [string, string];
}

${Object.entries(logos)
  .map(
    ([k, v]) =>
      `export const ${k}: LogoShape = ${JSON.stringify({ width: v.width, height: v.height, paths: v.paths })};`,
  )
  .join('\n\n')}
`;
await writeFile(path.join(root, 'src/data/logo.ts'), ts);

// Fichiers maîtres
const svg = (shape, [first, second], pad = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${shape.width + 2 * pad} ${shape.height + 2 * pad}"><path fill="${first}" d="${shape.paths[0]}"/><path fill="${second}" d="${shape.paths[1]}"/></svg>\n`;
/** Monogramme dans une tuile carrée arrondie */
function tile(shape, colors, { size = 0.46, radius = 0.22, bg = COLORS.night } = {}) {
  const S = 1000;
  const k = (S * size) / Math.max(shape.height, shape.width * 0.8);
  const ox = (S - shape.width * k) / 2,
    oy = (S - shape.height * k) / 2;
  const tr = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${fmt(ox + x * k)} ${fmt(oy + y * k)}`);
  const back = bg ? `<rect width="${S}" height="${S}" rx="${S * radius}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">${back}<path fill="${colors[0]}" d="${tr(shape.paths[0])}"/><path fill="${colors[1]}" d="${tr(shape.paths[1])}"/></svg>\n`;
}
const brand = path.join(root, 'brand');
await mkdir(brand, { recursive: true });
const files = {
  'logotype-sombre.svg': svg(logos.standard, [COLORS.grey, COLORS.ink]),
  'logotype-clair.svg': svg(logos.standard, [COLORS.greyOnPaper, COLORS.inkOnPaper]),
  'logotype-petit-sombre.svg': svg(logos.small, [COLORS.greySmall, COLORS.ink]),
  'logotype-petit-clair.svg': svg(logos.small, [COLORS.greySmallOnPaper, COLORS.inkOnPaper]),
  'logotype-blanc.svg': svg(logos.standard, ['#ffffff', '#ffffff']),
  'logotype-noir.svg': svg(logos.standard, ['#000000', '#000000']),
  'monogramme.svg': tile(logos.monogram, [COLORS.grey, COLORS.ink], { size: 0.44 }),
  'monogramme-petit.svg': tile(logos.monogramSmall, [COLORS.greySmall, COLORS.ink], { size: 0.56, radius: 0.18 }),
};
for (const [name, content] of Object.entries(files)) await writeFile(path.join(brand, name), content);
await writeFile(path.join(root, 'public/favicon.svg'), files['monogramme-petit.svg']);
console.log(
  Object.entries(logos)
    .map(([k, v]) => `${k} ${v.width}×${v.height}`)
    .join(' · '),
);
