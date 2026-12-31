// Gratki: ile osób teraz gra i oceny gier. Idzie przez ten sam publiczny przekaźnik MQTT co gry sieciowe.
// Wysyła tylko nazwę gry, liczby i losowy numer. Żadnych imion ani tekstów od graczy.
{const T='gratki-pl-5c81e4/'+(window.GRATKI_T||'v1')+'/',ADR=window.GRATKI_WS||'wss://broker.emqx.io:8084/mqtt',te=new TextEncoder(),td=new TextDecoder();
const los=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
const nap=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]},pak=(t,b)=>{const l=[];let n=b.length;do{let d=n%128;n=n>>7;if(n)d|=128;l.push(d)}while(n);return new Uint8Array([t,...l,...b])};
// najmniejszy klient MQTT 3.1.1: połącz, wyślij, słuchaj
function lacz({ost,sub=[],start,msg,stan,gotowe,adr=ADR,max=400}){let koniec=false,ws,zyw,ok=false,pr=0,buf=new Uint8Array(0);const wyslij=(t,s,trwale)=>{if(ok&&ws.readyState===1)ws.send(pak(trwale?0x31:0x30,[...nap(t),...te.encode(s)]))};
 const nowe=()=>{if(koniec)return;try{ws=new WebSocket(adr,'mqtt')}catch{return}ws.binaryType='arraybuffer';buf=new Uint8Array(0);
  ws.onopen=()=>ws.send(pak(0x10,[...nap('MQTT'),4,ost?6:2,0,60,...nap('gr'+los()),...(ost?[...nap(ost),...nap('0')]:[])]));
  ws.onmessage=e=>{const a=new Uint8Array(e.data),b=new Uint8Array(buf.length+a.length);b.set(buf);b.set(a,buf.length);buf=b;for(;;){let i=1,n=0,m=1,d;do{if(i>=buf.length)return;d=buf[i++];n+=(d&127)*m;m*=128}while(d&128&&i<5);if(buf.length<i+n)return;const p=buf[0]>>4,q=buf[0]>>1&3,c=buf.subarray(i,i+n);buf=buf.slice(i+n);
   if(p===2){if(c[1])return ws.close();ok=true;pr=0;if(sub.length)ws.send(pak(0x82,[0,1,...sub.flatMap(s=>[...nap(s),0])]));clearInterval(zyw);zyw=setInterval(()=>ws.readyState===1&&ws.send(pak(0xc0,[])),40000);start?.(wyslij);stan?.(true)}
   else if(p===9)gotowe?.();
   else if(p===3){const l=c[0]<<8|c[1];if(n>max)continue;try{msg?.(td.decode(c.subarray(2,2+l)),td.decode(c.subarray(2+l+(q?2:0))))}catch{}}}};
  ws.onclose=()=>{ok=false;clearInterval(zyw);stan?.(false);if(!koniec)setTimeout(nowe,Math.min(60000,4000*2**pr++))}};
 nowe();wyslij.stop=()=>{koniec=true;ws?.close()};return wyslij}
// w grze: co 20 sekund „jestem”, a gdy karta jest schowana albo zamknięta, „wychodzę”
const gra=document.currentScript?.dataset.gra;if(gra){const t=T+'gra/'+gra+'/'+los();let w=()=>{};const jest=()=>w(t,document.hidden?'0':'1');w=lacz({ost:t,sub:[T+'kto'],start:s=>{w=s;jest()},msg:()=>setTimeout(jest,Math.random()*800)})||w;setInterval(jest,20000);document.addEventListener('visibilitychange',jest);addEventListener('pagehide',()=>w(t,'0'))}
window.GRATKI={T,lacz,los,gra};
// krzyżyk u góry po prawej w każdej grze: wraca do listy gier. Przyciski gry, które tam stały, przesuwają się obok
if(gra){const P='56px',r=a=>`right:calc(${a} + ${P})!important`,OB={mydelka:'claude-header{padding-right:66px!important}',goldenki:`#pau{${r('14px')}}@media(min-aspect-ratio:1/1){.ek{padding-right:70px!important}}@media(max-aspect-ratio:1/1){.ek:not(#tyt){padding-top:66px!important}}`,'spakuj-to':`#pra{${r('max(14px,env(safe-area-inset-right))')}}`,'ostatni-peron':`#gora,#bPomin{${r('12px + env(safe-area-inset-right)')}}`,'ostatni-klient':`#hud{${r('0px')}}`,'piesn-wieloryba':`#pa{${r('12px')}}@media(max-aspect-ratio:1/1){#pa{right:8px!important;top:64px!important}#cel{left:12px!important;translate:none!important;max-width:calc(100% - 150px)!important}}`,'symulator-polski':`#hud{${r('16px')}}`,'epidemia-kupy':`#mb{${r('12px')}}@media(min-aspect-ratio:1/1){#menu,#oz.pra{padding-right:68px!important}}#pokN{width:min(560px,calc(100% - 140px))!important}@media(min-aspect-ratio:1/1){#cel{max-width:calc(100% - 270px)!important}}@media(max-aspect-ratio:1/1){#mb{right:8px!important;top:64px!important}#gr{top:116px!important}}`,'chowany-na-polce':'claude-header{padding-right:66px!important}'}[gra]||'',
e=document.createElement('style'),x=document.createElement('a');e.textContent=`#gratkiX{position:fixed;z-index:2147483000;right:max(8px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));width:48px;height:48px;border-radius:50%;background:#fff;border:3px solid #17202e;box-shadow:0 2px 8px #0007;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#gratkiX svg{width:22px;height:22px;stroke:#17202e;stroke-width:4;stroke-linecap:round;fill:none}#gratkiX:active{background:#ffd9d9}${OB}`;
x.id='gratkiX';x.href=new URL('./',document.currentScript.src).href;x.tabIndex=-1;x.title='Wyjdź do listy gier';x.setAttribute('aria-label',x.title);x.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 4 20 20M20 4 4 20"/></svg>';
for(const t of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'])x.addEventListener(t,z=>z.stopPropagation());
document.head.append(e);const daj=()=>document.body.append(x);document.body?daj():addEventListener('DOMContentLoaded',daj)}
// zalogowana osoba: konto.js pilnuje, żeby zapis tej gry był na koncie
try{if(gra&&localStorage.getItem('gratki-konto')){const s=document.createElement('script');s.src=new URL('konto.js',document.currentScript.src);document.head.append(s)}}catch{}}
