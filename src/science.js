// Three conceptual plates. The small control on each plate freezes the diagram.
// All drawing is local, deterministic, and independent of the paper demos.
(()=>{
const plates=[...document.querySelectorAll('.plate')]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const milk='#fff3ca',gold='#ffbd4c',navy='#132959',cobalt='#1743c3',cyan='#8edced',coral='#ff7857'
const {PI,sin,cos}=Math
let c
function path(d,fill,stroke,w=1){
 const p=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function line(x,y,u,v,color,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=color;c.fill()}
function grid(bg,color){
 box(0,0,380,240,bg)
 for(let x=10;x<390;x+=20)line(x,0,x,240,color,.55)
 for(let y=10;y<250;y+=20)line(0,y,380,y,color,.55)
}
function cross(x,y,s,color){line(x-s,y,x+s,y,color,1.2);line(x,y-s,x,y+s,color,1.2)}
function wave(t){
 grid('#ffcf69','#e6ac4b')
 // Five film frames of one flight. Points on the timeline identify selected frames.
 c.save();c.translate(190,112);c.rotate(-.14)
 box(-225,-63,450,126,navy)
 for(let j=-1;j<=1;j+=2)for(let i=-24;i<25;i++)box(i*10-3,j*56-2,6,4,milk)
 const seek=1.86*sin(.78*t)
 for(let i=-2;i<=2;i++){
  c.save();c.translate(83*i,0)
  const y=-(1-Math.abs(i))*10+5*sin(t+i),s=sin(i*1.42+1.65*t)
  const active=Math.abs(seek-i)<.5
  box(-39,-47,78,94,active?milk:'#93d2ee')
  dot(-20,-26,11,active?gold:milk)
  path('M-39 34L-12 9L2 19L20 4L39 27V47H-39Z','#618fcd')
  path('M-39 46L-10 35L12 39L39 23V47H-39Z',cobalt)
  c.translate(0,y)
  path(`M-31 ${-11-13*s} Q-6 ${-14-4*s} 1 0 Q16 ${-15+9*s} 32 ${-14+18*s} Q14 ${-7+3*s} 3 6L-1 15L-4 7Q-16 -3 -31 ${-11-13*s}`,navy)
  if(active){
    c.strokeStyle='#d83e1b';c.lineWidth=2;c.strokeRect(-34,-28,68,51)
    cross(0,1,4,coral);line(0,23,0,51,coral,1.5)
  }
  c.restore()
 }
 c.restore()
 for(let j=0;j<=46;j++){
  const h=4+Math.abs(sin(j*.38)*cos(j*1.11))*12
  line(24+j*7,205-h/2,24+j*7,205+h/2,navy,1.6)
 }
 line(24,218,346,218,navy,1.2)
 const x=185+seek*69
 box(x-2,189,4,32,coral);dot(x,218,4,coral)
 cross(24,25,7,navy);cross(356,25,7,navy)
}
// A depth scan of a stepped structure seen by two calibrated cameras.
const cloud=[]
for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){
 const a=i*4.1,b=j*4.1
 let h=0
 if(Math.abs(i)<13&&Math.abs(j)<13)h=12
 if(Math.abs(i)<10&&Math.abs(j)<10)h=24
 if(Math.abs(i)<7&&Math.abs(j)<7)h=37
 if(Math.abs(i)<5&&Math.abs(j)<5)h=55
 if(Math.abs(i)<3&&Math.abs(j)<3)h=78
 if(Math.abs(i)+Math.abs(j)<2)h=99
 cloud.push([a,b,h])
 if(h&&Math.abs(i)===Math.abs(j))for(let z=0;z<h;z+=4)cloud.push([a,b,z])
}
function depth(t){
 grid('#102859','#264779')
 const a=.75+.52*sin(.63*t),sa=sin(a),ca=cos(a)
 const project=(x,y,z)=>[190+1.34*(x*ca-y*sa),144+.54*(x*sa+y*ca)-z]
 for(let j=-80;j<=80;j+=16){
  line(...project(-80,j,0),...project(80,j,0),'#4977aa',.65)
  line(...project(j,-80,0),...project(j,80,0),'#4977aa',.65)
 }
 for(const n of [-1,1]){
  c.save();c.translate(190+n*139,48);c.scale(-n,1)
  c.setLineDash([4,5])
  line(12,0,155,104,'#ffcc85');line(12,0,133,-6,'#ffcc85')
  c.setLineDash([])
  path('M-19 -10H4V11H-19ZM4 -4L14 -11V11L4 4',gold)
  dot(-12,-16,6,gold);dot(0,-16,6,gold)
  c.restore()
 }
 const band=64*sin(t)
 for(const [x,y,z] of cloud){
  const m=Math.max(0,1-Math.abs(x-band)/26)
  const p=project(x,y,z+(1-m)*2.7*sin(x+t*2+y))
  dot(...p,1.15+m*.75,z>50?gold:m>.53?milk:z>15?cyan:'#5e92f7')
 }
 const p=[project(band,-70,0),project(band,70,0),project(band,70,100),project(band,-70,100)]
 path('M'+p.join('L')+'Z','#fff2bd11','#a5ebef96',1)
 cross(24,216,6,cyan);cross(356,216,6,cyan)
}
function runner(x,y,a,opacity){
 c.save();c.globalAlpha=opacity;c.translate(x,y);c.rotate(-.11)
 const head=[5,-46],hip=[-3,-1],shoulder=[4,-31]
 for(const side of [1,-1]){
   const s=side*sin(a),v=side*cos(a)
   const knee=[hip[0]+s*21+6,hip[1]+21-6*s]
   const foot=[knee[0]-16+11*v,knee[1]+13+10*v]
   const elbow=[shoulder[0]-s*17,shoulder[1]+14]
   const hand=[elbow[0]+14,elbow[1]+s*14-3]
   const col=side===1?'#265abe':navy
   for(const [u,w] of [[hip,knee],[knee,foot],[shoulder,elbow],[elbow,hand],[hip,shoulder],[shoulder,head]]){
    line(...u,...w,col,5);dot(...w,3.2,col);dot(...w,1.8,milk)
   }
   dot(...foot,3.3,coral);dot(...hand,3.3,coral)
 }
 dot(...head,9,navy);dot(...hip,4,gold);c.restore()
}
function gesture(t){
 grid('#b4e6ed','#8fcbd6')
 dot(290,83,57,'#ffe997')
 for(let i=-6;i<=7;i++)line(190+i*6,134,190+i*54,240,'#519ac4',.7)
 for(let i=0;i<9;i++)line(0,134+1.6*i*i,380,134+1.6*i*i,'#589ec4',.65)
 const p='M-10 201C95 190 164 117 227 131S317 196 398 158'
 path(p,null,milk,11);path(p,null,cobalt,2)
 const phase=t*3.6
 for(let i=0;i<5;i++){
  const x=54+i*66+9*sin(t*1.2),y=[137,123,106,103,118][i]-5*cos(2*(phase+i))
  runner(x,y,phase+i, .21+i*.19)
 }
 path('M22 98Q135 4 326 41L315 34M326 41L311 45',null,navy,1.4)
 for(let i=0;i<8;i++){
  const f=(i+t*.35)%8/8
  dot(22+226*f+78*f*f,98-188*f+131*f*f,3,coral)
 }
 cross(25,26,7,navy);cross(355,26,7,navy)
}
const diagrams=[wave,depth,gesture]
const state=plates.map((el,i)=>{
 const canvas=el.firstElementChild
 const d={canvas,ctx:canvas.getContext('2d'),visible:false,time:1,paused:false,el,i}
 d.ctx.scale(2,2);d.ctx.lineJoin='round';d.ctx.lineCap='round'
 el.setAttribute('aria-label',el.nextElementSibling.textContent+' · Pause')
 el.setAttribute('aria-pressed','false')
 el.onclick=()=>{
   if(still()){d.time+=.67;d.drawn=false}else d.paused=!d.paused
   sync()
 }
 return d
})
let frame=0,prev=0
const still=()=>reduced.matches||document.documentElement.classList.contains('frozen')
function sync(){
 for(const d of state){
  const halt=still()||d.paused
  d.el.setAttribute('aria-pressed',String(halt))
  d.el.setAttribute('aria-label',d.el.nextElementSibling.textContent+(halt?' · Play':' · Pause'))
  if(still())d.el.setAttribute('aria-label',d.el.nextElementSibling.textContent+' · Next frame')
 }
 if(!frame)frame=requestAnimationFrame(tick)
}
function tick(now){
 frame=0
 if(document.hidden||document.querySelector('dialog[open]'))return
 if(now-prev<38){frame=requestAnimationFrame(tick);return}
 const dt=Math.min(.07,(now-prev)/1000)
 prev=now
 let next=false
 for(const d of state){
  // Prepare one static spread on first approach, then update only visible plates.
  if(!d.visible&&(d.drawn||!state.some(v=>v.visible)))continue
  const moving=d.visible&&!still()&&!d.paused
  if(!moving&&d.drawn)continue
  c=d.ctx
  if(moving){d.time+=dt;next=true}
  diagrams[d.i](d.time);d.drawn=true
 }
 if(next)frame=requestAnimationFrame(tick)
}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)state.find(d=>d.canvas===entry.target).visible=entry.isIntersecting
 sync()
})
state.forEach(d=>observer.observe(d.canvas))
document.addEventListener('visibilitychange',sync)
document.addEventListener('freezeart',sync)
document.querySelector('dialog').addEventListener('close',sync)
reduced.addEventListener('change',sync)
sync()
})()
