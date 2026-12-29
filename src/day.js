(()=>{
 const root=document.querySelector('.sculpture'),find=s=>root.querySelector(s),view=find('.day-story')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const toggle=find('#explore'),canvas=find('#kitten'),scope=find('.scope')
 const path=find('.trace path'),length=path.getTotalLength()
 path.style.strokeDasharray=length
 let inside=false,reading=false,raf=0,t=1.7,then=0
 const bird=find('.flight'),head=find('.head-turn'),eye=find('.pupil'),lid=find('.lid'),ear=find('.ear'),tail=find('.tail'),hand=find('.hand'),body=find('.breath')
 const {sin,cos,PI,max,min,pow}=Math
 const transform=(el,attr)=>el.setAttribute('transform',attr)
 const shadow=find('.cast'),sleeve=find('.hand .sleeve'),barrel=find('.hand .barrel'),thumb=find('.hand .thumb')
 function ease(a,b,u){
  const f=max(0,min(1,(u-a)/(b-a)))
  return f*f*(3-2*f)
 }
 function draw(t){
  const phase=t*2*PI/10.6,progress=(1-cos(phase))*.5
  const x=118+158*progress,y=143-85*progress-24*sin(phase*2)
  transform(bird,'translate('+x+' '+y+') scale('+(sin(phase)<0?-1:1)+' 1)')
  transform(find('.wing'),'rotate('+(-4+26*sin(t*10))+')')
  const angle=Math.atan2(213-y,412-x)*180/PI
  transform(head,'rotate('+(angle*.78-3)+' 14 29) translate(0 '+2*sin(2*t)+')')
  transform(eye,'translate('+(-1.8*progress)+' '+(-3.3*progress)+')')
  transform(lid,'translate(0 -14) scale(1 '+(1-.96*pow(max(0,cos(t*1.39-1)),115))+') translate(0 14)')
  transform(ear,'rotate('+(-angle*.24+10*pow(max(0,cos(t*2)),9)*sin(17*t))+' 29 -51)')
  transform(tail,'rotate('+(1.95*sin(1.46*t))+' 139 205)')
  transform(body,'translate(0 212) scale(1 '+(1+.009*sin(t*2))+') translate(0 -212)')
  // The nib and the ink share a length, including the two contact pauses.
  const u=t%10.6, stroke=ease(.18,5.55,u),back=ease(6.56,9.66,u)
  const lift=ease(5.83,6.84,u)-ease(9.5,10.6,u),sweep=sin(PI*back)
  const a=path.getPointAtLength(length*stroke)
  const px=a.x-75*back+3*lift,py=a.y+3*back-14*lift-7*sweep
  const turn=3+7*(stroke-back)+4*lift+2*sin(2*PI*stroke)
  path.style.strokeDashoffset=length*(1-stroke)
  path.style.opacity=1-ease(8.08,9.78,u)
  transform(shadow,'translate('+(px+lift*7)+' '+(py+4+lift*14)+') rotate('+turn+')')
  shadow.style.opacity=.16-.085*lift
  transform(hand,'translate('+px+' '+py+') rotate('+turn+')')
  transform(sleeve,'rotate('+(-turn*.86+(py-550)*-.22+6*sweep)+' 148 31)')
  transform(barrel,'rotate('+(lift*3-1.6*sin(2*PI*stroke))+') scale(.94 1)')
  transform(thumb,'rotate('+(10+1.4*sin(stroke*PI*2)-1.6*lift)+' 103 14)')
 }
 function active(){return inside&&!reading&&!document.hidden&&!reduced.matches&&!document.documentElement.classList.contains('frozen')&&!document.querySelector('dialog').open}
 function frame(now){
  raf=0;if(!active())return
  if(now-then>=31){t+=min(.06,(now-then)/1000);then=now;draw(t)}
  raf=requestAnimationFrame(frame)
 }
 function resume(){if(active()&&!raf)raf=requestAnimationFrame(frame)}
 draw(t)
 toggle.onclick=()=>{
  reading=!reading
  root.classList.toggle('inspecting',reading)
  view.hidden=reading;canvas.hidden=scope.hidden=!reading
  toggle.setAttribute('aria-expanded',reading)
  toggle.textContent=reading?'← Window':'Explore in 3D'
  if(!reading)resume()
 }
 new IntersectionObserver(([e])=>{inside=e.isIntersecting;document.documentElement.classList.toggle('asleep',!inside);resume()}).observe(root)
 document.addEventListener('visibilitychange',resume)
 document.addEventListener('freezeart',resume)
 document.querySelector('dialog').addEventListener('close',resume)
 reduced.addEventListener('change',resume)
})()
