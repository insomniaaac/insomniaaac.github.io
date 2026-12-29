// Each viewer owns its state, so articles can embed the same experiment twice.
const asset = name => '/assets/lab/'+name
const sequence = (length, fn) => Array.from({length},(_,i)=>fn(i)).join('')
const player = `<div class="player">
  <button type="button" aria-label="Play views" class="play">▶</button>
  <input type="range" min="0" max="23" aria-label="Camera view" value="10">
  <output></output></div>`
function choices(root,labels,onSelect,initial=0){
  const group = document.createElement('div')
  group.className='choices'
  group.innerHTML=labels.map(label=>`<button type="button">${label}</button>`).join('')
  root.append(group)
  const buttons=[...group.children]
  function select(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    onSelect(i)
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i))
  select(initial)
}
function playback(root,delay,initial){
  const slider=root.querySelector('.player input'), play=root.querySelector('.play')
  let timer
  function draw(){
    const n=+slider.value
    root.style.setProperty('--pos',`${(n%6)*20}% ${Math.floor(n/6)*100/3}%`)
    root.querySelector('output').textContent=String(n+1).padStart(2,'0')+' / 24'
  }
  function pause(){
    clearInterval(timer)
    timer=null
    play.textContent='▶'
    play.setAttribute('aria-label','Play views')
  }
  play.onclick=()=>{
    if(timer) return pause()
    play.textContent='Ⅱ'
    play.setAttribute('aria-label','Pause views')
    timer=setInterval(()=>{slider.value=(+slider.value+1)%24;draw()},delay)
  }
  slider.value=initial
  slider.oninput=()=>{pause();draw()}
  draw()
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(root)
}
function wipe(root){
  const input=root.querySelector('.wipe')
  input.oninput=()=>root.style.setProperty('--split',input.value+'%')
  input.oninput()
}
const comparison=(a,b,label,split)=>`<div class="scene">
  <div class="sprite base" style="background-image:url(${asset(a+'.webp')})"></div>
  <div class="sprite overlay" style="background-image:url(${asset(b+'.webp')})"></div>
  <div class="divider"><b>‹ ›</b></div>
  <input class="wipe" type="range" min="0" max="100" value="${split}" aria-label="${label}">
</div>`
function scene(root,meeting){
  const prefix=meeting?'meeting-':''
  root.innerHTML=`<div class="toolbar"></div>
    ${comparison(prefix+'sem',prefix+'rgb','Reveal labels over RGB',meeting?53:44)}
    ${player}
    ${meeting?'':`<div class="inputs"><img src="${asset('in1.jpg')}" alt="Left input"><img src="${asset('in2.jpg')}" alt="Right input"><span>Two input views<br>One shared 3D representation</span></div>`}
    <div class="caption"><span>Project replay</span>
    <a href="https://insomniaaac.github.io/siu3r/">Source ↗</a></div>`
  choices(root.querySelector('.toolbar'),['Semantic','Instance','RGB'],i=>{
    root.querySelector('.base').style.backgroundImage='url('+asset(prefix+['sem','ins','rgb'][i]+'.webp')+')'
    root.querySelector('.scene').classList.toggle('single',i===2)
    root.querySelector('.caption span').textContent=[
      'Replay · RGB / Object categories',
      'Replay · RGB / Individual objects',
      'Replay · RGB only'
    ][i]
  })
  wipe(root)
  playback(root,250,meeting?4:18)
  if(!meeting)alignment(root)
}
function generate(root){
  const options=['SEVA','LVSM','ViewCrafter','3D scene','Input']
  root.innerHTML=`<div class="toolbar"></div>
    ${comparison('seva','gen','Compare baseline and generated view',50)}
    <div class="pair"><span>3DRAE + 3DDiT</span><span></span></div>${player}
    <div class="caption"><span>Project replay · Drag to compare</span>
    <a href="https://wswdx.github.io/3DRAE/src/compare_p1.mp4">Source ↗</a></div>`
  choices(root.querySelector('.toolbar'),options,i=>{
    const base=root.querySelector('.base')
    base.style.backgroundImage='url('+asset(['seva','lvsm','viewcrafter','volume','condition'][i]+'.webp')+')'
    base.classList.toggle('still',i===4)
    root.querySelector('.pair span:last-child').textContent=options[i]
  },2)
  wipe(root)
  playback(root,375,13)
  const panel=document.createElement('div')
  root.prepend(panel)
  instrument(panel,'3drae')
}
// Pixel coordinates relative to each filmstrip in a 1050px copy of qualitative.png.
function moments(root){
  const data=[
    ['paper','Several newspapers are drawn out across a wooden floor',
      [[18,190],[211,348]],[[18,186],[224,249],[272,313]],[[18,186],[228,348]]],
    ['lake','A man stands by a lake and talks to the camera',
      [[18,143],[182,253],[399,432]],[[18,146],[185,252]],[[18,147],[185,252]]]
  ]
  root.innerHTML=`<div class="toolbar"></div><div class="query"></div>
    <div class="timeline"><div class="strip"><img alt="Frames from the project figure"></div>
    <div class="tracks"></div>
    <input type="range" min="0" max="434" aria-label="Explore position in clip" value="287"></div>
    <div class="methods"></div><div class="explainer"></div>
    <div class="caption"><span>Approx. positions · <a href="/assets/lab/qual.png">Original figure ↗</a></span><span class="counts"></span></div>`
  const names=['Reference','SFT','RL']
  const slider=root.querySelector('input')
  let sample,method
  function render(){
    if(!sample||!method)return
    const pos=+slider.value
    root.style.setProperty('--time',100*pos/434+'%')
    root.querySelector('.tracks').innerHTML=[0,method].map(k=>{
      const events=sample[2+k]
      const match=events.findIndex(([a,b])=>a<=pos&&pos<b)
      return `<div class="track"><div>${events.map(([a,b],j)=>`<i class="${match===j?'hit':''}" style="left:${100*a/434}%;width:${100*(b-a)/434}%"></i>`).join('')}</div>
        <span>${names[k]} · ${events.length} events</span><strong>${match<0?'Gap':'Event '+(match+1)}</strong></div>`
    }).join('')
    root.querySelector('.explainer').textContent=sample===data[0]
      ? (method===1?'SFT splits the second occurrence into two predictions.':'RL joins the two fragments into one interval.')
      : 'Both models miss the short third appearance at the end.'
    root.querySelector('.counts').textContent=sample[2].length===sample[2+method].length?'Count matches':'Count differs'
  }
  slider.oninput=render
  choices(root.querySelector('.toolbar'),['Newspapers','Lake'],i=>{
    sample=data[i]
    root.querySelector('.query').textContent='“'+sample[1]+'”'
    root.querySelector('img').src=asset(sample[0]+'.webp')
    slider.value=i?413:261
    render()
  })
  choices(root.querySelector('.methods'),['SFT','RL'],i=>{method=i+1;render()})
}

