// ==== Ostatni Klient: logika gry. Obraz 3D robi scena.js ====
{
// ---- narzędzia ----
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const los=a=>a[Math.random()*a.length|0],tasuj=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let bieg=0; // każda nowa rozgrywka unieważnia poprzednią
const spij=ms=>{const b=bieg;return new Promise(r=>setTimeout(()=>b===bieg&&r(),ms))};

// ---- zapis ----
const KL='ostatni-klient';let Z={imie:'',noce:{},kon:[],cisza:false,lagodnie:false};
try{const z=JSON.parse(localStorage.getItem(KL));if(z&&typeof z==='object')Z={...Z,...z,noce:z.noce||{},kon:Array.isArray(z.kon)?z.kon:[]}}catch{}
const zapisz=()=>{try{localStorage.setItem(KL,JSON.stringify(Z))}catch{}};
let G=null;
const nowaG=()=>({n:1,mood:100,kasa:300,zycia:3,sek:[],duch:[],klucz:false,rzeczy:{},pula:tasuj(ZAM.map((_,i)=>i))});

// ---- treść: zamówienia. b baza, h czas na ogniu (0 krótko, 1 w punkt, 2 mocno), s sos, a dodatki ----
const BAZY={makaron:'Makaron',pierogi:'Pierogi',stek:'Stek',zupa:'Zupa',frytki:'Frytki'},SOSY={pomidor:'Pomidorowy',smietana:'Śmietanowy',pieprz:'Pieprzowy'},
 DOD={ser:'Ser',bazylia:'Bazylia',grzyby:'Grzyby',chili:'Chili',czosnek:'Czosnek',cebula:'Cebula',oliwki:'Oliwki',jajko:'Jajko'},OGN=['krótko','w punkt','mocno'];
const z=(t,b,s='',a='',h=1)=>({t,b,s,a:a?a.split(' '):[],h});
const ZAM=[
 z('Makaron czerwony jak te kotary. I sypnij serem, nie żałuj!','makaron','pomidor','ser'),
 z('Stek. Krótko na ogniu. Ma być krwisty, reszta to profanacja.','stek','','',0),
 z('Babcia robiła pierogi z cebulką. Zrobisz takie same?','pierogi','','cebula'),
 z('Coś płynnego i ciepłego, co pachnie lasem po deszczu.','zupa','','grzyby'),
 z('Pomidorowa z zielonym listkiem na wierzchu. Jak w niedzielę.','zupa','pomidor','bazylia'),
 z('Stek w sosie, od którego się kicha.','stek','pieprz'),
 z('Makaron biały jak duch. I grzyby, żeby duch nie był sam.','makaron','smietana','grzyby'),
 z('Makaron w czerwonym sosie. Taki, żeby z uszu poszedł mi dym!','makaron','pomidor','chili'),
 z('Pierogi. Spalone na wiór. Nie pytaj dlaczego.','pierogi','','',2),
 z('Zupa, a w niej pływa małe słońce.','zupa','','jajko'),
 z('Boję się wampirów. Poproszę stek, który mnie obroni.','stek','','czosnek'),
 z('Makaron z czosnkiem i papryczką. Bez sosu, błagam.','makaron','','czosnek chili'),
 z('Pierogi pod białą kołderką. Niech im będzie ciepło.','pierogi','smietana'),
 z('Makaron z pomidorami i te małe, czarne, z dziurką w środku.','makaron','pomidor','oliwki'),
 z('Śniadanie w środku nocy: stek w punkt, a na nim jajko.','stek','','jajko'),
 z('Zupa, przy której się płacze, i ser, który się ciągnie.','zupa','','cebula ser'),
 z('Krem grzybowy. Kremowy ma być, nie wodnisty!','zupa','smietana','grzyby'),
 z('Makaron krótko gotowany, żeby stawiał opór. Do tego biały sos i ser.','makaron','smietana','ser',0),
 z('Pierogi, które pieką podwójnie: papryczka i pieprzowy sos.','pierogi','pieprz','chili'),
 z('Stek, mocno wypieczony. Cebula. Koniec rozmowy.','stek','','cebula',2),
 z('Marzy mi się pizza, ale na makaronie: czerwony sos, ser, zielone listki.','makaron','pomidor','ser bazylia'),
 z('Pomidorowa dla odważnych. Czosnek, papryczka i modlitwa.','zupa','pomidor','czosnek chili'),
 z('Pierogi, na to grzyby, a na grzyby ciemny, ostry sos z pieprzu.','pierogi','pieprz','grzyby'),
 z('Frytki. Złote, chrupiące i bez żadnych udziwnień.','frytki'),
 z('Frytki z serem i czymś, co szczypie w język.','frytki','','ser chili'),
 z('Frytki utopione w białym sosie. Czosnek też wrzuć, nie idę na randkę.','frytki','smietana','czosnek'),
 z('Dzieciństwo na talerzu: frytki i jajko.','frytki','','jajko')];
const jasniej=o=>`${BAZY[o.b]}, na ogniu ${OGN[o.h]}. ${o.s?'Sos '+SOSY[o.s].toLowerCase()+'.':'Bez sosu.'} ${o.a.length?'Dodatki: '+o.a.map(x=>DOD[x].toLowerCase()).join(', ')+'.':'Bez dodatków.'}`;
const IMIONA=['Pan Henryk','Pani Lidia','Taksówkarz','Pani Zofia','Nocny stróż','Pan Oskar','Studentka','Pani Irena','Pan Tadeusz','Kominiarz','Pielęgniarka','Pan Leon','Listonosz','Pani Halina','Dorożkarz','Pan Emil'];
const GADKI=[[],['Miło tu. Zawsze chodzę tędy, a widzę to miejsce pierwszy raz.','Dawno nikt mi tak nie ugotował.','Ładne kotary. Czemu zawsze zasłonięte?'],
 ['Ten obraz na ścianie patrzył w drugą stronę, prawda?','Pyszne. Szkoda, że poprzednia obsługa tak nagle zniknęła.'],
 ['Kto to płacze pod podłogą? A, nic. Pewnie rury.','Zostawiam napiwek. Tam, dokąd idę, się nie przyda.'],
 ['Na zewnątrz nie ma już ulicy. Wiesz o tym?','Smakuje dymem. Tu wszystko smakuje dymem.'],
 ['Siedem nocy. Nikt nie wytrzymał siedmiu nocy.','Mam wrażenie, że siedzę tu od zawsze.'],
 ['On już siedzi na dworze. Czeka na swoją kolej.','Uciekaj, póki pamiętasz, jak masz na imię.'],
 ['To ostatnia noc. Czujesz?','Powiedz mu, że czekaliśmy wszyscy.']];
const DUCHY=[null,
 {n:'Pani Róża',wyg:{skin:'#cfc3d6',hair:'#e9e4ee',st:'kok',ub:'#17131f',dod:'woal',zmarla:1},...z('Zupa jak z domu, dziecko. Czerwona, z listkiem bazylii i jajkiem. Nie jadłam od tak dawna…','zupa','pomidor','bazylia jajko'),
  ok:'Tak… dokładnie tak smakowało tamtego wieczoru. Pamiętam go. Siedział przy oknie i zamówił makaron. Nigdy go nie dostał.',nie:'Nie. To nie ten smak. Przyjdę za sto lat.',fr:'Zamówił makaron.'},
 {n:'Skrzypek',wyg:{skin:'#b9c4cf',hair:'#222a35',st:'dlugie',ub:'#28323f',dod:'skrzypce',zmarla:1},...z('Moje skrzypce nie mają strun. Zagrałbym za stek krwisty, z grzybami i ciemnym sosem, który drapie w gardle.','stek','pieprz','grzyby',0),
  ok:'Słyszysz? Znowu grają. On też lubił, gdy kończono wcześnie. „Krótko na ogniu”, prosił. Krótko.',nie:'Fałszywa nuta. Szkoda.',fr:'Prosił, żeby trzymać krótko na ogniu.'},
 {n:'Gość bez twarzy',wyg:{skin:'#e6d8c8',hair:'#111',st:'melonik',ub:'#1c1c22',dod:'brak',zmarla:1},...z('(Podaje kartkę) „PIEROGI. BIAŁY SOS. SER. CZOSNEK. PROSZĘ NIE PATRZEĆ”.','pierogi','smietana','ser czosnek'),
  ok:'(Podaje drugą kartkę) „SOS BYŁ CZERWONY JAK KOTARY. WIDZIAŁEM TO, KIEDY MIAŁEM OCZY”.',nie:'(Zgniata kartkę i wychodzi przez ścianę)',fr:'Sos czerwony jak kotary.'},
 {n:'Bliźniaczki',wyg:{skin:'#d9cbd0',hair:'#7a1d22',st:'warkocze',ub:'#5b0f1c',dod:'blizn',zmarla:1},...z('— Ona chce makaron z oliwkami. — A ona z cebulą. — Na jednym talerzu. — W białym sosie. — I żadnych papryczek!','makaron','smietana','oliwki cebula'),
  ok:'— Dobre! — Powiemy ci coś. — Zaglądałyśmy mu do talerza. — Miały być grzyby. — I bazylia!',nie:'— Pomyliło ci się. — Jej też się wtedy pomyliło.',fr:'Miały być grzyby i bazylia.'},
 {n:'Inspektor',wyg:{skin:'#c9c6b4',hair:'#55503f',st:'kapelusz',ub:'#3b3a2c',dod:'wasy',zmarla:1},...z('Kontrola z roku 1926. Stek, mocno wypieczony, jajko i ser. Bez sosu. Notuję wszystko.','stek','','jajko ser',2),
  ok:'Zgodnie z przepisami. W aktach pożaru mam notatkę o ostatnim gościu: ani sera, ani czosnku. Nie znosił ich.',nie:'Uchybienie. Tak samo jak w dwudziestym szóstym.',fr:'Bez sera i bez czosnku.'},
 {n:'Stary Kucharz',wyg:{skin:'#b8a7a0',hair:'#8d8a88',st:'czapka',ub:'#d8d2cb',dod:'broda',zmarla:1},...z('Pierogi. Spalone, tak jak wszystko tamtej nocy. Cebula, czosnek i chili. Zasłużyłem.','pierogi','','cebula czosnek chili',2),
  ok:'Zamknąłem drzwi, żeby nikt nie wyszedł bez płacenia. Potem zajęła się kuchnia. Zapomniałem dodać mu chili i wróciłem po nie. Weź ten złoty klucz. Ja nie umiałem go użyć.',nie:'Nawet spalić nie umiesz porządnie.',fr:'Brakowało chili.',klucz:1}];
const OSTATNI={n:'Ostatni Klient',wyg:{skin:'#0d0709',hair:'#0d0709',st:'cylinder',ub:'#090406',dod:'ostatni',zmarla:1},...z('Dobry wieczór. Czekam od stu lat. Poproszę to, co wtedy.','makaron','pomidor','grzyby bazylia chili',0)};
const MIMIK=['Dobry wieczór. Jestem bardzo zwyczajnym człowiekiem. Poproszę zwyczajne danie.','Ładny fartuch. Miękki. Co dziś polecasz?','Zimno na dworze. Wpuścisz mnie dalej? Tylko coś zjem.','Wszyscy tacy smaczni… to znaczy: wszystko takie smaczne.'];
const ZNA=['Dobry wieczór, {i}. Nie poznajesz mnie? Przecież się znamy.','{i}! Mama kazała po ciebie przyjść. Ale najpierw coś zjem.'];

// ---- regulamin: jedna nowa zasada na noc ----
const REG=['Gotuj to, o co prosi gość. Kto nie wygląda jak człowiek, tego odpraw.','Zerkaj w lustro na ladzie. Kogo w nim nie widać, tego odpraw.','Gdy zgaśnie światło, niczego nie dotykaj, dopóki nie wróci.','Telefon odbieraj dopiero po trzecim dzwonku. Nigdy po szóstym.','Odpraw każdego, kto zna twoje imię. Nie masz tu znajomych.','Po godzinie 3:00 nie podajemy steków. Nikomu.','Ostatniego klienta nie wolno pomylić z nikim innym.'];
const LIST=['Witamy w restauracji „Ostatni Klient”. Umowa obejmuje siedem nocnych zmian, od 22:00 do 6:00. Zasad jest niewiele, ale traktujemy je poważnie.','Pierwsza noc minęła spokojnie. Goście bywają różni, dlatego na ladzie stanęło lustro.','Instalacja jest stara i czasem gaśnie światło. To, co wtedy słychać, to nie instalacja.','Podłączyliśmy telefon. Nie pytaj, kto dzwoni.','Coraz więcej osób o ciebie pyta. Nikomu nie podaliśmy twojego imienia.','Widzimy, że wciąż tu jesteś. Poprzednie osoby nie dotrwały do szóstej nocy.','To ostatnia zmiana. On dziś przyjdzie. Wiesz już, co zamówił?'];
const PLAN=[null,['g','g','m','g','d'],['g','m','g','m','d'],['g','c','m','g','m','d'],['g','t','m','g','m','d'],['g','z','c','m','g','d'],['g','t','m','m','g','s','d'],['g','z','c','m','g','o']];
// ---- anomalie: co noc wiadomości uczą rozpoznawać nową ----
const ANOM={oczy:['Czarne oczy','Oczy całe czarne, bez białek.'],lustro:['Bez odbicia','Nie widać go w lustrze.'],rece:['Długie ręce','Ręce i palce o wiele za długie.'],szyja:['Długa szyja','Szyja dwa razy dłuższa niż trzeba.'],usmiech:['Szeroki uśmiech','Uśmiech nie mieści się na twarzy.'],trzecie:['Trzecie oko','Dodatkowe oko na czole.'],usta:['Bez ust','Tam, gdzie usta, jest gładka skóra.'],lewituje:['Nie dotyka podłogi','Unosi się nad ziemią i lekko kołysze.']};
const NOWA=[null,'oczy','lustro','rece','szyja','trzecie','usta','lewituje'],znane=n=>[...NOWA.slice(1,n+1),...(n>=4?['usmiech']:[])];
const PROW={skin:'#e0b08c',hair:'#2a1c18',st:'krotkie',ub:'#4a3a5c',dod:'wasy'};
const NEWS=[null,
 ['Dobry wieczór, tu Wiadomości Nocne. W naszym mieście widziano osoby, które wyglądają jak ludzie. To nie są ludzie.','Zdjęcie obok zrobił świadek. Proszę spojrzeć na oczy: są całe czarne. Większość gości jest zupełnie zwyczajna, więc nie wpadajmy w panikę.','Jeśli ktoś taki stanie przy ladzie, odprawcie go. Nakarmiony siada przy stoliku i nadal jest głodny.'],
 ['Kolejna noc, kolejne zgłoszenia. Dziś pokazujemy portret wyjątkowo trudny do zrobienia.','Tak, rama jest pusta. Fotograf przysięga, że ktoś przed nim stał. Oni nie zostawiają odbicia.','Jeśli macie w pobliżu lustro, zerkajcie w nie przy każdym gościu.'],
 ['Zakład krawiecki zgłosił dziwne zamówienie: płaszcz z rękawami do samej ziemi.','Klient zapłacił i podziękował. Właściciel mówi, że podał mu rękę. Nadal liczy palce.','Patrzcie więc na dłonie, zanim przyjmiecie zamówienie. Dobranoc i smacznego.'],
 ['Pilny komunikat. Świadkowie opisują gości, którzy zaglądają przez okna na piętrze, stojąc na chodniku.','Zwracajcie uwagę na szyję. Inni z kolei uśmiechają się szerzej, niż pozwala twarz.','W restauracji przy naszej ulicy zniknęły wczoraj dwie osoby. Zostały po nich buty.'],
 ['Dobry wieczór. Mamy dziś nowe zdjęcie i bardzo prosimy nie patrzeć na nie zbyt długo.','Ono też patrzy. Ma czym: dodatkowe oko znajduje się na czole.','Redakcja przypomina: nie macie u siebie znajomych. Kto zna wasze imię, ten je skądś wziął.'],
 ['(Prowadzący siedzi nieruchomo. Napisy pojawiają się same.)','DZIŚ NIEKTÓRZY PRZYJDĄ BEZ UST. MÓWIĄ MIMO TO. PROSZĘ ICH NIE SŁUCHAĆ.','JA TEŻ NIE POWINIENEM MÓWIĆ. PRZEPRASZAM ZA USTERKI.'],
 ['Dobry wieczór, {i}. Tak, mówię do ciebie. Ogląda nas już tylko jedna osoba.','Ostatni z nich nie dotykają podłogi. Ziemia nie chce ich trzymać.','A po nich przyjdzie on. Zarezerwował stolik sto lat temu. To było ostatnie wydanie Wiadomości Nocnych.']];

// ---- sekrety ----
const SEK=[
 ['Zdjęcie za obrazem','Obsługa restauracji, rok 1926. Trzynaście osób. Jedna twarz jest wydrapana, ale fartuch wygląda znajomo.'],
 ['Zegar','Wskazówki zawsze wracają na 23:47. Na odwrocie ktoś wyrył: „wtedy zaczął się pożar”.'],
 ['Za kotarą','Na szybie są odciski dłoni. Dziesiątki dłoni. Wszystkie od środka.'],
 ['Odwrót menu','Lista pracowników. Przy każdym nazwisku siedem kresek i to samo słowo: „został”. Ostatnia linijka jest pusta.'],
 ['Piwnica','W świetle latarki widać trzynaście wieszaków. Dwanaście fartuchów jest nadpalonych. Trzynasty jest czysty i w twoim rozmiarze.'],
 ['Bilecik w różach','„Dla osoby z kuchni. Nie gniewam się. Wciąż czekam na swoje danie. O.K.”'],
 ['Lustro','Twoje odbicie nosi fartuch z 1926 roku. Uśmiecha się chwilę wcześniej niż ty.']];

// ---- sklep ----
const SKLEP=[['latarka','Latarka',180,'Pozwala bezpiecznie zejść do piwnicy, gdy się pojawi'],['sol','Krąg z soli',150,'Raz ochroni cię po złamaniu zasady'],['palnik','Spokojny palnik',120,'Wskaźnik ognia porusza się wolniej'],['swieca','Nowa świeca',140,'Zapala jedną zgaszoną świecę'],['kwiaty','Świeże kwiaty',60,'Zadowolenie gości +15%']];

// ---- zakończenia ----
const KON={
 ocaleni:['Wszyscy Ocaleni','najlepsze',['Pani Róża wstaje pierwsza. Za nią skrzypek, bliźniaczki, inspektor. Nawet kucharz zdejmuje czapkę.','Ostatni Klient odkłada widelec. „Teraz możemy iść”, mówi i otwiera drzwi, których nikt nie umiał otworzyć przez sto lat.','Wychodzicie wszyscy razem. Za wami, w oknach, po raz pierwszy świeci zwykłe słońce.'],'Pomóż wszystkim sześciorgu niezwykłych gości.'],
 poczatek:['Nowy Początek','dobre',['Wiesz już, co się tu stało. I wiesz, że to nie była twoja wina.','Drzwi puszczają. Biegniesz pustą ulicą, dopóki nie poczujesz zapachu porannego chleba.','Rok później otwierasz małą restaurację. Ma wielkie okna, żadnych kotar i zamyka się o dwudziestej.'],'Dowiedz się dość o przeszłości restauracji i wyjdź.'],
 swit:['Świt','dobre',['Siadasz i czekasz. Świece dopalają się równo, jedna po drugiej.','O szóstej przez kotary wpada pierwszy promień. Tam, gdzie dotyka ścian, tapeta blednie, a cienie znikają.','Rano przychodzi zwykły listonosz i pyta, czy jest kawa. Jest.'],'Dotrwaj do końca z trzema świecami i zadowolonymi gośćmi.'],
 zamkniete:['Zamknięte Na Zawsze','dobre',['Złoty klucz jest ciepły. Wychodzisz i zatrzaskujesz drzwi od zewnątrz.','Przekręcasz go raz. W środku gasną lampy. Drugi raz. Milkną głosy. Trzeci raz. Klucz rozsypuje się w pył.','Nazajutrz w tym miejscu jest tylko ceglana ściana. Nikt nie pamięta, że były tu drzwi.'],'Zdobądź złoty klucz.'],
 pytania:['Bez Odpowiedzi','neutralne',['Zdejmujesz fartuch i wychodzisz. Nikt cię nie zatrzymuje.','Na przystanku ogarnia cię dziwne uczucie, że ktoś wciąż siedzi przy oknie i czeka.','W kieszeni masz paragon. Pozycja pierwsza: „Do zobaczenia”.'],'Po prostu odejdź.'],
 ostatni:['Ostatni Klient','złe',['„To nie to”, mówi cicho i odsuwa talerz. Lampy gasną, jedna po drugiej, od okna do kuchni.','Drzwi zamykają się same. Zamek przekręca się trzy razy.','Ktoś zapala świecę przy stoliku pod oknem. Siedzisz przy nim. Przed tobą pusty talerz. Teraz to ty czekasz.'],'Podaj ostatniemu gościowi złe danie.'],
 pracownik:['Nowy Pracownik','złe',['Szef kładzie na ladzie umowę. „Nie spełniasz oczekiwań. Trzeba będzie odpracować”.','Podpis już na niej jest. Twój. Atrament dawno wysechł.','Zegar pokazuje 22:00. Znowu noc pierwsza. Wiążesz fartuch i nie pamiętasz, ile razy to już było.'],'Strać zadowolenie gości albo wszystkie pieniądze.'],
 wyjscia:['Nigdy Nie Było Wyjścia','złe',['Rzucasz fartuch i wybiegasz przez drzwi.','Za nimi jest sala. Czerwone kotary, złoty zegar, twoja lada. Biegniesz do następnych drzwi. I następnych.','Za setnymi drzwiami przestajesz liczyć. Dzwonek nad wejściem dźwięczy tak, jakby wszedł nowy gość.'],'Spróbuj uciec przed końcem.'],
 danie:['Danie Dnia','śmiertelne',['Gaśnie ostatnia świeca. W ciemności ktoś zasuwa krzesła. Bardzo wiele krzeseł.','Czujesz na ramieniu zimną dłoń. „Kuchnia przyjmie cię na stałe”, szepcze szef. Krzyk urywa się w połowie.','Rano na tablicy pojawia się nowa pozycja, wypisana jeszcze mokrą, czerwoną kredą: „Danie dnia: {i}”.'],'Złam zasady, aż zgasną wszystkie świece.'],
 piwnica:['Trzynasty Wieszak','śmiertelne',['Schodzisz po omacku. Czternaście stopni. Na dole coś oddycha, spokojnie i cierpliwie.','Klapa nad głową zatrzaskuje się. Drapiesz w drewno, aż w palcach zostają drzazgi. Obok twoich śladów są inne. Bardzo stare.','Oddech jest już tuż przy uchu. Potem w piwnicy znowu robi się cicho. Wszystkie trzynaście wieszaków jest zajętych.'],'Zejdź tam, gdzie nic nie widać.'],
 poczatku:['Od Początku','sekretne',['„Kto wtedy gotował?”, pytasz. Ostatni Klient patrzy na ciebie bardzo łagodnie.','Wydrapana twarz na zdjęciu. Czysty fartuch. Odbicie w lustrze. To ty stoisz w tej kuchni od 1926 roku.','„Dziękuję za kolację”, mówi. „Możesz już skończyć zmianę”. Rozwiązujesz fartuch. Pod spodem nie ma nikogo.'],'Poznaj wszystkie sekrety.']};
const KKOL={najlepsze:'#ffe08a',dobre:'#9fe0a0',neutralne:'#d8cfc4',złe:'#ff8a8a','śmiertelne':'#ff4d5e',sekretne:'#d9a2ff'};

// ---- dźwięk: tworzony w przeglądarce ----
let ac=null,szum=null,WY,PG,glos=1,nut=0,krokM=0;
function start(){if(ac){ac.resume?.();return}try{ac=new(window.AudioContext||webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-18;c.connect(ac.destination);WY=ac.createGain();WY.connect(c);
 const n=ac.sampleRate*2.6|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}PG=ac.createConvolver();PG.buffer=b;const pg=ac.createGain();pg.gain.value=.5;PG.connect(pg).connect(WY);
 // deszcz za oknem i niski pomruk sali
 const m=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),d=m.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.82+(Math.random()*2-1)*.18;d[i]=l+(Math.random()>.9993?(Math.random()-.5)*.9:0)}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[d.length-4000+i]*(1-k)}const q=ac.createBufferSource(),f=ac.createBiquadFilter();q.buffer=m;q.loop=true;q.loopEnd=(d.length-4000)/ac.sampleRate;f.type='lowpass';f.frequency.value=1500;szum=ac.createGain();szum.gain.value=.13;q.connect(f).connect(szum).connect(WY);q.start();
 for(const h of[49,73.6]){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=h;g.gain.value=.03;o.connect(g).connect(WY);o.start()}nut=ac.currentTime+.4;setInterval(muzyka,120);cisza()}catch{ac=null}}
