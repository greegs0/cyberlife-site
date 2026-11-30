// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Adresse du site et chemin de base.
 *
 * En local : http://localhost:4321/
 * Sur GitHub Pages : le workflow de déploiement fournit SITE_URL et BASE_PATH
 * à partir du dépôt (voir .github/workflows/deploy.yml). Rien n'est codé en dur :
 * le même code fonctionne à la racine d'un domaine comme sous /nom-du-depot/.
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Les feuilles de style, légères, sont intégrées à la page : rien ne bloque le premier affichage.
  build: { format: 'directory', inlineStylesheets: 'always' },

  integrations: [sitemap()],

  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },

  /**
   * Police auto-hébergée (API Fonts d'Astro, fournisseur local) : un sous-ensemble
   * d'Archivo, variable en largeur (100 à 125) et en graisse (400 à 700),
   * généré par `npm run fonts`. Astro produit la règle @font-face, une police de
   * repli ajustée à ses métriques (rien ne saute au chargement) et le préchargement.
   */
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/archivo.woff2'], weight: '400 700', stretch: '100% 125%', style: 'normal' },
        ],
      },
    },
  ],
});
