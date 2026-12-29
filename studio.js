// Seconds from Fig. 2, labels cross-checked against rows 173 and 166 of OMTGBench.
export const films=[
 {name:'Video message',cue:'A man speaks to the camera in a video message.',art:'speaker',end:90,id:173,
 gt:[[3,32],[33,55],[56,64],[65,86]],g:[[1,86]],o:[[3,31],[32,55],[56,64],[65,85]],paper:[[.94,0,0],[.96,1,1]]},
 {name:'River',cue:'A silty river cuts through the trees.',art:'river',end:150,id:166,
 gt:[[0,30],[61,126]],g:[[1,30],[32,35],[61,125],[130,135]],o:[[0,31],[61,127]],paper:[[.90,.5,0],[.98,1,1]]}
]
const overlap=([a,b],[c,d])=>Math.max(0,Math.min(b,d)-Math.max(a,c))
function length(seq){
 let end=-1,n=0
 for(const [a,b] of [...seq].sort((u,v)=>u[0]-v[0])){
  n+=Math.max(0,b-Math.max(end,a));end=Math.max(end,b)
 }
 return n
}
// Maximum sum of pairwise IoUs, then threshold the same one-to-one assignment.
// There are at most four references. A bitmask makes the search small.
export function score(p,g){
 const A=length(p),B=length(g),U=length([...p,...g])
 let states=new Map([[0,{sum:0,pairs:[]}]])
 p.forEach((v,i)=>{
  const next=new Map(states)
  for(const [mask,state] of states)g.forEach((ref,j)=>{
   if(mask&(1<<j))return
   const x=overlap(v,ref),iou=x/(v[1]-v[0]+ref[1]-ref[0]-x)
   const key=mask|(1<<j),sum=state.sum+iou
   if(!next.has(key)||sum>next.get(key).sum)next.set(key,{sum,pairs:[...state.pairs,[i,j,iou]]})
  })
  states=next
 })
 const best=[...states.values()].sort((a,b)=>b.sum-a.sum||b.pairs.length-a.pairs.length)[0]
 const f=[.3,.5,.7].map(t=>2*best.pairs.filter(q=>q[2]>=t).length/(p.length+g.length))
 return {iou:(A+B-U)/U,inter:A+B-U,union:U,f,et:p.length===g.length?f.reduce((x,y)=>x+y,0)/3:0,pairs:best.pairs}
}
const group=(name,labels,active)=>`<div class="rack" role="group" aria-label="${name}">${labels.map((s,i)=>`<button data-group="${name}" data-n="${i}" aria-pressed="${active===i}">${s}</button>`).join('')}</div>`
const hooks=(r,key,fn)=>r.querySelectorAll('[data-group="'+key+'"]').forEach(btn=>btn.onclick=()=>{
 r.querySelectorAll('[data-group="'+key+'"]').forEach(b=>b.setAttribute('aria-pressed',btn===b))
 fn(+btn.dataset.n)
})
const fmt=n=>n.toFixed(2)
const times=arr=>arr.map(p=>p.join('–')).join(' · ')+' s'
function film(r){
 const $=s=>r.querySelector(s)
 let n=0,s,draft,t,mode,k,th=1,playing=0
 const stop=()=>{cancelAnimationFrame(playing);playing=0;if($('.screenplay'))$('.screenplay').textContent='▶ Scan'}
 function init(){
  stop();th=1;s=films[n];draft=[[0,s.end]];t=0;mode='g';k=0
  r.innerHTML=`<div class="studiohead"><small>The cutting room</small>${group('Sequence',films.map(x=>x.name),n)}</div>
  <h2>How many separate moments?</h2>
  <p>${s.cue} Choose a count before checking the labels.</p>
  <div class="spool">
  <div class="monitor"><img alt="Illustrated frame"><span></span></div>
  <div class="reel"><div class="frames"></div><div class="transport"><button class="screenplay">▶ Scan</button><input type="range" aria-label="Scrub timeline in seconds" min="0" max="${s.end}" step=".1" value="6"><output></output></div>
  <small>Storyboard · uneven samples · ${s.end} s display window · 5× scan</small></div></div>
  ${fieldbook.strip("omtg",n?"Beta peeks in while I mark the cuts. The paper times river views.":null)}<div class="blind">${group('Guess',['1','2','3','4','5'],-1)}<button class="reveal">Reveal cuts ↓</button></div>
  <div class="proof" hidden>
   <div class="verdict" aria-live="polite"></div>
   <div class="breaks"></div><div class="tracks2"></div>
   <div class="scores"></div>
   <div class="editbar">${group('Version',['Gemini 3 Pro','OMTG','Reference','My edit'],0)}<button class="merge">Merge all</button><button class="split">Split here</button><button class="more">Overcut</button><button class="restore">Reset</button></div>
   <div class="adjust"></div><div class="notice" role="status"></div>
   <div class="matching">${group('Threshold',['IoU ≥ 0.3','≥ 0.5','≥ 0.7'],th)}<p></p></div>
   <div class="calculation"></div>
   <details><summary>Printed scores &amp; method</summary><div class="printed"></div></details>
  </div>
  <div class="citation">Illustrated frames · Paper timings · <a href="https://arxiv.org/pdf/2606.06294#page=3">Fig. 2</a> · <a href="https://arxiv.org/pdf/2606.06294#page=4">Eq. 8</a> · <a href="https://huggingface.co/datasets/insomnia7/omtg_bench">OMTGBench sample #${s.id}</a> · <a href="https://github.com/open-compass/VLMEvalKit/blob/93109367f3e710d961a635fefc63fe679297333c/vlmeval/dataset/omtgbench.py#L123-L191">Evaluator</a></div>`
  hooks(r,'Sequence',i=>{n=i;init();r.closest('dialog').scrollTop=0})
  const frames=n?[6,24,41,55,73,100,122,140]:[7,22,32.4,40,55.5,60,64.3,78]
  $('.frames').innerHTML=frames.map(x=>`<button aria-label="Seek to ${x} seconds" data-at="${x}"><img alt="" src="/assets/stills/${art(x)}.svg"></button>`).join('')
  r.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{stop();seek(+b.dataset.at)})
  $('.transport input').oninput=e=>{stop();seek(+e.target.value)}
  $('.screenplay').onclick=()=>{
   if(playing)return stop()
   if(t>=s.end)t=0
   const a=performance.now()-t*200
   $('.screenplay').textContent='Ⅱ Pause'
   function step(now){
    seek(Math.min(s.end,(now-a)/200))
    if(t>=s.end||!r.closest('dialog').open||r.closest('article').hidden)return stop()
    playing=requestAnimationFrame(step)
   }
   playing=requestAnimationFrame(step)
  }
  hooks(r,'Guess',i=>reveal(i+1));$('.reveal').onclick=()=>reveal(0)
  hooks(r,'Version',i=>{mode=['g','o','gt','own'][i];k=0;render()})
  hooks(r,'Threshold',i=>{th=i;render()})
  $('.merge').onclick=()=>{const a=rows();edit([[Math.min(...a.map(x=>x[0])),Math.max(...a.map(x=>x[1]))]])}
  $('.more').onclick=()=>edit(s.gt.flatMap(([a,b])=>[[a,Math.floor((a+b)/2)],[Math.floor((a+b)/2),b]]))
  $('.restore').onclick=()=>{stop();draft=[[0,s.end]];mode='g';th=1;seek(6);k=0;render();r.querySelectorAll('[data-group=Threshold]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===1))}
  $('.split').onclick=()=>{
   stop()
   const a=rows(),i=a.findIndex(([l,h])=>l<t&&t<h)
   if(i<0||a.length>=16){$('.notice').textContent='Seek inside an interval first. Up to 16 cuts.';return}
   edit(a.flatMap(([l,h],j)=>i===j?[[l,t],[t,h]]:[[l,h]]),i+1)
  }
  seek(6)
 }
 const rows=()=>mode==='own'?draft:s[mode]
 function art(x){return s.gt.some(([l,h])=>x>=l&&x<h)?s.art:'cut'}
 function visit(){
  fieldbook.stamp(r,'omtg',{active:art(t)!=='cut',progress:t/s.end,known:!$('.proof').hidden,rows:rows(),end:s.end})
 }
 function seek(x){
  t=Math.round(x*10)/10
  visit()
  $('.transport input').value=t
  $('.transport output').textContent=t.toFixed(1)+' s'
  const img=$('.monitor img'),src='/assets/stills/'+art(t)+'.svg'
  if(img.getAttribute('src')!==src)img.src=src
  const pos=100*t/s.end
  $('.frames').style.setProperty('--pos',pos+'%')
  $('.monitor span').textContent=art(t)==='cut'?'Cutaway':s.name
  r.style.setProperty('--scrub',100*t/s.end+'%')
 }
 function reveal(guess){
  stop();$('.blind').hidden=true;$('.proof').hidden=false
  $('.verdict').innerHTML=`${guess?'You chose '+guess+'. ':''}The reference has <b>${s.gt.length}</b> moments. Gemini 3 Pro ${n?'adds two extra cuts':'bridges three one-second gaps'} — <b>${fmt(s.paper[0][0])} tIoU</b>, yet <b>0 EtF1</b> in Fig. 2.`
  $('.printed').innerHTML=s.paper.map(([a,b,c],i)=>`<p>Fig. 2 · ${i?'OMTG':'Gemini 3 Pro'}: tIoU ${fmt(a)}, F1@0.5 ${fmt(b)}, EtF1 ${fmt(c)}.</p>`).join('')+`<p>Local scores use continuous seconds and are rounded only for display. First maximize total IoU in a one-to-one assignment. Count pairs meeting each threshold. For equal counts, EtF1 is the mean of the three F1 scores. For unequal counts it is zero. This is one sample’s contribution to Eq. 8.</p>`
  render()
 }
 function edit(a,i=0){draft=a;mode='own';k=i;render()}
 function render(){
  visit()
  const a=rows(),m=score(a,s.gt)
  $('.notice').textContent=''
  r.querySelectorAll('[data-group=Version]').forEach((b,i)=>b.setAttribute('aria-pressed',['g','o','gt','own'][i]===mode))
  const stops=n?[32,130]:[32.5,55.5,64.5]
  $('.breaks').innerHTML='<small>'+(n?'Inspect extra cuts':'Inspect one-second gaps')+'</small>'+stops.map(x=>`<button data-seek="${x}">${x} s · ${a.some(([l,h])=>x>=l&&x<h)?'included':'clear'}</button>`).join('')
  r.querySelectorAll('[data-seek]').forEach(b=>b.onclick=()=>{stop();seek(+b.dataset.seek);r.querySelectorAll('[data-seek]').forEach(el=>el.setAttribute('aria-pressed',el===b));$('.monitor').scrollIntoView({block:'nearest'})})
  $('.tracks2').innerHTML=[['Labels',s.gt],['Gemini 3 Pro',s.g],['OMTG',s.o],['Selected',a]].map(([label,arr])=>`<div><small>${label} · ${arr.length}</small><div>${arr.map(([l,h])=>`<i style="left:${l*100/s.end}%;width:${(h-l)*100/s.end}%"></i>`).join('')}</div><span>${times(arr)}</span></div>`).join('')
  $('.scores').innerHTML=[['Local tIoU',fmt(m.iou)],['Count',a.length+' / '+s.gt.length],['F1 @ .5',fmt(m.f[1])],['Local EtF1',fmt(m.et)]].map(([label,v])=>`<div><small>${label}</small><strong>${v}</strong></div>`).join('')
  $('.adjust').innerHTML=`<label>Cut <select>${a.map((_,i)=>`<option ${i===k?'selected':''}>${i+1}</option>`).join('')}</select></label>${['Start','End'].map((name,i)=>`<label>${name} (s) <input aria-label="${name} in seconds" type="number" step="0.1" min="0" max="${s.end}" value="${a[k][i]}"></label>`).join('')}<button class="save">Apply edit</button><button class="remove" ${a.length<2?'disabled':''}>Delete cut</button>`
  $('.adjust select').onchange=e=>{k=e.target.selectedIndex;render();$('.adjust select').focus()}
  $('.save').onclick=()=>{
   const [l,h]=[...r.querySelectorAll('.adjust input')].map(el=>el.valueAsNumber)
   if(!(l>=0&&l<h&&h<=s.end)||[...r.querySelectorAll('.adjust input')].some(el=>!el.validity.valid)){$('.notice').textContent='Use 0 ≤ start < end ≤ '+s.end+' in tenths of a second.';return}
   if(a.some(([x,y],i)=>i!==k&&x<h&&y>l)){$('.notice').textContent='Avoid overlapping cuts. Merge them or trim the neighboring interval first.';return}
   edit(a.map((x,i)=>i===k?[l,h]:x),k);seek(l);$('.save').focus()
  }
  $('.remove').onclick=()=>edit(a.filter((_,i)=>i!==k))
  const pairs=m.pairs.filter(q=>q[2]>=[.3,.5,.7][th])
  $('.matching p').textContent=pairs.length+' matches · F1 '+fmt(m.f[th])+'  '+pairs.map(([i,j,v])=>'#'+(i+1)+' → label '+(j+1)+' ('+fmt(v)+')').join(' · ')
  $('.calculation').innerHTML=`<p>${+m.inter.toFixed(2)} s shared / ${+m.union.toFixed(2)} s combined. ${a.length!==s.gt.length?'Count mismatch sets EtF1 to zero.':'Count matches. EtF1 averages '+m.f.map(fmt).join(', ')+'.'} Seek and split, or select a cut and edit its endpoints.</p>${n?'<p>Fig. 2 prints Gemini F1@0.5 = 0.50. The public evaluator gives 2 × 2 / (4 + 2) = 0.67. Both yield zero EtF1.</p>':''}`
 }
 init()
}

const listing=(hash,title)=>`<a href="https://ethliup.github.io/#${hash}">${title} ↗</a>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function drive(r){
 r.innerHTML=`<div class="studiohead"><small>Trajectory planning</small>${group('Table',['Training · T4','Inference · T5'],0)}</div>
 <h2>Learn from the future. Drive in one pass.</h2>
 <div class="duo"><div class="visual">
 <svg viewBox="0 0 500 338" aria-label="Illustrative top-down road and one full trajectory" role="img">
 <defs><pattern id="asphalt" width="20" height="20" patternUnits="userSpaceOnUse"><path fill="none" stroke="#264152" stroke-width=".75" d="M0 20V0H20"/></pattern>
 <g id="auto"><rect x="-9" y="-17" width="18" height="34" rx="5" fill="currentColor"/><path d="M-6-9H6L5-3H-5zm0 18H6l-1-5H-5" fill="#183047"/><path d="M-8-14h5m6 0h5" stroke="#fffea4" stroke-width="3"/></g>
 <path id="street" d="M190 360V236C190 72 431 200 431-25"/></defs>
 <path fill="#0c1c29" d="M0 0H500V338H0z"/>
 ${repeat(7,i=>`<path d="M${i*14-60} 360Q-50 170 75 ${100-i*6}T${390-i*12} -5" stroke="#163b42" stroke-width="7" fill="none"/>`)}
 <g stroke="#426272" fill="none"><path stroke-width="63" d="M-10 92H535M306 350V-25" opacity=".5"/><path stroke="#122b39" stroke-width="60" d="M-10 92H535M306 350V-25"/>
 <use href="#street" stroke-width="139"/><use href="#street" stroke-width="135" stroke="#243946"/><use href="#street" stroke-width="132" stroke="#aa9867"/><use href="#street" stroke-width="130" stroke="#203543"/><use href="#street" stroke-width="2" stroke="#f4c878"/><use href="#street" transform="translate(5 1)" stroke="#f4c878"/>
 <use href="#street" transform="translate(-31 -14)" stroke-dasharray="11 10" stroke="#85a4b2"/><use href="#street" transform="translate(31 14)" stroke-dasharray="11 10" stroke="#85a4b2"/></g>
 <path d="M0 0H500V338H0z" fill="url(#asphalt)"/>
 <g color="#7792a3"><use href="#auto" x="145" y="258"/><use href="#auto" transform="translate(370 54)rotate(30)"/><use href="#auto" transform="translate(275 94)rotate(79)"/><use href="#auto" transform="translate(301 283)"/><use href="#auto" transform="translate(68 108)rotate(90)"/></g>
 <g id="latent" stroke="#bda5fd" fill="#bda5fd30" stroke-dasharray="4 3">${repeat(3,i=>`<rect transform="translate(${275+44*i} ${82-i*10})rotate(${79-i*14})" x="-11" y="-17" width="22" height="38" rx="3"/>`)}</g>
 <g id="pathway"><path d="M211 305C204 188 237 194 330 164Q450 131 450 16" stroke="#72ffdd" stroke-width="5" fill="none"/>
 ${[[211,273],[214,238],[231,209],[263,188],[300,173],[345,159],[384,141],[418,112],[440,73],[450,25]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#e9fff1" stroke="#22cdad" stroke-width="2"/>`).join('')}</g>
 <use href="#auto" transform="translate(211 303)" color="#ffad63"/>
 <g font-family="monospace" fill="#f8d290" font-size="13"><text x="22" y="31">BEV / SCHEMATIC</text><text x="235" y="311">EGO</text></g></svg>
 <small>Illustrative trajectory</small><div class="branchmap"></div>${fieldbook.strip("jewam")}</div>
 <div class="data"><div class="switches"></div><div class="result" aria-live="polite"></div>
 <button class="output">Hide trajectory</button>
 <p>One forward pass emits all waypoints together. Teal shows the plan. Violet outlines represent future states only when that inference branch runs.</p></div></div>
 <div class="citation">Aggregate scores · JEWAM Fig. 3 and Tables 4–5 · ${listing('Dong2027ICLR','Publication')}</div>`
 const $=s=>r.querySelector(s)
 let hypothesis={}
 function tab(i){
  $('.switches').innerHTML=`<p>${i?'Same jointly trained checkpoint. Choose the inference path.':'Both variants use action-only inference. Choose the training branch.'}</p>${group('Branch',i?['Action + future','Action only']:['Without future','With future'],0)}`
  function run(j){
   $('.branchmap').innerHTML='<span>'+(i?'At inference':'During training')+'</span><b>Action</b><b class="'+((i?!j:j)?'active':'')+'">'+(i?'Future state':'Future loss')+' '+((i?!j:j)?'on':'off')+'</b>'
   hypothesis={inference:i,branch:j}
   $('#latent').style.display=i&&!j?'':'none'
   $('.result').innerHTML=`<small>NavHard · EPDMS ↑</small><strong>${j?'39.86':i?'39.78':'33.19'}</strong>
   <p>${i?'39.78 → 39.86 · +0.08 points. NavTest scores are 90.89 and 90.98 respectively.':'33.19 → 39.86 · +6.67 points. The full training branch adds future tokens, teacher targets and a loss together.'}</p>`
   showPath(true)
  }
  hooks(r,'Branch',run);run(0)
 }
 function showPath(on){
  fieldbook.stamp(r,'jewam',{...hypothesis,path:on})
  $('#pathway').style.visibility=on?'visible':'hidden'
  $('.output').textContent=on?'Hide trajectory':'Show full trajectory'
  if(on&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#pathway').animate([{opacity:.15,filter:'brightness(5)'},{opacity:1,filter:'brightness(1)'}],480)}
 $('.output').onclick=()=>showPath($('#pathway').style.visibility==='hidden')
 hooks(r,'Table',tab);tab(0)
}
export const table=[
 [[.61,4.06],[1.21,8.28],[2.32,17.40]],
 [[1.54,4.33],[3.05,8.64],[6.07,17.21]],
 [[.48,4.06],[1.02,8.23],[2.13,17.23]],
 [[1.46,4.33],[2.91,8.64],[5.75,17.24]]
]
function pose(r){
 r.innerHTML=`<div class="studiohead"><small>Motion control study</small>${group('Wrist',['Left wrist','Right wrist'],0)}</div>
 <h2>Move the target. Watch the wrist.</h2>
 <div class="duo"><div class="visual"><svg viewBox="0 0 510 356" role="img" aria-label="Front-facing illustrated figure. Drag the orange target to a marked position.">
 <defs><pattern id="lines" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#b9ad8d" stroke-width=".8" fill="none"/></pattern></defs>
 <rect width="510" height="356" fill="url(#lines)"/>
 <ellipse cx="260" cy="334" rx="116" ry="7" fill="#c8bb98"/>
 <g fill="#697e6c" stroke="#374e40" stroke-linejoin="round" stroke-width="2">
 <path d="M227 176Q215 206 212 247L180 322 155 330Q175 339 193 333L237 262 257 210 286 258 316 322 311 334H365L333 320 312 246 282 171Z"/>
 <path d="M219 103L243 91 245 77 266 76 269 92 295 100 275 162 286 182 238 194 219 175 232 153Z" fill="#355343"/>
 <path d="M238 62Q232 28 260 32T274 70L259 85 244 79Z" fill="#c19568"/>
 <path d="M236 59Q223 33 251 26L274 30 281 44 273 64 268 47 253 53 243 48Z" fill="#343a30"/>
 </g><g stroke="#fff4c9" stroke-width="2" fill="none"><path d="M214 110L254 123 292 108M254 122L246 180M229 166L268 176 304 254 322 318M242 185L224 255 191 318"/></g>
 <g id="drawing"></g><text x="18" y="25" font-size="13" font-family="monospace" fill="#504633">FRONT VIEW / CM</text></svg>
 <small>Illustrated pose · green = response · orange = target</small>${fieldbook.strip("mogefi")}</div>
 <div class="data">${group('Direction',['Up','Outward'],0)}
 <label>Target shift <output></output><input type="range" min="0" max="2" value="2" aria-label="Target shift in cm"></label><div class="steps"><span>5</span><span>10</span><span>20 cm</span></div>
 ${group('Feedback',['Feedback off','Feedback on'],1)}
 <div class="result" aria-live="polite"></div>
 <p>Drag the orange ring or use the slider. Text, initial noise and control frames stay fixed. Values measure displacement along the edit direction relative to the unedited motion.</p></div></div>
 <div class="citation">Reported displacements · MoGeFi §S3.7, Table S13 · ${listing('Wang2027ICLRMoGeFi','Publication')}</div>`
 const $=s=>r.querySelector(s),svg=$('svg')
 let side=0,out=0,idx=2,fb=1,drag=false
 function draw(){
  const sign=side?-1:1,shift=[5,10,20][idx],pair=table[2*side+out][idx],val=pair[fb]
  fieldbook.stamp(r,'mogefi',{sign,out,shift,val})
  $('input').value=idx;$('output').textContent=shift+' cm';$('input').setAttribute('aria-valuetext',shift+' cm')
  $('.result').innerHTML=`<small>Wrist displacement</small><strong>${fmt(val)} cm</strong><div class="rulers">${pair.map((d,k)=>`<div class="${k===fb?'active':''}"><span>${k?'On':'Off'}</span><i style="--percent:${100*d/shift}%"></i><span>${fmt(d)} cm</span></div>`).join('')}</div><p>Feedback adds ${fmt(pair[1]-pair[0])} cm of displacement along the target direction.</p>`
  const origin=255+sign*112
  const target=v=>[origin+sign*out*4*v,163-(1-out)*4*v]
  function arm(dir,v,alpha,width){
   const [x,y]=dir===sign?target(v):[255+dir*98,175]
   const sx=255+dir*33,sy=110,dx=x-sx,dy=y-sy,L=Math.hypot(dx,dy)
   const h=Math.sqrt(Math.max(0,61**2-(L/2)**2))
   const a=(x+sx)/2-dir*h*dy/L,b=(sy+y)/2+dir*h*dx/L
   return `<g opacity="${alpha}"><path d="M${sx} ${sy} L${a} ${b} ${x} ${y}" stroke="#305a49" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${sx-2} ${sy+3}L${a+2} ${b} ${x} ${y}" fill="none" stroke="#fcf2cd" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="#165f44"/></g>`
  }
  const [x,y]=target(shift),[tx,ty]=target(20)
  $('#drawing').innerHTML=arm(-sign,0,1,17)+[0,.33,.66].map(z=>arm(sign,val*z,.19,11)).join('')+arm(sign,val,1,16)+`<path d="M${origin} 163L${tx} ${ty}" stroke="#c44928" stroke-width="2" stroke-dasharray="3 4"/>${[5,10,20].map(v=>`<circle cx="${target(v)[0]}" cy="${target(v)[1]}" r="4" fill="#c44928"/>`).join('')}<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#c44928" stroke-width="3"/><text x="${x}" y="${y-23}" text-anchor="middle" font-size="15" fill="#9e391e">${shift} cm</text>`
 }
 function move(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  const v=(out?(pt.x-255)*(side?-1:1)-112:163-pt.y)/4
  idx=v<7.5?0:v<15?1:2;draw()
 }
 svg.onpointerdown=e=>{drag=true;svg.setPointerCapture(e.pointerId);move(e)}
 svg.onpointermove=e=>{if(drag)move(e)}
 svg.onlostpointercapture=()=>drag=false
 $('input').oninput=e=>{idx=+e.target.value;draw()}
 hooks(r,'Wrist',i=>{side=i;draw()});hooks(r,'Direction',i=>{out=i;draw()});hooks(r,'Feedback',i=>{fb=i;draw()});draw()
}
export function mount(id,r){({omtg:film,jewam:drive,mogefi:pose})[id](r)}
