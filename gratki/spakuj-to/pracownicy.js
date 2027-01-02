// ==== zatrudnieni pracownicy: każdy zna się na jednej rzeczy i co zmianę bierze wypłatę ====
// p = ile dodatkowo zarabia każda dobrze zrobiona rzecz, k = koszt zatrudnienia, w = wypłata za zmianę, od = od którego dnia sklep naprawdę kogoś takiego potrzebuje (wcześniej ×2)
const PRAC={
 mag:{post:8,n:'Lucjan',r:'magazynier',o:'Otwiera zaklejone pudła, a w fabryce uruchamia maszyny.',p:6,k:900,w:30,od:D(1)},
 kot:{post:12,n:'Ala',r:'opiekunka kota',o:'Wyjmuje kota z paczek i niesie na legowisko.',p:12,k:1000,w:30,od:D(4),gdy:P=>P.kot},
 zlo:{post:9,n:'Zbyszek',r:'złota rączka',o:'Naprawia wszystko, co się zepsuje, i wyciera pianę.',p:12,k:1500,w:40,od:D(4)},
 dos:{post:10,n:'Tadek',r:'dostawca',o:'Nosi gotowe paczki do kuriera.',p:9,k:1600,w:50,od:D(3)},
 pak:{post:11,n:'Marysia',r:'pakowaczka',o:'Składa kartony i zakleja pełne paczki.',p:13,k:2000,w:70,od:D(4)}};
const cenaP=i=>PRAC[i].k*(otwarty(PRAC[i].od)?1:2),dzisP=P=>Object.keys(PRAC).filter(i=>ZAP.sk.w[i]&&(!PRAC[i].gdy||PRAC[i].gdy(P)));
const PRK='#8b9098';
function dodajPrac(){const g=G;for(const id of dzisP(g.P)){const q=PRAC[id],t={mag:'N',kot:'C',zlo:'D',dos:'O',pak:'T'}[id],D=g.cele.filter(c=>c.t===t||id==='zlo'&&c.t==='E')[0]||g.cele[0];let b=null,w=99;for(let j=1;j<g.h-1;j++)for(let i=1;i<g.w-1;i++){if(staly(g.P.map[j][i]))continue;const x=i-(g.w-1)/2,z=j-(g.h-1)/2,s=hypot(x-D.x,z-D.z)+(([...g.gracze,...g.prac].some(p=>hypot(p.x-x,p.z-z)<.9))?9:0);if(s<w){w=s;b=[x,z]}}
  const o=ludz(q.post,PRK);SC.add(o);const p={i:9,g:o,post:q.post,kolor:PRK,x:b[0],z:b[1],vx:0,vz:0,v:0,wiw:0,ry:PI,rz:null,we:{x:0,y:0},zr:0,pra:null,rzut:0,cel:null,st:'',npc:id,zr_:0};g.prac.push(p);p.mozg=MOZG(p)}}
