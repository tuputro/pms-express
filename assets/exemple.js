/* exemple.js — feuilleter le document d'exemple */
(function () {
  'use strict';
  const { $, $$, h } = K, D = window.PMS, make = m => { const s = D.EXEMPLE(); s.date = K.today(); return D.document(s, m); };
  const el = $('#lecteur'), pv = K.preview({ el, make: () => make('EXEMPLE') }), d = pv.doc, ch = $('#chapitres'), page = () => (parseInt($('.k-pg', el).textContent.replace(/\D*(\d+).*/, '$1')) || 1) - 1;
  const L = d.outline.filter(o => o.lvl === 1), bt = [h('button', { type: 'button', onclick: () => va(0) }, 'Couverture'), h('button', { type: 'button', onclick: () => va(1) }, 'Sommaire')].concat(L.map(o => h('button', { type: 'button', onclick: () => va(o.page) }, o.s.replace(/^\d+\. /, '')))), P = [0, 1].concat(L.map(o => o.page));
  ch.replaceChildren(...bt.map(b => h('li', b))); const ici = () => { const p = page(); let k = 0; P.forEach((v, i) => { if (v <= p) k = i; }); bt.forEach((b, i) => i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); };
  const va = p => { pv.goto(p); ici(); if (el.getBoundingClientRect().top < 0 || innerWidth < 900) el.scrollIntoView({ behavior: K.calm ? 'auto' : 'smooth', block: 'start' }); }; $('.k-pager', el).addEventListener('click', ici); $('.k-sheet', el).addEventListener('pointerup', () => setTimeout(ici, 20)); ici();
  addEventListener('keydown', e => { if (e.target.closest('input,select,textarea,dialog,[role=group],ol')) return; if (e.key === 'ArrowRight') { $$('.k-pager button', el)[1].click(); } if (e.key === 'ArrowLeft') { $$('.k-pager button', el)[0].click(); } });
  const b = $('#specimen'); b.addEventListener('click', async () => { b.disabled = true; b.textContent = 'Préparation…'; await new Promise(r => setTimeout(r, 40)); if (await K.download(await make('EXEMPLE').blob(), 'exemple-plan-de-maitrise-sanitaire.pdf')) K.toast('Spécimen téléchargé'); b.disabled = false; b.textContent = 'Télécharger le spécimen'; });
})();
