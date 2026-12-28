// node tools/build.mjs — assemble les pages .html à la racine à partir de tools/pages.mjs, guides.mjs et scenes.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(R);
const c = { console, TextEncoder }; c.window = c; vm.createContext(c); for (const f of ['config.js', 'kit/pdf.js', 'assets/icones.js', 'assets/data.js', 'assets/doc.js', 'assets/fiches.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), c, { filename: f });
const D = c.PMS; D.OFFRES = c.CONFIG.offres;
const s = (k, t) => `<a href="${D.SRC[k].u}">${t}</a>`;
const nb = h => h.replace(/>[^<]+/g, t => t.replace(/ ([:;!?»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/(\d) (\d{3})\b/g, '$1\u00a0$2').replace(/(\d) (°C|heures?|jours?|minutes?|mois|ans|kg|km|cm|m3|ml|litres?|pages?|euros?|000)\b/g, '$1\u00a0$2')).replace(/(\d)\.(\d)00(?=r?em|s\b|deg|vw|dvh|px)/g, '$1.$2');
const guides = (await import('./guides.mjs')).default(s);
const n = D.METIERS.map(m => { const x = D.applique(D.vide(), m.id); x.date = '2026-12-24'; return D.document(x).finish().pages.length; }), pagesPdf = [Math.min(...n), Math.max(...n)];
const c0 = D.applique(D.vide(), 'brasserie'); c0.resp = 'Vous'; const couverture = D.document(c0).svg(0).replace(/ role="img" aria-label="[^"]*"/, '').replace(/ xml:space="preserve"/g, '');
const pages = (await import('./pages.mjs')).default({ D, ICO: c.ICO, s, guides, pagesPdf, couverture });
const nav = [['exemple.html', 'Exemple'], ['outils.html', 'Outils gratuits'], ['guides.html', 'Guides'], ['index.html#prix', 'Prix'], ['aide.html', 'Aide']];
const esc = x => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const p of pages) p.h = p.h.replace(/<div class="scroll">/g, '<div class="scroll" tabindex="0" role="region" aria-label="Tableau, défile sur le côté si besoin">').replace(/<h([123])([^>]*)>([^<]*)<\/h\1>/g, (_, n, a, t) => /data-split/.test(a) ? _ : `<h${n}${a}>${t.replace(/(\S+-(?:ils?|vous|t-il))(?=[\s?])/g, '<span class="nw">$1</span>')}</h${n}>`);
const page = p => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.t)}</title>
<meta name="description" content="${esc(p.d)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#C5CBCE">
<meta property="og:type" content="${p.og || 'website'}"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="PMS Express">
<meta property="og:title" content="${esc(p.t)}"><meta property="og:description" content="${esc(p.d)}">
<meta property="og:image" content="assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="PMS Express, plan de maîtrise sanitaire en ligne"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/anybody.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="assets/fonts/atkinson.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts/fonts.css"><script src="kit/avant.js"></script><link rel="stylesheet" href="kit/kit.css"><link rel="stylesheet" href="assets/site.css">
${(p.ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body${p.prive ? ' data-prive' : ''}>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="rail" data-header><div class="dans"><a class="enseigne" href="index.html">PMS Express</a><button type="button" class="menu" data-menu aria-expanded="false" aria-controls="nav"><i aria-hidden="true"></i>Menu</button><nav id="nav" data-nav aria-label="Navigation principale"><ul>${nav.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}${p.nu ? '' : '<li><a class="k-btn" href="creer.html">Créer mon PMS</a></li>'}</ul></nav></div></header>
<main id="contenu">${nb(p.h)}</main>
<footer class="pied"><div class="dans"><div><h2>PMS Express</h2><p>Le plan de maîtrise sanitaire des restaurants et des métiers de bouche, rédigé d’après vos réponses.</p></div><div><h2>Le service</h2><ul><li><a href="creer.html">Créer mon PMS</a></li><li><a href="exemple.html">Exemple complet</a></li><li><a href="index.html#prix">Prix</a></li><li><a href="retrouver.html">Retrouver mon document</a></li></ul></div><div><h2>Gratuit</h2><ul><li><a href="test-controle.html">Test avant contrôle</a></li><li><a href="fiche-temperatures.html">Fiche de températures</a></li><li><a href="refroidissement.html">Refroidissement</a></li><li><a href="agrement.html">Agrément ou déclaration</a></li><li><a href="guides.html">Guides</a></li></ul></div><div><h2>Informations</h2><ul><li><a href="aide.html">Aide</a></li><li><a href="cgv.html">Conditions de vente</a></li><li><a href="confidentialite.html">Confidentialité</a></li><li><a href="mentions-legales.html">Mentions légales</a></li></ul></div><p class="pied-bas">Service privé d’aide à la rédaction, sans lien avec l’administration. Vous vérifiez et signez votre document. Textes relus le ${D.VERIF}.</p></div></footer>
<script src="config.js"></script>${(p.js || []).filter(j => /pdf/.test(j)).map(j => `<script src="${j}"></script>`).join('')}<script src="kit/kit.js"></script><script src="assets/site.js"></script>${(p.js || []).filter(j => !/pdf/.test(j)).map(j => `<script src="${j}"></script>`).join('')}
</body>
</html>
`;
for (const p of pages) fs.writeFileSync(p.f, page(p));
fs.writeFileSync('robots.txt', 'User-agent: *\nDisallow: /\n');
console.log(pages.length, 'pages ; PDF de', pagesPdf.join(' à '), 'pages');