const cisza=()=>{if(WY)WY.gain.value=Z.cisza?0:.9};
function ton(f,t=.3,typ='sine',v=.12,op=0,f2=f,pog=.35){if(!ac||Z.cisza)return;const o=ac.createOscillator(),g=ac.createGain(),s=(op>1e3?op-1e3:ac.currentTime+op);o.type=typ;o.frequency.setValueAtTime(f,s);if(f2!==f)o.frequency.exponentialRampToValueAtTime(f2,s+t);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+.006);g.gain.exponentialRampToValueAtTime(.0008,s+t);o.connect(g).connect(WY);if(pog){const q=ac.createGain();q.gain.value=pog;g.connect(q).connect(PG)}o.start(s);o.stop(s+t+.02)}
function szept(f,t,v,op=0,q=1.2){if(!ac||Z.cisza)return;const s=ac.createBufferSource(),b=szept.b??=(()=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})(),F=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime+op;s.buffer=b;s.loop=true;F.type='bandpass';F.frequency.value=f;F.Q.value=q;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+t*.3);g.gain.exponentialRampToValueAtTime(.0005,n+t);s.connect(F).connect(g).connect(WY);g.connect(PG);s.start(n,Math.random()*.5);s.stop(n+t+.05)}
// stary walc; im dalsza noc, tym wolniej i bardziej fałszywie
const WALC=[[57,60,64],[52,56,62],[52,56,62],[57,60,64],[53,57,62],[57,60,64],[52,56,59],[57,60,64]],MELO=[76,0,0,77,76,75, 76,0,74,71,0,0, 74,0,0,76,74,73, 74,0,72,69,0,0, 77,0,0,81,79,77, 76,0,0,72,0,69, 71,0,72,74,71,68, 69,0,0,0,0,0];
function muzyka(){if(!ac||ac.state!=='running'||Z.cisza)return;if(nut<ac.currentTime-1)nut=ac.currentTime+.05;const n=G?G.n:3,q=.27+n*.012,fal=()=>1+(Math.random()-.5)*.0022*n;while(nut<ac.currentTime+.35){const t=krokM%6,b=(krokM/6|0)%8,H=m=>440*2**((m-69)/12)*fal(),A=WALC[b],w=1e3+nut;krokM++;nut+=q;if(dotkF||!$('ciemno').hidden)continue;if(t===0)ton(H(A[0]-12),1.5,'sine',.075,w);if(t===2||t===4)for(const m of A)ton(H(m),.5,'triangle',.016,w);const m=MELO[b*6+t],gra=(krokM/48|0)%3!==2;if(m&&gra){ton(H(m),1.5,'sine',.042,w,undefined,.8);ton(H(m)*4.02,.35,'sine',.008,w)}}}
// „bla bla”: każdy gość ma swój głos
function gadaj(t,op){if(!ac||Z.cisza)return;const n=Math.min(op?0:16,t.length/5|0);let c=.15;for(let i=0;i<n;i++){const f=(105+Math.random()*34)*glos;ton(f,.11,'sawtooth',.018,c,f*(.86+Math.random()*.3),.2);ton(f*(3+Math.random()*3),.09,'sine',.02,c,undefined,.2);if(glos>1.3||glos<.7)szept(1900+Math.random()*900,.14,.03,c);c+=.1+(Math.random()<.18?.16:0)}}
const dz={hop(){ton(330,.12,'sine',.06,0,620)},plask(){ton(190,.09,'sine',.14,0,90);szept(1200,.08,.05)},ryk(){ton(66,1.9,'sawtooth',.16,0,120);ton(71,1.9,'sawtooth',.12,0,48);szept(420,1.8,.4,0,.7);dz.oddech(5)},siorb(){szept(700,.9,.3,0,2);szept(1500,.8,.3,.35,3);ton(160,1.1,'sawtooth',.05,0,900);ton(900,.16,'sine',.15,1.15,180)},bek(){ton(92,.75,'sawtooth',.17,0,58);ton(97,.7,'square',.06,.03,52);szept(260,.6,.16)},szumi(t){szept(3200,t,.14,0,.3);ton(1000,.05,'square',.015)},dzwonek(){ton(1568,1.3);ton(2093,1.5,'sine',.07,.12);szept(300,.5,.05,.1)},klik(){ton(420,.06,'triangle',.07)},kasa(){[784,988,1319].forEach((f,i)=>ton(f,.3,'triangle',.09,i*.08));szept(4200,.12,.05)},zle(){ton(180,.6,'sawtooth',.06,0,70)},strach(){ton(70,1.6,'sawtooth',.2,0,38);ton(933,1.2,'sawtooth',.06,0,311);ton(989,1.2,'square',.05,0,290);szept(1700,1.1,.5)},tel(){for(let i=0;i<8;i++)ton(i%2?860:1040,.08,'square',.04,i*.07)},sekret(){[659,622,659,494,587,523].forEach((f,i)=>ton(f,.7,'sine',.08,i*.17,undefined,.8))},syk(){szept(4600,.35,.035)},serce(){ton(58,.2,'sine',.42);ton(50,.24,'sine',.36,.25)},oddech(i){szept(520,1.1,.05*i,.5,.8)},krok(v){if(v>.02){ton(82,.09,'sine',.2*v+.02);szept(900,.06,.05*v+.01)}}};

