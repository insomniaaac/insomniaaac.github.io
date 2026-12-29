// Drawings shared by the publication index and the paper instruments.
export function atlas(id,i=0,mini=false,v=0){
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
