// ==== rozwój firmy: opinia klientów, poziomy rodziny, awarie i fachowiec, kot przeszkadzacz, stali klienci ====
// od czego każdy zaczyna: dziadek i babcia nie znają się na komputerach, a dzieci na naprawianiu
const STAU=[{pak:2},{komp:4},{komp:3},{mech:2,pak:2},{pak:3,komp:2},{mech:2},{pak:3},{komp:2,mech:2}];
function rozwU(){umU();ZAP.rep??=60;ZAP.dos??={};ZAP.opi??=[];if(!ZAP.dos0){ZAP.dos0=1;STAU.forEach((s,i)=>{const d=ZAP.dos[i]??={};for(const u in s)d[u]=max(d[u]||0,10*(s[u]*s[u]-1))})}ZAP.kli??={};ZAP.meb??={};ZAP.proj??={kol:['#c81e4a'],pom:'#c81e4a'};const s=ZAP.sk;s.pud??=[];s.pudK??='';s.mas??=0;ZAP.mas??={k:'kar',c:'#d99a4e',o:'duze',h:'czapka',n:'Kartonek'};kolorSzm()}
// ---- opinia o firmie: od 0 do 5 gwiazdek ----
const opT=(v=ZAP.rep)=>(v/20).toFixed(1).replace('.',','),opQ=()=>(ZAP.rep-60)/40;// 0 = zwykła opinia
function opinia(n,c){if(!G||G.nau||G.stan==='koniec')return;if(n>0)n*=ZAP.rep>80?.5:1;const a=ZAP.rep;ZAP.rep=cl(a+n,0,100);if(n<0&&c)pkt('Opinia w dół',c.x,1.9,c.z,1);const e=$('opi');if(e){e.classList.remove('gora','dol');void e.offsetWidth;e.classList.add(n>0?'gora':'dol')}if(n<0&&a>=40&&ZAP.rep<40)glos('op2',1,1.3);if(n>0&&a<80&&ZAP.rep>=80)glos('op1',1,1.3)}
const OPN=()=>ZAP.rep>=80?'Klienci nas uwielbiają. Jest ich więcej i dają większe napiwki.':ZAP.rep>=50?'Klienci są zadowoleni.':ZAP.rep>=30?'Klienci trochę narzekają i zamawiają mniej.':'Klienci są źli. Oddawaj paczki na czas i nie wysyłaj zepsutych rzeczy!';
// ---- doświadczenie: każdy w rodzinie ma swoje poziomy ----
const UMI={pak:['Pakowanie','Im wyższy poziom, tym szybciej wszystko robi.'],mech:['Mechanika','Od poziomu 3 naprawia stanowiska bez fachowca.'],komp:['Komputer','Szybciej zamawia towar i dzwoni po fachowca.'],proj:['Projektowanie','Poziom 2: kolory szminek. Poziom 10: maskotki.']};
const UMN={pak:'pakowaniu',mech:'naprawianiu',komp:'komputerach',proj:'projektowaniu'},najU=p=>UMN[['mech','komp','pak','proj'].sort((a,b)=>LVU(p,b)-LVU(p,a))[0]];
// co gracz już zna z nauki albo z rozegranych dni
function umU(){if(ZAP.um)return;const um=ZAP.um={},L=(s,ix)=>{um.kar=1;for(const q of s.toLowerCase().replace(/\W/g,''))um[LIT[q]]=1;if(s.includes('*'))um.kok=1;if(ix>=BRT)um.zam=1;if(ix>=BRK)um.zak=1;if(ix>=ROZ2)um.mas=1};if(ZAP.sc?.nau0)um.kar=1;for(const i in ZAP.g||{})if(POZ[i])L(POZ[i].zam.join(''),+i);const N={nau1:'km',nau3:'P*',nau6:'b',nau20:'p'};for(const n in N)if(ZAP.sc?.[n])L(N[n],n==='nau20'?ROZ2:0)}
const progD=l=>10*(l*l-1),lvD=x=>min(10,floor(sqrt((x||0)/10+1)+1e-6)),LVU=(post,u)=>lvD(ZAP.dos[post]?.[u]);
const DOPOM=['Krysi','Jasia','Zuzy','dziadka','Bożeny','Mirka','babci','Darka'];
function dosw(post,u,n,p){if(!(post>=0&&post<RODZ))return;const d=ZAP.dos[post]??={},a=lvD(d[u]);d[u]=(d[u]||0)+n;const b=lvD(d[u]);if(b<=a)return;dzw('gwia');if(G?.awans)G.awans.push([post,u,b]);if(p&&tryb==='gra'){pkt(UMI[u][0]+': poziom '+b+'!',p.x,2.5,p.z);if(!mowiT||G.t-mowiT>20){mowiT=G.t;glos('aw1',1,1.3)}}}
let mowiT=0;
const szyb=(p,u='pak')=>p.npc?1:(u==='mech'?1.5-.1*(LVU(p.post,u)-1):1.1-.05*(LVU(p.post,u)-1));// ile czasu zajmuje praca na tym poziomie
function doswPraca(p,z,c){if(p.npc)return;const d=(u,n)=>dosw(p.post,u,n,p);if(z==='Z')return d('mech',12);if(z==='F'){d('komp',8);return d('mech',6)}if(z==='Y')return d('komp',14);if(z==='E')return d('mech',c?.ma?10:6);if(z==='W'&&zepsute(c?.it))return d('mech',6);if(z==='G')d('proj',8);if(z==='W'&&c?.it?.e===0)d('proj',1.5);d('pak',z==='N'?.4:.8)}
// ---- awarie: zaklejarka, dozownik albo prasa staje i dymi ----
const PMECH=3,KOSZTF=25,czyZep=c=>!!c?.zep;
function zepsuj(c){c.zep=1;const o=new T.Group();for(let i=0;i<4;i++){const m=dymK(.21);m.position.set((i-1.5)*.19,HB+.6,-.12+.1*(i%2));o.add(m)}const l=new T.Mesh(kul(14),SWI('#ff3020',2));l.scale.setScalar(.055);l.position.set(.4,HB+.72,-.3);o.add(l);const s=new T.Mesh(wal(1,1,10),M.cza);s.scale.set(.02,.16,.02);s.position.set(.4,HB+.62,-.3);o.add(s);o.position.set(c.x,0,c.z);G.gr.add(o);c.zepO=o;o.userData.l=l;zd('dzw','alarm');pkt('Awaria!',c.x,1.7,c.z,1);glos(G.gracze.some(p=>LVU(p.post,'mech')>=PMECH)?'zp2':'zp1',1,1.3)}
function odZep(c){if(!c.zep)return;c.zep=0;c.po=0;c.zepO.removeFromParent();c.zepO=null;zd('dzw','ok');iskry(c.x,HB+.5,c.z,16)}
function awarKrok(d){const g=G;if(g.ix<D(4))return;g.awT=(g.awT??34+random()*22)-d;if(g.awT>0)return;const L=g.cele.filter(c=>'TDR'.includes(c.t)&&!c.it&&!c.zep&&!c.kotna&&!g.gracze.some(p=>!p.nieakt&&p.cel===c));if(g.czas<35||!L.length||g.cele.some(czyZep)){g.awT=4;return}const Z=L.filter(c=>c.t==='T');zepsuj(los(Z.length&&random()<.65?Z:L));g.awT=62+random()*30}
// fachowiec wskakuje przez blat, naprawia i wyskakuje
POST[13]={n:'Pan Stefan',r:'fachowiec',sk:'#e2ae8c',wl:'#4a3a30',fr:'czapka',bl:'#e8c23a',far:'#d9562c',sp:'#33507a',ok:'#4f6a4a',was:1,gr:1.14,w:1.04};
function wezwij(p,c){const g=G;if(g.fach)return;g.wyn=max(0,g.wyn-KOSZTF);g.st.fach=(g.st.fach||0)+1;pkt('−'+KOSZTF+' zł',p.x,1.9,p.z,1);let b=null,w=99;const j=g.h-2;for(let i=1;i<g.w-1;i++){if(staly(g.P.map[j][i]))continue;const x=i-(g.w-1)/2,s=abs(x-c.x);if(s<w){w=s;b=x}}const z1=j-(g.h-1)/2;b??=0;const o=ludz(13,PRK);SC.add(o);const f={i:9,g:o,post:13,kolor:PRK,x:b,z:z1+3.2,vx:0,vz:0,v:0,wiw:0,ry:PI,rz:null,we:{x:0,y:0},zr:0,pra:null,rzut:0,cel:null,st:'',npc:'fach',zr_:0,napr:c,y:0,czeka:1.6,skok:{t:0,x:b,z0:z1+3.2,z1}};f.mozg=MOZG(f);o.visible=false;g.fach=f;g.prac.push(f);dymek(p,'Halo? Zepsuło się!')}
function fachKon(){const f=G?.fach;if(!f)return;f.g.removeFromParent();f.g.visible=true;const i=G.prac.indexOf(f);if(i>=0)G.prac.splice(i,1);G.fach=null}
function fachKrok(d){const f=G.fach;if(!f)return;if(f.czeka>0){f.czeka-=d;if(f.czeka<=0){f.g.visible=true;zd('dzw','bieg')}return}const s=f.skok;if(s){s.t+=d/.75;const q=min(1,s.t);f.x=s.x;f.z=lp(s.z0,s.z1,q);f.y=sin(q*PI)*1.5;f.v=0;if(q>=1){f.y=0;f.skok=null;zd('dzw','odl');if(s.kon)return fachKon();dymek(f,'Już naprawiam!')}return}
 if(f.gotow&&!f.skok){f.ry=0;f.skok={t:0,x:f.x,z0:f.z,z1:f.z+3.2,kon:1}}}
