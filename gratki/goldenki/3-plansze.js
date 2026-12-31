// ==== plansze narysowane literami. Jedno pole to 2 metry ====
// (spacja) poza planszą, . droga, # ściana, w woda, ~ błoto, * lód, 1 2 3 podesty, S start, M meta
// b kość, p szczeniak, q szczeniak zakopany, x zakopane kości, | i - płotek, o obręcz, = i ! tunel, i słupek, t trampolina
// c liść, który tonie, C liść z kością, m i n ruchomy pomost (rząd liter to jego trasa), r i R coś, co się toczy, h wirujące ramię, z fontanna
// k przycisk, g brama, O owca (ucieka od szczekania), e owca do zagonienia, u szczeniak, który ucieka
// ułożone ręcznie; są pierwsze na swoim miejscu, a po znalezieniu trzech szczeniaków układają się już same
const CP=2,STARE=[
{id:'ogrod',n:'Ogródek',typ:'Tor przeszkód',tem:'ogrod',m:[
'                       .p.                          .q.          ',
'  ....|..b...|...b.....oo...b      ..i..b........i.b.1..b.|......',
'  .SS.|....b.|..||...b.......=======b..i...i....i...112...|...M..',
'  .SS.|..b...|..||.b.........=======.b..i...i..i..b.112.b.|......',
'  ....|....b.|.....b...oo...b      ...i..b..........1.....|.b....',
'                               .p.    .                          ',
'                               .b......                          ']},
{id:'labirynt',n:'Zielony labirynt',typ:'Labirynt',tem:'ogrod',lab:[21,13],k:18},
{id:'staw',n:'Staw',typ:'Tor przeszkód',tem:'staw',m:[
'                                    .p.                              ',
'  .......wwwwwwwbwwwwwwwwwwwwww.....bb....wwwwwwwwwwwwwwwwwwww.......',
'  .SS..b.wwcwbwcwwwcwwbwwwwwwww..|........wwwwwbwwwwwcwwwbcwww...b...',
'  .SS....wwwcwwwwcwwwcwwmmmmmmm..|.b...|..mmmmmmmmwwwwwcwwwcww.....M.',
'  .....b.wwwwwbcwwwbwwwwwwwwbww..|.....|..wwwwwbwwwwcwwwbwwwww...b...',
'  .......wwwwwwwwwwwpwwwwwwwwww.....b.....wwwwwwwwwwwwwwwpwwww.......']},
{id:'farma',n:'Farma',typ:'Tor przeszkód',tem:'farma',m:[
'             .p.                         .b.                          ',
'  ......~~~~..R...R..b..1.b.~~~~~~...#......tt.33...b..........|......',
'  .SS.b.~~~~..R.b.R....112..~~b~~~.b.#..b......33........h...b.|...M..',
'  .SS...~~b~..R...R..b.112..~~~~q~...O.......b.33..b......b....|......',
'  ....b.~~~~..R.b.R.....1.b.~~~~~~.b.#..b...tt.33........b.....|..b...',
'                                       .p.                            ']},
{id:'kukurydza',n:'Labirynt w kukurydzy',typ:'Labirynt',tem:'kukurydza',lab:[25,13],k:22,gz:3,br:1,ow:2},
{id:'salon',n:'Bałagan w domu',typ:'Tor przeszkód',tem:'salon',m:[
'             .p.                              .b.                     ',
'  ....|..b.........1.b..wcwCwcwCw...rrrrrrrr.......b....www.....b..... ',
'  .SS.|....rrrrrr..112..cwCwcwcwC.b...........t.33..|...wcw..i.i....M. ',
'  .SS.|..b.........112..wcwcwCwcw...rrrrrrrr..b.33..|.b.wcw.b.i.i..... ',
'  ....|....rrrrrr..1.b..CwcwCwcwc.b...........t.33..|...wcw....i...b.. ',
'                                       .p.  .q.                       ']},
{id:'snieg',n:'Zimowy tor',typ:'Tor przeszkód',tem:'snieg',m:[
'                 .p.                                   .p.            ',
'  ......*****..R....R..b.wwwwwwww.b.112233......b***b***....|...b.... ',
'  .SS.b.**b**..R.b..R....mmmmmmmm...112233......****i***..h.|.......M ',
'  .SS...*****..R....R....wwwwwwww...112233b.....***i**b*....|........ ',
'  ....b.***b*..R.b..R..b.wwwbwwww.b.112233......*b******....|...b.... ',
'                                                    .q.               ']},
{id:'lod',n:'Lodowy labirynt',typ:'Labirynt',tem:'snieg',lab:[23,15],k:22,br:1,lod:.4},
{id:'plaza',n:'Plaża',typ:'Tor przeszkód',tem:'plaza',m:[
'                    .p.                                 .b.           ',
'  .......z...z...b....wwwwwwwwwww......b....R..R.....1....t.33.b..... ',
'  .SS.b....z....|..|..wwnwwwnwwbw.b..h......R..R..b.112.....33....M.. ',
'  .SS....z...z..|..|..bwnwbwnwcww........b..R..R....112...t.33.b..... ',
'  ....b....z....|..|b.wwnwwwnwwww....b......R..R..b..1......33....... ',
'              .q.             .p.                                     ']},
{id:'wielki',n:'Wielki nocny tor',typ:'Tor przeszkód',tem:'noc',m:[
'            .p.                                           .p.                       ',
'  ....|..b..oo..R...1.b.cwCwcwcw.......~~~~~...t.33.b.z..z......wwwwww...****.b.... ',
'  .SS.|...|.....R.b.112.wcwcwCwc.b..h..~~b~~.....33.....z...====mmmmmm.b.****..h..M. ',
'  .SS.|...|..b..R...112.CwcwcwCw.......~~~~~...t.33.b.z..z..====wwwwww...*b**....... ',
'  ....|..b..oo..R.b.1...wcwCwcwc.b...b.~b~~~.....33.....z..b....wwbwww.b.****.b.... ',
'                                              .q.                                   ']}];
const TEM={
 ogrod:{gr:['#4f8a2c','#8dbb4a'],dr:['#b07f49','#cfa066'],niebo:'#bfe3f7',sl:['#fff0d2',3.1],nie:['#dcecff','#8a8f5a',.95],woda:'#3f9fb0',plyw:1,mur:'zyw',drz:'lis',tra:1,kwi:['#ffffff','#ffd23e','#f0699a','#e8442e'],plot:'plot',tocz:'pilka',pod:'skrz',muz:0},
 staw:{gr:['#457f35','#86b550'],dr:['#ab854f','#cda56b'],niebo:'#c4e9f2',sl:['#fff1da',3],nie:['#d8f0ff','#7c9468',1],woda:'#2f8f9c',plyw:1,mur:'zyw',drz:'wie',tra:1,kwi:['#ffffff','#ffd23e','#9a7be0'],plot:'plot',tocz:'pilka',pod:'skrz',muz:1},
 farma:{gr:['#7f9a35','#c0bf5a'],dr:['#b98a55','#d6ad74'],niebo:'#cfe6f0',sl:['#ffe9bd',3.2],nie:['#e4efff','#a08c50',.9],woda:'#4a9aa0',plyw:1,mur:'dre',drz:'lis',tra:1,kwi:['#e8442e','#3f78e0','#ffffff'],plot:'plot',tocz:'bela',pod:'bela',muz:2},
 kukurydza:{gr:['#6d7a2c','#a89a45'],dr:['#a87b4c','#c79a66'],niebo:'#f3dcb4',sl:['#ffd79a',3.3],nie:['#ffeed8','#8f8048',.9],woda:'#4a9aa0',plyw:1,mur:'kuk',drz:'lis',tra:.7,kwi:['#ffd23e','#e8442e'],plot:'plot',tocz:'bela',pod:'bela',muz:2},
 salon:{gr:['#a8683c','#bd7c4c'],dr:['#cf5a5a','#e07a6e'],niebo:'#e9d3b8',sl:['#fff0dc',2.4],nie:['#fff4e6','#a8785a',1.25],woda:'#8ad0ee',plyw:0,wn:1,mur:'kan',drz:'meb',tra:0,kwi:[],plot:'kloc',tocz:'odk',pod:'ksi',tram:'pod',muz:3},
 snieg:{gr:['#dfeaf6','#ffffff'],dr:['#b9cfe4','#d3e2f0'],niebo:'#cfe2f4',sl:['#fff0dc',2.5],nie:['#d6e8ff','#a9b8d6',.9],woda:'#2b7fa8',plyw:0,mur:'lod',drz:'cho',tra:0,kwi:[],plot:'plot',tocz:'snie',pod:'lod',pada:1,muz:4},
 plaza:{gr:['#f0d9a4','#fbeac2'],dr:['#e2bd80','#efd19a'],niebo:'#aee2f5',sl:['#fff3d8',3.2],nie:['#dff3ff','#d8b880',.95],woda:'#23a9bd',plyw:1,mur:'zam',drz:'pal',tra:0,kwi:[],plot:'lina',tocz:'pilka',pod:'zam',muz:5},
 ksiazki:{gr:['#7a4a2a','#935f38'],dr:['#2c6656','#3c8470'],niebo:'#dcc4a0',sl:['#fff0dc',2.4],nie:['#fff4e6','#a8785a',1.2],woda:'#24368a',plyw:0,wn:1,mur:'ksi',drz:'bib',tra:0,kwi:[],plot:'ksr',tocz:'glo',pod:'ksi',tram:'pod',lisc:'ksi',pom:'olo',muz:8},
 muzyka:{gr:['#43327a','#57459a'],dr:['#d9d0ec','#f1ecfb'],niebo:'#b9a6ea',sl:['#fff2e4',2.7],nie:['#efe6ff','#6a559a',1.1],woda:'#3b6fd8',plyw:0,wn:2,mur:'glo',drz:'ins',tra:0,kwi:[],plot:'fle',tocz:'beb',pod:'szt',tram:'beb',lisc:'win',pom:'cym',muz:9},
 slodycze:{gr:['#f39cbd','#ffc4d8'],dr:['#d99a55','#edc083'],niebo:'#ffe0ec',sl:['#fff3e2',2.9],nie:['#fff0f6','#d890a8',1],woda:'#ff6f9c',plyw:1,mur:'waf',drz:'liz',tra:0,kwi:[],plot:'las',tocz:'cuk',pod:'tor',tram:'gal',lisc:'cia',pom:'waf',muz:10},
 kosmos:{gr:['#6f688a','#9c94b6'],dr:['#46527a','#5b6996'],niebo:'#141842',sl:['#eef0ff',2.7],nie:['#9fb0f5','#57507a',1],woda:'#3a1c96',plyw:0,mur:'kry',drz:'kos',tra:0,kwi:[],plot:'las_',tocz:'pla',pod:'met',tram:0,lisc:'ufo',pom:'met',gw:.74,muz:11},
 noc:{gr:['#24482f','#3d6a3a'],dr:['#8d7a68','#a89480'],niebo:'#1d2a55',sl:['#a9bdff',1.35],nie:['#6a82d8','#3a4a50',.95],woda:'#1c4f86',plyw:0,mur:'zyw',drz:'lis',tra:1,kwi:['#ffffff','#c9b0ff'],plot:'plot',tocz:'pilka',pod:'skrz',lampy:1,muz:6}};
