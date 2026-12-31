// Wpisuje do gier tytuł, opis i obrazek z kafelków strony, żeby ładnie wyglądały w wyszukiwarce i po wysłaniu linku.
// Uruchom po każdej podmianie pliku gry: node gratki/naglowki.mjs
import {readFileSync as cz, writeFileSync as pi} from 'node:fs';
const A = 'https://peper0.github.io/chowany-na-polce/', D = new URL('../', import.meta.url), s = cz(new URL('gratki/index.html', D), 'utf8');
const L = [A + 'gratki/'];
for (const [, g, img, href, t, o] of s.matchAll(/data-g="([^"]+)"><img src="([^"]+)"[\s\S]*?<a href="([^"]+)">([^<]+)<\/a><\/h2><p>([^<]+)<\/p>/g)) {
  const url = new URL(href, A + 'gratki/').href;
  L.push(url);
  const f = new URL(url.slice(A.length) + 'index.html', D);
  const b = `<!--gratki--><meta name="description" content="${o} Darmowa gra w przeglądarce."><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${t}"><meta property="og:description" content="${o}"><meta property="og:url" content="${url}"><meta property="og:image" content="${A}gratki/${img}"><meta name="twitter:card" content="summary_large_image"><!--/gratki-->`;
  let h = cz(f, 'utf8').replace(/<!--gratki-->[\s\S]*?<!--\/gratki-->/, '').replace('<meta name="robots" content="noindex">', '');
  if (!h.includes('<title>')) throw Error(g);
  pi(f, h.replace(/<\/title>/, () => '</title>' + b)); console.log('ok', g);
}
// mapa strony dla wyszukiwarek
pi(new URL('sitemap.xml', D), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + L.map(u => `<url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>\n');