// ---- kot: lubi położyć się akurat tam, gdzie trzeba pracować ----
const kotLezy=()=>{const K=G.kot;return K&&(K.stan==='lezy'||K.stan==='myje'&&K.y>.3)?kom(K.x,K.z):null};
function kotCel(){const g=G,K=g.kot,wol=c=>!c.it&&!c.zep&&!c.mv&&!c.ma&&!KIER[c.t];
 if(!(g.t<(K.spok||0))){const P=[...g.cele.filter(c=>otwarta(c.it)&&!c.it.kot&&c.t!=='T').map(c=>({x:c.x,z:c.z,r:c.it})),...g.pod.filter(q=>otwarta(q.r)&&!q.r.kot).map(q=>({x:q.x,z:q.z,r:q.r}))];if(g.P.kot&&P.length&&random()<.6)return P.sort((a,b)=>hypot(a.x-K.x,a.z-K.z)-hypot(b.x-K.x,b.z-K.z))[0];
  const S=g.cele.filter(c=>'WTG'.includes(c.t)&&wol(c)&&!g.gracze.some(p=>p.cel===c&&!p.nieakt)),t=los([...new Set(S.map(c=>c.t))]),c=los(S.filter(c=>c.t===t));if(c)return{x:c.x,z:c.z,c,st:1}}
 const c=los(g.cele.filter(c=>c.t==='-'&&wol(c)))||g.cele[0];return{x:c.x,z:c.z,c}}
