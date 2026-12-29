// Original ink layers. Coordinates are local to the neck, wrist and pencil tip.
const inkBook=(()=>{
const navy='#152d54',ink='#142847',cobalt='#2146b6',sun='#ffbf4e',milk='#fff0c6',honey='#efa652',blue='#56769b',light='#93b2cd',salmon='#ed8061'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const l=(d,c=navy,w=2)=>p(d,'none',c,w)
const o=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const group=(x,y,k,d,r=0,extra='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" ${extra}>${d}</g>`
const part=(cls,d)=>`<g class="${cls}">${d}</g>`
const type=(x,y,t,c=navy,n=15)=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" text-anchor="middle" font-family="DM,sans-serif" font-weight="650">${t}</text>`
const flip=d=>'<g transform="scale(-1 1)">'+d+'</g>'
function pen(x,y,k=1,r=0,extended=false){
 // Right hand seen from the thumb side. The pencil rests on the middle finger.
 const skin='#ffc68c',shade='#ef9566',deep='#bd6548',crease='#a9513b',hi='#ffe4b1'
 const fold=d=>l(d,crease,1.25)
 const palm=p('M163 6Q148 2 135-9L114-27Q99-37 78-32L53-17Q37-10 38 1Q40 10 53 11Q45 18 56 24L66 26Q64 33 75 38L102 46Q122 48 133 54L151 63Z',shade,ink,1.8)
 +p('M51 11Q58 7 68 11L92 21Q93 15 105 15L137 42L128 50Q117 46 99 45L72 36Q64 32 66 26L56 23Q47 18 51 11Z',deep)
 +p('M67 26Q65 32 74 36L90 41Q95 40 94 34L84 26L74 21Z',shade)
 +p('M51 10Q47 20 59 23L74 29Q84 29 81 20L62 6Z',skin)
 +fold('M51 11Q48 19 59 23L75 29Q82 30 82 24M66 26Q68 23 69 19M77 34l3-5')
 +p('M41-4Q34 4 46 9L62 16Q70 20 74 14L65 1 52-7Z',skin,crease,1.3)
 +fold('M52 10l4-6M61 22l3-5M97 30q-2 8-6 11')
 const barrel=part('barrel',group(0,0,1,
 p('M0 0L20-6H144Q147-6 147-4V4Q147 6 144 6H20Z',cobalt,ink,1.4)
 +p('M0 0L20-6Q17-3 20 0Q17 3 20 6Z',milk)
 +p('M0 0L7-2 7 2Z',ink)+p('M19 2H127V6H20Z',navy)
 +l('M21-3H126','#83b5fe',2)+rect(125,-6,12,12,sun)+rect(137,-6,9,12,salmon,2)+l('M129-4v8m4-8v8','#ab5f36',1),-22))
 // An uninterrupted contour over the metacarpals, index fingertip pinching the shaft.
 const upper=p('M161 8L131-15Q112-32 97-36L71-44Q63-47 56-43L34-28Q25-22 26-13Q28-7 34-8Q40-9 43-17L47-21L64-28L78-19Q87-10 82-2L65 8L87 26Q102 42 129 48L144 57',skin)
 +p('M36-27L57-42Q63-46 71-43L95-35L69-39Q63-41 58-38Z',hi)
 +p('M34-9Q40-15 43-23L62-33Q69-34 81-22L97-13Q97-6 80 5L64-3L81-7Q83-15 64-28L46-21Q39-8 34-9',shade)
 +l('M161 8L131-15Q112-32 97-36L71-44Q63-47 56-43L34-28Q25-22 26-13Q28-7 34-8Q40-9 43-17L47-21L64-28L78-19',ink,1.8)
 +fold('M58-39q4-2 7-1M39-27l3 3M98-31l6 3M86-20q7 5 13 5')
 +p('M29-15Q29-22 35-24L38-21Q35-14 30-13Z',hi)
 const thumb='<g class="thumb" transform="rotate(10 103 14)">'+p('M139 27Q129 19 123 10Q112-3 95-5L73-9Q62-13 50-10Q41-8 43 0Q46 7 58 8L74 10Q88 23 99 29Q110 36 122 35',shade)
 +p('M134 23Q119 1 96-5L73-9Q53-14 45-7Q43 0 55 3L74 5Q102 30 123 29Z',skin)
 +l('M124 11Q113-3 95-5L73-9Q62-13 50-10Q41-8 43 0Q46 7 58 8L74 10Q88 23 99 29',ink,1.6)
 +p('M47-6Q52-10 61-7L60 0Q50 2 47-3Z','#ffe8ca','#ce7960',.9)
 +fold('M73-5l-1 5m4-4-1 3M99 29q10 6 19 6M112 38l6 1')+'</g>'
 const sleeve=part('sleeve',p(extended?'M157-3Q139 10 129 56Q360 177 556 252T963 444L984 302Q669 199 412 93Q342 62 189 6Z':'M157-3Q139 10 129 56L267 153 323 79 189 6Z',cobalt,ink,2)
 +p(extended?'M134 44L151 18Q164 60 254 76Q389 97 525 194L472 182Q675 294 982 388L963 444Q763 341 556 252T129 56Z':'M134 44L151 18Q164 60 244 79L268 120 257 151 129 56Z',navy)
 +p('M156-4Q135 10 128 56L150 69Q152 26 179 5Z','#365eda',ink,1.7)
 +l('M162 1Q140 22 136 58',milk,3)+l('M181 7L248 54M164 45Q172 28 183 22','#799ff1',2))
 return group(x,y,k,part('pen-tip',palm+barrel+upper+thumb+sleeve),r)
}
function swallow(x,y,k,r=0){
 return group(x,y,k,part('swallow',p('M-20 0Q-41-5-59-29Q-22-20 1-7Q11-13 18-8L28-5 18-3Q4 13-12 7L-39 17-26 4-55 1Z',ink)+p('M-14 5Q8 3 15-3Q12 9-14 5',milk)+part('wing',p('M-12 1Q7-26 49-37Q35-26 30-17L34-17 11 0Z',navy)+p('M-5 0Q25-19 37-28L10 0Z',blue))+o(14,-6,1.4,1.4,milk)),r)
}
const iris=part('lid',p('M-78-24Q-57-48-37-22Q-40 6-64 6Q-80 2-78-24',ink,ink,3)+o(-60,-15,15,18,'#bede9c')+o(-61,-18,14,13,'#6daca2')+part('pupil',o(-65,-17,9.5,15,ink)+o(-69,-25,4.7,4.7,'white')+o(-59,-13,1.9,2.2,milk))+l('M-83-30Q-70-23-69-29',ink,3))
function sideHead(detail=false){
 return part('head-turn',
 p('M-81-37Q-99-83-90-119Q-55-105-32-68Z',blue,ink,2)+p('M-82-52L-86-105-53-66Z',honey)+
 p('M-90-26Q-72-95 7-83Q73-85 98-23Q109 10 93 43L103 41 78 62 83 68Q42 96-7 78L-16 88-36 68Q-82 68-91 41Q-120 33-106 12L-91-3Z',blue,navy,2.6)+
 p('M-103 10Q-90-20-81-33L-74-27-54-36Q-41-42-29-24L-11-18-20-8 14-2 1 5Q33 20 63 9L49 25 80 25Q72 43 48 49L58 54Q20 81-8 67L-15 78-29 61Q-75 70-95 39Z','#f4ba64')+
 p('M-91-7Q-95-48-58-64L-35-48Q-60-37-63-12L-66 1-89 18Z',milk)+
 p('M-90-22Q-78-53-61-54L-33-38-15-34-24-22-44-16Z','#f4ce85')+
 p('M-97 6Q-68-2-55 17Q-37 31-18 26L-28 35 0 40Q-27 63-56 58Q-105 50-107 28Q-111 11-97 6Z','#fff2c8')+
 p('M-82-40Q-58-89 0-82L30-58-6-67-35-54-57-61Z',light)+
 p('M-69-59Q-50-58-25-42L-42-65-34-72-2-46-6-59 13-48 8-75-14-60-23-73-41-69-53-73Z','#36527d')+
 p('M83-17Q62 6 23 1L56 15Q33 33 3 32L34 42 12 61Q55 59 82 37L70 35Q96 20 98 0L88 8 97-13Z','#324e75')+
 p('M-24-16L10-28 0-14 29-24Q15-6-22-8ZM-19 1Q6 3 23-4L3 11Z','#3a597c')+
 part('ear',p('M-5-49Q-7-86 38-124Q55-133 60-101L68-67Q74-48 59-27',blue,ink,2.6)+p('M4-49Q8-82 42-113Q53-107 50-76L38-49Z','#ffdc8b')+p('M13-56Q14-74 41-102Q43-68 29-50Z','#d97757')+p('M6-41L9-72 17-57 28-71 24-51 44-66 37-46Z',milk)+l('M53-107Q61-72 53-57',light,3))+
 iris+p('M-110 13Q-104 8-91 15L-100 24Q-108 23-110 13Z',salmon,ink,1.5)+l('M-100 23Q-95 37-79 28M-95 32L-94 36',ink,1.8)+
 times(3,i=>l(`M-${71+i} ${20+6*i}Q-124 ${4+19*i}-${163-i*6} ${6+25*i}`,milk,1.7))+
 (detail?times(54,i=>{let a=i*2.4,x=27+Math.cos(a)*52,y=6+Math.sin(a)*42;return l(`M${x} ${y}l${3+i%8} ${i%4-4}`,i%2?'#ffdeb577':'#14284750',1.2)})+times(6,i=>o(-85+i%3*6,19+7*(i>>2)+i%2*3,1.2,1.2,blue)):''))
}
function sitting(detail=false){
 const body=p('M-61 41Q-99 95-79 145L-90 141  -78 161-82 163Q-74 178-59 183L-58 226Q-94 225-84 249L-45 253 9 240Q79 275 147 239Q201 212 167 129Q150 74 69 10Z',blue,navy,3)+
 p('M-62 39Q-101 95-78 143L-85 143-73 158-75 164-52 186-50 224-41 246 7 236 8 146 19 142Q26 115 14 77Z','#efb25c')+
 p('M-56 52Q-90 91-74 123L-68 112-64 144-51 136-35 158-19 127-7 142 8 103 25 101 41 59Z',milk)+
 p('M-55 206L-55 227Q-84 227-84 243Q-87 258-41 251L-28 211Z',milk,navy,2)+
 p('M-22 126Q-38 144-30 179L-25 226Q-57 230-53 248Q-49 264-10 258L12 245 34 170 44 143Z','#ffd98c',navy,2.3)+
 p('M-29 216L-24 229Q-56 229-52 247Q-42 263-12 256L9 243 9 216Z',milk)+l('M-41 252Q-43 242-36 240M-29 255Q-30 243-23 242M-76 247Q-76 239-70 237',honey,2)+
 p('M17 56Q112 53 138 111L139 132 128 137Q137 156 144 177Q99 146 78 171L56 198 31 179 42 166 8 155 28 146-12 130 17 122-4 99 19 94 7 77Z',light)+
 p('M81 62Q143 90 165 171L136 154 149 184Q76 185 39 220L49 192 16 196 37 177 22 151 53 158 38 129 77 140 51 111 104 126 77 95 117 110Z','#36577c')+
 p('M39 218Q31 156 90 150Q141 147 144 207L144 229Q110 256 27 249Q12 247 17 231Z',blue,navy,2)+
 p('M28 218Q40 216 51 225L94 230 86 250 21 250Q6 237 28 218Z',milk)+
 l('M30 232Q22 237 25 246M40 232Q34 237 36 248',honey,2)+
 (detail?times(114,i=>{const x=41+Math.sin(i*171)*46+i%37,y=78+((13*i)%137);return l(`M${x} ${y}l${i%7+1} ${3+i%8}`,i%3?'#fff2cb66':'#17294566',1.15)}):'')
 const tail=part('tail',l('M139 205C217 248 166 306 71 288S-50 288-67 303',navy,52)+l('M139 205C217 248 166 306 71 288S-50 288-67 303',blue,47)+l('M150 206Q162 231 129 230M175 233Q166 256 143 249M174 278Q146 275 145 257M126 304Q104 287 107 272M85 301Q67 279 69 276','#385276',13)+l('M38 282Q-29 267-67 303',navy,42)+l('M23 272Q-21 262-57 290',blue,4)+l('M170 253Q159 298 67 280',light,5))
 return part('breath',body)+tail+sideHead(detail)
}
function front(lean=0){
 return group(0,0,1,part('bob',p('M-38-15L-42-51Q-41-56-18-32Q0-40 18-32Q38-55 42-51L38-13Q56 35 0 38Q-54 35-38-15Z',blue,navy,2)+p('M-35-22L-38-45-23-28M22-28L37-45 34-19Z',salmon)+p('M-40-1L-13-15 0 1 13-15 40-1Q44 33 0 36Q-44 33-40-1Z','#f5bd69')+p('M-17-32L-7-14-5-33 1-20 7-33 10-14 17-32Z',navy)+o(-9,15,14,11,milk)+o(9,15,14,11,milk)+[-1,1].map(s=>o(20*s,0,10,12,ink)+o(20*s,0,8,10,'#a8dcb7')+o(20*s+lean,0,5.5,9,ink)+o(20*s-3+lean,-5,2,2,milk)+l(`M${14*s} 15l${42*s} -6M${14*s} 18l${42*s} 5`,milk,1.5)).join('')+p('M-6 9H6L0 15Z',salmon,ink,1)+l('M0 14Q-2 21-8 18M0 14Q2 21 8 18',ink,1.5)),lean*3)
}
function opening(){
 return `<svg class="day-story" role="img" aria-label="Beta watches a swallow fly over the lake as I sketch its flight." viewBox="0 0 800 610">${o(444,464,175,23,'#703749')+group(412,213,1,sitting(true))+part('flight',swallow(0,0,.82,-12))+part('sketch',
 p('M-11 492Q100 459 244 487L416 610H0Z',navy)
 +p('M-11 488Q100 457 244 484L408 609Q232 586 96 618L-5 553Z','#dfad74',navy,1.5)
 +p('M-11 484Q100 453 244 481L404 601Q232 579 96 612L-5 548Z','#fff2c8')
 +l('M10 485L125 601M18 483L133 599','#cf975f',1.4)
 +swallow(101,510,.53,9)
 +l('M121 577l42-4m-32 9 43-4m-5-6 22-2',blue,1.6)
 +part('trace',l('M90 550C104 543 117 518 133 533S153 554 165 547',cobalt,3))
 +'<text x="189" y="584" font-family="Georgia" font-size="19" font-style="italic" fill="#203c78">Qi</text>')
 +part('cast',p('M0 0L45-6Q80-21 135 8L237 63 228 94 115 50 51 11Z','#74342e'))
 +part('hand',pen(0,0))}</svg>`
}
return {p,l,o,rect,group,part,type,flip,pen,swallow,sideHead,sitting,front,opening,navy,ink,cobalt,sun,milk,honey,blue,light,salmon,times}
})()

// Drawings shared by the publication index and the paper instruments.
function atlas(id,i=0,mini=false,v=0){
 const seq=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('')
 const blue='#224dc6',ink='#112957',gold='#ffbe43',milk='#fff4d7',red='#f25735',mint='#70ebd7',sky='#91d4ff'
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
 const path=(d,c,s='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const line=(d,c=milk,w=2)=>path(d,'none',c,w)
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const txt=(x,y,t,c=milk,n=16)=>mini?'':`<text x="${x}" y="${y}" font-family="DM,sans-serif" font-size="${n}" font-weight="650" text-anchor="middle" fill="${c}">${t}</text>`
 const group=(x,y,s,d,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${d}</g>`
 const pane=(x,y,w,h,c)=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c,3)
 const grid=(w,h,c)=>seq(w/20,k=>line('M'+k*20+' 0v'+h,c,1))+seq(h/20,k=>line('M0 '+k*20+'h'+w,c,1))
 const bg=c=>rect(0,0,400,200,c)
 const house=path('M-62 35V-20L0-62 62-20V35Z',milk)+path('M0-62 67-17 57-16 0-51 -57-16 -68-17Z',red)+rect(-46,-11,27,32,blue)+rect(19,-11,27,32,blue)+rect(-10,1,20,34,ink)
 switch(id){
 case 'videozero':{
  const highway=bg(sky)+dot(310,19,42,'#ffe898')+path('M0 63L66 35 101 58 182 39 227 61 344 27 400 49V150H0Z','#548494')+rect(0,70,400,130,'#7bad70')+seq(20,j=>{let x=(j*57)%400;return path(`M${x} 41l-20 50h40Z`,j%2?'#275956':'#3e7860')})+path('M171 74H211L380 200H-20Z','#3e5670')+line('M171 74L-20 200M211 74L380 200',milk,4)+path('M190 78H192L193 95H188ZM187 103H194L198 131H182ZM179 147H201L210 200H168Z',milk)+rect(156,78,22,14,ink,3)+rect(159,80,16,5,sky)+rect(157,87,5,3,red)+rect(172,87,5,3,red)
  const sign=rect(-3,16,6,90,'#d6dae0')+dot(0,0,38,ink)+dot(0,0,35,'#f33623')+dot(0,0,28,'white')+'<text x="0" y="12" fill="#132637" font-family="sans-serif" font-size="35" font-weight="800" text-anchor="middle">40</text>'
  const spatial=i===4||i===0
  const timeline=rect(0,130,400,70,ink)+line('M18 166H382','#829bc5')+rect(18+364*26.08/314.73,156,364*52.6/314.73,9,mint)+txt(82,150,'26.08–78.68 s',mint,14)+(i===3||i===4?rect(18+364*168/314.73,168,364*4/314.73,9,'#ff8660')+txt(216,193,'168–172 s','#ffad81',14):'')+txt(340,158,'314.73 s',milk,13)
  return highway+group(mini?300:260,mini?84:59,mini?1.8:.77,sign)+(spatial?pane(224,24,72,71,mint):'')+(i===4?pane(39,79,55,34,'#ff6142')+txt(154,24,'77.45 s',ink):'')+(mini?'':i===2?rect(0,150,400,50,ink)+txt(200,182,'Seventh sign   /   40',milk,22):timeline)
 }
 case 'watch':{
  const eye=path('M-48 0Q0-61 48 0Q0 61-48 0',milk)+dot(0,0,24,sky)+dot(0,0,15,ink)+dot(-6,-5,5,milk)
  const stack=seq(3,k=>rect(-32+k*7,-32+k*8,56,44,[gold,red,milk][k],4))+line('M-9-3H26M-9 7H18M-9 17H22',ink,4)
  const tree=line('M-29 21L-10-18 28 20M-10-18L24-28',milk,4)+dot(-29,21,11,sky)+dot(-10,-18,12,gold)+dot(28,20,11,mint)+dot(24,-28,8,red)
  const branches=[['Fine detail','Summary','Audio + video'],['Offline agent','Offline index','Online'],['Text steps','Video tools','Grounded pass']][i]
  return bg(ink)+line('M64 66H336','#647fba',2)+[eye,stack,tree].map((a,k)=>group(66+134*k,mini?100:60,mini?1.3:1,a,i===k||mini?1:.48)+txt(66+134*k,114,['Watch','Remember','Reason'][k],i===k?gold:milk)).join('')+(mini?'':seq(3,k=>line(`M${66+134*i} 121Q${66+134*i} 139 ${66+134*k} 155`,k===v?gold:'#748fbf',2)+rect(5+134*k,155,122,34,k===v?gold:'#27457e',6)+txt(66+134*k,177,branches[k],k===v?ink:milk,15)))
 }
 case 'hici':{
  const labels=['Mira','13:00','blue','pier']
  return bg('#14346b')+seq(4,k=>{
   const x=53+98*k
   return (i>0?line(`M${x} 101L200 33`,k===v?gold:sky,k===v?5:2):'')+seq(6,j=>line(`M${x-35+14*j} 143L${x} 102`,'#6688c0')+rect(x-41+14*j,134,12,29,k===v&&j===2?gold:sky,2))+rect(x-34,86,68,30,k===v?gold:milk,6)+txt(x,106,'L'+(k+1),ink)+txt(x,186,labels[k],k===v?gold:milk)+(i===2?line(`M200 46L${x+40} 86v38l-5-7m5 7 5-7`,mint,2):'')
  })+(mini?seq(4,k=>rect(94+54*k,10,50,40,k===v?gold:sky,7)):rect(94,10,212,40,i?gold:'#284779',7))+txt(200,36,i?'Global   /   '+labels[v]:'Local only',i?ink:milk,19)
 }
 case 'emoflow':{
  const warp=mini?.48:v/100
  return bg('#0a193a')+grid(400,200,'#192d54')+seq(13,k=>{
   let x=95+210*(k/12*(1-warp)+warp*.5)
   return group(x,97,1,seq(74,j=>{const a=j/74*2*Math.PI;return dot(66*Math.cos(a),66*Math.sin(a),mini?4:2.65,`hsl(${185-13*k},95%,64%)`)})+seq(23,j=>dot(-36+j*3,-24+Math.abs(11-j)*4,2.6,k<6?mint:gold)),.78)
  })+line('M26 184H374',mint,2)+dot(26,184,5,mint)+dot(374,184,5,red)+txt(34,167,'t₀')+txt(366,167,'t₁')
 }
 case 'rgbtir':{
  const room=j=>rect(0,0,196,200,j?'#2b1f58':sky)+path('M0 155L100 113 196 144V200H0Z',j?'#85385a':'#38765e')+group(99,101,1.13,house)+(j?path('M30 139V78L99 31 168 78V139Z','#ff753e')+rect(52,87,27,38,gold)+rect(120,87,27,38,gold):'')+
   rect(40,16,118,148,j&&i?'#67539e':'#ffffff33')+line('M54 68L89 33M55 84L79 60M128 138L143 123',j?'#917aba':milk,4)+pane(40,16,118,148,j?'#dbb1ef':ink)+rect(0,168,196,32,ink)+txt(98,190,j?'Thermal':'Visible')
  return bg(milk)+room(0)+group(204,0,1,room(1))
 }
 case 'supir':{
  const n=mini?32:[28,52,90][i]
  const ramp=['#171845','#38226b','#72358e','#b53474','#e94d49','#ff8746','#ffca49','#fff3aa']
  return bg(ink)+seq(n,j=>seq(n/2,k=>{
   const x=(j+.5)/n*2-1,y=(k+.5)/n*2-.5
   const edge=Math.min(.59-Math.abs(x),.28-y,y+.38-.56*Math.abs(x))
   const win=Math.max(Math.abs(Math.abs(x)-.3)-.12,Math.abs(y-.05)-.105)
   const blur=mini&&x>0?.012:[.062,.037,.008][i]
   const heat=.11+.58/(1+Math.exp(-edge/blur))+.28/(1+Math.exp(win/blur))+(i===0||mini&&x<0?.12*Math.sin(j*17+k*23):0)
   return rect(j*400/n,k*400/n,400/n+.4,400/n+.4,ramp[Math.max(0,Math.min(7,Math.floor(heat*8)))])
  }))
 }
 case '3drae':{
  const count=mini?12:[16,128,6][i]
  return bg(ink)+grid(400,200,'#1d3768')+seq(count,k=>{
   const a=k*4.6/count-.75,x=197+169*Math.cos(a),y=98+73*Math.sin(a)
   return line(`M${x} ${y}L200 99`,'#33609c',.9)+dot(x,y,count>20?2.8:mini?10:6,k%4?sky:gold)
  })+group(199,101,mini?1.25:.9,house)+(mini?seq(8,k=>rect(122+k*20,156,16,23,gold,2)):rect(122,155,156,34,blue,4))+txt(200,178,(i===2?[256,512,1024][v]:1024)+' tokens')
 }
 case 'siu3r':{
  const seat=(c,b)=>rect(-76,-46,152,75,c,12)+path('M-76 0L-92 32H92L76 0Z',b)+rect(-92,30,184,19,c,6)+rect(-92,-12,19,53,c,7)+rect(73,-12,19,53,c,7)+line('M0-44V0M-67 0H67',ink,4)
  return bg(sky)+path('M0 0H400V200L300 136H90L0 200Z',milk)+rect(60,13,90,57,'white')+group(108,99,1.06,seat('#8c3948','#ec9764'))+group(297,99,1.06,seat(blue,'#6d8bff'))+seq(2,k=>group(107+184*k,129,1,path('M-51 12L-21-21H56L39 12Z',gold)+path('M-51 12H39V50H-51Z','#e47933')+path('M39 12L56-21V17L39 50Z','#a64b2c')+line('M-40 15H34',milk,3)))+line('M200 0V200',ink,6)
 }
 case 'omtg':return bg(ink)+seq(4,k=>group(6+k*98,16,1,rect(0,0,92,112,k===2?gold:sky)+dot(46,43,28,'#d28051')+path('M19 46Q12 0 51 10Q82 10 73 41L59 29 19 33',ink)+dot(37,42,3,ink)+dot(55,42,3,ink)+line('M40 55Q45 62 53 55',ink,4)+path('M4 112Q8 68 46 70Q85 68 88 112Z',blue)+rect(0,124,92,14,mint)))+rect(6,167,386,14,red)
 case 'mogefi':return bg('#ffebc9')+grid(400,200,'#e6cda3')+line('M110 182L153 120 178 76 220 69 252 145 298 184M172 77L123 101 77 79','#1b5a52',18)+path('M147 117L158 56 217 52 230 116Z','#328175')+dot(181,28,22,ink)+seq(4,k=>group(210,62,1,line(`M0 0L50 ${43-k*11} 104 ${72-k*34}`,ink,14),.18+k*.25))+dot(314,32,20,red)+dot(314,32,11,milk)
 case 'jewam':return bg('#0b2234')+grid(400,200,'#193a49')+line('M75 225Q73 95 210 95T333-24','#536777',113)+line('M75 225Q73 95 210 95T333-24','#1d384b',104)+line('M75 225Q73 95 210 95T333-24',gold,4)+line('M105 210Q105 124 211 124T362-8',mint,7)+seq(6,k=>dot([110,146,200,260,323,355][k],[171,135,124,121,98,46][k],9,milk))+rect(90,148,30,48,'#ff8454',6)+rect(94,156,22,11,ink)+rect(220,48,47,29,sky,6)+rect(233,50,19,24,ink)
 }
}

// All drawings here are fictional. None are composited into a replay.
const fieldbook=(()=>{
const {p,l,o,rect,group:g,part,type,flip,pen,swallow,sideHead,sitting,front,navy,ink,cobalt,sun,milk,honey,blue,light,salmon,times}=inkBook
const jade='#65f6cc',paper='#fff7de',sky='#8bd3f1'
const pad=(x,y,k,c=blue)=>g(x,y,k,o(0,3,9,7,c)+[-1,0,1].map(j=>o(j*7,-6+2*Math.abs(j),3,4,c)).join(''))
const paw=(x,y,a,b,w=15)=>part('reach',l(`M${x} ${y}Q${x+6} ${b} ${a} ${b}`,navy,w+2)+l(`M${x} ${y}Q${x+6} ${b} ${a} ${b}`,honey,w)+o(a,b,w*.63,w*.54,milk)+l(`M${a-3} ${b+3}v3m5-3v3`,honey,1.2))
const camera=rect(-26,-17,52,34,ink,5)+rect(-16,-23,22,9,navy,3)+rect(-25,-10,50,22,blue,3)+o(3,0,15,15,milk)+o(3,0,13,13,navy)+o(3,0,9,9,cobalt)+o(0,-3,4,4,sky)+rect(14,-13,9,4,sun,1)
function qi(x,y,k,style='note',angle=0){
 const shirt=p('M-49 77Q-47 40-24 34L-15 30H17L39 44 56 78Z',cobalt,ink,2)+p('M-19 34Q-13 58 14 40L20 34Z',milk)+rect(-12,18,24,20,'#ed9f6a',6)
 const face=p('M-26-22Q2-53 28-28L31-8 36 4 30 7Q30 32 13 32Q-20 27-23 10Q-47 11-35-7Z','#ffc18d',navy,1.6)+p('M-32-4L-38-21-32-19Q-39-34-24-42L-29-48-11-46Q15-59 28-39L35-42 33-35 40-30Q47-20 28-14L21-23Q14-13-1-10L5-19Q-5-13-13-13L-17 6-25 4Z',ink)+l('M-28-23Q-24-35-12-36M-20-27L-11-31M3-39Q11-41 17-37',blue,2)+o(8,0,2.7,3.7,ink)+o(28,-2,2,3.5,ink)+l('M-22-7L-3-3Q0-10 17-7Q21 9 9 10Q-3 11-3-3M17-3L21-4Q35-11 35-3Q35 7 26 7Q21 7 21-4M13 18Q19 22 24 16',navy,1.8)+o(0,11,5,2,salmon)
 const tool=style==='lens'?part('shutter',g(22,17,1.1,camera)+o(0,24,8,9,'#f9b483')+o(46,23,8,9,'#f9b483')):''
 return g(x,y,k,shirt+g(0,0,1,face,angle)+tool)
}
const nest=(x,y,k)=>g(x,y,k,o(0,32,85,14,'#16204766')+o(0,1,83,30,salmon)+o(0,1,71,21,'#884954')+
 p('M-76-1Q-48-38 2-23Q53-26 73 12L28 28H-52Z',blue)+
 p('M-83-2Q0 47 83-2L72 24Q0 51-72 24Z','#f3a94d',navy,2)+l('M-74 11Q0 46 75 10',milk,3)+times(8,j=>l(`M${j*18-67} ${18+11*Math.sin(j*.45)}l7-6`,'#d1753d',2)))
const frame=(x,y,w,h,c)=>l(`M${x} ${y}h${w}v${h}h-${w}Z`,c,2)
const captions={
 videozero:'Beta spots the sign. I check the time and box.',
 watch:'Beta watches a bird. I trace a path in my notebook.',
 hici:'Beta marks a clue. Can I retrieve it at the pier?',
 '3drae':'I circle the bed. Beta follows the camera.',
 supir:'I trace Beta’s heat signature at the window.',
 rgbtir:'I look for Beta behind the same glass in two bands.',
 emoflow:'Beta bats a toy. I align the events.',
 siu3r:'Beta picks a seat. I move the camera.',
 omtg:'Beta peeks in while I mark the cuts. The paper times a speaker.',
 jewam:'Beta and I follow a toy car on a tabletop.',
 mogefi:'Beta taps the target. I try to reach it.'
}
function draw(id,i,v=0,a={}){
 const bg=(c,h=220)=>rect(0,0,400,h,c)
 switch(id){
 case 'videozero':{
  const look=i===3?120:251,ny=i===3?81:49
  const act=i===4||i===0
  const trace=l(`M${i===4?159:112} 85L${look} ${ny}`,milk,1.5)
  return atlas(id,i,false,v)+g(i===4?132:88,116,.33,p('M-68 58Q-64-74 0-44Q66-61 61 58Z',blue))+g(i===4?133:87,89,.241,flip(sideHead()),act?-16:0)+
   (act?trace:rect(0,0,0,0,ink))+pen(act?296:i===3?216:311,act?95:i===3?168:111,i===3?.46:.53,-4)+
   (i===3?l('M209 165v-12h7',salmon,2):'')
 }
 case 'hici':{
  // Keep the forearm in the clear strip above the four retrieval lanes.
  const reach=(x,y,r)=>pen(x,y,.42,r,true)
  const clue=['Mira','13:00','blue'][v],x=53+v*98
  return bg('#16376a')+times(4,j=>rect(9+j*98,115,87,81,'#254c80',6)+times(6,n=>rect(16+j*98+n*12,153,9,16,n===2&&j===v?sun:sky,1))+type(52+j*98,189,['Mira','13:00','blue','pier'][j],j===v?sun:milk,14)+type(53+j*98,140,'L'+(j+1),milk))+
   (i?times(4,j=>l(`M${53+j*98} 114L192 28`,j===v?sun:light,j===v?3:1)):'')+
   rect(103,7,183,36,i?sun:'#274c83',5)+type(194,31,i?'Global  /  '+clue:'Local only',i?ink:milk,17)+
   g(x,83,.71,front(i?2:0))+paw(x-17,97,x-15,115,10)+paw(x+16,97,x+17,115,10)+
   (i===2?part('route-mark',l('M286 25Q392 18 379 119l-6-9m6 9 8-7',jade,3))+rect(315,146,67,24,jade,4)+type(349,163,clue,ink,13):'')+
   (i===2?reach(324,108,-24):i?reach(273,48,-9):reach(x+28,91,-25))
 }
 case 'watch':{
  const row=[['Fine detail','Summary','Audio + video'],['Offline agent','Offline index','Online'],['Text steps','Video tools','Grounded pass']][i]
  const bird=swallow(0,0,.67,-9)
  const sheet=(x,y,k,d,r)=>g(x,y,k,rect(-46,-34,92,68,paper,3)+frame(-46,-34,92,68,blue)+d,r)
  const seen=i===0?(v===0?bird+frame(-29,-25,56,46,salmon):v===1?times(3,j=>g(-43+j*42,12-j*14,.53,bird)):bird+times(3,j=>l(`M${22+j*9}-17q15 14 0 28`,cobalt,2))):
  i===1?times(3,j=>sheet((j-1)*(v===1?34:13),(j-1)*(v===2?-21:7),.76,j===v?bird:pad(0,0,1.3),j*7-6)):
  l('M-52 22L-20-16 17 17 49-23',blue,2)+[[-52,22],[-20,-16],[17,17],[49,-23]].map(([x,y],k)=>o(x,y,k===v+1?11:6,k===v+1?11:6,k===v+1?salmon:navy)).join('')+swallow(40,-8,.4)
  return bg('#ad603d')+rect(12,16,376,135,cobalt,5)+p('M15 9Q114 1 200 15Q287 3 385 9V139Q266 132 200 146Q109 135 15 140Z',paper)+l('M200 15V146','#c59863')+times(6,k=>l(`M26 ${34+17*k}H188M212 ${34+17*k}H373`,'#d5e0de',1))+
   g(i===0?82:104,75,i===1?.86:.405,i===1?front(-1):flip(sideHead()),i===2?-15:3)+paw(117,93,135+13*i,108,14)+swallow(154,37,.41)+type(99,132,['Watch','Remember','Reason'][i],ink,14)+
   g(295,70,1,seen)+pen(261+18*v,115,.56,6)+times(3,k=>rect(6+132*k,164,124,32,v===k?sun:navy,5)+type(68+132*k,185,row[k],k===v?navy:milk,14))
 }
 case '3drae':{
  const n=i===2?6:i===0?16:128,k=i===2?v:i
  const x=[69,329,255][k],y=[121,71,40][k]
  return bg('#13284f')+times(22,j=>l('M'+(j*20)+' 0v200','#284278',.7))+
   times(n,j=>{const a=2*Math.PI*j/n,X=197+156*Math.cos(a),Y=102+69*Math.sin(a);return l(`M${X} ${Y}L197 100`,'#355487',.8)+`<circle cx="${X}" cy="${Y}" r="${n===128?2.4:5}" fill="${j%4?sky:sun}"/>`})+
   nest(200,103,.98)+g(217,85,.98,front(k===0?-3:3),k===0?-9:k===1?7:0)+
   g(x,y,.83,k===0?qi(0,0,1,'lens',-7):flip(qi(0,0,1,'lens',7)))+
   rect(132,158,138,34,cobalt,5)+type(201,181,(i===2?[256,512,1024][v]:'1,024')+' tokens',milk,17)
 }
 case 'rgbtir':{
  const pane=j=>rect(0,0,196,165,j?'#39255a':sky)+rect(0,125,196,40,j?'#94355b':'#266368')+o(59,48,31,31,j?salmon:milk)+p('M0 128L54 60 116 123 144 85 210 133Z',j?'#af3650':'#558493')+
   (j?g(100,94,.97,p('M-40 50L-29 19Q-47 2-34-25L-33-53-12-38H13L38-51V-18Q47 10 26 21L45 50Z','#ff933f')+o(0,0,32,31,sun)+o(-13,-7,5,6,milk)+o(13,-7,5,6,milk)):g(100,89,1,p('M-39 55Q-43 6 0 8Q42 5 36 55Z',honey)+front(i?2:0)))+
   rect(36,12,128,139,j&&i?'#67539e':'#ffffff25')+l('M47 62L86 23M52 72L68 56M127 137L153 111',j?'#e4b5f8':milk,3)+frame(36,12,128,139,j?'#dec3ef':navy)+rect(0,163,196,37,navy)+type(98,187,j?'Thermal':'Visible',milk)
  return bg(milk)+pane(0)+g(204,0,1,pane(1))+pen(i?292:331,i?82:129,.61,-4)
 }
 case 'supir':{
  const N=[32,54,100][i],ramp=['#160f40','#39216a','#732985','#b93677','#e64650','#ff8b42','#ffcf4a','#fff8b3']
  const cells=ramp.map(()=>[])
  for(let j=0;j<N;j++)for(let k=0;k<N/2;k++){
   const x=(j+.5)/N*4-1.82,y=(k+.5)/N*4-1
   const head=.484-Math.hypot(x,y+.18),ear=Math.min(.24-Math.abs(Math.abs(x)-.33)-Math.abs(y+.42)*.48,y+.85,-.32-y)
   const body=.6-Math.hypot(x*.86,y-.68)
   const tail=.11-Math.abs(Math.hypot(x-.72,y-.5)-.42)
   const edge=Math.max(head,ear,body,Math.min(tail,y-.09))
   const a=[.105,.053,.022][i]
   const h=.12+.60/(1+Math.exp(-edge/a))+.24/(1+Math.exp((Math.hypot(Math.abs(x)-.2,y+.16)-.10)/a))+(i===0?.132*Math.sin(33*j+11*k):0)
   cells[Math.max(0,Math.min(7,Math.floor(h*8)))].push('M'+j+' '+k+'h1v1h-1Z')
  }
  const heat='<g shape-rendering="crispEdges" transform="scale('+400/N+')">'+cells.map((d,j)=>p(d.join(''),ramp[j])).join('')+'</g>'
  return heat+frame(8,8,384,184,'#aa70a6')+l('M70 8V192M316 8V192','#ab6398',4)+l('M8 171H392',salmon,4)+
    (i?part('route-mark',l(i===1?'M137 48Q159 24 212 42':'M137 48L146 15 169 35Q184 31 194 35L218 15 224 57',milk,2)):'')+pen([98,212,224][i],[132,42,57][i],.8,12)
 }
 case 'emoflow':{
  const a=v/100,tip=82+118*a
  const toy=times(13,j=>{
   const x=95+210*(j/12*(1-a)+a*.5)
   const color=`hsl(${185-13*j},95%,64%)`
   return g(x,101,1,times(53,n=>o(35*Math.cos(n*.11855),35*Math.sin(n*.11855),2.4,2.4,color))+times(15,n=>o(n*3-21,Math.sin(n*.4)*11,1.8,1.8,color)))
  })
  return bg('#101d3c')+times(20,j=>l('M'+20*j+' 0v200','#20365b',1))+p('M-10 102Q9 51 46 53L57 92Q26 111-10 115Z',blue,navy,2)+paw(30,80,Math.min(164,62+89*a),104,17)+g(49,47,.304,flip(sideHead()),10)+toy+
   l('M21 167H377',jade,1.5)+type(20,186,'t₀',milk)+type(378,186,'t₁',milk)+pen(tip,168,.63,-7)
 }
 }
}

function secondary(id,a){
 const table=rect(0,0,400,126,'#f2c17c')+times(7,j=>l('M0 '+(j*22)+'h400','#db9a60',1))
 if(id==='siu3r'){
  const {object,view,layer}=a
  const x=object===0?171:object===1?287:229
  const seat=(u,c)=>g(u,81,1,p('M-50 9L-32-11H49L38 9Z',c,navy)+rect(-50,9,88,22,c,2)+p('M38 9L49-11V12L38 31Z',blue)+l('M-43 15H32',milk,1.4))
  return rect(0,0,400,126,'#9dc9dd')+rect(0,92,400,34,'#f3bf78')+rect(82,10,246,64,milk)+l('M85 39H326M207 10V74',light,3)+seat(171,layer===2?blue:layer===1?'#7778d2':'#904643')+seat(287,layer===2?blue:layer===1?'#4297d3':'#874a40')+
   (object<2?g(x,56,.67,front(-2))+paw(x-15,70,x-16,84,11)+paw(x+16,69,x+21,83,11)+l(`M${x-37} 106h70`,sun,4):g(348,71,.34,sideHead()))+
   qi(22+view*3.3,64,.92,'lens',view-13)+part('route-mark',l(`M${72+view*3.3} 75L${x-35} 81`,navy,1.3))
 }
 if(id==='jewam'){
  const {inference,branch,path}=a,on=inference?!branch:branch
  const car=rect(-19,-9,38,18,salmon,5)+rect(-11,-8,19,9,milk,2)+rect(-8,-6,12,6,navy)+o(-12,9,5,5,navy)+o(12,9,5,5,navy)
  return rect(0,0,400,126,'#15465b')+o(73,70,47,38,blue)+g(72,49,.83,front(on?3:0),on?9:-5)+g(316,48,.78,flip(qi(0,0,1,'note',on?11:-3)))+
   rect(0,76,400,50,'#c48652')+rect(0,74,400,6,sun)+paw(50,69,53,79,14)+paw(98,68,93,80,14)+
   l('M100 111Q200 115 219 94T360 97',ink,25)+
   (path?part('route-mark',l('M100 111Q200 115 219 94T360 97',jade,3)):'')+
   g(129,104,1,car)+
   (on?g(225,91,.93,car,-9,'opacity=".65"')+frame(196,75,57,36,'#e5b5fd'):'')+
   pen(on?244:155,on?87:102,.59,2)+type(192,23,inference?'Inference':'Training',milk,14)+type(192,44,on?(inference?'Future on':'Future loss'):'Action only',on?'#ebc8ff':jade,14)
 }
 if(id==='mogefi'){
  const {sign,out,shift,val}=a
  const aim=shift*2.65,x=180+aim*out,y=85-aim*(1-out),u=180+val*out*2.65,v=85-val*(1-out)*2.65
  const art=p('M226 126Q266 72 282 69Q336 59 333 126Z',blue,navy,2)+p('M250 124Q246 93 265 86L286 84 279 124Z',milk)+paw(254,100,x,y,18)+g(293,59,.397,sideHead(),-3)+
   qi(63,58,.84,'note',-9)+l(`M77 97Q127 146 ${u-14} ${v+3}`,cobalt,20)+l(`M${u-14} ${v+3}l14-3`,'#f2aa71',14)+
   o(u,v,8,8,'#285b4a')+l(`M180 85L${x} ${y}`,'#b64923',1.5)+`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#c94b2a" stroke-width="3"/>`
  return table+(sign>0?art:g(400,0,1,flip(art)))+type(sign>0?125:275,18,(sign>0?'Left':'Right')+' wrist',navy,13)
 }
 if(id==='omtg'){
  const {active,progress,known,rows,end}=a
  const under=rect(0,0,400,126,'#254361')+rect(16,7,122,103,sky)+o(46,32,17,17,milk)+p('M16 80L46 48 93 84 128 46 138 59V110H16Z',blue)+frame(14,5,125,108,sun)
  return under+g(78,active?63:135,.94,front(progress<.5?-2:2),active?-5:0)+rect(0,88,147,38,navy)+rect(0,86,149,7,sun)+
   (active?paw(57,80,56,93,13)+paw(96,80,99,93,13):'')+
   rect(159,8,230,110,paper,4)+times(4,j=>l('M168 '+(46+18*j)+'H380',light,1))+
   type(268,29,known?rows.length+(rows.length===1?' marked interval':' marked intervals'):'Mark each visit',navy,15)+
   (known?rows.map(([b,e])=>rect(171+202*b/end,53,202*(e-b)/end,14,cobalt,1)).join(''):l('M171 59H372',blue,1))+
   '<g class="cut-mark" transform="translate('+(171+202*progress)+' 0) scale('+(progress<.68?1:-1)+' 1)">'+l('M0 43v39',salmon,2.5)+pen(0,82,.52,3)+'</g>'
 }
}
function stamp(el,id,state){
 const svg=el.querySelector('.vignette svg')
 if(!svg)return
 if(id==='omtg'){
  const key=[state.active,state.known,state.end,JSON.stringify(state.rows)].join()
  if(key===svg.dataset.visit){
   const x=171+202*state.progress
   svg.querySelector('.cut-mark').setAttribute('transform','translate('+x+' 0) scale('+(state.progress<.68?1:-1)+' 1)')
   return
  }
  svg.dataset.visit=key
 }
 svg.innerHTML=secondary(id,state)
 svg.dataset.scene=id
}
function strip(id,note){
 return `<div class="vignette"><svg viewBox="0 0 400 126" aria-hidden="true"></svg><small>Sketch · ${note||captions[id]}</small></div>`
}
return {draw,stamp,strip,captions}
})()

