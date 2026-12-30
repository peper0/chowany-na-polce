// ==== Spakuj to! – obraz: silnik, światło, materiały, sklejanie brył ====
const {sin,cos,PI,abs,min,max,hypot,floor,ceil,round,random,exp,sqrt,atan2,pow,sign}=Math,T=THREE,TAU=PI*2;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,gl=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),kat=a=>atan2(sin(a),cos(a)),los=a=>a[floor(random()*a.length)],$=i=>document.getElementById(i);
const HT=Float32Array.from({length:65536},(_,i)=>{const s=sin(i*127.1+1.7)*43758.5453;return s-floor(s)}),hs=(i,j=0)=>HT[((i&255)<<8)|(j&255)];
const vn=(x,y)=>{const i=floor(x),j=floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lp(lp(hs(i,j),hs(i+1,j),u),lp(hs(i,j+1),hs(i+1,j+1),u),v)},fbm=(x,y,n=4)=>{let s=0,a=.5,t=0;for(let i=0;i<n;i++){s+=a*vn(x,y);t+=a;a*=.5;x=x*2.03+5.1;y=y*2.03+1.7}return s/t};

const PLO=$('plansza'),R=new T.WebGLRenderer({canvas:PLO,antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const SC=new T.Scene(),CAM=new T.PerspectiveCamera(30,1,1,260);let DPR=min(devicePixelRatio||1,2);
// otoczenie do odbić: studio z dużymi miękkimi lampami
{const s=new T.Scene(),b=(k,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(k).multiplyScalar(i),side:T.BackSide}));m.position.set(x,y,z);if(w<19)m.material.side=T.FrontSide;s.add(m)};
 b('#9c938c',.62,0,4,0,20,12,20);b('#fff4e4',9,-3,9.7,-2,6,.2,3);b('#fff4e4',7,4,9.7,3,3,.2,5);b('#dfeaff',4,-9.7,5,2,.2,5,7);b('#ffd9c4',3,9.7,4,-3,.2,4,5);b('#4a3a34',.8,0,-1.8,0,19.5,.2,19.5);
 const p=new T.PMREMGenerator(R);SC.environment=p.fromScene(s,.03).texture}
const SLO=new T.DirectionalLight('#fff1dd',2.5);SLO.position.set(-6,15,7);SLO.castShadow=true;SLO.shadow.mapSize.set(2048,2048);SLO.shadow.radius=3.5;SLO.shadow.bias=-.0004;SLO.shadow.normalBias=.025;Object.assign(SLO.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:36});SC.add(SLO,SLO.target);
const NIE=new T.HemisphereLight('#fff6ee','#7a6a60',.55);SC.add(NIE);

// ---- tekstury liczone kodem ----
const plo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d',{willReadFrequently:true}),w,h);return c};
const tx=(c,rx=1,ry=rx,s=1)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(s)t.colorSpace=T.SRGBColorSpace;return t};
// szum w obrazku; per = okres, żeby kafelki się zgadzały
const szum=(c,w,h,sx,sy,a)=>{const d=c.getImageData(0,0,w,h),D=d.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w,q=(p)=>fbm(p*sx,y*sy,4),v=(lp(q(x),q(x-w),u)-.5)*a,i=(y*w+x)*4;D[i]+=v;D[i+1]+=v;D[i+2]+=v}c.putImageData(d,0,0)};
const wyp=(c,sila,rx=1,ry=rx)=>{const w=c.width,h=c.height,D=c.getContext('2d').getImageData(0,0,w,h).data,q=(x,y)=>D[(((y+h)%h)*w+(x+w)%w)*4]/255;return tx(plo(w,h,o=>{const n=o.createImageData(w,h),N=n.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(q(x-1,y)-q(x+1,y))*sila,b=(q(x,y+1)-q(x,y-1))*sila,l=1/sqrt(a*a+b*b+1),i=(y*w+x)*4;N[i]=(a*l*.5+.5)*255;N[i+1]=(b*l*.5+.5)*255;N[i+2]=(l*.5+.5)*255;N[i+3]=255}o.putImageData(n,0,0)}),rx,ry,0)};
const wyplo=(k,sx,sy,a,W=256)=>plo(W,W,(c,w,h)=>{c.fillStyle=k;c.fillRect(0,0,w,h);szum(c,w,h,sx,sy,a)});
const SZA=wyplo('#808080',.09,.09,150),WLO=wyplo('#808080',.42,.012,230),TKA=plo(64,64,(c,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=128+60*sin(x*TAU/4)*(((y>>2)&1)?1:-1)+50*sin(y*TAU/4);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(x,y,1,1)}});
const drewno=(k,W=512)=>plo(W,W,(c,w,h)=>{c.fillStyle=k;c.fillRect(0,0,w,h);szum(c,w,h,.09,.008,56);for(let i=0;i<46;i++){c.strokeStyle='#3a1c08';c.globalAlpha=.05+hs(i,3)*.12;c.lineWidth=.7+hs(i,1)*1.8;const x=hs(i,2)*w;c.beginPath();c.moveTo(x,0);for(let y=0;y<=h;y+=16)c.lineTo(x+(fbm(y*.008,i*3)-.5)*30*sin(y/h*PI),y);c.stroke()}c.globalAlpha=1});
const NSZ=wyp(SZA,2.2),NTK=wyp(TKA,1.2,6),NWL=wyp(WLO,5,3,1);

