/* creer.js — le questionnaire, l'aperçu en direct et la remise du document */
(function () {
  'use strict';
  const { $, $$, h, calm } = K, D = window.PMS, st = K.store('pms-express', D.vide());
  const O = (l, f = x => ({ v: x.id, label: x.label })) => l.map(f), FORM = [{ v: 'f14', label: 'Formation hygiène de 14 heures' }, { v: 'dip', label: 'Diplôme de cuisine reconnu' }, { v: 'exp', label: '3 ans d’expérience comme gérant' }, { v: 'int', label: 'Formé sur place' }, { v: 'non', label: 'Pas encore formé' }];
  const tech = s => new Set((s.tech || []).concat((s.carte || []).flatMap(c => (D.PR[c.p] || {}).t || [])));
  const make = mark => { const s = JSON.parse(JSON.stringify(st.s)); if (!s.date) s.date = K.today(); return D.document(s, mark); };
  const nomFichier = () => 'PMS-' + (D.nomde(st.s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || 'mon-etablissement');
  const metier = () => D.M[st.s.metier];

  /* longue liste de choix : d'abord ceux du métier et ceux déjà cochés, le reste derrière un bouton */
  const plus = {}, liste = (s, f, cle) => {
    const pre = new Set(((D.M[s.metier] || {})[cle] || []).concat(s[f.k] || [])), A = f.opts.filter(o => pre.has(o.v)), B = f.opts.filter(o => !pre.has(o.v)); if (A.length < 3 || B.length < 4) return [f];
    return [Object.assign({}, f, { opts: A.concat(B) }), { t: 'custom', render: el => {
      const b = h('button.k-add', { type: 'button', onclick: () => { plus[f.k] = !plus[f.k]; maj(true); } });
      const maj = clic => { const on = !!plus[f.k], L = $$('.k-opt', el.closest('.k-field').previousElementSibling).slice(A.length); L.forEach((l, i) => { l.hidden = !on; if (on && clic && !calm) l.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 180, delay: Math.min(i, 10) * 14, fill: 'backwards', easing: 'cubic-bezier(.23,1,.32,1)' }); }); if (on && clic && L[0]) $('input', L[0]).focus({ preventScroll: true }); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Masquer les autres choix' : `+ Voir ${B.length} autres choix`; };
      b.textContent = `+ Voir ${B.length} autres choix`; el.replaceChildren(b); queueMicrotask(() => maj(false)); } }];
  };
  /* les plats : une ligne chacun, un seul ouvert à la fois (même principe que les appareils) */
  function plats(el, store, ok) {
    let ouvert = -1; const lit = () => Array.isArray(store.s.carte) ? store.s.carte : (store.s.carte = []), garde = l => { store.set('carte', l); ok(); };
    const montre = i => { ouvert = i; $$('.borne', el).forEach((b, k) => { const on = k === i, c = $('.borne-c', b); b.classList.toggle('ouverte', on); $('.borne-t', b).setAttribute('aria-expanded', on); if (c.hidden === on) { c.hidden = !on; if (on && !calm) c.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.23,1,.32,1)' }); } }); };
    const dessine = foc => { const l = lit(); el.replaceChildren(h('div.bornes', l.map((p, i) => { const id = `plat${i}-${Math.random().toString(36).slice(2, 6)}`, nom = h('input', { id: id + 'n', type: 'text', maxlength: 70, autocomplete: 'off', placeholder: 'Blanquette de veau', oninput: e => { p.nom = e.target.value; titre(); garde(l); } }), sel = h('select', { id: id + 'p', onchange: e => { p.p = e.target.value; titre(); garde(l); } }, D.PROCEDES.map(o => h('option', { value: o.v }, o.label))), a = h('span.nom'), b = h('small'), titre = () => { a.textContent = (p.nom || '').trim() || `Plat ${i + 1}`; b.textContent = (D.PR[p.p] || D.PROCEDES[1]).label; }; nom.value = p.nom || ''; sel.value = D.PR[p.p] ? p.p : (p.p = 'minute'); titre();
      return h('div.borne', h('button.borne-t.sans', { type: 'button', id: id + 'b', 'aria-expanded': 'false', 'aria-controls': id + 'z', onclick: () => montre(ouvert === i ? -1 : i) }, h('span', a, b)), h('div.borne-c', { id: id + 'z', role: 'group', 'aria-labelledby': id + 'b', hidden: true }, h('div.deux.large', h('div', h('label.k-label', { for: id + 'n' }, 'Nom'), nom), h('div', h('label.k-label', { for: id + 'p' }, 'Comment est-il fait ?'), sel)), h('button.k-del', { type: 'button', 'aria-label': `Supprimer ${p.nom || 'ce plat'}`, onclick: () => { l.splice(i, 1); ouvert = -1; dessine(); garde(l); const n = $$('.borne-t', el)[Math.min(i, l.length - 1)] || $('.k-add', el); n && n.focus(); } }, 'Supprimer ce plat'))); })), h('button.k-add', { type: 'button', style: 'margin-top:1rem', hidden: l.length >= 24, onclick: () => { l.push({ nom: '', p: 'minute' }); dessine(true); garde(l); } }, '+ Ajouter un plat'));
      if (foc) { montre(l.length - 1); $('input', $$('.borne', el).pop()).focus(); } };
    dessine();
  }
  const steps = [
    { id: 'metier', title: 'Quel est votre métier ?', short: 'Métier', page: /./, intro: 'Le plus proche suffit. Nous préremplissons la suite, vous corrigerez.', fields: [{ k: 'metier', t: 'cards', label: 'Métier', req: 1, auto1: 1, opts: D.METIERS.map(m => ({ v: m.id, label: m.label, desc: m.d, icon: ICO[m.id] })) }] },
    { id: 'etab', title: 'Votre établissement', short: 'Établissement', page: /L’établissement/, intro: 'Ces informations figurent sur la couverture et sur les fiches.', fields: [
      { k: 'ent', t: 'company', label: 'Retrouver mon entreprise', help: 'Tapez le nom ou le SIRET : l’adresse se remplit toute seule grâce à l’annuaire public.' },
      { k: 'enseigne', label: 'Nom sur la devanture', req: 1, maxlength: 80, auto: 'organization', reqMsg: 'Écrivez le nom de votre établissement pour continuer.' },
      { k: 'ent.siret', t: 'siret', label: 'SIRET', half: 1, help: '14 chiffres' }, { k: 'ent.adresse', label: 'Adresse', maxlength: 120, auto: 'street-address', half: 1, help: 'Numéro et rue' }, { k: 'ent.cp', label: 'Code postal', maxlength: 5, auto: 'postal-code', half: 1 }, { k: 'ent.ville', label: 'Ville', maxlength: 60, auto: 'address-level2', half: 1 },
      { k: 'resp', label: 'Qui sera responsable de ce plan ?', help: 'La personne qui tient les fiches et répond à l’inspecteur. Souvent le patron.', req: 1, maxlength: 70, auto: 'name', reqMsg: 'Indiquez un nom, même le vôtre.' },
      { k: 'nb', t: 'number', label: 'Personnes qui touchent aux aliments', min: 1, max: 500, half: 1, req: 1, help: 'Vous compris', validate: v => v < 1 || v > 500 || v % 1 ? 'Écrivez un nombre entier, 1 au moins.' : '' }, { k: 'couverts', t: 'number', label: 'Clients par jour, environ', min: 1, max: 20000, half: 1, help: 'Un ordre de grandeur', validate: v => v < 1 ? 'Écrivez un nombre positif.' : '' },
      { k: 'jours', t: 'chips', label: 'Jours d’ouverture', opts: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'] }] },
    { id: 'vente', title: 'Ce que vous vendez, et comment', short: 'Produits', page: /Températures de conservation/, intro: () => metier() ? `Déjà coché pour ${metier().un}. Ajoutez, retirez.` : '', fields: s => [
      { k: 'modes', t: 'chips', label: 'Comment vos clients sont-ils servis ?', req: 1, opts: O(D.MODES) },
      { t: 'info', when: s => (s.modes || []).includes('pros'), body: () => [h('p', h('strong', 'Vente à des professionnels : '), 'pour les produits d’origine animale, un agrément sanitaire ou une dérogation peut être nécessaire. ', h('a', { href: 'agrement.html', target: '_blank', rel: 'noopener' }, 'Vérifier ma situation (nouvel onglet)'))] },
      { t: 'info', when: s => (s.modes || []).includes('collectif'), body: 'Pour des enfants, des patients ou des personnes âgées, les délais de refroidissement et de réchauffage deviennent obligatoires et il faut garder des plats témoins. Le document s’adapte.' },
      ...liste(s, { k: 'prod', t: 'chips', label: 'Quels produits entrent dans votre cuisine ?', req: 1, opts: O(D.PRODUITS) }, 'prod')] },
    { id: 'gestes', title: 'Votre façon de cuisiner', short: 'Cuisine', page: /étape par étape/, intro: 'C’est ici que se joue l’étude HACCP. Chaque case ouvre les bonnes étapes.', fields: s => [
      ...liste(s, { k: 'tech', t: 'multi', label: 'Ce que vous faites sur place', req: 1, reqMsg: 'Cochez au moins une façon de faire. Vous revendez tout tel quel ? Cochez « J’expose en vitrine ».', opts: O(D.TECH, x => ({ v: x.id, label: x.label, desc: x.d })) }, 'tech'),
      { t: 'custom', label: 'Vos plats ou produits principaux', help: 'Cinq à dix suffisent : un par façon de faire. Touchez nos exemples pour les remplacer par les vôtres.', render: (el, store, ok) => plats(el, store, ok) },
      { k: 'duree', t: 'select', label: 'Combien de temps gardez-vous un plat cuisiné maison ?', help: 'Au-delà de 3 jours après la fabrication, il faut une étude de laboratoire.', opts: [{ v: '1', label: '1 jour après la fabrication' }, { v: '2', label: '2 jours après la fabrication' }, { v: '3', label: '3 jours après la fabrication' }], when: s => tech(s).has('avance') }] },
    { id: 'froid', title: 'Vos appareils', short: 'Appareils', page: /Relevé de températures/, intro: 'Chaque appareil aura sa colonne sur la fiche de relevé. Touchez-en un pour changer son nom ou son contenu : la limite se calcule toute seule.', fields: s => [
      { k: 'froids', t: 'custom', label: 'Froid et maintien au chaud', render: (el, store, ok) => K.bornes(el, () => store.s.froids || (store.s.froids = []), l => { store.set('froids', l); ok(); }, { produits: () => store.s.prod || [] }) },
      ...liste(s, { k: 'eq', t: 'chips', label: 'Autre matériel', opts: O(D.EQUIP) }, 'eq')] },
    { id: 'net', title: 'Nettoyage, nuisibles, déchets', short: 'Nettoyage', page: /Plan de nettoyage/, intro: 'Le plan de nettoyage et la fiche de la semaine viennent de ces réponses.', fields: s => [
      ...liste(s, { k: 'zones', t: 'chips', label: 'Vos zones', req: 1, opts: O(D.ZONES) }, 'zones'),
      { k: 'nett', t: 'rows', label: 'Vos produits d’entretien', help: 'Recopiez l’étiquette du bidon. Vous pouvez aussi remplir cette partie plus tard.', add: 'Ajouter un produit', max: 8, title: (r, i) => r.nom || `Produit ${i + 1}`, cols: [{ k: 'nom', label: 'Nom', half: 1, maxlength: 70 }, { k: 'usage', label: 'Pour quoi faire', half: 1, maxlength: 80, ph: 'Plans de travail' }, { k: 'dose', label: 'Dosage', half: 1, maxlength: 40, ph: '2 %' }, { k: 'temps', label: 'Temps d’action', half: 1, maxlength: 40, ph: '5 minutes' }] },
      { k: 'nuis', t: 'select', label: 'Qui s’occupe des souris et des insectes ?', half: 1, opts: [{ v: 'interne', label: 'Nous surveillons nous-mêmes' }, { v: 'contrat', label: 'Une entreprise, sous contrat' }] },
      { k: 'eau', t: 'select', label: 'D’où vient l’eau ?', half: 1, opts: [{ v: 'reseau', label: 'Réseau public' }, { v: 'reservoir', label: 'Réservoir (camion, stand)' }, { v: 'puits', label: 'Puits ou forage' }] },
      { k: 'nuisNom', label: 'Nom de cette entreprise', half: 1, maxlength: 70, when: s => s.nuis === 'contrat' }, { k: 'nuisNb', t: 'number', label: 'Passages par an', half: 1, min: 1, max: 52, when: s => s.nuis === 'contrat' },
      { k: 'biodechets', t: 'select', label: 'Vos déchets alimentaires', half: 1, help: 'Le tri est obligatoire pour tous depuis 2024.', opts: [{ v: 'collecte', label: 'Bac séparé, collecté' }, { v: 'compost', label: 'Compostés' }, { v: 'non', label: 'Pas encore triés' }] },
      { k: 'huileNom', label: 'Collecteur d’huile usagée', half: 1, maxlength: 70, help: 'Laissez vide si vous n’en avez pas encore.', when: s => tech(s).has('friture') }] },
    { id: 'equipe', title: 'L’équipe et les démarches', short: 'Équipe', page: /L’équipe et sa formation/, intro: 'Tout est facultatif. Ce qui manque sera laissé à compléter à la main.', fields: [
      { k: 'equipe', t: 'rows', label: 'Les personnes qui travaillent avec vous', help: 'Leurs noms seront déjà écrits sur la feuille d’émargement.', add: 'Ajouter une personne', max: 60, title: (r, i) => r.nom || `Personne ${i + 1}`, cols: [{ k: 'nom', label: 'Nom', half: 1, maxlength: 60 }, { k: 'poste', label: 'Poste', half: 1, maxlength: 60, ph: 'Second de cuisine' }, { k: 'form', t: 'select', label: 'Hygiène', opts: FORM }] },
      { k: 'forme', t: 'select', label: 'Une personne a-t-elle la formation de 14 heures ?', half: 1, when: s => !D.M[s.metier] || D.M[s.metier].form > 0, opts: [{ v: 'f14', label: 'Oui, avec l’attestation' }, { v: 'dip', label: 'Dispensée par un diplôme' }, { v: 'exp', label: 'Dispensée par 3 ans de gérance' }, { v: 'non', label: 'Non, pas encore' }] },
      { k: 'decl', t: 'select', label: 'Activité déclarée à la DDPP ?', half: 1, help: 'Formulaire 13984, avant l’ouverture.', opts: [{ v: 'oui', label: 'Oui' }, { v: 'non', label: 'Non' }, { v: 'nsp', label: 'Je ne sais pas' }] },
      { k: 'allerg', t: 'select', label: 'Où vos clients lisent-ils les allergènes ?', half: 1, opts: [{ v: 'carte', label: 'Sur la carte' }, { v: 'classeur', label: 'Dans un classeur' }, { v: 'etiquette', label: 'Sur les étiquettes' }, { v: 'site', label: 'Sur le site ou l’application' }, { v: 'non', label: 'Nulle part pour l’instant' }] },
      { k: 'fourn', t: 'rows', label: 'Vos fournisseurs', add: 'Ajouter un fournisseur', max: 20, title: (r, i) => r.nom || `Fournisseur ${i + 1}`, cols: [{ k: 'nom', label: 'Nom', half: 1, maxlength: 60 }, { k: 'prod', label: 'Ce qu’il livre', half: 1, maxlength: 80 }, { k: 'tel', t: 'tel', label: 'Téléphone', maxlength: 20 }] },
      { k: 'telDdpp', t: 'tel', label: 'Téléphone de votre DDPP', half: 1, maxlength: 20, help: 'Pour la page « client malade ».' }, { k: 'telArs', t: 'tel', label: 'Numéro d’alerte de votre ARS', half: 1, maxlength: 20, help: 'Agence régionale de santé.' }] },
    { id: 'relire', title: 'On relit avant d’envoyer', short: 'Relecture', page: /L’essentiel/, intro: 'Voici ce que nous avons compris. Un point rouge n’empêche pas de continuer.', fields: [
      { k: 'date', t: 'date', label: 'Date du document', half: 1, def: () => K.today() }, { t: 'custom', render: el => releve(el) }] }
  ];
  const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 6L20 5"/></svg>', NON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" aria-hidden="true"><path d="M12 4v10M12 20h.1"/></svg>';
  function releve(el) {
    const s = st.s, x = D.contexte(D.complete(s)), e = s.ent || {}, ccp = x.etapes.filter(i => i.niv === 'CCP'), L = [];
    const p = (ok, t, n) => L.push(h('li', { class: ok ? 'ok' : 'non' }, h('span.ico', { html: ok ? OK : NON }), h('span.txt', null, h('span.sr', ok ? 'Complet : ' : 'À compléter : '), t), ok ? null : h('button.lien', { type: 'button', onclick: () => wz.go(n) }, 'Compléter')));
    p(!!e.adresse, e.adresse ? `${D.nomde(s)}, ${x.m.label.toLowerCase()}` : 'L’adresse manque sur la couverture', 1);
    p((s.carte || []).filter(c => c.nom).length > 2, `${D.plur((s.carte || []).filter(c => c.nom).length, 'plat')}, ${D.plur(x.etapes.length, 'étape')}, ${ccp.length ? D.plur(ccp.length, 'point critique', 'points critiques') : 'aucun point critique'}${ccp.length ? ' (' + ccp.map(c => c.court.toLowerCase()).join(', ') + ')' : ''}`, 3);
    p(x.eq.has('sonde'), x.eq.has('sonde') ? 'Un thermomètre à sonde' : 'Pas de thermomètre à sonde : sans lui, rien ne se vérifie à cœur', 4);
    p((s.froids || []).length > 0 && s.froids.every(f => (f.nom || '').trim() && (f.type === 'chaud' || (f.contenu || []).length)), (s.froids || []).length ? `${D.plur(s.froids.length, 'appareil')} à relever${s.froids.every(f => (f.nom || '').trim()) ? '' : ', dont un sans nom'}` : 'Aucun appareil froid saisi : nous reprenons ceux du métier', 4);
    p((s.nett || []).some(n => n.nom), (s.nett || []).some(n => n.nom) ? 'Produits d’entretien nommés' : 'Produits d’entretien à préciser : le document renvoie à l’étiquette', 5);
    if (x.m.form) p(['f14', 'dip', 'exp'].includes(s.forme), ['f14', 'dip', 'exp'].includes(s.forme) ? 'Formation à l’hygiène : en règle, gardez la preuve' : 'Formation à l’hygiène de 14 heures : à vérifier', 6);
    if (x.animal) p(s.decl === 'oui', s.decl === 'oui' ? 'Activité déclarée à la DDPP' : 'Déclaration à la DDPP : à vérifier', 6);
    p(!!s.allerg && s.allerg !== 'non', s.allerg && s.allerg !== 'non' ? 'Information écrite sur les allergènes' : 'Information écrite sur les allergènes à mettre en place', 6);
    el.replaceChildren(h('ul.releve', L));
  }

  /* ---------- remise du document ---------- */
  function envoi() {
    const box = $('#questions'), d = make(null); d.finish(); const x = D.contexte(D.complete(st.s)), acces = K.access('complet'), ancien = !acces && (!!K.ls.get('pms-expire') || (K.ls.get('acces:' + CONFIG.id) || []).some(a => a.expire <= Date.now())), offre = ancien ? 'suivi' : 'complet';
    const b = h('button.k-btn', { type: 'button', onclick: async () => { b.disabled = true; const t = b.textContent; b.textContent = 'Préparation…'; await new Promise(r => setTimeout(r, 60)); try { await K.buy({ offre, make, filename: nomFichier() }); } finally { b.disabled = false; b.textContent = t; } } }, acces ? 'Télécharger mon PDF' : `${ancien ? 'Rouvrir les modifications' : 'Obtenir mon document'} : ${K.money(K.offer(offre).prix)}`);
    const bon = h('div.bon', h('p.ticket-t', 'Commande prête'), h('p', { style: 'margin:0;font-family:var(--k-font);overflow-wrap:anywhere' }, D.nomde(st.s)), h('dl', [['Pages', d.pages.length], ['Étapes étudiées', x.etapes.length], ['Points critiques', x.etapes.filter(e => e.niv === 'CCP').length], ['Fiches à imprimer', D.fichesDe(st.s, x).length]].flatMap(([a, v]) => [h('dt', a), h('dd', String(v))])), h('p.tampon-l', { 'aria-hidden': 'true' }, h('span.tampon', 'Envoyez !')));
    box.replaceChildren(h('div.envoi', { tabindex: '-1' }, h('h2', { style: 'font-size:clamp(1.700rem,1.300rem + 1.800vw,2.500rem);margin-bottom:1.400rem' }, 'Votre plan est écrit'), bon, h('p', ancien ? 'Votre première année est passée. Votre ancien PDF reste valable ; pour télécharger cette nouvelle version, rouvrez les modifications pour 12 mois.' : 'Feuilletez-le en entier dans l’aperçu. Tout vous convient ? Récupérez la version sans filigrane, avec 12 mois de modifications.'), h('div.actions', b, h('button.k-btn.ghost', { type: 'button', onclick: lance }, 'Modifier mes réponses')), h('p', { style: 'margin-top:1.200rem' }, acces ? `Modifications ouvertes jusqu’au ${K.date(new Date(acces.expire))}.` : 'Remboursé pendant 30 jours. Aucun abonnement.'), h('p', h('button.lien', { type: 'button', onclick: garder }, 'Enregistrer une copie de mes réponses'))));
    K.motion(box); const e = $('.envoi', box); e.focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 60) scrollTo({ top: scrollY + box.getBoundingClientRect().top - 130, behavior: calm ? 'auto' : 'smooth' }); pv.goto(0);
    if (!calm) for (let i = 0; i < 22; i++) { const c = h('i.eclat', { 'aria-hidden': 'true', style: `background:${['#D3221A', '#2F6B3C', '#F29A2E', '#8B9498'][i % 4]}` }); bon.append(c); const a = Math.PI * (1.08 + .84 * i / 21), r = 90 + Math.random() * 130; c.animate([{ transform: 'translate(0,40px) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 20}px) rotate(${300 + i * 40}deg)`, opacity: 1, offset: .55 }, { transform: `translate(${Math.cos(a) * r * 1.250}px,${Math.sin(a) * r + 190}px) rotate(${620 + i * 40}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 500, delay: 260, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' }).onfinish = () => c.remove(); }
  }

  /* ---------- aperçu ---------- */
  const pv = K.preview({ el: $('#apercu'), make: () => make('APERÇU'), store: st, onDoc: d => { const s = $('#apercu .k-sheet'), i = Math.max(0, (parseInt(($('#apercu .k-pg') || {}).textContent.replace(/\D*(\d+).*/, '$1')) || 1) - 1), p = d.pages[i] || d.pages[0]; s.style.setProperty('--ar', p.land ? '842/595' : '595/842'); } });
  $('#apercu .k-pager').addEventListener('click', () => { const i = (parseInt($('#apercu .k-pg').textContent.replace(/\D*(\d+).*/, '$1')) || 1) - 1, p = pv.doc.pages[i]; $('#apercu .k-sheet').style.setProperty('--ar', p.land ? '842/595' : '595/842'); });
  const vise = re => { const e = pv.doc && pv.doc.outline.find(o => re.test(o.s)); if (e) { pv.goto(e.page); $('#apercu .k-pager').click(); } };

  /* ---------- questionnaire ---------- */
  let wz, dernier = st.s.metier;
  function lance() { wz = K.wizard({ el: $('#questions'), store: st, steps, autoNext: true, finishLabel: 'Terminer', onFinish: envoi, onStep: (i, s) => { K.ls.set('pms-express-etape', i); setTimeout(() => i ? vise(s.page) : pv.goto(0), 260); } }); }
  const applique = id => { D.applique(st.s, id); dernier = id; st.touch(); };
  st.on((s, p) => {
    if (p === 'metier' && s.metier && s.metier !== dernier) { applique(s.metier); K.toast(`Réponses préparées pour ${D.M[s.metier].un}`); }
    if (p === 'ent' && s.ent) { if (!s.enseigne && s.ent.nom) s.enseigne = s.ent.nom.replace(/\s*\(.*\)$/, '').slice(0, 80); if (!s.resp && s.ent.dirigeant) s.resp = s.ent.dirigeant.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, c => c.toUpperCase()); }
  });
  const reprise = K.ls.get('pms-express-etape'); lance(); if (st.s.metier && reprise > 0) { wz.go(reprise); if (st.s.enseigne) K.toast('Vous reprenez où vous en étiez'); }
  /* arrivée depuis l'accueil : ?metier=… */
  const u = new URL(location.href), m0 = u.searchParams.get('metier');
  if (m0) { u.searchParams.delete('metier'); history.replaceState(null, '', u); if (D.M[m0]) { if (!st.s.metier) { st.s.metier = m0; applique(m0); lance(); wz.go(1); } else if (st.s.metier !== m0) K.confirm('Changer de métier ?', `Vous avez déjà commencé un document pour ${D.M[st.s.metier].un}. Repartir sur ${D.M[m0].un} remplace les produits, les gestes et les appareils cochés.`, 'Changer').then(ok => { if (ok) { st.s.metier = m0; applique(m0); lance(); wz.go(1); } }); } }
  K.returning().then(j => { if (j) envoi(); });

  /* ---------- actions ---------- */
  const garder = () => st.exportFile(`${nomFichier()}-reponses.json`).then(ok => ok && K.toast('Copie enregistrée dans vos téléchargements'));
  $('#b-garder').addEventListener('click', garder);
  $('#b-exemple').addEventListener('click', async () => { if (st.s.enseigne && !(await K.confirm('Remplacer vos réponses ?', 'L’exemple remplace tout ce que vous avez saisi. Enregistrez une copie avant si vous voulez le garder.', 'Remplacer'))) return; const e = D.EXEMPLE(); e.date = K.today(); dernier = e.metier; st.replace(e); lance(); K.toast('Exemple chargé : une brasserie fictive'); });
  $('#b-vider').addEventListener('click', async () => { if (await K.confirm('Tout effacer ?', 'Vos réponses seront supprimées de cet appareil. Ce n’est pas récupérable sans copie.', 'Effacer')) { dernier = ''; st.reset(); lance(); K.toast('Tout est effacé'); } });
  const fi = $('#fichier'); $('#b-ouvrir').addEventListener('click', () => fi.click());
  fi.addEventListener('change', async () => { const f = fi.files[0]; fi.value = ''; if (!f) return; try { await K.ouvrirCopie(st, f); dernier = st.s.metier; lance(); K.toast('Vos réponses sont de retour'); } catch (e) { K.toast(e instanceof SyntaxError ? 'Ce fichier n’est pas une copie de PMS Express.' : e.message, 'bad'); } });
  $$('.bascule button').forEach(b => b.addEventListener('click', () => { const d = b.dataset.vue === 'd'; $('#poste').className = 'poste vue-' + b.dataset.vue; $$('.bascule button').forEach(o => o.setAttribute('aria-pressed', o === b)); if (d) scrollTo({ top: $('.bascule').offsetTop - 60 }); }));
})();
