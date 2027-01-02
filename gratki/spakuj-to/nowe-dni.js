// ==== spokojne dni pomiędzy trudniejszymi: każdy uczy tylko jednej nowej rzeczy ====
// Dni mają dwa numery: miejsce na liście i dawny numer `st`. Scenki i rozmowy trzymają się dawnego numeru. D(st) mówi, gdzie ten dzień jest teraz
Object.assign(MIEJ,{
 nmyd:garaz({k:['#4f8a7a','#64a08f','#d8c3a4'],sl:['#fff1da',2.7]}),
 nkre:garaz({k:['#c08a5a','#d0a070','#e0cba8']}),
 npre:garaz({k:['#a84a5f','#bd6175','#d8b98a'],oz(a,g,w,h,z){sznur(a,[-w/2,2.65,z+.3],[0,2.65,z+.3]);sznur(a,[0,2.65,z+.3],[w/2,2.65,z+.3])}}),
 nsza:garaz({k:['#4a7fa0','#5f95b5','#cdb48c'],ok:['#dff0fa',1.5]}),
 nper:garaz({k:['#7a5a8f','#9070a5','#d0b48c'],ok:['#ffe6c0',1.6]}),
 nkom:garaz({k:['#3f6f6a','#53857f','#c39a68'],sl:['#fff1da',2.8]}),
 nkul:garaz({k:['#8a5a4a','#a5705c','#d8b98a'],ok:['#ffdca0',1.5]}),
 nkar:garaz({k:['#a0783a','#b88f4c','#d8c08a']})});
const NOWED=[// po = po którym dawnym dniu
 {po:0,n:'Mydło od mydlarza',dz:'120',m:'nmyd',cz:190,zam:['p','m','pp','pm'],co:16,g:[60,130,200],nowe:['myd0','myd1'],op:'Dziś dochodzi jedna nowa rzecz: mydło. Jest w wielkiej kostce, więc najpierw pokrój je na zielonym stole.',map:['-P-WW-k-M-','-........-','M........O','-..-TT-..O','-..-W--..-','k........X','--P-W-T-M-']},
 {po:0,n:'Krem do słoików',dz:'200',m:'nkre',cz:190,zam:['k','p','kp','m'],co:16,g:[60,130,200],nowe:['kre0','kre1'],op:'Dziś dochodzi krem. Postaw pusty słoik pod dozownikiem. Napełni się sam, ale zabierz go na czas, bo krem wykipi!',map:['-K-DD-k-P-','-........-','P........O','-..-TT-..O','-..-WW-..-','k........X','-M-DD-K-T-']},
 {po:1,n:'Pierwsze prezenty',dz:'900',m:'npre',cz:190,zam:['p','P*','m','pm','M*'],co:16,g:[60,130,210],nowe:['kar3'],op:'Zamówienie z kokardą to prezent. Zaklej paczkę, a potem zawiąż jeszcze wstążkę.',map:['-P-WW-k-M--','-.........-','-.........O','P..-TG-...O','-..-GT-...-','k.........X','--M-W-T-P--']},
 {po:1,n:'Piana po łokcie',dz:'2 000',m:'nsza',cz:190,zam:['s','p','sp','m','sm'],co:16,g:[60,140,220],nowe:['sza0','sza1'],op:'Dziś dochodzi szampon. Działa tak jak krem: postaw pustą butelkę pod dozownikiem i zabierz ją na czas.',map:['-S-DD-k-W-P-','-..........-','M..........O','-..-TT-....O','-..-WG-....-','k..........X','-P-DD-S-T-M-']},
 {po:3,n:'Ładnie pachnie',dz:'12 000',m:'nper',cz:190,zam:['f','p','fp','s','F*'],co:16,g:[60,140,230],nowe:['per0','per1'],op:'Dziś dochodzą perfumy. Flakon też napełnia się pod dozownikiem.',map:['-F-DD-k-W-P-','-..........-','S..........O','-..-TG-....O','-..-GT-....-','-..........X','-P-DD-F-kWS-']},
 {po:2,n:'Puste pudła',dz:'40 000',m:'nkom',cz:200,zam:['p','m','pm','k','km'],co:16,g:[60,140,220],nowe:['pud0','pud1'],op:'Wszystko jest po staremu, tylko w pudłach robi się pusto.',map:['-P-DD-k-W-K-','-..........-','M..........O','-..-TT-....O','-..-WG-....-','-..........X','-K-W-M-k-P--']},
 {po:5,n:'Przepis babci',dz:'120 000',m:'nkul',cz:205,zam:['b','p','bp','m','bm'],co:19,g:[60,140,230],nowe:['kula0','kula1'],cy:['g2','g3'],op:'Dziś dochodzą kule do kąpieli. Włóż proszek do prasy i ściśnij, a wyjdzie kula.',map:['-B-RR-k-W-P-','-..........-','M..........O','-..-TT-....O','-..-WG-....-','k..........X','-P-R-B-W-M--']},
 {po:8,n:'Ostatni karton',dz:'2,5 miliona',m:'nkar',cz:200,zam:['p','s','pm','sp','km','P*'],co:14,g:[70,160,250],nowe:['kar0','kar1'],op:'Poza tym to spokojny dzień, bez kota i bez kałuż.',map:['-P-DD-k-k-W-M-','-............-','S............O','-..-TT-.-W-..O','D..-GG-.-T-..-','-............-','-............X','-K-W-P-M-S-W--']}];
