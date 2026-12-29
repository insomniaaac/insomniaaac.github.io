(()=>{
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const motion=(node,frames,ms=520,delay=0)=>{
 if(reduced.matches)return Promise.resolve()
 return node.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.22,.8,.18,1)',fill:'backwards'}).finished.catch(()=>{})
}
const modal=$('dialog')
let opener=null,closing=false
const trail=['omtg','videozero','hici','watch','siu3r','3drae','supir','rgbtir','emoflow','mogefi','jewam']
const next=document.createElement('div')
next.className='next-step'
$('.sheet').append(next)
function continuation(key){
 const following=trail[trail.indexOf(key)+1]
 const label=following?$('.paper[data-paper="'+following+'"]').dataset.short:'After hours with Beta'
 next.innerHTML='<button>Return to papers</button><a href="'+(following?'#work-'+following:'#home')+'">'+label+' →</a>'
 if(history.state?.depth)next.querySelector('button').textContent='Back to overview'
 next.querySelector('button').onclick=()=>{
  if(history.state?.depth)history.go(-history.state.depth)
  else {history.replaceState(null,'','#publications');hide().then(()=>$('#publications').scrollIntoView())}
 }
 if(!following)next.querySelector('a').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  history.replaceState({...history.state,sheetY:modal.scrollTop},'',location.href)
  history.pushState({afterHours:true},'','#home')
  route()
 }
}
function mountStudio(paper){
 const studio=paper.querySelector('.studio')
 if(!studio||studio.hasChildNodes())return
 import('/studio.js').then(mod=>{
   if(!studio.hasChildNodes())mod.mount(paper.dataset.paper,studio)
 })
}
function show(hash,via){
 const key=hash.slice(6)
 const paper=$$('.paper').find(p=>p.dataset.paper===key)
 if(!paper||modal.open)return
 opener=via||$('.row[data-id="'+key+'"] a')
 paper.hidden=false
 $('#companion').hidden=key!=='siu3r'
 $('#detail-title').textContent=paper.dataset.short+' · '+paper.dataset.venue+(key==='siu3r'?' Spotlight':'')
 if(!paper.querySelector('.byvenue')){
   const venue=document.createElement('span')
   venue.className='byvenue'
   venue.textContent=$('#detail-title').textContent
   paper.querySelector('.paper-body').prepend(venue)
 }
 modal.dataset.work=key
 continuation(key)
 modal.classList.toggle('playing',location.hash==='#play')
 $('#share').textContent='Copy link'
 if(location.hash!=='#play')mountStudio(paper)
 window.hydrate?.(paper)
 if(key==='siu3r')window.hydrate?.($('#companion'))
 modal.showModal()
 if(!reduced.matches) {
  const cat=document.createElement('img')
  cat.src='/assets/stills/pounce.svg';cat.alt='';cat.className='pounce'
  $('.sheet-top').append(cat)
  cat.animate([{transform:'translate(-45px,12px) rotate(-12deg)',opacity:0},{transform:'translate(0,-4px)',opacity:1,offset:.44},{transform:'translate(14px,0px)',opacity:1,offset:.73},{transform:'translate(32px,9px)',opacity:0}],{duration:690,easing:'ease-in-out'}).finished.finally(()=>cat.remove())
 }
 modal.scrollTop=0
 paper.querySelector('h3').focus({preventScroll:true})
 const saved=history.state?.sheetY
 if(saved){
  // WebKit may reset a reopened dialog's scroll when it finishes focusing.
  next.querySelector('a').focus({preventScroll:true})
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(modal.open&&modal.dataset.work===key)modal.scrollTop=saved
  }))
 }
 motion(modal,[{opacity:.62,transform:'translateY(24px) scale(.97)'},{opacity:1,transform:'none'}],430)
 motion(paper,[{opacity:.8,transform:'translateY(10px)'},{opacity:1,transform:'none'}],420)
}
async function hide(){
 if(closing||!modal.open)return
 closing=true
 const paper=$('.paper:not([hidden])')
 $$('.player button[aria-label="Pause views"]').forEach(b=>b.click())
 if(run){cancelAnimationFrame(run);run=0;start.textContent='▶ Play'}
 await motion(modal,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(26px)'}],210)
 modal.close()
 paper.hidden=true
 if(!modal.contains(opener))opener?.focus({preventScroll:true})
 closing=false
}
function dismiss(){
 if(history.state?.depth>1&&location.hash!=='#play')history.go(-history.state.depth)
 else if(history.state?.fromGallery)history.back()
 else {history.replaceState(null,'',location.pathname);hide()}
}
// WebKit can adjust the scroll position when a tap changes keyboard focus.
let press
document.addEventListener('pointerdown',e=>{
 press={anchor:e.target.closest('a'),y:scrollY}
},true)
document.addEventListener('pointercancel',()=>{press=null})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#work-"],a[href="#play"]')
 if(!a||e.button||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 const origin=e.detail&&press?.anchor===a&&Math.abs(press.y-scrollY)<20?press.y:scrollY
 press=null
 history.replaceState({...history.state,y:origin,sheetY:modal.open?modal.scrollTop:0},'',location.href)
 const first=modal.open?history.state?.entry:a.getAttribute('href')
 const depth=modal.open?(history.state?.depth?history.state.depth+1:0):1
 history.pushState({fromGallery:true,depth,entry:first},'',a.hash)
 if(modal.open||a.hash==='#play')route()
 else show(a.hash,a)
})
$$('.dismiss').forEach(b=>b.onclick=dismiss)
modal.oncancel=e=>{e.preventDefault();dismiss()}
modal.onclick=e=>{if(e.target===modal)dismiss()}
function revealGame(){
 if(location.hash!=='#play'||!modal.open)return
 modal.classList.add('playing')
 $('#play').open=true
 modal.scrollTop=0
 start.focus({preventScroll:true})
}
function route(){
 if(closing)return
 if(location.hash==='#play'){
   if(modal.open&&modal.dataset.work!=='omtg'){hide().then(route);return}
   if(!modal.open)show('#work-omtg')
   requestAnimationFrame(revealGame)
 }else if(location.hash.startsWith('#work-')){
   if(modal.open&&modal.dataset.work!==location.hash.slice(6)){
     hide().then(route);return
   }
   if(modal.open&&modal.dataset.work==='omtg'&&modal.classList.contains('playing')){
     modal.classList.remove('playing')
     mountStudio($('[data-paper=omtg]'))
     $('#play').open=false
     modal.scrollTop=0
     $('.paper:not([hidden]) h3').focus({preventScroll:true})
   }
   if(!modal.open){
    const key=location.hash.slice(6)
    if(!history.state?.fromGallery){
     $$('.row').find(r=>r.dataset.id===key)?.scrollIntoView({block:'center'})
    }
    show(location.hash)
   }
 }else if(location.hash==='#home'&&history.state?.afterHours){
   hide().then(()=>{
    $('#home').scrollIntoView()
    const h=$('#home h2');h.tabIndex=-1;h.focus({preventScroll:true})
   })
 }else if(modal.open){
   const y=history.state?.y
   if(Number.isFinite(y))window.scrollTo(0,y)
   hide().then(()=>{if(Number.isFinite(y))window.scrollTo(0,y)})
 }
}
$('#share').onclick=async()=>{
 try {await navigator.clipboard.writeText(location.href);$('#share').textContent="Copied"}
 catch {prompt('Copy this link',location.href)}
}
addEventListener('popstate',route)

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
const ending=$('#home')
const late=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting&&!reduced.matches){late.disconnect();import('/nightlife.js')}
},{rootMargin:'350px'})
late.observe(ending)
reduced.addEventListener('change',()=>{if(!reduced.matches){late.unobserve(ending);late.observe(ending)}})
const cat=$('#kitten')
function pet(){
 const node=document.createElement('div')
 node.className='purr'
 node.textContent='Purr review · Accepted ♡'
 $('.sculpture').append(node)
 motion(node,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],280)
 setTimeout(()=>node.remove(),2150)
}
route()
cat.ondblclick=pet
cat.addEventListener('keydown',e=>{if(e.key==='Enter')pet()})
})()

// Keep the five section links visible at every breakpoint.
function highlightSection(){
 const links = document.querySelectorAll('nav a')
 links.forEach(a=>{
  if (a.hash===location.hash || (a.hash==='#experience' && location.hash==='#biography')) a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
addEventListener('hashchange',highlightSection)
highlightSection()
