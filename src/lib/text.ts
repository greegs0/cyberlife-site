/**
 * Petits outils de texte pour les composants.
 *
 * Convention d'écriture dans `src/data/*` : `*mot*` marque une emphase
 * (rendue en italique serif). Tout le reste est du texte brut, échappé.
 */

import { fr } from './typo';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (char) => ESCAPES[char] ?? char);
}

/** "Une vie *ordinaire*" → "Une vie <em>ordinaire</em>" (HTML sûr, typographie française). */
export function rich(value: string): string {
  return escapeHtml(fr(value)).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Retire les marqueurs d'emphase : pour les attributs (title, aria-label, méta). */
export function plain(value: string): string {
  return fr(value).replace(/\*([^*]+)\*/g, '$1');
}