// ---- materiały ----
const MA=(k,o={})=>new T.MeshStandardMaterial({color:k,roughness:.6,metalness:0,...o}),LAK=(k,o={})=>new T.MeshPhysicalMaterial({color:k,roughness:.3,clearcoat:.8,clearcoatRoughness:.12,...o});
const SZK=(k='#cfe6ee',o=.24)=>new T.MeshPhysicalMaterial({color:k,roughness:.04,transparent:true,opacity:o,clearcoat:1,envMapIntensity:1.6,depthWrite:false});
const SWI=(k,i=1)=>new T.MeshBasicMaterial({color:new T.Color(k).multiplyScalar(i)});
const KARC=plo(256,256,(c,w,h)=>{c.fillStyle='#c39460';c.fillRect(0,0,w,h);szum(c,w,h,.03,.16,34);for(let i=0;i<900;i++){c.fillStyle=i%2?'#7a4f2618':'#ffe6c018';c.fillRect(hs(i,7)*w,hs(i,8)*h,2+hs(i,9)*9,1)}});
const M={sta:MA('#c9ced2',{roughness:.24,metalness:.95}),stc:MA('#8f979d',{roughness:.42,metalness:.8,normalMap:NSZ,normalScale:new T.Vector2(.12,.12)}),zlo:MA('#e2b45c',{roughness:.2,metalness:1}),cza:MA('#17171a',{roughness:.42}),gum:MA('#1d1d20',{roughness:.85}),bia:LAK('#f4f1ea',{clearcoat:.4}),pap:MA('#f7f3ea',{roughness:.9,side:2}),kar:MA('#fff',{map:tx(KARC),roughness:.88}),kaw:MA('#a87a4a',{roughness:.95}),tas:LAK('#d9b26a',{roughness:.25,transparent:true,opacity:.86}),dre:MA('#fff',{map:tx(drewno('#c08a55')),roughness:.55}),drc:MA('#fff',{map:tx(drewno('#8a5630')),roughness:.6}),mal:LAK('#d8305c'),roz:LAK('#f3a3b4',{clearcoat:.3}),mie:LAK('#58b8a4'),wst:LAK('#c81e4a',{roughness:.35,clearcoat:.2,side:2}),bib:MA('#f6c4cf',{roughness:.95,side:2,normalMap:wyp(SZA,6,2)}),szk:SZK(),pia:MA('#fbfdff',{roughness:.35,transparent:true,opacity:.95}),zie:MA('#3f7d4a',{roughness:.8})};
// w skrypcie THREE strona 2 = obie strony
for(const k in M)if(M[k].side===2)M[k].side=T.DoubleSide;