// ---- wygląd zwykłych gości ----
const wyglad=()=>({skin:los(['#f3c9a5','#e2a878','#c98a5e','#8d5a3b','#f7d8bd']),hair:los(['#3a1d12','#6b3518','#c98a3a','#1d1518','#8f8a86','#9c2f1f']),st:los(['krotkie','dlugie','kok','irokez','loki','lysy','warkocze']),ub:los(['#2f4a5c','#5a6b3a','#6b3a5c','#8a5a2a','#3a3a55','#7a2f2a']),dod:los(['okulary','wasy','korale','szalik','','broda'])});

// ---- sala i goście: obraz robi scena.js ----
function sala(){S3.noc(G?G.n:1,G?G.zycia:3,G?G.sek:[],!!G);S3.sw(1);S3.tryb(G?'sala':'tyt')}
async function wejdz(o){glos=o.d||o.ost?1.35:o.zly?.62:.85+Math.random()*.6;if(o.an&&Math.random()<.5)glos=1;dz.dzwonek();S3.wejscie(o.an?{...o.wyg,an:o.an}:o.wyg,o===OSTATNI?5200:2500);await spij(o===OSTATNI?5400:2650)}
async function wyjdz(){S3.wyjscie();await spij(1300)}
async function siada(zly){S3.usiadz({...k,og:0},zly);await spij(1500)}
let zli=[];
// po każdym wydarzeniu: ktoś najedzony wychodzi, ktoś nienajedzony...
async function stoliki(koniec){const L=S3.siedzi().filter(x=>!x.zly);if(zli.length&&(--zli[0]<=0||koniec)){zli.shift();await uczta();if(zli.length&&koniec)return stoliki(koniec)}else if(L.length>3||L.length>2&&Math.random()<.5)S3.wstan(L[0].id)}
async function uczta(){if(!S3.siedzi().some(x=>x.zly))return;
 if(!Z.lagodnie){const r=S3.zjedz();if(r){nut=ac?ac.currentTime+7:0;await new Promise(ok=>{const b=bieg;S3.zjF.f=n=>{if(b!==bieg)return;[()=>{dz.serce();szept(300,1.4,.08)},()=>{dz.ryk()},()=>dz.siorb(),()=>dz.bek()][n-1]()};S3.zjF.k=()=>b===bieg&&ok()});nastroj(-10);await kara('Przy stoliku siedziały dwie osoby. Teraz nie ma żadnej. Na krześle został but.',1);return}}
 else{const x=S3.siedzi().find(x=>x.zly);S3.wstan(x.id);S3.trzes();dz.bek();await spij(900)}
 nastroj(-10);await kara('Przy stoliku siedziała anomalia. Wstała, oblizała się i wyszła. Na podłodze został but.',1)}
