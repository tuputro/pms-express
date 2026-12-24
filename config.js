/* Réglages du site. Remplir editeur avant l'ouverture, puis : node tools/lancer.mjs https://domaine.fr */
window.CONFIG = {
  id: 'pms-express', marque: 'PMS Express', url: '',
  lancement: false,
  editeur: { nom: '', statut: '', siret: '', adresse: '', email: '', telephone: '', directeur: '' },
  hebergeur: { nom: 'GitHub, Inc.', adresse: '88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis' },
  offres: [
    { id: 'complet', nom: 'Plan de maîtrise sanitaire complet', prix: 69, description: 'Votre document PDF daté, le carnet de fiches à imprimer et 12 mois de modifications.' },
    { id: 'suivi', nom: 'Douze mois de modifications en plus', prix: 19, inclut: ['complet'], description: 'Pour continuer à modifier votre plan après la première année. Jamais renouvelé automatiquement.' }
  ]
};
