/**
 * Série conceptuelle « Après le travail ». Références et crédits centralisés.
 * Pour remplacer un visuel par une vraie photographie : docs/visuels.md.
 * Les scènes sont des intentions d'univers, jamais des captures de gameplay.
 */
import type { ImageMetadata } from 'astro';
import trajet from '@/assets/photos/retour-chez-soi.jpg';
import trajetMobile from '@/assets/photos/retour-chez-soi-mobile.jpg';
import fenetres from '@/assets/photos/vies-derriere-les-fenetres.jpg';
import bureau from '@/assets/photos/john-bureau-debut.jpg';
import progression from '@/assets/photos/john-bureau-progression-v2.jpg';
import agence from '@/assets/photos/john-bureau-agence-v2.jpg';
import collectif from '@/assets/photos/atelier-collectif.jpg';
import route from '@/assets/photos/rue-vers-demain.jpg';

export type Provenance =
  | { kind: 'generated'; tool: string; date: string; conditions: { label: string; href: string } }
  | { kind: 'photograph'; author: string; source: string; licence: { label: string; href: string } };

export interface Photo {
  src: ImageMetadata;
  mobileSrc?: ImageMetadata;
  title: string;
  usage: string;
  alt: string;
  provenance: Provenance;
}

const generated: Provenance = {
  kind: 'generated',
  tool: 'Génération d’images OpenAI, outil image_gen',
  date: '2026-11-30',
  conditions: { label: 'Conditions d’utilisation OpenAI', href: 'https://openai.com/policies/eu-terms-of-use/' },
};

export const photos = {
  trajet: {
    src: trajet,
    mobileSrc: trajetMobile,
    title: 'Après le travail',
    usage: 'Accueil, partage et bannière',
    alt: 'Un homme de dos rentre dans un immeuble dont l’entrée éclaire le trottoir humide.',
    provenance: generated,
  },
  fenetres: {
    src: fenetres,
    title: 'Derrière chaque fenêtre',
    usage: 'Le problème et page 404',
    alt: 'Quelques fenêtres éclairées dans la façade nocturne d’un immeuble.',
    provenance: generated,
  },
  bureau: {
    src: bureau,
    title: 'Le point de départ',
    usage: 'Le jeu et première étape de la progression',
    alt: 'Dans une petite chambre, un ancien ordinateur beige, une chaise en bois et une lampe sur un bureau usé.',
    provenance: generated,
  },
  progression: {
    src: progression,
    title: 'Les premières missions',
    usage: 'Deuxième étape de la progression',
    alt: 'La chambre réaménagée en espace de freelance : grand bureau en chêne clair, deux écrans et fauteuil de travail confortable.',
    provenance: generated,
  },
  agence: {
    src: agence,
    title: 'Sa propre agence',
    usage: 'Troisième étape de la progression',
    alt: 'Un studio professionnel lumineux sur la ville, avec un vaste bureau en noyer, un écran ultralarge, une tour haut de gamme et des rangements intégrés.',
    provenance: generated,
  },
  brouillard: {
    src: collectif,
    title: 'Une place autour de la table',
    usage: 'Rejoindre l’équipe',
    alt: 'Une table de travail en bois, trois chaises et une lampe allumée dans un atelier donnant sur la ville.',
    provenance: generated,
  },
  route: {
    src: route,
    title: 'Le lendemain',
    usage: 'Contact et conclusion',
    alt: 'Une rue encore éclairée par les réverbères s’ouvre sur le ciel du petit matin.',
    provenance: generated,
  },
} satisfies Record<string, Photo>;

export const photoList: Photo[] = [
  photos.trajet,
  {
    ...photos.trajet,
    src: trajetMobile,
    title: 'Après le travail — cadrage mobile',
    usage: 'Accueil sur téléphone et tablette',
  },
  photos.fenetres,
  photos.bureau,
  photos.progression,
  photos.agence,
  photos.brouillard,
  photos.route,
];

export const setupStages = [
  {
    photo: photos.bureau,
    number: '01',
    title: 'Partir de peu',
    text: 'Un vieil ordinateur. Et l’envie de comprendre.',
  },
  {
    photo: photos.progression,
    number: '02',
    title: 'Vivre de ses missions',
    text: 'Un vrai poste de travail. Les premières réussites changent le quotidien.',
  },
  {
    photo: photos.agence,
    number: '03',
    title: 'Créer son agence',
    text: 'Un espace à soi, du matériel de pointe et de nouvelles ambitions.',
  },
];