// ---- okna ----
function okno(el,html,guz,kl='rzad'){return new Promise(r=>{el.innerHTML=html+(guz?`<div class="${kl}">${guz.map(([k,t,c,d])=>`<button data-k="${k}" class="${c||''}" ${d?'disabled':''}>${t}</button>`).join('')}</div>`:'');el.hidden=false;
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{dz.klik();start();r(b.dataset.k)})})}
async function mow(kto,t,guz=[['ok','Dalej','gl']]){gadaj(t);const r=await okno($('mowa'),`<h3>${esc(kto)}</h3><p>${esc(t)}</p>`,guz);$('mowa').hidden=true;return r}
async function modal(html,guz,kl,el='modal'){const e=$(el),p=okno(e,'',null);e.innerHTML='<div class="karta" role="dialog" aria-modal="true"></div>';const q=okno(e.firstChild,html,guz,kl);e.scrollTop=0;e.querySelector('button:not(:disabled)')?.focus({preventScroll:true});const r=await q;e.hidden=true;return r}
let kt;function kom(t){const k=$('kom');k.textContent=t;k.hidden=false;clearTimeout(kt);kt=setTimeout(()=>k.hidden=true,2600)}
const zl=x=>x.toFixed(2).replace('.',',');
let godz='22:00';
function hud(){$('hud').hidden=false;$('hn').textContent='noc '+G.n;$('hg').textContent=godz;const[h,m]=godz.split(':');$('wsk').setAttribute('transform',`rotate(${h%12*30+m/2} 20 21)`);
 $('hm').textContent=G.mood+'%';$('hb').setAttribute('d',G.mood>60?'M12 25q8 7 16 0':G.mood>30?'M12 27h16':'M12 29q8-7 16 0');$('hk').textContent=innerWidth<600?Math.round(G.kasa):zl(G.kasa);$('hz').textContent=G.sek.length+'/7';$('hl').textContent=G.zycia+'/3';
 $('hs').innerHTML=`<path d="M14 18h12v19H14z" fill="#f8e7cd"/>${G.zycia?'<path d="M20 2q9 9 0 15-9-6 0-15z" fill="#ffb52e"/>':''}`}
