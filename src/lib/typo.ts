/**
 * Micro-typographie française appliquée au moment du build.
 *
 * Les textes des fichiers `src/data/*` s'écrivent avec des espaces ordinaires ;
 * `fr()` pose les espaces insécables là où le français les exige, pour qu'aucun
 * signe double ne se retrouve seul en début de ligne.
 *
 * On utilise l'espace insécable classique (U+00A0) : l'espace fine (U+202F)
 * n'existe pas dans les polices embarquées.
 */

const NBSP = ' ';

export function fr(text: string): string {
  return (
    text
      // apostrophes droites → apostrophes typographiques
      .replace(/(\p{L})'(\p{L})/gu, '$1’$2')
      // signes doubles : ; ! ? et guillemet fermant
      .replace(/ ([;:!?»])/g, `${NBSP}$1`)
      // guillemet ouvrant
      .replace(/« /g, `«${NBSP}`)
      // tiret d'incise suivi d'un mot : on garde le tiret avec ce qui précède
      .replace(/ — /g, `${NBSP}— `)
      // unités et symboles
      .replace(/(\d) (€|%|h|min|s|Go|Mo|Ko|ans|an|mois|jours|jour)(?![\p{L}])/gu, `$1${NBSP}$2`)
      // milliers : 4 870 → insécable entre les groupes de chiffres
      .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
  );
}