const kotOk=q=>q.r?otwarta(q.r)&&!q.r.kot&&(G.cele.some(c=>c.it===q.r&&c.t!=='T')||G.pod.some(k=>k.r===q.r)):!q.c?.it&&!q.c?.zep;
// ---- stali klienci: każdy zamawia to, co lubi ----
const KLI=[
 {i:'krystyna',n:'Pani Krystyna',l:'p',k:['czerwony','#c81e4a'],f:'Maluje usta nawet do ogródka.',q:{sk:'#f0c4a6',wl:'#d8d3ce',fr:'kok',bl:'#b8324a',far:'#e8b0b8',ok:'#4f7a9c',szm:'#c8203f',kol:1,oku:1}},
 {i:'wieslaw',n:'Pan Wiesław',l:'m',k:['zielony','#3f8f4a'],f:'Hoduje pomidory i ciągle ma brudne ręce.',q:{sk:'#dba37c',wl:'#9a958f',fr:'czapka',bl:'#5f8a4a',far:'#c9b08a',ok:'#4a6a3a',was:1,gr:1.12}},
 {i:'danuta',n:'Pani Danuta',l:'k',k:['różowy','#ee7fa6'],f:'Mówi, że ma 39 lat. Od piętnastu lat.',q:{sk:'#f3c7ab',wl:'#e0b060',fr:'bob',bl:'#e58aa8',far:'#fbe3e8',ok:'#5a7a8a',szm:'#e0608a',kol:1}},
 {i:'kamil',n:'Kamil',l:'s',k:['niebieski','#2f7fd0'],f:'Gra na gitarze i ma najdłuższe włosy w szkole.',q:{sk:'#eab795',wl:'#3a2418',fr:'loki',bl:'#2f7fd0',far:'#24304a',ok:'#4a3018'}},
 {i:'grazyna',n:'Pani Grażyna',l:'f',k:['fioletowy','#8f5bd0'],f:'Najpierw słychać jej perfumy, a potem ją widać.',q:{sk:'#efc0a4',wl:'#6b2f1e',fr:'bob',bl:'#8f5bd0',far:'#3a2a50',ok:'#5a3a6a',szm:'#8a2050',kol:1,gr:1.06}},
 {i:'roman',n:'Pan Roman',l:'b',k:['pomarańczowy','#f08a2a'],f:'W wannie czyta gazetę. Całą.',q:{sk:'#e6a888',wl:'#cfcac4',fr:'lysy',bl:'#f08a2a',far:'#5a4238',ok:'#4f6a4a',was:1,oku:1,gr:1.14}},
 {i:'ola',n:'Ola',l:'p',k:['różowy','#ee7fa6'],f:'Ma osiem szminek w jednym piórniku.',q:{sk:'#8d5a3c',wl:'#1c1210',fr:'kucyk',bl:'#ee7fa6',far:'#6a3fa0',ok:'#2c1a10',w:.92}},
 {i:'jozef',n:'Pan Józef',l:'m',k:['żółty','#f7c31d'],f:'Myje samochód częściej niż siebie.',q:{sk:'#c98a62',wl:'#5a2f18',fr:'broda',bl:'#e8b920',far:'#3a4450',ok:'#5a3a1c',gr:1.08}},
 {i:'ewa',n:'Pani Ewa',l:'s',k:['turkusowy','#2aa7a0'],f:'Codziennie pływa, nawet zimą.',q:{sk:'#a8704a',wl:'#17100e',fr:'kucyk',bl:'#2aa7a0',far:'#dff0ee',ok:'#2f1c10'}},
 {i:'marek',n:'Marek',l:'k',k:['czarny','#2a262c'],f:'Prowadzi motor, ale o cerę dba.',q:{sk:'#e2ae8c',wl:'#17100e',fr:'broda',bl:'#2a262c',far:'#6a6a70',ok:'#3a2416'}},
 {i:'irena',n:'Pani Irena',l:'b',k:['biały','#f7f3ea'],f:'Ma trzy koty i jedną wannę.',q:{sk:'#f0bd9c',wl:'#efece8',fr:'loki',bl:'#f1ede4',far:'#9ab8c8',ok:'#5a7a8a',oku:1}},
 {i:'zenon',n:'Pan Zenon',l:'f',k:['czerwony','#c81e4a'],f:'Kupuje perfumy żonie. Zawsze w ostatniej chwili.',q:{sk:'#dba37c',wl:'#8a8580',fr:'krotkie',bl:'#a83232',far:'#2f3a52',ok:'#4f7a9c',was:1}}];
