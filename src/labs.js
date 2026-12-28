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
    <a href="${meeting?'/#work-siu3r':'https://insomniaaac.github.io/siu3r/'}">${meeting?'About SIU3R ↓':'Source ↗'}</a></div>`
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