// droga po planszy: najkrótsza ścieżka z pola na pole obok celu
// omija stojących ludzi, a gdy się nie da, idzie mimo nich
const sciezka=(p,c,o)=>sciezka_(p,c,o,1)||sciezka_(p,c,o,0);
function sciezka_(p,c,obok,om){const g=G,W=g.w,H=g.h,s=round(p.x+(W-1)/2)+W*round(p.z+(H-1)/2),k=round(c.x+(W-1)/2),l=round(c.z+(H-1)/2),V_=new Int16Array(W*H).fill(-1),Q=[s];V_[s]=s;const mv=g.cele.filter(q=>q.mv),st=om?[...g.gracze,...g.prac].filter(q=>q!==p&&q.v<.3).map(q=>round(q.x+(W-1)/2)+W*round(q.z+(H-1)/2)):[];let e=-1;for(let n=0;n<Q.length;n++){const q=Q[n],i=q%W,j=q/W|0;if(abs(i-k)+abs(j-l)===obok){e=q;break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b,r=y*W+x;if(x<1||y<1||x>W-2||y>H-2||V_[r]>=0||st.includes(r))continue;const t=g.P.map[y][x];if(staly(t)&&t!=='|'||mv.some(m=>abs(m.x-(x-(W-1)/2))<.5&&abs(m.z-(y-(H-1)/2))<.9))continue;V_[r]=q;Q.push(r)}}if(e<0)return null;const D=[];for(;;){D.unshift([e%W-(W-1)/2,(e/W|0)-(H-1)/2]);if(e===V_[e])break;e=V_[e]}return D}
function*MOZG(p){const g=G,zaj=c=>c.kotna||c.zep||g.gracze.some(q=>!q.nieakt&&q.cel===c&&(q.v>.3||q.rz)||q.pra&&q.pra.c===c)||g.prac.some(q=>q!==p&&q.na===c),stoj=()=>{p.we.x=p.we.y=0};
 const naj=(f,o=p)=>{const L=g.cele.filter(f).map(c=>[c,hypot(c.x-o.x,c.z-o.z)]).sort((a,b)=>a[1]-b[1]);for(const[c]of L.slice(0,6))if(sciezka(p,c,1))return c;return null},wolny=t=>c=>c.t===t&&!c.it&&!zaj(c)&&!c.mv;
 const zar=()=>p.zr_++;
 function*czekaj(s){stoj();for(let t=0;t<s;t+=1/60)yield}
 // dojdź do celu (obok=1: stań przed szafką, 0: stań na polu); ok() przerywa, gdy robota zniknęła
 function*idz(c,obok=1,ok){p.na=c;let D=null,n=0,ut=0,lx=p.x,lz=p.z;for(let t=0;t<720;t++){if(ok&&!ok())break;if(--n<=0||!D){D=sciezka(p,c,obok);n=9;if(!D){stoj();yield;if(t>120)break;continue}}
   if(obok&&D.length<=1){const dx=c.x-p.x,dz=c.z-p.z,b=abs(dx)>abs(dz),r=b?D[0][1]-p.z:D[0][0]-p.x;if(abs(r)>.2){p.we.x=b?0:sign(r)*.7;p.we.y=b?sign(r)*.7:0;n=0;yield;continue}const l=hypot(dx,dz);if(p.cel===c&&(sin(p.ry)*dx+cos(p.ry)*dz)/l>.88){stoj();return true}p.we.x=dx/l;p.we.y=dz/l;n=0;yield;continue}
   if(!obok&&hypot(c.x-p.x,c.z-p.z)<.7){stoj();return true}
   const[x,z]=D[1]||[c.x,c.z],l=hypot(x-p.x,z-p.z)||1;p.we.x=(x-p.x)/l;p.we.y=(z-p.z)/l;if(l<.25)n=0;ut=hypot(p.x-lx,p.z-lz)<.004?ut+1:0;lx=p.x;lz=p.z;if(ut>25){const a=random()*TAU;for(let q=0;q<16;q++){p.we.x=sin(a);p.we.y=cos(a);yield}ut=0;n=0}yield}stoj();p.na=null;return false}
 function*ruch(c,ok){if(!c||!(yield*idz(c,1,ok)))return false;yield*czekaj(.12);if(p.cel!==c||ok&&!ok())return false;p.we.wez=1;yield;yield;p.na=null;return true}
 function*rob(c){let n=0;while(robota(p,c)&&n++<400){if(p.cel!==c&&!(yield*idz(c)))break;if(!p.pra)p.we.pra=1;yield}p.na=null}
 const blat=o=>naj(wolny('-'),o);
 const zam=(r,dar)=>g.zam.some(z=>klucz(z.c)===klucz(r.c)&&(dar==null||z.gift===dar));
 function*odloz(){const r=p.rz;if(!r)return;if(r.t==='kot')return yield*ruch(naj(c=>c.t==='C'));const c=blat();if(c)yield*ruch(c);else yield*czekaj(1)}
 // najpierw paczka dla klienta, który czeka najdłużej
 const pilna=f=>{for(const z of g.zam){const k=klucz(z.c),c=naj(c=>c.it&&c.it.c&&klucz(c.it.c)===k&&f(c));if(c)return c}return null};
 const lezy=new Map(),dawno=(r,s)=>{const k=r.e+':'+r.c?.length;const q=lezy.get(r);if(!q||q[0]!==k){lezy.set(r,[k,g.t]);return false}return g.t-q[1]>s};
 // czy ktoś może jeszcze coś do tej paczki dołożyć, bo jest też większe zamówienie z tym samym w środku
 const moze=r=>g.zam.some(z=>{if(z.c.length<=r.c.length)return false;const L=z.c.slice();return r.c.every(k=>{const i=L.indexOf(k);if(i<0)return false;L.splice(i,1);return true})});
 const ROB={
  *mag(){if(g.brak){const q=g.pod.find(q=>q.r.t==='dos'&&sciezka(p,q,0)),cel=q&&naj(c=>q.r.k==='kar'?c.t==='k':pustN(c)&&!(c.sk.tm>0));if(q&&cel){if(yield*idz(q,0,()=>g.pod.includes(q))){p.ry=atan2(q.x-p.x,q.z-p.z);p.cel=null;p.podn=q;yield;yield}p.na=null;if(p.rz?.t==='dos'){yield*ruch(cel);if(!p.rz)zar()}return true}const k=naj(c=>c.t==='k'&&c.pacz);if(k){if(yield*idz(k,1,()=>k.pacz))yield*rob(k);return true}}const c=naj(c=>c.t==='N'&&!c.sk.otw&&!zaj(c));if(!c){const m=naj(c=>c.ma&&!c.ma.s&&!c.ma.n&&!zaj(c));if(!m||!g.prad)return false;yield*czekaj(1);if(yield*idz(m,1,()=>!m.ma.s&&!m.ma.n))yield*rob(m);if(m.ma.s)zar();yield*czekaj(1.5);return true}if(yield*idz(c,1,()=>!c.sk.otw))yield*rob(c);if(c.sk.otw)zar();yield*czekaj(2.2);return true},
  *fach(){const c=p.napr;if(!p.gotow){let cz=0;yield*idz(c,1,()=>{if(hypot(c.x-p.x,c.z-p.z)<2.2)cz++;return c.zep&&cz<25});stoj();for(let n=0;c.zep&&n<260;n++){p.ry=atan2(c.x-p.x,c.z-p.z);p.cel=c;if(!p.pra)p.pra={c,z:'Z',cz:2.4};yield}p.pra=null;if(c.zep)odZep(c);yield*idz({x:p.x,z:(g.h-1)/2-1},0);p.gotow=1}yield*czekaj(1);return true},
  *kot(){const K=g.kot;if(!K||K.stan==='niesiony'||K.stan==='spi'||K.stan==='idzie')return false;yield*czekaj(.7);const c=kom(K.x,K.z),ok=()=>K.stan==='siedzi'||K.stan==='myje'||K.stan==='lezy';if(c?yield*ruch(c,ok):(yield*idz({x:K.x,z:K.z},0,ok))){if(!c){p.ry=atan2(K.x-p.x,K.z-p.z);p.we.wez=1;yield;yield}if(p.rz===K&&(yield*ruch(naj(c=>c.t==='C')||naj(wolny('-'))))&&!p.rz)zar()}return true},
  *zlo(){if(!g.prad){const c=naj(c=>c.t==='E');if(c){yield*czekaj(.8);if(yield*idz(c,1,()=>!g.prad)){yield*rob(c);if(g.prad)zar()}return true}}
   const q=g.pia.find(q=>q.t>.6&&sciezka(p,q,0));if(q){if(yield*idz(q,0,()=>g.pia.includes(q))){let n=0;while(g.pia.includes(q)&&n++<300){if(!p.pra){p.pra={c:null,q,z:'P',cz:1.5}}yield}if(!g.pia.includes(q))zar()}p.na=null;return true}
   const z_=naj(c=>c.zep);if(z_){if(yield*idz(z_,1,()=>z_.zep))yield*rob(z_);if(!z_.zep)zar();return true}
   const m_=naj(c=>c.ma?.s===2&&!zaj(c));if(m_){if(yield*idz(m_,1,()=>m_.ma.s===2))yield*rob(m_);if(m_.ma.s!==2)zar();return true}
   const c=naj(c=>c.t==='D'&&c.it&&(c.it.e===2||c.it.e===1&&c.prze>.3)&&!zaj(c));if(c){const ok=()=>c.it&&c.it.e>0;if(yield*ruch(c,ok)){const r=p.rz;if(r&&r.e<2)zar();if(r)yield*ruch(r.e===2?naj(c=>c.t==='X'):blat(c))}return true}return false},
  *dos(){if(g.kur)return false;const f=r=>r?.t==='kar'&&r.e>1&&zam(r,r.e===3)&&dawno(r,.3),c=pilna(c=>!KIER[c.t]&&!zaj(c)&&f(c.it));if(c){const r=c.it;if((yield*ruch(c,()=>c.it===r))&&p.rz===r){yield*ruch(naj(c=>c.t==='O'));if(!p.rz)zar()}return true}
   const q=g.pod.find(q=>f(q.r)&&sciezka(p,q,0));if(q){if(yield*idz(q,0,()=>g.pod.includes(q))){p.ry=atan2(q.x-p.x,q.z-p.z);p.cel=null;p.podn=q;yield;yield}p.na=null;if(p.rz){yield*ruch(naj(c=>c.t==='O'));if(!p.rz)zar()}return true}return false},
  *pak(){const f=c=>c.it?.t==='kar'&&c.it.e===1&&!c.it.kot&&c.it.c.length&&zam(c.it)&&dawno(c.it,moze(c.it)?7:.5),c=pilna(c=>!KIER[c.t]&&!zaj(c)&&f(c));if(c){const r=c.it;let T_=c;if(c.t!=='T'){T_=naj(wolny('T'));if(!T_)return false;if(!(yield*ruch(c,()=>c.it===r))||p.rz!==r)return true;yield*ruch(T_)}else yield*idz(c);
     if(T_.it!==r)return true;yield*rob(T_);if(r.e!==2)return true;zar();const G_=zam(r,true)&&!zam(r,false)?naj(wolny('G')):null;if(!(yield*ruch(T_,()=>T_.it===r)))return true;if(G_){yield*ruch(G_);if(G_.it===r){yield*rob(G_);yield*ruch(G_,()=>G_.it===r)}}if(p.rz)yield*ruch(blat(g.cele.find(c=>c.t==='O')));return true}
   if(g.cele.filter(c=>c.it?.t==='kar'&&c.it.e===1&&!c.it.c.length).length<1&&g.cele.filter(wolny('W')).length>1){const W=naj(wolny('W')),k=naj(c=>c.t==='k'&&c.kar!==0);if(W&&k){yield*ruch(k);const r=p.rz;if(r?.t!=='kar')return true;yield*ruch(W);if(W.it===r){yield*rob(W);if(r.e===1&&(yield*ruch(W,()=>W.it===r&&!r.c.length))&&p.rz===r){const b=blat(W);if(b)yield*ruch(b)}}yield*czekaj(1);return true}}return false}};
 const dom={x:p.x,z:p.z};let nic=0;yield*czekaj(.6+random());
 for(;;){if(g.stan!=='gra'){stoj();yield;continue}if(p.rz){yield*odloz();yield;continue}p.na=null;if(yield*ROB[p.npc]()){nic=0;yield*czekaj(.1);continue}if(++nic===8&&hypot(p.x-dom.x,p.z-dom.z)>1.2)yield*idz(dom,0);yield*czekaj(.15)}}
