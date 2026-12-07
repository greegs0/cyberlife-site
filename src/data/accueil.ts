/**
 * Les textes de la page d'accueil, section par section.
 *
 * Règles d'écriture :
 *  · espaces ordinaires (la typographie française est posée au build par `fr()`) ;
 *  · uniquement des faits du dossier ou des intentions présentées comme telles ;
 *  · ce qui n'existe pas encore est dit « à venir », jamais inventé.
 */

import { hasTeaser } from '@/data/site';

export const nav = [
  ...(hasTeaser ? [{ href: '#teaser', label: 'Teaser' }] : []),
  { href: '#probleme', label: 'Le problème' },
  { href: '#jeu', label: 'Le jeu' },
  { href: '#avancement', label: 'Avancement' },
  { href: '#equipe', label: 'L’équipe' },
  { href: '#faq', label: 'FAQ' },
];

export const labels = {
  skip: 'Aller au contenu',
  write: 'Nous écrire',
  menu: 'Menu',
  close: 'Fermer',
  home: 'CyberLife, accueil',
};

export const hero = {
  status: 'Projet de fin d’études Epitech, en phase d’idéation',
  title: ['Une vie à reconstruire.', 'Un monde numérique à comprendre.'],
  lede: 'CyberLife est un projet de jeu de simulation. John part de rien : un studio, des factures, un vieil ordinateur. Pour s’en sortir, il apprend la cybersécurité, et le joueur apprend avec lui.',
  discover: 'Découvrir le projet',
};

export const teaser = {
  id: 'teaser',
  label: 'Teaser officiel',
  title: 'Pourquoi CyberLife. En une minute vingt.',
  text: 'Vouloir comprendre la cybersécurité, se heurter au jargon, décrocher avant d’avoir commencé : ce court film réalisé par l’équipe pose le point de départ du projet.',
  play: 'Lire le teaser',
  playAria: 'Lire le teaser de CyberLife (1 minute 20)',
  youtubeTitle: 'Teaser officiel de CyberLife',
  duration: '1 min 20 s',
  caption: 'Film d’intention tourné par l’équipe fondatrice durant la phase d’idéation.',
};

export const probleme = {
  id: 'probleme',
  title: 'La cybersécurité concerne tout le monde. Elle parle pourtant une langue que peu de gens comprennent.',
  text: 'Mots de passe, arnaques, données personnelles : chacun y est exposé, mais le sujet reste réservé à ceux qui en maîtrisent déjà le vocabulaire. Des cours existent. Il manque une porte d’entrée qui donne envie d’aller plus loin.',
  hypothesisLabel: 'Notre hypothèse',
  hypothesis: 'On apprend mieux ce qu’on a envie de continuer. Un jeu peut donner cette envie.',
};

export const jeu = {
  id: 'jeu',
  title: 'Un jeu où apprendre la cybersécurité fait avancer une vie.',
  text: [
    'Le joueur incarne John, qui repart de zéro. Un logement à garder, un budget à tenir, une carrière à construire : sa vie compte autant que ce qui se passe sur son écran.',
    'Chaque notion comprise ouvre de nouvelles missions. Chaque mission réussie finit par se voir dans son quotidien.',
  ],
  loop: {
    title: 'La boucle de jeu',
    steps: [
      { title: 'Apprendre', text: 'Une notion à la fois.' },
      { title: 'Réussir des missions', text: 'En Red Team ou en Blue Team.' },
      { title: 'Gagner argent et réputation', text: 'Chaque mission compte.' },
      { title: 'Améliorer son quotidien', text: 'Matériel, bureau, logement.' },
    ],
    again: 'Et l’on recommence, un cran plus haut.',
  },
  philosophy: 'Le personnage évolue parce que le joueur évolue réellement.',
  pillarsTitle: 'Six piliers',
  pillars: [
    {
      title: 'Simulation de vie',
      text: 'Un logement, un budget, un quotidien à tenir : la vie de John doit compter autant que ce qui se passe sur son écran.',
    },
    {
      title: 'Simulation de carrière',
      text: 'Partir de rien, décrocher ses premières missions, bâtir une réputation : un métier qui se construit étape par étape.',
    },
    {
      title: 'Apprentissage de la cybersécurité',
      text: 'Des notions acquises progressivement, en jouant. Apprendre n’est pas un supplément : c’est ce qui fait avancer.',
    },
    {
      title: 'Progression matérielle',
      text: 'L’ordinateur, le bureau, le logement : chaque mission réussie finit par se voir dans le décor.',
    },
    {
      title: 'Continuité narrative',
      text: 'Les affaires du début reviennent plus tard, quand le joueur a acquis de quoi les comprendre et les résoudre.',
    },
    {
      title: 'Missions techniques',
      text: 'Red Team pour trouver les failles, Blue Team pour surveiller et protéger. Toujours dans des environnements fictifs et autorisés.',
    },
  ],
};

export const alternatives = {
  id: 'alternatives',
  title: 'Ce qui existe déjà',
  text: 'Des plateformes d’entraînement, des cours en ligne et des jeux de simulation ont ouvert la voie. Notre comparatif, et la place que CyberLife veut y prendre, sera publié ici avec notre dossier de cadrage.',
  pending: 'En cours de rédaction',
};

