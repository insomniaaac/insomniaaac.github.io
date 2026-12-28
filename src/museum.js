(()=>{
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const sky=$('.sky')
let random=751
const rand=()=> (random=(random*16807)%2147483647)/2147483647
sky.innerHTML=Array.from({length:184},()=>`<i style="left:${rand()*100}%;top:${rand()*100}%;opacity:${.13+rand()*.85}"></i>`).join('')
const motion=(node,frames,ms=520,delay=0)=>{
 if(reduced.matches)return Promise.resolve()
 return node.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.22,.8,.18,1)',fill:'backwards'}).finished.catch(()=>{})
}
$$('.intro > *').forEach((node,i)=>motion(node,[{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],670,50*i))
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return
 observer.unobserve(entry.target)
 motion(entry.target,[{clipPath:'inset(0 0 18% 0)',transform:'translateY(30px)'},{clipPath:'inset(0)',transform:'none'}],860)
}),{threshold:.08})
$$('.feature').forEach(a=>observer.observe(a))

const modal=$('dialog'),banner=$('.banner')
let opener=null,source=null,closing=false
const cards=new Map($$('.feature').map(a=>[a.hash,a]))
async function fly(from,to,opening){
 const first=from.getBoundingClientRect(),last=to.getBoundingClientRect()
 if(first.bottom<0||first.top>innerHeight||last.bottom<0||last.top>innerHeight||reduced.matches)return
 if(from.style.visibility==='hidden')return
 const copy=from.cloneNode(true)
 copy.setAttribute('aria-hidden','true')
 Object.assign(copy.style,{position:'fixed',margin:'0',top:'0',left:'0',pointerEvents:'none',zIndex:10})
 modal.append(copy)
 from.style.visibility='hidden'
 to.style.visibility='hidden'
 const frame=r=>({width:r.width+'px',height:r.height+'px',transform:`translate(${r.left}px,${r.top}px)`})
 const duration=opening?610:410
 // Move the sculpture within the expanding crop as well as moving the frame.
 if(copy.classList.contains('room')){
   const style=node=>{
     const cs=getComputedStyle(node.querySelector('.art i'))
     return {width:cs.width,top:cs.top,left:cs.left}
   }
   const artFrames=[style(from),style(to)]
   copy.querySelectorAll('.art i').forEach(i=>motion(i,artFrames,duration))
 }
 const typeSize=el=>({fontSize:getComputedStyle(el.querySelector('strong')).fontSize})
 motion(copy.querySelector('strong'),[typeSize(from),typeSize(to)],duration)
 copy.querySelector('b').hidden=true
 await motion(copy,[frame(first),frame(last)],duration)
 copy.remove()
 from.style.visibility=to.style.visibility=''
}
function show(hash,via){
 const key=hash.slice(6)
 const paper=$$('.paper').find(p=>p.dataset.paper===key)
 if(!paper||modal.open)return
 opener=via||$('.row[data-id="'+key+'"] a')
 source=via?.querySelector('.cover')||null
 const poster=cards.get(hash)?.querySelector('.cover')
 banner.replaceChildren(...(poster?[poster.cloneNode(true)]:[]))
 paper.hidden=false
 $('#companion').hidden=key!=='siu3r'
 $('#detail-title').textContent=paper.querySelector('.paper-tag-venue').textContent+' / Research'
 modal.showModal()
 modal.scrollTop=0
 $('.sheet-top button').focus({preventScroll:true})
 if(source)fly(source,banner.firstChild,true)
 else motion(modal,[{opacity:.3,transform:'translateY(34px)'},{opacity:1,transform:'none'}],430)
 motion(paper,[{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],500,source?170:0)
}
async function hide(){
 if(closing||!modal.open)return
 closing=true
 const paper=$('.paper:not([hidden])')
 $$('.player button[aria-label="Pause views"]').forEach(b=>b.click())
 if(source&&source.style.visibility!=='hidden'&&modal.scrollTop<110){
   modal.classList.add('returning')
   await fly(banner.firstChild,source,false)
   modal.classList.remove('returning')
 }else await motion(modal,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(26px)'}],210)
 modal.close()
 paper.hidden=true
 banner.replaceChildren()
 opener?.focus({preventScroll:true})
 closing=false
}
function dismiss(){
 if(history.state?.fromGallery)history.back()
 else {history.replaceState(null,'',location.pathname);hide()}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#work-"]')
 if(!a||e.button||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 history.replaceState({...history.state,y:scrollY},'',location.href)
 history.pushState({fromGallery:true},'',a.hash)
 show(a.hash,a)
})
$$('.dismiss').forEach(b=>b.onclick=dismiss)
modal.oncancel=e=>{e.preventDefault();dismiss()}
modal.onclick=e=>{if(e.target===modal)dismiss()}
function route(){
 if(location.hash.startsWith('#work-')){
   if(!modal.open){
    const key=location.hash.slice(6)
    if(!history.state?.fromGallery){
     $$('.row').find(r=>r.dataset.id===key)?.scrollIntoView({block:'center'})
    }
    show(location.hash)
   }
 }else if(modal.open){
   const y=history.state?.y
   if(Number.isFinite(y))window.scrollTo(0,y)
   hide().then(()=>{if(Number.isFinite(y))window.scrollTo(0,y)})
 }
}
addEventListener('popstate',route)
route()

// A damped series of ballistic arcs. Contact times are exactly the knots below.
const ball=$('#ball'),shadow=$('#shadow'),game=$('.game'),slider=$('.evidence input')
const hits=[.93,2.15,2.98,3.48]
let run=0,ready=false,started=0
function draw(t){
 const x=42+Math.min(t,3.48)*143
 let h=0
 if(t<hits[0])h=155*(1-(t/hits[0])**2)
 else for(let i=1;i<hits.length;i++){
  if(t<=hits[i]){h=184*(t-hits[i-1])*(hits[i]-t);break}
 }
 ball.setAttribute('cx',x);ball.setAttribute('cy',182-h)
 shadow.setAttribute('cx',x);shadow.setAttribute('opacity',.65-h/300)
 game.style.setProperty('--playhead',100*t/3.6+'%')
 slider.value=Math.round(t*100)
 const hit=hits.some(s=>Math.abs(t-s)<.065)
 $('#boxes').innerHTML=ready&&!$('.evidence').hidden?`<rect x="${x-21}" y="${161-h}" width="42" height="42" stroke="${hit?'#8fffe2':'#b9bdff'}" stroke-width="2" fill="none"/>`:''
}
const start=$('.start')
function done(){
 run=0;ready=true;start.textContent='↻ Replay'
 $('#answer').textContent='How many times did the ball touch the floor?'
}
function tick(now){
 const t=Math.min(3.6,(now-started)/1000)
 draw(t)
 if(t<3.6)run=requestAnimationFrame(tick)
 else done()
}
start.onclick=()=>{
 cancelAnimationFrame(run)
 $('.evidence').hidden=true;ready=false;
 $$('.timebar b').forEach(b=>b.remove())
 $$('[data-answer]').forEach(b=>b.setAttribute('aria-pressed','false'))
 $('#answer').textContent='Watch for every contact.'
 start.textContent='↻ Restart'
 draw(0)
 if(reduced.matches){
   ready=true;$('.evidence').hidden=false
   $('.evidence p').hidden=true
   $('#answer').textContent='Drag the time slider to step through the motion, then choose a count.'
   return
 }
 started=performance.now()
 run=requestAnimationFrame(tick)
}
slider.oninput=()=>draw(+slider.value/100)
$$('[data-answer]').forEach(btn=>btn.onclick=()=>{
 if(!ready){$('#answer').textContent=run?'Wait for the ball to stop.':'Play the clip first.';return}
 $$('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#answer').textContent=(btn.dataset.answer==='4'?'Exactly. ':'There were four contacts. ')+'The last bounce is low and brief. The ball returns to the floor at 3.48 s. The ticks mark all four contacts.'
 $('.evidence').hidden=false;$('.evidence p').hidden=false
 $('.timebar').innerHTML='<i></i>'+hits.map(t=>`<b style="left:${t*100/3.6}%"></b>`).join('')
 draw(3.48)
 start.textContent='↻ Replay'
})
const cat=$('#kitten')
function pet(){
 const node=document.createElement('div')
 node.className='purr'
 node.textContent='Purr review · Accepted ♡'
 $('.sculpture').append(node)
 motion(node,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],280)
 setTimeout(()=>node.remove(),2150)
}
cat.ondblclick=pet
cat.addEventListener('keydown',e=>{if(e.key==='Enter')pet()})
})()
