/* Doit rester identique aux offres de config.js */
export const MARQUE = 'PMS Express';
export const OFFRES = {
  complet: { nom: 'Plan de maîtrise sanitaire complet', prix: 69, jours: 365 },
  suivi: { nom: 'Douze mois de modifications en plus', prix: 19, jours: 365, inclut: ['complet'] }
};
