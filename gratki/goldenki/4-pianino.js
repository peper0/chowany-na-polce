// ==== prawdziwe klawisze w krainie muzyki: wystają z podłogi, uginają się pod łapami, świecą i grają ====
// wierzch białych klawiszy to wysokość 0, a podłoga wokół leży niżej o KLN; czarne wystają jeszcze o KLC
const KLN=.22,KLC=.13,KLU=.12,CDUR=[0,2,4,5,7,9,11],CZAR={1:1,2:3,4:6,5:8,6:10};
function klawisze(S){const ok=(i,j)=>S.baza[j]?.[i]==='.',L=[],mapa=new Map(),B=[];
 // klawisz ma szerokość 1 i długość dwóch pól; tam, gdzie droga jest węższa, jest krótszy
 for(let i=0;i<S.W;i++)for(let j=0;j<S.H;j++){if(!ok(i,j))continue;const g=(j+1)%2===0&&ok(i,j+1)?2:1;if(j%2===0&&j>0&&ok(i,j-1))continue;for(const e of[0,1]){const kx=i*2+e,q={kx,z0:j*CP,dl:g*CP,cz:0,x:kx+.5};L.push(q);for(let n=0;n<g;n++)mapa.set(kx+','+(j+n),q)}}
 const okt=q=>60+12*([0,1,2,1][floor(q.kx/7)%4]-(floor((q.z0/CP+1)/2)%2));for(const q of L){q.n=okt(q)+CDUR[q.kx%7];q.b=q.kx%7}
 for(const q of L){const p=CZAR[q.b],w=p&&mapa.get(q.kx-1+','+q.z0/CP);if(!p||!w||w.z0!==q.z0||w.dl!==q.dl)continue;const c={x:q.kx,z0:q.z0,dl:q.dl*.56,cz:1,n:okt(q)+p,b:q.b};q.lc=c;w.pc=c;B.push(c)}
 const mb=zap('klB',()=>LAK('#fff',{roughness:.22,clearcoat:.7})),mc=zap('klC',()=>LAK('#fff',{roughness:.2,clearcoat:.9})),siatki=[];
 for(const[T_,m,w,h]of[[L,mb,.955,.55],[B,mc,.54,.60]])for(const dl of new Set(T_.map(q=>q.dl))){const P=T_.filter(q=>q.dl===dl),o=new T.InstancedMesh(pudR(w,h,dl-.045,.045),m,P.length);o.receiveShadow=true;o.castShadow=T_===B;o.frustumCulled=false;P.forEach((q,i)=>{q.o=o;q.i=i;q.h=h;q.a=0;q.s=0;rysK(q)});siatki.push(o);S.g.add(o)}
 S.kl={mapa,L:[...L,...B],zywe:new Set()}}
const klB=new T.Color('#dcd6ea'),klC=new T.Color('#1b1626'),klK=new T.Color(),klM=new T.Matrix4();
function rysK(q){const w=q.cz?KLC:0;q.o.setMatrixAt(q.i,klM.makeTranslation(q.x,w-q.h/2-KLU*q.a,q.z0+q.dl/2));klK.copy(q.cz?klC:klB);if(q.s>0)klK.lerp(_kl.set(TKL[q.b]).multiplyScalar(q.cz?.9:.5),min(1,q.s*1.7));q.o.setColorAt(q.i,klK);q.o.instanceMatrix.needsUpdate=true;q.o.instanceColor.needsUpdate=true}
const _kl=new T.Color();
const klP=(S,x,z)=>{const q=S.kl?.mapa.get(floor(x)+','+floor(z/CP));if(!q)return null;if(z<q.z0+q.dl*.56){if(q.lc&&x-q.kx<.25)return q.lc;if(q.pc&&q.kx+1-x<.25)return q.pc}return q};
// psy naciskają klawisze: gracz gra dźwięk, szczeniaki tylko je uginają
function pianino(S,d){const K=S.kl;if(!K)return;for(const q of K.zywe)q.c=0;
 const stoi=(p,x,y,z,ziem,gr)=>{const q=ziem&&y<.05&&y>-.05?klP(S,x,z):null;p.ky=lp(p.ky||0,q?(q.cz?KLC:0)-KLU*q.a:0,1-exp(-16*d));if(q){q.c=1;K.zywe.add(q);if(q!==p.klw&&gr){const sk=p.klS>.12;q.s=1;nutaG(q.n,sk?.30:.21);if(sk){nutaG(q.n-12,.16);const t=K.mapa.get(floor(x)+2+','+floor(z/CP));if(t){nutaG(t.n,.15);t.s=1;K.zywe.add(t)}}lecN(q,z,sk?4:1)}p.klS=0}else p.klS=(p.klS||0)+d;p.klw=q};
 for(const p of GR)if(!p.padl)stoi(p,p.x,p.y,p.z,p.ziem,!p.meta);for(const q of S.szcz)if(q.kto){const g=q.g.position;stoi(q,g.x,0,g.z,g.y<.2,0)}
 for(const q of K.zywe){q.a=lp(q.a,q.c?1:0,1-exp(-(q.c?26:9)*d));q.s=max(q.c?.5:0,q.s-d*1.3);if(!q.c&&q.a<.01&&q.s<=0){q.a=q.s=0;K.zywe.delete(q)}rysK(q)}}
