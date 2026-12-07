/**
 * Configuration générale du site.
 *
 * Tout ce qui peut changer sans toucher au code vit ici : identité, contact,
 * teaser. Un champ laissé vide n'affiche rien : le site ne présente jamais un
 * lien ou un bouton qui ne mène nulle part.
 */

export const site = {
  name: 'CyberLife',
  /** Balise <title> de l'accueil */
  title: 'CyberLife · Une vie à reconstruire. Un monde numérique à comprendre.',
  /**
   * Méta description et aperçus de lien (160 caractères au plus).
   * Le jeu n'existe pas encore : il se décrit comme un projet.
   */
  description:
    'CyberLife, projet de jeu vidéo : une simulation de vie et de carrière où l’on apprend la cybersécurité en jouant. Projet de fin d’études Epitech.',
  locale: 'fr_FR',
  lang: 'fr',

  contact: {
    /** Adresse du bouton « Nous écrire ». Vide = bouton masqué partout. */
    email: 'gregory2.lefebvre@epitech.eu',
    /** Fiche du projet sur innovation.epitech.eu. Vide = lien masqué. */
    innovation: '',
  },

  /**
   * Teaser officiel. Tant que rien n'est renseigné, aucune section vidéo
   * n'apparaît. Renseigner l'UN des deux champs.
   */
  teaser: {
    /** Identifiant d'une vidéo YouTube (la partie après « v= »), chargée au clic */
    youtubeId: '',
    /** Chemin d'un fichier vidéo placé dans public/, par exemple "/teaser.mp4" */
    file: '/teaser.mp4',
  },
};

export const hasTeaser: boolean = Boolean(site.teaser.youtubeId || site.teaser.file);

/** Lien « Nous écrire », avec un objet prérempli. Chaîne vide si aucune adresse. */
export function mailto(subject = 'CyberLife'): string {
  if (!site.contact.email) return '';
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
