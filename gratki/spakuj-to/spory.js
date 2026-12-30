// ==== rodzinne spory w czasie pracy: babcia, zięć i cała reszta. Można je ściszyć albo wyłączyć ====
const SPORY=[],ZGODY=[];for(const id of Object.keys(window.GLOSY?.t||{})){const m=/^([qz])(\d+)[a-d]$/.exec(id);if(m)((m[1]==='q'?SPORY:ZGODY)[m[2]-1]??=[]).push(id)}
if(ZAP.o.spor==null)ZAP.o.spor=2;// 2 = z głosem, 1 = same napisy, 0 = wyłączone
let KL_=null,BUZIE={};
const nastL=(T_,n)=>{const w=ZAP.wid??={},s=w[n]??=[];if(s.length>=T_.length)s.length=0;let i=0;while(s.includes(i))i++;s.push(i);return T_[i]};
function sporyStart(){KL_={cz:13,L:null,i:0,t:0,zg:0,r:0};$('klot')?.remove();
 // zdjęcia rodziny robimy po jednym, gdy na ekranie jest karta dnia
 POST.slice(0,RODZ).forEach((_,p)=>setTimeout(()=>{if(!BUZIE[p]&&tryb==='gra')BUZIE[p]=buzia(p)},150+p*130))}
function sporyStop(){if(KL_)KL_.L=null;$('klot')?.remove()}
function buzia(p){const o=ludz(p),was=o.parent,s=new T.Scene();s.environment=SC.environment;const l=new T.DirectionalLight('#fff',2.4);l.position.set(-2,3,4);s.add(l,new T.HemisphereLight('#fff','#a99',.9));o.position.set(0,0,0);o.rotation.y=.25;ruchL(o,0,.1,1,'');const h=o.scale.y,c=new T.PerspectiveCamera(20,1,.1,10);c.position.set(0,.98*h+.05,2.1*h);c.lookAt(0,.9*h,0);s.add(o);const u=zdjecie(s,c,144);s.remove(o);was?.add(o);return u}
function kwestia(id){const[k,t]=GLOSY.t[id];let e=$('klot');if(!e){e=document.createElement('div');e.id='klot';e.innerHTML='<img alt=""><p><b></b><span></span></p><button></button>';e.querySelector('button').addEventListener('click',ev=>{ev.stopPropagation();ev.currentTarget.blur();zmienSpor()});document.body.append(e)}
 const p=KTO[k],i=e.querySelector('img');i.hidden=!BUZIE[p];if(BUZIE[p])i.src=BUZIE[p];e.querySelector('b').textContent=POST[p].n;e.querySelector('span').textContent=t;const d=EK[0]?.dev||'';e.querySelector('button').innerHTML=(d[0]==='k'?'<kbd>K</kbd> ':d[0]==='p'?`<kbd>${pdk(d).m}</kbd> `:'✕ ')+'Wyłącz spory';klotM(e);
 const g=ZAP.o.spor===2?glos(id,1,.95)||0:0;const A=G.gracze.find(q=>q.post===p);if(A&&g)A.g.mowi=g;return max(g+.35,.9+t.length*.055)}
function krokSporu(d){const q=KL_;if(!q||G.stan!=='gra')return;if(!ZAP.o.spor){if(q.L)sporyStop();return}
 if(q.L){q.t-=d;if(q.t<=0){if(q.i>=q.L.length){q.L=null;q.cz=17+random()*8;$('klot')?.remove()}else if(ZAP.o.spor<2||!AC||AC.currentTime>=mowi)q.t=kwestia(q.L[q.i++]);else q.t=.1}return}
 if(!q.zg&&G.czas<=54){q.zg=1;q.L=nastL(ZGODY,'z');q.i=0;q.t=0;return}
 if((q.cz-=d)<=0&&G.czas>66){q.L=nastL(SPORY,'q');q.i=0;q.t=0}}
// krótki docinek, gdy coś pójdzie nie tak
function docinek(id,sz=1){const q=KL_;if(!q||q.L||!ZAP.o.spor||G.stan!=='gra'||random()>sz||G.t-q.r<9)return false;q.r=G.t;q.L=[id];q.i=0;q.t=.05;return true}
// jedno naciśnięcie wyłącza spory całkiem, następne włącza je z powrotem
function zmienSpor(){const o=ZAP.o;if(o.spor){o.sporB=o.spor;o.spor=0;cisza();sporyStop()}else o.spor=o.sporB||2;zapisz();wielki(o.spor?'Rodzinne spory włączone':'Rodzinne spory wyłączone',1.3)}
// chmurka ze sporem mieści się w pasku u góry, między zamówieniami a zegarem
function klotM(e){const z=[...document.querySelectorAll('.zam')],l=max(12,...z.map(q=>q.getBoundingClientRect().right))+10,p=$('pra').getBoundingClientRect(),w=p.left-10-l,pas=innerWidth>560&&w>=170;e.classList.toggle('pas',pas);e.style.left=pas?l+'px':'';e.style.width=pas?min(w,430)+'px':''}
const SPN=['wyłączone','same napisy','z głosem'];
