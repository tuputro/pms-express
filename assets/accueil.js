/* accueil.js — le document qui s'imprime sous le rail, la recette au défilement, les pages accrochées, le quiz */
(function () {
  'use strict';
  const { $, $$, h, calm } = K, D = window.PMS;
  const feuille = $('#feuille'), sel = $('#metier'), hero = $('.hero');
  /* ---------- document vivant ---------- */
  let doc, tour = 0, timer; const cible = d => { const p = re => { const e = d.outline.find(o => re.test(o.s)); return e ? e.page : 0; }; return [0, p(/essentiel/), p(/étape par étape/), p(/points critiques/)]; };
  const montre = n => { const s = h('div.k-sheet.imprime', { html: doc.svg(n) }); const old = feuille.firstChild; feuille.append(s); if (old) setTimeout(() => old.remove(), calm ? 0 : 1300); };
  const compose = () => { const s = D.applique(D.vide(), sel.value); s.date = K.today(); s.resp = 'Vous'; doc = D.document(s); doc.finish(); tour = 0; };
  const suite = () => { clearInterval(timer); if (calm) return; timer = setInterval(() => { if (document.hidden || document.documentElement.classList.contains('fige') || hero.getBoundingClientRect().bottom < 80) return; tour = (tour + 1) % 4; montre(cible(doc)[tour]); }, 4600); };
  /* la couverture est déjà dans la page : le reste attend un moment calme */
  const plusTard = f => 'requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 600);
  plusTard(() => { compose(); if (sel.value !== 'brasserie') montre(0); suite(); }); sel.addEventListener('change', () => { compose(); montre(0); suite(); });
  $('#pause').addEventListener('click', e => { const on = document.documentElement.classList.toggle('fige'); e.currentTarget.setAttribute('aria-label', on ? 'Relancer les animations' : 'Arrêter les animations'); });
  /* ---------- la recette ---------- */
  const rec = $('#recette'), bande = $('#bande'), li = $$('.ticket li', rec), plat = $('.plat', rec), ava = $('#avance'); let etat = -1, tick = 0;
  const place = n => { if (n === etat) return; etat = n; $$('[data-etat]', plat).forEach(g => g.classList.toggle('on', +g.dataset.etat === n)); li.forEach((l, i) => { l.classList.toggle('on', i <= n); l.classList.toggle('ici', i === n); }); if (!calm) { plat.classList.remove('saute'); void plat.getBoundingClientRect(); plat.classList.add('saute'); } };
  const doux = x => x * x * (3 - 2 * x);
  const defile = () => { tick = 0; const q = rec.getBoundingClientRect(), t = q.height - innerHeight; if (q.bottom < -50 || q.top > innerHeight + 50) return; const p = Math.max(0, Math.min(1, -q.top / t)), x = Math.min(5, p * 6), i = Math.floor(x), f = x - i, pos = Math.min(5, i + doux(Math.max(0, Math.min(1, (f - .62) / .38)))); bande.style.transform = `translate3d(${(-pos * 100 / 6).toFixed(3)}%,0,0)`; ava.style.transform = `scaleX(${p})`; place(Math.min(5, Math.round(pos))); };
  if (calm) { bande.style.transform = `translate3d(${-500 / 6}%,0,0)`; place(5); } else { addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(defile); }, { passive: true }); addEventListener('resize', defile); place(0); defile(); }
  /* ---------- pages accrochées ---------- */
  let dx; const exemple = () => { if (!dx) { const ex = D.EXEMPLE(); ex.date = K.today(); dx = D.document(ex); dx.finish(); } return dx; }, num = { couverture: () => 0 }, trouve = re => { const e = exemple().outline.find(o => re.test(o.s)); return e ? e.page : 0; };
  const R = { essentiel: /L’essentiel/, trajet: /étape par étape/, critiques: /Nos points critiques/, nettoyage: /Plan de nettoyage/, 'relevé': /^Fiche .*températures/, mains: /lavage des mains/ };
  const pages = $$('.page'), n = k => num[k] ? 0 : trouve(R[k]) + (k === 'nettoyage' ? 1 : 0);
  const peint = b => { if (b._ok) return; b._ok = 1; const s = $('.k-sheet', b); s.innerHTML = exemple().svg(n(b.dataset.page)); s.firstChild.removeAttribute('role'); s.firstChild.setAttribute('aria-hidden', 'true'); if (dx.pages[n(b.dataset.page)].land) s.style.aspectRatio = '842/595'; };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { peint(e.target); io.unobserve(e.target); } }), { rootMargin: '500px' }); pages.forEach(p => io.observe(p)); } else pages.forEach(peint);
  pages.forEach(b => b.addEventListener('click', () => { const d = K.dialog($('b', b).textContent, h('div.k-zoomed', h('div.k-sheet', { html: exemple().svg(n(b.dataset.page)) }), h('p', 'Exemple fictif : La Table d’Essai n’existe pas.')), [{ label: 'Feuilleter tout le document', do: () => { location.href = 'exemple.html'; } }]); d.classList.add('wide'); }));
  /* ---------- obligation ou conseil ---------- */
  $$('#quiz li').forEach(l => { const r = $('.quiz-r', l), v = l.dataset.v, src = $('span', r); r.textContent = ''; $$('button', l).forEach(b => b.addEventListener('click', () => { const ok = b.dataset.r === v; $$('button', l).forEach(o => { o.disabled = true; o.classList.add(o.dataset.r === v ? 'juste' : 'faux'); }); src.hidden = false; r.append(h('strong', (ok ? 'Exact. ' : 'Eh non. ') + r.dataset.ok + ' '), src); if (!calm) r.animate([{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' }); })); });
})();
