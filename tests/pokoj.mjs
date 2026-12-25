// Jeden gracz przechodzi pokój ucieczek: trzy kłódki, wspomnienie, kod, drzwi, trzy zakończenia i finał. Zrzuty: tests/zrzuty/pokoj-*.
import fs from 'node:fs';
import path from 'node:path';
import {open, serwer, sleep, spr, koniec, ROOT} from './lib.mjs';
const kat = path.join(ROOT, 'tests/zrzuty'); fs.mkdirSync(kat, {recursive: true});
const srv = await serwer(), b = await open(srv.url + '#Ala');
const G = e => b.ev(`(()=>{const D=DBG,G=D.G,me=D.me;${e};return 1})()`), S = n => b.shot(path.join(kat, 'pokoj-' + n + '.png')), faza = p => b.until(`DBG.G?.ph==='${p}'`);
const szukaj = async () => { await G('G.left=50'); await faza('hide'); await G('G.left=50'); await faza('seek'); await G('G.sn=1e9'); };
const doKlodki = async i => { await G(`G.sn=1e9;const q=D.okr[${i}];me.x=q.x+1.2;me.z=q.z;me.y=0`); return b.until(`DBG.pisz===${i}`, 15); };
const odp = dobrze => b.ev(`(()=>{const q=DBG.pytania(DBG.G)[DBG.pisz];return ${dobrze}?q[1]==='t'?'tak, bo tak jest dobrze':q[1]==='n'?'nie, bo to niemiłe':'pomogę':q[1]==='t'?'nie':q[1]==='n'?'tak':'nic'})()`);
const runda = async l => { for (const i of [0, 1, 2]) { await doKlodki(i); await b.wpisz(await odp(l[i])); await b.until(`DBG.G.sp.includes(${i})`, 10); await b.until('DBG.pisz<0', 10); } };
try {
  await b.until('!!window.DBG'); await sleep(1500); await S('wejscie'); await b.ev(`document.querySelector('#jf button').click()`); await faza('draw'); await szukaj(); await sleep(700); await S('start');
  spr('okno otwiera się przy kłódce', await doKlodki(0));
  const el = await b.ev('DBG.G.el'); await sleep(1500); spr('czas stoi, gdy jedyny gracz pisze', await b.ev('DBG.G.el') - el < 200);
  await S('okno'); for (const [n, w, h] of [['telefon', 375, 667], ['telefon-poziomo', 740, 360]]) { await b.size(w, h); await sleep(500); await S('okno-' + n); } await b.size(1000, 620);
  await b.wpisz('bzzzz'); await sleep(300); await S('niezrozumiale'); spr('bełkot nie przechodzi', !(await b.ev('DBG.G.sp.length')) && (await b.text('zagw')).includes('Nie rozumiem'));
  await b.wpisz(await odp(true)); await sleep(500); await S('odpowiedz'); spr('dobra odpowiedź z uzasadnieniem', await b.until('DBG.G.od[0]===2&&DBG.waga(DBG.G)===65', 10)); await b.until('DBG.pisz<0', 10); await sleep(400); await S('waga');
  for (const i of [1, 2]) { await doKlodki(i); await b.wpisz(await odp(true)); await b.until('DBG.pisz<0', 10); }
  spr('wspomnienie po trzech kłódkach', await b.until('DBG.G.kin>0', 10)); await G('G.kin=5000'); await sleep(500); await S('wspomnienie');
  spr('dobra wersja wspomnienia', (await b.text('kt')).includes('Dobra wersja')); await G('G.kin=1'); await sleep(600);
  spr('wersja zapisana', await b.ev(`JSON.parse(localStorage.getItem('chowany-wersje'))[0]`) === 2);
  await G('const q=D.drzwi[0];me.x=q.x+2.4;me.z=q.z;me.y=0'); await b.until('DBG.pisz===9', 15); await S('kod'); console.log(await b.text('zagf'));
  await b.wpisz('123' === await b.ev('DBG.kod(DBG.G.seed).num') ? '321' : '123'); await sleep(300); spr('zły kod', !(await b.ev('DBG.G.dr')));
  await b.wpisz(await b.ev('DBG.kod(DBG.G.seed).num')); spr('kod otwiera drzwi', await b.until('DBG.G.dr>0', 10)); await b.until('DBG.pisz<0', 10); await sleep(300); await S('drzwi');
  await G('const q=D.drzwi[0];me.x=q.x;me.z=q.z'); await faza('over'); await sleep(2500); await S('zakonczenie'); console.log(await b.text('kino'));
  spr('dobre zakończenie', (await b.text('kt')).includes('Dobre'));
  for (const [l, z, n] of [[[false, false, true], 'Złe', 0], [[true, false, false], '', -1]]) { await G('G.left=50'); await faza('draw'); await szukaj(); await runda(l); const w = await b.ev('DBG.wynik(DBG.G)'); await b.until('DBG.G.kin>0', 10); await G('G.kin=4500'); await sleep(400); console.log(l.join(), w, await b.text('kt')); if (n === 0) await S('zla-wersja'); await G('G.kin=1;G.el=240001'); await faza('over'); await sleep(1200); console.log(await b.text('kino')); spr('zakończenie zgodne z wagą', (await b.text('kt')).includes(['Złe', 'Ani dobre', 'Dobre'][w])); }
  // finał: złe odpowiedzi i spokojna wersja
  await b.ev(`localStorage.setItem('chowany-opowiesc','5')`); await b.c('Page.reload'); await sleep(3000); await b.ev(`document.querySelector('#jf button').click()`); await faza('draw'); await szukaj();
  await runda([false, false, false]); await faza('over'); await sleep(3500); await S('nie-wierzy'); spr('złe odpowiedzi: jeszcze nie wierzy', (await b.text('kt')).includes('nie wierzy') && await b.ev('DBG.moje') === 5);
  await G('G.left=50'); await faza('draw'); await szukaj(); await G('G.sp=[0,1,2];G.od={0:2,1:-1,2:0}'); await b.until('DBG.G.tul>0'); await G('me.x=G.b[0]+1.5;me.z=G.b[1]'); await faza('over'); await G('G.left=5000'); await sleep(700); await S('final-spokojny');
  spr('prawie po równo: spokojny finał', (await b.text('kd')).includes('uchylone') && await b.ev('DBG.moje') === 6);
  // wszystkie nowe scenki
  await b.ev(`(()=>{const D=DBG;const r=requestAnimationFrame;window.requestAnimationFrame=()=>0;D.l=[...D.WER.flat(),...D.FINW,...D.PELW,['',D.zBoku(1)],['',D.obraza(4)]];return 1})()`); await sleep(400);
  const ile = await b.ev('DBG.l.length');
  for (let i = 0; i < ile; i++) { await b.ev(`(()=>{const D=DBG;D.kinoStart('t${i}',D.l[${i}][1],${i} > 16 ? 8 : 0,[]);for(let t=0;t<7.6;t+=.2)D.kinoRys(t);return 1})()`); }
  const kl = async (n, od, dd) => { await b.ev(`(()=>{const D=DBG,src=document.getElementById('cv'),T=[1.5,3.2,5,6.8],c=document.createElement('canvas'),w=330,h=205;c.width=w*4;c.height=h*(${dd}-${od});const x=c.getContext('2d');for(let i=${od};i<${dd};i++){D.kinoStart('u'+i,D.l[i][1],i>16?8:0,[]);let t=0;T.forEach((e,j)=>{for(;t<e;t+=.05)0;for(let q=j?T[j-1]:0;q<e;q+=.1)D.kinoRys(q);D.kinoRys(e);x.drawImage(src,0,0,src.width,src.height,j*w,(i-${od})*h,w-4,h-4)})}document.querySelectorAll('#stykowka').forEach(e=>e.remove());c.id='stykowka';c.style.cssText='position:fixed;inset:0;z-index:99;width:auto;height:auto;background:#000';document.body.append(c);return 1})()`); await b.size(1320, 205 * (dd - od)); await sleep(500); await S(n); await b.ev(`document.getElementById('stykowka').remove()`); await b.size(1000, 620); };
  await kl('scenki-1', 0, 5); await kl('scenki-2', 5, 10); await kl('scenki-3', 10, 15); await kl('scenki-4', 15, ile);
  spr('brak błędów w przeglądarce', !b.errs.length, b.errs.join('; '));
} finally { await b.close(); srv.close(); }
koniec();