// ---- bryły i sklejanie ----
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=V(),_w=V(),_z=V();
class Kup{constructor(){this.b=new Map();this.k=new T.Matrix4()}
 d(m,g,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){let b=this.b.get(m);if(!b)this.b.set(m,b={p:[],n:[],u:[],i:[],c:[]});const X=_m.compose(V(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),V(sx,sy,sz)).premultiply(this.k),N=new T.Matrix3().getNormalMatrix(X),P=g.attributes.position,Q=g.attributes.normal,U=g.attributes.uv,C=g.attributes.color,o=b.p.length/3,odb=X.determinant()<0;for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i).applyMatrix4(X);_w.fromBufferAttribute(Q,i).applyMatrix3(N).normalize();b.p.push(_v.x,_v.y,_v.z);b.n.push(_w.x,_w.y,_w.z);b.u.push(U?U.getX(i):0,U?U.getY(i):0);if(C)b.c.push(C.getX(i),C.getY(i),C.getZ(i))}const n=g.index?g.index.count:P.count,I=i=>o+(g.index?g.index.getX(i):i);for(let i=0;i<n;i+=3)odb?b.i.push(I(i),I(i+2),I(i+1)):b.i.push(I(i),I(i+1),I(i+2));return this}
 g(cien=1){const G=new T.Group();for(const[m,b]of this.b){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));if(b.c.length)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setIndex(b.i);const o=new T.Mesh(g,m);o.castShadow=!!cien&&!m.isMeshBasicMaterial&&!m.transparent;o.receiveShadow=!m.transparent&&!m.isMeshBasicMaterial;if(m.transparent)o.renderOrder=3;G.add(o)}return G}}
const PAM={},zap=(k,f)=>PAM[k]??=f();
const kul=(a=20,b=a*.7|0)=>zap('k'+a+','+b,()=>new T.SphereGeometry(1,a,b)),wal=(a=1,b=1,s=24)=>zap('w'+a+','+b+','+s,()=>new T.CylinderGeometry(a,b,1,s)),pud=()=>zap('p',()=>new T.BoxGeometry(1,1,1)),plk=()=>zap('l',()=>new T.PlaneGeometry(1,1)),tor=(r,a=TAU,s=32)=>new T.TorusGeometry(1,r,10,s,a),toc=(p,s=32)=>new T.LatheGeometry(p.map(q=>new T.Vector2(max(q[0],.0001),q[1])),s),rur=(p,r,s=24,k=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(...q))),s,r,k),kaps=(r,l)=>new T.CapsuleGeometry(r,l,6,16);
const pudR=(w,h,d,r=.02)=>zap('r'+[w,h,d,r],()=>{r=min(r,w/2.1,h/2.1,d/2.1);const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,PI/2);s.absarc(-x,y,r,PI/2,PI);s.absarc(-x,-y,r,PI,PI*1.5);s.absarc(x,-y,r,PI*1.5,TAU);const g=new T.ExtrudeGeometry(s,{depth:max(.001,d-r*2),bevelSize:r*.7,bevelOffset:-r*.7,bevelThickness:r,bevelSegments:3,curveSegments:4});g.translate(0,0,-d/2+r);const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;for(let i=0;i<P.count;i++){const a=abs(N.getX(i)),b=abs(N.getY(i)),c=abs(N.getZ(i));b>a&&b>c?U.setXY(i,P.getX(i),P.getZ(i)):a>c?U.setXY(i,P.getZ(i),P.getY(i)):U.setXY(i,P.getX(i),P.getY(i))}return g});
const zmien=(g,f)=>{g=g.clone();const P=g.attributes.position;for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i);f(_v,i);P.setXYZ(i,_v.x,_v.y,_v.z)}g.computeVertexNormals();
 // szew kuli i walca: takie same punkty dostają wspólną normalną
 const N=g.attributes.normal,m=new Map();for(let i=0;i<P.count;i++){const k=P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),q=m.get(k);if(q){q.n.x+=N.getX(i);q.n.y+=N.getY(i);q.n.z+=N.getZ(i);q.i.push(i)}else m.set(k,{n:V(N.getX(i),N.getY(i),N.getZ(i)),i:[i]})}for(const q of m.values())if(q.i.length>1){q.n.normalize();for(const i of q.i)N.setXYZ(i,q.n.x,q.n.y,q.n.z)}return g};
// napis na tabliczce
const napis=(t,o={})=>{const{w=512,h=128,f=78,k='#fff',bg='#c81e4a',rys}=o;return tx(plo(w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=k;c.font=`${f}px "Titan One","Arial Black",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+4,w-30);rys?.(c,w,h)}))};
const szyld=(t,w,h,o={})=>{const g=new T.Group(),b=new T.Mesh(pudR(w+.08,h+.08,.06,.025),M.bia),p=new T.Mesh(plk(),MA('#fff',{map:napis(t,{w:round(256*w/h*.5)*2,h:256,f:150,...o}),roughness:.5}));p.scale.set(w,h,1);p.position.z=.034;b.castShadow=true;g.add(b,p);return g};
