/* site.js — petits comportements communs à toutes les pages */
(function () {
  'use strict';
  const { $, $$, calm } = K;
  /* accordéons : fermeture animée, un seul ouvert à la fois par liste */
  $$('.faq details').forEach(d => {
    const s = $('summary', d), b = $('summary + div', d);
    s.addEventListener('click', e => { if (!d.open || calm || !b.animate) return; e.preventDefault(); const a = b.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 160, easing: 'ease-in' }); a.onfinish = () => { d.open = false; }; });
    d.addEventListener('toggle', () => { if (d.open) $$('details[open]', d.parentElement).forEach(o => { if (o !== d) o.open = false; }); });
  });
  /* bouton d'envoi : état de chargement pendant le changement de page */
  $$('form.choix').forEach(f => f.addEventListener('submit', () => { const b = $('button[type=submit]', f); b.textContent = 'On prépare vos questions…'; b.setAttribute('aria-busy', 'true'); addEventListener('pageshow', () => { b.textContent = 'Commencer mon PMS'; b.removeAttribute('aria-busy'); }, { once: true }); }));
  /* les scènes hors de l'écran ne consomment rien */
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fige', !e.isIntersecting)), { rootMargin: '80px' }); $$('svg.scene').forEach(x => io.observe(x)); }
})();
/* ouvre une copie en écartant ce qui n'a pas la bonne forme (fichier modifié à la main) */
K.ouvrirCopie = async (st, f) => { if (f.size > 2e6) throw new Error('Ce fichier est trop gros pour être une copie de vos réponses.'); await st.importFile(f); const s = st.s, L = ['modes', 'prod', 'tech', 'carte', 'froids', 'eq', 'zones', 'equipe', 'fourn', 'nett', 'jours']; let j = false; L.forEach(k => { if (s[k] != null && !Array.isArray(s[k])) { s[k] = []; j = true; } }); ['carte', 'froids', 'equipe', 'fourn', 'nett'].forEach(k => { if (s[k]) s[k] = s[k].filter(x => x && typeof x === 'object'); }); if (!s.ent || typeof s.ent !== 'object') s.ent = {}; st.touch(); return !j; };
