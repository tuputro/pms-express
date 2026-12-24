/* bornes.js — saisie des appareils froids et chauds, avec afficheur qui calcule la limite. Partagé par le questionnaire et l'outil gratuit. */
(function () {
  'use strict';
  const { h, $, $$, calm } = K, D = window.PMS;
  /* bornes(el, lire(), ecrire(liste), {produits()}) */
  K.bornes = (el, lire, ecrire, o = {}) => {
    const ident = 'b' + Math.random().toString(36).slice(2, 6); let n0 = 0;
    const choix = f => D.PRODUITS.filter(p => p.max != null && (f.type === 'congel' ? p.max < -10 : p.max > -10)).filter(p => !o.produits || o.produits().includes(p.id) || (f.contenu || []).includes(p.id));
    const maj = (box, f) => { const c = D.cible(f), out = $('output', box), t = D.T(c.min ? '+63 °C' : (c.max > 0 ? '+' : '') + c.max + ' °C'); if (out.textContent !== t) { out.textContent = t; if (!calm) { out.classList.remove('bip'); void out.offsetWidth; out.classList.add('bip'); } } $('.pq', box).textContent = c.min ? 'au moins' : 'au plus'; };
    const dessine = foc => {
      const l = lire(); el.replaceChildren(h('div.bornes', l.map((f, i) => {
        const id = ident + (n0++), box = h('fieldset.borne', h('legend', f.nom || `Appareil ${i + 1}`)), garde = () => { ecrire(l); maj(box, f); };
        const nom = h('input', { id: id + 'n', type: 'text', maxlength: 60, autocomplete: 'off', placeholder: 'Frigo du passe', oninput: e => { f.nom = e.target.value; $('legend', box).textContent = f.nom || `Appareil ${i + 1}`; garde(); } }); nom.value = f.nom || '';
        const type = h('select', { id: id + 't', onchange: e => { f.type = e.target.value; f.contenu = f.type === 'congel' ? ['surgeles'] : f.type === 'chaud' ? [] : (f.contenu || []).filter(p => D.P[p].max > -10); dedans(); garde(); } }, D.FROIDS.map(t => h('option', { value: t.v }, t.label))); type.value = f.type;
        const zone = h('div.large'), dedans = () => { if (f.type === 'chaud') { zone.replaceChildren(h('p.k-help', { style: 'margin:0' }, 'Rien à cocher : tout ce qui est servi chaud reste au-dessus de 63 °C.')); return; } zone.replaceChildren(h('p.k-label', { id: id + 'c' }, 'Ce qu’il contient'), h('div.k-opts.chips', { role: 'group', 'aria-labelledby': id + 'c' }, choix(f).map((p, k) => { const c = h('input', { type: 'checkbox', id: id + 'p' + k, onchange: e => { const s = new Set(f.contenu || []); e.target.checked ? s.add(p.id) : s.delete(p.id); f.contenu = [...s]; garde(); } }); c.checked = (f.contenu || []).includes(p.id); return h('label.k-opt', { for: id + 'p' + k }, c, h('span.k-opt-t', h('b', p.label)), h('i.k-tick', { 'aria-hidden': 'true' })); }))); };
        box.append(h('div.deux', h('div', h('label.k-label', { for: id + 'n' }, 'Nom'), nom), h('div', h('label.k-label', { for: id + 't' }, 'Type'), type)), h('div.afficheur', h('output', { for: id + 't' }, ''), h('span.pq', '')), zone, h('button.k-del', { type: 'button', 'aria-label': `Supprimer ${f.nom || 'cet appareil'}`, onclick: () => { l.splice(i, 1); ecrire(l); dessine(); } }, 'Supprimer')); dedans(); maj(box, f); return box; })),
        h('button.k-add', { type: 'button', style: 'margin-top:1rem', hidden: l.length >= 18, onclick: () => { l.push({ nom: '', type: 'frigo', contenu: [] }); ecrire(l); dessine(true); } }, '+ Ajouter un appareil'));
      if (foc) { const b = $$('.borne', el).pop(); $('input', b).focus(); if (!calm) b.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
    }; dessine(); return { dessine };
  };
})();
