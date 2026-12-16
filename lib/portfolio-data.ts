export type ProjectCategory = 'all' | 'fullstack' | 'api' | 'design';

export type MissionType =
  | 'Application Full-Stack'
  | 'API Spring Boot / Node'
  | 'Prototype Figma & UI';

export interface ProjectItem {
  id: string;
  title: string;
  mobileTitle?: string;
  kicker: string;
  period?: string;
  summary: string;
  mobileSummary?: string;
  stack: string[];
  mobileStack?: string[];
  categories: Exclude<ProjectCategory, 'all'>[];
  architectureSummary: string;
  mobileArchitectureSummary?: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ServiceOffer {
  id: string;
  title: string;
  mobileTitle: string;
  duration: string;
  mobileDuration: string;
  description: string;
  mobileDescription: string;
  ctaLabel: string;
  missionType: MissionType;
  showOnMobileCompact?: boolean;
}

export interface TimelineEntry {
  id: string;
  title: string;
  mobileLabel: string;
  subtitle: string;
  period: string;
  mobilePeriod: string;
}

export const PORTFOLIO_ASSETS = {
  kooriPreview:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmLwGmx48fcIa-vJ-Ei0pqwL48rA6DjpWKJygNCt9_drhEhHVqcO-ShRouZmqYkVhZpUzD7xnQv3PDEnqn0KwXzPBTkG0MSMdb31yCUcMKq4qagYgypZH5uY9N8QL-2QylHTPfBqRZzjkVwNznGr9DBBCJt44NRryCgzxgMeqoUHvyO4X1gvh306KPuti3Nnt0aFuJ7Sz0Iu5STyaLMuISRcau_otPyFTM7AayamCMObyRlKzfZK8YXcfC',
  developerPortrait:
    '/images/profil.jpeg',
} as const;

export const PROJECT_FILTERS: {
  value: ProjectCategory;
  label: string;
  mobileHidden?: boolean;
}[] = [
  { value: 'all', label: 'Tous' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'api', label: 'API & Microservices' },
  { value: 'design', label: 'UX / Figma', mobileHidden: true },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sonatel-microservices',
    title: 'Applications Web & Microservices — Groupe Sonatel',
    mobileTitle: 'Applications Web & Microservices',
    kicker: 'GROUPE SONATEL · 2 ANS',
    period: '08/2023 – 08/2025',
    summary:
      "Développement et maintenance d'applications web critiques avec Spring Boot et Next.js en collaboration Agile/Scrum avec les équipes backend et design.",
    mobileSummary:
      "Développement et maintenance d'applications web sous Spring Boot et Next.js en méthodologie Agile/Scrum.",
    stack: [
      'Spring Boot',
      'Next.js',
      'Tests unitaires',
      'Jenkins',
      'Bitbucket',
      'Docker',
      'Jira',
      'Git',
      'GitHub',
    ],
    mobileStack: ['Spring Boot', 'Next.js', 'Jenkins', 'Docker', 'Git', 'GitHub'],
    categories: ['fullstack', 'api'],
    architectureSummary:
      'Services RESTful Java Spring Boot couverts par des tests unitaires, intégration continue Jenkins avec Bitbucket, conteneurisation Docker, suivi Agile sur Jira et optimisation Next.js.',
    mobileArchitectureSummary:
      'Services REST Spring Boot testés, CI/CD Jenkins & Bitbucket, Docker et front-end Next.js optimisé.',
    imageUrl: PORTFOLIO_ASSETS.kooriPreview,
    imageAlt: "Aperçu d'interface web pour les applications développées au Groupe Sonatel",
    featured: true,
  },
  {
    id: 'koori-ilab',
    title: "Application KOORI — Laboratoire d'Innovation",
    mobileTitle: 'Application KOORI',
    kicker: 'ILAB SONATEL · 6 MOIS',
    period: '2022 – 2023',
    summary:
      'Conception des maquettes UX/UI sur Figma et développement complet de la plateforme web avec Node.js, Angular et conteneurisation Docker.',
    mobileSummary:
      "Maquettage Figma et développement complet sous Node.js, Angular et Docker pour le laboratoire d'innovation.",
    stack: ['Node.js', 'Angular', 'Docker', 'Figma', 'Git', 'GitHub'],
    mobileStack: ['Node.js', 'Angular', 'Docker', 'Git', 'GitHub'],
    categories: ['fullstack', 'design'],
    architectureSummary:
      'Architecture API REST sous Node.js, interface modulaire Angular prototypée en amont sur Figma avec les équipes ILAB, et déploiement reproductible via Docker.',
    mobileArchitectureSummary:
      'API REST Node.js, interface Angular et déploiement conteneurisé Docker.',
  },
  {
    id: 'ridwan-ipm',
    title: "Plateforme de gestion d'IPM",
    mobileTitle: "Gestion d'IPM",
    kicker: 'RIDWAN GROUPE · 3 MOIS',
    period: '04/2023 – 06/2023',
    summary:
      "Conception graphique sur Figma et développement d'une application métier de gestion d'Institution de Prévoyance Maladie en Java Spring Boot et Angular.",
    mobileSummary:
      "Design Figma et application de gestion d'assurance maladie sous Java Spring Boot et Angular.",
    stack: ['Java Spring Boot', 'Angular', 'Figma', 'Git', 'GitHub'],
    mobileStack: ['Spring Boot', 'Angular', 'Git', 'GitHub'],
    categories: ['fullstack', 'api', 'design'],
    architectureSummary:
      "Modélisation de la base de données métier, exposition d'API REST sécurisées sous Spring Boot et interface de suivi Angular conçue sur Figma.",
  },
];

