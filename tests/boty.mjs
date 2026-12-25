// Symulacja 72 rund bez rysowania: prosty gracz „Ala” i boty. Argument „cien” włącza śledztwa, a „latarnie” część trzecią.
import {open, serwer, sleep, spr, koniec} from './lib.mjs';
const cien = ['', 'cien', 'latarnie'].indexOf(process.argv[2] || '');
if (cien < 0) throw new Error('Nieznany wariant');
const srv = await serwer(), b = await open(srv.url + '#Ala');
try {
  await b.until('!!window.DBG'); await sleep(1500);
  await b.ev(`requestAnimationFrame=()=>0;1`); await sleep(400);
  const {st, drz} = JSON.parse(await b.ev(`(()=>{const D=DBG,out=[],SK=1,CIEN=${cien};let t=5e6;const st={},drz={bad:0,min:1e9,n:0};
const G0=()=>({q:1,ph:'over',left:0,el:0,r:9,seed:1,c:[],in:[],b:[0,0,0],tg:null,win:null,ev:'',z:[],k:[],p:{},th:{},pz:{},mo:{},fx:{},sn:0,roz:0,sp:[],cel:3,ok:0,tul:0,tt:0,al:0,sz:{},kin:0,bo:[],bp:[],uc:{},du:{},bu:{},mt:[],mi:{},zy:{},gl:0,gs:{},wy:-2,od:{},dr:0,kto:-1,lat:0,lo:[0,0,0,0,0,0,0,0]});
let H={};const hum1=dt=>{const m=D.me,g=D.G,B={x:g.b[0],z:g.b[1]},d=Math.hypot(B.x-m.x,B.z-m.z);if(g.z.includes('me')||g.kin>0||g.uc.me)return;const go=q=>{H.c=q;H.f=D.pole(q.x,q.z)};
 if(g.c.includes('me')){if(D.mode==='zombie'||!g.du.me)return;H.c=null;const q=D.iskraPoz('me',g.du.me[0]),l=Math.hypot(q.x-m.x,q.z-m.z)||1,v=Math.min(l,8*dt/1000);m.x+=(q.x-m.x)/l*v;m.z+=(q.z-m.z)/l*v;H.g=1;return}
 if(H.g){H.g=0;D.solid(m,.55)}
 if(g.ph==='seek'){const j=D.okr.findIndex((q,i)=>i<g.cel&&!g.sp.includes(i)&&Math.hypot(q.x-m.x,q.z-m.z)<2);if(j>=0){D.pisz=j;H.w=(H.w||0)+dt;if(H.w<6000)return;H.w=0;D.pisz=-1;D.odp(j,Math.floor(Math.random()*5)-2);H.c=null}const q=D.drzwi[0];if(g.ok&&!g.dr&&Math.hypot(q.x-m.x,q.z-m.z)<2){D.mojKd=[g.seed,D.kod(g.seed).num]}}
 const cd=H.c&&g.dr&&D.drzwi.some(q=>q.x===H.c.x&&Math.hypot(q.x-m.x,q.z-m.z)<d+6);if(g.ph==='seek'&&!cd&&(g.tg==='me'||d<11&&D.sees(B.x,B.z,m,true))){H.s=(H.s||0)+dt;if(H.s>400&&(!H.c||t>H.n)){let n=null,w=-1e9;for(let j=0;j<7;j++){const q=D.freeSpot(),dx=q.x-m.x,dz=q.z-m.z,l=Math.hypot(dx,dz)||1,a=((B.x-m.x)*dx+(B.z-m.z)*dz)/l,v=Math.hypot(q.x-B.x,q.z-B.z)-l*.35-(a>0?a*3:0);if(v>w){w=v;n=q}}go(n);H.n=t+2500}}else H.s=0;
 if(!H.c&&g.ph==='seek'){if(g.dr||g.ok&&!CIEN)go(D.drzwi[0]);else if(!g.ok){const q=D.okr.filter((q,i)=>i<g.cel&&!g.sp.includes(i)).sort((a,b)=>CIEN>1?Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z):0)[0];if(q&&(CIEN?Math.hypot(q.x-m.x,q.z-m.z)>1.5:d>14))go(q)}}
 if(H.c){let c=D.cell(m.x,m.z);if(c<0||H.f[c]<0){H.c=null;return}let n=H.f[H.f[c]];const l=Math.hypot(H.c.x-m.x,H.c.z-m.z);if(l<1){H.c=null;return}const e=n===H.f[n],x=e?H.c.x:n%D.W-D.W/2+.5,z=e?H.c.z:(n/D.W|0)-D.D/2+.5,q=Math.hypot(x-m.x,z-m.z)||1,v=Math.min(q,7*(D.mode==='turbo'?1.5:1)*dt/1000);m.x+=(x-m.x)/q*v;m.z+=(z-m.z)/q*v;D.solid(m,.55)}};
for(let r=0;r<72;r++){H={};D.pisz=-1;const md=r%6,mi=(r*5+(r/6|0))%8;D.G=G0();const hum={peer:'me',sameTab:true,kind:'viewer',presence:{n:'Ala',f:0}};
 D.G.left=-1;D.referee(16,[hum],t+=16);D.G.lat=0;D.G.seed=CIEN>1?2e9+r*37:CIEN?1e9+8*(r*37+5)+r%8:8*(6*((r/6|0)%6+6*(SK*7+1))+md)+mi;D.build(D.G.seed);D.seedNow=D.G.seed;D.G.ph='hide';D.G.left=15000;
 if(D.drzwi.length!==1||D.monetki.length<12)drz.bad++;drz.n+=D.monetki.length;const f=D.pole(0,0);for(const q of D.drzwi)if(f[D.cell(q.x,q.z)]<0)drz.bad++;
 const fr=[];for(let i=0;i<D.W*D.D;i++)if(!D.grid[i]&&Math.hypot(i%D.W-D.W/2,(i/D.W|0)-D.D/2)>20)fr.push(i);const c=fr[Math.random()*fr.length|0];D.me.x=c%D.W-D.W/2+.5;D.me.z=(c/D.W|0)-D.D/2+.5;D.me.y=0;let bad=0;
 for(let i=0;i<12000&&D.G.ph!=='over';i++){D.ruszaj(t,33,D.G,D.G.el);const pl=[hum,...D.botP(D.G)];{const X=D.me.x,Z=D.me.z,cis=D.G.tg==='me'&&D.POST[D.postOf(D.G.seed)].n==='Ślepe';if(!cis)hum1(33);D.me.ha=Math.hypot(D.me.x-X,D.me.z-Z)>.05?1:0}D.referee(33,pl,t+=33);for(const q of D.G.bp)if(!q.every(Number.isFinite)||Math.abs(q[0])>D.W/2||Math.abs(q[2])>D.D/2)bad++}
 const g=D.G,s=st[D.POST[D.postOf(D.G.seed)].n]||(st[D.POST[D.postOf(D.G.seed)].n]={n:0,T:0,end:0,bad:0,z:[0,0,0],bots:0,uci:0,du:0,mi:0,mt:0,mem:0,msg:0});s.n++;s.T+=g.el;s.end+=g.ph==='over';s.bad+=bad;s.z[CIEN?0:D.wynik(g)]++;s.ja=(s.ja||0)+(g.uc.me?1:0);s.kd=(s.kd||0)+(g.dr&&g.dr<195000?1:0);s.bots+=g.bo.length;s.uci+=Object.keys(g.uc).filter(k=>k!=='me').length;s.du+=(g.du.me||[])[2]||0;s.mi+=g.mi.me||0;s.mt+=g.mt.length;s.mem+=CIEN?g.sp.length:g.ok?1:0;s.kom=(s.kom||0)+(g.sp.length>7?1:0);(s.gl=s.gl||[]).push(Math.round(g.gl/1000));s.msg=Math.max(s.msg,JSON.stringify(g).length)}
return JSON.stringify({st,drz})})()`));
  for (const m in st) {
    const s = st[m], sr = Math.round(s.T / s.n / 1000);
    console.log(`${m}: śr. ${sr} s, zakończenia złe/pośrednie/dobre ${s.z}, Ala uciekła ${s.ja}, kod wpisany ${s.kd}, boty uciekły ${s.uci}/${s.bots}, ` + (cien > 1 ? `latarnie ${s.mem}/${s.n * 8}, zapalone wszystkie ${s.kom}/${s.n}` : cien ? `ślady ${s.mem}/${s.n * 3}, głosowanie po s: ${s.gl.sort((a, b) => a - b)}` : `komplet zagadek ${s.mem}/${s.n}`));
    spr('wszystkie rundy się kończą', s.end === s.n, s.end + '/' + s.n);
    spr('pozycje botów są poprawne', !s.bad, s.bad);
    spr('stan mieści się w wiadomości', s.msg < 6000, s.msg + ' B');
  }
  spr('drzwi dostępne', !drz.bad);
  spr('brak błędów w przeglądarce', !b.errs.length, b.errs.join('; '));
} finally { await b.close(); srv.close(); }
koniec();
