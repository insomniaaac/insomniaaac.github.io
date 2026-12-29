// Original procedural point sculpture. Y points up, camera looks down -Z.
// Each sample stores a joint, a normal, a fur tint and a manually assigned region.
(()=>{
const canvas=document.querySelector('#kitten')
if(!canvas)return
const ctx=canvas.getContext('2d',{alpha:true})
if(!ctx)return
const {sin,cos,PI,pow,sqrt,abs,min,max,floor}=Math
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let seed=27411
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const clamp=x=>max(0,min(1,x))
const smooth=x=>(x=clamp(x),x*x*(3-2*x))
const palette=[[211,181,135],[142,164,193],[255,237,191],[247,132,112],[150,220,167],[61,87,132],[255,210,130],[22,29,41],[247,191,105]]
const parts=[[86,185,255],[160,127,255],[255,165,116],[255,127,178],[112,240,213],[248,209,94],[94,195,255],[249,158,208]]
const raw=[]
function point(x,y,z,nx,ny,nz,tint,joint=0,part=0,size=1,motion=0,strand=0){
 const coat=[0,1,8].includes(tint)
 // Sunlit undercoat with cool guard hairs. Coherent bands in object space
 // avoid flashing speckles when the head turns.
 const ripple=.06*sin(x*22+z*12+y*15)+.045*sin(y*30-x*20)
 const base=tint===1?.84:tint===8?.095:.49
 const mix=smooth((base+ny*.19+ripple+(rand()-.5)*.21-.14)*1.43)
 const blue=(.27+rand()*.28),amber=(.18+rand()*.53)
 const color=coat?palette[5].map((v,j)=>
   (v+(palette[1][j]-v)*blue)*mix+(palette[8][j]+(palette[2][j]-palette[8][j])*amber)*(1-mix)
 ):palette[tint]
 const eye=joint===4||part===2&&y>.66&&(tint===4||tint===7)
 const other=eye?color:parts[part]
 const luma=tint===7?1:tint===4||tint===6?.9+.27*rand():.94+.115*rand()
 const tag=eye?8:[7,6,4,2,5,3,1][part]
 raw.push(x,y,z,nx,ny,nz,...color.map(v=>v*luma),...other.map(v=>v*luma),joint,size*(.74+.65*rand()),motion,rand(),tag,strand,0,0,tint)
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
oval(11600,.04,-.55,-.11,.78,1.23,.73,(u,v,w)=>w>.69&&v>-.62?8:1,0,0,-.13,.039)
for(let side of [-1,1]){
 const s=side
 oval(3100,.04+s*.55,-1.13,-.14,.46,.63,.62,1,0,1,s*-.18,.02)
 oval(2100,s*.60,-1.66,.07,.36,.175,.43,8,0,4)
 oval(2700,s*.32-.06,-1.02,.4,.236,.749,.28,(u,v,w)=>v<-.6?2:0,0,1,s*.07,.023)
 oval(1500,s*.31-.06,-1.685,.55,.268,.207,.39,2,0,4)
}
// Downy white bib, tapered toward belly
oval(3200,-.08,-.28,.4,.485,.75,.29,2,0,0,-.12,.045)
oval(23000,hx,hy,hz,1.048,.878,.78,(u,v,w)=>{
 if(w>0&&v<-.025&&abs(u)<.57-.5*v)return 8
 if(w>0&&v>.34&&abs(u)<.39&&Math.cos(u*27+v*3)>.22)return 5
 if(abs(u)>.65&&v<.25&&v>-.4&&sin(25*v+abs(u)*6)>0)return 5
 return v>.11||abs(u)>.68?1:0
},1,2,0,.025)
for(const s of [-1,1]){
 // Flared, slightly cupped ears. Each pivots about its own root.
 for(let i=0;i<3700;i++){
  const t=1-sqrt(rand()),q=rand()*PI*2,u=cos(q),w=sin(q),width=.426*pow(1-t,.83)
  const x=hx+s*(.535+t*.391+width*u),y=hy+.451+.848*t+(.05-u*.06)*(1-t)
  const z=hz+.08+(.29*w-.14*u)*(1-t)-t*.057
  const inner=w>.43&&abs(u)<.72&&t>.09&&t<.92
  point(x+(rand()-.5)*.023,y,z,s*u,.44,w,inner?(t>.67?6:3):w>0?8:1,s===1?3:2,3,1.05,t)
 }
 // Eyes on the forward surface. Face markings remain visible in part mode.
 const ex=hx+.405*s,ey=hy+.04,ez=hz+.739
 oval(1200,ex,ey,ez,.194,.195,.099,7,1,2,0,.002,1.2)
 oval(1080,ex,ey,ez+.047,.153,.158,.07,4,1,2,0,.002,1)
 oval(910,ex,ey,ez+.106,.094,.122,.035,7,4,2,0,0,1.16)
 oval(180,ex-.043,ey+.068,ez+.142,.032,.036,.019,2,4,2,0,0,1.14)
 oval(1750,hx+s*.174,hy-.235,hz+.704,.245,.162,.173,2,1,2,0,.009)
 for(let j=-1;j<=1;j++)for(let i=0;i<78;i++){
  let t=i/78
  point(hx+s*(.227+1.21*t),hy-.233+j*.062+t*(.172+j*.19)-.145*t*t,hz+.898-.16*t,s*.4,.4,1,2,1,6,.76,0,1+j+1+(s>0?3:0))
 }
 for(let i=0;i<84;i++){
  let t=i/84
  point(hx+s*.13*t,hy-.285-.045*sin(t*PI),hz+.886,0,0,1,7,1,2,.86)
 }
}
for(let i=0;i<560;i++){
 const t=sqrt(rand())
 point(hx+(rand()-.5)*t*.205,hy-.28+.113*t,hz+.894+.02*rand(),0,.1,1,3,1,2,1.15)
}
// Curved tube along the tail, articulated with increasing amplitude at the tip.
function tail(t){return [.44+1.54*sin(t*1.88)+.12*sin(8*t)-.35*t**7,-1.445-.15*sin(t*5)+1.96*t*t,-.53+.51*t]}
for(let i=0;i<6200;i++){
 const t=rand(),[x,y,z]=tail(t),[a,b]=tail(t+.001)
 const th=Math.atan2(b-y,a-x),q=rand()*2*PI
 const r=(.22+.031*rand())*sqrt(min(1,(1-t)*22))
 const nx=-sin(th)*cos(q),ny=cos(th)*cos(q)
 point(x+r*nx,y+r*ny,z+r*sin(q),nx,ny,sin(q),t>.86?5:cos(32*t)>.18?1:0,5,5,1.06,t)
}
const data=new Float32Array(raw)
raw.length=0
const controls=[...document.querySelectorAll('[data-layer]')]
let W,H,pixels,zbuf,scale,drag=null,yaw=-.26,goal=yaw,pitch=.03,pGoal=.03,lookX=0,lookY=0,gx=0,gy=0
let tap=0,layer=0,visible=true,raf=0,previous=0,elapsed=0,paused=false
const toggle=document.querySelector('#freeze')
const get=id=>document.getElementById(id),grain=get('grain'),region=get('region')
let selected=0,overlay=false,ids
const gridCache=new Map(),pitchSizes=[.3,.215,.145,.095,.055]
const counts=new Uint32Array(9)
for(let i=0;i<data.length;i+=21)counts[data[i+16]]++
function grid(){
 const h=pitchSizes[grain.value]
 if(gridCache.has(h))return gridCache.get(h)
 const map=new Map()
 // The fixed lattice lives in object space. A cell may contain more than one label.
 for(let i=0;i<data.length;i+=21){
  const x=floor(data[i]/h),y=floor(data[i+1]/h),z=floor(data[i+2]/h),key=(x*256+y)*256+z
  let c=map.get(key)
  if(!c){c={x,y,z,n:0,r:0,g:0,b:0,votes:new Uint16Array(9),label:0,lines:0};map.set(key,c)}
  const tag=data[i+16]
  if(++c.votes[tag]>c.votes[c.label])c.label=tag
  if(tag===1)c.lines|=1<<data[i+17]
  c.n++;c.r+=data[i+6];c.g+=data[i+7];c.b+=data[i+8]
 }
 const cells=[...map.values()]
 for(const c of cells){
  c.r/=c.n;c.g/=c.n;c.b/=c.n
  c.faces=[-65536,65536,-256,256,-1,1].map(d=>!map.has((c.x*256+c.y)*256+c.z+d))
 }
 gridCache.set(h,cells)
 return cells
}
const faces=[[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6],[0,1,3,2],[4,5,7,6]]
function drawCubes(){
 const h=pitchSizes[grain.value],cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
 const X=new Float64Array(8),Y=X.slice(),Z=X.slice(),pix=pixels.data
 const eye=[-8*sy*cp,8*sp,8*cy*cp]
 let R,G,B,id
 // Perspective-correct reciprocal depth, shared z and part-ID buffers.
 function tri(a,b,c){
  const xa=X[a],ya=Y[a],u=X[b]-xa,v=Y[b]-ya,m=X[c]-xa,n=Y[c]-ya
  const det=u*n-v*m
  if(abs(det)<.01)return
  const x0=max(0,Math.ceil(min(xa,X[b],X[c]))),x1=min(W-1,floor(max(xa,X[b],X[c])))
  const y0=max(0,Math.ceil(min(ya,Y[b],Y[c]))),y1=min(H-1,floor(max(ya,Y[b],Y[c])))
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const i=((x-xa)*n-(y-ya)*m)/det,j=((y-ya)*u-(x-xa)*v)/det
   if(i<-.0001||j<-.0001||i+j>1.0001)continue
   const z=Z[a]+i*(Z[b]-Z[a])+j*(Z[c]-Z[a]),p=y*W+x
   if(z<=zbuf[p])continue
   ids[p]=id;zbuf[p]=z
   const edge=min(j,1-i-j)<.028?.85:1
   pix[p*4]=R*edge;pix[p*4+1]=G*edge;pix[p*4+2]=B*edge;pix[p*4+3]=255
  }
 }
 for(const c of grid()){
  for(let i=0;i<8;i++){
   const x=(c.x+(i&1))*h,y=(c.y+((i>>1)&1))*h,z=(c.z+(i>>2))*h
   const dz=z*cy-x*sy
   Z[i]=1/(8-dz*cp-y*sp)
   X[i]=W*.464+(x*cy+z*sy)*scale*8*Z[i];Y[i]=H*.548-(y*cp-dz*sp)*scale*8*Z[i]
  }
  id=selected&&c.votes[selected]?selected:c.label
  const base=overlay&&id!==8?parts[[0,6,3,5,2,4,1,0][id]]:[c.r,c.g,c.b]
  const rgb=id===selected?overlay?[255,120,76]:[255,201,55]:base
  for(let f=0;f<6;f++){
   if(!c.faces[f])continue
   const a=f>>1,side=f&1,v=(a===0?c.x:a===1?c.y:c.z)+side
   if((eye[a]-v*h)*(side?1:-1)<=0)continue
   const l=[.97,.69,.55,1.22,.7,.94][f]*(selected&&id!==selected?.56:1)
   R=rgb[0]*l;G=rgb[1]*l;B=rgb[2]*l
   const [i,j,k,m]=faces[f]
   tri(i,j,k);tri(k,m,i)
  }
 }
}
function choose(n){selected=n;select(layer)}
function select(n){
 layer=n
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 region.selectedIndex=selected
 get('parts').setAttribute('aria-pressed',overlay)
 get('parts').setAttribute('aria-label','Parts · overlay hand labels on '+(layer?'voxels':'points'))
 get('whiskers').setAttribute('aria-pressed',selected===1)
 grain.parentElement.hidden=!layer
 grain.setAttribute('aria-valuetext','Cell width '+pitchSizes[grain.value])
 let s=''
 if(layer){
  const cells=grid()
  s=cells.length.toLocaleString('en-US')+' occupied cells'
  if(selected)s+=' · '+cells.filter(c=>c.votes[selected]).length+' on '+region.value.toLowerCase()
  if(selected===1)s+=' · '+cells.filter(c=>c.lines&(c.lines-1)).length+' merge strands'
 }else s=(selected?counts[selected]:data.length/21).toLocaleString('en-US')+' surface samples'+(selected===1?' · 6 strands · Try Voxels':'')
 document.querySelector('.instructions output').textContent=s+(overlay?' · Manual labels':'')
 kick()
}
controls.forEach((b,i)=>b.onclick=()=>select(i))
get('parts').onclick=()=>{overlay=!overlay;select(layer)}
get('whiskers').onclick=()=>choose(selected===1?0:1)
region.onchange=()=>choose(region.selectedIndex)
grain.oninput=()=>select(1)

function resize(){
 if(!canvas.clientWidth)return
 const d=min(max(1.28,devicePixelRatio),1.85,940/canvas.clientWidth)
 canvas.width=W=Math.round(canvas.clientWidth*d)
 canvas.height=H=Math.round(canvas.clientHeight*d)
 pixels=ctx.createImageData(W,H)
 zbuf=new Float32Array(W*H);ids=new Uint8Array(W*H)
 scale=min(W/5.8,H/5.57)
 kick()
}
function paint(){
 const pix=pixels.data
 pix.fill(0);zbuf.fill(-100);ids.fill(0)
 if(layer){drawCubes();ctx.putImageData(pixels,0,0);return}
 const t=elapsed
 const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
 const breath=.029*sin(t*1.68),tailWave=.228*sin(t*1.22)+.082*sin(t*2.34)+.21*tap
 const twitch=pow(max(0,cos(t*1.23)),19)*sin(15*t)*.196+tap*.17
 const partsMix=overlay?1:0
 const roll=.039*sin(t*.86)+lookX*.063+tap*.068
 const blink=pow(max(0,cos(1.46*t-2.38)),195)*.93

 for(let i=0;i<data.length;i+=21){
  const joint=data[i+12],u=data[i+14],tag=data[i+16]
  let x=data[i],y=data[i+1],z=data[i+2]
  const nx=data[i+3],ny=data[i+4],nz=data[i+5],color=data[i+20]
  if(!selected){
  if(joint===5){x+=tailWave*u*u;y+=.104*sin(t*1.43+u)*u;z+=.27*cos(t*1.13)*u*u}
  else if(joint){
   if(joint===4){x+=lookX*.051;y+=lookY*.036}
   if(color===4||joint===4||color===7&&y>.66)y-=blink*(y-.88)
   if(joint===2||joint===3){x+=twitch*u*(joint===2?1:-.46);z+=twitch*u}
   y+=breath+(x-hx)*roll;x-=(y-hy)*roll
  }else if(y>-.98)z+=breath*(y+.98)
  }
  const dx=x*cy+z*sy,dz=z*cy-x*sy,dy=y*cp-dz*sp,depth=dz*cp+y*sp
  const k=scale*8/(8-depth)
  const X=(W*.464+dx*k)|0,Y=(H*.548-dy*k)|0
  const n=nz*cy-nx*sy
  let light=.67+max(0,-nx*.64+ny*.65+nz*.34)*.54+.33*(1-min(1,abs(n)))**3
  if(color===4||color===6||color===7||joint===4)light=1
  light*=clamp(1+depth*.17)
  let r=(data[i+6]+(data[i+9]-data[i+6])*partsMix)*light
  let g=(data[i+7]+(data[i+10]-data[i+7])*partsMix)*light
  let b=(data[i+8]+(data[i+11]-data[i+8])*partsMix)*light
  if(selected&&tag!==selected){r*=.52;g*=.56;b*=.7}
  if(tag===selected){r=255;g=overlay?111:199;b=overlay?73:52}
  const rad=max(1.06,data[i+13]*(tag===1?selected===1?.018:.011:color===7||color===4||joint===4?.014:.021)*k)
  const R=floor(rad),rr=rad*rad
  if(X<R||Y<R||X>=W-R||Y>=H-R)continue
  for(let m=-R;m<=R;m++){
   let offset=(Y+m)*W+X-R
   for(let j=-R;j<=R;j++,offset++){
    if(depth<=zbuf[offset]||j*j+m*m>rr)continue
    zbuf[offset]=depth;ids[offset]=tag
    const p=offset*4
    pix[p]=r;pix[p+1]=g;pix[p+2]=b;pix[p+3]=255
   }
  }
 }
 ctx.putImageData(pixels,0,0);canvas.classList.remove("unpainted")
}
function frame(now){
 raf=0
 if(!visible||document.hidden||!W||document.querySelector("dialog[open]"))return
 const dt=min(.065,(now-previous)/1000)
 if(dt<.027){raf=requestAnimationFrame(frame);return}
 previous=now
 // Hold the reference pose for geometric comparisons.
 const still=reduce.matches||paused||!!layer||!!selected
 if(!still){elapsed+=dt;tap*=Math.exp(-dt*4.7)}
 const f=still?1:1-Math.exp(-dt*(drag?21:8))
 yaw+=(goal-yaw)*f
 pitch+=(pGoal-pitch)*f
 lookX+=(gx-lookX)*f;lookY+=(gy-lookY)*f
 paint()
 if(!still)raf=requestAnimationFrame(frame)
}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
canvas.onpointerdown=e=>{
 if(!reduce.matches&&!paused)tap=1
 drag=[e.clientX,e.clientY,goal,pGoal]
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 const r=canvas.getBoundingClientRect()
 if(!drag&&ids&&e.pointerType==='mouse'){
  const id=ids[Math.round((e.clientY-r.top)*H/r.height)*W+Math.round((e.clientX-r.left)*W/r.width)]
  canvas.title=id?'Inspect '+region.options[id].value.toLowerCase():'Drag to rotate'
 }
 gx=clamp((e.clientX-r.left)/r.width)*2-1;gy=1-clamp((e.clientY-r.top)/r.height)*2
 if(drag){goal=drag[2]+(e.clientX-drag[0])*6/r.width;pGoal=max(-.26,min(.26,drag[3]+(e.clientY-drag[1])*2/r.height))}
 kick()
}
canvas.onpointerup=e=>{
 if(!drag||Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>6)return
 const r=canvas.getBoundingClientRect(),x=Math.round((e.clientX-r.left)*W/r.width),y=Math.round((e.clientY-r.top)*H/r.height)
 let tag=ids[y*W+x]||0
 for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++)if(ids[(y+a)*W+x+b]===1)tag=1
 choose(tag===selected?0:tag)
}
canvas.onlostpointercapture=()=>{drag=null}
canvas.onpointerleave=()=>{gx=gy=0;kick()}
canvas.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault()
 if(e.key==='Home'){goal=-.26;pGoal=.03}else goal+=e.key==='ArrowRight'?.35:-.35
 kick()
}
document.querySelector('#reset-cat').onclick=()=>{goal=yaw=-.26;pGoal=pitch=.03;overlay=false;grain.value=1;selected=0;select(0)}
toggle.onclick=()=>{paused=!paused;document.documentElement.classList.toggle('frozen',paused);document.dispatchEvent(new Event('freezeart'));toggle.textContent=paused?'Play':'Pause';kick()}
reduce.onchange=()=>{toggle.hidden=reduce.matches;kick()}
reduce.onchange()
new ResizeObserver(resize).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)kick()}).observe(canvas)
document.addEventListener('visibilitychange',kick)
document.querySelector('dialog').addEventListener('close',kick)
select(0)
})()
