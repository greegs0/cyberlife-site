/**
 * Textes des pages annexes : crédits et page introuvable.
 */

export const credits = {
  metaTitle: 'Crédits',
  metaDescription:
    'Provenance des illustrations conceptuelles, conditions d’utilisation, police et outils du site CyberLife.',
  title: 'Crédits',
  intro:
    'D’où viennent les scènes, la police et les outils de CyberLife. Les images explorent un univers de fiction : elles ne montrent pas un jeu déjà développé.',
  photos: {
    title: 'Scènes conceptuelles',
    note: 'Série « Après le travail », créée avec l’outil image_gen d’OpenAI. Du premier bureau au studio professionnel, la progression est construite par éditions d’images de référence.',
    by: 'Photographie de',
    original: 'Voir l’original',
    usage: 'Utilisée pour',
  },
  teaser: {
    title: 'Le teaser',
    note: 'Un court film d’intention d’une minute vingt.',
    lines: [
      'Tourné et monté par l’équipe fondatrice durant la phase d’idéation pour illustrer le constat de départ du projet.',
      'L’image d’aperçu du lecteur est extraite directement du film. Les interfaces, messages et exemples d’hameçonnage mis en scène sont fictifs.',
    ],
  },
  generation: {
    text: 'Les huit scènes de la série « Après le travail » ont été générées pour le site le 30 novembre 2026, puis sélectionnées et préparées pour leur affichage web. Les lieux et John sont fictifs. Aucun portrait de membre de l’équipe n’a été généré.',
    model:
      'Outil utilisé : image_gen d’OpenAI. L’outil ne fournit pas l’identifiant de sa version de modèle ; aucune version particulière n’est revendiquée.',
    interfaces:
      'Les trois exemples de boutique sont construits en HTML et CSS avec des données fictives. Dans la galerie « CyberLife en images », le HUD et les applications sont composés en HTML, CSS et SVG, puis exportés sur des fonds 3D générés. Tous les noms, données de mission et interfaces sont fictifs. Le logotype du site conserve ses tracés d’origine.',
  },
  font: {
    title: 'Police',
    name: 'Archivo',
    text: 'Titres, textes et logotype. Auto-hébergée, réduite aux caractères du français.',
    author: 'The Archivo Project Authors (Omnibus-Type)',
    licence: 'SIL Open Font License 1.1',
    licenceFile: '/licences/OFL-Archivo.txt',
    href: 'https://github.com/Omnibus-Type/Archivo',
  },
  tools: {
    title: 'Outils',
    items: [
      { name: 'Astro', licence: 'licence MIT', href: 'https://astro.build' },
      { name: 'Tailwind CSS', licence: 'licence MIT', href: 'https://tailwindcss.com' },
    ],
  },
  site: {
    title: 'Le site',
    lines: [
      'Ce site présente un projet étudiant : CyberLife, projet de fin d’études mené à Epitech. Il est hébergé par GitHub Pages.',
      'Il ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience.',
      'John et son histoire sont des éléments de fiction.',
    ],
  },
  back: 'Retour à l’accueil',
};

export const notFound = {
  metaTitle: 'Page introuvable',
  title: 'Cette page n’est pas rentrée ce soir.',
  text: 'L’adresse ne mène nulle part, ou la page a déménagé. Le reste du site, lui, est toujours éclairé.',
  back: 'Retour à l’accueil',
};
