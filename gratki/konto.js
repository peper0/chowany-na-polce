// Gratki: konto z nickiem i hasłem, bez e-maila. Zapisy gier są te same na każdym urządzeniu.
// Z nicku i hasła powstaje numer konta i klucz. Na serwer idą tylko zaszyfrowane zapisy, nigdy nick ani hasło.
{const{T,lacz}=GRATKI,LS=localStorage,GRY={'spakuj-to':['spakuj-to','spakuj-to-poprzednia'],goldenki:['goldenki'],'epidemia-kupy':['epidemia-kupy-2'],'chowany-na-polce':['chowany-sklep','chowany-opowiesc','chowany-zagadki','chowany-wersje','chowany-final','chowany-imie','chowany-smak'],'symulator-polski':['symulator-polski'],'ostatni-klient':['ostatni-klient'],'piesn-wieloryba':['piesn-wieloryba-1'],strona:['gratki-oceny','gratki-numer']},
 SER=window.GRATKI_KONTO_WS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],te=new TextEncoder(),td=new TextDecoder(),
 czyt=k=>{try{return JSON.parse(LS.getItem(k))}catch{return null}},pisz=(k,v)=>{try{LS.setItem(k,JSON.stringify(v));return true}catch{return false}},
 b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),hex=u=>Array.from(u,b=>b.toString(16).padStart(2,'0')).join(''),
 bierz=g=>{const o={};for(const k of GRY[g]){const v=LS.getItem(k);if(v!==null)o[k]=v}return o},pelne=o=>!!o&&Object.keys(o).length>0,
 wstaw=(g,o)=>{for(const k of GRY[g])if(typeof o?.[k]==='string')LS.setItem(k,o[k]);else LS.removeItem(k)},
 skrot=o=>{const s=JSON.stringify(Object.keys(o).sort().map(k=>[k,o[k]]));let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31+c|0}return s.length+'.'+(a>>>0).toString(36)+(b>>>0).toString(36)},
 norm=n=>n.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase(),sha=async s=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s)))).slice(0,32),
 klucz=async(n,h)=>{const m=await crypto.subtle.importKey('raw',te.encode(h.normalize('NFKC')),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('gratki-konto|'+norm(n)),iterations:310000},m,512));return{id:hex(b.subarray(0,16)),key:b64(b.subarray(32))}},
 aes=k=>crypto.subtle.importKey('raw',ub(k),'AES-GCM',false,['encrypt','decrypt']),
 szyfr=async(a,g,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(g)},a,te.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return b64(r)},
 odszyfr=async(a,g,s)=>{try{const u=ub(s),o=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12),additionalData:te.encode(g)},a,u.subarray(12))));return o&&typeof o.t==='number'&&o.k&&typeof o.k==='object'?o:null}catch{return null}};
// połączenie z kontem: gry = których zapisów słuchać, na = co zrobić z zapisem z konta
const polacz=(id,a,gry,na,dod=[])=>{const L=SER.map(adr=>{const s={t:{},got:false,on:false,inne:{},last:0};let pr=0;const w=lacz({adr,max:900000,sub:[...gry.map(g=>T+'konta/'+id+'/'+g),...dod],stan:o=>{s.on=o;if(!o){s.got=false;s.t={}}},gotowe:()=>{const cz=()=>setTimeout(()=>{if(!s.on)return;if(pr||Date.now()-s.last<700)return cz();s.got=true;na()},900);cz()},
  msg:async(t,v)=>{s.last=Date.now();if(dod.includes(t)){s.inne[t]=v;return}const g=t.split('/').pop();if(!gry.includes(g)||!v)return;pr++;const o=await odszyfr(a,g,v);pr--;if(!o)return;s.t[g]=Math.max(s.t[g]||0,o.t);na(g,o)}});s.w=w;return s});
 return{L,gotowe:()=>L.some(s=>s.got),wszystkie:()=>L.every(s=>s.got),stop:()=>L.forEach(s=>s.w.stop()),async wyslij(g,o,tylko){const m=await szyfr(a,g,o);for(const s of L)if(s.on&&(!tylko||tylko(s)))s.w(T+'konta/'+id+'/'+g,m,1)},nick(h){for(const s of L)if(s.on)s.w(T+'nicki/'+h,'1',1)}}};
