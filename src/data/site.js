import { existsSync } from 'node:fs';

export const SITE = {
  name: 'Outilpedia',
  tagline: 'Les bons outils pour créer et gagner en ligne',
  description:
    "Tests concrets et comparatifs honnêtes des outils pour créer un site, des vidéos IA, vendre en ligne et développer son activité sur Internet.",
  contactEmail: 'contact@outilpedia.com',
};

export const CATEGORIES = [
  {
    slug: 'creer-son-site',
    emoji: '🌐',
    color: '#2f80ed',
    tint: '#e8f1fe',
    img: '/img/cat-creer-son-site.webp',
    name: 'Créer son site',
    short: 'Créateurs de sites, hébergement, boutiques en ligne',
    intro:
      "Wix, Shopify, WordPress, hébergeurs : nous comparons les solutions pour lancer un site ou une boutique, selon votre budget et votre niveau.",
    tools: ['Wix', 'Shopify', 'Hostinger', 'Cloudways'],
  },
  {
    slug: 'video-et-ia',
    emoji: '🎬',
    color: '#e8573f',
    tint: '#fdece8',
    img: '/img/cat-video-et-ia.webp',
    name: 'Vidéo et IA',
    short: 'Générateurs de vidéos, voix off IA, outils YouTube',
    seoTitle: 'Montage vidéo IA : avis et comparatifs des outils (2027)',
    seoDescription: 'Pictory, InVideo, ElevenLabs, OpusClip, Submagic, vidIQ : nos avis sur les outils IA pour créer vidéos et voix off sans caméra, avec prix et limites.',
    intro:
      "Les outils d'intelligence artificielle qui permettent de produire des vidéos, des voix off et des chaînes YouTube sans être devant la caméra.",
    tools: ['InVideo AI', 'Pictory', 'ElevenLabs', 'vidIQ'],
  },
  {
    slug: 'vendre-en-ligne',
    emoji: '💰',
    color: '#0f9d6e',
    tint: '#e3f6ee',
    img: '/img/cat-vendre-en-ligne.webp',
    name: 'Vendre en ligne',
    short: 'Tunnels de vente, formations, emailing',
    intro:
      'Les plateformes tout-en-un pour vendre une formation, un produit numérique ou un service, avec tunnels de vente et emailing intégrés.',
    tools: ['Systeme.io', 'LearnyBox'],
  },
  {
    slug: 'marketing-et-seo',
    emoji: '📈',
    color: '#8b5cf6',
    tint: '#f1ebfe',
    img: '/img/cat-marketing-et-seo.webp',
    name: 'Marketing et SEO',
    short: 'Référencement, mots-clés, analyse de la concurrence',
    intro:
      'Les outils pour être trouvé sur Google : recherche de mots-clés, audit de site et suivi de positions.',
    tools: ['Semrush'],
  },
  {
    slug: 'securite-et-outils-pratiques',
    emoji: '🛡️',
    color: '#d48a00',
    tint: '#fdf3dc',
    img: '/img/cat-securite-et-outils-pratiques.webp',
    name: 'Sécurité et outils pratiques',
    short: 'VPN et outils du quotidien',
    intro:
      'Les outils qui protègent votre activité en ligne et vous simplifient la vie au quotidien.',
    tools: ['NordVPN'],
  },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);

// Vrai si l'image existe dans public/ (sinon on affiche un visuel de secours coloré).
export const hasImg = (src) => !!src && existsSync(process.cwd() + '/public' + src);

// srcset responsive : utilise les variantes -480 et -800 si elles existent (générées à côté de l'image 1200 px).
export const srcsetFor = (src) => {
  if (!src || !src.endsWith('.webp')) return undefined;
  const base = src.slice(0, -5);
  const parts = [480, 800].filter((w) => hasImg(`${base}-${w}.webp`)).map((w) => `${base}-${w}.webp ${w}w`);
  return parts.length ? [...parts, `${src} 1200w`].join(', ') : undefined;
};