const nastroj=d=>{G.mood=Math.max(0,Math.min(100,G.mood+d));hud()};
async function straszak(){dz.strach();if(Z.lagodnie){S3.trzes();await spij(500)}else{S3.strach();await spij(1050)}}
async function kara(t,cicho){if(G.rzeczy.sol){G.rzeczy.sol=0;dz.sekret();await modal(`<h2>Krąg z soli</h2><p>${t}</p><p>Coś rusza w twoją stronę, ale zatrzymuje się na białej linii. Sól czernieje. Drugi raz nie zadziała.</p>`,[['ok','Uff','gl']]);return}
 if(!cicho)await straszak();G.zycia--;S3.swiece(G.zycia);hud();await modal(`<h2>Gaśnie świeca</h2><p>${t}</p><p>${G.zycia?`Zostało świec: <b>${G.zycia}</b>. Gdy zgaśnie ostatnia, nie wyjdziesz stąd.`:'To była ostatnia świeca.'}</p>`,[['ok','Dalej','gl']])}

// ---- kuchnia ----
let k=null;
const STREFY=[[.18,'surowe','#d98a94',-1],[.45,'krótko','#f0a35a',0],[.74,'w punkt','#ffd76a',1],[1,'mocno','#8a5a44',2]];
function kuchnia(o){GRA.o=o;k={b:'',s:'',a:[],h:null,og:0};let poz=0,cz=1,ost=performance.now();const el=$('kuch'),T=G.rzeczy.palnik?10:6.5,CZ=o.ost?1e6:120,GN={garnek:'garnku',patelnia:'patelni',frytownica:'frytownicy'};
 const wsk=o.ost?`Notatki: ${G.duch.length?G.duch.map(i=>DUCHY[i].fr).join(' '):'brak. Nikt ci nie powiedział, co zamówił.'}`:'';
 el.innerHTML=`<div id="kc"><b>${esc(o.n)}</b><p>${esc(o.jasno?jasniej(o):o.t)} ${esc(wsk)}</p><div title="Cierpliwość gościa"><i style="width:100%"></i></div></div><div id="kety" hidden></div>
 <div id="kd"><div id="ogien" hidden>${STREFY.map((s,i)=>`<span style="width:${(s[0]-(i?STREFY[i-1][0]:0))*100}%;background:${s[2]}">${s[1]}</span>`).join('')}<i></i></div>
 <nav>${[['Podstawy',-3.3],['Kuchenka',-.55],['Sosy',1.48],['Dodatki',3.15],['Dzwonek',4.35]].map(([t,x])=>`<button data-x="${x}">${t}</button>`).join('')}</nav>
 <div class="kr"><button id="kl" aria-label="W lewo">◀</button><button id="kosz">Do kosza</button><button class="gl" id="wyd" disabled>Podaj gościowi</button><button id="kp" aria-label="W prawo">▶</button></div></div>`;S3.danie(k);S3.gotuj(null,0);S3.tryb('kuch');el.hidden=false;document.activeElement?.blur?.();
 const pas=$('ogien'),igla=pas.querySelector('i'),cb=el.querySelector('#kc i'),ety=$('kety'),b=bieg;let koniec=false;
 const odsw=()=>{if(koniec)return;S3.danie(k);S3.gotuj(k.og?k.b:null,poz);pas.hidden=!k.og;$('wyd').disabled=!k.b||k.h===null},rzuc=(id,sk)=>{dz.hop();S3.leci(id,sk,()=>{if(b!==bieg)return;dz.plask();odsw()})};
 const zdejmij=()=>{const id=k.b;k.og=0;k.h=STREFY.find(s=>poz<=s[0])?.[3]??2;S3.gotuj(null,0);pas.hidden=true;kom('Na talerzu: '+BAZY[id].toLowerCase()+', '+(k.h<0?'surowe':OGN[k.h]));rzuc(id,S3.GDZ[id])};
 const bierz=id=>{if(koniec||!id)return;const r=S3.IT[id]?.r;
  if(r==='b'){if(k.og||k.h!==null)return kom('Podstawa jest już zrobiona. Od nowa zaczniesz przyciskiem „Do kosza”.');if(k.b===id)return kom('Teraz na ogień: '+S3.GDZ[id]+'.');k.b=id;rzuc(id)}
  else if(r==='s'){if(k.s===id){k.s='';dz.klik();kom('Sos zabrany');odsw()}else{k.s=id;rzuc(id)}}
  else if(r==='a'){if(k.a.includes(id)){k.a=k.a.filter(x=>x!==id);dz.klik();kom(DOD[id]+': zabrane z talerza');odsw()}else{k.a=[...k.a,id];rzuc(id)}}
  else if(id==='dzwonek')podaj();
  else if(k.og){if(S3.GDZ[k.b]===id)zdejmij();else kom('Coś już się robi w innym miejscu: '+S3.GDZ[k.b]+'.')}
  else if(!k.b)kom('Najpierw weź podstawę z lewej strony blatu.');else if(k.h!==null)kom('To danie już jest gotowe.');
  else if(S3.GDZ[k.b]!==id)kom(BAZY[k.b]+' robi się w: '+S3.GDZ[k.b]+'.');else{poz=0;dz.syk();k.og=1;S3.leci(k.b,'talerz',()=>b===bieg&&odsw());S3.danie(k);kom('Kliknij jeszcze raz, żeby zdjąć z ognia')}};
 const kosz=()=>{if(k.b||k.s||k.a.length){G.kasa=Math.max(0,G.kasa-8);hud();dz.plask();kom('Składniki do kosza: −8,00')}k={b:'',s:'',a:[],h:null,og:0};poz=0;odsw()};
 S3.kuch(bierz);GRA.bierz=bierz;kuP={bierz:()=>bierz(S3.kWyb()),kosz,podaj:()=>podaj()};$('kosz').onclick=kosz;el.querySelectorAll('nav button').forEach(q=>q.onclick=()=>{dz.klik();S3.kDo(+q.dataset.x)});
 let jz=0;for(const[i,q]of[['kl',-1],['kp',1]]){const e=$(i);e.onpointerdown=()=>{jz=q;S3.kDo(S3.kx+q*.35)};for(const n of['onpointerup','onpointerleave','onpointercancel'])e[n]=()=>jz=0}
 odsw();let podaj=()=>{};
 return new Promise(r=>{const t=()=>{if(koniec||b!==bieg)return;const n=performance.now(),d=Math.min(.1,(n-ost)/1000);ost=n;if($('info').hidden){cz=Math.max(0,cz-d/CZ);cb.style.width=cz*100+'%';if(jz)S3.kDo(S3.kx+jz*d*2.6);if(k.og){poz+=d/T*(GRA.szyb||1);if(Math.random()<d*3)dz.syk();if(poz>=1){poz=1;zdejmij();kom('Przypaliło się!')}else S3.gotuj(k.b,poz);igla.style.left=poz*100+'%'}}
   let e=S3.kOpis();if(e&&(e.x<0||e.x>innerWidth))e=null;ety.hidden=!e;if(e){ety.textContent=e.t;ety.style.left=Math.max(70,Math.min(innerWidth-70,e.x))+'px';ety.style.top=e.y+'px'}requestAnimationFrame(t)};requestAnimationFrame(t);
  podaj=()=>{if(koniec)return;if(!k.b||k.h===null)return kom(k.b?'Danie jest surowe. Najpierw na ogień.':'Talerz jest pusty.');koniec=true;kuP=null;dz.dzwonek();el.hidden=true;S3.tryb('sala');r({p:ocena(o,k),cz})};$('wyd').onclick=podaj})}
let kuP=null;
function ocena(o,k){let p=100;if(k.b!==o.b)p-=50;if(k.h!==o.h)p-=25;if(k.s!==o.s)p-=25;for(const a of o.a)if(!k.a.includes(a))p-=18;for(const a of k.a)if(!o.a.includes(a))p-=16;return Math.max(0,p)}

