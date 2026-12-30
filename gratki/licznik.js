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
// zalogowana osoba: konto.js pilnuje, żeby zapis tej gry był na koncie
try{if(gra&&localStorage.getItem('gratki-konto')){const s=document.createElement('script');s.src=new URL('konto.js',document.currentScript.src);document.head.append(s)}}catch{}}