export const SERVICES: ServiceOffer[] = [
  {
    id: 'mvp-fullstack',
    title: 'Application Web & MVP Full-Stack',
    mobileTitle: 'Application Web & MVP',
    duration: '3 – 6 semaines',
    mobileDuration: '3–6 sem.',
    description:
      "De la maquette Figma à l'application Next.js ou Angular connectée à une API Spring Boot ou Node.js prête pour la production.",
    mobileDescription:
      "Du prototype Figma à l'application Next.js ou Angular connectée à une API Spring Boot.",
    ctaLabel: 'Cadrer un MVP',
    missionType: 'Application Full-Stack',
    showOnMobileCompact: true,
  },
  {
    id: 'backend-api',
    title: 'Architecture Backend, API & CI/CD',
    mobileTitle: 'Backend, API & Docker',
    duration: '2 – 4 semaines',
    mobileDuration: '2–4 sem.',
    description:
      "Conception d'API RESTful, microservices Spring Boot, tests unitaires, conteneurisation Docker et pipelines GitHub Actions.",
    mobileDescription:
      'Microservices Spring Boot ou Node.js, tests unitaires et pipeline GitHub Actions.',
    ctaLabel: 'Auditer mon API',
    missionType: 'API Spring Boot / Node',
    showOnMobileCompact: true,
  },
  {
    id: 'figma-ui',
    title: 'Prototypage Figma & Intégration UI',
    mobileTitle: 'Prototypage Figma & UI',
    duration: '1 – 2 semaines',
    mobileDuration: '1–2 sem.',
    description:
      'Prototypage rapide sur Figma selon les principes UX/UI et intégration front-end réactive sur Next.js ou Angular.',
    mobileDescription:
      'Prototypage Figma UX/UI et intégration front-end réactive sur Next.js ou Angular.',
    ctaLabel: 'Planifier une refonte',
    missionType: 'Prototype Figma & UI',
    showOnMobileCompact: false,
  },
];

export const EXPERIENCES: TimelineEntry[] = [
  {
    id: 'exp-sonatel',
    title: 'Développeur Full-Stack — Groupe Sonatel',
    mobileLabel: 'Full-Stack · Groupe Sonatel',
    subtitle: 'Spring Boot · Next.js · Agile/Scrum · Dakar (CDD)',
    period: '2023 – 2025',
    mobilePeriod: '2023–2025',
  },
  {
    id: 'exp-ridwan',
    title: 'Développeur Full-Stack — Ridwan Groupe',
    mobileLabel: 'Full-Stack · Ridwan Groupe',
    subtitle: 'Java Spring Boot · Angular · Figma · Dakar',
    period: '04 – 06/2023',
    mobilePeriod: '2023',
  },
  {
    id: 'exp-ilab',
    title: 'Développeur Full-Stack — Sonatel ILAB',
    mobileLabel: 'Full-Stack · Sonatel ILAB',
    subtitle: 'Node.js · Angular · Docker · Projet KOORI',
    period: '2022 – 2023',
    mobilePeriod: '2022–2023',
  },
];

export const FORMATIONS: TimelineEntry[] = [
  {
    id: 'edu-unchk',
    title: 'Certificat Développement Java-Angular',
    mobileLabel: 'Développement Java-Angular · UN-CHK',
    subtitle: 'UN-CHK (ex UVS) · Dakar',
    period: '2023 – 2024',
    mobilePeriod: '2023–2024',
  },
  {
    id: 'edu-academy',
    title: 'Certificat Développement Web et Mobile',
    mobileLabel: 'Web et Mobile · Sonatel Academy',
    subtitle: 'Sonatel Academy · Dakar',
    period: '2021 – 2022',
    mobilePeriod: '2021–2022',
  },
  {
    id: 'edu-ucad',
    title: 'Licence 3 Physique Chimie',
    mobileLabel: 'Licence 3 Physique Chimie · UCAD',
    subtitle: 'Université Cheikh Anta Diop (UCAD) · Dakar',
    period: '2018',
    mobilePeriod: '2018',
  },
];

export const MISSION_TYPES: MissionType[] = [
  'Application Full-Stack',
  'API Spring Boot / Node',
  'Prototype Figma & UI',
];

export const CONTACT_INFO = {
  email: 'abmangane12@gmail.com',
  phone: '+221 77 041 69 44',
  phoneHref: 'tel:+221770416944',
  location: 'Dakar, Sénégal · Missions à distance',
  linkedin: 'https://www.linkedin.com/in/laye-mangane',
} as const;
