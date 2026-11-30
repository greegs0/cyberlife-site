import type { APIRoute } from 'astro';
import { absoluteUrl } from '@/lib/url';

/** robots.txt généré : il pointe vers le plan du site, quel que soit le chemin de base. */
export const GET: APIRoute = () => {
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
