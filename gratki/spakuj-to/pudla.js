// ==== zaklejone pudła dziadka: nikt nie wie, co jest w środku ====
const ETPUD=['RÓŻNE','NIE RUSZAĆ!','chyba kable','WAŻNE!!!','od Mirka','nie wiem co to','OKAZJA','ŚWIĘTA 98','Jadzia nie patrz','GDZIEŚ TU?'];
const MPUD=i=>zap('mpud'+i,()=>MA('#fff',{roughness:.88,map:tx(plo(384,320,(c,w,h)=>{c.drawImage(KARC,0,0,w,h);c.fillStyle='#d9b26acc';c.fillRect(0,h/2-26,w,52);c.save();c.translate(w/2,h*.5);c.rotate((hs(i,41)-.5)*.22);c.fillStyle='#fdf8ee';c.fillRect(-176,-84,352,168);c.fillStyle='#23181c';c.textAlign='center';c.textBaseline='middle';c.font='84px "Titan One","Arial Black",sans-serif';c.fillText(ETPUD[i]||'',0,6,330);c.restore()}))}));
const PW=.86,PD=.74,PH=.34;
// zaklejone pudło z podpisem na wieku i z przodu
const pudZam=i=>WZO['pz'+i]??=(()=>{const a=new Kup();a.d(M.kar,pudR(PW,PH,PD,.012),0,PH/2,0);a.d(MPUD(i),plk(),0,PH+.002,0,PW-.03,PD-.03,1,-PI/2);a.d(M.tas,pud(),0,PH*.86,PD/2+.002,.13,PH*.3,.002);for(const e of[-1,1])a.d(M.cza,pudR(.02,.07,.17,.006),e*(PW/2),PH*.62,0);return a.g()})();
const pudSkorupa=a=>{a.d(M.kaw,pud(),0,.012,0,PW-.02,.02,PD-.02);for(const e of[-1,1]){a.d(M.kar,pudR(PW,.24,.02,.004),0,.12,e*(PD/2-.01));a.d(M.kar,pudR(.02,.24,PD,.004),e*(PW/2-.01),.12,0);a.d(M.kar,pudR(PW-.03,.016,.2,.004),0,.215,e*(PD/2+.075),1,1,1,e*.55);a.d(M.kar,pudR(.16,.016,PD-.05,.004),e*(PW/2+.055),.2,0,1,1,1,0,0,-e*.75)}};
// otwarte pudło z tyloma rzeczami, ile naprawdę zostało
const pudOtw=(k,n)=>WZO['po'+k+n]??=(()=>{const a=new Kup();pudSkorupa(a);if(n){const w=wzor(k+(PRO[k].od?1:0));for(let i=0;i<n;i++){const X=-.25+(i%3)*.25,Z=(n>3?-.15:0)+floor(i/3)*.29;for(const m of w.children)a.d(m.material,m.geometry,X,.03,Z,.84,.84,.84,(hs(i,82)-.5)*.2,hs(i,83)*.8-.4,(hs(i,84)-.5)*.2)}}return a.g()})();
// znaleziska, których nikt nie zamawiał
const SMIECI=[
 {n:'Skarpety dziadka!',g:'j1',r:a=>{for(let i=0;i<7;i++){const m=zap('msk'+i%3,()=>MA('#fff',{roughness:1,map:tx(plo(64,64,c=>{const[p,q]=[['#5b6f8f','#e8e2d0'],['#8a4a3a','#d9b26a'],['#4f7a5a','#f0e6da']][i%3];for(let j=0;j<8;j++){c.fillStyle=j%2?p:q;c.fillRect(0,j*8,64,8)}}),1,3)}));a.d(m,zmien(kaps(.055,.26),v=>{if(v.y<-.05){v.x+=(-.05-v.y)*.9;v.y=lp(v.y,-.05,.5)}}),-.26+(i%4)*.17,.09+.045*floor(i/3),-.16+floor(i/4)*.26,1,1,1,PI/2,i*1.7,0)}}},
 {n:'Ogórki babci!',g:'j2',r:a=>{const og=zap('mog',()=>LAK('#5f7d2a',{roughness:.35}));for(let i=0;i<5;i++){const x=-.25+(i%3)*.25,z=(i>2?.17:-.14);a.d(M.szk,toc([[0,0],[.1,0],[.105,.02],[.105,.17],[.08,.2],[.08,.22]],28),x,.03,z);for(let j=0;j<4;j++)a.d(og,zmien(kaps(.022,.09),v=>{v.x+=v.y*v.y*2}),x+cos(j*1.6)*.045,.115,z+sin(j*1.6)*.045);a.d(M.mal,wal(1,1,24),x,.262,z,.088,.03,.088)}}},
 {n:'Kłębek kabli!',g:'j3',r:a=>{for(let i=0;i<6;i++)a.d(zap('mkab'+i%3,()=>MA(['#1d1d20','#e8e2d0','#c8452e'][i%3],{roughness:.6})),rur(Array.from({length:14},(_,j)=>[.27*sin(j*1.9+i*2)*(.6+.4*hs(i,j)),.06+.17*hs(j,i+9),.22*cos(j*1.4+i)]),.012,90,6),0,.02,0);a.d(M.bia,pudR(.1,.07,.06,.012),.2,.24,.12,1,1,1,0,.5)}},
 {n:'Bombki na choinkę!',g:'j4',r:a=>{for(let i=0;i<9;i++){const x=-.26+(i%3)*.26,z=-.2+floor(i/3)*.2;a.d(zap('mbo'+i%4,()=>LAK(['#c81e3a','#e2b45c','#2f7fa8','#3f8a54'][i%4],{roughness:.08,metalness:.35})),kul(22),x,.13,z,.092);a.d(M.zlo,wal(1,1,12),x,.225,z,.02,.03,.02)}}}];
const pudSm=i=>WZO['ps'+i]??=(()=>{const a=new Kup();pudSkorupa(a);SMIECI[i].r(a);return a.g()})();
RYS.pud0=a=>{for(const m of pudZam(1).children)a.d(m.material,m.geometry)};
RYS.pud1=a=>{for(const m of pudOtw('pom',5).children)a.d(m.material,m.geometry)};
// na blacie: c.sk={k:towar, n:ile zostało, sm:znalezisko, otw, et:podpis}
const ikT=k=>k+(PRO[k].od?1:0);
function rysPud(c){const s=c.sk;if(!c.pud){c.pud=new T.Group();c.pud.position.set(c.x,HB,c.z);SC.add(c.pud);c.nal=new T.Mesh(plk(),nakl('pud0'));c.nal.scale.set(.36,.36,1);c.nal.position.set(c.x,HB-.16,c.z+.462);SC.add(c.nal)}c.pud.clear();c.pud.add((s.otw?s.sm!=null?pudSm(s.sm):pudOtw(s.k,s.n):pudZam(s.podp?10:s.et)).clone());if(!s.otw&&s.podp){const m=new T.Mesh(plk(),nakl(s.k+'1'));m.scale.set(.42,.42,1);m.rotation.x=-PI/2;m.position.set(0,PH+.006,0);m.renderOrder=2;c.pud.add(m)}c.pud.rotation.y=(hs(c.i,c.j+s.et)-.5)*.16;c.nal.material=nakl(s.otw&&s.sm==null&&s.n||s.podp?ikT(s.k):'pud0');c.nal.visible=!(s.otw&&(s.sm!=null||!s.n))}
const zdejmPud=c=>{c.pud?.removeFromParent();c.nal?.removeFromParent()};
