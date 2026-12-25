// Jeden gracz przechodzi śledztwo „kim jest Cień?”. Zrzuty trafiają do tests/zrzuty/.
import fs from 'node:fs';
import path from 'node:path';
import {open, serwer, sleep, spr, koniec, ROOT} from './lib.mjs';
const kat = path.join(ROOT, 'tests/zrzuty'); fs.mkdirSync(kat, {recursive: true});
const srv = await serwer(), b = await open(srv.url + '#Ala');
const G = e => b.ev(`(()=>{const D=DBG,G=D.G,me=D.me;${e};return 1})()`), S = n => b.shot(path.join(kat, n + '.png'));
const faza = p => b.until(`DBG.G?.ph==='${p}'`), glos = i => b.ev(`document.querySelectorAll('#sadl button')[${i}].click()`);
try {
  await b.until('!!window.DBG');
  await b.ev(`localStorage.setItem('chowany-opowiesc','6')`); await b.c('Page.reload'); await sleep(3000);
  await b.ev(`document.querySelector('#jf button').click()`);
  spr('po 6/6 zaczyna się śledztwo', await b.until(`DBG.G?.ph==='draw'&&DBG.G.seed>=1e9`));
  for (const [i, l] of [24000, 15800, 10500, 2600].entries()) { await G(`G.left=${l + 900}`); await sleep(900); await S('scenka-' + (i + 1)); }
  await G('G.left=50'); spr('chowanie', await faza('hide')); await sleep(800); await S('strych');
  await G('G.left=50'); await faza('seek');
  for (let i = 0; i < 3; i++) {
    await G(`G.sn=1e9;const q=D.okr[${i}];me.x=q.x+1;me.z=q.z;me.y=0`); await b.until('DBG.pisz===' + i, 10); if (!i) await S('zagadka-cienia');
    await b.wpisz(await b.ev(`(()=>{const q=DBG.pytania(DBG.G)[${i}];return q[1]==='t'?'tak, bo tak trzeba':q[1]==='n'?'nie, bo to niemiłe':'pomogę'})()`));
    spr('ślad ' + (i + 1), await b.until(`DBG.G.sp.includes(${i})`));
  }
  spr('głosowanie', await b.until(`!document.getElementById('sad').hidden`));
  for (const [n, w, h] of [['komputer', 1000, 620], ['telefon', 375, 667], ['telefon-poziomo', 740, 360]]) { await b.size(w, h); await sleep(600); await S('glosowanie-' + n); }
  await b.size(1000, 620);
  const kto = await b.ev('DBG.G.kto');
  await b.wpisz('słoń', 'sadi'); await sleep(400); spr('nieznany podejrzany', (await b.text('sadp')).includes('Nie ma takiego'));
  await glos((kto + 1) % 8); await faza('over'); await sleep(2500); await S('zla-odpowiedz');
  spr('zła odpowiedź', (await b.text('kt')).includes('uciekł'));
  await G('G.left=50'); await faza('draw');
  spr('druga próba z tym samym sprawcą', await b.ev('DBG.sprOf(DBG.G.seed)') === kto);
  await G('G.left=50'); await faza('hide'); await G('G.left=50'); await faza('seek');
  await G('G.sp=[0,1,2];G.od={0:-1,1:-1,2:0};G.el=5000'); await b.until(`!document.getElementById('sad').hidden`);
  await glos(kto); await faza('over'); await sleep(2500); await S('obrazony');
  spr('złe odpowiedzi obrażają Cień', (await b.text('kt')).includes('obraził') && await b.ev('DBG.zag') === 0);
  await G('G.left=50'); await faza('draw'); await G('G.left=50'); await faza('hide'); await G('G.left=50'); await faza('seek');
  await G('G.sp=[0,1,2];G.od={0:1,1:1,2:0};G.el=5000'); await b.until(`!document.getElementById('sad').hidden`);
  await b.wpisz(await b.ev(`['kalendarz','perfumy','mgiełka','kubek','piernik','kostka','krem','gumka'][${kto}]`), 'sadi'); await faza('over'); await sleep(5000); await S('dobra-odpowiedz');
  spr('dobra odpowiedź', (await b.text('kt')).includes('rozwiązana'));
  spr('zagadka zapisana', await b.ev(`+localStorage.getItem('chowany-zagadki')`) === 1 << kto);
  spr('brak błędów w przeglądarce', !b.errs.length, b.errs.join('; '));
} finally { await b.close(); srv.close(); }
koniec();
