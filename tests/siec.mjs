// Dwoje graczy przez prawdziwy przekaźnik: finał części pierwszej, porwanie, ślad, głosowanie, zwykła runda, latarnie.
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
  await G('G.sn=1e9;G.sp=[0,1,2];G.od={0:1,1:1,2:0}'); await h.until('DBG.G.tul>0'); await G('DBG.me.x=G.b[0]+1.5;DBG.me.z=G.b[1]');
  spr('finał z przytuleniem', await h.until(`DBG.G.ph==='over'&&DBG.G.ok===1`));
  spr('po finale porwanie', await h.until(`DBG.G.ph==='draw'&&DBG.G.seed>=1e9`, 60)); await sleep(1500);
  for (const x of X) await x.ev(`document.getElementById('kpom').click()`);
  spr('scenki pominięte zgodnie', await h.until(`DBG.G.ph==='hide'`, 8));
  await G('G.left=100'); await faza('seek'); await G('G.sn=1e9'); await sleep(800);
  await o.ev(`{const q=DBG.okr[1];DBG.me.x=q.x;DBG.me.z=q.z;DBG.me.y=0}1`);
  await o.until('DBG.pisz===1', 15); await o.ev(`DBG.odp(1,2)`);
  spr('gość bada ślad', await h.until('DBG.G.sp.includes(1)', 15));
  await G('G.sp=[0,1,2];G.od={0:1,1:1,2:0}');
  for (const x of X) spr('okno głosowania', await x.until(`!document.getElementById('sad').hidden`));
  const kto = await h.ev('DBG.G.kto');
  await h.ev(`document.querySelectorAll('#sadl button')[${kto}].click()`); await sleep(1200);
  spr('gość widzi głos', await o.ev(`document.querySelectorAll('#sadl i')[${kto}].textContent!==''`));
  await o.ev(`document.querySelectorAll('#sadl button')[${(kto + 3) % 8}].click()`); await faza('over'); await sleep(1500);
  for (const x of X) spr('zagadka zapisana', await x.ev('DBG.zag') === 1 << kto);
  await G('G.left=100'); await faza('draw');
  spr('potem zwykła runda', await h.ev('DBG.G.seed<1e9'));
  // zwykła runda: gość wpisuje odpowiedź i kod, gospodarz ucieka, oboje mają tę samą wagę
  await G('G.left=100'); await faza('hide'); await G('G.left=100'); await faza('seek'); await G('G.sn=1e9'); await sleep(800);
  await o.ev(`{const q=DBG.okr[0];DBG.me.x=q.x+1;DBG.me.z=q.z;DBG.me.y=0}1`); await o.until('DBG.pisz===0', 15);
  await o.wpisz(await o.ev(`{const q=DBG.pytania(DBG.best)[0];q[1]==='t'?'tak':q[1]==='n'?'nie':'pomogę'}`));
  spr('odpowiedź gościa przechyla wagę u obojga', await h.until('DBG.G.sp.includes(0)&&DBG.G.od[0]===1', 15) && await o.until('DBG.best.od[0]===1&&DBG.waga(DBG.best)===60', 10));
  await G('G.sp=[0,1,2]'); await h.until('DBG.G.ok===1&&!(DBG.G.kin>0)', 40); await sleep(1500);
  await o.ev(`{const q=DBG.drzwi[0];DBG.me.x=q.x+2.4;DBG.me.z=q.z;DBG.me.y=0}1`); await o.until('DBG.pisz===9', 20);
  await o.wpisz('000'); await sleep(900); spr('zły kod nie otwiera', !(await h.ev('DBG.G.dr>0')));
  await o.wpisz(await o.ev('DBG.kod(DBG.best.seed).num')); spr('kod gościa otwiera drzwi', await h.until('DBG.G.dr>0', 15));
  // część trzecia: Ala i Olek znają już wszystkie zagadki
  for (const x of X) { await x.ev(`localStorage.setItem('chowany-zagadki','255')`); await x.c('Page.reload'); await sleep(3000); }
  await sleep(4000);
  for (const x of X) await x.ev(`DBG.ren.render=()=>{};document.querySelector('#jf button').click()`);
  await sleep(4000);
  const s2 = await X[0].ev('!!DBG.G'), h2 = s2 ? X[0] : X[1], o2 = s2 ? X[1] : X[0], f2 = p => h2.until(`DBG.G?.ph==='${p}'`, 60), G2 = e => h2.ev(`{const G=DBG.G;${e}}1`);
  if (await h2.ev('DBG.G.seed<2e9')) { await G2(`G.ph='over';G.left=100`); await f2('draw'); }
  spr('po ośmiu zagadkach latarnie', await h2.ev('DBG.G.seed>=2e9'));
  await G2('G.left=100'); await f2('hide'); await G2('G.left=100'); await f2('seek'); await G2('G.sn=1e9'); await sleep(800);
  spr('gość ma tę samą rundę', await o2.until('DBG.okr.length===8&&DBG.best.ph==="seek"', 20), await o2.ev('JSON.stringify([DBG.okr.length,DBG.best?.seed,DBG.best?.ph,DBG.best?.q])') + ' ' + await h2.ev('JSON.stringify([DBG.G?.seed,DBG.G?.ph,DBG.G?.q])'));
  await o2.ev(`{const q=DBG.okr[4];DBG.me.x=q.x+1;DBG.me.z=q.z;DBG.me.y=0}1`);
  await o2.until('DBG.pisz===4', 15); await sleep(500); spr('sędzia nie pozwala złapać piszącego', await h2.ev(`DBG.G.tg===null`)); await o2.wpisz('nie, bo każdy się czegoś boi');
  spr('gość zapala latarnię', await h2.until('DBG.G.sp.includes(4)&&DBG.G.lat===16&&DBG.G.lo[4]===2', 30));
  await G2('G.sp=[0,1,2,3,4,5,6,7];G.od={0:1,1:1,2:1,3:1,4:2}'); await h2.until('DBG.G.tul>0'); await sleep(600);
  await o2.ev(`{const g=DBG.best;DBG.me.x=g.b[0]+1.5;DBG.me.z=g.b[1]}1`);
  spr('gość kończy opowieść', await h2.until(`DBG.G.ph==='over'&&DBG.G.wy===8`)); await sleep(1500);
  for (const x of X) spr('finał zapisany, peleryna w szafie', await x.ev(`localStorage.getItem('chowany-final')==='1'&&JSON.parse(localStorage.getItem('chowany-sklep')).k.includes('2.9')`));
  await G2('G.left=100'); await f2('draw'); spr('po finale zwykła runda albo zagadka', await h2.ev('DBG.G.seed<2e9'));
  for (const x of X) spr('brak błędów w przeglądarce', !x.errs.length, x.errs.join('; '));
} finally { for (const x of X) await x.close(); srv.close(); }
koniec();
