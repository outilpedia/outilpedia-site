// Offre limitée sur les guides PDF (code Gumroad NOEL30, appliqué automatiquement sur Gumroad).
// Après END, la page masque l'offre toute seule (classe promo-ended sur <html>).
// À la fin de l'offre : mettre ACTIVE à false, ou retirer ce mécanisme.
export const PROMO = {
  ACTIVE: false,
  END: '2026-12-31T22:59:00Z', // 31/12 à 23 h 59 (heure de Paris)
  PCT: 30,
  LABEL: 'Offre de Noël',
  CODE: 'NOEL30',
};
export function promoPrice(prix) {
  const n = parseFloat(String(prix).replace(/[^\d,]/g, '').replace(',', '.'));
  const p = Math.round(n * (100 - PROMO.PCT)) / 100;
  return p.toFixed(2).replace('.', ',').replace(',00', '') + ' €';
}
