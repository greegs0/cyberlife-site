/**
 * Adresses internes tenant compte du chemin de base.
 *
 * Sur GitHub Pages, le site vit sous /nom-du-depot/ : tout lien interne et tout
 * fichier de `public/` doit passer par `withBase()`. Les images importées et les
 * feuilles de style sont déjà gérées par Astro.
 *
 *   withBase('/projet/')         → '/nom-du-depot/projet/'
 *   withBase('/projet/#equipe')  → '/nom-du-depot/projet/#equipe'
 *   withBase('#chapitre-01')     → '#chapitre-01'   (ancre de la page courante)
 *   withBase('https://…')        → inchangé
 */

const BASE: string = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function withBase(path: string): string {
  if (EXTERNAL.test(path)) return path;
  return BASE + path.replace(/^\/+/, '');
}

/** Adresse absolue (balises canonical, Open Graph, sitemap). */
export function absoluteUrl(path: string): string {
  const site = import.meta.env.SITE ?? 'http://localhost:4321';
  // `path` peut déjà contenir le chemin de base (Astro.url.pathname) ou non.
  const withBasePath = path.startsWith(BASE) ? path : withBase(path);
  return new URL(withBasePath, site).href;
}