// Each viewer owns its state, so articles can embed the same experiment twice.
const asset = name => '/assets/lab/'+name
const sequence = (length, fn) => Array.from({length},(_,i)=>fn(i)).join('')
const player = `<div class="player">
  <button type="button" aria-label="Play views" class="play">▶</button>
  <input type="range" min="0" max="23" aria-label="Camera view" value="10">
  <output></output></div>`
function choices(root,labels,onSelect,initial=0){
  const group = document.createElement('div')
  group.className='choices'
  group.innerHTML=labels.map(label=>`<button type="button">${label}</button>`).join('')
  root.append(group)
  const buttons=[...group.children]
  function select(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    onSelect(i)
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i))
  select(initial)
}
function playback(root,delay,initial){
  const slider=root.querySelector('.player input'), play=root.querySelector('.play')
  let timer
  function draw(){
    const n=+slider.value
    root.style.setProperty('--pos',`${(n%6)*20}% ${Math.floor(n/6)*100/3}%`)
    root.querySelector('output').textContent=String(n+1).padStart(2,'0')+' / 24'
  }
  function pause(){
    clearInterval(timer)
    timer=null
    play.textContent='▶'
    play.setAttribute('aria-label','Play views')
  }
  play.onclick=()=>{
    if(timer) return pause()
    play.textContent='Ⅱ'
    play.setAttribute('aria-label','Pause views')
    timer=setInterval(()=>{slider.value=(+slider.value+1)%24;draw()},delay)
  }
  slider.value=initial
  slider.oninput=()=>{pause();draw()}
  draw()
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(root)
}
function wipe(root){
  const input=root.querySelector('.wipe')
  input.oninput=()=>root.style.setProperty('--split',input.value+'%')
  input.oninput()
}
const comparison=(a,b,label,split)=>`<div class="scene">
  <div class="sprite base" style="background-image:url(${asset(a+'.webp')})"></div>
  <div class="sprite overlay" style="background-image:url(${asset(b+'.webp')})"></div>
  <div class="divider"><b>‹ ›</b></div>
  <input class="wipe" type="range" min="0" max="100" value="${split}" aria-label="${label}">
</div>`
function scene(root,meeting){
  const prefix=meeting?'meeting-':''
  root.innerHTML=`<div class="toolbar"></div>
    ${comparison(prefix+'sem',prefix+'rgb','Reveal labels over RGB',meeting?53:44)}
    ${player}
    ${meeting?'':`<div class="inputs"><img src="${asset('in1.jpg')}" alt="Left input"><img src="${asset('in2.jpg')}" alt="Right input"><span>Two input views<br>One shared 3D representation</span></div>`}
    <div class="caption"><span>Project replay</span>
    <a href="https://insomniaaac.github.io/siu3r/">Source ↗</a></div>`
  choices(root.querySelector('.toolbar'),['Semantic','Instance','RGB'],i=>{
    root.querySelector('.base').style.backgroundImage='url('+asset(prefix+['sem','ins','rgb'][i]+'.webp')+')'
    root.querySelector('.scene').classList.toggle('single',i===2)
    root.querySelector('.caption span').textContent=[
      'Replay · RGB / Object categories',
      'Replay · RGB / Individual objects',
      'Replay · RGB only'
    ][i]
  })
  wipe(root)
  playback(root,250,meeting?4:18)
  if(!meeting)alignment(root)
}
function generate(root){
  const options=['SEVA','LVSM','ViewCrafter','3D scene','Input']
  root.innerHTML=`<div class="toolbar"></div>
    ${comparison('seva','gen','Compare baseline and generated view',50)}
    <div class="pair"><span>3DRAE + 3DDiT</span><span></span></div>${player}
    <div class="caption"><span>Project replay · Drag to compare</span>
    <a href="https://wswdx.github.io/3DRAE/src/compare_p1.mp4">Source ↗</a></div>`
  choices(root.querySelector('.toolbar'),options,i=>{
    const base=root.querySelector('.base')
    base.style.backgroundImage='url('+asset(['seva','lvsm','viewcrafter','volume','condition'][i]+'.webp')+')'
    base.classList.toggle('still',i===4)
    root.querySelector('.pair span:last-child').textContent=options[i]
  },2)
  wipe(root)
  playback(root,375,13)
  const panel=document.createElement('div')
  root.prepend(panel)
  instrument(panel,'3drae')
}
// Pixel coordinates relative to each filmstrip in a 1050px copy of qualitative.png.
function moments(root){
  const data=[
    ['paper','Several newspapers are drawn out across a wooden floor',
      [[18,190],[211,348]],[[18,186],[224,249],[272,313]],[[18,186],[228,348]]],
    ['lake','A man stands by a lake and talks to the camera',
      [[18,143],[182,253],[399,432]],[[18,146],[185,252]],[[18,147],[185,252]]]
  ]
  root.innerHTML=`<div class="toolbar"></div><div class="query"></div>
    <div class="timeline"><div class="strip"><img alt="Frames from the project figure"></div>
    <div class="tracks"></div>
    <input type="range" min="0" max="434" aria-label="Explore position in clip" value="287"></div>
    <div class="methods"></div><div class="explainer"></div>
    <div class="caption"><span>Approx. positions · <a href="/assets/lab/qual.png">Original figure ↗</a></span><span class="counts"></span></div>`
  const names=['Reference','SFT','RL']
  const slider=root.querySelector('input')
  let sample,method
  function render(){
    if(!sample||!method)return
    const pos=+slider.value
    root.style.setProperty('--time',100*pos/434+'%')
    root.querySelector('.tracks').innerHTML=[0,method].map(k=>{
      const events=sample[2+k]
      const match=events.findIndex(([a,b])=>a<=pos&&pos<b)
      return `<div class="track"><div>${events.map(([a,b],j)=>`<i class="${match===j?'hit':''}" style="left:${100*a/434}%;width:${100*(b-a)/434}%"></i>`).join('')}</div>
        <span>${names[k]} · ${events.length} events</span><strong>${match<0?'Gap':'Event '+(match+1)}</strong></div>`
    }).join('')
    root.querySelector('.explainer').textContent=sample===data[0]
      ? (method===1?'SFT splits the second occurrence into two predictions.':'RL joins the two fragments into one interval.')
      : 'Both models miss the short third appearance at the end.'
    root.querySelector('.counts').textContent=sample[2].length===sample[2+method].length?'Count matches':'Count differs'
  }
  slider.oninput=render
  choices(root.querySelector('.toolbar'),['Newspapers','Lake'],i=>{
    sample=data[i]
    root.querySelector('.query').textContent='“'+sample[1]+'”'
    root.querySelector('img').src=asset(sample[0]+'.webp')
    slider.value=i?413:261
    render()
  })
  choices(root.querySelector('.methods'),['SFT','RL'],i=>{method=i+1;render()})
}

