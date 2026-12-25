// Ocena wpisywanych odpowiedzi, kody do drzwi i komplet pytań.
import {open, serwer, sleep, spr, koniec} from './lib.mjs';
const srv = await serwer(), b = await open(srv.url + '#Ala');
const J = async e => JSON.parse(await b.ev(`JSON.stringify((()=>{const D=DBG;${e}})())`));
try {
  await b.until('!!window.DBG'); await sleep(800);
  // [grupa pytań, numer, odpowiedź, oczekiwana ocena]
  const L = [
    ['w.0', 0, 'nie', 1], ['w.0', 0, 'Nie, bo było tylko bardzo samotne', 2], ['w.0', 0, 'tak', -1], ['w.0', 0, 'TAK bo straszyło wszystkich', -2], ['w.0', 0, 'nigdy', 1], ['w.0', 0, 'było miłe', 1], ['w.0', 0, 'było złe', -1], ['w.0', 0, 'nie wiem', 0], ['w.0', 0, 'czasami', 0], ['w.0', 0, 'asdfgh', null], ['w.0', 0, 'oczywiście że nie', 1], ['w.0', 0, 'raczej nie', 1],
    ['w.0', 1, 'przywitam się', 1], ['w.0', 1, 'nic', -1], ['w.0', 1, 'zaproszę do zabawy, żeby nie było smutno', 2], ['w.0', 1, 'ignoruję', -1],
    ['w.1', 0, 'nie wolno', 1], ['w.1', 0, 'można', -1], ['w.4', 0, 'tak', 1], ['w.4', 0, 'nie', -1], ['w.4', 1, 'uciekaj stąd potworze', -1], ['w.4', 1, 'co się stało?', 1],
    ['m.2', 0, 'to nie ja!', -1], ['m.2', 0, 'przepraszam', 1], ['m.2', 0, 'to ja, przepraszam bo to był wypadek', 2], ['m.6', 0, 'jadę bez niego', -1], ['m.6', 0, 'posunę się', 1], ['m.6', 0, 'zostanę z nim', 1], ['m.7', 0, 'nie budzę go', 1], ['m.7', 0, 'budzę go', -1], ['m.4', 0, 'nie wolno się śmiać', 1],
    ['m.4', 1, 'nie będę się śmiać, pocieszę', 1], ['p', 2, 'biję brawo', 1], ['p', 3, 'dzielę się po połowie', 1], ['p', 7, 'tak, bo każdy chce mieć przyjaciół', 2], ['c', 4, 'ja cię lubię', 1], ['m.1', 0, 'nic', -1], ['m.2', 0, 'nic się nie stało', 1], ['c', 7, 'zerwę ją', -1],
  ];
  const w = await J(`return ${JSON.stringify(L)}.map(([g,i,t])=>D.ocen(g.split('.').reduce((o,k)=>o[k],D.PYT)[i],t))`);
  L.forEach((l, i) => { if (w[i] !== l[3]) spr(`${l[0]}/${l[1]} „${l[2]}”`, false, `${w[i]} zamiast ${l[3]}`); });
  spr('przykładowe odpowiedzi', L.every((l, i) => w[i] === l[3]), L.length);
  const h = await J(`const l=[],w=(q)=>{if(q[1]){for(const[t,o]of[['tak',q[1]==='t'?1:-1],['nie',q[1]==='n'?1:-1]])if(D.ocen(q,t)!==o)l.push(q[0]+' '+t)}else{const m=[...q[4].matchAll(/„([^”]+)”/g)].map(x=>x[1]);if(m.length!==2||D.ocen(q,m[0])!==1||D.ocen(q,m[1])!==-1)l.push(q[0]+' '+m.map(x=>x+'='+D.ocen(q,x)))}};const v=o=>typeof o[0]==='string'?w(o):o.forEach(v);Object.values(D.PYT).forEach(v);return l`);
  spr('podpowiedzi są oceniane zgodnie z sensem', !h.length, h.join('; '));
  spr('każda runda ma swoje pytania', await b.ev(`(()=>{const D=DBG;for(let s=0;s<20000;s+=7)for(const r of[0,3,4,5,6]){const p=D.pytania({seed:s*31,roz:r});if(p.length!==3||p.some(q=>!q||!q[0])||new Set(p).size!==3)return false}for(let s=0;s<50;s++)if(D.pytania({seed:1e9+s*13,roz:6}).some(q=>!q))return false;return D.pytania({seed:2e9+5}).length===8})()`));
  spr('kody mają trzy różne cyfry', await b.ev(`(()=>{for(let i=0;i<5000;i++){const k=DBG.kod(i*7919+3);if(!/^[1-9]{3}$/.test(k.num)||new Set(k.num).size!==3)return false}return true})()`));
  const z = await J(`const g=(o,seed=5)=>D.wynik({od:{...o},seed});return[g([]),g([1,-1,0]),g([2,-1,0]),g([1,0]),g([-1,0]),g([2,2,-1]),g([1,-1,1]),g([0,0,0,0,0,0,0,1],2e9),g([1,1,1,1,1,-1,-1,-1],2e9),g([-1,-1],2e9)]`);
  spr('waga zakończeń', z.join() === '1,1,1,2,0,2,2,1,2,0', z.join());
  spr('nazwy podejrzanych', (await J(`return['kalendarz adwentowy','Perfumy!','mgiełka','kubek','to piernik','kostka','krem waniliowy','gumka do włosów'].map(s=>D.KTO.findIndex(r=>r.test(D.norm(s))))`)).join('') === '01234567');
  spr('brak błędów w przeglądarce', !b.errs.length, b.errs.join('; '));
} finally { await b.close(); srv.close(); }
koniec();
