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
