// Outil mis en avant sur chaque article (barre qui suit la lecture + encadré final).
// Les boutons des articles passent par /go/<outil>/<article>-<emplacement> (public/_redirects) ; href sert de secours.
// Les offres indiquées doivent rester exactes : les vérifier si un programme change.
export const TOOLS = {
  systeme: { name: 'Systeme.io', emoji: '💰', offer: 'Offre gratuite à vie pour démarrer', cta: 'Créer mon compte gratuit', href: 'https://systeme.io/fr?sa=sa02867858757df01c99a8194102c9e1a8e432ef64' },
  elevenlabs: { name: 'ElevenLabs', emoji: '🎙️', offer: 'Version gratuite pour tester les voix', cta: 'Essayer ElevenLabs gratuitement', href: 'https://try.elevenlabs.io/deimrkt38ka3' },
  cloudways: { name: 'Cloudways', emoji: '⚡', offer: '3 jours d’essai gratuit, sans carte bancaire', cta: 'Tester Cloudways gratuitement', href: 'https://cloudways.pxf.io/GbWQoB' },
  pictory: { name: 'Pictory', emoji: '🎬', offer: 'Essai gratuit 14 jours · code OUTILPEDIA : -20 % (le plus avantageux : l’abonnement annuel)', cta: 'Essayer Pictory gratuitement', href: 'https://pictory.ai?fpr=outilpedia' },
  vidiq: { name: 'vidIQ', emoji: '📈', offer: 'Version gratuite disponible', cta: 'Installer vidIQ gratuitement', href: 'https://vidiq.com/outilpedia' },
  opusclip: { name: 'OpusClip', emoji: '✂️', offer: 'Offre gratuite pour tester sur vos vidéos', cta: 'Essayer OpusClip gratuitement', href: '/opusclip' },
  nordpass: { name: 'NordPass', emoji: '🔐', offer: 'Offre gratuite sans limite de durée', cta: 'Essayer NordPass gratuitement', href: 'https://go.nordpass.io/aff_c?offer_id=488&aff_id=95927' },
  nordvpn: { name: 'NordVPN', emoji: '🛡️', offer: 'Le meilleur prix : la formule 2 ans · satisfait ou remboursé 30 jours', cta: 'Voir les offres NordVPN', href: 'https://go.nordvpn.net/aff_c?offer_id=15&aff_id=95927' },
};

// Nom du fichier de l'article → outil mis en avant (absent = pas de barre).
export const ARTICLE_TOOL = {
  'alternatives-clickfunnels': 'systeme',
  'avis-cloudways': 'cloudways',
  'avis-elevenlabs': 'elevenlabs',
  'avis-invideo-ai': 'pictory',
  'avis-pictory': 'pictory',
  'alternatives-pictory': 'pictory',
  'code-promo-pictory': 'pictory',
  'avis-opusclip': 'opusclip',
  'faire-shorts-youtube-ia': 'opusclip',
  'avis-brevo': 'systeme',
  'avis-nordpass': 'nordpass',
  'elevenlabs-gratuit-usage-commercial': 'elevenlabs',
  'opusclip-gratuit-limites': 'opusclip',
  'pictory-en-francais': 'pictory',
  'vidiq-gratuit-ou-payant': 'vidiq',
  'systeme-io-gratuit-limites': 'systeme',
  'prix-elevenlabs-quelle-offre': 'elevenlabs',
  'alternatives-opusclip': 'opusclip',
  'norton-vpn-ou-nordvpn': 'nordvpn',
  'avis-nordvpn': 'nordvpn',
  'code-promo-nordvpn': 'nordvpn',
  'pictory-3-agent-video-ia': 'pictory',
  'meilleures-extensions-wordpress': 'cloudways',
  'accelerer-site-wordpress': 'cloudways',
  'theme-wordpress-leger': 'cloudways',
  'trouver-mots-cles-gratuitement': 'vidiq',
  'avis-systeme-io': 'systeme',
  'avis-vidiq': 'vidiq',
  'vidiq-ou-tubebuddy': 'vidiq',
  'creer-chaine-youtube-faceless-ia': 'pictory',
  'creer-vendre-formation-en-ligne': 'systeme',
  'hebergement-wordpress-mutualise-ou-cloud': 'cloudways',
  'invideo-ou-pictory': 'pictory',
  'meilleur-createur-site-internet': 'systeme',
  'meilleure-plateforme-vendre-formation-en-ligne': 'systeme',
  'meilleure-voix-off-ia': 'elevenlabs',
  'meilleurs-outils-ia-video': 'pictory',
  'monetisation-youtube-2027': 'vidiq',
  'nordvpn-ou-nordpass': 'nordvpn',
  'serveur-cloud-wordpress': 'cloudways',
  'shopify-ou-wix-boutique-en-ligne': 'systeme',
  'systeme-io-ou-learnybox': 'systeme',
  'tutoriel-pictory-texte-en-video': 'pictory',
  'tutoriel-tunnel-vente-systeme-io': 'systeme',
  'tutoriel-voix-off-elevenlabs': 'elevenlabs',
  'vpn-travailler-en-ligne': 'nordvpn',
  'wix-ou-wordpress': 'cloudways',
};

// Libellé spécial de la recommandation pour certains articles (sinon « Notre recommandation »).
export const TOOL_LABEL = {
  'avis-invideo-ai': 'L’alternative que nous utilisons',
};
