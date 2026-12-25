// Dwoje graczy przez prawdziwy przekaźnik: finał części pierwszej, porwanie, ślad, głosowanie, zwykła runda.
import {open, serwer, sleep, spr, koniec} from './lib.mjs';
const srv = await serwer({solo: false}), u = srv.url + '?pokoj=test-' + Math.random().toString(36).slice(2, 10), X = [];
try {
  for (const n of ['Ala', 'Olek']) X.push(await open(u + '#' + n, 400, 400));
  for (const x of X) { await x.until('!!window.DBG'); await x.ev(`localStorage.setItem('chowany-opowiesc','5')`); await x.c('Page.reload'); }
  await sleep(6000);
  for (const x of X) await x.ev(`DBG.ren.render=()=>{};document.querySelector('#jf button').click()`);
  await sleep(4000);
  const s = await Promise.all(X.map(x => x.ev('!!DBG.G')));
  spr('jest dokładnie jeden sędzia', s[0] !== s[1], s.join());
  const h = s[0] ? X[0] : X[1], o = h === X[0] ? X[1] : X[0], G = e => h.ev(`{const G=DBG.G;${e}}1`), faza = p => h.until(`DBG.G.ph==='${p}'`, 60);
  await G('G.left=100'); await faza('hide'); await G('G.left=100'); await faza('seek');
  await G('G.sn=1e9;G.sp=[0,1,2]'); await h.until('DBG.G.tul>0'); await G('DBG.me.x=G.b[0]+1.5;DBG.me.z=G.b[1]');
  spr('finał z przytuleniem', await h.until(`DBG.G.ph==='over'&&DBG.G.ok===1`));
  spr('po finale porwanie', await h.until(`DBG.G.ph==='draw'&&DBG.G.seed>=1e9`, 60)); await sleep(1500);
  for (const x of X) await x.ev(`document.getElementById('kpom').click()`);
  spr('scenki pominięte zgodnie', await h.until(`DBG.G.ph==='hide'`, 8));
  await G('G.left=100'); await faza('seek'); await G('G.sn=1e9'); await sleep(800);
  await o.ev(`{const q=DBG.okr[1];DBG.me.x=q.x;DBG.me.z=q.z;DBG.me.y=0}1`);
  spr('gość bada ślad', await h.until('DBG.G.sp.includes(1)', 15));
  await G('G.sp=[0,1,2]');
  for (const x of X) spr('okno głosowania', await x.until(`!document.getElementById('sad').hidden`));
  const kto = await h.ev('DBG.G.kto');
  await h.ev(`document.querySelectorAll('#sadl button')[${kto}].click()`); await sleep(1200);
  spr('gość widzi głos', await o.ev(`document.querySelectorAll('#sadl i')[${kto}].textContent!==''`));
  await o.ev(`document.querySelectorAll('#sadl button')[${(kto + 3) % 8}].click()`); await faza('over'); await sleep(1500);
  for (const x of X) spr('zagadka zapisana', await x.ev('DBG.zag') === 1 << kto);
  await G('G.left=100'); await faza('draw');
  spr('potem zwykła runda', await h.ev('DBG.G.seed<1e9'));
  for (const x of X) spr('brak błędów w przeglądarce', !x.errs.length, x.errs.join('; '));
} finally { for (const x of X) await x.close(); srv.close(); }
koniec();