KLI.forEach((k,i)=>POST[14+i]={n:k.n,r:'klient',sp:'#4a4a52',...k.q});
const KFAK=[1,3,6,10],klP=k=>ZAP.kli[k.i]||0,klF=k=>KFAK.filter(n=>klP(k)>=n).length;// po ilu paczkach czegoś się o nim dowiadujemy
// wybiera zamówienie, które pasuje do stałego klienta i do tego, co dziś mamy
function klient(L){if(random()>.38+.12*cl(opQ(),-1,1))return null;const K=KLI.filter(k=>L.some(s=>s.toLowerCase().includes(k.l))&&!G.zam.some(z=>z.kl===k.i)&&k.i!==G.ostK);if(!K.length)return null;const zn=K.filter(k=>klP(k)>0&&klP(k)<10),k=zn.length&&random()<.6?los(zn):los(K);G.ostK=k.i;return{k,s:los(L.filter(s=>s.toLowerCase().includes(k.l)))}}
const klZ=z=>z.kl&&KLI.find(k=>k.i===z.kl);
// dodatkowe pieniądze od stałego klienta
function klNap(z){const k=klZ(z);if(!k)return 0;const a=klF(k);ZAP.kli[k.i]=klP(k)+1;const b=klF(k);if(b>a)G.alb.push([k.i,b]);return(b>3?10:0)+(z.c.includes('pom')&&ZAP.proj.pom===k.k[1]?6:0)}
// ---- własny kolor szminki ----
const SZKOL=[['czerwony','#c81e4a'],['różowy','#ee7fa6'],['pomarańczowy','#f08a2a'],['fioletowy','#8f5bd0'],['turkusowy','#2aa7a0'],['niebieski','#2f7fd0'],['zielony','#3f8f4a'],['żółty','#f7c31d'],['czarny','#2a262c'],['biały','#f7f3ea']];
function kolorSzm(){const k=ZAP.proj.pom;if(POMC.userData.k===k)return;POMC.userData.k=k;POMC.color.set(k==='#c81e4a'?POMC0:k);if(MINI.pom1){MINI.pom1=zdj3(wzor('pom1').clone(),176);const t=IKON.pom1;if(t){const i=new Image();i.onload=()=>{const c=t.map.image.getContext('2d');c.fillStyle='#fdf8ee';c.beginPath();c.roundRect(12,12,168,168,20);c.fill();c.drawImage(i,16,16,160,160);t.map.needsUpdate=true};i.src=MINI.pom1}}}
const POMC0=POMC.color.clone();
// zdjęcie dowolnej rzeczy do okienek
function zdj3(o,N=200,kier=[1.7,2.3,4.1]){const s=new T.Scene();s.environment=SC.environment;const l=new T.DirectionalLight('#fff',2.6);l.position.set(-2,4,3);s.add(l,new T.HemisphereLight('#fff','#a99',.8));const c=new T.PerspectiveCamera(24,1,.1,30);o.updateMatrixWorld(true);const b=new T.Box3().setFromObject(o),m=b.getCenter(V()),r=b.getSize(V()).length()/2;s.add(o);c.position.set(m.x+r*kier[0],m.y+r*kier[1],m.z+r*kier[2]);c.lookAt(m);const u=zdjecie(s,c,N);s.remove(o);return u}
// ---- ładne pudełka prezentowe ----
const PUDEL={kro:{n:'Pudełka w kropki',o:'Każdy prezent wygląda ładniej. 6 zł więcej.',c:600,zl:6,k:'#f5b8cc',w:'#d8305c'},pas:{n:'Pudełka w paski',o:'Elegancko. 9 zł więcej za każdy prezent.',c:1100,zl:9,k:'#2f7f8f',w:'#f5c033'},ser:{n:'Pudełka w serduszka',o:'Klienci je zbierają. 12 zł więcej za prezent.',c:1700,zl:12,k:'#8f5bd0',w:'#f7e3f0'}};
const pudWz=k=>plo(256,256,(c,w,h)=>{const q=PUDEL[k];c.fillStyle=q.k;c.fillRect(0,0,w,h);c.fillStyle=k==='kro'?'#fff':q.w;if(k==='kro')for(let i=0;i<4;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(i*64+(j%2)*32+16,j*56+16,11,0,TAU);c.fill()}else if(k==='pas')for(let i=0;i<4;i++)c.fillRect(i*64+8,0,14,h);else for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=i*85+42+(j%2)*28-14,y=j*85+38;c.beginPath();c.moveTo(x,y+22);c.bezierCurveTo(x-34,y-4,x-16,y-24,x,y-8);c.bezierCurveTo(x+16,y-24,x+34,y-4,x,y+22);c.fill()}});
for(const k in PUDEL)RYS['kar3'+k]=a=>{const q=PUDEL[k],m=MA('#fff',{map:tx(pudWz(k)),roughness:.45}),t=LAK(q.w,{roughness:.35,clearcoat:.3}),H=BH-.02;a.d(m,pud(),0,H/2,0,BW,H,BD);a.d(m,pudR(BW+.05,.1,BD+.05,.012),0,H+.0,0);const y=H+.05;a.d(t,pud(),0,y+.004,0,.08,.008,BD+.062);a.d(t,pud(),0,y+.005,0,BW+.062,.008,.08);for(const e of[-1,1]){a.d(t,pud(),0,H/2,e*(BD/2+.004),.08,H,.01);a.d(t,pud(),e*(BW/2+.004),H/2,0,.01,H,.08);a.d(t,pud(),0,H,e*(BD/2+.029),.08,.1,.006);a.d(t,pud(),e*(BW/2+.029),H,0,.006,.1,.08);
  a.d(t,zmien(new T.PlaneGeometry(1,.1,26,3),v=>{const p=v.x+.5,w=p*TAU,b=v.y;v.x=e*(.012+.2*(1-cos(w))/2);v.y=.11*sin(w)*(.6+.4*p)+.06;v.z=b*(.6+.7*sin(p*PI))+e*.02}),0,y,0)}a.d(t,kul(16),0,y+.05,0,.05,.045,.05)};