// ---- pilnowanie zapisów, gdy ktoś jest zalogowany ----
const gra=GRATKI.gra,start=Date.now();let P=null,A=null,ID=null,zmiana=()=>{},kon={},czeka=null,chodzi=false,mb=null,brudP=false;const ost={};
const K=()=>czyt('gratki-konto'),brud=(k,g)=>{const o=bierz(g),q=k.s[g];return q?skrot(o)!==q.h:pelne(o)};
const wez=(g,o)=>{const k=K();if(!k||k.id!==ID)return;wstaw(g,o.k);k.s[g]={b:o.t,h:skrot(bierz(g))};pisz('gratki-konto',k);delete kon[g]};
const odnow=()=>{let r=0;try{r=+sessionStorage.getItem('gratki-odnow')||0;if(Date.now()-r<45000)return false;sessionStorage.setItem('gratki-odnow',Date.now())}catch{return false}Storage.prototype.setItem=()=>{};location.reload();return true};
function przyszlo(g,o){const k=K();if(!k||k.id!==ID)return;if(g){const q=k.s[g],b=q?.b||0;if(o.t>b){const tu=bierz(g);if(skrot(tu)===skrot(o.k)){k.s[g]={b:o.t,h:skrot(tu)};pisz('gratki-konto',k);if(gra)mb=o.t}
 else if(gra){if(!brudP&&Date.now()-start<10000&&!sessionStorage.getItem('gratki-odnow-'+o.t)){try{sessionStorage.setItem('gratki-odnow-'+o.t,1)}catch{}wez(g,o);if(!odnow())mb=null}else czeka=o}
 else if(brud(k,g)&&g!=='strona')kon[g]=o;else wez(g,o)}}zmiana();if(!g)pilnuj()}
async function pilnuj(teraz){if(chodzi||!P)return;chodzi=true;try{for(const g of gra?[gra]:Object.keys(GRY)){const k=K();if(!k||k.id!==ID)break;if(!P.gotowe()||kon[g]||(gra&&czeka))continue;const o=bierz(g),q=k.s[g];if(brud(k,g)){if(!teraz&&Date.now()-(ost[g]||0)<12000)continue;ost[g]=Date.now();const t=Math.max(Date.now(),(q?.b||0)+1);k.s[g]={b:t,h:skrot(o)};pisz('gratki-konto',k);if(gra)mb=t;await P.wyslij(g,{t,k:o})}
 else if(q&&P.L.some(s=>s.got&&(s.t[g]||0)<q.b)&&Date.now()-(ost[g]||0)>5000){ost[g]=Date.now();await P.wyslij(g,{t:q.b,k:o},s=>s.got&&(s.t[g]||0)<q.b)}}}finally{chodzi=false}zmiana()}
