// ==== plansze narysowane literami. Jedno pole to 2 metry ====
// (spacja) poza planszą, . droga, # ściana, w woda, ~ błoto, * lód, 1 2 3 podesty, S start, M meta
// b kość, p szczeniak, q szczeniak zakopany, x zakopane kości, | i - płotek, o obręcz, = i ! tunel, i słupek, t trampolina
// c liść, który tonie, C liść z kością, m i n ruchomy pomost (rząd liter to jego trasa), r i R coś, co się toczy, h wirujące ramię, z fontanna
// k przycisk, g brama, O owca (ucieka od szczekania)
const CP=2,PLA=[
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
 salon:{gr:['#a8683c','#bd7c4c'],dr:['#cf5a5a','#e07a6e'],niebo:'#e9d3b8',sl:['#fff0dc',2.4],nie:['#fff4e6','#a8785a',1.25],woda:'#8ad0ee',plyw:0,mur:'ksi',drz:'meb',tra:0,kwi:[],plot:'kloc',tocz:'odk',pod:'ksi',tram:'pod',muz:3},
 snieg:{gr:['#dfeaf6','#ffffff'],dr:['#b9cfe4','#d3e2f0'],niebo:'#cfe2f4',sl:['#fff0dc',2.5],nie:['#d6e8ff','#a9b8d6',.9],woda:'#2b7fa8',plyw:0,mur:'lod',drz:'cho',tra:0,kwi:[],plot:'plot',tocz:'snie',pod:'lod',pada:1,muz:4},
 plaza:{gr:['#f0d9a4','#fbeac2'],dr:['#e2bd80','#efd19a'],niebo:'#aee2f5',sl:['#fff3d8',3.2],nie:['#dff3ff','#d8b880',.95],woda:'#23a9bd',plyw:1,mur:'zam',drz:'pal',tra:0,kwi:[],plot:'lina',tocz:'pilka',pod:'zam',muz:5},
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