const kar3K=()=>'kar3'+(ZAP.sk.pudK||'');
// ---- maskotka firmy ----
const MASK={k:{kar:'Pudełko',mis:'Miś',kro:'Króliczek',gwi:'Gwiazda'},c:['#d99a4e','#e8325c','#f5a51e','#f7c31d','#35b05a','#2f8fe0','#9a5fe0','#ee7fa6','#f4f1ea'],o:{duze:'Duże',wes:'Wesołe',oku:'Okulary'},h:{brak:'Bez niczego',czapka:'Czapka',cyl:'Cylinder',kok:'Kokarda',kor:'Korona'},n:['Kartonek','Paczuś','Puszek','Szminka','Taśmuś','Gwiazdeczka','Pan Pudełko','Bąbelek','Kurierek']};
const MASGOT=[{k:'kar',c:'#d99a4e',o:'duze',h:'czapka',n:'Kartonek'},{k:'mis',c:'#ee7fa6',o:'wes',h:'kok',n:'Puszek'},{k:'kro',c:'#f4f1ea',o:'duze',h:'cyl',n:'Paczuś'}];
function maskG(m){const g=new T.Group(),a=new Kup(),k=m.c,fu=MA(k,{roughness:.95,normalMap:NTK}),ja=MA(new T.Color(k).lerp(new T.Color('#fff'),.62),{roughness:.9}),ci=MA(new T.Color(k).multiplyScalar(.62),{roughness:.8}),kan=m.k==='kar'||m.k==='gwi';let gy=1.18,tw=.3;// wysokość czubka i głębokość twarzy
 const cialo=new T.Group();g.add(cialo);
 for(const e of[-1,1]){a.d(ci,zmien(kul(24,16),v=>{v.y=max(v.y,-.5)}),e*.17,.07,.05,.13,.11,.19);a.d(fu,kaps(.075,.1),e*.17,.2,0)}
 if(m.k==='kar'){a.d(fu,pudR(.74,.72,.56,.05),0,.66,0);a.d(M.tas,pud(),0,1.022,0,.14,.006,.565);a.d(M.tas,pud(),0,.95,.282,.14,.14,.004);gy=1.02;tw=.283}
 else if(m.k==='gwi'){const s=new T.Shape();for(let i=0;i<=10;i++){const q=i/10*TAU+PI/2,r=i%2?.3:.56;s[i?'lineTo':'moveTo'](cos(q)*r,sin(q)*r)}a.d(fu,new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.07,bevelThickness:.09,bevelSegments:6,curveSegments:6}),0,.78,-.08);gy=1.38;tw=.175}
 else{a.d(fu,kul(36,26),0,.5,0,.36,.37,.3);a.d(ja,kul(30,20),0,.47,.09,.25,.27,.235);a.d(fu,kul(36,26),0,.98,.01,.36,.32,.31);a.d(ja,kul(24,16),0,.9,.24,.14,.1,.1);a.d(M.cza,kul(16),0,.945,.335,.038,.028,.022);gy=1.27;tw=.3;
  for(const e of[-1,1])if(m.k==='mis'){a.d(fu,kul(22,16),e*.25,1.22,0,.12,.12,.07);a.d(ja,kul(18,12),e*.25,1.22,.04,.075,.075,.045)}else{a.d(fu,kaps(.075,.32),e*.15,1.45,-.02,1,1,.7,0,0,-e*.16);a.d(ja,kaps(.04,.27),e*.15,1.45,.025,1,1,.5,0,0,-e*.16)}}
 // twarz
 const ey=m.k==='kar'?.78:m.k==='gwi'?.84:1.03,ex=m.k==='gwi'?.11:.13,ez=tw-(kan?0:.03);
 for(const e of[-1,1]){if(m.o==='wes')a.d(M.cza,new T.TorusGeometry(.055,.014,10,20,PI),e*ex,ey-.01,ez+.012);else{a.d(BIALKO,kul(22,16),e*ex,ey,ez,.07,.082,.03);a.d(ZREN,kul(18,12),e*ex+.004,ey-.004,ez+.022,.038,.048,.016);a.d(SWI('#fff',1.3),kul(8),e*ex-.012,ey+.02,ez+.036,.011,.011,.005)}if(m.o==='oku')a.d(M.cza,tor(.13,TAU,34),e*ex,ey,ez+.03,.092,.092,.09);a.d(MA('#f08a9a',{roughness:.9}),kul(14),e*(ex+.085),ey-.1,ez-(kan?.005:.02),.035,.024,.014)}
 if(m.o==='oku')a.d(M.cza,pud(),0,ey+.01,ez+.036,.07,.014,.014);
 {const uy=m.k==='kar'?.66:m.k==='gwi'?.73:.875,uz=kan?ez+.006:.338;a.d(M.cza,zmien(new T.TorusGeometry(.055,.011,10,22,PI),v=>{v.y*=-1}),0,uy,uz)}
 // czapki
 const hy=gy-.02;if(m.h==='czapka'){const q=LAK('#d8305c',{roughness:.6,clearcoat:.1});a.d(q,zmien(kul(30,18),v=>{v.y=max(v.y,0)}),0,hy-.05,0,.25,.2,.25);a.d(q,zmien(kul(26,10),v=>{v.z=max(v.z,-.1)}),0,hy-.04,.17,.19,.02,.21);a.d(M.bia,kul(12),0,hy+.15,0,.025)}
 else if(m.h==='cyl'){a.d(M.cza,wal(1,1,36),0,hy+.01,0,.27,.025,.27);a.d(M.cza,wal(1.04,1,36),0,hy+.16,0,.175,.3,.175);a.d(M.mal,wal(1,1,36),0,hy+.06,0,.182,.07,.182)}
 else if(m.h==='kok'){for(const e of[-1,1])a.d(M.wst,zmien(kul(20,14),v=>{const t=(v.x*e+1)/2;v.y*=.35+.75*t;v.z*=.5}),e*.11,hy+.05,.06,.12,.1,.1);a.d(M.wst,kul(14),0,hy+.05,.08,.045)}
 else if(m.h==='kor'){a.d(M.zlo,toc([[.17,0],[.19,.1],[.175,.1],[.155,0],[.17,0]],36),0,hy,0);for(let i=0;i<6;i++){const q=i/6*TAU;a.d(M.zlo,new T.ConeGeometry(.045,.11,10),cos(q)*.178,hy+.14,sin(q)*.178);a.d(M.mal,kul(10),cos(q)*.18,hy+.205,sin(q)*.18,.02)}}
 cialo.add(a.g());const rx=m.k==='kar'?.37:m.k==='gwi'?.3:.3,ry=m.k==='gwi'?.72:.66;g.rece=[-1,1].map(e=>{const r=new T.Group(),b=new Kup();b.d(fu,kaps(.062,.2),0,-.13,0);b.d(M.bia,kul(18,14),0,-.29,0,.085);r.add(b.g());r.position.set(e*rx,ry,0);r.e=e;cialo.add(r);return r});g.cialo=cialo;g.w=0;return g}
