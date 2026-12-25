// Dwoje graczy na opublikowanej stronie, w osobnym pokoju. Chodzą prawdziwymi klawiszami.
import {open, sleep, spr, koniec} from './lib.mjs';
const [adres, sek = '120', postep = ''] = process.argv.slice(2);
if (!adres) { console.log('Użycie: node tests/zywo.mjs <adres> [sekundy] [postęp opowieści 0-6]'); process.exit(2); }
const u = adres + '?pokoj=test-' + Math.random().toString(36).slice(2, 10), X = [];
try {
  for (const n of ['Ala', 'Olek']) X.push(await open(u + '#' + n, 300, 260));
  await sleep(6000);
  if (postep) { await X[0].ev(`localStorage.setItem('chowany-opowiesc','${+postep}')`); await X[0].c('Page.reload'); await sleep(6000); }
  for (const x of X) await x.ev(`document.querySelector('#jf button').click()`);
  const key = (x, type, k) => x.c('Input.dispatchKeyEvent', {type, key: k, code: 'Key' + k.toUpperCase(), ...(type === 'keyDown' ? {text: k} : {})});
  let last = '', zmian = 0, razem = false;
  for (const t = Date.now(); Date.now() - t < sek * 1000; await sleep(300)) {
    for (const x of X) {
      await key(x, 'keyDown', 'w');
      if (Math.random() < .35) await key(x, 'keyDown', Math.random() < .5 ? 'a' : 'd'); else { await key(x, 'keyUp', 'a'); await key(x, 'keyUp', 'd'); }
    }
    const s = await Promise.all(X.map(x => x.text('msg'))), k = s.join().replace(/\d+/g, '');
    razem ||= (await X[0].text('list')).includes('Olek') && (await X[1].text('list')).includes('Ala');
    if (k !== last) { last = k; zmian++; console.log(Math.round((Date.now() - t) / 1000) + ' s', '\n  Ala: ' + s[0], '\n  Olek: ' + s[1]); }
  }
  spr('gracze widzą się nawzajem', razem);
  spr('runda się toczy', zmian > 1);
  for (const x of X) spr('brak błędów w przeglądarce', !x.errs.length, x.errs.join('; '));
} finally { for (const x of X) await x.close(); }
koniec();
