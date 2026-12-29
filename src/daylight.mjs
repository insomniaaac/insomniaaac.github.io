import {inkBook} from './ink.mjs'
import {atlas} from './atlas.mjs'
// Daylight at the window. Local vector plates, composed at build time.
import {writeFileSync} from 'node:fs'
let seed=4417
const rnd=n=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296*n)|0
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const ink='#102c68',cream='#fff3cd',sky='#82ccff',ocean='#2459cd',blue='#163fbc',night='#122653'
const path=(p,c,more='')=>`<path d="${p}" fill="${c}" ${more}/>`
const line=(p,c,w=1,extra='')=>path(p,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}`)
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const g=(attributes,body)=>`<g ${attributes}>${body}</g>`
const at=(x,y,angle=0,k=1)=>`transform="translate(${x} ${y}) rotate(${angle}) scale(${k})"`
const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 610" preserveAspectRatio="none">${body}</svg>`
function ridge(base,amp,f,c){
 let p='M-4 402'
 let n=0
 for(let x=-4;x<806;x+=4){
   n=.78*n+rnd(6)-2.5
   const y=base-amp*(.66+.31*Math.sin(x/65+f)+.21*Math.sin(x/34-f)+.08*Math.sin(x/14+f))+n
   p+='L'+x+' '+Math.round(y)
 }
 return path(p+'V402Z',c)
}
function cloud(x,y,k){
 return g(at(x,y,0,k),path('M-30 0Q-17 -11 4 -8Q10 -27 24 -23Q31 -54 52 -50Q74 -89 113 -69Q134 -63 140 -37Q182 -48 194 -13Q231 -12 250 -1Z','#fff9df')+
 path('M31 -5Q43 -30 69 -26Q85 -51 119 -39L103 -29Q124 -37 139 -20Q164 -26 173 -7L204 -3L180 0H21Z','#ffe6ae')+
 line('M-29 6h98m18 0h82m-89 7h35m84-11h48',cream,2))
}
function pagoda(x,y){
 return g(at(x,y,0,.84),rect(-1,-110,2,110,ink)+seq(6,i=>{
 const w=24-i*2
 return g(at(0,-14*i),rect(-w+8,-10,w*2-16,11,'#3457a6')+rect(-w+8,-9,5,10,'#ffe0a1')+path(`M-${w} -6 Q-8 -7 0 -19 Q8 -7 ${w} -6L${w-5} -2 H${5-w}Z`,ink)+line(`M-${w} -6q9 0 18 -6`,cream,1))}))
}
function leaf(x,y,a,k,c,d){
 return g(at(x,y,a,k),path('M0 0Q-40 -52 3 -100Q40 -42 0 0',c)+path('M0 0Q7 -68 3 -100Q40 -42 0 0',d)+line('M0 4Q5 -58 3 -92M3 -46L-12 -65M3 -39L15 -59',cream,.94,'opacity=".54"'))
}
function plant(){
 let leaves=''
 for(const [x,y,b,a,k] of [[687,276,-39,-66,.92],[696,248,31,31,.86],[713,221,22,70,.91],[701,190,-21,-44,.92],[720,155,13,27,.8],[731,128,16,-8,.77],[669,291,-40,-48,.81],[737,275,54,53,.91],[726,251,5,5,.91],[735,305,26,70,.9],[687,231,-25,-8,.64]]){
 leaves+=line(`M710 357 Q${x} ${y+20} ${x+b} ${y}`,night,3)+leaf(x+b,y,a,k,b<0?'#366dc0':'#133d78',b<0?'#183575':'#227c99')
 }
 return leaves+oval(709,348,64,14,ink)+path('M645 348l15 74q47 14 96 0l17 -74Z','#ef844f')+path('M709 360Q749 360 773 348L756 422Q725 432 691 427Z','#ad4540')+line('M645 348q64 22 128 0M649 362q64 21 121 0','#ffcf79',4)+seq(8,i=>line(`M${659+i*6} 375l7 39`,'#ffbc65',1))
}
function book(x,y,w,h,c){
 return g(at(x,y,-3),path(`M0 0l56 -26h${w}l-56 26Z`,c)+rect(0,0,w,h,ink)+rect(5,3,w-6,h-7,cream)+seq(6,i=>line(`M${rnd(35)+8} ${rnd(h-9)+4}h${w-46}`,'#cc9755',.6))+path(`M${w} 0l56 -26v${h}l-56 26Z`,night)+rect(-2,0,8,h,c)+rect(0,0,w,3,c))
}
const windowArt=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#2777ef"/><stop offset=".66" stop-color="#a6e3ff"/><stop offset="1" stop-color="#fff2bd"/></linearGradient></defs>`+
rect(0,0,800,390,'url(#sky)')+oval(198,100,56,56,'#ffeb9d')+cloud(72,145,.78)+cloud(432,100,1.14)+cloud(5,216,1.3)+cloud(548,180,.61)+
line('M112 72l39 -3m-21 5h28M237 105h50m-35 -4h70M399 43l136 -4M35 99l85 -3M31 101h26',cream,1.6)+
seq(6,i=>g(at(470+44*i,53+Math.sin(i*4)*23,-18+i*4,.47+i*.055),path('M-20 -6Q-5 -6 0 0Q8 -9 22 -8Q9 -5 0 6Q-6 -2 -20 -6',ink)))+
ridge(300,119,.2,'#81b8e7')+ridge(311,107,2,'#518fd5')+ridge(324,87,-1,'#3371c0')+pagoda(149,287)+ridge(335,65,.82,'#1c58ab')+
rect(0,305,800,90,'#79c9e8')+seq(116,i=>rect(rnd(800),307+rnd(82),5+rnd(58),1+rnd(2),i%3?'#539fd8':cream))+
seq(49,()=>rect(137+rnd(114),308+rnd(78),4+rnd(31),2,'#fff5c8'))+
path('M491 347l25 1 10 -4 -7 8h-23Z',ink)+path('M511 345l-1 -30 -16 30Z',cream)+
path('M0 212Q70 326 126 326L0 328ZM800 240l-151 93 151 -4Z','#14458f')+
rect(0,0,62,392,ink)+rect(41,0,17,393,'#477ad0')+rect(54,0,6,392,cream)+rect(565,0,25,394,ink)+rect(567,0,8,394,'#3862ac')+rect(562,0,5,394,'#ffecba')+rect(776,0,24,394,ink)+
path('M0 377H800V450H0Z','#ffe6a6')+rect(0,365,800,14,ink)+rect(0,377,800,5,'#fff8dc')+rect(0,395,800,18,'#b36d4c')+rect(0,398,800,4,ink)+
path('M0 0H90Q107 100 48 259Q79 294 123 425H0Z',ocean)+path('M0 0h30q18 202 13 242Q8 332 35 420H0Z',ink)+path('M80 0Q90 169 37 243Q64 127 58 0ZM42 265Q55 319 98 412H64Z','#85baf6')+line('M0 241q34 17 57 1l-4 21q-25 4 -53 -4Z','#f2a447',9)+
path('M57 0H255L53 371H0Z','#fff9da','opacity=".14"')+path('M272 0H355L154 367H76Z','#fff9da','opacity=".12"')+
rect(0,409,800,201,'#ffca6d')+seq(63,()=>line(`M${rnd(800)} ${412+rnd(192)}l${5+rnd(129)} -2`,'#db8c40',.9))+
path('M0 406h117L3 610h-3ZM154 406h51L87 610H58ZM571 405h42L498 610h-19ZM760 404h40v206H654Z','#d48755')+
path('M0 418l131 21 46 49L0 463ZM683 425l117 -16v115l-203 -21Z','#a55749')+plant()+
book(597,509,199,39,'#1c56c6')+book(635,478,179,30,'#e86537')+book(614,446,197,31,'#2854ba')+
path('M218 474q36 -45 163 -45q130 0 172 35l148 54 -209 15Z','#ad6244')+oval(376,469,145,24,'#774451')+
path('M24 470L109 464L212 498L96 510Z','#b66342')+oval(113,475,61,12,'#743d49')+
g(at(109,418),line('M-29 -5C-74 -21 -76 47 -28 35',cream,13)+line('M-29 -5C-74 -21 -76 47 -28 35',ink,4)+path('M-45 -16L-36 51Q0 70 35 49L44 -16Z','#fff5d5')+path('M-14 -9Q24 3 44 -16L35 49Q15 65 -17 58Z','#7ea7e5')+oval(0,-17,45,12,cream)+oval(0,-17,40,9,ink)+oval(0,-15,37,6,'#904831')+line('M-39 28Q-9 42 38 31M-38 34Q-9 48 37 37',blue,3)+path('M8 1l3 8 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3Z',cream))
const notebook=path('M0 501l104 13 101 -16 167 112H0Z','#945144')+
path('M0 485Q74 488 115 507Q154 488 223 487L371 597Q295 589 230 610H0Z',blue)+
path('M0 474Q74 479 115 498Q154 479 222 480L358 585Q292 580 229 602L0 585Z',cream)+path('M0 474Q74 479 115 498L229 602L0 585Z','#ffecb0')+
seq(9,i=>line(`M0 ${492+i*8}l${98+7*i} 8`,'#d3ac68',1))+line('M115 498l114 104M0 588l219 18M234 604q45 -19 118 -14','#b56e42',2)+
g(at(203,517,19),line('M-23 -1l41 -20 43 15 -40 22Z M-23 -1v14l44 19 40 -23V-6M21 16v16M18 -21v16L-12 8M18 -5l30 14',ink,1.5)+seq(14,()=>oval(rnd(52),rnd(18)-5,1.6,1.1,ocean)))+
seq(6,i=>line(`M${211+i*8} ${553+6*i}l${36+rnd(31)} 5`,ocean,1.4))+
g(at(384,581,-10),rect(0,7,185,14,'#b46841')+rect(0,0,168,15,ink)+rect(0,2,168,6,blue)+rect(4,0,15,15,'#fb9956')+path('M168 0l26 7 -26 8Z',cream)+path('M186 5l8 2 -8 3Z',night))
const deskRight=path('M644 550l156 -8v68H532Z','#88494b')+book(651,553,170,46,blue)+line('M650 578l-43 32h30l41 -32Z','#ff9861',3)+
seq(4,i=>leaf(798,619,-85+i*22,1.1+i*.21,i%2?blue:ink,i%2?'#22798e':'#2563bf'))
const foreground=notebook+deskRight
export function plates(dir){
 writeFileSync(dir+'/window.svg',svg(windowArt))
 writeFileSync(dir+'/desk-day.svg',svg(deskRight))
 writeFileSync(dir+'/desk.svg',svg(foreground))
}
// The skyline in the margin of the writing section uses the same hill and tower motifs.
function evening(){
 const bank=(y,fill)=>seq(53,i=>{
  const x=i*29,h=rnd(44)+13
  return rect(x,y-h,28,100,fill)+rect(x+5,y-h-3,13,3,fill)+seq(7,()=>rect(x+3+rnd(5)*4,y-h+6+rnd(h-6),2,2,rnd(2)?'#ffb559':'#f38358'))
 })
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 216" preserveAspectRatio="none">`+
 rect(0,0,1440,216,'#ffcc86')+oval(1080,113,78,78,'#ffefbf')+cloud(290,80,.84)+cloud(1214,54,.58)+
 path('M0 70Q85 101 170 90T334 110T566 106T720 114Q845 106 931 131T1224 100T1440 57V216H0Z','#ee9462')+
 line('M576 64h260M868 64h75m-214 -7h139M33 28h90M1154 77h142M1197 71h156','#fff1bd',2)+
 path('M0 114L180 107L330 137L400 121L655 149L806 111L940 152L1112 133L1290 110L1440 133V216H0Z','#b86f75')+
 bank(185,'#76517a')+pagoda(211,158)+path('M0 144 Q70 171 138 148 T340 160Q540 205 687 177T970 170L1250 175L1440 137V216H0Z','#354482')+
 bank(213,'#233163')+rect(0,207,1440,9,'#121838')+
 seq(7,i=>g(at(568+i*41,57+12*sin1(i),-14+i*2,.4+.075*i),path('M-24 -10Q-8 -8 0 0Q9 -12 19 -12Q7 -6 0 6Q-5 0 -24 -10',ink)))+'</svg>'
}
const sin1=Math.sin
// Miniature engraving above each venue, drawn from the paper topic.
function etched(id){
 const {front,group,flip,sideHead}=inkBook
 const art=atlas(id,1,true)
 const cat=(x,y,size,dir=0)=>group(x,y,size,front(dir))
 if(id==='omtg')return art+cat(245,65,.86,2)
 if(id==='videozero')return art+group(105,149,.54,flip(sideHead()),-12)
 if(id==='jewam')return art+cat(57,62,1.04,3)
 if(id==='mogefi')return art+cat(364,112,.84,-3)
 if(id==='3drae')return rect(0,0,400,200,ink)+seq(16,k=>oval(200+162*Math.cos(k*.3927),99+63*Math.sin(k*.3927),8,8,sky))+oval(200,140,97,36,'#e69143')+cat(200,95,1.59,3)+path('M105 139Q200 178 295 139L277 172Q200 201 123 171Z','#ffbd5b')
 if(id==='siu3r')return art+cat(286,71,1.23,-2)
 if(id==='rgbtir')return art+rect(42,18,114,144,'#b5ddf7')+cat(98,97,1.26,1)+line('M47 50L72 25M46 73L60 59',cream,4)
 if(id==='supir')return rect(0,0,400,200,'#2a1b56')+path('M87 199L129 145 114 74 115 11 167 47 234 47 285 10 287 108 270 147 323 200Z','#b63c74')+path('M103 199L146 145 126 82 125 32 168 59 236 59 276 29 277 103 253 146 303 200Z','#fc7747')+oval(200,108,70,59,'#ffbc40')+oval(167,98,13,19,cream)+oval(234,98,13,19,cream)+seq(12,j=>line('M0 '+j*17+'H200M'+j*17+' 0V200','#82306d',1.8))
 return art
}
function miniatures(){
 const cards=Object.fromEntries(['jewam','mogefi','videozero','rgbtir','supir','hici','omtg','3drae','watch','emoflow','siu3r'].map(id=>[id,etched(id)]))
 return Object.entries(cards).map(([id,body])=>`.row[data-id="${id}"] .mini{background-image:url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">'+body+'</svg>')}")}`).join('\n')
}
export function eveningPlate(dir){
 writeFileSync(dir+'/evening.svg',evening())
 return miniatures()
}