// ---- goście ----
const STOP={};
function sprawdz(){if(G.zycia<=0)return final('danie');if(G.mood<=0)return final('pracownik')}
async function gosc(o){await wejdz(o);let r,t=o.t;
 for(;;){r=await mow(o.n,t,[['tak','Już gotuję','gl'],...(o.jasno||o.d?[]:[['co','Możesz jaśniej?']]),['nie','Odpraw']]);if(r!=='co')break;o.jasno=1;t=jasniej(o)}
 if(r==='nie'){if(o.zly){dz.sekret();await mow(o.n,o.zlyOk);nastroj(3);kom('Dobra decyzja');}
  else{dz.zle();nastroj(-10);await mow(o.n,o.d?'Odprawiasz mnie? Znowu? Dobrze. Umiem czekać.':'Słucham?! Moja noga więcej tu nie postanie!')}await wyjdz();return}
 const{p,cz}=await kuchnia(o);
 if(o.an){G.kasa+=30;dz.kasa();hud();await mow(o.n,los(['Dziękuję. Usiądę przy kimś. Nie lubię jeść w samotności.','Pachnie dobrze. Ten pan przy stoliku też.','To na początek. Rozejrzę się, co jeszcze macie.']),[['ok','Smacznego! +30,00','gl']]);await siada(1);zli.push(1+(Math.random()*2|0));return}
 if(o.zly){await wyjdz();await kara(o.zlyKara);return}
 if(o.d){if(p>=85){dz.sekret();await mow(o.n,o.ok);G.duch.push(o.d);if(o.klucz)G.klucz=true;G.kasa+=60;nastroj(6);kom('Zapisano w notatniku: „'+o.fr+'”')}else{dz.zle();nastroj(-8);await mow(o.n,o.nie)}await wyjdz();return}
 const cena=28+o.a.length*6+(o.s?6:0);
 if(p>=85){const nap=Math.round(cz*20);G.kasa+=cena+nap;dz.kasa();nastroj(5);await mow(o.n,Math.random()<.75?los(GADKI[G.n].length?GADKI[G.n]:['Pyszne! Usiądę przy oknie, jeśli można.']):'Pyszne! Dokładnie o to mi chodziło.',[['ok',`Dziękuję! +${zl(cena+nap)}`,'gl']])}
 else if(p>=50){G.kasa+=cena/2;dz.klik();nastroj(-6);await mow(o.n,'Hm. Nie do końca o to mi chodziło. Zapłacę połowę.',[['ok',`Trudno, +${zl(cena/2)}`,'gl']])}
 else{dz.zle();nastroj(-15);await mow(o.n,'Co to w ogóle jest? Nie zapłacę za to!');await wyjdz();return}
 await siada(0)}
const zwykly=()=>{let i=G.pula.findIndex(x=>G.n<6||ZAM[x].b!=='stek');if(i<0){G.pula=tasuj(ZAM.map((_,i)=>i).filter(x=>G.n<6||ZAM[x].b!=='stek'));i=0}const[x]=G.pula.splice(i,1);return{n:los(IMIONA),wyg:wyglad(),...ZAM[x]}};
const EV={
 g:()=>gosc(zwykly()),d:()=>gosc({...DUCHY[G.n],d:G.n}),
 m(){const L=znane(G.n),an=G.nowa?los(L):NOWA[G.n],o=zwykly();G.nowa=1;return gosc({...o,an,t:Math.random()<.5?o.t:los(MIMIK),wyg:{...o.wyg,dod:'',...(an==='trzecie'||an==='usmiech'||an==='usta'?{st:los(['krotkie','lysy','kok'])}:{})},zly:1,zlyOk:los(['(Uśmiecha się) Spostrzegawczość. Szkoda. Wyglądasz tak smacznie.','Jeszcze wrócę. Kiedy zmienisz okulary.','(Syczy jak czajnik i wycofuje się tyłem)'])})},
 z(){return gosc({...zwykly(),n:'Ktoś znajomy',t:los(ZNA).replace('{i}',Z.imie),zly:1,zlyOk:'(Głos nagle się zmienia) Jeszcze powiesz mi, gdzie mieszkasz.',zlyKara:'Nie masz tu znajomych. To coś zna teraz nie tylko twoje imię.'})},
 s(){return gosc({n:los(IMIONA),wyg:wyglad(),...z('Późno już. Poproszę zwykły stek, w punkt, z sosem pieprzowym.','stek','pieprz'),zly:1,zlyOk:'Regulamin? Rozumiem. Bardzo dobrze, że go czytasz.',zlyKara:`Była ${godz}. Po trzeciej nie podajemy steków. Teraz już wiesz, skąd bierze się mięso.`})},
 async c(){const c=$('ciemno');c.innerHTML='<div>Zgasło światło. Niczego nie dotykaj.</div>';S3.patrz(0,0);S3.sw(.012);c.hidden=false;dz.zle();let zle=false;const f=()=>zle=true;await spij(1300);addEventListener('pointerdown',f);addEventListener('keydown',f);dotkF=f;
  for(let i=1;i<6&&!zle;i++){dz.serce();S3.oczy(i);if(i>2)dz.oddech(i);if(i===2)c.innerHTML='';await spij(1500)}
  removeEventListener('pointerdown',f);removeEventListener('keydown',f);dotkF=null;S3.oczy(0);c.hidden=true;S3.sw(1);if(zle)await kara('Twoja dłoń dotknęła w ciemności czegoś, co nie było ladą.');else{S3.reka(true);dz.dzwonek();nastroj(2);await spij(700);await modal('<h2>Światło wraca</h2><p>Na ladzie, tuż przed tobą, widać świeży ślad dłoni. Ma o jeden palec za dużo.</p>',[['ok','Wycieram go i wracam do pracy','gl']]);S3.reka(false)}},
 async t(){let n=0,ile=0,gotowe=false;const m=$('mowa');const p=okno(m,'<h3>Telefon</h3><p id="dzyn">Cisza przed pierwszym dzwonkiem…</p>',[['od','Odbierz','gl'],['nie','Nie odbieraj']]);p.then(()=>gotowe=true);
  (async()=>{while(!gotowe&&n<8){await spij(1500);if(gotowe)break;n++;dz.tel();const e=$('dzyn');if(e)e.textContent='Dzyń! '.repeat(n)}if(!gotowe&&n>=8)m.querySelector('[data-k=nie]')?.click()})();
  const r=await p;ile=n;m.hidden=true;
  if(r==='nie'){nastroj(-4);await modal('<h2>Telefon milknie</h2><p>Nic się nie stało. Chyba. Ktoś stracił jednak cierpliwość.</p>',[['ok','Dalej','gl']])}
  else if(ile>=3&&ile<=6){G.kasa+=40;dz.sekret();hud();await modal(`<h2>Głos w słuchawce</h2><p>${G.n<6?'„Kto przeżył siódmą noc? Ten, kto wysłuchał wszystkich. Nie tylko żywych”.':'„Złoty klucz ma ten, kto zamknął drzwi. Nakarm go tak, jak na to zasłużył”.'}</p><p>Pod telefonem leży 40,00. Wcześniej ich nie było.</p>`,[['ok','Odkładam słuchawkę','gl']])}
  else await kara(ile<3?'Zbyt wcześnie. Po drugiej stronie ktoś dopiero wybierał, kogo zabrać.':'Zbyt późno. Po szóstym dzwonku to już nie telefon dzwoni.')},
 async o(){await wejdz(OSTATNI);dz.serce();const r=await mow('Ostatni Klient',OSTATNI.t,[['tak','Gotuję','gl'],['nie','Zamknięte. Proszę wyjść']]);
  if(r==='nie'){await mow('Ostatni Klient','Rozumiem. Drzwi są otwarte. Dla ciebie, nie dla mnie.');return final('pytania')}
  const{p}=await kuchnia({...OSTATNI,ost:1});if(p<100)return final('ostatni');
  dz.sekret();await mow('Ostatni Klient','(Bardzo długo milczy) Tak. To jest to danie. Sto lat, a wciąż ciepłe. Możesz teraz zrobić, co zechcesz.');
  const W=[['ocaleni','Zawołaj wszystkich, którzy tu utknęli',G.duch.length>=6,`Pomoc wszystkim niezwykłym gościom: ${G.duch.length} z 6`],['poczatku','Zapytaj, kto wtedy gotował',G.sek.length>=7,`Wszystkie sekrety: ${G.sek.length} z 7`],['zamkniete','Zamknij drzwi złotym kluczem',G.klucz,'Złoty klucz od kucharza'],['swit','Usiądź i poczekaj na świt',G.zycia===3&&G.mood>=80,`Trzy świece i 80% zadowolenia (masz ${G.zycia} i ${G.mood}%)`],['poczatek','Wyjdź. Znasz już prawdę',G.sek.length>=4,`Co najmniej 4 sekrety: ${G.sek.length} z 4`],['pytania','Po prostu wyjdź',true,'']];
  const w=await modal('<h2>Co robisz?</h2><p>Za oknem jest 5:59. Masz tylko jeden wybór.</p>',W.map(([i,t,m,c])=>[i,`<span>${t}<small>${m?'':'Potrzebne: '+c}</small></span>`,m&&i!=='pytania'?'gl':'',!m]),'lista');return final(w)}};