const wlacz=async()=>{const k=K();if(!k||P)return;ID=k.id;A=await aes(k.key);if(gra){brudP=brud(k,gra);mb=k.s[gra]?.b??null}P=polacz(ID,A,gra?[gra]:Object.keys(GRY),przyszlo);zmiana()};
setInterval(()=>pilnuj(),4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)return void pilnuj(true);const k=K();if(!gra||!k||k.id!==ID)return;if(czeka&&!brud(k,gra)){const o=czeka;czeka=null;wez(gra,o);odnow()}else if(!czeka&&(k.s[gra]?.b??null)!==mb&&!brud(k,gra))odnow()});addEventListener('pageshow',e=>{if(e.persisted)pilnuj(true)});
// ---- zakładanie konta, logowanie i wylogowanie (tylko na stronie z grami) ----
const czekaj=(f,ms)=>new Promise(r=>{const t0=Date.now(),i=setInterval(()=>{if(f()||Date.now()-t0>ms){clearInterval(i);r(f())}},60)});
async function sprawdz(n,h){const k=await klucz(n,h),a=await aes(k.key),nt=T+'nicki/'+await sha('gratki|'+norm(n)),R={},p=polacz(k.id,a,Object.keys(GRY),(g,o)=>{if(g&&(!R[g]||o.t>R[g].t))R[g]=o},[nt]);await czekaj(()=>p.wszystkie(),9000);const ok=p.gotowe(),nick=p.L.some(s=>s.inne[nt]);return{...k,a,R,p,ok,nick,jest:Object.keys(R).length>0,nh:nt.split('/').pop()}}
const gosc=()=>Object.fromEntries(Object.keys(GRY).map(g=>[g,bierz(g)])),stan=(n,k,s)=>({n:n.trim(),id:k.id,key:k.key,s});
GRATKI.konto={GRY,K,na:f=>{zmiana=f},kon:()=>kon,gotowe:()=>!!P?.gotowe(),
 zapisane(){const k=K();if(!k||!P)return false;return Object.keys(GRY).every(g=>{if(brud(k,g))return false;const b=k.s[g]?.b;return!b||P.L.some(s=>(s.t[g]||0)>=b)})},
 async zaloz(n,h){const x=await sprawdz(n,h);if(!x.ok){x.p.stop();return'siec'}if(x.nick||x.jest){x.p.stop();return'zajety'}const d=gosc();pisz('gratki-gosc',d);x.p.nick(x.nh);const s={},t=Date.now();if(!pelne(d.strona))d.strona={'gratki-oceny':'{}'};wstaw('strona',d.strona);for(const g in GRY)if(pelne(bierz(g))){s[g]={b:t,h:skrot(bierz(g))};await x.p.wyslij(g,{t,k:bierz(g)})}
  const jest=await czekaj(()=>x.p.L.some(q=>q.t.strona>=t),6000);x.p.stop();if(!jest)return'siec';pisz('gratki-konto',stan(n,x,s));await wlacz();return'ok'},
 // pytaj(gry) dostaje listę gier, które są też na tym urządzeniu, i oddaje te, które mają pochodzić stąd
 async zaloguj(n,h,pytaj){const x=await sprawdz(n,h);if(!x.ok){x.p.stop();return'siec'}if(!x.jest){x.p.stop();return x.nick?'haslo':'brak'}x.p.nick(x.nh);x.p.stop();const d=gosc(),st=czyt('gratki-stan-'+x.id);let s={},stad=[];if(!st){const l=Object.keys(GRY).filter(g=>g!=='strona'&&pelne(d[g])&&(g!=='chowany-na-polce'||Object.keys(d[g]).some(k=>!/imie|smak/.test(k)))&&(!x.R[g]||skrot(d[g])!==skrot(x.R[g].k))).map(g=>({g,konto:!!x.R[g]}));if(l.length)stad=await pytaj(l)}
  pisz('gratki-gosc',d);if(st){s=st.s;for(const g in GRY)wstaw(g,st.d[g])}else for(const g in GRY)if(stad.includes(g)){if(x.R[g])s[g]={b:x.R[g].t,h:''}}else{wstaw(g,x.R[g]?.k);if(x.R[g])s[g]={b:x.R[g].t,h:skrot(bierz(g))}}
  if(!pisz('gratki-konto',stan(n,x,s)))return'miejsce';LS.removeItem('gratki-stan-'+x.id);await wlacz();return'ok'},
 async wyloguj(){await pilnuj(true);await czekaj(()=>GRATKI.konto.zapisane(),2500);const k=K();if(k){pisz('gratki-stan-'+k.id,{s:k.s,d:gosc()});const d=czyt('gratki-gosc')||{};for(const g in GRY)wstaw(g,d[g]);LS.removeItem('gratki-konto');LS.removeItem('gratki-gosc')}P?.stop();P=null;ID=null;kon={}},
 wybierz(g,zKonta){const o=kon[g];if(!o)return;if(zKonta)wez(g,o);else{const k=K();k.s[g]={b:o.t,h:''};pisz('gratki-konto',k);delete kon[g];ost[g]=0}pilnuj(true);zmiana()}};
wlacz()}
