/**
 * L'équipe fondatrice.
 *
 * Si `role` est vide, la carte affiche « Rôle à venir ». Tant que `photo`
 * est absente, un emplacement sobre porte les initiales : rien n'est inventé.
 *
 * Pour ajouter une photo :
 *   1. placer le portrait dans src/assets/team/ (format 4:5, 800 px de large au moins) ;
 *   2. l'importer en haut de ce fichier :  import raul from '@/assets/team/raul.jpg';
 *   3. le renseigner :  { name: 'Raul Gonzalez', role: '…', photo: raul }
 */

import type { ImageMetadata } from 'astro';

export interface Member {
  name: string;
  /** Responsabilités dans le projet */
  role: string;
  photo?: ImageMetadata;
  /** Liens publics, facultatifs (LinkedIn, portfolio…) */
  links?: { label: string; href: string }[];
}

export const founders: Member[] = [
  { name: 'Grégory Lefebvre', role: 'Fondateur' },
  { name: 'Raul Gonzalez', role: 'Cofondateur' },
  { name: 'Alexandru Parfeni', role: 'Cofondateur' },
];

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}
