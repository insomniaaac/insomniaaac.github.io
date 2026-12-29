// Original ink layers. Coordinates are local to the neck, wrist and pencil tip.
export const inkBook=(()=>{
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