// Track one of the two differently colored instance regions in the project replay.
// Only use the 23 frames after the partial opening reconstruction.
function alignment(root){
 const box=document.createElement('section')
 box.className='experiment align'
 box.innerHTML=`<h4>Which ottoman is which as the camera turns?</h4><div class="target"></div>${fieldbook.strip("siu3r")}<canvas width="800" height="300" aria-label="Reference and moving camera with a highlighted ottoman"></canvas><div class="pair"><span>Reference · 07</span><span class="camera"></span></div><input type="range" min="2" max="24" value="16" aria-label="Second camera"><div class="surfaces"></div><div class="readingout"><p>The category map groups both ottomans. The instance map separates them. Follow the gold overlay across the two views.</p></div><div class="caption"><span>Project frames · Local color key, approximate edges</span><a href="https://arxiv.org/pdf/2507.02705#page=5">Fig. 4 ↗</a></div>`
 root.prepend(box)
 const c=box.querySelector('canvas'),ctx=c.getContext('2d',{willReadFrequently:true}),slider=box.querySelector('input')
 let object=0,layer=0,ready=false
 const images=['rgb','ins','sem'].map(name=>{let im=new Image();im.src=asset(name+'.webp');return im})
 function draw(){
  if(!ready)return
  const view=Number(slider.value)
  fieldbook.stamp(box,'siu3r',{object,view,layer})
  box.querySelector('.camera').textContent='View · '+String(view).padStart(2,'0')
  for(const [x,n] of [[0,6],[400,view-1]]){
   const paint=im=>{const w=im.naturalWidth/6,h=im.naturalHeight/4;ctx.drawImage(im,(n%6)*w,Math.floor(n/6)*h,w,h,x,0,400,300)}
   paint(images[1])
   const mask=ctx.getImageData(x,0,400,300).data
   paint(images[layer])
   const frame=ctx.getImageData(x,0,400,300),a=frame.data
   for(let j=0;j<mask.length;j+=4){
    const r=mask[j],g=mask[j+1],b=mask[j+2]
    if(object!==2&&b-r>68&&(object===0?b-g>75:g-r>37&&b-g<72)){
     a[j]=.32*a[j]+173;a[j+1]=.32*a[j+1]+139;a[j+2]=.32*a[j+2]+15
    }
   }
   ctx.putImageData(frame,x,0)
  }
  ctx.fillStyle='#183068';ctx.fillRect(398,0,4,300)
 }
 choices(box.querySelector('.target'),['Center','Right','No overlay'],i=>{object=i;draw()})
 choices(box.querySelector('.surfaces'),['RGB','Instances','Categories'],i=>{layer=i;draw()})
 slider.oninput=draw
 Promise.all(images.map(im=>im.decode())).then(()=>{ready=true;draw()}).catch(()=>box.replaceChildren('Replay unavailable. See the project link below.'))
}