// labirynt: za każdym razem inny, z pętlami, żeby nie trzeba było długo wracać
function labirynt(P){const[W,H]=P.lab,Q=Array.from({length:H},()=>Array(W).fill('#')),w=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1,D=[[1,0],[-1,0],[0,1],[0,-1]],mie=a=>{for(let i=a.length-1;i>0;i--){const j=floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const y0=1+2*floor(random()*(H-1)/2),st=[[1,y0]];Q[y0][1]='.';while(st.length){const[x,y]=st.at(-1),n=mie(D.slice()).find(([a,b])=>w(x+a*2,y+b*2)&&Q[y+b*2][x+a*2]==='#');if(!n){st.pop();continue}Q[y+n[1]][x+n[0]]='.';Q[y+n[1]*2][x+n[0]*2]='.';st.push([x+n[0]*2,y+n[1]*2])}
 for(let k=0;k<W*H/22;k++){const x=1+floor(random()*(W-2)),y=1+floor(random()*(H-2));if(Q[y][x]==='#'&&(x+y)%2){const a=Q[y][x-1]!=='#'&&Q[y][x+1]!=='#',b=Q[y-1][x]!=='#'&&Q[y+1][x]!=='#';if(a!==b)Q[y][x]='.'}}
 const od=(s,blok)=>{const d=new Map([[s[0]+s[1]*W,0]]),q=[s];while(q.length){const[x,y]=q.shift(),v=d.get(x+y*W);for(const[a,b]of D){const X=x+a,Y=y+b,k=X+Y*W;if(!w(X,Y)||Q[Y][X]==='#'||d.has(k)||k===blok)continue;d.set(k,v+1);q.push([X,Y])}}return d};
 const d=od([1,y0]);let mt=[W-2,1],mx=-1;for(let y=1;y<H;y+=2){const v=d.get(W-2+y*W);if(v>mx){mx=v;mt=[W-2,y]}}const zaj=new Set([1+y0*W,mt[0]+mt[1]*W]),daj=(k,c)=>{zaj.add(k);Q[floor(k/W)][k%W]=c};
 // brama na drodze do mety, a przycisk po tej stronie, z której się przychodzi
 let dost=d;if(P.br){const dr=[];let c=mt[0]+mt[1]*W;while(d.get(c)>0){dr.push(c);const x=c%W,y=floor(c/W);c=D.map(([a,b])=>x+a+(y+b)*W).find(k=>d.get(k)===d.get(c)-1)}const kan=dr.filter((k,i)=>i>4&&i<dr.length-6&&((k%W)+floor(k/W))%2===1).sort((a,b)=>abs(d.get(a)-mx*.6)-abs(d.get(b)-mx*.6)),g=kan.find(k=>!od([1,y0],k).has(mt[0]+mt[1]*W));if(g!==undefined){const o=od([1,y0],g),dal=[...o.entries()].filter(([k])=>!zaj.has(k)&&(k%W)%2&&floor(k/W)%2).sort((a,b)=>b[1]-a[1]);if(dal.length>4){dost=o;daj(dal[floor(random()*4)][0],'k');daj(g,'g')}}}
 const wol=()=>[...d.keys()].filter(k=>!zaj.has(k)&&d.get(k)>3),sas=k=>D.filter(([a,b])=>Q[floor(k/W)+b][k%W+a]!=='#').length,sl=mie(wol().filter(k=>sas(k)===1)),pie=[];for(const k of[...sl,...mie(wol())]){if(pie.length===3)break;if(!zaj.has(k)&&pie.every(q=>abs(q%W-k%W)+abs(floor(q/W)-floor(k/W))>6)){pie.push(k);daj(k,pie.length===3?'q':'p')}}
 const kor=()=>mie(wol().filter(k=>sas(k)===2&&(k%W+floor(k/W))%2));for(let i=0;i<(P.gz||0);i++){const k=kor()[0];if(k!==undefined)daj(k,'z')}for(let i=0;i<(P.ow||0);i++){const k=kor().find(k=>d.get(k)>8);if(k!==undefined)daj(k,'O')}
 for(let i=0;i<P.k;i++){const k=mie(wol())[0];if(k!==undefined)daj(k,'b')}if(P.lod)for(const k of wol())if(random()<P.lod)daj(k,'*');
 Q[y0][1]='S';Q[mt[1]][mt[0]]='M';return Q.map(r=>r.join(''))}

// ==== zabawy i miejsca: każda zabawa jest w każdym miejscu ====
const RODZ=[['tor','Tor przeszkód','Skacz, omijaj przeszkody i biegnij do miski.'],['lab','Labirynt','Znajdź drogę do miski. Za każdym razem inną!'],['sko','Wyspy','Skacz z wyspy na wyspę i nie wpadnij.'],['uci','Ucieczka','Coś wielkiego toczy się za wami. Biegiem!'],['szu','Zabawa w chowanego','Dziewięć szczeniaków, dwie minuty. Szukaj i kop!'],['owc','Owce do zagrody','Szczekaj i zagoń wszystkie owce do zagrody.']],
 MIEJ=[['salon','Dom'],['ksiazki','Kraina książek'],['muzyka','Muzyka'],['slodycze','Słodycze'],['kosmos','Kosmos'],['snieg','Zima'],['plaza','Plaża'],['noc','Noc'],['ogrod','Ogródek'],['staw','Staw'],['farma','Farma'],['kukurydza','Kukurydza']];
// labirynty mają swoje drobiazgi: gz fontanny, br brama, ow owce, lod śliskie pola
const LABY={salon:{ow:1,br:1},ksiazki:{br:1},muzyka:{gz:2,br:1},slodycze:{gz:3},kosmos:{br:1,lod:.12},snieg:{br:1,lod:.4},plaza:{gz:4},noc:{gz:2,br:1},ogrod:{},staw:{gz:3},farma:{ow:2},kukurydza:{gz:3,br:1,ow:2}};
const PLA=RODZ.flatMap(([rz,typ])=>MIEJ.map(([tem,n])=>{const s=STARE.find(q=>q.tem===tem&&!!q.lab===(rz==='lab')&&(rz==='tor'||rz==='lab')),P={id:s?s.id:rz+'-'+tem,n,typ,rz,tem};if(rz==='lab')Object.assign(P,{lab:[21,13],k:18},LABY[tem],s?{lab:s.lab,k:s.k}:{});else if(s)P.m=s.m;if(rz==='szu'||rz==='owc')P.pole=1;return P}));
const tasuj=a=>{for(let i=a.length-1;i>0;i--){const j=floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},ilo=(a,b)=>a+floor(random()*(b-a+1));
// kawałki toru, pięć pól szerokie; 1 = pasuje też do ucieczki
const SEK=[
[1,'..|...|','b.|.b..','..|...|','.....b|','..|...|'],[1,'|..|..','|b.|..','|..|.b','|..|..','|b.|..'],[1,'i..i..i','..i..i.','i.b..b.','..i..i.','i..i..i'],[1,'~~~~~','~b~~~','~~~~~','~~~b~','~~~~~'],
[0,'R...R','R.b.R','R...R','R.b.R','R...R'],[0,'rrrrrrrr','..b.....','rrrrrrrr','.....b..','rrrrrrrr'],[1,'112233.','112233.','112233b','112233.','112233.'],[1,'.1.b','112.','112.','112.','.1.b'],
[1,'t.33.','..33b','..33.','..33b','t.33.'],[1,'wcwCwcwCw','cwCwcwcwC','wcwcwCwcw','cwcwCwcwc','wCwcwcwCw'],[0,'wwwwwwww','mmmmmmmm','wwwwwwww','mmmmmmmm','wwwwwwww'],[0,'wnwnw','wnwnw','wnwnw','wnwnw','wnwnw'],
[1,'***b***','*b***i*','***i***','*i***b*','***b***'],[0,'..z...z','z...z..','..z.b.z','z...z..','..z...z'],[0,'.......','b.....b','...h...','b.....b','.......'],[1,'#####.','=====b','#####.','=====b','#####.'],
[1,'..oo..','......','b....b','......','..oo..'],[0,'..#.','b.#.','..O.','b.#.','..#.'],[0,'..b.#.','.k..#.','....g.','....#.','..b.#.'],[1,'.i.i','1..1','.b2.','1..1','.i.i'],[0,'z..R.','...R.','.b.Rb','...R.','z..R.'],[1,'cwcwcwc','wcwCwcw','cwcwcwc','wcwCwcw','cwcwcwc']];
function trasa(uci){const Q=Array(7).fill('  '),dod=(...r)=>r.forEach((s,i)=>Q[i]+=s),L=tasuj(SEK.filter(s=>!uci||s[0])).slice(0,uci?11:8),n=L.length,sz=uci?[2,5,8]:[1,ilo(3,4),6];dod('      ','......','.SS...','.SS.b.','......','....b.','      ');
 L.forEach((s,i)=>{let r=s.slice(1);if(random()<.5)r=r.reverse();const w=r[0].length;dod(' '.repeat(w),...r,' '.repeat(w));const k=sz.indexOf(i),c=k===2&&!uci?'q':'p',g=random()<.5,b=()=>random()<.3?'.b.':'...';dod(k>=0&&g?'.'+c+'.':'   ',b(),b(),b(),b(),b(),k>=0&&!g?'.'+c+'.':'   ')});
 dod('     ','.b...','.....','..M..','.....','.b...','     ');return Q.map(r=>r+' ')}
// wyspy: każda następna jest w zasięgu jednego skoku, liści, pomostu, słupków albo trampoliny
function wyspy(){const H=15,K=[],u=(i,j,c)=>{while(K.length<=i)K.push(Array(H).fill('w'));K[i][j]=c},wys=(x,y,w=3)=>{for(let i=0;i<w;i++)for(let j=-1;j<2;j++)u(x+i,y+j,'.')};let x=0,y=7;wys(0,y);u(1,y,'S');u(1,y-1,'S');x=3;const ty=tasuj(['skok','lisc','pom','slup','tram','lisc','pom','skok']),bok=[1,3,6];
 ty.forEach((t,n)=>{let y2=cl(y+ilo(-2,2),5,9);if(t==='skok')x+=1;if(t==='lisc'){const a=cl(y+ilo(-1,1),5,9),b=cl(a+sign(y2-a)*1,4,10);y2=cl(y2,b-1,b+1);u(x+1,a,random()<.5?'C':'c');u(x+3,b,'c');x+=5}if(t==='pom'){y2=cl(y2,y-1,y+1);for(let i=0;i<6;i++)u(x+i,y,'m');x+=6}if(t==='slup'){const b=cl(y+ilo(-1,1),5,9);y2=cl(y2,b-1,b+1);u(x+1,y,'1');u(x+3,b,'2');x+=5}if(t==='tram'){u(x-1,y,'t');y2=cl(y2,y-1,y+1);x+=2}
  wys(x,y2);y=y2;const b=bok.indexOf(n);u(x+1,y,b<0&&n&&random()<.45?'z':'b');if(b>=0){const g=random()<.5?-4:4;wys(x,y+g);u(x+1,y+g,b===1?'q':'p')}x+=3});
 x+=1;wys(x,y,5);u(x+3,y,'M');u(x+4,y,'.');const W=K.length;return[' '.repeat(W+4),...Array.from({length:H},(_,j)=>'  '+K.map(k=>k[j]).join('')+'  '),' '.repeat(W+4)]}
// chowany: kratka 5 na 3 z kryjówkami, między nimi zawsze da się przejść
function kryjowki(){const W=22,H=14,Q=Array.from({length:H},(_,j)=>Array.from({length:W},(_,i)=>i&&j&&i<W-1&&j<H-1?'.':' ')),wst=(n,r)=>{const a=1+(n%5)*4,b=1+floor(n/5)*4;r.forEach((s,j)=>[...s].forEach((c,i)=>Q[b+j][a+i]=c))};
 wst(2,['....','..M.','....']);wst(12,['....','.SS.','.SS.']);const w=[['.###','.#p#','.#O#'],['.###','.#p#','.#O#'],['.###','.#p#','.#g#'],['....','.q#.','.##.'],['.#..','.#q.','.##.'],['....','.#..','.#q.'],['..x.','.##q','....'],['.u..','..#.','.##.'],['.##.','.#..','...u'],['.x..','..k.','.b..'],['.b..','.===','..x.'],['.i.i','..x.','.i.i'],['.112','.b.2','..x.']];const m=tasuj([0,1,3,4,5,6,7,8,9,10,11,13,14]);w.forEach((r,i)=>wst(m[i],r));for(let i=0;i<14;i++){const a=ilo(1,W-2),b=ilo(1,H-2);if(Q[b][a]==='.')Q[b][a]='b'}return Q.map(r=>r.join(''))}
// pastwisko z zagrodą po prawej
function pastwisko(){const W=22,H=11,Q=Array.from({length:H},(_,j)=>Array.from({length:W},(_,i)=>j&&j<H-1&&i&&(i<16||(i<20&&j>2&&j<8))?'.':' '));Q[3][16]=Q[7][16]='|';for(const j of[4,5])for(const i of[2,3])Q[j][i]='S';Q[1][8]='M';Q[5][19]='p';const wol=(a,b,c,d)=>{for(;;){const i=ilo(a,b),j=ilo(c,d);if(Q[j][i]==='.'&&(abs(i-8)>2||j>2))return[i,j]}},da=(c,...z)=>{const[i,j]=wol(...z);Q[j][i]=c};
 for(let i=0;i<6;i++)da('e',5,13,2,8);for(const[a,b]of[[4,6],[8,10],[12,13]])da('#',a,b,3,7);da('p',1,2,8,9);da('q',12,15,8,9);da('x',4,7,8,9);da('t',11,14,2,4);for(let i=0;i<9;i++)da('b',1,15,1,9);return Q.map(r=>r.join(''))}
const mapaP=P=>P.lab?labirynt(P):P.m&&(!P.rz||P.nowa===0)?P.m:P.rz==='uci'?trasa(1):P.rz==='sko'?wyspy():P.rz==='szu'?kryjowki():P.rz==='owc'?pastwisko():trasa();