// ---- przebieg ----
async function graj(){const b=++bieg;S3.usun();S3.oczy(0);for(const i of['mowa','kuch','kon','tyt','modal','info','ciemno','tele'])$(i).hidden=true;
 for(;;){Z.noce[G.n]=JSON.parse(JSON.stringify(G));G.nowa=0;zapisz();godz='22:00';zli=[];S3.usun();sala();hud();S3.posadz(wyglad(),{b:'zupa',s:'',a:['grzyby'],h:1});if(G.n>1)S3.posadz(wyglad(),{b:'pierogi',s:'smietana',a:[],h:1});await wiadomosci();
  await modal(`<h2>Noc ${G.n} z 7</h2><p>${esc(LIST[G.n-1])}</p><ol>${REG.slice(0,G.n).map((x,i)=>`<li class="${i===G.n-1?'nowa':''}">${x}</li>`).join('')}</ol>${G.n===1?'<p>Rozglądaj się po sali. Tam, gdzie coś błyszczy, kryje się sekret. Gościom przy stolikach też możesz się przyjrzeć i kogoś wyprosić.</p>':''}`,[['ok','Otwieram restaurację','gl']]);
  const P=[...PLAN[G.n]],zam=tasuj(P.filter((x,i)=>/[gm]/.test(x)&&i));P.forEach((x,i)=>{if(i&&/[gm]/.test(x))P[i]=zam.pop()});for(let i=0;i<P.length;i++){const m=Math.round((22*60+(P[i]==='o'?475:i*450/P.length))/10)*10%1440;godz=`${m/60|0}:${String(m%60).padStart(2,'0')}`;hud();await spij(500);if(await EV[P[i]]()===STOP||b!==bieg)return;await stoliki(i>=P.length-2);if(b!==bieg)return;if(sprawdz()===STOP)return}
  godz='6:00';hud();if(await poNocy()===STOP)return;G.n++}}
async function wiadomosci(){const w=G.n===7?{...PROW,an:'oczy',zmarla:1}:G.n===6?{...PROW,dod:'',an:'usta'}:G.n===5?{...PROW,zmarla:1}:PROW,L=NEWS[G.n],e=$('tele');S3.tv(G.n,w,NOWA[G.n]);$('hud').hidden=true;dz.szumi(1.1);nut=ac?ac.currentTime+3600:0;glos=.8;await spij(900);
 for(let i=0;i<L.length;i++){const t=L[i].replace('{i}',Z.imie);S3.tvZak(i?.8:.3);dz.szumi(.3);S3.tvMow(t.length*.035);gadaj(t);const r=await okno(e,`<p>${esc(t)}</p>`,[['ok',i<L.length-1?'Dalej':'Wyłącz telewizor','gl'],...(i<L.length-1?[['x','Pomiń']]:[])]);if(r==='x')break}
 e.hidden=true;dz.szumi(.4);nut=0;S3.tryb('sala');hud()}
async function poNocy(){const cz=90;G.kasa-=cz;hud();if(G.kasa<0)return final('pracownik');
 for(;;){const L=SKLEP.map(([i,n,c,o])=>{const ma=i==='swieca'?G.zycia>=3:i==='kwiaty'?G.mood>=100:!!G.rzeczy[i];return[i,`<span>${n}<small>${o}</small></span><b>${ma?(i==='swieca'||i==='kwiaty'?'Zbędne':'Masz'):zl(c)}</b>`,'',ma||G.kasa<c]});
  const r=await modal(`<h2>Koniec nocy ${G.n}</h2><p>Czynsz: −${zl(cz)}. Zostało ci <b>${zl(G.kasa)}</b>. Zadowolenie gości: <b>${G.mood}%</b>, świece: <b>${G.zycia} z 3</b>.</p><p>Przed drzwiami stoi stragan. Nikt nie wie, kto na nim sprzedaje.</p>`,[...L,['ok','Następna noc','gl']],'lista');
  if(r==='ok')return;const s=SKLEP.find(x=>x[0]===r);G.kasa-=s[2];dz.kasa();if(r==='swieca'){G.zycia++;S3.swiece(G.zycia)}else if(r==='kwiaty')nastroj(15);else G.rzeczy[r]=1;hud()}}
function final(id){bieg++;S3.usun();S3.noc(G.n,G.zycia,G.sek,true);S3.oczy(0);S3.reka(false);S3.final(id);$('hud').hidden=true;$('ciemno').hidden=true;const K=KON[id];if(!Z.kon.includes(id))Z.kon.push(id);zapisz();const e=$('kon');for(const i of['mowa','kuch','modal','info','tele'])$(i).hidden=true;
 dz[['dobre','najlepsze'].includes(K[1])?'sekret':'strach']();let s=0;
 const rys=()=>{gadaj(K[2][s],1);e.innerHTML=`<div><h2>${K[0]}</h2><b style="color:${KKOL[K[1]]}">Zakończenie ${K[1]}, odkryte ${Z.kon.length} z ${Object.keys(KON).length}</b><p>${esc(K[2][s].replace('{i}',Z.imie))}</p><div class="rzad">${s<2?'<button class="gl" id="kd1">Dalej</button>':'<button class="gl" id="kd2">Wybierz noc i spróbuj inaczej</button><button id="kd3">Ekran tytułowy</button>'}</div></div>`;
  if(s<2)$('kd1').onclick=()=>{s++;dz.klik();rys()};else{$('kd2').onclick=()=>noce();$('kd3').onclick=()=>tytul()}};
 rys();e.hidden=false;return STOP}
async function noce(){const N=Object.keys(Z.noce).map(Number).sort((a,b)=>a-b);const r=await modal('<h2>Od której nocy?</h2><p>Wrócisz do stanu, który był na jej początku. Późniejsze noce zapiszą się od nowa.</p>',[...N.map(n=>{const g=Z.noce[n];return[n,`<span>Noc ${n}<small>Sekrety ${g.sek.length} z 7, uratowani goście ${g.duch.length} z 6, świece ${g.zycia}</small></span>`]}),['x','Wróć']],'lista','info');
 if(r==='x')return;G=JSON.parse(JSON.stringify(Z.noce[r]));for(const n of N)if(n>r)delete Z.noce[n];graj()}
const album=()=>modal(`<h2>Zakończenia: ${Z.kon.length} z ${Object.keys(KON).length}</h2><div class="album">${Object.entries(KON).map(([i,K])=>Z.kon.includes(i)?`<div><img src="${S3.miniatura(i)}" alt=""><b>${K[0]}</b><span style="color:${KKOL[K[1]]}">${K[1]}</span></div>`:`<div><svg viewBox="0 0 800 450"><rect width="800" height="450" fill="#26070e"/><text x="400" y="290" font-size="210" text-anchor="middle" fill="#6e4a22" font-family="Yeseva One,Georgia">?</text></svg><b>Nieodkryte</b><span>${K[3]}</span></div>`).join('')}</div>`,[['x','Wróć','gl']],'rzad','info');
async function notatnik(){for(;;){const r=await modal(`<h2>Notatnik</h2><p><b>Regulamin</b></p><ol>${REG.slice(0,G.n).map(x=>`<li>${x}</li>`).join('')}</ol><p><b>Anomalie, które już znasz</b></p><ul>${znane(G.n).map(i=>`<li><b>${ANOM[i][0]}.</b> ${ANOM[i][1]}</li>`).join('')}</ul><p><b>Co zamówił ostatni klient?</b></p>${G.duch.length?`<ul>${G.duch.map(i=>`<li>${DUCHY[i].fr}</li>`).join('')}</ul>`:'<p>Jeszcze nic nie wiadomo. Pomagaj niezwykłym gościom.</p>'}<p><b>Sekrety: ${G.sek.length} z 7</b></p>${G.sek.length?`<ul>${G.sek.map(i=>`<li><b>${SEK[i][0]}.</b> ${SEK[i][1]}</li>`).join('')}</ul>`:''}`,[['x','Wracam do gry','gl'],['a','Zakończenia'],['c',Z.cisza?'Włącz dźwięk':'Wycisz'],['l',Z.lagodnie?'Włącz nagłe strachy':'Bez nagłych strachów'],['t','Ekran tytułowy']],'rzad','info');
 if(r==='a')await album();else if(r==='c'){Z.cisza=!Z.cisza;zapisz();cisza()}else if(r==='l'){Z.lagodnie=!Z.lagodnie;zapisz()}else{if(r==='t')tytul();return}}}