function maskA(g,d,t){g.w=max(0,g.w-d);const w=g.w>0,c=g.cialo;c.position.y=w?abs(sin(t*8))*.16:0;c.scale.set(1,1+.015*sin(t*2.4),1);c.rotation.z=w?.06*sin(t*8):.025*sin(t*1.6);g.rece.forEach(r=>{const m=r.e>0&&sin(t*.5)>.55;r.rotation.z=lp(r.rotation.z,w?r.e*(2.6+.25*sin(t*14)):m?r.e*(2.3+.35*sin(t*9)):r.e*.3,1-exp(-9*d))})}
function rozwBud(g){if(!EDY)brakBud(g);g.awans=[];g.alb=[];g.rep0=ZAP.rep;mowiT=0;if(ZAP.sk.mas&&!EDY){const m=maskG(ZAP.mas);m.position.set(g.w/2-.5,HB,-g.h/2+.5);m.rotation.y=-.3;m.scale.setScalar(.85);g.gr.add(m);g.mask=m}
 if(!g.P.kot&&g.ix>0&&!EDY){const o=kotG();SC.add(o);const c=los(g.cele.filter(c=>c.t==='-'&&!c.mv&&(c.j===0||c.j===g.h-1)))||g.cele[0];g.kot={t:'kot',o,x:c.x,y:HB,z:c.z,stan:'myje',tm:16+random()*6,ry:0};o.rz=g.kot}}