// Track one of the two differently colored instance regions in the project replay.
// Only use the 23 frames after the partial opening reconstruction.
function alignment(root){
 const box=document.createElement('section')
 box.className='experiment align'
 box.innerHTML=`<h4>Which ottoman is which as the camera turns?</h4><div class="target"></div>${fieldbook.strip("siu3r")}<canvas width="800" height="300" aria-label="Reference and moving camera with a highlighted ottoman"></canvas><div class="pair"><span>Reference · 07</span><span class="camera"></span></div><input type="range" min="2" max="24" value="16" aria-label="Second camera"><div class="surfaces"></div><div class="readingout"><p>The category map groups both ottomans. The instance map separates them. Follow the gold overlay across the two views.</p></div><div class="caption"><span>Project frames · Local color key, approximate edges</span><a href="https://arxiv.org/pdf/2507.02705#page=5">Fig. 4 ↗</a></div>`
 root.prepend(box)
 const c=box.querySelector('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),slider=box.querySelector('input')
 let object=0,layer=0,ready=false
 const images=['rgb','ins','sem'].map(name=>{let im=new Image();im.src=asset(name+'.webp');return im})
 function draw(){
  if(!ready)return
  const view=Number(slider.value)
  fieldbook.stamp(box,'siu3r',{object,view,layer})
  box.querySelector('.camera').textContent='View · '+String(view).padStart(2,'0')
  for(const [x,n] of [[0,6],[400,view-1]]){
   const paint=im=>{const w=im.naturalWidth/6,h=im.naturalHeight/4;ctx.drawImage(im,(n%6)*w,Math.floor(n/6)*h,w,h,x,0,400,300)}
   paint(images[1])
   const mask=ctx.getImageData(x,0,400,300).data
   paint(images[layer])
   const frame=ctx.getImageData(x,0,400,300),a=frame.data
   for(let j=0;j<mask.length;j+=4){
    const r=mask[j],g=mask[j+1],b=mask[j+2]
    if(object!==2&&b-r>68&&(object===0?b-g>75:g-r>37&&b-g<72)){
     a[j]=.32*a[j]+173;a[j+1]=.32*a[j+1]+139;a[j+2]=.32*a[j+2]+15
    }
   }
   ctx.putImageData(frame,x,0)
  }
  ctx.fillStyle='#183068';ctx.fillRect(398,0,4,300)
 }
 choices(box.querySelector('.target'),['Center','Right','No overlay'],i=>{object=i;draw()})
 choices(box.querySelector('.surfaces'),['RGB','Instances','Categories'],i=>{layer=i;draw()})
 slider.oninput=draw
 Promise.all(images.map(im=>im.decode())).then(()=>{ready=true;draw()}).catch(()=>box.replaceChildren('Replay unavailable. See the project link below.'))
}

const studies={
 videozero:['What did the seventh sign say?',['L1','L2','L3','L4','L5'],2,'2604.01569v3#page=2','Fig. 1 · Gemini-3.7-Flash',[
 '40 with both hints. The green box marks the sign in the supplied key frame.',
 '40 with only the reference interval. No box is supplied.',
 '40 without hints. A correct answer alone tells us little about the evidence. Try L4.',
 'The predicted interval (red) misses the reference (green) entirely. Temporal IoU is zero.',
 'Even given the key frame, the predicted box (red) misses the sign (green). The paper reports vIoU = 0.']],
 watch:['Where does a video agent do its work?',['Watch','Remember','Reason'],0,'2606.07433','Figs. 2–4 · Selected branches',[
 ['Localize the relevant moment or region before reading details.','Summarize scenes or segments to cover the whole video.','Match a sound to the visual event that produced it.'],
 ['Let an agent write and update an external memory.','Cluster events or compress selected frames into an index.','Keep a recent window and retrieve older events as video arrives.'],
 ['A text-based agent can plan searches and verify an answer.','An agent can zoom into a clip and inspect a region directly.','One forward pass can ground reasoning in timestamps or boxes.']]],
 hici:['Can the last segment recover an earlier clue?',['Local','Global','Broadcast'],0,'2603.20843','Fig. 1 · Table 4',[
 'Each segment pools its own tokens into local slots. The pier segment cannot yet consult the earlier clues.',
 'Attention and statistical pooling combine local representations. Follow the highlighted clue into the global slots.',
 'Each segment can now attend to its local slots and the global context. The highlighted clue reaches the pier segment.']],
 emoflow:['Can you focus a moving edge?',['Observed','Half warp','Aligned'],0,'2510.12753','Eqs. 3, 7–8',[]],
 supir:['Can you recover the outline of Beta’s ears?',['Sensor','Calibrated','Full system'],0,'12210','Table 4 · Indoor',[
 'Coarse sampling and fixed-pattern noise blur the edges of the ears. Baseline PSNR is 32.086 dB.',
 'Modeling sensor degradation helps separate noise from structure. PhysIR-Cal alone reaches 33.692 dB.',
 'The complete system also uses tone adaptation and frequency guidance. Indoor PSNR reaches 34.806 dB.']],
 rgbtir:['Can I see Beta through glass in both bands?',['Shared opacity','Dual opacity'],0,'14267','Fig. 1 · Table 3',[
 'Visible light passes through the pane. Sharing opacity also reveals Beta in thermal, where the glass should block it.',
 'The geometry stays fixed. Separate opacities let glass hide Beta in thermal while remaining transparent in RGB.']],
 '3drae':['Do eight times as many views need more tokens?',['16 views','128 views','Token study'],0,'2604.11331','Fig. 12 · Table 3',[
 'Each dot represents one input camera. The encoder summarizes 16 views in 1,024 latent tokens.',
 'The orbit is denser, but the token count stays fixed. Figure 12 compares the same scenes at both view counts.',
 'Here the view count stays at six. More tokens improve reconstruction PSNR in this comparison.']]
}
const survey=[['Fine detail','Summary','Audio + video'],['Offline agent','Offline index','Online'],['Text steps','Video tools','Grounded pass']]
function instrument(root,id){
 const [question,steps,start,ref,source,answers]=studies[id]
 const href=ref.length===5?'https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/'+ref+'.pdf':'https://arxiv.org/pdf/'+ref
 const note={
  videozero:'Redrawn scene and boxes · Paper times and scores',
  watch:'Survey map · Examples, not rankings',
  hici:'Illustrative clues · Paper perplexity, lower is better',
  supir:'Synthetic heatmaps · Paper averages, not image scores',
  rgbtir:'Illustrated glass · Average PSNR across scenes',
  emoflow:'Synthetic translation · Local geometry, no learned flow',
  '3drae':'Illustrated cameras · Separate project replay below'
 }[id]
 root.innerHTML=`<div class="experiment"><h4>${question}</h4><div class="toolbar"></div><svg viewBox="0 0 400 200" aria-hidden="true"></svg><small class="field-label">Sketch · ${fieldbook.captions[id]}</small><div class="tune"></div><div class="readingout" aria-live="polite"></div><div class="caption"><span>${note}</span><a href="${href}">${source} ↗</a></div></div>`
 const q=s=>root.querySelector(s),stage=q('.toolbar'),tune=q('.tune')
 let mode=start,val=0
 function paint(){
  q('svg').innerHTML=fieldbook.draw(id,mode,val)
  q('svg').dataset.scene=id
  let explanation=answers[mode],stat=''
  if(id==='watch'){explanation=answers[mode][val];stat=steps[mode]+' / '+survey[mode][val]}
  if(id==='videozero')stat=['Time + box hint','Time hint','No hints','Return an interval','Box the evidence'][mode]
  if(id==='hici'){
   const ask=['Who is meeting at the pier?','When is the meeting at the pier?','What color is the boat at the pier?'][val]
   const reply=['Mira','13:00','Blue'][val]
   stat=ask+(mode===2?' '+reply:'')
   explanation+=' PG-19 perplexity at 8K falls from 7.04 without global integration to 6.93 with HiCI.'
  }
  if(id==='emoflow'){
   const spread=+(210*Math.abs(1-val/100)).toFixed(1)
   stat=val+'% compensation · center spread '+spread+' diagram units'
   explanation=val===100?'Events now coincide at the reference time. E-MoFlow optimizes concentration in an image of warped events.':val>100?'The warp overshoots. Early and late edges swap sides, spreading the events again.':'Early events are cyan, late ones orange. Adjust the warp until the outlines coincide.'
  }
  if(id==='3drae')stat=mode===2?'DL3DV · 6 views · '+[18.22,18.76,19.22][val]+' dB PSNR · '+[.324,.301,.281][val]+' LPIPS':steps[mode]+' → 1,024 tokens'
  if(id==='rgbtir')stat=mode?'Dual only · TIR 32.068 / RGB 21.358 dB':'Baseline · TIR 30.910 / RGB 21.878 dB'
  if(id==='supir')stat='Indoor SSIM · '+['0.9312','0.9420','0.9455'][mode]
  q('.readingout').innerHTML='<b>'+stat+'</b><p>'+explanation+'</p>'
 }
 choices(stage,steps,i=>{
  mode=i;tune.innerHTML=''
  if(id==='emoflow'){
   val=i*50
   tune.innerHTML=`<input type="range" aria-label="Motion compensation percentage" min="0" max="150" value="${val}" step="5">`
   tune.firstChild.oninput=e=>{val=+e.target.value;stage.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k*50===val));paint()}
  }
  if(id==='watch'||id==='hici'||id==='3drae'&&i===2){
   choices(tune,id==='watch'?survey[i]:id==='hici'?['Who?','When?','Boat color?']:['256 tokens','512 tokens','1,024 tokens'],j=>{val=j;paint()},id==='hici'?val:0)
  }else paint()
 },start)
}
function illustrate(root,id){instrument(root,id)}
window.hydrate=scope=>scope.querySelectorAll('.lab:not([data-ready])').forEach(fig=>{
  fig.dataset.ready=1
  const id=fig.dataset.demo
  const root=fig.querySelector('.interactive')
  if(id==='meeting'||id==='siu3r') scene(root,id==='meeting')
  else if(id==='3drae')generate(root)
  else if(id==='omtg')moments(root)
  else {
    fig.querySelector('figcaption').insertAdjacentHTML('beforeend','<span>Illustration</span>')
    illustrate(root,id)
  }
})

if(document.querySelector('.post'))hydrate(document.querySelector('.post'))