// kolorowe nutki, które wylatują z klawisza
const NUN=48,NUL=Array.from({length:NUN},()=>({t:0}));let nuI=0;const NUO=(()=>{const k=new Kup(),m=SWI('#fff',1);k.d(m,kul(12,8),-.07,-.12,0,.085,.062,.04,0,0,.35);k.d(m,pudR(.026,.32,.026,.01),0,.03,0);k.d(m,pudR(.03,.13,.026,.01),.045,.14,0,1,1,1,0,0,.75);const o=new T.InstancedMesh(k.g().children[0].geometry,m,NUN);o.frustumCulled=false;o.visible=false;SC.add(o);return o})();
const lecN=(q,z,n)=>{for(let i=0;i<n;i++){const e=NUL[nuI],I=nuI;nuI=(nuI+1)%NUN;Object.assign(e,{t:1.3,x:q.x+(random()-.5)*.7,z:min(z,q.z0+q.dl)-.35-random()*.3,y:.35,f:random()*TAU,v:1.5+random()*.8});NUO.setColorAt(I,_kl.set(TKL[(q.b+i)%7]))}NUO.instanceColor.needsUpdate=true};
const nutyA=d=>{let w=0;NUL.forEach((e,i)=>{if(e.t>0){e.t-=d;e.y+=e.v*d;w=1}const s=e.t>0?1.25*min(1,e.t*2.5,(1.3-e.t)*9):0;NUO.setMatrixAt(i,_m.compose(V((e.x||0)+.18*sin(e.t*5+e.f),e.y||0,e.z||0),_q.setFromEuler(_e.set(-.5,0,.25*sin(e.t*6+e.f))),V(s,s,s)))});NUO.visible=!!w;NUO.instanceMatrix.needsUpdate=true};
// dźwięk pianina: młoteczek, dwie lekko rozstrojone struny i ton, który ciemnieje i cichnie
let FOR=null;function nutaG(n,g){if(!AC||AC.state!=='running'||!ZAP.o.dzw)return;if(!FOR){const a=new Float32Array([0,1,.52,.26,.17,.09,.06,.03,.02]);FOR=AC.createPeriodicWave(new Float32Array(9),a)}
 const f=440*2**((n-69)/12),t=AC.currentTime,dl=cl(2.6-(n-48)*.035,.9,2.6),a=AC.createGain(),b=AC.createBiquadFilter();b.type='lowpass';b.Q.value=.3;b.frequency.setValueAtTime(min(9000,f*9),t);b.frequency.exponentialRampToValueAtTime(f*2.2,t+dl*.6);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.004);a.gain.exponentialRampToValueAtTime(g*.42,t+.16);a.gain.exponentialRampToValueAtTime(.0006,t+dl);b.connect(a).connect(DZ);for(const e of[-1.6,1.6]){const o=AC.createOscillator();o.setPeriodicWave(FOR);o.frequency.value=f;o.detune.value=e;o.connect(b);o.start(t);o.stop(t+dl+.03)}sz(0,.03,g*.22,2100,.8)}
