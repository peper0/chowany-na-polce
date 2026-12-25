// Jeden gracz przechodzi część trzecią. Zrzuty trafiają do tests/zrzuty/.
import fs from 'node:fs';
import path from 'node:path';
import {open, serwer, sleep, spr, koniec, ROOT} from './lib.mjs';
const kat = path.join(ROOT, 'tests/zrzuty'); fs.mkdirSync(kat, {recursive: true});
const srv = await serwer(), b = await open(srv.url + '#Ala');
const G = e => b.ev(`(()=>{const D=DBG,G=D.G,me=D.me;${e};return 1})()`), S = n => b.shot(path.join(kat, 'trzecia-' + n + '.png')), faza = p => b.until(`DBG.G?.ph==='${p}'`);
const doSzukania = async () => { await G('G.left=50'); await faza('hide'); await G('G.left=50'); await faza('seek'); };
const lampa = async (i, zle = false) => { await G(`G.sn=1e9;G.c=[];G.du={};const q=D.okr[${i}];me.x=q.x+1.2;me.z=q.z;me.y=0`); await b.until('DBG.pisz===' + i, 20); if (i === 3) await S('pytanie'); await b.wpisz(await b.ev(`(()=>{const q=DBG.PYT.p[${i}];return ${zle}?q[1]?q[1]==='t'?'nie':'tak':'nic, śmieję się':q[1]==='t'?'tak':q[1]==='n'?'nie':'pomogę'})()`)); const w = await b.until(`DBG.G.sp.includes(${i})`, 20); await b.until('DBG.pisz<0', 10); return w; };
try {
  await b.until('!!window.DBG');
  spr('300 układów ma 8 dostępnych latarni', await b.ev(`(()=>{const D=DBG;for(let i=0;i<300;i++){D.build(2e9+i*7);const f=D.pole(0,0);if(D.okr.length!==8||!D.okr.every(q=>f[D.cell(q.x,q.z)]>=0))return false}return true})()`));
  await b.ev(`localStorage.setItem('chowany-opowiesc','6');localStorage.setItem('chowany-zagadki','255')`); await b.c('Page.reload'); await sleep(3000);
  await b.ev(`document.querySelector('#jf button').click()`);
  spr('po 8 zagadkach zaczyna się część trzecia', await b.until(`DBG.G?.ph==='draw'&&DBG.G.seed>=2e9`));
  for (const [i, l] of [24500, 15300, 10600, 3500].entries()) { await G(`G.left=${l + 900}`); await sleep(900); await S('scenka-' + (i + 1)); }
  await G(`if(G.ph==='draw')G.left=50`); await faza('hide'); await G('G.left=12000'); await sleep(600); await S('chowanie'); await G('G.left=50'); await faza('seek');
  for (const i of [0, 1, 2]) spr('latarnia ' + (i + 1), await lampa(i));
  await G('G.sn=1e9;me.x+=Math.sign(-me.x)*4;D.look.p=.3;D.look.y=Math.atan2(D.okr[2].x-me.x,D.okr[2].z-me.z)+Math.PI'); await sleep(700); await S('latarnia');
  await b.size(375, 667); await sleep(500); await S('telefon'); await b.size(1000, 620);
  await G('G.el=180001'); await faza('over'); await sleep(2500); await S('nieudana');
  spr('nieudana próba zachowuje latarnie', await b.ev('DBG.G.lat') === 7);
  await G('G.left=50'); await faza('draw'); await sleep(800); await S('powrot'); await doSzukania();
  spr('następna próba zaczyna z trzema', await b.ev('DBG.G.sp.length') === 3);
  await G('for(let i=0;i<3;i++)G.lo[i]=G.od[i]=-1');
  for (const i of [3, 4, 5, 6, 7]) spr('latarnia ' + (i + 1), await lampa(i, i > 5));
  await faza('over'); await sleep(3500); await S('zgasly');
  spr('złe odpowiedzi gaszą tylko swoje latarnie', await b.ev('DBG.G.wy===-3&&DBG.G.lat===0b00111000'), await b.ev('DBG.G.lat'));
  await G('G.left=50'); await faza('draw'); await doSzukania();
  for (const i of [0, 1, 2, 6, 7]) spr('latarnia jeszcze raz ' + (i + 1), await lampa(i));
  await b.until('DBG.G.tul>0'); await G('me.x=G.b[0]+6;me.z=G.b[1]'); await sleep(900); await S('spotkanie');
  await G('me.x=G.b[0]+1.5;me.z=G.b[1]'); spr('finał', await b.until(`DBG.G.ph==='over'&&DBG.G.wy===8`));
  for (const i of [0, 1, 2]) { await G(`G.left=24000-${i * 8000 + 6000}`); await sleep(500); await S('final-' + (i + 1)); }
  console.log(await b.text('kz'));
  spr('zapisany finał i nagroda', await b.ev(`localStorage.getItem('chowany-final')==='1'&&JSON.parse(localStorage.getItem('chowany-sklep')).k.includes('2.9')&&DBG.G.lat===0`));
  await G('G.left=50'); await faza('draw'); spr('potem inna runda', await b.ev('DBG.G.seed<2e9'));
  await b.ev(`document.getElementById('ksiega').click()`); await sleep(700); await S('ksiazka'); console.log(await b.text('opp'));
  await b.ev(`document.getElementById('final3').click()`); await sleep(1500); spr('powtórka finału z książki', (await b.text('kt')).includes('Wielki finał'));
  spr('brak błędów w przeglądarce', !b.errs.length, b.errs.join('; '));
} finally { await b.close(); srv.close(); }
koniec();