export const avancement = {
  id: 'avancement',
  title: 'Où en est le projet',
  text: 'CyberLife suit le parcours des projets de fin d’études d’Epitech : trois phases, sur quatre semestres. Nous sommes dans la première.',
  current: 'En cours',
  phases: [
    {
      name: 'Idéation',
      when: 'Semestre 1',
      text: 'Comprendre le problème, interroger des joueurs, vérifier que l’idée tient. En fin de semestre, une sélection retient les projets qui continuent.',
      current: true,
      items: [
        { label: 'Enquête exploratoire', done: true },
        { label: 'Identité visuelle et site', done: true },
        { label: 'Teaser', done: hasTeaser },
        { label: 'Fiches de poste pour le Mercato', done: false },
      ],
    },
    {
      name: 'Cadrage',
      when: 'Semestre 2',
      text: 'Concevoir le jeu, choisir l’architecture, découper le travail. L’équipe s’agrandit lors du Mercato Epitech.',
      current: false,
      items: [],
    },
    {
      name: 'Réalisation',
      when: 'Semestres 3 et 4',
      text: 'Développer, tester, livrer, puis faire vivre le jeu.',
      current: false,
      items: [],
    },
  ],
  done: 'Fait',
  todo: 'À venir',
};

export const equipe = {
  id: 'equipe',
  title: 'L’équipe',
  text: 'Trois fondateurs portent CyberLife. L’équipe visée compte cinq à huit personnes : il reste des chaises autour du bureau.',
  rolePending: 'Rôle à venir',
  photoPending: 'Portrait à venir',
};

export const rejoindre = {
  id: 'rejoindre',
  title: 'Rejoindre l’équipe',
  text: 'Nous recruterons lors du Mercato Epitech. Trois familles de profils nous manquent ; aucune technologie n’est imposée, puisque aucune n’est encore choisie.',
  mattersLabel: 'Ce qui compte',
  profiles: [
    {
      title: 'Gameplay et 3D temps réel',
      text: 'Vous aimez qu’un système réponde juste : une interaction, une mission, une journée entière de John.',
      matters: [
        'Le goût des systèmes de jeu et de la simulation',
        'Penser une règle, ses effets et ses abus',
        'Concevoir avant de construire',
      ],
    },
    {
      title: 'Art, 3D et technical art',
      text: 'Vous savez qu’une pièce raconte quelqu’un avant le premier mot. Vous imaginerez les lieux, la lumière et ce qui change autour de John quand il progresse.',
      matters: [
        'Un regard : la lumière, la matière, le détail juste',
        'Le sens du faisable',
        'L’envie de faire grandir un même lieu au fil du jeu',
      ],
    },
    {
      title: 'Design, narration, UI/UX',
      text: 'Vous pensez au joueur avant de penser à l’écran. Vous ferez tenir ensemble l’histoire, l’humour, l’interface et la progression des connaissances.',
      matters: ['Rendre simple sans rendre faux', 'Un humour qui ne se moque de personne', 'Le souci de qui débute'],
    },
  ],
  sheets: 'Les fiches de poste seront publiées ici pour le Mercato, avec la marche à suivre.',
  write: 'Proposer sa candidature',
  subject: 'Rejoindre CyberLife',
};

export const faq = {
  id: 'faq',
  title: 'Questions fréquentes',
  items: [
    {
      q: 'Le jeu existe-t-il déjà ?',
      a: 'Non. CyberLife est en phase d’idéation : nous définissons le problème, le public et le concept. Le développement viendra ensuite, si le projet est retenu à la sélection d’Epitech.',
    },
    {
      q: 'Quand pourra-t-on y jouer ?',
      a: 'Aucune date n’est fixée. Le projet s’étend sur quatre semestres ; nous annoncerons une date quand nous pourrons la tenir.',
    },
    {
      q: 'Faut-il s’y connaître en cybersécurité ?',
      a: 'Non. Le jeu est pensé pour des joueurs qui partent de zéro : les notions arrivent une à une, au rythme de la progression de John.',
    },
    {
      q: 'Est-ce un cours déguisé ?',
      a: 'Non. On le lancera pour s’amuser : l’humour, le quotidien de John et l’envie de progresser passent avant la leçon. Les notions, elles, seront justes.',
    },
    {
      q: 'Les missions apprennent-elles à pirater ?',
      a: 'Elles se déroulent toujours dans des environnements fictifs et autorisés : chercher des failles en Red Team, ou protéger un système en Blue Team, comme le font les professionnels.',
    },
    {
      q: 'Comment rejoindre l’équipe ?',
      a: 'Le recrutement se fera lors du Mercato Epitech. D’ici là, vous pouvez nous écrire.',
    },
  ],
};

export const contact = {
  id: 'contact',
  title: 'Écrivez-nous.',
  text: 'Une question sur le projet, l’envie de rejoindre l’équipe, un avis sur l’idée : notre adresse est juste là.',
  subject: 'CyberLife',
};

export const footer = {
  status: 'Projet de fin d’études Epitech, en phase d’idéation.',
  credits: 'Crédits',
  top: 'Haut de page',
};