// dawne dni: zostają takie same, tylko nowości były już pokazane dzień wcześniej, a na początku zamówienia przychodzą rzadziej
const ZMD={1:{co:16,cz:180,op:'Mydło i krem naraz, a w garażu coraz ciaśniej. Wszystko już umiesz!'},2:{co:16,cz:190,dz:'30 000'},3:{co:16,cz:190,nowe:['sza1','kar3'],op:'Ślisko! Uważaj na zakrętach. Dziś jest szampon i prezenty z kokardą.'},4:{co:17,cz:200},5:{co:18,cz:200},6:{co:17,cz:205,op:'Są kule, mydło i perfumy. A gdy zgaśnie światło, biegnij do skrzynki z korkami!'},7:{co:15}};
for(const i in ZMD)Object.assign(POZ[i],ZMD[i]);
POZ.forEach((p,i)=>p.st=i);
// regał, przy którym trzeba podawać sobie rzeczy, jest dopiero po kocie
POZ.splice(4,0,...POZ.splice(2,1));
{const L=[];for(const p of POZ){L.push(p);for(const q of NOWED)if(q.po===p.st)L.push(q)}POZ.length=0;POZ.push(...L)}
ROZ2=POZ.findIndex(p=>p.st===20);
const D=st=>POZ.findIndex(p=>p.st===st),STN=[];POZ.forEach((p,i)=>{if(p.st!==undefined)STN[p.st]=i});// STN[dawny numer] = nowy numer
for(const p of NOWED)if(p.map.some(r=>r.length!==p.map[0].length))console.error('nierówny plan: '+p.n);
// im wcześniejszy dzień, tym klienci cierpliwsi i tym rzadziej zamawiają. Od 25. dnia jest tak jak zawsze
const SPOK=(ix,o=.55)=>ix>0?1+o*max(0,1-ix/24):1;
// zapis sprzed tej zmiany: przenosi gwiazdki, rekordy i ustawienie mebli na nowe numery. `dokad` to dzień, na którym jest gracz: wszystkie wcześniejsze są otwarte, także nowe
function dniZapis(q){if(!q||q.dn===2)return q;q.dn=2;const prz=o=>{const n={};for(const k in o)n[STN[k]??k]=o[k];return n};
 if(q.g&&Object.keys(q.g).length){q.g=prz(q.g);let d=POZ.findIndex((p,i)=>p.st!==undefined&&!(q.g[i]?.g>0));if(d<0)d=POZ.length;else while(d>1&&POZ[d-1].st===undefined)d--;q.dokad=d}
 for(const k of['uk','uka'])if(q[k])q[k]=prz(q[k]);for(const o of q.opi||[])if(o.d>0)o.d=(STN[o.d-1]??o.d-1)+1;return q}