const ZNAK='<svg class="znak" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#5f0c19" stroke="#e9bf6b" stroke-width="6"/><circle cx="100" cy="100" r="80" fill="none" stroke="#e9bf6b" stroke-width="2"/><g fill="none" stroke="#f2cf83" stroke-width="8" stroke-linecap="round"><path d="M58 44v32q0 16 14 16t14-16V44M72 44v112"/><path d="M126 156V44q26 20 20 66h-20" fill="#f2cf83"/></g></svg>';
function tytul(){bieg++;S3.usun();S3.oczy(0);S3.reka(false);G=null;for(const i of['mowa','kuch','kon','modal','info','ciemno','hud','tele'])$(i).hidden=true;sala();const N=Object.keys(Z.noce).map(Number),mx=N.length?Math.max(...N):0,e=$('tyt');
 e.innerHTML=`<div>${ZNAK}<h1>Ostatni Klient</h1><p>Siedem nocnych zmian. Gotuj, przestrzegaj regulaminu i dowiedz się, na kogo czeka ta restauracja.</p><label for="imie">Imię na plakietkę</label><input id="imie" maxlength="16" autocomplete="off" placeholder="Wpisz imię" value="${esc(Z.imie)}"><div class="lista">${mx?`<button class="gl" data-t="k" style="justify-content:center">Kontynuuj: noc ${mx}</button>`:''}<button class="${mx?'':'gl'}" data-t="n" style="justify-content:center">Nowa gra</button><button data-t="a" style="justify-content:center">Zakończenia: ${Z.kon.length} z ${Object.keys(KON).length}</button></div></div>`;e.hidden=false;
 $('imie').oninput=ev=>{Z.imie=ev.target.value.trim();zapisz()};
 e.querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{start();dz.klik();const t=b.dataset.t;if(t==='a')return album();if(!Z.imie){Z.imie='Nowa osoba'}
  if(t==='n'){if(mx>1&&await modal('<h2>Zacząć od nowa?</h2><p>Zapis nocy zniknie. Odkryte zakończenia zostaną.</p>',[['tak','Zaczynam od nowa','gl'],['nie','Wróć']],'rzad','info')!=='tak')return;Z.noce={};G=nowaG()}else G=JSON.parse(JSON.stringify(Z.noce[mx]));graj()})}
// klikanie po sali
const naHot=async h=>{if(!G||!$('ciemno').hidden||!$('info').hidden||!$('modal').hidden||!$('kon').hidden)return;
 const I=(t,x,g=[['x','Dobrze','gl']])=>modal(`<h2>${t}</h2><p>${x}</p>`,g,'rzad','info');
 if(h[0]==='g'){const x=S3.siedzi().find(x=>x.id===h);if(!x)return;const r=await modal(`<h2>Przyglądasz się gościowi</h2><img class="por" src="${S3.portret(x.w)}" alt="Gość przy stoliku"><p>${x.w.an==='lustro'?'Podnosisz lusterko. Widać w nim tylko puste krzesło.':x.w.an==='lewituje'?'Buty wiszą kawałek nad podłogą.':'Je powoli i nie podnosi wzroku.'}</p>`,[['x','Niech je dalej','gl'],['w','Wyproś']],'rzad','info');if(r==='w'&&S3.siedzi().some(x=>x.id===h)){S3.wstan(h);if(x.zly){zli.shift();dz.sekret();nastroj(4);kom('Dobre oko! To nie był człowiek.')}else{dz.zle();nastroj(-8);kom('To był zwykły gość. Wychodzi obrażony.')}}return}
 if(h==='drzwi'){if(G.n<4)return I('Drzwi','Zamknięte do rana. Klucz ma szef.');if(await I('Drzwi','Klamka jest dziś ciepła i daje się nacisnąć. Możesz uciec, choć to nie koniec umowy.',[['nie','Zostaję','gl'],['tak','Uciekam']])==='tak')final('wyjscia');return}
 const i=+h[1],od=[1,2,3,4,5,6,7][i];if(G.n<od)return I(['','Zegar','Kotara','Menu','','Róże','Lustro'][i],['','Tyka równo. Jest trochę do tyłu.','Ciężka, aksamitna. Pachnie dymem.','Makaron, pierogi, stek, zupa. Ceny sprzed stu lat.','','Świeże róże. Nikt nie wie, kto je przynosi.','W lustrze widać gości. Zwykle.'][i]);
 if(i===4&&!G.sek.includes(4)&&!G.rzeczy.latarka){if(await I('Klapa w podłodze','Na dole jest zupełnie ciemno i coś tam oddycha. Z latarką byłoby bezpieczniej. Zejść mimo to?',[['nie','Nie schodzę','gl'],['tak','Schodzę']])==='tak')final('piwnica');return}
 const nowy=!G.sek.includes(i);if(nowy){G.sek.push(i);dz.sekret();hud();S3.sekrety(G.sek)}
 I((nowy?'Sekret: ':'')+SEK[i][0],SEK[i][1])};S3.hot(naHot);
$('menu').onclick=()=>{if(G&&$('info').hidden&&$('ciemno').hidden)notatnik()};

// ---- pady: gałka lub krzyżyk wybiera, A zatwierdza, B zamyka, prawa gałka rozgląda się, X sprawdza to, co na środku ----
let dotkF=null;const PADY={},CEL=$('celow');
const wierzch=()=>['info','modal','tele','tyt','kon','kuch','mowa'].map($).find(e=>!e.hidden);
const wid=e=>[...e.querySelectorAll('button:not(:disabled),input')].filter(b=>b.offsetParent!==null||b.getClientRects().length);
function ruszF(x,y){const w=wierzch();if(!w)return;if(w.id==='kuch'){document.activeElement?.blur?.();S3.kRusz(x,y);return}const B=wid(w);if(!B.length)return;const a=B.includes(document.activeElement)?document.activeElement:null;if(!a){(w.querySelector('button.gl:not(:disabled)')||B[0]).focus();return}const r=a.getBoundingClientRect(),X=r.x+r.width/2,Y=r.y+r.height/2;let n=null,m=1e9;for(const b of B){if(b===a)continue;const q=b.getBoundingClientRect(),u=q.x+q.width/2-X,v=q.y+q.height/2-Y,p=u*x+v*y,s=Math.abs(u*y)+Math.abs(v*x);if(p<6)continue;const d=p+s*2.2;if(d<m){m=d;n=b}}if(n){n.focus();n.scrollIntoView({block:'nearest'});dz.klik()}}
let padB=0;function pady(){let L=[];try{L=[...navigator.getGamepads?.()||[]].filter(g=>g?.connected)}catch{}for(const g of L){const o=PADY[g.index]??={},n=(k,v)=>{const r=v&&!o[k];o[k]=v;return r},b=i=>!!g.buttons[i]?.pressed,x=g.axes[0]||0,y=g.axes[1]||0;
 const N=[...Array(16)].map((_,i)=>n('b'+i,b(i)));if(N.some(Boolean)){padB=1;document.body.classList.add('pad');start();if(dotkF){dotkF();continue}}else if(dotkF)continue;

 if(kuP&&wierzch()?.id==='kuch'){if(N[0])kuP.bierz();if(N[2])kuP.podaj();if(N[3])kuP.kosz();if(Math.abs(g.axes[2]||0)>.2)S3.kDo(S3.kx+g.axes[2]*.05)}
 for(const[k,v,q,w]of[['l',x<-.55||b(14),-1,0],['r',x>.55||b(15),1,0],['u',y<-.55||b(12),0,-1],['d',y>.55||b(13),0,1]]){const t=performance.now();if(v){if(!o[k]||t-o[k]>(o['p'+k]?170:420)){o['p'+k]=!!o[k];o[k]=t;ruszF(q,w)}}else{o[k]=0;o['p'+k]=false}}
 if(N[0]&&!(kuP&&wierzch()?.id==='kuch')){const w=wierzch(),a=document.activeElement;if(w&&w.contains(a)&&a.tagName==='BUTTON'&&!a.disabled)a.click();else if(w)ruszF(0,1)}if(N[1]){const w=wierzch();if(w&&['info','tele'].includes(w.id))w.querySelector('[data-k=x],[data-k=nie]')?.click()}
 const m=v=>Math.abs(v)<.18?0:v,rx=m(g.axes[2]||0),ry=m(g.axes[3]||0);if((rx||ry)&&!$('mowa').hidden)S3.rozgl(rx*.035,-ry*.024);if(N[2]&&padB&&$('kuch').hidden){const h=S3.srodek();if(h)naHot(h);else kom('Nic tu nie ma. Rozejrzyj się prawą gałką.')}if(N[9]&&G&&$('info').hidden)notatnik()}
 CEL.hidden=!padB||$('mowa').hidden||!!wierzch()&&wierzch().id!=='mowa';requestAnimationFrame(pady)}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k&&!dotkF){e.preventDefault();ruszF(...k)}if((e.key==='Enter'||e.key===' ')&&kuP&&wierzch()?.id==='kuch'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();kuP.bierz()}const r={a:[.12,0],d:[-.12,0],w:[0,.08],s:[0,-.08]}[e.key.toLowerCase()];if(r)S3.rozgl(-r[0],r[1])});
S3.krok(v=>dz.krok(v));S3.start();
const gotowe=()=>{tytul();requestAnimationFrame(pady);$('laduj').remove()};Promise.race([Promise.all(['40px "Yeseva One"','600 30px "Alegreya Sans"'].map(f=>document.fonts.load(f,'ąę'))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(gotowe);
window.GRA={hot:naHot,get G(){return G},final,nowaG,graj,ustaw(g){G=g}};
}
