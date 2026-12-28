// Original procedural point sculpture. Y points up, camera looks down -Z.
// Each sample stores a joint, a normal, a fur tint and a quantized cell.
(()=>{
const canvas=document.querySelector('#kitten')
if(!canvas)return
const ctx=canvas.getContext('2d',{alpha:true})
const {sin,cos,PI,pow,sqrt,abs,min,max,floor}=Math
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let seed=27411
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const clamp=x=>max(0,min(1,x))
const smooth=x=>(x=clamp(x),x*x*(3-2*x))
const palette=[[88,168,255],[151,133,255],[244,245,255],[255,146,182],[91,248,239],[28,30,77],[255,220,156],[7,10,37],[196,200,255]]
const parts=[[86,185,255],[160,127,255],[255,165,116],[255,127,178],[112,240,213],[248,209,94],[94,195,255],[249,158,208]]
const raw=[],cells=new Set()
function point(x,y,z,nx,ny,nz,tint,joint=0,part=0,size=1,motion=0){
 const color=palette[tint], other=tint===7||tint===4||tint===6||joint===4?color:parts[part]
 const luma=tint===7?1:tint===4||tint===6?.9+.35*rand():.57+.74*rand()
 const cell=.085
 const a=Math.round(x/cell),b=Math.round(y/cell),c=Math.round(z/cell)
 const key=((a*100+b)*100+c)*10+(tint===4||joint===4||tint===7?tint:0)
 const use=!cells.has(key)
 cells.add(key)
 raw.push(x,y,z,nx,ny,nz,...color.map(v=>v*luma),...other.map(v=>v*luma),joint,size*(.52+.85*rand()),motion,rand(),a*cell,b*cell,c*cell,+use,tint)
}
function oval(n,x,y,z,a,b,c,color,joint=0,part=0,tilt=0,fur=.016,size=1){
 for(let i=0;i<n;i++){
  const v=rand()*2-1,r=sqrt(1-v*v),q=rand()*2*PI,u=r*cos(q),w=r*sin(q)
  const t=(rand()-.35)*fur*(rand()<.09?3:1)
  let dx=u*(a+t),dy=v*(b+t)
  const co=cos(tilt),si=sin(tilt)
  point(x+dx*co-dy*si,y+dy*co+dx*si,z+w*(c+t),u*co-v*si,v*co+u*si,w,typeof color==='function'?color(u,v,w):color,joint,part,size)
 }
}
const hx=-.16,hy=.84,hz=.32
// Silhouette, chest, hind quarters and paired forelegs
oval(8800,.04,-.55,-.11,.78,1.23,.73,(u,v,w)=>w>.69&&v>-.62?8:1,0,0,-.13,.039)
for(let side of [-1,1]){
 const s=side
 oval(3100,.04+s*.55,-1.13,-.14,.46,.63,.62,1,0,1,s*-.18,.02)
 oval(2100,s*.60,-1.66,.07,.36,.175,.43,8,0,4)
 oval(2700,s*.32-.06,-1.02,.4,.236,.749,.28,(u,v,w)=>v<-.6?2:0,0,1,s*.07,.023)
 oval(1500,s*.31-.06,-1.685,.55,.268,.207,.39,2,0,4)
}
// Downy white bib, tapered toward belly
oval(3200,-.08,-.28,.4,.485,.75,.29,2,0,0,-.12,.045)
oval(12500,hx,hy,hz,.956,.805,.78,(u,v,w)=>{
 if(w>0&&v<-.055&&abs(u)<.55-.5*v)return 8
 if(w>0&&v>.34&&abs(u)<.39&&Math.cos(u*27+v*3)>.22)return 5
 if(abs(u)>.65&&v<.25&&v>-.4&&sin(25*v+abs(u)*6)>0)return 5
 return v>.2?1:0
},1,2,0,.025)
for(const s of [-1,1]){
 // Flared, slightly cupped ears. Each pivots about its own root.
 for(let i=0;i<3700;i++){
  const t=1-sqrt(rand()),q=rand()*PI*2,u=cos(q),w=sin(q),width=.426*pow(1-t,.83)
  const x=hx+s*(.535+t*.356+width*u),y=hy+.426+.941*t+(.05-u*.06)*(1-t)
  const z=hz+.08+(.29*w-.14*u)*(1-t)-t*.057
  const inner=w>.43&&abs(u)<.72&&t>.09&&t<.92
  point(x+(rand()-.5)*.023,y,z,s*u,.44,w,inner?(t>.67?6:3):w>0?8:1,s===1?3:2,3,1.05,t)
 }
 // Eyes on the forward surface. Face markings remain visible in part mode.
 const ex=hx+.385*s,ey=hy+.04,ez=hz+.706
 oval(1200,ex,ey,ez,.194,.195,.099,7,1,2,0,.002,1.2)
 oval(1080,ex,ey,ez+.047,.153,.158,.07,4,1,2,0,.002,1)
 oval(780,ex,ey,ez+.106,.091,.129,.035,7,4,2,0,0,1.16)
 oval(180,ex-.034,ey+.067,ez+.142,.032,.032,.017,2,4,2,0,0,1.14)
 oval(1750,hx+s*.174,hy-.226,hz+.676,.233,.151,.173,2,1,2,0,.009)
 for(let j=-1;j<=1;j++)for(let i=0;i<78;i++){
  let t=i/78
  point(hx+s*(.227+1.21*t),hy-.233+j*.062+t*(.172+j*.19)-.145*t*t,hz+.873-.16*t,s*.4,.4,1,2,1,2,.62)
 }
 for(let i=0;i<84;i++){
  let t=i/84
  point(hx+s*.13*t,hy-.285-.045*sin(t*PI),hz+.856,0,0,1,7,1,2,.86)
 }
}
for(let i=0;i<560;i++){
 const t=sqrt(rand())
 point(hx+(rand()-.5)*t*.205,hy-.28+.113*t,hz+.87+.02*rand(),0,.1,1,3,1,2,1.15)
}
// Curved tube along the tail, articulated with increasing amplitude at the tip.
function tail(t){return [.44+1.435*sin(t*1.72)+.15*sin(7*t),-1.445-.15*sin(t*5)+1.82*t*t,-.53+.51*t]}
for(let i=0;i<6200;i++){
 const t=rand(),[x,y,z]=tail(t),[a,b]=tail(t+.001)
 const th=Math.atan2(b-y,a-x),q=rand()*2*PI
 const r=(.19+.036*rand())*sqrt(min(1,(1-t)*22))
 const nx=-sin(th)*cos(q),ny=cos(th)*cos(q)
 point(x+r*nx,y+r*ny,z+r*sin(q),nx,ny,sin(q),t>.86?2:cos(39*t)>0?1:0,5,5,1.06,t)
}
const data=new Float32Array(raw)
raw.length=0
const controls=[...document.querySelectorAll('[data-layer]')]
const stage=canvas.parentNode
let W,H,pixels,zbuf,scale,drag=null,yaw=-.26,goal=yaw,pitch=.03,pGoal=.03,lookX=0,lookY=0,gx=0,gy=0
let layer=0,state=0,visible=true,raf=0,previous=0,elapsed=0,paused=false,dirty=true
const toggle=document.querySelector('#freeze')
const captions=['Points in space','Parts by category','Quantized 3D cells']
function select(n){
 layer=n
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 stage.querySelector('output').textContent=captions[n]
 const link=document.querySelector('#related')
 link.href=n===2?'#work-3drae':'#work-siu3r'
 link.textContent=n===2?'3DRAE ↗':'SIU3R ↗'
 kick()
}
controls.forEach((b,i)=>b.onclick=()=>select(i))
function resize(){
 const d=min(max(1.42,devicePixelRatio),1.85,1220/canvas.clientWidth)
 canvas.width=W=Math.round(canvas.clientWidth*d)
 canvas.height=H=Math.round(canvas.clientHeight*d)
 pixels=ctx.createImageData(W,H)
 zbuf=new Float32Array(W*H)
 scale=min(W/5.7,H/5.09)
 kick()
}
function paint(){
 const pix=pixels.data
 pix.fill(0);zbuf.fill(-100)
 const t=elapsed
 const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
 const breath=.024*sin(t*1.78),tailWave=.135*sin(t*1.43)+.042*sin(t*2.51)
 const twitch=pow(max(0,cos(t*1.35)),18)*sin(14*t)*.133
 const partsMix=smooth(state),tok=smooth(state-1),puff=.085*sin(state*PI)
 const roll=.032*sin(t*.86)+lookX*.045
 const blink=(1-tok)*pow(max(0,cos(1.29*t-2)),195)*.93
 const start=tok===1
 for(let i=0;i<data.length;i+=21){
  const keep=data[i+19],joint=data[i+12],u=data[i+14],seed=data[i+15]
  if(!keep&&tok>seed)continue
  let x=data[i]+(data[i+16]-data[i])*tok,y=data[i+1]+(data[i+17]-data[i+1])*tok,z=data[i+2]+(data[i+18]-data[i+2])*tok
  const nx=data[i+3],ny=data[i+4],nz=data[i+5],color=data[i+20]
  x+=puff*nx*seed;y+=puff*ny*seed;z+=puff*nz*seed
  if(joint===5){x+=tailWave*u*u;y+=.095*sin(t*1.43+u)*u;z+=.24*cos(t*1.13)*u*u}
  else if(joint){
   if(joint===4){x+=lookX*.037;y+=lookY*.026}
   if(color===4||joint===4||color===7&&y>.66)y-=blink*(y-.88)
   if(joint===2||joint===3){x+=twitch*u*(joint===2?1:-.46);z+=twitch*u}
   y+=breath+(x-hx)*roll;x-=(y-hy)*roll
  }else if(y>-.98)z+=breath*(y+.98)
  const dx=x*cy+z*sy,dz=z*cy-x*sy,dy=y*cp-dz*sp,depth=dz*cp+y*sp
  const k=scale*8/(8-depth)
  const X=(W*.463+dx*k)|0,Y=(H*.542-dy*k)|0
  const n=nz*cy-nx*sy
  let light=.48+max(0,-nx*.52+ny*.81+nz*.32)*.57+.59*(1-min(1,abs(n)))**3
  if(color===4||color===6||color===7||joint===4)light=1
  light*=clamp(1+depth*.29)
  const r=(data[i+6]+(data[i+9]-data[i+6])*partsMix)*light
  const g=(data[i+7]+(data[i+10]-data[i+7])*partsMix)*light
  const b=(data[i+8]+(data[i+11]-data[i+8])*partsMix)*light
  const rad=max(.65,(data[i+13]*.0084+(keep?.029*tok:0))*k)
  const R=floor(rad),rr=rad*rad
  if(X<R||Y<R||X>=W-R||Y>=H-R)continue
  for(let m=-R;m<=R;m++){
   let offset=(Y+m)*W+X-R
   for(let j=-R;j<=R;j++,offset++){
    if(depth<=zbuf[offset]||(!start&&j*j+m*m>rr))continue
    zbuf[offset]=depth
    const p=offset*4
    pix[p]=r;pix[p+1]=g;pix[p+2]=b;pix[p+3]=255
   }
  }
 }
 ctx.putImageData(pixels,0,0)
}
function frame(now){
 raf=0
 if(!visible||document.hidden||!W||document.querySelector("dialog[open]"))return
 const dt=min(.065,(now-previous)/1000)
 if(!dirty&&dt<.031){raf=requestAnimationFrame(frame);return}
 previous=now;dirty=false
 const still=reduce.matches||paused
 if(!still)elapsed+=dt
 const f=still?1:1-Math.exp(-dt*(drag?21:8))
 yaw+=(goal+(!still&&!drag?.041*sin(.8*elapsed):0)-yaw)*f
 pitch+=(pGoal-pitch)*f
 lookX+=(gx-lookX)*f;lookY+=(gy-lookY)*f
 state+=(layer-state)*(still?1:1-Math.exp(-dt*4.6))
 if(abs(layer-state)<.004)state=layer
 paint()
 if(!still)raf=requestAnimationFrame(frame)
}
function kick(){dirty=true;if(!raf)raf=requestAnimationFrame(frame)}
canvas.onpointerdown=e=>{
 drag=[e.clientX,e.clientY,goal,pGoal]
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 const r=canvas.getBoundingClientRect()
 gx=clamp((e.clientX-r.left)/r.width)*2-1;gy=1-clamp((e.clientY-r.top)/r.height)*2
 if(drag){goal=drag[2]+(e.clientX-drag[0])*6/r.width;pGoal=max(-.6,min(.6,drag[3]+(e.clientY-drag[1])*2/r.height))}
 kick()
}
canvas.onlostpointercapture=()=>{drag=null}
canvas.onpointerleave=()=>{gx=gy=0;kick()}
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault()
 if(e.key==='Home'){goal=-.26;pGoal=.03}else goal+=e.key==='ArrowRight'?.35:-.35
 kick()
}
document.querySelector('#reset-cat').onclick=()=>{goal=-.26;pGoal=.03;select(0)}
toggle.onclick=()=>{paused=!paused;toggle.textContent=paused?'Play':'Pause';kick()}
reduce.onchange=()=>{toggle.hidden=reduce.matches;kick()}
reduce.onchange()
new ResizeObserver(resize).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)kick()}).observe(canvas)
document.addEventListener('visibilitychange',kick)
document.querySelector('dialog').addEventListener('close',kick)
select(0)
})()
