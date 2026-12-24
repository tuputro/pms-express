/* doc.js — fabrique le plan de maîtrise sanitaire (PDF et aperçu) à partir des réponses. */
(function (root) {
  'use strict';
  const D = root.PMS, Doc = root.Doc;
  const INK = '#231A17', MUT = '#675E5A', RED = '#C81E16', SOFT = '#F1F3F3', LINE = '#CBD0D2', STEEL = '#9AA3A7', OK = '#2F6B3C', PINK = '#FBE9E7';
  D.C = { INK, MUT, RED, SOFT, LINE, STEEL, OK, PINK };
  /* espaces insécables : unités et ponctuation double */
  const T = s => typeof s !== 'string' ? s : s.replace(/(\d) (°C|€|%|ml|kg|cm|m3|litres?|minutes?|heures?|jours?|mois|ans)\b/g, '$1\u00a0$2').replace(/(\d) (°C|€|%)/g, '$1\u00a0$2').replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/([+-]\d+) /g, '$1\u00a0');
  D.T = T;
  const cell = c => c && typeof c === 'object' ? Object.assign({}, c, { text: T(c.text) }) : T(c);
  class PDoc extends Doc {
    str(s, ...a) { return super.str(T(s), ...a); }
    text(s, o = {}) { const h = this.measure(s, (o.width || this.W) - (o.indent || 0), { size: o.size || 10, lh: o.lh || 1.45, bold: o.bold }); if (h < 92 && !this.space(h - 2) && this.y > this.m.t + 1) this.addPage(); return super.text(T(s), o); }
    block(s, ...a) { return super.block(T(s), ...a); }
    measure(s, ...a) { return super.measure(T(s), ...a); }
    /* liste : un point n'est jamais coupé entre deux pages */
    list(items, o = {}) {
      const size = o.size || 10, lh = 1.4 * size; items.filter(Boolean).forEach((it, i) => { const h = this.measure(it, this.W - 16, { size, lh: 1.4 }); if (!this.space(h)) this.addPage(); const x = this.m.l, b = this.y + size * .8 + (lh - size) / 2; if (o.ordered) this.str((i + 1) + '.', x, b, { size, bold: true, color: this.theme.accent }); else this.circle(x + 3.5, b - size * .33, 1.7, { fill: this.theme.accent }); this.y += this.block(it, x + 16, this.y, this.W - 16, { size, lh: 1.4 }) + 2.5; }); this.y += 5; return this;
    }
    h2(t, o) { this.ensure(112); return super.h2(T(t), o); }
    h3(t, o) { this.ensure(74); return super.h3(T(t), o); }
    /* garde un titre et son contenu ensemble quand ils tiennent sur une page */
    bloc(f, min = 1e4) { const h = this.haut(f), libre = this.bottom - this.y; if (h - 14 > libre && h < this.bottom - this.m.t + 14 && (libre < min || h < 200)) this.addPage(); f(); return this; }
    callout(a, b, o) { return super.callout(T(a), T(b), o); }
table(t) {
      const o = Object.assign({ headFill: INK, headColor: '#ffffff' }, t, { cols: t.cols.map(c => Object.assign({}, c, { label: T(c.label) })), rows: t.rows.map(r => r.map(cell)) }), n = o.rows.length, z = o.size || 9, px = o.px || 6, py = o.py || 5, S = o.cols.reduce((a, c) => a + c.w, 0);
      if (n > 3) { /* jamais une seule ligne reportée en haut de la page suivante */
        const ht = r => { let k = 0; return Math.max(o.minH || 0, ...r.map(c => { const q = c && typeof c === 'object' ? c : { text: c }, sp = q.span || 1, w = o.cols.slice(k, k + sp).reduce((a, b) => a + b.w, 0) / S * this.W, bd = q.bold !== undefined ? q.bold : (o.cols[k] || {}).bold; k += sp; return this.measure(q.text || '', w - px * 2, { size: z, lh: 1.32, bold: bd }) + py * 2; })); };
        const hs = o.rows.map(ht), tete = o.cols.some(c => c.label) && !o.plain ? ht(o.cols.map(c => ({ text: c.label, bold: true }))) : 0; let y = this.y + tete, der = 0; for (let i = 0; i < n; i++) { if (y + hs[i] > this.bottom + .5) { y = this.m.t + tete; der = i; } y += hs[i]; }
        if (der === n - 1) { super.table(Object.assign({}, o, { rows: o.rows.slice(0, -2), after: 0 })); this.addPage({ landscape: this.p.land }); return super.table(Object.assign({}, o, { rows: o.rows.slice(-2) })); }
      }
      return super.table(o);
    }
    /* coupe un texte à une largeur donnée, sur une ligne */
    cut(s, w, size, bold) { s = Doc.clean(T(s || '')).replace(/\n/g, ' '); if (this.textWidth(s, size, bold) <= w) return s; while (s.length > 1 && this.textWidth(s + '…', size, bold) > w) s = s.slice(0, -1); return s.trim() + '…'; }
    /* ligne en pointillés, comme la découpe d'un bon */
    perf(y, x1 = this.m.l, x2 = this.p.w - this.m.r, color = STEEL) { return this.line(x1, y, x2, y, { dash: '3 3', color, lw: .8 }); }
    sec(s) { this.n = (this.n || 0) + 1; return this.h1(`${this.n}. ${s}`); }
    part(s, force) { if (force ? this.y > this.m.t + 4 : this.bottom - this.y < 138) this.addPage(); return this.sec(s); }
    /* hauteur d'un bloc, sans le dessiner */
    haut(f) { const y = this.y, n = this.p.ops.length, o = this.outline.length, b = this.m.b, sn = this.n; this.m.b = -1e5; f(); const h = this.y - y; this.m.b = b; this.n = sn; this.p.ops.length = n; this.outline.length = o; this.y = y; return h; }
    /* pose des blocs sans les couper, en comblant les bas de page */
pack(items, f) {
      let L = items.map((i, n) => ({ i, n, h: this.haut(() => f(i)) }));
      while (L.length) {
        const libre = this.bottom - this.y + 12, l = L.slice(0, 11); let best = null, bs = 0;
        const cherche = (k, tot, pris) => { if (tot > bs && pris.includes(0)) { bs = tot; best = pris.slice(); } for (let q = k; q < l.length; q++) if (tot + l[q].h <= libre) { pris.push(q); cherche(q + 1, tot + l[q].h, pris); pris.pop(); } };
        cherche(0, 0, []); if (!best) { const q = this.y > this.m.t + 4 ? l.findIndex(e => e.h <= libre) : 0; if (q < 0) { this.addPage(); continue; } best = [q]; }
        const P = best.map(q => l[q]); P.forEach(e => f(e.i)); L = L.filter(e => !P.includes(e));
      } return this; }
    room(h) { if (!this.space(h)) this.addPage(); return this; }
    finish() {
      if (this.done) return this;
      if (this.tocAt) { const keep = [this.p, this.y]; this.p = this.tocAt.p; let y = this.tocAt.y; const x2 = this.p.w - this.m.r, L = this.outline.filter(e => e.lvl === 1); const nf = L.filter(e => /^Fiche|^Affiche/.test(e.s)).length, k = Math.min(1, (this.p.h - 58 - 112 - y - 27) / ((L.length - nf) * 18.6 + nf * 15));
        const f = L.findIndex(e => /^Fiche|^Affiche/.test(e.s)), row = (e, sz, h, bold) => { const n = String(e.page + 1), t = this.cut(e.s, x2 - this.m.l - 40, sz, bold); this.str(t, this.m.l, y, { size: sz, bold }); this.str(n, x2, y, { size: sz, bold: true, align: 'right' }); const a = this.m.l + this.textWidth(T(t), sz, bold) + 6, b = x2 - this.textWidth(n, sz, true) - 6; if (b > a) this.line(a, y - 1, b, y - 1, { dash: '1 3', color: STEEL, lw: .7 }); y += h; };
        L.slice(0, f < 0 ? undefined : f).forEach(e => row(e, 10.5, 18.6 * k)); if (f >= 0) { y += 9; this.str('Le carnet à imprimer', this.m.l, y, { size: 11.5, bold: true, color: RED }); y += 18; L.slice(f).forEach(e => row(e, 9.5, 15 * k)); }
        [this.p, this.y] = keep; }
      return super.finish();
    }
  }
  D.PDoc = PDoc;
  const st = s => s === 'O' ? { text: 'Obligation', bold: true, color: RED } : { text: 'Repère', color: MUT };
  const srcC = id => (D.SRC[id] || D.SRC.usage).c;
  const nz = (v, alt) => { v = String(v == null ? '' : v).trim(); return v || alt; };
  const dfr = d => { const x = d ? new Date(d + 'T12:00') : new Date(); return isNaN(x) ? '' : x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  D.dfr = dfr;
  D.nomde = s => nz(s.enseigne, nz(s.ent && s.ent.nom, 'Votre établissement'));
  const plur = (n, a, b) => `${n} ${n > 1 ? (b || a + 's') : a}`;
  D.plur = plur;

  D.h1style = (d, s) => { d.ensure(120); const y = d.y; d.rect(d.m.l, y + 1, 5, 23, { fill: RED, radius: 1 }); const h = d.block(s, d.m.l + 15, y, d.W - 15, { size: 18, bold: true, lh: 1.25 }); d.y = y + Math.max(26, h) + 5; d.perf(d.y); d.y += 13; };
  D.nouveau = (s, mark, extra) => new PDoc(Object.assign({ title: 'Plan de maîtrise sanitaire - ' + D.nomde(s), author: D.nomde(s), subject: 'Plan de maîtrise sanitaire (bonnes pratiques d’hygiène, HACCP, traçabilité)', watermark: mark, margin: { t: 68, r: 46, b: 58, l: 46 }, theme: { ink: INK, muted: MUT, accent: RED, soft: SOFT, line: LINE, onAccent: '#ffffff' }, h1: D.h1style,
    header: (d, p) => { const nm = d.cut(D.nomde(s), p.w * .52, 8.5, true); d.str(nm, d.m.l, 38, { size: 8.5, bold: true }); d.str('Plan de maîtrise sanitaire', p.w - d.m.r, 38, { size: 8.5, align: 'right', color: MUT }); d.line(d.m.l, 46, p.w - d.m.r, 46, { color: STEEL, lw: 1.4 }); },
    footer: (d, p, n, t) => { d.str('Version du ' + dfr(s.date), d.m.l, p.h - 28, { size: 8, color: MUT }); d.str(`Page ${n} sur ${t}`, p.w - d.m.r, p.h - 28, { size: 8, bold: true, align: 'right' }); } }, extra));

  /* ---------- couverture ---------- */
  function cover(d, s, x) {
    const p = d.p; p.bare = true; const W = p.w, H = p.h;
    d.rect(0, 0, W, H, { fill: '#DDE1E2' }); const g = 3, k = (W - g * 9) / 8.4;
    for (let r = 0, y = -k * .35; y < H; r++, y += k * .62 + g) for (let c = 0, X = (r % 2 ? -k * .5 : 0) - g; X < W; c++, X += k + g) d.rect(X, y, k, k * .62, { fill: (r * 7 + c * 3) % 11 === 0 ? '#F6F8F8' : '#FFFFFF', radius: 2 });
    const tx = 78, tw = W - 156, ty = 92, k0 = p.ops.length;
    d.rect(0, 62, W, 44, { fill: '#8D979B' }); d.rect(0, 62, W, 9, { fill: '#C9CFD2' }); d.rect(0, 71, W, 4, { fill: '#E9EDEE' }); d.rect(0, 97, W, 9, { fill: '#6D777B' });
    [40, W - 40].forEach(cx => { d.circle(cx, 84, 6, { fill: '#C9CFD2', stroke: '#59646A', lw: 1 }); d.line(cx - 3.5, 80.5, cx + 3.5, 87.5, { color: '#59646A', lw: 1.4 }); });
    const cx = tx + 34, cw = tw - 68; let y = 142;
    d.block('Plan de maîtrise sanitaire', cx, y, cw, { size: 35, bold: true, lh: 1.08 }); y += 88;
    d.str('Hygiène, HACCP, traçabilité', cx, y, { size: 13, color: MUT }); y += 20; d.perf(y, cx, cx + cw); y += 22;
    const nom = D.nomde(s), sz = [24, 20, 16, 13].find(z => d.measure(nom, cw, { size: z, bold: true, lh: 1.15 }) <= 3.5 * z * 1.15) || 11;
    const lines = Math.min(d.measure(nom, cw, { size: sz, bold: true, lh: 1.15 }), 5 * sz * 1.15); d.block(nom.length > 220 ? nom.slice(0, 218) + '…' : nom, cx, y, cw, { size: sz, bold: true, lh: 1.15, color: RED }); y += lines + 6;
    const e = s.ent || {}, adr = [e.adresse, [e.cp, e.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ');
    [x.m.label, d.cut(adr, cw * 1.9, 11), e.siret ? 'SIRET ' + e.siret : ''].filter(Boolean).forEach(l => { y += d.block(l, cx, y, cw, { size: 11, lh: 1.4 }); }); y += 12; d.perf(y, cx, cx + cw); y += 14;
    const ccp = x.etapes.filter(e => e.niv === 'CCP').length, L = [['Bonnes pratiques d’hygiène', plur(x.zone.length, 'zone') + ' à nettoyer, ' + plur((s.froids || []).length, 'appareil') + ' à relever'], ['Étude HACCP', plur(x.etapes.length, 'étape') + ', dont ' + (ccp ? plur(ccp, 'point critique', 'points critiques') : 'aucun point critique')], ['Traçabilité, rappel, client malade', 'Qui appeler, quoi garder, combien de temps'], ['Carnet à imprimer', plur(D.fichesDe(s, x).length, 'fiche') + ' et affiches']];
    L.forEach(([a, b]) => { d.check(cx, y + 1, 13, { on: true, color: RED }); d.str(a, cx + 23, y + 11.5, { size: 11.5, bold: true }); d.str(b, cx + 23, y + 25, { size: 9.5, color: MUT }); y += 35; }); y += 2; d.perf(y, cx, cx + cw); y += 19;
    [['Responsable du plan', nz(s.resp, 'À désigner')], ['Établi le', dfr(s.date)], ['À revoir au plus tard le', dfr(plusAn(s.date))]].forEach(([a, b]) => { d.str(a, cx, y, { size: 10, color: MUT }); d.str(d.cut(b, cw - 150, 10, true), cx + cw, y, { size: 10, bold: true, align: 'right' }); y += 17; });
    const th = Math.min(H - 108 - 34 - ty, Math.max(430, y + 8 - ty)), fin = p.ops.splice(k0); d.rect(tx + 7, ty + 9, tw, th, { fill: '#C3C9CB' });
    const z = [['M', tx, ty], ['L', tx + tw, ty], ['L', tx + tw, ty + th]], nb = 26, sw = tw / nb; for (let i = 0; i < nb; i++) z.push(['L', tx + tw - sw * (i + .5), ty + th + 8], ['L', tx + tw - sw * (i + 1), ty + th]); z.push(['Z']); d.path(z, { fill: '#FFFFFF', stroke: '#B9C0C3', lw: .8 }); p.ops.push(...fin);
    d.rect(0, H - 108, W, 108, { fill: RED }); d.rect(0, H - 108, W, 3, { fill: '#8E120C' });
    d.str('À garder dans l’établissement, à portée de main.', W / 2, H - 66, { size: 14, bold: true, color: '#fff', align: 'center' });
    d.str('Document rédigé et signé par l’exploitant, avec l’aide de PMS Express, service privé.', W / 2, H - 45, { size: 9.5, color: '#fff', align: 'center' });
  }
  const plusAn = d => { const x = d ? new Date(d + 'T12:00') : new Date(); if (isNaN(x)) return ''; x.setFullYear(x.getFullYear() + 1); return x.toISOString().slice(0, 10); };

  /* ---------- l'essentiel, une page à afficher ---------- */
  function essentiel(d, s, x) {
    d.part('L’essentiel, à afficher en cuisine', true);
    d.text('Cette page résume le plan pour toute l’équipe. Le détail se trouve dans les chapitres suivants.', { color: MUT, after: 8 });
    const pts = x.etapes.filter(e => e.niv === 'CCP').concat(x.etapes.filter(e => e.niv === 'PRPO' && !['froid', 'negatif', 'reception'].includes(e.id))), fr = s.froids || [];
    const corps = (a, b, z = 9) => { d.table({ size: z, py: z > 9 ? 6.5 : 5, cols: [{ w: .5, label: 'Nos appareils', bold: true }, { w: .25, label: 'Température' }, { w: .25, label: 'Quand on relève' }], rows: fr.slice(0, a).map(f => { const c = D.cible(f); return [nz(f.nom, 'Appareil sans nom'), { text: c.txt, bold: true, color: RED }, f.type === 'chaud' ? 'Début et milieu de service' : 'Ouverture et fermeture']; }), after: 10 });
      if (fr.length > a) d.text(`Les ${fr.length - a} autres appareils figurent au chapitre « Températures de conservation ».`, { size: 8.5, color: MUT });
      if (pts.length) d.table({ size: z, py: z > 9 ? 6.5 : 5, cols: [{ w: .24, label: 'Étape', bold: true }, { w: .38, label: 'La limite' }, { w: .38, label: 'Si elle est dépassée' }], rows: pts.slice(0, b).map(e => { const l = x.limites(e)[0]; return [{ text: e.court, bold: true, color: e.niv === 'CCP' ? RED : INK }, l ? `${l.q} : ${low(l.v)}` : '', x.liste(e.corr)[0]]; }), after: 10 }); };
    let a = Math.min(9, fr.length), b = 9; while ((a > 4 || b > 4) && d.haut(() => corps(a, b)) > d.bottom - d.y - 128) { if (b > 6 || a <= 4) b--; else a--; } const zz = a === Math.min(9, fr.length) && b >= Math.min(9, pts.length) ? [11.5, 10.8, 10, 9].find(z => d.haut(() => corps(a, b, z)) <= d.bottom - d.y - 150) || 9 : 9; corps(a, b, zz);
    d.h3('Les réflexes de tous les jours', { size: zz > 9 ? 13 : 11.5 });
    d.list(['Se laver les mains : en arrivant, après les toilettes, après le cru, la poubelle, le téléphone, l’argent.', 'Malade, vomissements, diarrhée ou plaie infectée : on prévient le responsable et on ne touche pas aux aliments.', 'Cru en bas, cuit en haut, tout est couvert et daté.', 'Un doute sur un produit : on ne goûte pas, on ne sert pas, on demande.', 'Un écart se note le jour même sur la fiche de non-conformité.'], { size: zz > 9 ? 10.8 : 9.5 });
  }
  const low = v => typeof v === 'string' && !/^(Salmonella|Clostridium|Listeria|Norovirus|E\.)/.test(v) && /^[A-ZÉÀ][a-zéèàê’ ]/.test(v) ? v[0].toLowerCase() + v.slice(1) : v;

  /* ---------- établissement, équipe, démarches ---------- */
  function etablissement(d, s, x) {
    d.part('L’établissement', true); const e = s.ent || {}, L = (ids, base) => (ids || []).map(i => (base.find(b => b.id === i) || {}).label).filter(Boolean).map((l, i) => i ? low(l) : l).join(' ; ');
    d.kv([['Enseigne', nz(s.enseigne)], ['Entreprise', nz(e.nom)], ['SIRET', nz(e.siret)], ['Adresse', [e.adresse, [e.cp, e.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')], ['Activité', x.m.label], ['Façons de vendre', L(s.modes, D.MODES)], ['Volume habituel', s.couverts ? `${s.couverts} clients ou commandes par jour` : ''], ['Jours d’ouverture', (s.jours || []).length ? (s.jours.length === 7 ? 'Tous les jours' : s.jours.join(', ')) : ''], ['Personnes au contact des aliments', s.nb ? String(s.nb) : ''], ['Responsable du plan', nz(s.resp, 'À désigner')], ['Téléphone', nz(s.tel)]]);
    d.h2('Ce que nous achetons et préparons');
    d.text(L(s.prod, D.PRODUITS) + '.', { after: 8 });
    d.h2('Notre matériel'); d.text((s.eq || []).length ? L(s.eq, D.EQUIP) + '.' : 'Aucun équipement particulier déclaré.', { after: 8 });
    if (!x.eq.has('sonde')) d.callout('À acheter en priorité : un thermomètre à sonde', 'Sans sonde, aucune température à cœur ne peut être vérifiée : ni la cuisson, ni le refroidissement, ni la réception.', { fill: PINK });
    d.h2('Points de vigilance de notre métier'); d.list(x.m.vigi);
    if (x.mode.has('collectif')) d.callout('Repas livrés à une collectivité : des règles plus strictes', 'Pour ces repas, le refroidissement de +63 à +10 °C en moins de 2 heures et la remise en température en moins d’1 heure deviennent des obligations. Un plat témoin de chaque préparation est gardé 5 jours au moins, entre 0 et +3 °C (arrêté du 21/12/2009, annexe IV). Selon l’organisation, un agrément sanitaire peut être nécessaire : interroger la DDPP avant de commencer.', { fill: PINK });

    d.sec('L’équipe et sa formation');
    const eq = (s.equipe || []).filter(p => p && (p.nom || p.poste)), FO = { f14: 'Formation hygiène de 14 heures', dip: 'Diplôme qui en dispense', exp: '3 ans d’expérience comme exploitant', int: 'Formation interne', non: 'À former' };
    if (eq.length) d.table({ size: 9.5, zebra: true, cols: [{ w: .36, label: 'Nom', bold: true }, { w: .3, label: 'Poste' }, { w: .34, label: 'Formation à l’hygiène' }], rows: eq.map(p => [nz(p.nom, 'Sans nom'), nz(p.poste, ''), p.form === 'non' ? { text: FO.non, bold: true, color: RED } : FO[p.form] || 'À préciser']) });
    else d.text('La liste nominative de l’équipe est tenue sur la fiche d’émargement du carnet, signée par chacun.', { after: 8 });
    d.list([x.m.form === 1 ? 'Restauration commerciale : au moins une personne de l’établissement a suivi la formation à l’hygiène alimentaire de 14 heures, ou en est dispensée par son diplôme ou par 3 ans d’expérience comme gestionnaire (obligation, ' + srcC('it185') + ').' : x.m.form === 2 ? 'La formation à l’hygiène de 14 heures est obligatoire si l’activité déclarée est de la restauration (traditionnelle, libre-service ou rapide). Sinon, une formation adaptée au poste suffit (' + srcC('it185') + ').' : 'Notre activité n’est pas soumise à la formation « 14 heures » de la restauration commerciale, sauf si nous servons aussi des repas. Chacun reçoit une formation à l’hygiène adaptée à son poste (obligation, règlement 852/2004, annexe II, chapitre XII).', 'La personne qui tient ce plan sait expliquer la méthode HACCP et peut en justifier (obligation, ' + srcC('it185') + ').', 'Tout nouvel arrivant lit la page « L’essentiel », est accompagné à ses débuts et signe la fiche d’émargement avant de travailler seul (repère).', 'Un rappel est fait chaque année et après chaque écart important (repère).']);
    if (s.nb && s.nb <= 5) d.callout('Une petite équipe a droit à plus de souplesse', `Avec ${plur(s.nb, 'personne')} au contact des aliments, l’administration admet que certaines consignes soient transmises à l’oral, à condition que chacun sache les expliquer. Les écarts et les actions correctives, eux, sont toujours notés (${srcC('it528')}). Ce document écrit évite d’avoir à tout retrouver de mémoire le jour du contrôle.`);

    const S = { oui: { text: 'Fait', bold: true, color: OK }, non: { text: 'À faire', bold: true, color: RED } }, V = { text: 'À vérifier' }, R = [];
    const add = (a, b, c, z) => R.push([{ text: a, bold: true }, b, st(c), z || V]);
    if (x.animal) add('Déclaration à la DDPP', 'Avant l’ouverture, puis à chaque changement d’exploitant, d’adresse ou d’activité (formulaire 13984).', 'O', S[s.decl]);
    if (x.mode.has('pros')) add('Agrément sanitaire ou dérogation', 'La vente de produits d’origine animale à d’autres professionnels suppose un agrément. Dérogation possible pour de petites quantités livrées à des commerces situés à 80 km au plus.', 'O');
    if (x.m.form) add('Formation à l’hygiène de 14 heures', 'Attestation, diplôme ou preuve d’expérience à garder dans ce classeur.', x.m.form === 1 ? 'O' : 'R', { f14: S.oui, dip: S.oui, exp: S.oui, non: S.non }[s.forme]);
    add('Information écrite sur les allergènes', x.mode.has('place') ? 'Document consultable librement par le client, pour chaque plat.' : 'Mention écrite à côté du produit non emballé, ou sur l’emballage.', 'O', S[s.allerg === 'non' ? 'non' : s.allerg ? 'oui' : '']);
    if ((x.m.form === 1 || x.mode.has('place')) && ['viande', 'hachee', 'volaille', 'prepviande'].some(i => x.prod.has(i))) { add('Origine des viandes', 'Pays d’origine du bœuf, du porc, du mouton et de la volaille, écrit sur la carte ou sur une affichette, sur place comme à emporter.', 'O'); x.orig = 1; }
    if (x.mode.has('livraison') || x.mode.has('plateforme')) add('Livraison', 'Activité à mentionner dans la déclaration à la DDPP.', 'O');
    if (x.tech.has('hachavance')) add('Viande hachée à l’avance', 'Déclaration à la DDPP et analyses microbiologiques chaque semaine.', 'O');
    if (x.zones.has('camion') || x.mode.has('marche')) add('Emplacements', 'Autorisation de la commune ou accord du propriétaire ; liste des lieux transmise à la DDPP.', 'O');
    add('Tri des biodéchets', 'Bac séparé et collecte ou compostage, sans seuil minimum depuis le 1er janvier 2024.', 'O', { collecte: S.oui, compost: S.oui, non: S.non }[s.biodechets]);
    d.bloc(() => { d.sec('Nos démarches administratives'); d.table({ size: 9, cols: [{ w: .25, label: 'Démarche' }, { w: .47, label: 'Ce qu’il faut savoir' }, { w: .14, label: 'Statut' }, { w: .14, label: 'Où en est-on' }], rows: R }); }, 230);
  }

  /* ---------- bonnes pratiques ---------- */
  function pratiques(d, s, x) {
    d.part('Hygiène du personnel');
    d.table({ size: 9.5, cols: [{ w: .22, bold: true }, { w: .78 }], plain: true, rows: [
      ['Tenue', 'Veste ou tablier propre, coiffe qui couvre les cheveux, chaussures réservées au travail. La tenue se change chaque jour et dès qu’elle est souillée.'],
      ['Mains', 'Lavage à l’eau chaude et au savon pendant 30 secondes, essuyage au papier à usage unique. Ongles courts, sans vernis. Ni bague, ni montre, ni bracelet.'],
      ['Gants', 'Ils ne remplacent pas le lavage des mains. On en change dès qu’on change de tâche.'],
      ['Plaie', 'Pansement étanche, puis gant par-dessus.'],
      ['Maladie', 'Diarrhée, vomissements, fièvre avec mal de gorge, plaie infectée : la personne prévient aussitôt et ne touche plus aux aliments (obligation, règlement 852/2004, annexe II, chapitre VIII).'],
      ['Comportement', 'Ni tabac, ni cigarette électronique, ni repas dans les zones de préparation. Le téléphone reste hors du plan de travail.'],
      ['Visiteurs', 'Livreurs, réparateurs et proches n’entrent pas dans la cuisine pendant la préparation, ou portent une blouse et une charlotte.']] });
    d.text('Une affiche « lavage des mains » est fournie à la fin du carnet, à poser au-dessus du lave-mains.', { color: MUT, size: 9 });

    d.sec('Locaux et matériel');
    d.list(['Le sale ne croise pas le propre. Quand la place manque, on sépare dans le temps : on prépare le cru, on nettoie, puis on prépare le prêt à manger.', 'Le lave-mains sert uniquement aux mains. Il a de l’eau chaude, du savon et du papier jetable.', 'Sols, murs et plans de travail sont lisses, lavables, sans trou ni carrelage cassé.', 'Les ampoules au-dessus des aliments sont protégées.', 'Les produits d’entretien ont leur placard, fermé, loin des aliments.', x.zones.has('camion') ? 'Dans le camion : la cabine de conduite est séparée de la partie cuisine, l’eau propre et les eaux usées ont chacune leur réservoir.' : 'Les toilettes ne s’ouvrent pas directement sur la cuisine.', 'Un matériel cassé, ébréché ou rouillé est retiré le jour même.']);
    d.bloc(() => d.table({ size: 9, cols: [{ w: .34, label: 'Entretien du matériel', bold: true }, { w: .4, label: 'Ce que l’on fait' }, { w: .26, label: 'Fréquence' }], rows: [
      ['Réfrigérateurs, congélateurs', 'Contrôle par un frigoriste : gaz, joints, dégivrage', 'Une fois par an'], ['Thermomètres', 'Vérification dans la glace fondante, voir la fiche du carnet', 'Deux fois par an'], x.eq.has('hotte') && ['Hotte et conduit', 'Dégraissage par une entreprise, certificat gardé', 'Une fois par an'], x.eq.has('cellule') && ['Cellule de refroidissement', 'Contrôle de la durée réelle avec une sonde', 'Deux fois par an'], x.eq.has('bacgraisse') && ['Bac à graisse', 'Vidange par une entreprise, bordereau gardé', 'Tous les 3 mois environ'], (x.eq.has('hachoir') || x.eq.has('trancheur')) && ['Hachoir, trancheur', 'Affûtage, contrôle des protections', 'Une fois par an'], x.zones.has('camion') && ['Réservoir d’eau propre', 'Vidange, désinfection, rinçage', 'Chaque mois']].filter(Boolean) }));
    d.text('Aucun texte ne fixe ces fréquences : ce sont des repères, à adapter à l’usage réel.', { size: 8.5, color: MUT });

    d.part('Plan de nettoyage et de désinfection');
    d.text('Nettoyer enlève la saleté, désinfecter tue les microbes qui restent. On ne désinfecte bien que ce qui est déjà propre. La loi demande une fréquence « suffisante » sans la chiffrer : les fréquences ci-dessous sont notre engagement.', { after: 8 });
    const pn = (s.nett || []).filter(p => p && (p.nom || '').trim());
    d.table({ size: 9, cols: [{ w: .34, label: 'Nos produits', bold: true }, { w: .3, label: 'Usage' }, { w: .18, label: 'Dosage' }, { w: .18, label: 'Temps d’action' }], rows: pn.length ? pn.map(p => [p.nom, nz(p.usage, 'Selon l’étiquette'), nz(p.dose, 'Voir l’étiquette'), nz(p.temps, 'Voir l’étiquette')]) : [['Dégraissant alimentaire', 'Graisses, plaques, sols', 'Voir l’étiquette', 'Voir l’étiquette'], ['Désinfectant ou produit 2 en 1', 'Plans de travail, matériel, poignées', 'Voir l’étiquette', 'Voir l’étiquette']] });
    d.h3('La méthode, toujours dans cet ordre'); d.list(['Débarrasser et enlever les restes.', 'Passer le détergent, frotter.', 'Rincer.', 'Appliquer le désinfectant et attendre le temps indiqué : c’est l’étape la plus souvent sautée.', 'Rincer à l’eau potable tout ce qui touche les aliments, laisser sécher à l’air.'], { ordered: true });
    d.callout('Sécurité', 'Ne jamais mélanger deux produits, surtout la Javel avec un détartrant ou un acide : le gaz dégagé est toxique. Garder les fiches de données de sécurité dans ce classeur.', { fill: PINK });
    { const w = [.32, .23, .45], noms = ['Quoi', 'Quand', 'Comment']; let vu = 0; d.h2('Zone par zone');
      d.pack(x.zone, z => { const neuf = !vu || d.y < d.m.t + 2; if (d.m.b > 0) vu = 1; if (neuf) { let X = d.m.l; d.rect(X, d.y, d.W, 21, { fill: INK }); noms.forEach((t, k) => { d.str(t, X + 6, d.y + 14, { size: 8.8, bold: true, color: '#fff' }); X += w[k] * d.W; }); d.y += 21; } d.rect(d.m.l, d.y, d.W, 21, { fill: '#DFE4E5' }); d.str(z.label, d.m.l + 6, d.y + 14.5, { size: 10, bold: true, color: RED }); d.y += 21; d.table({ size: 8.8, py: 4, cols: [{ w: w[0], bold: true }, { w: w[1] }, { w: w[2] }], rows: z.t.map(t => [t[0], D.FREQ[t[1]], t[2]]), after: 0 }); }); d.y += 12; }

    d.part('Températures de conservation');
    d.text('Chaque appareil est réglé sur le produit le plus fragile qu’il contient. C’est la règle qui évite le plus d’erreurs.', { after: 8 });
    if ((s.froids || []).length) d.table({ size: 9, cols: [{ w: .3, label: 'Appareil', bold: true }, { w: .19, label: 'Température' }, { w: .36, label: 'Produit qui fixe la limite' }, { w: .15, label: 'Statut' }], rows: s.froids.map(f => { const c = D.cible(f); return [nz(f.nom, 'Appareil sans nom'), { text: c.txt, bold: true }, c.cause, st(c.s)]; }) });
    d.h2('Nos produits, un par un');
    d.table({ size: 8.8, py: 4, zebra: true, cols: [{ w: .36, label: 'Produit', bold: true }, { w: .22, label: 'Maximum' }, { w: .28, label: 'Précision' }, { w: .14, label: 'Statut' }], rows: D.PRODUITS.filter(p => x.prod.has(p.id)).map(p => [p.label, p.max == null ? p.lim : `${p.max > 0 ? '+' : ''}${p.max} °C`, p.note || '', st(p.s)]).concat([[{ text: 'Plats servis chauds', bold: true }, '+63 °C au moins', 'jusqu’à la remise au client', st('O')]]) });
    d.text('Pour un produit préemballé, la température écrite sur l’étiquette s’applique si elle est plus basse. Sources : arrêtés du 21 décembre 2009 et du 8 octobre 2013.', { size: 8.5, color: MUT });
    d.bloc(() => { d.h3('En cas de panne'); d.list(['Garder les portes fermées et noter l’heure.', 'Déplacer les produits les plus fragiles : viande hachée, poisson, plats préparés.', 'Mesurer à cœur avant de décider. Produit réchauffé pendant une durée inconnue : poubelle.', `Appeler le frigoriste : ${nz(s.frigoriste, '........................................')}`]); });

    d.bloc(() => { d.sec('Durées de vie de nos préparations');
    d.text('Un produit fait maison ou ouvert n’a plus la date de son emballage. Nous fixons la nôtre et nous l’écrivons dessus.', { after: 6 });
    d.table({ size: 9, cols: [{ w: .42, label: 'Préparation', bold: true }, { w: .27, label: 'Durée au plus' }, { w: .13, label: 'Statut' }, { w: .18, label: 'Origine' }], rows: D.DUREES.filter(r => r.si(x)).map(r => [r.q, { text: r.v(s), bold: true }, st(x.t(r.s)), { text: srcC(r.src), color: MUT }]) });
    d.text('Le jour de fabrication ne compte pas : fabriqué lundi avec 3 jours de durée, le plat se sert jusqu’à jeudi soir. La date d’origine du fournisseur n’est jamais dépassée. Pour aller plus loin que ces durées, il faut une étude de vieillissement.', { size: 9, color: MUT }); }, 240);

    d.part('Nuisibles, eau et déchets');
    d.h2('Nuisibles');
    d.list([s.nuis === 'contrat' ? `La lutte contre les rongeurs et les insectes est confiée à ${nz(s.nuisNom, 'une entreprise spécialisée')}${s.nuisNb ? `, ${plur(s.nuisNb, 'passage')} par an` : ''}. Contrat, plan des appâts et rapports de passage sont rangés dans ce classeur.` : 'La surveillance est faite par l’équipe : tour des locaux chaque semaine (réserve, dessous de meubles, arrière des appareils), noté sur la fiche « nuisibles ». Au premier signe, une entreprise spécialisée est appelée.', 'Portes fermées, moustiquaires aux fenêtres ouvrantes, trous rebouchés, siphons avec grille.', 'Rien au sol, cartons évacués le jour même, poubelles fermées.', 'Jamais d’appât ni d’insecticide au contact des aliments ou des surfaces de travail.']);
    d.h2('Eau'); d.list([s.eau === 'reservoir' ? 'L’eau vient d’un réservoir rempli au réseau public. Il est vidé et désinfecté chaque mois, et après tout arrêt prolongé. Les eaux usées sont récupérées dans un second réservoir.' : s.eau === 'puits' ? 'L’eau vient d’un puits ou d’un forage : elle doit être autorisée et analysée avant tout usage alimentaire. Les résultats sont rangés dans ce classeur. Contacter l’agence régionale de santé en cas de doute.' : 'L’eau vient du réseau public. Une facture d’eau récente suffit à le prouver.', 'Les glaçons sont faits avec de l’eau potable, pris avec une pelle rangée hors du bac.', 'Le matin et après une fermeture : laisser couler l’eau une minute avant de s’en servir.']);
    d.h2('Déchets'); d.list(['Poubelles à pédale avec couvercle, vidées à chaque fin de service.', { collecte: 'Biodéchets : bac séparé, remis à un collecteur.', compost: 'Biodéchets : bac séparé, compostage de proximité.' }[s.biodechets] || 'Biodéchets : bac séparé à mettre en place, tri obligatoire pour tous les professionnels depuis le 1er janvier 2024.', x.tech.has('friture') ? `Huiles usagées : fût fermé, remis à ${nz(s.huileNom, 'un collecteur')}. Bons d’enlèvement gardés. Jamais dans l’évier.` : null, x.zones.has('labo-viande') || x.zones.has('poissonnerie') ? 'Os, gras, arêtes et abats : bac dédié, étanche et identifié, remis à une entreprise de collecte de sous-produits animaux.' : null]);

    d.bloc(() => { d.sec('Allergènes');
    d.text('Quatorze allergènes doivent être signalés par écrit au client : gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites (au-delà de 10 mg par kilo ou par litre), lupin et mollusques.', { after: 6 });
    d.list([{ carte: 'Chez nous, l’information figure sur la carte ou le menu.', classeur: 'Chez nous, l’information se trouve dans un classeur consultable librement par le client.', etiquette: 'Chez nous, l’information est écrite sur l’étiquette, à côté de chaque produit.', site: 'Chez nous, l’information est écrite sur la page de commande et sur l’emballage.' }[s.allerg] || 'Le support écrit reste à mettre en place : carte, classeur ou étiquette.', 'La liste est refaite dès qu’une recette ou un fournisseur change.', 'Commande d’un client allergique : on lit la fiche, on ne répond jamais de mémoire. On lave le plan de travail et les ustensiles, on prépare à part, on sert en premier.', 'En cas de doute sur une trace possible, on le dit au client.']); }, 190);
  }

  /* ---------- HACCP ---------- */
  const NC = { BPH: ['#FFFFFF', STEEL, INK], PRPO: ['#FFFFFF', INK, INK], CCP: [RED, RED, '#FFFFFF'] };
  function diagramme(d, x) {
    const E = x.etapes, n = 3, g = 26, w = (d.W - g * (n - 1)) / n, h = 36, rows = Math.ceil(E.length / n), gy = 16; d.room(rows * (h + gy)); const y0 = d.y;
    const pos = i => { const r = Math.floor(i / n), c = r % 2 ? n - 1 - i % n : i % n; return [d.m.l + c * (w + g), y0 + r * (h + gy)]; };
    E.forEach((e, i) => { if (i < E.length - 1) { const [a, b] = pos(i), [a2, b2] = pos(i + 1); if (b === b2) { const right = a2 > a, xa = right ? a + w : a, xb = right ? a2 : a2 + w, q = right ? -4 : 4; d.line(xa, b + h / 2, xb, b + h / 2, { color: STEEL, lw: 1.4 }); d.path([['M', xb + q, b + h / 2 - 3.5], ['L', xb, b + h / 2], ['L', xb + q, b + h / 2 + 3.5]], { stroke: STEEL, lw: 1.4 }); } else { d.line(a + w / 2, b + h, a + w / 2, b2, { color: STEEL, lw: 1.4 }); d.path([['M', a + w / 2 - 3.5, b2 - 4], ['L', a + w / 2, b2], ['L', a + w / 2 + 3.5, b2 - 4]], { stroke: STEEL, lw: 1.4 }); } } });
    E.forEach((e, i) => { const [a, b] = pos(i), c = NC[e.niv]; d.rect(a, b, w, h, { fill: c[0], stroke: c[1], lw: e.niv === 'PRPO' ? 1.5 : 1, radius: 3 }); if (e.niv === 'PRPO') d.rect(a, b, 5, h, { fill: INK, radius: 1 }); d.str(e.court, a + 13, b + 16, { size: d.fit(T(e.court), w - 20, 11, true), bold: true, color: c[2] }); d.str(D.NIV[e.niv].l, a + 13, b + 28.500, { size: 8, color: e.niv === 'CCP' ? '#FFFFFF' : MUT }); });
    d.y = y0 + rows * (h + gy) + 2;
  }
  function matrice(d, s, x) {
    const plats = (s.carte || []).filter(c => c && D.PR[c.p]); if (!plats.length) { d.callout('Aucun plat saisi', 'L’étude repose sur les façons de faire déclarées. Ajouter les plats dans le questionnaire permet de voir le parcours de chacun.'); return; }
    const used = new Set(); plats.forEach(c => D.PR[c.p].e.forEach(e => used.add(e))); const E = D.ETAPES.filter(e => used.has(e.id)), nw = Math.min(210, d.W * .4), cw = (d.W - nw) / E.length, hh = 78, rh = 23;
    const head = () => { E.forEach((e, i) => { const cx = d.m.l + nw + cw * (i + .5); d.str(e.court, cx + 2, d.y + hh - 5, { size: 8.5, bold: true, rotate: Math.PI / 3.2, color: e.niv === 'CCP' ? RED : INK }); }); d.y += hh; d.line(d.m.l, d.y, d.m.l + d.W, d.y, { color: INK, lw: 1.2 }); };
    d.room(hh + rh * 3); head();
    plats.forEach((c, k) => { const n0 = nz(c.nom, 'Plat sans nom'), zn = d.fit(T(n0), nw - 10, 9.5, true, 7), nm = d.cut(n0, nw - 10, zn, true); if (!d.space(rh + 4)) { d.addPage(); head(); } if (k % 2) d.rect(d.m.l, d.y, d.W, rh, { fill: SOFT }); d.str(nm, d.m.l + 5, d.y + 10, { size: zn, bold: true }); d.str(d.cut(D.PR[c.p].label, nw - 10, 7.8), d.m.l + 5, d.y + 19.5, { size: 7.8, color: MUT });
      const ids = E.map(e => D.PR[c.p].e.includes(e.id)); let a = ids.indexOf(true), b = ids.lastIndexOf(true); const X = i => d.m.l + nw + cw * (i + .5), cy = d.y + rh / 2; if (b > a) d.line(X(a), cy, X(b), cy, { color: LINE, lw: 1.2 });
      E.forEach((e, i) => { if (ids[i]) d.circle(X(i), cy, 5, { fill: e.niv === 'CCP' ? RED : e.niv === 'PRPO' ? INK : '#FFFFFF', stroke: e.niv === 'CCP' ? RED : e.niv === 'PRPO' ? INK : STEEL, lw: 1.3 }); }); d.y += rh; d.line(d.m.l, d.y, d.m.l + d.W, d.y, { lw: .5 }); });
    d.y += 12; let lx = d.m.l; [['CCP', RED, RED], ['PRPO', INK, INK], ['BPH', '#FFFFFF', STEEL]].forEach(([k, f, sk]) => { d.circle(lx + 5, d.y + 4, 4.5, { fill: f, stroke: sk, lw: 1.2 }); d.str(D.NIV[k].l, lx + 14, d.y + 7, { size: 8.5 }); lx += 120; }); d.y += 22;
  }
  function etape(d, s, x, e) {
    const L = x.limites(e), m = x.liste(e.mesures), c = x.liste(e.corr);
    const y = d.y, red = e.niv === 'CCP'; d.mark(e.nom, 2); d.rect(d.m.l, y, d.W, 24, { fill: red ? RED : INK, radius: 3 }); d.str(e.nom, d.m.l + 11, y + 16.5, { size: d.fit(T(e.nom), d.W - 130, 12.5, true), bold: true, color: '#fff' }); d.str(D.NIV[e.niv].l, d.m.l + d.W - 11, y + 16, { size: 9.5, color: '#fff', align: 'right' }); d.y = y + 32;
    d.text(e.but, { size: 9.5, after: 6 });
    d.table({ size: 9, py: 4, headFill: SOFT, headColor: INK, cols: [{ w: .27, label: 'Limite', bold: true }, { w: .4, label: 'Valeur' }, { w: .13, label: 'Statut' }, { w: .2, label: 'Origine' }], rows: L.map(l => [l.q, l.v, st(l.s), { text: srcC(l.src), color: MUT }]), after: 8 });
    const y1 = d.y, w = d.W / 2 - 10, x2 = d.m.l + d.W / 2 + 10; const col = (X, t, items, yy, color) => { d.str(t, X, yy + 9, { size: 9.5, bold: true, color }); yy += 16; items.forEach(i => { d.circle(X + 3, yy + 6, 1.6, { fill: color }); yy += d.block(i, X + 11, yy, w - 14, { size: 9, lh: 1.35 }) + 2.5; }); return yy; };
    const ya = col(d.m.l, 'Ce que l’on fait', m, y1, INK); let yb = y1; d.str('Ce que l’on contrôle', x2, yb + 9, { size: 9.5, bold: true }); yb += 16;
    [['Quoi', e.surv[0]], ['Quand', e.surv[1]], ['Avec', e.surv[2]], ['Noté sur', e.fiche ? D.FICHES[e.fiche].court : 'fiche de non-conformité si écart']].forEach(([a, b]) => { d.str(a, x2, yb + 9, { size: 8.5, color: MUT }); yb += d.block(b, x2 + 48, yb, w - 48, { size: 9, lh: 1.35 }) + 1.5; }); yb = col(x2, 'Si ça dérape', c, yb + 7, RED);
    d.y = Math.max(ya, yb) + 16;
  }
  function haccp(d, s, x) {
    d.part('Étude HACCP : la méthode');
    d.text('HACCP est une méthode en sept principes : repérer les dangers, trouver les étapes où on peut les maîtriser, fixer une limite, surveiller, corriger, vérifier, noter. Elle est imposée par l’article 5 du règlement (CE) n° 852/2004, avec des documents adaptés à la taille de l’entreprise.', { after: 8 });
    d.kv([['Ce que couvre l’étude', `Toutes les denrées reçues, préparées et vendues par ${D.nomde(s)}, de la livraison à la remise au client`], ['Conduite par', nz(s.resp, 'Le responsable du plan, à désigner')], ['À qui s’adressent nos produits', 'Tout public, y compris des personnes fragiles : jeunes enfants, femmes enceintes, personnes âgées ou malades'], ['Appuis', 'Guide de bonnes pratiques d’hygiène du restaurateur et vade-mecum d’inspection de la Direction générale de l’alimentation'], ['À revoir', 'Chaque année, et dès qu’un plat, un équipement ou une façon de faire change']]);
    d.h2('Trois niveaux de vigilance'); d.table({ size: 9.5, cols: [{ w: .24, bold: true }, { w: .76 }], plain: true, rows: ['BPH', 'PRPO', 'CCP'].map(k => [{ text: D.NIV[k].l, bold: true, color: k === 'CCP' ? RED : INK }, D.NIV[k].d]) });
    d.room(Math.ceil(x.etapes.length / 3) * 52 + 50); d.h2('Le trajet de nos produits'); d.text('Toutes les étapes de la maison, de la livraison au client.' + ((s.carte || []).some(c => c && D.PR[c.p]) ? ' Un plat n’en traverse qu’une partie : le chapitre « Notre carte » montre lesquelles.' : ''), { size: 9.5, color: MUT, after: 8 }); diagramme(d, x);
    /* l'ordre des deux chapitres dépend de la place restante, pour ne pas laisser un grand blanc */
    const carte = () => { d.bloc(() => { d.sec('Notre carte, étape par étape'); if ((s.carte || []).some(c => c && D.PR[c.p])) d.text('Chaque plat suit son chemin. Les ronds rouges sont les étapes où une erreur ne se rattrape pas.', { after: 4 }); matrice(d, s, x); }, 330); }, dangers = () => { d.part('Analyse des dangers'); d.text('Pour chaque étape : ce qui peut arriver, pourquoi, et comment nous le maîtrisons. Le classement en découle.', { after: 8 });
          d.table({ size: 8.3, py: 4, cols: [{ w: .165, label: 'Étape', bold: true }, { w: .245, label: 'Danger' }, { w: .215, label: 'Cause probable' }, { w: .245, label: 'Maîtrise principale' }, { w: .13, label: 'Classement' }], rows: x.etapes.flatMap(e => { const m = D.MAITRISE[e.id] || x.liste(e.mesures); return e.dangers.map((g, i) => [i ? { text: e.court, bold: false, color: MUT } : e.court, `${g[0]} : ${low(g[1])}`, g[2], m[Math.min(i, m.length - 1)], i ? '' : { text: D.NIV[e.niv].l, bold: true, color: e.niv === 'CCP' ? RED : e.niv === 'PRPO' ? INK : MUT }]); }) });
          d.callout('Comment le classement est décidé', 'Point critique : la limite se mesure sur le moment et aucune étape suivante ne rattrape l’erreur. Point à surveiller : l’étape compte et se contrôle régulièrement, mais une autre barrière existe. Bonne pratique : le geste d’hygiène habituel suffit.'); };
    const h0 = d.haut(carte), l0 = d.bottom - d.y; if (h0 - 14 > l0 && l0 > 190 && l0 < 330) { dangers(); carte(); } else { carte(); dangers(); }

    const E = x.etapes.filter(e => e.niv === 'CCP').concat(x.etapes.filter(e => e.niv === 'PRPO')); const place = d.bottom - d.y - 44, tient = E.findIndex(e => d.haut(() => etape(d, s, x, e)) <= place); if (tient > 0 && E[tient].niv === E[0].niv) E.unshift(E.splice(tient, 1)[0]); else if (tient !== 0) d.room(420); d.part('Nos points critiques et nos points à surveiller'); d.pack(E, e => etape(d, s, x, e));

    d.bloc(() => { d.sec('Vérifier que le plan fonctionne');
    d.table({ size: 9, cols: [{ w: .4, label: 'Vérification', bold: true }, { w: .35, label: 'Par qui' }, { w: .25, label: 'Fréquence' }], rows: [['Relecture des fiches remplies, signature', nz(s.resp, 'Le responsable du plan'), 'Chaque semaine'], ['Contrôle des thermomètres (glace fondante)', nz(s.resp, 'Le responsable du plan'), 'Deux fois par an'], ['Analyses de surfaces et d’aliments', nz(s.labo, 'Laboratoire à choisir'), nz(s.laboFreq, 'À définir selon l’activité')], ['Tour complet des locaux avec ce document', nz(s.resp, 'Le responsable du plan'), 'Tous les 3 mois'], ['Révision du plan', nz(s.resp, 'Le responsable du plan'), 'Une fois par an et à chaque changement']] });
    d.text('Les résultats d’analyses se gardent 3 ans. Aucun texte n’impose un nombre d’analyses à un petit restaurant ; elles sont la meilleure preuve que les gestes sont efficaces. Pour les produits prêts à manger qui se gardent plusieurs jours, les règles sur Listeria ont changé le 1er juillet 2026 : celui qui fixe la durée de vie doit pouvoir la justifier.', { size: 9, color: MUT }); }, 195);
  }

  /* ---------- traçabilité, alertes ---------- */
  function suivi(d, s, x) {
    d.part('Traçabilité');
    d.text('En cas d’alerte, il faut répondre à deux questions en quelques minutes : d’où vient ce produit, et à qui a-t-il été vendu ?', { after: 6 });
    d.table({ size: 9, cols: [{ w: .42, label: 'Ce que l’on garde', bold: true }, { w: .28, label: 'Combien de temps' }, { w: .3, label: 'Où' }], rows: [['Bons de livraison et factures', '5 ans', 'Classeur ou dossier numérique, par mois'], ['Étiquettes et bons des produits à durée courte (moins de 3 mois)', '6 mois', 'Boîte ou photos classées par date'], x.tech.has('coquillages') && ['Étiquettes sanitaires des coquillages', '60 jours', 'Fiche « coquillages »'], x.tech.has('poissoncru') && ['Attestations de congélation ou d’élevage du poisson', '6 mois au moins', 'Fiche « poisson cru »'], ['Relevés de température, réception, nettoyage', '3 ans conseillés', 'Ce classeur'], ['Résultats d’analyses', '3 ans', 'Ce classeur'], x.mode.has('pros') && ['Bons de livraison à nos clients professionnels', '5 ans', 'Classeur « ventes »']].filter(Boolean) });
    d.text('Durées recommandées par l’administration (' + srcC('it528') + ') ; 3 ans pour les analyses.', { size: 8.5, color: MUT });
    const f = (s.fourn || []).filter(p => p && p.nom); if (f.length) { d.h2('Nos fournisseurs'); d.table({ size: 9, zebra: true, cols: [{ w: .34, label: 'Fournisseur', bold: true }, { w: .38, label: 'Produits' }, { w: .28, label: 'Téléphone' }], rows: f.map(p => [p.nom, nz(p.prod, ''), nz(p.tel, '')]) }); }
    d.list(['Garder l’étiquette d’origine jusqu’à la dernière portion, ou la photographier.', 'Écrire la date de fabrication sur chaque préparation maison.']);

    d.sec('Produit non conforme, retrait et rappel');
    d.h3('Un produit douteux chez nous'); d.list(['Isoler le produit dans un bac marqué « ne pas utiliser ».', 'Décider : retour au fournisseur, cuisson immédiate ou destruction.', 'Remplir la fiche de non-conformité et chercher la cause.'], { ordered: true });
    d.h3('Un fournisseur ou les autorités nous préviennent d’un rappel'); d.list(['Retrouver le lot : bon de livraison, étiquette, réserve, congélateur.', 'Retirer aussitôt le produit et les plats qui en contiennent.', 'Prévenir la DDPP si un produit dangereux a déjà été vendu, et informer les clients par une affichette.', 'Si le produit porte notre nom : déclarer le rappel sur rappel.conso.gouv.fr. C’est obligatoire depuis le 1er avril 2021.', 'Garder la preuve de la destruction ou du retour.'], { ordered: true });
    d.bloc(() => d.table({ size: 9.5, grid: true, cols: [{ w: .42, bold: true }, { w: .58 }], plain: true, rows: [['DDPP de notre département', nz(s.telDdpp, '')], ['Agence régionale de santé, numéro d’alerte', nz(s.telArs, '')], ['Notre assureur', nz(s.telAssur, '')]].map(r => [r[0], r[1] || { text: 'à noter ici : ', color: MUT }]) }));

    d.bloc(() => { d.sec('Un client signale qu’il a été malade');
    d.text('Deux personnes malades après un même repas suffisent à parler de toxi-infection alimentaire collective. On prévient sans attendre, même sans certitude.', { after: 6 });
    d.list(['Écouter, noter : nom, téléphone, date et heure du repas, plats, symptômes, heure du début. Conseiller de voir un médecin.', 'Dès deux malades : appeler l’agence régionale de santé et la DDPP, sans délai.', 'Ne plus servir les plats suspects. Garder les restes au froid, fermés et étiquetés : on ne les jette pas et on ne les fait pas analyser sans l’accord de la DDPP.', 'Réunir les menus des derniers jours, les bons de livraison, les relevés de température et les fiches de refroidissement.', 'Prévenir l’assureur.'], { ordered: true });
    d.text('Source : ' + D.SRC.it55.t + '.', { size: 8.5, color: MUT }); }, 200);

    const signer = seule => d.bloc(() => { d.sec('Engagement et signatures');
    d.text(`Je soussigné(e), ${nz(s.resp, '..............................................')}, responsable de ce plan, m’engage à l’appliquer, à le faire connaître à l’équipe et à le tenir à jour.`, { after: 10 });
    d.signatures([{ title: 'Le responsable du plan', sub: 'Date et signature' }, { title: 'L’exploitant, si c’est une autre personne', sub: 'Date et signature' }], seule ? 88 : 62);
    d.h3('Suivi des mises à jour'); d.table({ size: 9, grid: true, cols: [{ w: .2, label: 'Date' }, { w: .55, label: 'Ce qui a changé' }, { w: .25, label: 'Signature' }], minH: 21, rows: [[dfr(s.date), 'Première version de ce document', '']].concat(Array.from({ length: Math.max(3, seule && d.m.b > 0 ? Math.min(17, Math.floor((d.bottom - d.y - 50) / 21)) : 3) - (seule ? 0 : 1) }, () => ['', '', ''])) }); }), avant = d.haut(() => signer(false)) - 12 <= d.bottom - d.y; if (avant) signer(false);
    const ids = new Set(['r852', 'r178', 'a2009', 'a2013', 'vm', 'gbph', 'it528', 'it756', 'it55', 'dix', 'sal', 'entame', 'spAll', 'rappel', 'bio']); x.etapes.forEach(e => x.limites(e).forEach(l => ids.add(l.src))); D.DUREES.forEach(r => r.si(x) && ids.add(r.src)); if (x.animal || x.mode.has('pros')) ids.add('spAgr'); ids.add('it185'); if (x.orig) ids.add('orig'); if (x.zones.has('camion')) ids.add('truck');
    const KS = Object.keys(D.SRC).filter(k => ids.has(k) && D.SRC[k].u); d.room(240);
    d.sec('Textes et sources');
    d.callout('Ce que ce document est, et n’est pas', 'Une aide à la rédaction, construite avec les réponses de l’exploitant. Elle ne remplace ni la visite des lieux, ni l’avis de la DDPP, ni une étude de laboratoire quand elle est nécessaire. Le responsable vérifie chaque page, corrige ce qui ne correspond pas à la réalité, puis signe.');
    d.text(`Textes et guides consultés, vérifiés le ${D.VERIF}. Les adresses sont cliquables dans le PDF.`, { after: 8 });
    const lg = KS.reduce((a, k) => a + d.measure(D.SRC[k].t, d.W - 12, { size: 9.5 }) + 8.2, 0), pas = lg + KS.length * .6 <= d.bottom - d.y ? Math.min(6, (d.bottom - d.y - lg) / KS.length) : 5; KS.forEach(k => { const r = D.SRC[k], h = d.measure(r.t, d.W - 12, { size: 9.5 }) + 10; d.ensure(h); const y = d.y; d.circle(d.m.l + 3, y + 7, 1.7, { fill: RED }); const hh = d.block(r.t, d.m.l + 12, y, d.W - 12, { size: 9.5 }); const u = d.cut(r.u.replace(/^https:\/\//, ''), d.W - 14, 8); d.str(u, d.m.l + 12, y + hh + 8, { size: 8, color: MUT }); d.link(d.m.l, y, d.W, hh + 11, r.u); d.y = y + hh + 8.2 + pas; });
    if (!avant) signer(true);
  }

  function sommaire(d, s) {
    d.addPage(); d.text('Sommaire', { size: 20, bold: true, after: 4 }); d.perf(d.y); d.y += 20; d.tocAt = { p: d.p, y: d.y };
    d.y = d.bottom - 92; d.rect(d.m.l, d.y, d.W, 88, { fill: SOFT, radius: 4 }); const x = d.m.l + 14, y = d.y; d.str('Comment lire ce document', x, y + 19, { size: 11, bold: true });
    d.str('Obligation', x, y + 38, { size: 9.5, bold: true, color: RED }); d.str('Un texte l’impose à notre activité.', x + 66, y + 38, { size: 9.5 }); d.str('Repère', x, y + 54, { size: 9.5, bold: true, color: MUT }); d.str('Conseil d’un guide, d’une agence publique ou du métier. On peut faire autrement si on le justifie.', x + 66, y + 54, { size: 9.5 }); d.str('Les fiches du carnet se photocopient. Une fois remplies, elles rejoignent ce classeur.', x, y + 73, { size: 9.5, color: MUT });
  }

  /* document complet */
  /* réponses effacées ou absentes : on reprend celles du métier plutôt que de laisser un tableau vide */
  D.complete = s => { const m = D.M[s.metier] || D.M.restaurant, o = Object.assign(D.vide(), s, { metier: m.id }); [['prod', 'prod'], ['froids', 'froids'], ['zones', 'zones'], ['modes', 'mode']].forEach(([a, b]) => { if (!(o[a] || []).length) o[a] = m[b]; }); if (!(o.tech || []).length && !(o.carte || []).length) o.tech = m.tech; return o; };
  D.document = (s, mark) => {
    s = D.complete(s); const x = D.contexte(s), d = D.nouveau(s, mark); cover(d, s, x); sommaire(d, s); d.addPage();
    essentiel(d, s, x); etablissement(d, s, x); pratiques(d, s, x); haccp(d, s, x); suivi(d, s, x); D.carnet(d, s, x); return d;
  };
})(typeof window !== 'undefined' ? window : globalThis);
