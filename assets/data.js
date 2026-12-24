/* data.js — contenu métier du plan de maîtrise sanitaire. s: 'O' = obligation (un texte l'impose), 'R' = repère (guide, agence ou usage). Sources vérifiées le 24/12/2026. */
(function (root) {
  'use strict';
  const D = root.PMS = {};
  D.VERIF = '24 décembre 2026';
  const BO = n => `https://info.agriculture.gouv.fr/boagri/instruction-${n}/telechargement`, LF = n => `https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI0000${n}`;
  D.SRC = {
    r852: { c: 'Règlement (CE) n° 852/2004', t: 'Règlement (CE) n° 852/2004 sur l’hygiène des denrées alimentaires (article 5 et annexe II)', u: 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02004R0852-20210324' },
    r178: { c: 'Règlement (CE) n° 178/2002', t: 'Règlement (CE) n° 178/2002 : traçabilité, retrait et rappel (articles 18 et 19)', u: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32002R0178' },
    a2009: { c: 'Arrêté du 21/12/2009', t: 'Arrêté du 21 décembre 2009 : commerce de détail, produits d’origine animale', u: 'https://www.calvados.gouv.fr/contenu/telechargement/6526/82018/file/Arrete_21dec2009.pdf' },
    a2009t: { c: 'Arrêté du 21/12/2009, annexe I', t: 'Annexe I de l’arrêté du 21 décembre 2009 : tableau des températures', u: 'https://saone-et-loire.gouv.fr/contenu/telechargement/11240/135247/file/AnnexeIAM211209TEMPERATURES.pdf' },
    a2013: { c: 'Arrêté du 08/10/2013', t: 'Arrêté du 8 octobre 2013 : commerce de détail, autres denrées que les produits d’origine animale', u: 'https://www.pedagogie.ac-nantes.fr/medias/fichier/joe_20131018_0051_1395602710795.pdf' },
    vm: { c: 'Vade-mecum DGAL « remise directe »', t: 'Vade-mecum d’inspection « remise directe » de la Direction générale de l’alimentation', u: 'https://agriculture.gouv.fr/telecharger/129266' },
    gbph: { c: 'Guide du restaurateur (GBPH, 2015)', t: 'Guide de bonnes pratiques d’hygiène du restaurateur, validé en 2015', u: 'https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf' },
    it528: { c: 'Instruction DGAL 2024-528', t: 'Instruction technique DGAL/SDSSA/2024-528 du 24/09/2024 : souplesse pour les petites structures', u: BO('2024-528') },
    it756: { c: 'Instruction DGAL 2023-756', t: 'Instruction technique DGAL/SDSSA/2023-756 du 04/12/2023 : activités de commerce de détail', u: BO('2023-756') },
    it185: { c: 'Instruction DGAL 2026-185', t: 'Instruction technique DGAL/SDSSA/2026-185 du 03/04/2026 : formation à l’hygiène', u: BO('2026-185') },
    it55: { c: 'Instruction DGAL 2026-55', t: 'Instruction technique DGAL/MUS/2026-55 : toxi-infections alimentaires collectives', u: BO('2026-55') },
    it576: { c: 'Instruction DGAL 2014-576', t: 'Instruction technique DGAL/SDSSA/2014-576 : parasites et poisson consommé cru', u: BO('2014-576') },
    it760: { c: 'Instruction DGAL 2025-760', t: 'Instruction technique DGAL/SDSSA/2025-760 du 20/11/2025 : températures des produits de la pêche', u: BO('2025-760') },
    it141: { c: 'Instruction DGAL 2018-141', t: 'Instruction technique DGAL/SDSSA/2018-141 : suites des contrôles et fermeture', u: BO('2018-141') },
    r237: { c: 'Article R237-2 du Code rural', t: 'Article R237-2 du Code rural et de la pêche maritime : contraventions de 5e classe', u: LF('52421584') },
    p131: { c: 'Article 131-13 du Code pénal', t: 'Article 131-13 du Code pénal : montant des contraventions', u: LF('06417259') },
    p13141: { c: 'Article 131-41 du Code pénal', t: 'Article 131-41 du Code pénal : montant pour les sociétés', u: LF('06417342') },
    l237: { c: 'Article L237-2 du Code rural', t: 'Article L237-2 du Code rural et de la pêche maritime : délits', u: LF('45405574') },
    sal: { c: 'Anses, salmonellose', t: 'Anses : qu’est-ce que la salmonellose et comment s’en prémunir ?', u: 'https://www.anses.fr/fr/content/quest-ce-que-la-salmonellose-et-comment-sen-premunir' },
    dix: { c: 'Anses, gestes d’hygiène', t: 'Anses : dix gestes simples pour prévenir les risques microbiologiques', u: 'https://www.anses.fr/fr/article/conseils-dhygiene-cuisine-dix-gestes-simples-prevenir-risques-microbiologiques' },
    huile: { c: 'Décret n° 2008-184, article 8', t: 'Huiles de friture : seuils du décret n° 2008-184 (fiche de la DREETS Occitanie)', u: 'https://occitanie.dreets.gouv.fr/sites/occitanie.dreets.gouv.fr/IMG/pdf/huilefriture.pdf' },
    acry: { c: 'Règlement (UE) 2017/2158', t: 'Acrylamide : règlement (UE) 2017/2158 expliqué par le GHR', u: 'https://www.ghr.fr/reglementation-fiscalite/l-acrylamide' },
    list: { c: 'Règlement (UE) 2024/2895', t: 'Listeria : règles applicables depuis le 1er juillet 2026 (GHR)', u: 'https://www.ghr.fr/reglementation-fiscalite/listeria-monocytogenes-nouvelles-regles-applicables-depuis-le-1er-juillet-2026' },
    entame: { c: 'Fiche « gestion des entames »', t: 'Fiche « gestion des entames », académie de Strasbourg (guide du service de santé des armées)', u: 'https://pedagogie.ac-strasbourg.fr/fileadmin/pedagogie/ecogestionpro/filieres_et_ressources/hotellerie_restauration/PMS_-_PRP/guide_PMS/2._BONNES_PRATIQUES_DE_FABRICATION/2.7_GESTION_DES_ENTAMES.pdf' },
    spHyg: { c: 'Service-public.fr, hygiène', t: 'Service-public.fr : règles d’hygiène dans la restauration et les commerces alimentaires', u: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32189' },
    spAgr: { c: 'Service-public.fr, agrément', t: 'Service-public.fr : déclaration et agrément sanitaire', u: 'https://entreprendre.service-public.gouv.fr/vosdroits/F33822' },
    spAll: { c: 'Service-public.fr, allergènes', t: 'Service-public.fr : information sur les allergènes', u: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32192' },
    alim: { c: 'Service-public.fr, Alim’confiance', t: 'Service-public.fr : résultats des contrôles sanitaires', u: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34201?lang=fr' },
    rappel: { c: 'economie.gouv.fr, RappelConso', t: 'Ministère de l’Économie : déclarer un rappel sur RappelConso', u: 'https://www.economie.gouv.fr/entreprises/rappels-produits-rappel-conso' },
    bio: { c: 'ecologie.gouv.fr, biodéchets', t: 'Ministère de l’Écologie : tri des biodéchets', u: 'https://www.ecologie.gouv.fr/politiques-publiques/biodechets' },
    truck: { c: 'DDPP 17, food-trucks', t: 'DDPP de Charente-Maritime : fiche food-trucks', u: 'https://www.charente-maritime.gouv.fr/contenu/telechargement/67801/487188/file/Food-Trucks.pdf' },
    usage: { c: 'Usage professionnel, sans texte', t: 'Usage professionnel : aucun texte ne fixe ce repère', u: '' },
    spf: { c: 'Santé publique France, bilan 2024', t: 'Santé publique France : bilan 2024 des toxi-infections alimentaires collectives', u: 'https://www.santepubliquefrance.fr/sites/default/files/2026-10/bullnat_tiac_bilan_2024_20261015.pdf' },
    cgaaer: { c: 'CGAAER, rapport 24030', t: 'CGAAER, rapport n° 24030 (juillet 2024) : la délégation des contrôles en remise directe', u: 'https://agriculture.gouv.fr/telecharger/146346' },
    rhone: { c: 'DDPP du Rhône', t: 'DDPP du Rhône : note sur la restauration rapide', u: 'https://rhone.gouv.fr/content/download/41368/229664/file/Note%20Restauration%20rapide%20Juillet%202020.pdf' },
    orig: { c: 'Service-public.fr, bar et restaurant', t: 'Service-public.fr : réglementation dans un bar ou un restaurant', u: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F22387?lang=fr' },
    an: { c: 'Assemblée nationale, question 13275', t: 'Assemblée nationale : réponse du ministère à la question n° 13275 sur les contrôles', u: 'https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE13275.pdf' }
  };

  /* ---------- produits : température maximale de conservation ---------- */
  D.PRODUITS = [
    { id: 'hachee', label: 'Viande hachée', max: 2, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'viande', label: 'Viandes en morceaux', max: 4, s: 'O', src: 'a2009t', animal: 1, note: '+7 °C admis pour les carcasses et les grosses pièces non découpées' },
    { id: 'volaille', label: 'Volaille, lapin', max: 4, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'prepviande', label: 'Viande marinée, saucisses crues, farces', max: 4, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'abats', label: 'Abats', max: 3, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'charcuterie', label: 'Charcuterie, jambon', max: 4, s: 'O', src: 'a2009t', animal: 1, note: 'ou la température de l’étiquette pour un produit préemballé' },
    { id: 'poisson', label: 'Poisson frais, crustacés cuits', max: 2, s: 'O', src: 'it760', animal: 1, note: 'glace fondante, entre 0 et +2 °C' },
    { id: 'coquillages', label: 'Coquillages vivants', max: null, lim: 'Température de l’étiquette', s: 'O', src: 'a2009t', animal: 1, note: 'jamais dans l’eau, colis fermé jusqu’à l’emploi' },
    { id: 'oeufs', label: 'Œufs en coquille', max: null, lim: 'Température constante', s: 'R', src: 'sal', animal: 1, note: 'toujours au frais, ou toujours à température ambiante' },
    { id: 'ovo', label: 'Œufs liquides (ovoproduits)', max: 4, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'lait', label: 'Lait, crème, beurre', max: 4, s: 'R', src: 'a2009t', animal: 1, note: 'la température de l’étiquette s’impose ; +4 °C convient presque toujours' },
    { id: 'fromage', label: 'Fromages', max: 8, s: 'R', src: 'a2009t', animal: 1, note: 'température de l’étiquette ; +4 °C pour les fromages frais' },
    { id: 'legumes', label: 'Légumes et fruits entiers', max: null, lim: 'Au frais, à l’abri de la lumière', s: 'R', src: 'usage' },
    { id: 'crudites', label: 'Crudités et salades déjà taillées', max: 4, s: 'O', src: 'a2013' },
    { id: 'prep', label: 'Plats et sauces cuisinés à l’avance', max: 3, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'sandwich', label: 'Sandwichs, salades composées', max: 4, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'patisserie', label: 'Desserts et pâtisseries à la crème', max: 4, s: 'O', src: 'a2009t', animal: 1 },
    { id: 'pates', label: 'Pâtes fraîches, pâtons', max: 4, s: 'R', src: 'a2013', note: 'ou la température de l’étiquette' },
    { id: 'surgeles', label: 'Produits surgelés', max: -18, s: 'O', src: 'it756', froid: -1 },
    { id: 'glace', label: 'Glaces et sorbets', max: -18, s: 'O', src: 'a2009t', froid: -1, animal: 1, note: '-10 °C au plus dans la vitrine de service' },
    { id: 'sec', label: 'Farine, riz, conserves, épices', max: null, lim: 'Au sec, à température ambiante', s: 'R', src: 'usage' }
  ];
  D.P = Object.fromEntries(D.PRODUITS.map(p => [p.id, p]));

  /* ---------- façons de faire : cochées par le client, elles ouvrent des étapes ---------- */
  D.TECH = [
    { id: 'cuisson', label: 'Je cuis (four, grill, plaque)', d: 'Viandes, poissons, plats, tartes…' },
    { id: 'avance', label: 'Je cuisine à l’avance', d: 'Plats refroidis puis réchauffés ou servis froids' },
    { id: 'chaud', label: 'Je garde au chaud', d: 'Bain-marie, vitrine chaude, soupière' },
    { id: 'friture', label: 'Je fais des fritures', d: 'Frites, beignets, nuggets' },
    { id: 'broche', label: 'Je cuis à la broche verticale', d: 'Kebab, gyros, shawarma' },
    { id: 'crudites', label: 'Je sers des crudités ou des herbes fraîches', d: 'Salades, tomates, garnitures' },
    { id: 'oeufcru', label: 'J’utilise des œufs crus sans les cuire', d: 'Mayonnaise, mousse, tiramisu maison' },
    { id: 'viandecrue', label: 'Je hache ou sers de la viande crue', d: 'Tartare, carpaccio, steak haché sur place' },
    { id: 'hachavance', label: 'Je hache la viande à l’avance', d: 'Steaks hachés préparés avant la commande' },
    { id: 'poissoncru', label: 'Je sers du poisson cru ou mariné', d: 'Sushi, tartare, gravlax, ceviche' },
    { id: 'coquillages', label: 'Je vends ou sers des coquillages vivants', d: 'Huîtres, moules, palourdes' },
    { id: 'bassetemp', label: 'Je cuis à basse température', d: 'Cuisson longue sous 80 °C, au four ou sous vide' },
    { id: 'sousvide', label: 'Je mets sous vide', d: 'Portions, marinades, viandes' },
    { id: 'congelation', label: 'Je congèle moi-même', d: 'Produits frais ou préparations maison' },
    { id: 'decongelation', label: 'Je décongèle des produits', d: 'Viandes, poissons, pâtons' },
    { id: 'four', label: 'Je fais du pain ou des gâteaux', d: 'Pain, viennoiserie, biscuits' },
    { id: 'cremes', label: 'Je fais des crèmes et des entremets', d: 'Crème pâtissière, chantilly, flan' },
    { id: 'glace', label: 'Je fabrique des glaces', d: 'Mix, turbine, glace à l’italienne' },
    { id: 'jus', label: 'Je presse des jus, je mixe des smoothies', d: 'Fruits et légumes crus' },
    { id: 'vitrine', label: 'J’expose en vitrine ou en buffet', d: 'Produits à la vue des clients' },
    { id: 'bocaux', label: 'Je fais des bocaux ou des conserves', d: 'Terrines, sauces, plats en bocal' }
  ];

  D.MODES = [
    { id: 'place', label: 'Sur place' }, { id: 'emporter', label: 'À emporter' }, { id: 'livraison', label: 'Livraison par vos soins' }, { id: 'plateforme', label: 'Plateformes de livraison' },
    { id: 'boutique', label: 'Vente en boutique' }, { id: 'marche', label: 'Marchés, emplacements' }, { id: 'evenement', label: 'Traiteur, événements' }, { id: 'pros', label: 'Vente à d’autres professionnels' }, { id: 'collectif', label: 'Repas pour une école, une crèche, un EHPAD' }
  ];

  /* ---------- parcours d'un plat ---------- */
  D.PROCEDES = [
    { v: 'froid', label: 'Servi froid, sans cuisson', e: ['reception', 'froid', 'vegetaux', 'assemblage', 'service'] },
    { v: 'minute', label: 'Cuit puis servi tout de suite', e: ['reception', 'froid', 'cuisson', 'service'] },
    { v: 'chaud', label: 'Cuit puis gardé au chaud', e: ['reception', 'froid', 'cuisson', 'chaud', 'service'], t: ['chaud'] },
    { v: 'avance', label: 'Cuit à l’avance, refroidi, réchauffé', e: ['reception', 'froid', 'cuisson', 'refroid', 'froid', 'rechauffe', 'service'], t: ['avance'] },
    { v: 'avfroid', label: 'Cuit à l’avance, servi froid', e: ['reception', 'froid', 'cuisson', 'refroid', 'assemblage', 'service'], t: ['avance'] },
    { v: 'rechauffe', label: 'Acheté cuisiné, réchauffé ici', e: ['reception', 'froid', 'rechauffe', 'service'] },
    { v: 'achete', label: 'Acheté prêt, servi tel quel', e: ['reception', 'froid', 'service'] },
    { v: 'frit', label: 'Frit à la commande', e: ['reception', 'negatif', 'friture', 'service'], t: ['friture'] },
    { v: 'broche', label: 'Cuit à la broche, tranché à la commande', e: ['reception', 'froid', 'broche', 'service'], t: ['broche'] },
    { v: 'viandecrue', label: 'Viande servie crue', e: ['reception', 'froid', 'viandecrue', 'service'], t: ['viandecrue'] },
    { v: 'poissoncru', label: 'Poisson servi cru ou mariné', e: ['reception', 'froid', 'poissoncru', 'assemblage', 'service'], t: ['poissoncru'] },
    { v: 'coquillage', label: 'Coquillages vivants', e: ['reception', 'coquillages', 'service'], t: ['coquillages'] },
    { v: 'oeufcru', label: 'Préparation à l’œuf cru', e: ['reception', 'oeufcru', 'froid', 'service'], t: ['oeufcru'] },
    { v: 'basse', label: 'Cuit à basse température', e: ['reception', 'froid', 'bassetemp', 'refroid', 'rechauffe', 'service'], t: ['bassetemp', 'avance'] },
    { v: 'four', label: 'Cuit au four, vendu à température ambiante', e: ['reception', 'sec', 'four', 'service'], t: ['four'] },
    { v: 'creme', label: 'Pâtisserie ou dessert à la crème', e: ['reception', 'froid', 'creme', 'refroid', 'assemblage', 'vitrine', 'service'], t: ['cremes', 'avance'] },
    { v: 'glace', label: 'Glace ou sorbet fabriqué ici', e: ['reception', 'froid', 'glace', 'negatif', 'service'], t: ['glace'] },
    { v: 'jus', label: 'Jus ou smoothie minute', e: ['reception', 'froid', 'vegetaux', 'jus', 'service'], t: ['jus'] },
    { v: 'decoupe', label: 'Découpé et vendu cru, à cuire', e: ['reception', 'froid', 'decoupe', 'vitrine', 'service'] }
  ];
  D.PR = Object.fromEntries(D.PROCEDES.map(p => [p.v, p]));

  /* ---------- étapes et analyse des dangers ----------
     niv : BPH (bonnes pratiques), PRPO (point à surveiller), CCP (point critique) ; quand(x) reçoit le contexte calculé */
  const has = (...i) => x => i.some(k => x.tech.has(k) || x.prod.has(k) || x.mode.has(k));
  D.ETAPES = [
    { id: 'reception', nom: 'Réception des marchandises', court: 'Réception', niv: 'PRPO', quand: () => true, fiche: 'reception',
      but: 'Ne pas laisser entrer un produit déjà abîmé : aucune étape suivante ne le réparera.',
      dangers: [['Microbes', 'Développement des bactéries pendant le transport', 'Camion ou caisse mal réfrigérés, attente sur le trottoir'], ['Corps étrangers, produits chimiques', 'Verre, agrafes, produit d’entretien dans la palette', 'Emballage ouvert, transport mélangé']],
      mesures: ['Prendre la température entre deux emballages, avant de signer le bon.', 'Vérifier la date limite, l’état des emballages et la propreté du camion.', 'Ranger dans l’ordre : surgelés, frais, puis épicerie. Rien ne reste sur le quai.', { t: 'Contrôler la marque de salubrité ovale sur les produits d’origine animale.', si: x => x.animal }, 'Garder le bon de livraison : c’est votre traçabilité.'],
      limites: [{ q: 'Produits frais', v: 'La température maximale de chaque produit (voir le tableau des températures)', s: 'O', src: 'a2009t' }, { q: 'Surgelés', v: '-18 °C, avec 3 °C d’écart admis en surface, brièvement', s: 'O', src: 'a2009t', si: has('surgeles', 'glace') }, { q: 'Écart toléré à l’arrivée', v: '2 °C en surface ; au-delà, mesurer à cœur (1 °C d’écart au plus)', s: 'R', src: 'vm' }],
      surv: ['Température, date limite, emballage', 'À chaque livraison de produits frais ou surgelés', 'Thermomètre à sonde ou infrarouge'],
      corr: ['Refuser le produit et l’écrire sur le bon de livraison, signé par le livreur.', 'Si le livreur est parti : isoler le produit, étiquette « ne pas utiliser », appeler le fournisseur.', 'Noter l’écart sur la fiche de non-conformité.'] },

    { id: 'froid', nom: 'Stockage au froid positif', court: 'Froid positif', niv: 'PRPO', quand: () => true, fiche: 'temperatures',
      but: 'Le froid ne tue pas les bactéries, il les ralentit. Quelques degrés de trop suffisent à perdre une journée de conservation.',
      dangers: [['Microbes', 'Multiplication des bactéries, dont Listeria qui pousse même au froid', 'Porte mal fermée, joint usé, réfrigérateur trop plein, plats chauds rentrés d’un coup'], ['Contamination croisée', 'Le jus du cru coule sur le prêt à manger', 'Produits non couverts, mauvais étage']],
      mesures: ['Cru en bas, cuit et prêt à manger en haut, tout est filmé ou en bac fermé.', 'Étiqueter chaque préparation : nom, date de fabrication, date limite.', 'Laisser l’air circuler : pas de cagettes contre l’évaporateur.', 'Sortir d’abord ce qui périme d’abord.'],
      limites: [{ q: 'Chaque réfrigérateur', v: 'La plus basse des températures exigées par son contenu (tableau de vos équipements)', s: 'O', src: 'a2009t' }, { q: 'Écart court (dégivrage, service)', v: '2 °C, de façon brève et occasionnelle', s: 'R', src: 'gbph' }],
      surv: ['Température affichée, contrôlée avec une sonde de temps en temps', 'Deux fois par jour : à l’ouverture et avant la fermeture', 'Thermomètre dans chaque appareil'],
      corr: ['Vérifier la porte et le réglage, reprendre la température 30 minutes après.', 'Toujours trop haut : déplacer les produits dans un autre appareil et appeler le frigoriste.', 'Mesurer les produits à cœur. En cas de doute sur la durée de l’écart : jeter, puis noter.'] },

    { id: 'negatif', nom: 'Stockage au froid négatif', court: 'Froid négatif', niv: 'PRPO', quand: has('surgeles', 'glace', 'congelation'), fiche: 'temperatures',
      but: 'Un produit surgelé doit rester dur comme la pierre jusqu’à son utilisation.',
      dangers: [['Microbes', 'Décongélation partielle puis reprise des bactéries', 'Panne, porte ouverte, congélateur givré'], ['Oxydation, brûlure de froid', 'Perte de qualité', 'Sachet ouvert, produit mal emballé']],
      mesures: ['Refermer les sachets entamés et noter la date d’ouverture.', 'Dégivrer dès que la glace dépasse quelques millimètres.', 'Ne jamais recongeler un produit décongelé.'],
      limites: [{ q: 'Surgelés, viandes hachées, poisson, glaces', v: '-18 °C au plus', s: 'O', src: 'a2009t' }, { q: 'Autres denrées congelées', v: '-12 °C au plus', s: 'O', src: 'a2009t' }, { q: 'Chambre froide négative de plus de 10 m3', v: 'Enregistreur de température obligatoire', s: 'O', src: 'vm' }],
      surv: ['Température affichée', 'Deux fois par jour, avec les réfrigérateurs', 'Thermomètre de l’appareil'],
      corr: ['Produit encore dur : le transférer aussitôt dans un autre congélateur.', 'Produit ramolli : le cuire dans la journée ou le jeter. Jamais de recongélation.', 'Noter la panne et la décision.'] },

    { id: 'sec', nom: 'Réserve sèche', court: 'Réserve', niv: 'BPH', quand: () => true,
      but: 'Garder l’épicerie au sec et loin des nuisibles.',
      dangers: [['Nuisibles', 'Insectes ou rongeurs dans la farine, le riz, le sucre', 'Sacs ouverts posés au sol, réserve encombrée'], ['Produits chimiques', 'Mélange avec les produits d’entretien', 'Même étagère, flacon sans étiquette']],
      mesures: ['Tout est surélevé, rien ne touche le sol ni le mur.', 'Vider les sacs entamés dans des bacs fermés et étiquetés.', 'Ranger les produits d’entretien dans un placard à part.'],
      limites: [{ q: 'Produits d’entretien', v: 'Jamais dans une zone où l’on manipule des aliments', s: 'O', src: 'r852' }, { q: 'Hauteur au sol', v: '10 cm au moins', s: 'R', src: 'vm' }], surv: ['Propreté, dates, traces de nuisibles', 'Une fois par semaine', 'Coup d’œil'], corr: ['Jeter le produit souillé ou infesté, nettoyer l’étagère, prévenir la société de lutte contre les nuisibles.'] },

    { id: 'coquillages', nom: 'Coquillages vivants', court: 'Coquillages', niv: 'PRPO', quand: has('coquillages'), fiche: 'coquillages',
      but: 'Un coquillage se mange souvent cru : il doit arriver et rester vivant.',
      dangers: [['Microbes, virus', 'Norovirus, Vibrio, bactéries d’un coquillage mort', 'Lot sans étiquette, stockage dans l’eau, chaleur']],
      mesures: ['Refuser un colis sans étiquette sanitaire ou déjà ouvert.', 'Garder à plat, au frais, couvert d’un linge humide, jamais dans l’eau douce.', 'Jeter tout coquillage ouvert qui ne se referme pas quand on le touche.'],
      limites: [{ q: 'Étiquette sanitaire du colis', v: 'À conserver 60 jours', s: 'O', src: 'vm' }], surv: ['Étiquette présente, coquillages fermés', 'À chaque colis, puis avant chaque service', 'Tri à la main'], corr: ['Écarter les coquillages morts, noter le lot, retirer le colis entier s’il y en a beaucoup.'] },

    { id: 'congel', nom: 'Congélation maison', court: 'Congélation', niv: 'PRPO', quand: has('congelation'), fiche: 'refroidissement',
      but: 'Congeler vite un produit très frais. Un congélateur ménager lent ne convient pas à une production régulière.',
      dangers: [['Microbes', 'Bactéries présentes au moment de congeler, qui repartent à la décongélation', 'Produit congelé en fin de vie, refroidissement trop lent']],
      mesures: ['Congeler le jour de la livraison ou de la fabrication, en portions peu épaisses.', 'Étiqueter : nom, date de congélation, date limite d’utilisation.', 'Utiliser une cellule de refroidissement si le volume est régulier.'],
      limites: [{ q: 'Date', v: 'Jamais un produit dont la date limite de consommation est dépassée', s: 'O', src: 'it756' }, { q: 'Viande et poisson congelés sur place', v: 'Date de congélation écrite sur l’emballage', s: 'O', src: 'it756' }], surv: ['Étiquette et date sur chaque sachet', 'À chaque congélation', 'Contrôle visuel'], corr: ['Produit sans date : le jeter. On ne devine pas une date.'] },

    { id: 'decong', nom: 'Décongélation', court: 'Décongélation', niv: 'BPH', quand: has('decongelation', 'congelation'), fiche: 'temperatures',
      but: 'Décongeler au froid : l’extérieur du produit se réchauffe bien avant le cœur.',
      dangers: [['Microbes', 'Bactéries qui repartent en surface pendant que le cœur est encore gelé', 'Décongélation sur le plan de travail ou dans l’eau tiède']],
      mesures: ['Prévoir la veille : le produit décongèle au réfrigérateur, sur une grille, au-dessus d’un bac.', 'Ou cuire directement, sans décongeler.', 'Noter la date de début de décongélation.'],
      limites: [{ q: 'Température', v: 'Au réfrigérateur, entre 0 et +4 °C, ou directement par la cuisson', s: 'O', src: 'a2009' }, { q: 'Recongélation', v: 'Interdite', s: 'O', src: 'a2009' }, { q: 'Durée après le début de la décongélation', v: '3 jours au plus', s: 'R', src: 'it756' }], surv: ['Date de décongélation', 'Chaque matin', 'Étiquette'], corr: ['Produit resté à température ambiante : le cuire tout de suite s’il est encore froid, sinon le jeter.'] },

    { id: 'vegetaux', nom: 'Lavage des crudités, herbes et fruits', court: 'Lavage', niv: 'PRPO', quand: has('crudites', 'jus'), fiche: 'nettoyage',
      but: 'Personne ne cuira cette salade : le lavage est la seule barrière.',
      dangers: [['Microbes, parasites', 'Terre porteuse de Listeria, Salmonella, E. coli', 'Lavage trop rapide, évier sale, eau réutilisée'], ['Corps étrangers', 'Terre, insectes, cailloux', 'Tri insuffisant'], ['Produits chimiques', 'Reste de désinfectant', 'Mauvais dosage, rinçage oublié']],
      mesures: ['Désinfecter l’évier avant, ou réserver un bac aux légumes.', 'Trier, laver dans une grande eau froide, retirer les feuilles, jeter l’eau et recommencer.', 'Pour désinfecter : un produit autorisé pour les aliments, au dosage de l’étiquette, puis un rinçage abondant.', 'Essorer et mettre au froid aussitôt.'],
      limites: [{ q: 'Eau de Javel à 2,6 %', v: '30 ml pour 50 litres d’eau froide, puis rinçage abondant', s: 'R', src: 'gbph' }, { q: 'Après lavage et découpe', v: '+4 °C au plus', s: 'O', src: 'a2013' }], surv: ['Dosage, rinçage, eau claire', 'À chaque lavage', 'Doseur et contrôle visuel'], corr: ['Eau encore trouble : relaver.', 'Surdosage : rincer de nouveau, deux fois.'] },

    { id: 'assemblage', nom: 'Préparations froides et assemblage', court: 'Assemblage', niv: 'BPH', quand: x => x.steps.has('assemblage') || x.prod.has('sandwich') || x.tech.has('crudites'),
      but: 'Sortir peu, aller vite, remettre au froid.',
      dangers: [['Microbes', 'Bactéries apportées par les mains, le nez, une coupure', 'Mains mal lavées, préparation trop longue à température ambiante'], ['Allergènes', 'Trace de noix, sésame ou gluten dans un plat qui n’en contient pas', 'Même couteau, même planche']],
      mesures: ['Sortir les ingrédients par petites quantités.', 'Se laver les mains entre le cru et le prêt à manger, entre l’argent et la nourriture.', 'Une planche pour le cru, une autre pour le cuit.', 'Préparer d’abord les commandes « allergie », avec du matériel propre.'],
      limites: [{ q: 'Temps hors du froid', v: '2 heures au plus, le plus court possible', s: 'R', src: 'dix' }], surv: ['Temps de sortie, mains, planches', 'Pendant tout le service', 'Vigilance du responsable'], corr: ['Produit resté plus de 2 heures à température ambiante : le jeter.'] },

    { id: 'oeufcru', nom: 'Préparations à l’œuf cru', court: 'Œuf cru', niv: 'PRPO', quand: has('oeufcru'), fiche: 'etiquettes',
      but: 'L’œuf cru est l’une des premières causes de salmonellose collective.',
      dangers: [['Microbes', 'Salmonella dans l’œuf ou sur la coquille', 'Œuf fêlé, préparation gardée trop longtemps ou tiède']],
      mesures: ['Casser les œufs un par un dans un petit bol, jeter les coquilles, se laver les mains.', 'Écarter les œufs fêlés ou sales. Ne jamais laver un œuf avant stockage.', 'Le plus sûr : passer à l’œuf pasteurisé en bouteille.', 'Prévenir les clients fragiles (femmes enceintes, enfants, personnes âgées).'],
      limites: [{ q: 'Durée de vie', v: 'Servir aussitôt, ou 24 heures au froid', s: 'R', src: 'sal' }, { q: 'Œufs', v: 'Catégorie A uniquement', s: 'O', src: 'vm' }], surv: ['Heure et date sur le bac', 'À chaque fabrication', 'Étiquette'], corr: ['Date dépassée ou bac sans étiquette : jeter.'] },

    { id: 'decoupe', nom: 'Découpe et préparation de la viande ou du poisson crus', court: 'Découpe', niv: 'BPH', quand: x => x.steps.has('decoupe') || x.zones.has('labo-viande') || x.zones.has('poissonnerie'),
      but: 'La découpe multiplie les surfaces exposées : il faut du froid et des couteaux propres.',
      dangers: [['Microbes', 'Passage des bactéries de la surface vers la chair', 'Couteaux et billots souillés, atelier trop chaud'], ['Corps étrangers', 'Esquille d’os, arête, ficelle', 'Parage insuffisant']],
      mesures: ['Travailler par petites quantités sorties du froid.', 'Désinfecter couteaux, planches et billot entre deux espèces (volaille, porc, bœuf, poisson).', 'Garder l’étiquette d’origine jusqu’à la dernière pièce : elle sert à informer le client et à tracer.'],
      limites: [{ q: 'Pièces découpées', v: '+4 °C au plus ; poisson entre 0 et +2 °C', s: 'O', src: 'a2009t' }, { q: 'Temps hors du froid', v: '2 heures au plus, le plus court possible', s: 'R', src: 'dix' }], surv: ['Temps de sortie, propreté des outils', 'À chaque série de découpe', 'Contrôle visuel'], corr: ['Produit réchauffé : retour immédiat au froid et mesure à cœur. Trop chaud trop longtemps : jeter.'] },

    { id: 'viandecrue', nom: 'Viande hachée sur place, tartare, carpaccio', court: 'Viande crue', niv: 'PRPO', quand: has('viandecrue', 'hachavance'), fiche: 'reception',
      but: 'Hacher mélange la surface et l’intérieur : les bactéries passent partout.',
      dangers: [['Microbes', 'E. coli, Salmonella mélangées dans la masse', 'Hachoir sale, viande trop vieille, hachage à l’avance']],
      mesures: ['Prendre une pièce de bœuf fraîche, parée, tranchée au couteau juste avant.', 'Hacher à la commande, sur un hachoir propre et froid.', 'Démonter, laver et désinfecter le hachoir après chaque usage.', 'Ne pas servir cru aux enfants, aux femmes enceintes ni aux personnes fragiles.', { t: 'Vous hachez à l’avance : l’activité doit être déclarée à la DDPP, avec des analyses microbiologiques chaque semaine.', si: x => x.tech.has('hachavance') }],
      limites: [{ q: 'Moment du hachage', v: 'À la demande du client', s: 'O', src: 'it756' }, { q: 'Viande hachée gardée au froid', v: '+2 °C au plus', s: 'O', src: 'a2009t' }], surv: ['Fraîcheur, froid, propreté du hachoir', 'À chaque commande', 'Contrôle visuel et sonde'], corr: ['Viande déjà hachée et non servie : la cuire à cœur dans la foulée ou la jeter.'] },

    { id: 'poissoncru', nom: 'Poisson servi cru ou mariné', court: 'Poisson cru', niv: 'CCP', quand: has('poissoncru'), fiche: 'poisson',
      but: 'Congeler le poisson tue les vers parasites (Anisakis) que le citron, le sel ou le vinaigre ne tuent pas.',
      dangers: [['Parasites', 'Larves d’Anisakis vivantes dans la chair', 'Poisson sauvage non congelé, preuve absente'], ['Microbes, histamine', 'Thon, maquereau ou sardine réchauffés', 'Rupture du froid']],
      mesures: ['Acheter un poisson déjà traité et demander l’attestation écrite, ou le congeler soi-même.', 'Poisson d’élevage (saumon, truite, bar, daurade) : dispense possible si le fournisseur prouve l’origine.', 'Regarder la chair à la lumière et écarter les parties parasitées.', 'Garder la preuve avec le bon de livraison.'],
      limites: [{ q: 'Congélation à cœur', v: '-20 °C pendant 24 heures, ou -35 °C pendant 15 heures', s: 'O', src: 'it576' }, { q: 'Avant et après', v: 'Entre 0 et +2 °C', s: 'O', src: 'it760' }], surv: ['Température à cœur et durée, ou attestation du fournisseur', 'Pour chaque lot', 'Sonde et horloge, classeur des attestations'], corr: ['Pas de preuve de congélation : le poisson part à la cuisson ou il est congelé avant d’être servi cru.', 'Durée insuffisante : prolonger, puis noter la nouvelle heure de fin.'] },

    { id: 'cuisson', nom: 'Cuisson', court: 'Cuisson', niv: 'CCP', quand: has('cuisson', 'chaud', 'avance', 'broche'), fiche: 'refroidissement',
      but: 'C’est l’étape qui détruit les bactéries. Elle se vérifie au cœur du produit, pas à la couleur.',
      dangers: [['Microbes', 'Salmonella, Campylobacter, E. coli encore vivants au centre', 'Pièce trop épaisse, produit encore gelé, coup de feu'], ['Produits chimiques', 'Composés formés par une cuisson trop poussée', 'Aliments brûlés']],
      mesures: ['Vérifier à la sonde la pièce la plus épaisse, au début de chaque série.', 'Désinfecter la sonde entre deux mesures.', 'Ne jamais reposer le cuit sur le plat qui a porté le cru.', 'Client qui demande une viande saignante : possible pour une pièce entière bien saisie, pas pour du haché ni de la volaille.'],
      limites: [{ q: 'Viande hachée', v: '70 °C à cœur pendant 2 minutes, ou 71 °C', s: 'R', src: 'gbph', si: has('hachee', 'viandecrue', 'hachavance', 'prepviande') }, { q: 'Volaille, porc', v: '70 °C à cœur', s: 'R', src: 'sal', si: has('volaille', 'viande', 'prepviande') }, { q: 'Poisson', v: '60 °C à cœur pendant 1 minute (détruit les parasites courants)', s: 'R', src: 'it576', si: has('poisson') }, { q: 'Autres plats', v: '+63 °C à cœur au moins', s: 'R', src: 'gbph' }],
      surv: ['Température à cœur', 'Une mesure par série ou par type de produit et par service', 'Thermomètre à sonde'],
      corr: ['Température trop basse : poursuivre la cuisson et mesurer de nouveau.', 'Produit déjà servi : le reprendre si possible, le signaler au responsable, noter l’écart.'] },

    { id: 'bassetemp', nom: 'Cuisson à basse température', court: 'Basse température', niv: 'CCP', quand: has('bassetemp'), fiche: 'refroidissement',
      but: 'Moins c’est chaud, plus il faut de temps. Le couple température et durée doit être prouvé, pas estimé.',
      dangers: [['Microbes', 'Bactéries non détruites, ou spores qui se réveillent sous vide', 'Durée trop courte, bain trop froid, pièce trop épaisse']],
      mesures: ['Écrire la recette : épaisseur, température du bain, durée, température à cœur visée.', 'Attendre que le bain soit à température avant de plonger les poches.', 'Refroidir vite et étiqueter dès la sortie.'],
      limites: [{ q: 'Couple température et durée', v: 'Celui de votre recette validée (guide professionnel ou laboratoire)', s: 'O', src: 'r852' }, { q: 'Durée de vie sous vide', v: 'À valider ; sans étude, rester sur la durée maison de ce document', s: 'R', src: 'vm' }], surv: ['Température du bain et du cœur, heure de début et de fin', 'À chaque cuisson', 'Sonde à aiguille, minuteur'], corr: ['Durée ou température insuffisante : finir la cuisson à 70 °C à cœur, ou jeter.'] },

    { id: 'friture', nom: 'Friture', court: 'Friture', niv: 'PRPO', quand: has('friture'), fiche: 'huiles',
      but: 'Une huile trop chaude ou trop vieille devient impropre à la consommation.',
      dangers: [['Produits chimiques', 'Composés de dégradation de l’huile, acrylamide des frites trop brunes', 'Huile trop chauffée, trop vieille, miettes brûlées'], ['Microbes', 'Cœur mal cuit d’un produit surgelé', 'Panier trop plein']],
      mesures: ['Filtrer l’huile chaque jour et retirer les miettes.', 'Ne pas mélanger huile neuve et huile usée.', 'Baisser la température entre deux services.', 'Viser une couleur dorée, jamais brune.'],
      limites: [{ q: 'Composés polaires de l’huile', v: '25 % au plus', s: 'O', src: 'huile' }, { q: 'Polymères de triglycérides', v: '14 % au plus', s: 'O', src: 'huile' }, { q: 'Température pour les frites', v: 'Moins de 175 °C', s: 'O', src: 'acry' }], surv: ['Couleur, odeur, fumée, mousse, puis test de l’huile', 'Contrôle visuel chaque jour, test chaque semaine et en cas de doute', 'Testeur électronique ou bandelettes'], corr: ['Seuil atteint, huile qui fume ou qui mousse : vidanger tout le bain.', 'Remettre l’huile usée au collecteur, jamais à l’évier.'] },

    { id: 'broche', nom: 'Cuisson à la broche verticale', court: 'Broche', niv: 'CCP', quand: has('broche'), fiche: 'refroidissement',
      but: 'Seule la surface de la broche est cuite. On ne coupe que ce qui est doré.',
      dangers: [['Microbes', 'Viande encore crue sous la croûte, broche tiède entre deux services', 'Tranches trop épaisses, broche éteinte puis rallumée']],
      mesures: ['Couper fin, seulement la partie grillée, et finir les tranches sur la plaque.', 'Choisir une broche qui se vend dans la journée.', 'Broche surgelée : suivre le mode d’emploi du fabricant.', 'Récupérer le jus dans un bac propre et le jeter chaque soir.'],
      limites: [{ q: 'Tranches servies', v: '70 °C à cœur', s: 'R', src: 'sal' }, { q: 'Fin de journée', v: 'Pas de broche entamée gardée pour le lendemain', s: 'R', src: 'usage' }, { q: 'Tranches gardées au chaud', v: '+63 °C au moins', s: 'O', src: 'a2009t' }], surv: ['Température des tranches, heure d’allumage', 'Au début de chaque service', 'Sonde'], corr: ['Tranches insuffisamment cuites : retour sur la plaque.', 'Broche arrêtée et tiède : jeter la partie concernée.'] },

    { id: 'four', nom: 'Fabrication et cuisson du pain et des gâteaux', court: 'Fournil', niv: 'BPH', quand: has('four'),
      but: 'La cuisson du pain détruit les bactéries. Restent les corps étrangers, les allergènes et la cuisson trop poussée.',
      dangers: [['Corps étrangers', 'Lame, morceau de plastique, insecte dans la farine', 'Tamisage oublié, lames cassées'], ['Produits chimiques', 'Acrylamide dans les croûtes trop brunes', 'Four trop chaud'], ['Allergènes', 'Noix ou sésame dans un produit qui n’en contient pas', 'Bacs et pétrin non nettoyés']],
      mesures: ['Tamiser la farine et compter les lames en fin de fournée.', 'Aspirer la farine au sol au lieu de la balayer.', 'Fabriquer les produits à fruits à coque en dernier.', 'Chercher une croûte dorée plutôt que brune.'],
      limites: [{ q: 'Couleur de cuisson', v: 'La plus claire possible pour la recette', s: 'O', src: 'acry' }], surv: ['Tamis, lames, couleur', 'À chaque fournée', 'Contrôle visuel'], corr: ['Lame manquante : bloquer la fournée jusqu’à ce qu’on la retrouve.'] },

    { id: 'creme', nom: 'Crèmes, garnitures et desserts', court: 'Crèmes', niv: 'CCP', quand: has('cremes'), fiche: 'refroidissement',
      but: 'Lait, œufs et sucre : un milieu idéal pour les bactéries si la crème tiédit.',
      dangers: [['Microbes', 'Salmonella, staphylocoque doré, Bacillus cereus', 'Cuisson trop courte, refroidissement lent, mains, poche à douille réutilisée']],
      mesures: ['Porter la crème pâtissière à ébullition et la débarrasser aussitôt dans un bac propre et plat.', 'Filmer au contact et refroidir vite.', 'Poches à douille jetables. Une poche posée ne sert plus le lendemain.', 'Chantilly : siphon et fouet démontés et désinfectés chaque jour.'],
      limites: [{ q: 'Refroidissement', v: 'De +63 à +10 °C en moins de 2 heures', s: 'R', src: 'vm' }, { q: 'Conservation', v: '+3 °C au plus pour une crème faite à l’avance', s: 'O', src: 'a2009t' }], surv: ['Température et durée de refroidissement, étiquette', 'À chaque fabrication', 'Sonde'], corr: ['Refroidissement trop lent : jeter la crème. La recuire ne détruit pas les toxines.'] },

    { id: 'glace', nom: 'Fabrication des glaces', court: 'Glaces', niv: 'CCP', quand: x => x.tech.has('glace'), fiche: 'refroidissement',
      but: 'Une glace ne se cuit plus après la turbine : tout se joue à la pasteurisation et au nettoyage.',
      dangers: [['Microbes', 'Salmonella, Listeria, coliformes dans la machine', 'Mix mal pasteurisé, machine mal démontée']],
      mesures: ['Utiliser un mix pasteurisé, ou pasteuriser le vôtre selon le barème de votre recette.', 'Démonter et désinfecter la turbine ou la machine à l’italienne selon la notice.', 'Changer souvent l’eau du rince-cuillère, ou prendre un rince-cuillère à eau courante.', 'Ne jamais recongeler une glace fondue.'],
      limites: [{ q: 'Pasteurisation', v: 'Couple température et durée écrit dans votre recette', s: 'O', src: 'r852' }, { q: 'Stockage', v: '-18 °C au plus', s: 'O', src: 'a2009t' }, { q: 'Vitrine de service', v: '-10 °C au plus', s: 'R', src: 'it756' }], surv: ['Température du mix, propreté de la machine', 'À chaque fabrication', 'Afficheur du pasteurisateur, sonde'], corr: ['Barème non atteint : recommencer la pasteurisation. Glace fondue : jeter.'] },

    { id: 'jus', nom: 'Jus et smoothies minute', court: 'Jus', niv: 'BPH', quand: has('jus'),
      but: 'Un jus frais n’a pas été pasteurisé : il se boit tout de suite.',
      dangers: [['Microbes', 'Bactéries de la peau des fruits, machine collante', 'Fruits non lavés, presse mal démontée'], ['Allergènes', 'Lait, soja, fruits à coque dans le mixeur', 'Bol non rincé']],
      mesures: ['Laver tous les fruits, même ceux qu’on épluche.', 'Rincer le bol entre deux boissons, le laver au détergent entre deux allergènes.', 'Démonter et laver la presse à chaque fin de service.'],
      limites: [{ q: 'Jus ou fruits taillés gardés au froid', v: '+4 °C au plus', s: 'O', src: 'a2013' }, { q: 'Durée', v: 'Servi à la minute ; sinon dans la journée', s: 'R', src: 'usage' }], surv: ['Propreté des machines, heure de pressage', 'À chaque service', 'Contrôle visuel'], corr: ['Jus resté hors du froid : jeter.'] },

    { id: 'refroid', nom: 'Refroidissement rapide', court: 'Refroidissement', niv: 'CCP', quand: has('avance', 'cremes', 'bassetemp'), fiche: 'refroidissement',
      but: 'Entre +63 et +10 °C, les bactéries se multiplient très vite et certaines fabriquent des toxines que la recuisson ne détruit pas.',
      dangers: [['Microbes', 'Clostridium perfringens, Bacillus cereus', 'Grande marmite laissée à refroidir toute seule, bacs trop pleins']],
      mesures: ['Répartir en bacs peu épais (moins de 10 cm).', { t: 'Utiliser la cellule de refroidissement et y laisser la sonde.', si: x => x.eq.has('cellule') }, { t: 'Sans cellule : bacs plats dans un bain d’eau glacée, remuer, puis réfrigérateur. Garder ces préparations en petite quantité.', si: x => !x.eq.has('cellule') }, 'Noter l’heure de début, l’heure de fin et les deux températures.'],
      limites: [{ q: 'Temps', v: 'De +63 à +10 °C en moins de 2 heures', s: x => x.mode.has('collectif') ? 'O' : 'R', src: 'vm' }, { q: 'Ensuite', v: 'Conservation à +3 °C au plus', s: 'O', src: 'a2009t' }], surv: ['Température à cœur au début et après 2 heures', 'À chaque préparation cuite à l’avance', 'Thermomètre à sonde'],
      corr: ['Plus de 10 °C après 2 heures : jeter la préparation.', 'Chercher la cause : épaisseur, quantité, matériel. Changer la méthode dès la fois suivante.'] },

    { id: 'sousvide', nom: 'Mise sous vide', court: 'Sous vide', niv: 'PRPO', quand: has('sousvide'), fiche: 'etiquettes',
      but: 'Sans air, l’odeur ne prévient plus : une bactérie comme celle du botulisme peut se développer sans signe visible.',
      dangers: [['Microbes', 'Clostridium botulinum, Listeria', 'Durée de vie trop longue, froid insuffisant, sac percé']],
      mesures: ['Mettre sous vide un produit très frais et froid, jamais tiède.', 'Séparer le cru et le cuit : soit deux machines, soit un nettoyage complet entre les deux.', 'Vérifier la soudure : ni pli, ni bulle.', 'Étiqueter chaque sac aussitôt.'],
      limites: [{ q: 'Durée de vie', v: 'Doit être validée : guide professionnel ou étude d’un laboratoire', s: 'O', src: 'vm' }, { q: 'Température', v: 'Celle du produit, +4 °C au plus', s: 'O', src: 'a2009t' }, { q: 'Sac ouvert', v: 'À utiliser dans les 24 heures', s: 'R', src: 'gbph' }], surv: ['Soudure, étiquette, date', 'À chaque mise sous vide', 'Contrôle visuel'], corr: ['Sac gonflé ou percé : jeter sans goûter.'] },

    { id: 'bocaux', nom: 'Bocaux et conserves', court: 'Bocaux', niv: 'CCP', quand: has('bocaux'), fiche: 'etiquettes',
      but: 'Un bocal gardé à température ambiante sans traitement suffisant peut transmettre le botulisme. C’est rare, mais très grave.',
      dangers: [['Microbes', 'Toxine botulique', 'Barème de stérilisation inconnu, joint défectueux']],
      mesures: ['Faire valider le barème de stérilisation par un organisme compétent avant toute vente. Ce document ne donne pas de barème.', 'Sans barème validé : garder les bocaux au froid, +3 °C au plus, avec la durée maison.', 'Numéroter les lots et garder un bocal témoin.'],
      limites: [{ q: 'Bocal vendu à température ambiante', v: 'Barème de stérilisation validé, écrit et enregistré', s: 'O', src: 'r852' }, { q: 'Bocal sans barème validé', v: '+3 °C au plus', s: 'O', src: 'a2009t' }], surv: ['Température et durée de stérilisation, étanchéité', 'À chaque cuisson de bocaux', 'Autoclave avec enregistreur'], corr: ['Bocal bombé, qui fuit ou qui s’ouvre sans effort : jeter sans goûter et contrôler tout le lot.'] },

    { id: 'rechauffe', nom: 'Remise en température', court: 'Réchauffage', niv: 'CCP', quand: x => x.tech0.has('avance') || x.steps.has('rechauffe'), fiche: 'refroidissement',
      but: 'Réchauffer vite et fort. Un plat qui tiédit au bain-marie pendant une heure est un bouillon de culture.',
      dangers: [['Microbes', 'Bactéries qui repartent pendant une montée trop lente', 'Réchauffage au bain-marie, bacs trop pleins, plusieurs réchauffages']],
      mesures: ['Réchauffer au four, à la casserole ou au micro-ondes. Le bain-marie sert à maintenir, pas à réchauffer.', 'Ne sortir que la quantité du service.', 'Un plat réchauffé ne se réchauffe pas deux fois.'],
      limites: [{ q: 'Temps', v: 'De +10 à +63 °C en moins d’1 heure', s: x => x.mode.has('collectif') ? 'O' : 'R', src: 'vm' }, { q: 'À cœur', v: '+63 °C au moins, 75 °C conseillés', s: 'R', src: 'gbph' }], surv: ['Température à cœur en fin de réchauffage', 'À chaque service', 'Thermomètre à sonde'], corr: ['Moins de 63 °C : poursuivre tout de suite.', 'Plus d’1 heure entre les deux : jeter.'] },

    { id: 'chaud', nom: 'Maintien au chaud', court: 'Maintien au chaud', niv: 'PRPO', quand: x => x.tech.has('chaud') || x.steps.has('chaud'), fiche: 'temperatures',
      but: 'Au-dessus de 63 °C, les bactéries ne se développent plus.',
      dangers: [['Microbes', 'Multiplication dans un plat tiède', 'Bain-marie allumé trop tard, couvercle ôté, fond de bac']],
      mesures: ['Allumer l’appareil 30 minutes avant d’y mettre les plats.', 'Déposer des plats déjà chauds, couverts, et remuer souvent.', 'Ne pas compléter un vieux bac avec du neuf.'],
      limites: [{ q: 'Plat servi ou livré chaud', v: '+63 °C au moins', s: 'O', src: 'a2009t' }], surv: ['Température à cœur', 'Au début et au milieu de chaque service', 'Thermomètre à sonde'], corr: ['Un peu sous 63 °C : réchauffer aussitôt à cœur.', 'Durée inconnue sous 63 °C : jeter.'] },

    { id: 'vitrine', nom: 'Vitrine, buffet, étal', court: 'Vitrine', niv: 'PRPO', quand: has('vitrine'), fiche: 'temperatures',
      but: 'Ce que le client voit doit rester froid et protégé des mains, des postillons et de la poussière.',
      dangers: [['Microbes', 'Réchauffement des produits exposés', 'Vitrine trop chargée, spots, soleil'], ['Contamination', 'Mains, toux, monnaie', 'Vitre absente, pinces sales']],
      mesures: ['Ne pas dépasser la ligne de charge de la vitrine.', 'Garnir en petite quantité et renouveler.', 'Une pince par famille de produits, changée à chaque service.', 'Afficher les allergènes à côté des produits non emballés.'],
      limites: [{ q: 'Produits exposés', v: 'La même température que dans le réfrigérateur', s: 'O', src: 'a2009t' }, { q: 'Portion non emballée rendue par un client', v: 'Ne se ressert jamais', s: x => x.mode.has('collectif') ? 'O' : 'R', src: 'a2013' }], surv: ['Température du produit le plus haut de la pile', 'Deux fois par jour', 'Sonde ou thermomètre de vitrine'], corr: ['Produit au-dessus de sa température : le retirer, mesurer, décider (retour au froid ou poubelle) et noter.'] },

    { id: 'livraison', nom: 'Emballage, transport et livraison', court: 'Livraison', niv: 'PRPO', quand: has('livraison', 'plateforme', 'evenement', 'marche', 'collectif'), fiche: 'livraison',
      but: 'La cuisine s’arrête chez le client : le trajet compte.',
      dangers: [['Microbes', 'Plat chaud qui tiédit, plat froid qui se réchauffe', 'Attente du livreur, sac ouvert, trajet long'], ['Contamination', 'Sac isotherme sale, sauce renversée', 'Sac jamais lavé']],
      mesures: ['Séparer le chaud et le froid dans deux contenants.', 'Emballer au dernier moment, fermer l’emballage, écrire les allergènes.', 'Laver et désinfecter les sacs et les caisses chaque jour d’usage.', { t: 'Plateforme : remettre la commande directement au livreur, sans attente sur le comptoir.', si: x => x.mode.has('plateforme') }],
      limites: [{ q: 'Plats chauds', v: '+63 °C au moins jusqu’à la remise', s: 'O', src: 'it756' }, { q: 'Plats froids', v: 'La température maximale du produit, +3 °C pour les plats préparés à l’avance', s: 'O', src: 'a2009t' }], surv: ['Température au départ, heure de départ', 'Une commande par service au moins', 'Sonde'], corr: ['Commande qui attend et passe sous 63 °C : refaire ou réchauffer à cœur.'] },

    { id: 'service', nom: 'Service, vente et restes', court: 'Service', niv: 'BPH', quand: () => true,
      but: 'Derniers gestes, dernières contaminations possibles.',
      dangers: [['Contamination', 'Doigts dans l’assiette, torchon douteux, monnaie', 'Rythme du service'], ['Allergènes', 'Erreur d’assiette ou réponse inventée à un client allergique', 'Information orale, équipe non formée']],
      mesures: ['Tenir l’assiette par le bord et les couverts par le manche.', 'Donner l’information allergènes par écrit, ne jamais répondre de mémoire.', 'Jeter le pain, le beurre et les sauces revenus de table.', 'Proposer un emballage au client qui veut emporter ses restes.'],
      limites: [{ q: 'Restes revenus de table', v: 'Jamais resservis', s: x => x.mode.has('collectif') ? 'O' : 'R', src: 'a2013' }, { q: 'Allergènes', v: 'Information écrite, à disposition du client', s: 'O', src: 'spAll' }], surv: ['Propreté du passe, tenue du personnel', 'À chaque service', 'Vigilance du responsable'], corr: ['Doute sur une assiette : la refaire.'] }
  ];
  /* maîtrise en regard de chaque danger, quand une étape en a plusieurs */
  D.MAITRISE = {
    reception: ['Contrôler la température avant de signer, ranger au froid aussitôt.', 'Vérifier les emballages et la propreté du camion, refuser un colis ouvert.'],
    froid: ['Relever deux fois par jour, laisser l’air circuler, ne pas surcharger.', 'Cru en bas, cuit en haut, tout est couvert.'],
    negatif: ['Relever deux fois par jour, dégivrer, garder la porte fermée.', 'Refermer les sachets entamés et noter la date.'],
    sec: ['Tout surélever, vider les sacs entamés dans des bacs fermés.', 'Placard séparé pour les produits d’entretien, flacons étiquetés.'],
    vegetaux: ['Laver dans une grande eau froide, désinfecter, rincer, mettre au froid.', 'Trier avant de laver, changer l’eau.', 'Respecter le dosage de l’étiquette, rincer abondamment.'],
    assemblage: ['Se laver les mains, sortir les ingrédients par petites quantités.', 'Matériel propre, commandes « allergie » préparées en premier.'],
    decoupe: ['Petites quantités hors du froid, outils désinfectés entre deux espèces.', 'Parage soigné, contrôle à l’œil et au toucher.'],
    poissoncru: ['Congélation ou poisson d’élevage tracé, avec la preuve au classeur.', 'Froid entre 0 et +2 °C, de l’arrivée au service.'],
    cuisson: ['Mesurer à cœur la pièce la plus épaisse.', 'Cuire sans brûler, nettoyer le grill entre deux services.'],
    friture: ['Filtrer et tester l’huile, rester sous 175 °C pour les frites.', 'Ne pas surcharger le panier, suivre la durée du fabricant.'],
    four: ['Tamiser la farine, compter les lames en fin de fournée.', 'Chercher une croûte dorée plutôt que brune.', 'Fabriquer les produits à fruits à coque en dernier, nettoyer les bacs.'],
    jus: ['Laver tous les fruits, démonter la presse chaque jour.', 'Laver le bol au détergent entre deux allergènes.'],
    vitrine: ['Garnir en petite quantité, sous la ligne de charge.', 'Vitre, pinces réservées, mains lavées après la monnaie.'],
    livraison: ['Séparer le chaud et le froid, emballer au dernier moment.', 'Laver et désinfecter les sacs et les caisses chaque jour.'],
    service: ['Tenir l’assiette par le bord, torchons propres, mains lavées.', 'Information écrite, jamais de réponse de mémoire.']
  };
  D.E = Object.fromEntries(D.ETAPES.map(e => [e.id, e]));
  D.NIV = { BPH: { l: 'Bonne pratique', d: 'Le geste d’hygiène suffit à maîtriser le danger.' }, PRPO: { l: 'Point à surveiller', d: 'Étape importante, contrôlée et notée régulièrement (PRPo dans la norme ISO 22000).' }, CCP: { l: 'Point critique', d: 'Une limite mesurable. Si elle est dépassée, on agit avant de servir (CCP dans la méthode HACCP).' } };

  /* ---------- zones et nettoyage : [élément, fréquence, méthode, si] ----------
     u usage, s service, j jour, h semaine, m mois, t trimestre, a an */
  D.FREQ = { u: 'Après chaque usage', s: 'Fin de chaque service', j: 'Chaque jour', h: 'Chaque semaine', m: 'Chaque mois', t: 'Tous les 3 mois', a: 'Chaque année' };
  const DD = 'Nettoyer-désinfecter, laisser agir, rincer, laisser sécher', DE = 'Dégraisser, rincer', NE = 'Nettoyer, rincer, sécher', eq = k => x => x.eq.has(k);
  D.ZONES = [
    { id: 'cuisine', label: 'Cuisine', t: [['Plans de travail', 'u', DD], ['Planches et couteaux', 'u', 'Lave-vaisselle ou lavage à la main, puis désinfection'], ['Lave-mains, savon, essuie-mains', 'j', DD + '. Recharger le savon et le papier'], ['Poignées, interrupteurs, boutons', 'j', 'Désinfecter à la lingette ou au spray'], ['Plaques, piano, grill', 's', DE, x => x.tech.has('cuisson')], ['Sol et siphon', 's', 'Balayer, dégraisser à la brosse, racler'], ['Four', 'h', 'Décaper à froid avec des gants, rincer', eq('four')], ['Hotte : filtres', 'h', 'Lave-vaisselle ou bain dégraissant', eq('hotte')], ['Hotte : conduit', 'a', 'Dégraissage par une entreprise, garder le certificat', eq('hotte')], ['Friteuse', 'h', 'Vidanger, dégraisser la cuve, rincer, sécher', eq('friteuse')], ['Trancheur', 'u', 'Débrancher, démonter, laver, désinfecter, sécher', eq('trancheur')], ['Hachoir', 'u', 'Démonter, laver, désinfecter, ranger au froid', eq('hachoir')], ['Machine sous vide', 'u', 'Désinfecter la cuve et la barre de soudure', eq('sousvide')], ['Bain-marie', 'j', 'Vider l’eau, nettoyer, sécher', eq('bainmarie')], ['Micro-ondes', 'j', DD, eq('microondes')], ['Broche et bac à jus', 'j', 'Démonter, dégraisser, désinfecter', eq('broche')], ['Murs, étagères', 'm', DE]] },
    { id: 'froid', label: 'Appareils froids', t: [['Poignées et joints', 'h', 'Désinfecter, vérifier que le joint colle'], ['Étagères et parois des réfrigérateurs', 'h', DD], ['Ventilateur et évaporateur', 't', 'Couper, dépoussiérer, désinfecter'], ['Congélateur', 't', 'Dégivrer, nettoyer, désinfecter', x => x.steps.has('negatif')], ['Cellule de refroidissement', 'j', DD, eq('cellule')], ['Machine à glaçons', 'm', 'Vider, détartrer, désinfecter, jeter la première production', eq('glacons')]] },
    { id: 'plonge', label: 'Plonge', t: [['Évier, égouttoir', 'j', DD], ['Lave-vaisselle : filtres et bras', 'j', 'Démonter, rincer', eq('lavevaisselle')], ['Lave-vaisselle : détartrage', 'm', 'Produit détartrant, cycle à vide', eq('lavevaisselle')], ['Éponges et lavettes', 'j', 'Lavettes lavées chaque jour, éponges jetées souvent'], ['Bac à graisse', 't', 'Vidange par une entreprise, garder le bordereau', eq('bacgraisse')]] },
    { id: 'salle', label: 'Salle', t: [['Tables, chaises', 's', 'Nettoyer, désinfecter après chaque client'], ['Cartes, terminal de paiement', 'j', 'Désinfecter à la lingette'], ['Sol', 'j', 'Aspirer, laver']] },
    { id: 'bar', label: 'Bar', t: [['Plan de bar, bec de tirage', 'j', DD], ['Machine à café : buse et groupe', 'j', 'Purger la buse, rincer le groupe', eq('cafe')], ['Verrerie et bacs', 'j', 'Lave-verres à eau très chaude'], ['Presse, blender', 'u', 'Démonter, laver, désinfecter', eq('presse')]] },
    { id: 'vitrine', label: 'Vitrine et comptoir', t: [['Vitre et surfaces', 'j', DD], ['Pinces, plateaux, étiquettes', 'j', 'Lave-vaisselle'], ['Fond de vitrine et grille', 'h', DD], ['Balance, caisse', 'j', 'Désinfecter à la lingette']] },
    { id: 'fournil', label: 'Fournil et laboratoire', t: [['Tour, marbre', 'u', 'Racler, nettoyer, désinfecter'], ['Pétrin, batteur', 'u', 'Racler, laver la cuve et les outils', eq('petrin')], ['Laminoir, façonneuse', 'j', 'Brosser, aspirer la farine', eq('laminoir')], ['Chambre de pousse', 'h', DD, eq('pousse')], ['Sol', 'j', 'Aspirer la farine, puis laver'], ['Bacs à farine, tamis', 'm', 'Vider, brosser, sécher']] },
    { id: 'labo-viande', label: 'Atelier de découpe', t: [['Billot et planches', 'u', 'Racler, brosser à l’eau chaude, désinfecter'], ['Couteaux, fusils, gants maille', 'u', 'Laver, désinfecter, ranger au sec'], ['Scie, attendrisseur', 'u', 'Démonter, laver, désinfecter', eq('scie')], ['Crochets, rails', 'h', DD], ['Sol et siphon', 'j', 'Racler, dégraisser à la brosse, désinfecter'], ['Bac à os et déchets', 'j', 'Vider, laver, désinfecter']] },
    { id: 'poissonnerie', label: 'Étal et atelier poisson', t: [['Étal', 'j', 'Vider la glace, dégraisser, désinfecter, rincer'], ['Planches, couteaux, écailleur', 'u', DD], ['Machine à glace', 'm', 'Vider, détartrer, désinfecter', eq('glacons')], ['Bacs de criée', 'j', 'Laver, désinfecter, stocker retournés'], ['Sol et siphon', 'j', 'Racler, dégraisser, désinfecter']] },
    { id: 'glacier', label: 'Laboratoire glace', t: [['Turbine, pasteurisateur', 'u', 'Rincer, démonter, désinfecter selon la notice', eq('turbine')], ['Machine à glace à l’italienne', 'j', 'Vider, démonter, désinfecter selon la notice', eq('italienne')], ['Rince-cuillère', 'j', 'Vider, désinfecter, eau renouvelée souvent']] },
    { id: 'camion', label: 'Camion', t: [['Plans de travail, plaques', 's', DD], ['Lave-mains, savon, papier', 's', DD], ['Réservoir d’eau propre', 'm', 'Vider, désinfecter, rincer, remplir d’eau potable'], ['Réservoir d’eaux usées', 'j', 'Vider dans un réseau autorisé, rincer'], ['Sol, marchepied', 's', 'Dégraisser, rincer'], ['Extérieur, auvent', 'h', 'Laver']] },
    { id: 'reserve', label: 'Réserve', t: [['Sol', 'h', 'Balayer, laver'], ['Étagères', 'm', 'Vider, nettoyer, sécher, vérifier les dates']] },
    { id: 'sanitaires', label: 'Toilettes et vestiaires', t: [['Cuvette, lavabo, robinets, poignées', 'j', DD], ['Savon, essuie-mains, poubelle', 'j', 'Recharger, vider'], ['Sol', 'j', 'Laver, désinfecter'], ['Casiers', 'm', 'Vider, nettoyer']] },
    { id: 'dechets', label: 'Poubelles', t: [['Poubelles de cuisine', 's', 'Vider, changer le sac'], ['Bacs et couvercles', 'j', 'Laver, désinfecter'], ['Local ou emplacement des bacs', 'h', 'Laver au jet, désinfecter'], ['Bac à biodéchets', 'h', 'Laver, désinfecter']] },
    { id: 'transport', label: 'Véhicule et sacs de livraison', t: [['Sacs et caisses isothermes', 'j', DD], ['Véhicule', 'h', 'Vider, laver, désinfecter']] }
  ];
  D.Z = Object.fromEntries(D.ZONES.map(z => [z.id, z]));

  D.EQUIP = [
    { id: 'sonde', label: 'Thermomètre à sonde' }, { id: 'cellule', label: 'Cellule de refroidissement' }, { id: 'four', label: 'Four' }, { id: 'hotte', label: 'Hotte' }, { id: 'friteuse', label: 'Friteuse' }, { id: 'bainmarie', label: 'Bain-marie, vitrine chaude' }, { id: 'microondes', label: 'Micro-ondes' }, { id: 'lavevaisselle', label: 'Lave-vaisselle' }, { id: 'trancheur', label: 'Trancheur à jambon' }, { id: 'hachoir', label: 'Hachoir' }, { id: 'sousvide', label: 'Machine sous vide' }, { id: 'broche', label: 'Broche verticale' }, { id: 'petrin', label: 'Pétrin, batteur' }, { id: 'laminoir', label: 'Laminoir, façonneuse' }, { id: 'pousse', label: 'Chambre de pousse' }, { id: 'scie', label: 'Scie à os, attendrisseur' }, { id: 'turbine', label: 'Turbine à glace' }, { id: 'italienne', label: 'Machine à glace italienne' }, { id: 'glacons', label: 'Machine à glaçons ou à glace' }, { id: 'cafe', label: 'Machine à café' }, { id: 'presse', label: 'Presse-agrumes, blender' }, { id: 'bacgraisse', label: 'Bac à graisse' }
  ];

  D.FROIDS = [
    { v: 'frigo', label: 'Réfrigérateur' }, { v: 'chambre', label: 'Chambre froide' }, { v: 'vitrine', label: 'Vitrine froide' }, { v: 'congel', label: 'Congélateur' }, { v: 'chaud', label: 'Maintien au chaud' }
  ];

  /* ---------- métiers ---------- */
  const F = (nom, type, contenu) => ({ nom, type, contenu });
  const C = (nom, p) => ({ nom, p });
  D.METIERS = [
    { id: 'restaurant', label: 'Restaurant', un: 'un restaurant', d: 'Cuisine faite sur place, service à table', prod: 'viande volaille hachee charcuterie poisson oeufs lait fromage legumes crudites prep patisserie surgeles sec', tech: 'cuisson avance chaud crudites decongelation', mode: 'place emporter', zones: 'cuisine froid plonge salle bar reserve sanitaires dechets', eq: 'sonde four hotte lavevaisselle trancheur microondes cafe bacgraisse', form: 1,
      froids: [F('Chambre froide', 'chambre', ['viande', 'volaille', 'legumes', 'prep']), F('Table réfrigérée du passe', 'frigo', ['crudites', 'prep', 'lait']), F('Frigo desserts', 'frigo', ['patisserie', 'lait']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Entrecôte, sauce au poivre', 'minute'), C('Blanquette de veau', 'avance'), C('Salade composée', 'froid'), C('Soupe du jour', 'chaud'), C('Tarte maison', 'avfroid')],
      vigi: ['Les plats en sauce de la veille : le refroidissement est votre étape la plus fragile.', 'Le passe : cru et prêt à servir s’y croisent en plein coup de feu. Gardez deux zones séparées.', 'Les fonds de sauce : datez chaque bac, videz-le avant d’en ouvrir un autre.', 'La formation d’hygiène de 14 heures concerne votre établissement : gardez l’attestation dans ce classeur.'] },
    { id: 'brasserie', label: 'Bistrot, brasserie', un: 'une brasserie', d: 'Plats du jour, planches, bar', prod: 'viande hachee volaille charcuterie poisson oeufs lait fromage legumes crudites prep patisserie surgeles sec', tech: 'cuisson avance chaud friture crudites viandecrue oeufcru decongelation', mode: 'place emporter', zones: 'cuisine froid plonge salle bar reserve sanitaires dechets', eq: 'sonde four hotte friteuse bainmarie lavevaisselle trancheur hachoir microondes cafe glacons bacgraisse', form: 1,
      froids: [F('Chambre froide', 'chambre', ['viande', 'hachee', 'volaille', 'legumes', 'prep']), F('Table réfrigérée', 'frigo', ['crudites', 'prep', 'charcuterie']), F('Congélateur', 'congel', ['surgeles']), F('Bain-marie', 'chaud', [])],
      carte: [C('Steak haché ou tartare au couteau', 'viandecrue'), C('Plat du jour en sauce', 'avance'), C('Frites', 'frit'), C('Planche de charcuterie et fromages', 'achete'), C('Mousse au chocolat maison', 'oeufcru')],
      vigi: ['Le tartare : hachage à la commande, jamais d’avance.', 'Les planches : la charcuterie tranchée ne reste pas sur le bar.', 'La machine à glaçons : on l’oublie souvent dans le nettoyage.', 'La mousse et la mayonnaise maison : 24 heures au froid, puis poubelle.'] },
    { id: 'pizzeria', label: 'Pizzeria', un: 'une pizzeria', d: 'Four, pâtons, garnitures', prod: 'charcuterie hachee volaille poisson fromage lait legumes crudites pates patisserie surgeles sec', tech: 'cuisson crudites decongelation four oeufcru', mode: 'place emporter plateforme livraison', zones: 'cuisine froid plonge salle reserve sanitaires dechets transport', eq: 'sonde four hotte lavevaisselle trancheur petrin cafe', form: 1,
      froids: [F('Meuble à pizza', 'frigo', ['charcuterie', 'fromage', 'crudites', 'hachee']), F('Frigo pâtons', 'frigo', ['pates']), F('Chambre froide', 'chambre', ['charcuterie', 'fromage', 'legumes']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Pizza au jambon et champignons', 'minute'), C('Pizza au bœuf haché', 'minute'), C('Salade verte et roquette', 'froid'), C('Tiramisu maison', 'oeufcru')],
      vigi: ['Le meuble à garnitures : ouvert tout le service, il se réchauffe. Prenez la température d’un bac, pas de l’afficheur.', 'La roquette et le basilic posés après cuisson ne sont plus protégés par le four : lavage soigné.', 'Le bœuf haché et la volaille en garniture doivent être cuits à cœur avant ou pendant le passage au four.', 'La farine : gluten partout. Ne promettez jamais une pizza « sans trace » si vous ne pouvez pas l’assurer.'] },
    { id: 'burger', label: 'Fast-food, burgers', un: 'un fast-food', d: 'Steaks hachés, frites, sauces', prod: 'hachee volaille charcuterie fromage lait legumes crudites surgeles glace sec', tech: 'cuisson friture crudites chaud decongelation', mode: 'place emporter plateforme', zones: 'cuisine froid plonge salle reserve sanitaires dechets', eq: 'sonde hotte friteuse bainmarie lavevaisselle microondes glacons bacgraisse', form: 1,
      froids: [F('Frigo steaks hachés', 'frigo', ['hachee']), F('Table réfrigérée garnitures', 'frigo', ['crudites', 'fromage', 'charcuterie']), F('Congélateur frites et nuggets', 'congel', ['surgeles']), F('Maintien au chaud', 'chaud', [])],
      carte: [C('Burger au steak haché frais', 'minute'), C('Burger au poulet pané', 'frit'), C('Frites', 'frit'), C('Salade, tomate, oignon', 'froid')],
      vigi: ['Le steak haché : c’est votre produit le plus sensible. Froid à +2 °C, cuisson à cœur, même si le client le demande rosé.', 'Les frites : dorées, pas brunes, dans une huile sous 175 °C.', 'Les bacs de garnitures : petites quantités renouvelées plutôt qu’un grand bac pour la journée.', 'Les pinces : une pour le cru, une pour le cuit, de deux couleurs différentes.'] },
    { id: 'kebab', label: 'Kebab, tacos', un: 'un kebab', d: 'Broche, frites, sauces', prod: 'volaille viande hachee prepviande charcuterie fromage lait legumes crudites surgeles sec', tech: 'broche cuisson friture crudites chaud decongelation', mode: 'place emporter plateforme', zones: 'cuisine froid plonge salle reserve sanitaires dechets', eq: 'sonde hotte friteuse broche bainmarie lavevaisselle glacons bacgraisse', form: 1,
      froids: [F('Frigo viandes', 'frigo', ['volaille', 'viande', 'prepviande', 'hachee']), F('Saladette', 'frigo', ['crudites', 'fromage']), F('Congélateur', 'congel', ['surgeles']), F('Bac de maintien au chaud', 'chaud', [])],
      carte: [C('Kebab à la broche', 'broche'), C('Tacos au poulet', 'minute'), C('Frites', 'frit'), C('Crudités et sauces', 'froid')],
      vigi: ['La broche : dimensionnez-la pour une journée. Une broche entamée ne se garde pas pour le lendemain.', 'Les tranches coupées d’avance : au-dessus de 63 °C, sinon elles repassent sur la plaque.', 'Le nom du produit : la composition de la broche (dinde, veau, bœuf) doit être celle affichée.', 'La saladette : elle reste ouverte longtemps, contrôlez-la en milieu de service.'] },
    { id: 'sandwicherie', label: 'Sandwicherie, snack', un: 'une sandwicherie', d: 'Sandwichs, salades, paninis', prod: 'charcuterie volaille oeufs fromage lait legumes crudites sandwich patisserie surgeles sec', tech: 'crudites vitrine cuisson decongelation', mode: 'emporter place plateforme', zones: 'cuisine froid plonge vitrine salle reserve sanitaires dechets', eq: 'sonde four lavevaisselle trancheur microondes cafe', form: 1,
      froids: [F('Vitrine sandwichs', 'vitrine', ['sandwich', 'patisserie']), F('Saladette', 'frigo', ['crudites', 'charcuterie']), F('Réfrigérateur', 'frigo', ['charcuterie', 'fromage', 'lait']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Sandwich jambon beurre', 'froid'), C('Sandwich thon crudités', 'froid'), C('Panini chaud', 'minute'), C('Salade composée', 'froid')],
      vigi: ['Les sandwichs fabriqués le matin : le temps à température ambiante est votre risque principal. Fabriquez par petites séries.', 'La vitrine : la température affichée est celle de l’air, pas celle du sandwich du dessus.', 'Le thon et les œufs mayonnaise : petits bacs, jamais complétés.', 'Les invendus : décidez à l’avance ce qui est jeté chaque soir, et tenez-vous-y.'] },
    { id: 'creperie', label: 'Crêperie', un: 'une crêperie', d: 'Galettes, garnitures, cidre', prod: 'charcuterie viande oeufs lait fromage legumes crudites poisson patisserie surgeles glace sec', tech: 'cuisson crudites avance decongelation', mode: 'place emporter', zones: 'cuisine froid plonge salle bar reserve sanitaires dechets', eq: 'sonde hotte lavevaisselle trancheur microondes cafe', form: 1,
      froids: [F('Table réfrigérée garnitures', 'frigo', ['charcuterie', 'fromage', 'crudites', 'oeufs']), F('Frigo pâte à crêpes', 'frigo', ['lait', 'prep']), F('Congélateur', 'congel', ['surgeles', 'glace'])],
      carte: [C('Galette complète', 'minute'), C('Galette aux poireaux et saumon', 'avance'), C('Salade verte', 'froid'), C('Crêpe au caramel', 'minute')],
      vigi: ['La pâte à crêpes : lait et œufs crus. Au froid, datée, et on ne complète pas la pâte de la veille.', 'La motte de beurre et la louche qui restent sur le plan de travail : renouvelez-les à chaque service.', 'Le sarrasin est souvent moulu avec du blé : vérifiez l’étiquette avant de répondre à un client cœliaque.', 'Les fondues de poireaux et sauces préparées d’avance : refroidissement rapide et date sur le bac.'] },
    { id: 'foodtruck', label: 'Food-truck', un: 'un food-truck', d: 'Cuisine en camion, marchés, événements', prod: 'hachee viande volaille charcuterie fromage lait legumes crudites prep surgeles sec', tech: 'cuisson friture crudites chaud avance', mode: 'marche emporter evenement', zones: 'camion froid dechets reserve', eq: 'sonde hotte friteuse bainmarie', form: 1,
      froids: [F('Frigo du camion', 'frigo', ['hachee', 'viande', 'crudites', 'prep']), F('Congélateur du camion', 'congel', ['surgeles']), F('Bain-marie', 'chaud', [])],
      carte: [C('Burger maison', 'minute'), C('Frites fraîches', 'frit'), C('Pulled pork préparé la veille', 'avance'), C('Coleslaw', 'froid')],
      vigi: ['L’eau : un point d’eau à commande non manuelle, du savon, du papier et un réservoir pour les eaux usées.', 'Le froid pendant le trajet : prenez la température au départ et à l’arrivée.', 'Le laboratoire où vous préparez d’avance doit figurer dans votre déclaration.', 'Les emplacements changent : tenez à jour la liste des marchés déclarés à la DDPP.'] },
    { id: 'darkkitchen', label: 'Dark kitchen', un: 'une dark kitchen', d: 'Cuisine sans salle, livraison seule', prod: 'viande volaille hachee poisson lait fromage legumes crudites prep patisserie surgeles sec', tech: 'cuisson avance chaud friture crudites decongelation', mode: 'plateforme livraison', zones: 'cuisine froid plonge reserve sanitaires dechets transport', eq: 'sonde four hotte friteuse bainmarie lavevaisselle cellule microondes bacgraisse', form: 1,
      froids: [F('Chambre froide partagée', 'chambre', ['viande', 'volaille', 'hachee', 'legumes']), F('Table réfrigérée', 'frigo', ['crudites', 'prep']), F('Congélateur', 'congel', ['surgeles']), F('Bain-marie', 'chaud', [])],
      carte: [C('Bowl au poulet', 'minute'), C('Curry préparé d’avance', 'avance'), C('Frites de patate douce', 'frit'), C('Salade thaï', 'froid')],
      vigi: ['Plusieurs marques, une seule cuisine : chaque recette vendue doit figurer dans l’étude, quelle que soit l’enseigne affichée.', 'Le temps d’attente du livreur : au-delà de quelques minutes, le plat tiédit.', 'Les allergènes : sans salle, l’information écrite passe par la fiche de l’application et l’étiquette du sac.', 'Local partagé : écrivez qui nettoie quoi, et quand.'] },
    { id: 'sushi', label: 'Sushi, poké', un: 'un restaurant de sushi', d: 'Poisson cru, riz vinaigré', prod: 'poisson volaille oeufs fromage legumes crudites prep surgeles sec', tech: 'poissoncru cuisson crudites decongelation avance', mode: 'place emporter plateforme', zones: 'cuisine froid plonge salle reserve sanitaires dechets', eq: 'sonde hotte lavevaisselle glacons', form: 1,
      froids: [F('Vitrine à poisson', 'vitrine', ['poisson']), F('Frigo poisson', 'frigo', ['poisson']), F('Frigo préparations', 'frigo', ['crudites', 'prep', 'fromage']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Sushi et sashimi de saumon', 'poissoncru'), C('Poké au thon', 'poissoncru'), C('Edamame et salade de chou', 'froid'), C('Brochettes de poulet', 'minute')],
      vigi: ['La preuve de congélation ou d’élevage du poisson : c’est le document clé de votre métier. Gardez-la à portée de main.', 'Le thon : une rupture de froid forme de l’histamine, que ni la cuisson ni la congélation ne détruisent.', 'Le riz vinaigré tenu à température ambiante : l’acidité le protège si la recette est respectée. Écrivez votre dosage et jetez le reste chaque soir.', 'Les couteaux et les nattes : désinfection entre deux poissons, nattes changées à chaque service.'] },
    { id: 'boulangerie', label: 'Boulangerie', un: 'une boulangerie', d: 'Pain, viennoiserie, snacking', prod: 'lait oeufs fromage charcuterie legumes crudites sandwich patisserie pates surgeles sec', tech: 'four cremes crudites vitrine cuisson decongelation', mode: 'boutique emporter', zones: 'fournil froid vitrine plonge reserve sanitaires dechets', eq: 'sonde four petrin laminoir pousse lavevaisselle trancheur', form: 0,
      froids: [F('Vitrine pâtisserie et snacking', 'vitrine', ['patisserie', 'sandwich']), F('Tour réfrigéré', 'frigo', ['pates', 'lait']), F('Réfrigérateur du laboratoire', 'frigo', ['lait', 'charcuterie', 'crudites']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Baguette et pains spéciaux', 'four'), C('Croissants, pains au chocolat', 'four'), C('Éclairs à la crème', 'creme'), C('Sandwich poulet crudités', 'froid'), C('Quiche lorraine', 'avfroid')],
      vigi: ['La crème pâtissière et les éclairs : refroidissement rapide, puis +4 °C jusqu’à la vente.', 'Le snacking : les sandwichs obéissent aux mêmes règles que dans un restaurant.', 'La farine attire les insectes : aspirez, ne balayez pas, et tamisez.', 'Les pains aux noix et au sésame : pinces et bacs séparés, étiquette allergènes visible.'] },
    { id: 'patisserie', label: 'Pâtisserie, salon de thé', un: 'une pâtisserie', d: 'Entremets, crèmes, chocolats', prod: 'lait oeufs ovo fromage legumes patisserie pates surgeles glace sec', tech: 'cremes four oeufcru vitrine congelation decongelation', mode: 'boutique emporter place', zones: 'fournil froid vitrine plonge salle reserve sanitaires dechets', eq: 'sonde four petrin laminoir lavevaisselle cellule cafe', form: 0,
      froids: [F('Vitrine à gâteaux', 'vitrine', ['patisserie']), F('Réfrigérateur crèmes', 'frigo', ['patisserie', 'lait', 'ovo']), F('Congélateur entremets', 'congel', ['surgeles'])],
      carte: [C('Entremets aux fruits', 'creme'), C('Choux à la crème', 'creme'), C('Macarons', 'four'), C('Mousse au chocolat', 'oeufcru'), C('Cakes et biscuits', 'four')],
      vigi: ['Les entremets congelés sur place : date de congélation écrite sur chaque pièce.', 'Les blancs et jaunes séparés d’avance : 24 heures au froid, ou passez aux œufs pasteurisés.', 'La poche à douille : jetable, une par préparation.', 'Les fruits à coque : ils se glissent partout. Fabriquez-les en dernier.'] },
    { id: 'boucherie', label: 'Boucherie', un: 'une boucherie', d: 'Découpe, haché minute, préparations', prod: 'viande hachee volaille abats prepviande charcuterie oeufs prep sec', tech: 'viandecrue vitrine sousvide cuisson', mode: 'boutique', zones: 'labo-viande froid vitrine plonge reserve sanitaires dechets', eq: 'sonde hachoir trancheur scie sousvide lavevaisselle', form: 0,
      froids: [F('Chambre froide carcasses', 'chambre', ['viande']), F('Vitrine viandes', 'vitrine', ['viande', 'volaille', 'prepviande', 'charcuterie']), F('Réfrigérateur abats et haché', 'frigo', ['abats', 'hachee'])],
      carte: [C('Pièces de bœuf, veau, agneau', 'decoupe'), C('Volailles', 'decoupe'), C('Steak haché à la demande', 'viandecrue'), C('Brochettes marinées', 'decoupe'), C('Rôti cuit', 'avfroid')],
      vigi: ['Le haché : devant le client et à la demande. Le préparer d’avance suppose une déclaration et des analyses.', 'La volaille et le porc : planches et couteaux à part, vitrine séparée du bœuf.', 'Les os et déchets animaux : ils ont leur propre filière de collecte, gardez les bordereaux.', 'La traçabilité du bœuf : naissance, élevage, abattage doivent rester lisibles jusqu’au ticket.'] },
    { id: 'traiteur', label: 'Charcutier-traiteur', un: 'un charcutier-traiteur', d: 'Plats cuisinés, charcuterie maison', prod: 'viande hachee volaille abats prepviande charcuterie poisson oeufs lait fromage legumes crudites prep patisserie surgeles sec', tech: 'cuisson avance chaud sousvide vitrine crudites bassetemp congelation decongelation', mode: 'boutique emporter evenement', zones: 'cuisine labo-viande froid vitrine plonge reserve sanitaires dechets transport', eq: 'sonde four hotte bainmarie cellule trancheur hachoir sousvide scie lavevaisselle bacgraisse', form: 0,
      froids: [F('Vitrine traiteur', 'vitrine', ['prep', 'charcuterie', 'crudites']), F('Chambre froide matières premières', 'chambre', ['viande', 'volaille', 'legumes']), F('Chambre froide produits finis', 'chambre', ['prep', 'charcuterie']), F('Congélateur', 'congel', ['surgeles']), F('Vitrine chaude', 'chaud', [])],
      carte: [C('Pâté de campagne, terrines', 'avfroid'), C('Bœuf bourguignon', 'avance'), C('Salade piémontaise', 'froid'), C('Poulet rôti', 'chaud'), C('Rôti de porc cuit basse température', 'basse')],
      vigi: ['La durée de vie de vos plats en barquette : au-delà de quelques jours, elle doit être démontrée par une étude.', 'Le jambon et les produits tranchés : Listeria aime les trancheurs. Démontage et désinfection après chaque usage.', 'Les plats servis chauds en vitrine : 63 °C au cœur du plat, pas sur l’afficheur.', 'Vendre à un restaurateur ou à une épicerie change votre statut : vérifiez la dérogation à l’agrément.'] },
    { id: 'evenementiel', label: 'Traiteur d’événements', un: 'un traiteur d’événements', d: 'Buffets, mariages, cocktails', prod: 'viande volaille poisson charcuterie oeufs lait fromage legumes crudites prep patisserie surgeles sec', tech: 'avance cuisson chaud crudites vitrine poissoncru decongelation', mode: 'evenement livraison', zones: 'cuisine froid plonge reserve sanitaires dechets transport', eq: 'sonde four hotte cellule bainmarie lavevaisselle bacgraisse', form: 0,
      froids: [F('Chambre froide produits finis', 'chambre', ['prep', 'patisserie', 'crudites']), F('Chambre froide matières premières', 'chambre', ['viande', 'poisson', 'legumes']), F('Véhicule réfrigéré', 'chambre', ['prep', 'patisserie']), F('Congélateur', 'congel', ['surgeles']), F('Étuve de transport', 'chaud', [])],
      carte: [C('Pièces cocktail froides', 'froid'), C('Saumon mariné', 'poissoncru'), C('Suprême de volaille, sauce', 'avance'), C('Pièce montée', 'creme')],
      vigi: ['Le buffet : 2 heures à température ambiante au plus, puis on remplace.', 'Le lieu de réception : vérifiez à l’avance l’eau, l’électricité et la place au froid.', 'Le chargement : prenez une température au départ et une à l’arrivée, notez les deux.', 'Les restes du buffet ne repartent pas au laboratoire pour être revendus.'] },
    { id: 'poissonnerie', label: 'Poissonnerie', un: 'une poissonnerie', d: 'Étal, découpe, plateaux', prod: 'poisson coquillages oeufs prep surgeles sec', tech: 'coquillages poissoncru vitrine cuisson decongelation', mode: 'boutique marche', zones: 'poissonnerie froid vitrine plonge reserve sanitaires dechets', eq: 'sonde glacons lavevaisselle sousvide', form: 0,
      froids: [F('Étal sous glace', 'vitrine', ['poisson']), F('Chambre froide poisson', 'chambre', ['poisson']), F('Congélateur', 'congel', ['surgeles'])],
      carte: [C('Poissons entiers et filets', 'decoupe'), C('Huîtres et moules', 'coquillage'), C('Crevettes cuites', 'achete'), C('Saumon gravlax maison', 'poissoncru')],
      vigi: ['La glace : fondante, propre, renouvelée, avec un écoulement. Le poisson ne baigne pas dans l’eau.', 'Les étiquettes de coquillages : 60 jours dans le classeur.', 'Le client qui veut manger cru : conseillez-lui une congélation préalable ou un poisson d’élevage tracé.', 'Le nom de l’espèce, la zone et la méthode de pêche doivent rester affichés.'] },
    { id: 'fromagerie', label: 'Crèmerie, fromagerie', un: 'une fromagerie', d: 'Coupe, plateaux, produits frais', prod: 'fromage lait charcuterie oeufs patisserie sec', tech: 'vitrine sousvide', mode: 'boutique marche', zones: 'vitrine froid plonge reserve sanitaires dechets', eq: 'sonde trancheur sousvide lavevaisselle', form: 0,
      froids: [F('Vitrine à la coupe', 'vitrine', ['fromage', 'charcuterie']), F('Vitrine produits frais', 'vitrine', ['lait']), F('Cave ou chambre d’affinage', 'chambre', ['fromage'])],
      carte: [C('Fromages à la coupe', 'achete'), C('Fromage blanc, crème, beurre', 'achete'), C('Plateau composé', 'froid'), C('Charcuterie tranchée', 'achete')],
      vigi: ['Les fromages au lait cru : informez les clients fragiles (jeunes enfants, femmes enceintes, personnes immunodéprimées).', 'La coupe : couteaux et fils changés entre un fromage au lait cru et un fromage pasteurisé.', 'La mise sous vide de portions : durée de vie à justifier.', 'Les planches en bois : raclées, brossées, séchées complètement.'] },
    { id: 'glacier', label: 'Glacier', un: 'un glacier', d: 'Glaces et sorbets maison', prod: 'lait oeufs ovo legumes glace surgeles patisserie sec', tech: 'glace crudites vitrine oeufcru', mode: 'boutique emporter place', zones: 'glacier froid vitrine plonge reserve sanitaires dechets', eq: 'sonde turbine italienne lavevaisselle glacons cafe', form: 0,
      froids: [F('Vitrine à glaces', 'congel', ['glace']), F('Congélateur de stockage', 'congel', ['glace', 'surgeles']), F('Réfrigérateur mix et crèmes', 'frigo', ['lait', 'ovo', 'patisserie'])],
      carte: [C('Crèmes glacées maison', 'glace'), C('Sorbets aux fruits', 'glace'), C('Glace à l’italienne', 'glace'), C('Gaufres et crêpes', 'minute')],
      vigi: ['La maturation du mix : au froid et chronométrée. Un mix oublié se jette.', 'La machine à l’italienne : le nettoyage de la notice, chaque jour, sans raccourci.', 'Le rince-cuillère : une eau qui stagne ensemence tous les bacs.', 'Les parfums à la noisette, à la pistache et au sésame : une cuillère par bac.'] },
    { id: 'jus', label: 'Bar à jus, smoothies', un: 'un bar à jus', d: 'Fruits pressés, bowls, soupes froides', prod: 'legumes crudites lait sandwich surgeles sec', tech: 'jus crudites decongelation', mode: 'emporter place plateforme', zones: 'bar froid vitrine plonge salle reserve sanitaires dechets', eq: 'sonde presse lavevaisselle glacons cafe', form: 2,
      froids: [F('Réfrigérateur fruits', 'frigo', ['legumes', 'crudites', 'lait']), F('Vitrine réfrigérée', 'vitrine', ['crudites', 'sandwich']), F('Congélateur fruits', 'congel', ['surgeles'])],
      carte: [C('Jus d’orange pressé', 'jus'), C('Smoothie banane et lait d’amande', 'jus'), C('Bowl granola et fruits', 'froid'), C('Salade de fruits', 'froid')],
      vigi: ['Le lavage des fruits : la lame emporte dans le jus ce qui est sur la peau.', 'Le blender : un rinçage ne suffit pas entre un lait d’amande et un client allergique.', 'Les graines germées : très sensibles, à garder au froid et à écarter pour les personnes fragiles.', 'Les bouteilles pressées d’avance : au froid, datées, vendues dans la journée.'] },
    { id: 'coffee', label: 'Coffee-shop, bar', un: 'un coffee-shop', d: 'Boissons, pâtisseries, petite restauration', prod: 'lait oeufs charcuterie fromage legumes crudites sandwich patisserie surgeles sec', tech: 'vitrine crudites cuisson decongelation four', mode: 'place emporter', zones: 'bar froid vitrine plonge salle reserve sanitaires dechets', eq: 'sonde cafe four lavevaisselle microondes glacons presse', form: 2,
      froids: [F('Vitrine à gâteaux', 'vitrine', ['patisserie', 'sandwich']), F('Frigo lait', 'frigo', ['lait']), F('Réfrigérateur', 'frigo', ['crudites', 'charcuterie', 'fromage'])],
      carte: [C('Boissons chaudes au lait', 'minute'), C('Carrot cake maison', 'four'), C('Avocado toast, œuf poché', 'minute'), C('Croque-monsieur', 'minute')],
      vigi: ['Le pichet de lait : jamais remis au froid puis réchauffé.', 'La buse vapeur : purgée et essuyée avec une lavette dédiée, changée souvent.', 'Les gâteaux à la crème ou au fromage frais : en vitrine froide, pas sous une cloche.', 'Les laits végétaux : pichets différents pour les clients allergiques.'] }
  ];
  D.METIERS.forEach(m => ['prod', 'tech', 'mode', 'zones', 'eq'].forEach(k => { m[k] = m[k].split(' '); }));
  D.M = Object.fromEntries(D.METIERS.map(m => [m.id, m]));

  /* ---------- durées de vie maison ---------- */
  D.DUREES = [
    { q: 'Plats cuisinés, sauces et fonds refroidis', v: s => `${s.duree || 3} jour${(s.duree || 3) > 1 ? 's' : ''} après la fabrication`, s: x => x.mode.has('collectif') ? 'O' : 'R', src: 'dix', si: x => x.tech.has('avance') || x.prod.has('prep') },
    { q: 'Préparations à l’œuf cru', v: () => '24 heures', s: 'R', src: 'sal', si: x => x.tech.has('oeufcru') },
    { q: 'Crèmes, entremets, pâtisseries garnies', v: () => '2 jours après la fabrication', s: 'R', src: 'dix', si: x => x.prod.has('patisserie') || x.tech.has('cremes') },
    { q: 'Sandwichs et salades faits sur place', v: () => 'Le jour même', s: 'R', src: 'usage', si: x => x.prod.has('sandwich') || x.tech.has('crudites') },
    { q: 'Produits frais entamés (charcuterie cuite, crème, crudités en sachet)', v: () => '1 jour après l’ouverture, 2 au plus', s: 'R', src: 'entame', si: () => true },
    { q: 'Sac sous vide ouvert', v: () => '24 heures', s: 'R', src: 'gbph', si: x => x.tech.has('sousvide') || x.prod.has('charcuterie') || x.prod.has('viande') },
    { q: 'Charcuterie sèche, fromages à pâte dure entamés', v: () => '5 jours', s: 'R', src: 'entame', si: x => x.prod.has('fromage') || x.prod.has('charcuterie') },
    { q: 'Mayonnaise et moutarde en seau, olives, beurre', v: () => '15 jours après l’ouverture', s: 'R', src: 'entame', si: x => x.prod.has('sec') },
    { q: 'Produits décongelés', v: () => '3 jours après le début de la décongélation', s: 'R', src: 'it756', si: x => x.tech.has('decongelation') || x.tech.has('congelation') },
    { q: 'Viande hachée sur place', v: () => 'Aussitôt : hachage à la demande', s: 'O', src: 'it756', si: x => x.tech.has('viandecrue') }
  ];

  D.ALLERGENES = ['Gluten', 'Crustacés', 'Œufs', 'Poissons', 'Arachides', 'Soja', 'Lait', 'Fruits à coque', 'Céleri', 'Moutarde', 'Sésame', 'Sulfites', 'Lupin', 'Mollusques'];

  /* ---------- dossiers préremplis ---------- */
  D.vide = () => ({ metier: '', ent: {}, modes: [], prod: [], tech: [], carte: [], froids: [], eq: [], zones: [], equipe: [], fourn: [], duree: 3 });
  D.applique = (s, id) => { const m = D.M[id]; if (!m) return s; const c = o => JSON.parse(JSON.stringify(o)); Object.assign(s, { metier: id, prod: c(m.prod), tech: c(m.tech), modes: c(m.mode), zones: c(m.zones), eq: c(m.eq), froids: c(m.froids), carte: c(m.carte), _pour: id }); return s; };
  /* établissement fictif, pour la page d'exemple et le bouton « Remplir avec un exemple » */
  D.EXEMPLE = () => Object.assign(D.applique(D.vide(), 'brasserie'), {
    enseigne: 'La Table d’Essai', ent: { nom: 'La Table d’Essai (exemple fictif)', siret: '', adresse: '12 rue de l’Exemple', cp: '00000', ville: 'Ville-Exemple' }, resp: 'Camille Exemple', tel: '', nb: 4, couverts: 70, jours: ['Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], decl: 'oui', forme: 'f14', allerg: 'classeur',
    froids: [{ nom: 'Chambre froide', type: 'chambre', contenu: ['viande', 'volaille', 'legumes', 'prep'] }, { nom: 'Frigo viande hachée', type: 'frigo', contenu: ['hachee'] }, { nom: 'Table réfrigérée du passe', type: 'frigo', contenu: ['crudites', 'prep', 'charcuterie'] }, { nom: 'Frigo desserts', type: 'frigo', contenu: ['patisserie', 'lait'] }, { nom: 'Congélateur', type: 'congel', contenu: ['surgeles'] }, { nom: 'Bain-marie', type: 'chaud', contenu: [] }],
    carte: [{ nom: 'Tartare de bœuf au couteau', p: 'viandecrue' }, { nom: 'Blanquette de veau', p: 'avance' }, { nom: 'Suprême de volaille, jus corsé', p: 'minute' }, { nom: 'Velouté de potimarron', p: 'chaud' }, { nom: 'Frites maison', p: 'frit' }, { nom: 'Salade de saison', p: 'froid' }, { nom: 'Mousse au chocolat', p: 'oeufcru' }, { nom: 'Tarte aux pommes', p: 'avfroid' }],
    equipe: [{ nom: 'Camille Exemple', poste: 'Gérante, cuisine', form: 'f14' }, { nom: 'Sacha Modèle', poste: 'Second de cuisine', form: 'dip' }, { nom: 'Lou Spécimen', poste: 'Plonge et préparations', form: 'int' }, { nom: 'Noa Essai', poste: 'Salle', form: 'int' }],
    fourn: [{ nom: 'Boucherie du Spécimen', prod: 'Bœuf, veau, volaille', tel: '' }, { nom: 'Primeur de l’Exemple', prod: 'Fruits, légumes, herbes', tel: '' }, { nom: 'Grossiste Modèle', prod: 'Épicerie, surgelés, crèmerie', tel: '' }],
    nett: [{ nom: 'Dégraissant alimentaire (exemple)', usage: 'Plaques, hotte, sols', dose: '2 %', temps: '5 minutes' }, { nom: 'Désinfectant contact alimentaire (exemple)', usage: 'Plans de travail, matériel, poignées', dose: '1 dose pour 5 litres', temps: '5 minutes' }],
    nuis: 'contrat', nuisNom: 'une société fictive d’exemple', nuisNb: 4, eau: 'reseau', biodechets: 'collecte', huileNom: '', duree: 3
  });
  /* contexte calculé : ensembles prêts à interroger */
  D.contexte = s => {
    const S = a => new Set(a || []), x = { tech: S(s.tech), tech0: S(s.tech), prod: S(s.prod), mode: S(s.modes), eq: S(s.eq), zones: S(s.zones), steps: new Set(), m: D.M[s.metier] || D.M.restaurant };
    (s.carte || []).forEach(p => { const r = D.PR[p.p]; if (!r) return; r.e.forEach(e => x.steps.add(e)); (r.t || []).forEach(t => x.tech.add(t)); });
    x.animal = (s.prod || []).some(p => D.P[p] && D.P[p].animal);
    if (x.prod.has('surgeles') || x.prod.has('glace') || (s.froids || []).some(f => f.type === 'congel')) x.steps.add('negatif');
    if ((s.froids || []).some(f => f.type === 'chaud')) x.tech.add('chaud');
    x.etapes = D.ETAPES.filter(e => e.quand(x) || x.steps.has(e.id)); x.etapes.forEach(e => x.steps.add(e.id));
    x.t = v => typeof v === 'function' ? v(x) : v;
    x.liste = a => (a || []).filter(m => typeof m === 'string' || !m.si || m.si(x)).map(m => typeof m === 'string' ? m : m.t);
    x.limites = e => (e.limites || []).filter(l => !l.si || l.si(x)).map(l => Object.assign({}, l, { s: x.t(l.s) }));
    x.zone = D.ZONES.filter(z => x.zones.has(z.id)).map(z => ({ id: z.id, label: z.label, t: z.t.filter(t => !t[3] || t[3](x)) })).filter(z => z.t.length);
    return x;
  };
  /* température maximale d'un appareil : la plus basse exigée par son contenu */
  D.cible = f => {
    if (f.type === 'chaud') return { min: 63, txt: '+63 °C au moins', s: 'O', cause: 'Plats servis chauds' };
    const l = (f.contenu || []).map(i => D.P[i]).filter(p => p && p.max != null).sort((a, b) => a.max - b.max);
    if (f.type === 'congel') return { max: -18, txt: '-18 °C au plus', s: 'O', cause: l.length ? l[0].label : 'Produits surgelés' };
    const pos = l.filter(p => p.max > -10); if (!pos.length) return { max: 4, txt: '+4 °C au plus', s: 'R', cause: 'Contenu à préciser' };
    const m = pos[0].max; return { max: m, txt: `+${m} °C au plus`, s: pos.some(p => p.max === m && p.s === 'O') ? 'O' : 'R', cause: pos.filter(p => p.max === m).map(p => p.label).join(' ; ') };
  };
  if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