function rozwKrok(d,gra){if(!gra){if(G.stan==='koniec')fachKon();return}fachKrok(d);if(!G.nau){awarKrok(d);samJedzie()}brakKrok(d)}
function rozwPokaz(d){const g=G,t=g.t;for(const c of g.cele)if(c.zepO){dymA({children:c.zepO.children.slice(0,4)},t);c.zepO.userData.l.material.color.set(sin(t*10)>0?'#ff3020':'#401010').multiplyScalar(2)}if(g.fach)g.fach.g.position.y=g.fach.y||0;if(g.mask)maskA(g.mask,d,t);brakPokaz(t)}
// taśma transportowa sama oddaje kurierowi paczki, na które ktoś czeka
const naKur=(r,n)=>n?.t==='O'&&r.t==='kar'&&r.e>1&&!r.kot&&!G.kur&&G.stan==='gra'&&G.zam.some(z=>klucz(z.c)===klucz(r.c)&&z.gift===(r.e===3));
// zaklejona paczka sama zsuwa się ze stołu na taśmociąg, jeśli ktoś na nią czeka
function samJedzie(){const g=G;if(!ZAP.meb.tas||g.nau||g.stan!=='gra')return;for(const c of g.cele){if(!'TG'.includes(c.t)||c.it?.t!=='kar'||c.it.e<2||c.it.kot||c.kotna)continue;const r=c.it,z=g.zam.find(z=>klucz(z.c)===klucz(r.c)&&z.gift===(r.e===3));if(!z||g.gracze.some(p=>p.pra?.c===c))continue;for(const k in KIER){const[a,b]=KIER[k];for(const q of[c.ob(a,b)])if(q&&KIER[q.t]&&!q.it&&!(KIER[q.t][0]===-a&&KIER[q.t][1]===-b)){let n=q,i=0;while(n&&KIER[n.t]&&i++<30)n=n.ob(...KIER[n.t]);if(n?.t!=='O')continue;c.it=null;c.po=0;q.it=r;r.s=-.5;zd('dzw','bieg');return}}}}
window.rozwU_=rozwU;rozwU();
