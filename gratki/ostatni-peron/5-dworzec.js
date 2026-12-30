// ==== dworzec: hala z trzema peronami, hol, poczekalnia, przejście i pewna bardzo zwyczajna ściana ====
const ROZ=[['1','NOCNY EKSPRES'],['2','POCIĄG MGLISTY'],['3','SREBRNA STRZAŁA'],['6½','KSIĘŻYCOWY']];
function dworzec(){const s=new Swiat(-14,-40,108,82);s.am='#0c0f15';s.mg='#0b0e14';s.gm=.010;
 const NOC=S(new T.MeshStandardMaterial({color:'#0c1420',roughness:.2,metalness:.2,side:T.DoubleSide}),{k:'noc',konc:`float gx=abs(fract(wL.z*.9)-.5),gy=abs(fract(wL.x*.7)-.5);float kr=max(smoothstep(.455,.475,gx),smoothstep(.46,.48,gy));reflectedLight.directDiffuse+=vec3(.030,.048,.085)*(1.-kr)*(.7+.5*sin(wP.z*.21+wP.x*.13));reflectedLight.indirectSpecular*=1.-.8*kr;`});
 const ch={sc:M.sc.ceg,po:M.po.bet,su:null,listwa:null};
 const H=s.pok({id:'HAL',x:0,z:0,w:36,d:56,h:6,sc:M.sc.ceg,po:M.po.las,su:null,dol:[M.sc.zie,1.8],gzyms:M.bia,listwa:M.cza});
 const KRA=SK('#d8d2c0',{roughness:.7});
 [3,14,25].forEach((x,i)=>{s.pok({...ch,id:'TOR'+i,x,z:0,w:4,d:44,h:7.1,y:-1.1,kraw:M.sc.kam,nie:1});s.pok({id:'TUN'+i,x,z:-38,w:4,d:38,h:5.4,y:-1.1,sc:M.sc.ceg,po:M.po.bet,su:M.su.bet,listwa:null,nie:1})});
 const dol={dol:[M.sc.kaf,2.05],gzyms:M.bia};
 for(const x of[7,16,25])s.pok({id:'LUK',x,z:56,w:4,d:1,h:4.3,sc:M.sc.kam,po:M.po.las,su:M.su.tyn,listwa:null});
 s.pok({id:'HOL',x:4,z:57,w:28,d:19,h:8,sc:M.sc.tyn,po:M.po.szch,su:M.su.kas,...dol,dol:[M.sc.kam,2.6]});
 s.pok({id:'LUK',x:3,z:61,w:1,d:3,h:3.2,sc:M.sc.kam,po:M.po.szch,su:M.su.tyn,listwa:null});
 s.pok({id:'POC',x:-13,z:57,w:16,d:12,h:4.6,sc:M.sc.tyz,po:M.po.dre,su:M.su.tyn,dol:[M.sc.boa,1.4],gzyms:M.dre});
 s.pok({id:'LUK',x:32,z:62.5,w:1,d:3.5,h:3,sc:M.sc.kam,po:M.po.las,su:M.su.tyn,listwa:null});
 s.pok({id:'PAS',x:33,z:62,w:30,d:4.5,h:3.3,sc:M.sc.tyn,po:M.po.kaf,su:M.su.bet,dol:[M.sc.zie,2.1],listwa:M.cza});
 [36,41.5,47,55].forEach(x=>s.pok({id:'NIS',x,z:66.5,w:2.5,d:.5,h:2.6,sc:M.sc.ceg,po:M.po.kaf,su:M.su.bet,listwa:null}));
 // za ścianą
 s.pok({id:'SEKW',x:51.5,z:66.5,w:1.5,d:3.5,h:2.4,sc:M.sc.ceg,po:M.po.bet,su:M.su.bet,listwa:null});
 s.pok({id:'SEK',x:33,z:70,w:40,d:6,h:5.2,sc:M.sc.nie,po:M.po.szch,su:M.su.kas,dol:[M.sc.boa,1.6],gzyms:M.mos});
 s.pok({id:'TOR3',x:33,z:76,w:40,d:4,h:6.3,y:-1.1,sc:M.sc.nie,po:M.po.bet,su:M.su.kas,kraw:M.sc.kam,listwa:null,nie:1});
 s.pok({id:'TUN3',x:73,z:76,w:34,d:4,h:5.4,y:-1.1,sc:M.sc.ceg,po:M.po.bet,su:M.su.bet,listwa:null,nie:1});
 const k=s.K;
 // ---- dach hali: łuki ze stali i szkło, za którym jest noc ----
 const yl=x=>6+6.2*sqrt(max(0,1-((x-18)/18)**2));{const n=36,P=[],I=[];for(let j=0;j<=1;j++)for(let i=0;i<=n;i++){const x=18-18*cos(i/n*PI);P.push(x,yl(x)+.05,j*56)}for(let i=0;i<n;i++)I.push(i,i+1,i+n+1,i+1,i+n+2,i+n+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));k.d(NOC,g)}
 const luk=(o,r,n=26)=>rur(Array.from({length:n+1},(_,i)=>{const x=18-(18-o)*cos(i/n*PI);return[x,yl(x)-o,0]}),r,n*2,5);const LG=[luk(.12,.09),luk(.75,.06)];for(let z=.2;z<=56;z+=5.58){for(const g of LG)k.d(M.zie,g,0,0,z);for(let i=1;i<26;i++){const a=i/26*PI,b=(i+.5)/26*PI,x=18-17.88*cos(a),X=18-17.25*cos(b),x2=18-17.88*cos((i+1)/26*PI);k.d(M.zie,rur([[x,yl(x)-.12,0],[X,yl(X)-.75,0],[x2,yl(x2)-.12,0]],.028,2,4),0,0,z)}for(const x of[.12,35.88]){k.d(M.zie,pudR(.24,6,.3,.03),x,3,z);k.d(M.sc.kam,pudR(.5,.9,.6,.05),x,.45,z)}}
 for(let i=1;i<18;i++){const x=18-17.9*cos(i/18*PI);k.d(M.zie,pud(),x,yl(x)-.08,28,.07,.1,56)}
 for(const[z,ry]of[[0,0],[56,PI]]){const sh=new T.Shape();sh.moveTo(-18,0);for(let i=0;i<=40;i++){const x=-18+36*(1-cos(i/40*PI))/2;sh.lineTo(x,yl(x+18)-6)}sh.lineTo(18,0);const g=new T.ShapeGeometry(sh);const U=g.attributes.uv;for(let i=0;i<U.count;i++)U.setXY(i,U.getX(i)/2,U.getY(i)/2);k.d(M.sc.ceg,g,18,6,z,1,1,1,0,ry);for(const x of[-10,-5,5,10]){const h=x*x>50?2.1:3.2;k.d(NOC,plk(),18+x,6.5+h/2,z+(ry?-.03:.03),2.4,h,1,0,ry);for(const e of[-1.25,1.25])k.d(M.bia,pudR(.14,h+.2,.12,.02),18+x+e,6.5+h/2,z+(ry?-.05:.05));for(const e of[0,1])k.d(M.bia,pudR(2.7,.14,.14,.02),18+x,6.5+e*h,z+(ry?-.05:.05))}}
 // portale tuneli
 for(const x of[5,16,27]){for(const e of[-1,1])k.d(M.sc.kam,pudR(.6,5.4,.5,.05),x+e*2.25,1.6,.12);k.d(M.sc.kam,pudR(5.2,.6,.6,.05),x,4.6,.14);k.d(M.sc.kam,pudR(.6,.9,.7,.05),x,4.7,.18);RZ.tory(s,x+.45,43.6,x+.45,-38);RZ.zderzak(s,x+.45,43.4,PI);for(let z=-6;z>-37;z-=8)LAM.tuba(s,x+1.8,3,z,PI/2,{L:.5,i:2.2,r:7,k:'#ffb060'})}
 // krawędzie peronów: jasna płyta i żółta linia
 for(const[x,e]of[[7,1],[18,1],[29,1],[3,-1],[14,-1],[25,-1]]){k.d(KRA,pudR(.5,.06,44,.015),x+e*.2,-.02,22);k.d(M.zol,pud(),x+e*.72,.003,22,.09,.006,44)}for(const x of[5,16,27])k.d(KRA,pudR(4.4,.06,.5,.015),x,-.02,44.2);
 // wiaty peronów
 for(const[i,x]of[[0,10.5],[1,21.5],[2,32.5]]){k.d(M.zie,pudR(4.6,.12,38,.03),x,4.15,23);k.d(M.dre,pudR(4.3,.03,37.8,.01),x,4.07,23);for(const e of[-1,1]){k.d(M.zie,pudR(.08,.42,38,.02),x+e*2.3,4.1,23);for(let z=4.4;z<42;z+=.42)k.d(M.zie,zap('zab',()=>zmien(wal(1,.2,6),v=>{v.x*=.35})),x+e*2.3,3.83,z,.1,.16,.13)}
  for(let z=6;z<42;z+=8)RZ.slup(s,x,z,4.5,{r:.13});for(let z=10;z<42;z+=8){LAM.klosz(s,x-1,3.1,z,{dl:.7,i:7.5});LAM.klosz(s,x+1,3.1,z,{dl:.7,i:7.5})}
  RZ.lawka(s,x-.75,14,-PI/2);RZ.lawka(s,x+.75,14,PI/2);RZ.lawka(s,x-.75,30,-PI/2);RZ.lawka(s,x+.75,30,PI/2);RZ.kosz(s,x,17.4);RZ.kosz(s,x,33.4);
  for(const z of[9.8,33.8]){const t=tabl(`PERON ${i+1}`,1.7,.42,{dwie:1,sw:1.05,f:150});t.position.set(x,3.45,z);s.G.add(t);for(const e of[-1,1])k.d(M.zel,wal(1,1,6),x+e*.7,3.88,z,.012,.45,.012)}
  RZ.zegar(s,x,3.35,21.6,0,.3,{dwa:1,wys:.45});
  // tablica pociągu na początku peronu
  const T_=tabl(`${ROZ[i][1]}\nTOR ${i+1}`,2.1,.8,{w:640,h:256,f:58,bg:POCM[i][0],k:'#f4e8c8',ram:POCM[i][2],sw:.95});T_.position.set(x-.4,3.1,43.6);s.G.add(T_);for(const e of[-1,1]){k.d(M.zel,wal(1,1,8),x-.4+e*.95,1.8,43.6,.04,3.6,.04);k.d(M.zel,wal(1,1.5,12),x-.4+e*.95,.05,43.6,.1,.1,.1);s.blo(x-.4+e*.95,43.6,.15,.15,{wys:.5})}}
 // ---- plac przed peronami ----
 RZ.zegar(s,18,7.6,49.6,PI,.95,{dwa:1,wys:3.6});s.tab=tablO(s,18,5.9,55.4,PI,6.4,2.5);
 for(const x of[6,18,30])LAM.kula(s,x,4.9,50,{dl:4+(x===18?0:-1.4),i:15,r:15});for(const x of[12,24])LAM.kula(s,x,5.2,47,{dl:4.4,i:10,r:13});
 for(const x of[10,18,26])s.lam(x,10,28,'#5f7fae',9,{r:26,po:0});s.lam(18,10,8,'#5f7fae',8,{r:22,po:0});for(let z=5;z<44;z+=9){LAM.kinkiet(s,.02,3.6,z,PI/2,{i:6,r:10});LAM.kinkiet(s,35.98,3.6,z+3,-PI/2,{i:4,r:8})}for(const x of[10.5,21.5,32.5])LAM.tuba(s,x,3.7,4.4,0,{i:7,r:10});
 RZ.automat(s,1.2,47,PI/2,0);RZ.automat(s,1.2,48.1,PI/2,1);RZ.automat(s,1.2,49.2,PI/2,2);RZ.budka(s,1.3,52.4,PI/2);RZ.budka(s,1.3,53.8,PI/2);RZ.lawka(s,13.5,54.9,PI,2.2);RZ.lawka(s,22.5,54.9,PI,2.2);RZ.kosz(s,15,55.2);RZ.wozek(s,33.6,47.6,.3);RZ.wozek(s,32.2,53.6,1.35);
 // kiosk
 {const x=33.2,z=50.6;k.na(x,0,z,-PI/2);k.d(M.zie,pudR(2.9,1,1.9,.04),0,.5,0);k.d(M.zie,pudR(2.9,.5,1.9,.04),0,2.5,0);for(const e of[-1,1])for(const q of[-1,1])k.d(M.zie,pudR(.1,1.4,.1,.02),e*1.38,1.6,q*.88);k.d(M.zie,pudR(3.3,.1,2.3,.04),0,2.78,0);k.d(M.dre2,pudR(2.9,.05,.4,.01),0,1.02,1.05);k.d(M.szk,plk(),0,1.65,.9,2.7,1.25,1);k.d(M.dre,pud(),0,1.65,-.85,2.7,1.3,.03);for(let i=0;i<22;i++)k.d(SKO[i%6].clone===0?M.pap:[M.pap,M.czw,M.nie,M.zol,M.bia][i%5],pudR(.2,.28,.01,.002),-1.2+(i%11)*.24,1.32+floor(i/11)*.42,-.8,1,1,1,-.1);for(let i=0;i<9;i++)k.d([M.pap,M.bia,M.pap,M.czw][i%4],pudR(.3,.02+.05*hs(i,6),.22,.004),-1.2+i*.3,1.08,1.05);k.na(0,0,0);kol(s,x,z,2.9,2.1,-PI/2,{wys:3});const t=tabl('PRASA  •  BILETY  •  HERBATA',2.7,.34,{f:120,bg:'#123c30',k:'#f0dca0',sw:1.1});t.position.set(x-.98,2.5,z);t.rotation.y=-PI/2;s.G.add(t);s.lam(x-1.2,2,z,'#ffcf90',4,{r:6});k.d(LM.zw,kul(12),x,2.15,z,.09)}
 for(const[x,t]of[[7,'HOL'],[16,'KASY'],[25,'POCZEKALNIA']]){const g=tabl(t,2.2,.42,{sw:1.05});g.position.set(x+2,4.75,55.9);g.rotation.y=PI;s.G.add(g)}
 for(const[x,n]of[[4.6,0],[13.4,2],[22.8,3],[31.6,1]])RZ.plakat(s,x,2.7,56,PI,n,1.05,1.5);for(const[z,n]of[[46,5],[8,1],[24,4],[38,2]])RZ.plakat(s,36,2.7,z,-PI/2,n,1.05,1.5);for(const[z,n]of[[10,3],[27,0],[40,4]])RZ.plakat(s,0,2.7,z,PI/2,n,1.05,1.5);
 for(let z=6;z<44;z+=6)RZ.skrzynia(s,.75,z,.1*hs(z|0,2),.7+hs(z|0,3)*.3,.6+hs(z|0,5)*.4,.6);RZ.rury(s,[[.12,5,1],[.12,5,20],[.12,5,55]],.06);RZ.rury(s,[[.12,4.8,1],[.12,4.8,20],[.12,4.8,55]],.04,M.rdz);
 // ---- hol ----
 for(const x of[10,18,26])for(const z of[62,71])LAM.kula(s,x,5.4,z,{dl:2.1,i:14,r:13});
 for(const x of[9.5,14.5,21.5,26.5])for(const z of[60,73.5])RZ.slup(s,x,z,8,{kam:M.sc.kam,r:.36});
 RZ.zegar(s,18,6.1,57.05,0,.8);{const t=tabl('NIC NIE JEDZIE DONIKĄD BEZ BILETU',5.4,.4,{f:120,bg:'#2a2018',k:'#d8c490',ram:'#8a6a34'});t.position.set(18,4.85,57.06);s.G.add(t)}
 // kasy na zachodniej ścianie, dalej od przejścia
 {const X=4;k.d(M.dre,pudR(.7,1.05,8,.03),X+.35,.52,70.6);k.d(M.sc.kam,pudR(.85,.06,8.1,.02),X+.38,1.07,70.6);k.d(M.dre,pudR(.3,.6,8,.03),X+.15,2.9,70.6);s.blo(X+.35,70.6,.72,8,{wys:1.1});for(let i=0;i<4;i++){const z=67.6+i*2;k.d(M.dre,pudR(.28,1.6,.24,.02),X+.14,1.85,z-1);k.d(i===1?SWI('#ffdf9e',.75):SK('#1a1712'),plk(),X+.06,1.86,z,1.76,1.5,1,0,PI/2);k.d(M.szk,plk(),X+.26,1.86,z,1.76,1.5,1,0,PI/2);for(let q=0;q<7;q++)k.d(M.mos,wal(1,1,6),X+.28,1.86,z-.75+q*.25,.012,1.5,.012);const t=tabl(i===1?`KASA ${i+1}`:'ZAMKNIĘTE',1.1,.26,{f:130,bg:i===1?'#14304a':'#3a1a1a',sw:i===1?1.2:.5});t.position.set(X+.34,2.86,z);t.rotation.y=PI/2;s.G.add(t)}k.d(M.dre,pudR(.28,1.6,.24,.02),X+.14,1.85,74.6);s.lam(X+1,1.9,69.6,'#ffd48a',3,{r:5,po:0});for(let i=0;i<5;i++){const z=66.8+i*1.9;k.d(M.mos,toc([[.14,0],[.14,.02],[.03,.05],[.02,.9],[.035,.92],[0,.95]],14),X+2,0,z);if(i<4)k.d(M.czw,rur([[X+2,.86,z],[X+2,.68,z+.95],[X+2,.86,z+1.9]],.02,10,6));s.blo(X+2,z,.2,.2,{wys:1})}}
 for(const z of[64.4,68.8])for(const x of[14,18,22]){RZ.lawka(s,x,z,0,2.4);RZ.lawka(s,x,z+.75,PI,2.4)}
 // wejście: drzwi z mlecznym szkłem, za nimi latarnie i śnieg
 {const t=ctx(plo(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c2c48');g.addColorStop(.75,'#5a6f92');g.addColorStop(1,'#a8b6cc');c.fillStyle=g;c.fillRect(0,0,w,h);const q=c.createRadialGradient(180,90,2,180,90,80);q.addColorStop(0,'#ffe2a8');q.addColorStop(1,'#ffe2a800');c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<110;i++){c.fillStyle=`rgba(230,238,255,${.2+hs(i,3)*.5})`;c.beginPath();c.arc(hs(i,1)*w,hs(i,2)*h,.8+hs(i,4)*2.2,0,TAU);c.fill()}})),m=new T.MeshBasicMaterial({map:t,color:'#9aa4b4'});for(const x of[12,18,24]){k.d(m,plk(),x,1.6,75.96,2.8,3.2,1,0,PI);k.d(M.szk,plk(),x,1.6,75.9,2.8,3.2,1,0,PI);for(const e of[-1.45,-.04,.04,1.45])k.d(M.dre,pudR(.12,3.3,.14,.02),x+e,1.65,75.9);for(const y of[.15,1.05,2.4,3.25])k.d(M.dre,pudR(2.9,y===.15?.3:.09,.12,.02),x,y,75.9);for(const e of[-.14,.14])k.d(M.mos,rur([[x+e,.95,75.82],[x+e,1,75.74],[x+e,1.3,75.74],[x+e,1.35,75.82]],.015,10,6));s.lam(x,1.9,75.2,'#8ea6d0',2.6,{r:6,po:0})}const q=tabl('WYJŚCIE OTWIERAMY O 5:00',3.2,.36,{f:130,sw:.9});q.position.set(18,3.75,75.9);q.rotation.y=PI;s.G.add(q)}
 RZ.automat(s,31.4,58.8,-PI/2,1);RZ.automat(s,31.4,59.9,-PI/2,0);RZ.szafki(s,31.7,70.5,-PI/2,8,.5);RZ.plakat(s,32,2.2,74.6,-PI/2,1);{const t=tabl('PRZECHOWALNIA',2.4,.34,{f:140});t.position.set(31.94,2.35,70.5);t.rotation.y=-PI/2;s.G.add(t)}stos(s,30.6,67.6,.3,3);
 {const t=tabl('PERONY  4 – 7',2.2,.4,{sw:1.05});t.position.set(31.9,3.45,64.25);t.rotation.y=-PI/2;s.G.add(t);const q=tabl('ZAMKNIĘTE DO ODWOŁANIA',2,.2,{f:130,bg:'#7a5a10',k:'#17120a',w:1400,h:140});q.position.set(31.9,3.1,64.25);q.rotation.y=-PI/2;s.G.add(q);const g=tabl('POCZEKALNIA',2.2,.38,{sw:1.05});g.position.set(4.08,3.55,62.5);g.rotation.y=PI/2;s.G.add(g)}
 // ---- poczekalnia ----
 for(const x of[-9.5,-5,-.5])for(const z of[60,66])LAM.klosz(s,x,2.9,z,{dl:1.3,i:7});for(const x of[-10.5,-7,-3.5]){RZ.lawka(s,x,60.6,0,2.4);RZ.lawka(s,x,61.35,PI,2.4);RZ.lawka(s,x,65.2,0,2.4)}RZ.stol(s,.6,67.4);RZ.krzes(s,-.3,67.3,PI/2+.2);RZ.krzes(s,1.4,67.5,-PI/2);RZ.stol(s,-2.4,67.6);RZ.krzes(s,-3.3,67.6,PI/2);
 {const x=-12.3,z=63;k.d(M.sc.kaf,pudR(1,2.4,1.6,.06),x,1.2,z);k.d(M.mos,pudR(.04,.5,.6,.02),x+.51,.7,z);k.d(SWI('#ff8a30',1.1),pudR(.03,.08,.4,.01),x+.525,.56,z);k.d(M.sc.kaf,pudR(1.1,.16,1.7,.04),x,2.45,z);k.d(M.sc.kaf,pudR(.6,2.2,.7,.04),x-.1,3.6,z);s.blo(x,z,1,1.6,{wys:3});s.lam(x+1.2,.8,z,'#ff9a48',3.4,{r:6,po:0})}
 RZ.zegar(s,-5,3.4,57.08,0,.36);[0,1,4,5].forEach((n,i)=>RZ.plakat(s,-11+i*3.6,2.35,57,0,n));for(const x of[-9,-3])RZ.grzej(s,x,68.8,PI,1.8);stos(s,-12.2,67.6,.2,3);stos(s,2.2,58,0,2);RZ.kosz(s,2.4,59.4);
 for(const x of[-9,-3]){k.d(NOC,plk(),x,2.5,68.96,2.2,2.1,1,0,PI);for(const e of[-1.15,0,1.15])k.d(M.bia,pudR(.1,2.3,.12,.02),x+e,2.5,68.93);for(const y of[1.4,2.7,3.6])k.d(M.bia,pudR(2.4,.1,.12,.02),x,y,68.93)}
 // ---- przejście do zamkniętych peronów ----
 for(let i=0;i<7;i++)LAM.tuba(s,35+i*4.3,3.12,64.2,0,{gr:i===4||i===1?1:0,off:i===5,i:5,r:8});[[37.25,'4'],[42.75,'5'],[48.25,'6'],[56.25,'7']].forEach(([x,n])=>{const t=tabl(n,.62,.62,{w:256,f:190,bg:'#f0ead8',k:'#14304a',ram:'#14304a'});t.position.set(x,2.92,66.44);t.rotation.y=PI;s.G.add(t);k.d(M.sc.kam,pudR(2.9,.2,.2,.03),x,2.6,66.48);for(const e of[-1,1])k.d(M.sc.kam,pudR(.2,2.6,.2,.03),x+e*1.32,1.3,66.48);for(let i=0;i<2;i++)k.d(M.dre2,pudR(2.7,.16,.04,.01),x,1+i*.7,66.4,1,1,1,0,0,(i?-1:1)*.13)});
 RZ.rury(s,[[33,3.05,62.12],[48,3.05,62.12],[62.9,3.05,62.12]],.07);RZ.rury(s,[[33,2.85,62.1],[50,2.85,62.1],[62.9,2.85,62.1]],.04,M.rdz);RZ.lawka(s,45.4,62.6,0,1.8);RZ.gazety(s,50,64,9,2.4);RZ.skrzynia(s,60.6,63,.1);RZ.skrzynia(s,61.4,64,.3,.9,.9,.8);RZ.skrzynia(s,60.9,65.2,-.2);for(const[x,n]of[[36,3],[40,5],[53,2],[58,0]])RZ.plakat(s,x,1.6,62.04,0,n,.7,1,{st:1});RZ.plakat(s,45.2,1.6,66.46,PI,1,.7,1,{st:1});
 {const x=62.6;for(let i=0;i<16;i++)k.d(M.zel,wal(1,1,8),x,1.6,62.2+i*.28,.022,3.2,.022);for(const y of[.3,1.6,2.9])k.d(M.zel,pudR(.05,.06,4.5,.01),x,y,64.25);s.blo(x,64.25,.2,4.5,{wys:1})}
 // ta ściana
 {const g=new Kup();g.sc(M.sc.zie,[53,0,66.5],[-1.5,0,0],[0,2.1,0],-53/2,0);g.sc(M.sc.tyn,[53,2.1,66.5],[-1.5,0,0],[0,.3,0],-53/2,1.05);g.d(M.dre,pud(),52.25,2.1,66.475,1.5,.07,.05);g.d(M.cza,pud(),52.25,.075,66.48,1.5,.15,.035);s.sci=g.g(0);s.G.add(s.sci);k.d(SK('#14304a',{roughness:.5}),plk(),52.25,1.72,66.462,.001,.001,1,0,PI);const q=tabl('6 ½',.2,.09,{w:256,h:116,f:70,bg:'#3a5a4c',k:'#5f8272'});q.scale.setScalar(.8);q.position.set(52.25,.6,66.47);q.rotation.y=PI;s.sci.add(q)}
 // ---- peron sześć i pół ----
 for(let x=37;x<72;x+=6)LAM.kula(s,x,3.3,73,{dl:1.6,i:9,k:'#c8b4ff'});for(let x=40;x<72;x+=6)RZ.slup(s,x,73.6,5.2,{r:.14,m:M.mos});RZ.tory(s,33,77.55,106,77.55);RZ.lawka(s,46,70.7,0,2.2);RZ.lawka(s,60,70.7,0,2.2);RZ.zegar(s,52.2,3.5,70.08,0,.5,{st:6.5});RZ.regal(s,42,70.35,0,2.4);RZ.regal(s,64,70.35,0,2.4,{wal:1});stos(s,56,71,.2,4);RZ.wozek(s,69,72,.4);k.d(KRA,pudR(40,.06,.5,.015),53,-.02,75.8);for(let x=77;x<106;x+=8)LAM.tuba(s,x,3,79.6,0,{L:.5,i:2.2,r:7,k:'#b090ff'});for(const x of[49,57]){const t=tabl('PERON  6 ½',2,.46,{bg:'#17102a',k:'#e0c070',ram:'#c79a3c',sw:1});t.position.set(x,3.5,70.06);s.G.add(t)}
 for(let i=0;i<5;i++)k.d(M.tka,zap('kot',()=>zmien(new T.PlaneGeometry(1.2,2.6,14,1),v=>{v.z=.06*sin(v.x*22)})),35+i*8.8,3.2,70.05);
 s.buduj();
 s.P=[new Pociag(s,5.45,22,0,0,1),new Pociag(s,16.45,22,0,1,1),new Pociag(s,27.45,22,0,2,1),new Pociag(s,53,77.55,-PI/2,3,-1)];
 s.start=[[18,59.4,0],[16.6,59.6,0],[19.4,59.6,0]];return s}
