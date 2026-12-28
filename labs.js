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

// The six smaller figures are conceptual diagrams. Values do not come from a model.
const green='#146b61', red='#ba4524', navy='#213539', pale='#bed9d4'
const box=(x,y,w,h,fill,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const line=(x,y,u,v,c=green)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="1.6" fill="none"/>`
const label=(x,y,text,c=navy)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="13">${text}</text>`
function ball(i,highlight){
  const x=i*66+7
  return box(x,27,57,68,highlight?navy:'#e0eae8')+box(x,80,57,15,highlight?green:pale)
    +dot(x+28,[70,57,42,51,66,70][i],8,highlight?'#ff9767':red)
}
const illustrations={
  videozero:{
    steps:['L1','L2','L3','L4','L5'],start:4,
    text:['Answer with time and location supplied.','Only the relevant time span is given.',
      'Answer without hints. Which frame shows the highest point?',
      'Give the answer and locate its time span.','Also box the evidence within the frame.'],
    draw:i=>sequence(6,j=>ball(j,i!==2&&j===2))+
      (i===0||i===4?`<rect x="155" y="30" width="24" height="24" stroke="white" fill="none" stroke-width="2"/>`:'')+
      line(7,106,394,106,pale)+(i!==2?box(139,103,57,6,red):'')+
      label(200,132,['Time + box hints','Time hint','No hints','Return time','Return time + box'][i])
  },
  watch:{
    steps:['Watch','Remember','Reason'],start:1,
    text:['Sample the motion. Sparse frames can skip the peak.',
      'Keep the launch, peak and landing as a compact memory.',
      'Compare the retained heights to infer a rise followed by a fall.'],
    draw:i=>sequence(6,j=>ball(j,!i||[0,2,5].includes(j)))+
      (i? [0,2,5].map((j,k)=>line(j*66+35,96,136+64*k,116)+box(113+64*k,116,46,19,green)+label(136+64*k,130,['Start','Peak','End'][k],'white')).join(''):'')+
      (i===2?`<path d="M35 65Q155 -7 365 65" fill="none" stroke="#e78954" stroke-width="3" stroke-dasharray="6 4"/>`:'')
  },
  hici:{
    steps:['Construct','Integrate','Broadcast'],start:1,
    text:['Local slots pool information within each segment.',
      'Global slots integrate compressed summaries from across the sequence.',
      'Each segment can consult its local slots and shared global context.'],
    draw:i=>sequence(4,j=>{
      const x=j*97+54
      return (i?line(x,65,200,30):'')+(i===2?line(200,30,x+26,106,red):'')+
        sequence(6,k=>line(x-33+13*k,109,x,73,pale)+box(x-37+13*k,106,10,22,k%2?navy:green))+
        box(x-27,56,54,24,green)+label(x,73,'L'+(j+1),'white')
    })+(i?box(150,8,100,26,red)+label(200,26,'Global','white'):label(200,27,'Local summaries'))
  },
  supir:{
    steps:['Radiance','Blur','Sensor'],start:2,
    text:['An idealized warm surface with a sharp edge.',
      'Thermal diffusion softens the edge, even before sampling.',
      'Coarse sampling and fixed-pattern noise obscure the underlying boundary.'],
    draw:i=>{
      const n=i===2?36:120
      return sequence(n,j=>{
        const x=(j+.5)/n
        const v=(i?1/(1+Math.exp((Math.abs(x-.5)-.23)*36)):Number(Math.abs(x-.5)<.23))
        const y=Math.min(1,Math.max(0,.11+.76*v+(i===2?.12*Math.sin(j*4):0)))
        return box(15+j*370/n,12,371/n+.35,60,`hsl(${255+150*y} 82% ${14+67*y}%)`,0)+box(15+j*370/n,128-44*y,371/n,44*y,navy,0)
      })
    }
  },
  rgbtir:{
    steps:['Visible','Shared opacity','Dual opacity'],start:2,
    text:['In this example, visible light passes through a pane.',
      'Reusing visible opacity lets the background leak through in thermal imaging.',
      'A separate thermal opacity lets the same pane obscure the background.'],
    draw:i=>sequence(2,j=>{
      const x=10+j*200
      return box(x,8,178,101,j?'#332855':'#a8cdd6')+
        dot(x+90,57,34,j?'#ffac43':'#d45e35')+box(x+44,18,92,90,j&&i===2?'#8863abf5':'#fff5')+
        box(x+42,14,4,95,navy)+box(x+136,14,4,95,navy)+label(x+89,132,j?'Thermal':'RGB')
    })+(i===0?box(208,6,182,106,'#f3f3ec')+label(300,60,'Hidden'):'')
  },
  emoflow:{
    steps:['Events','Partial warp','Aligned'],start:0,
    text:['A moving edge triggers events at different times. Color encodes time.',
      'A partial motion estimate narrows the event trails.',
      'Under the toy translation, compensating the motion aligns the edges.'],
    draw:i=>sequence(13,t=>sequence(38,j=>{
      const a=j/38*2*Math.PI
      return dot(130+70*Math.cos(a)+t*(2-i)*6,68+50*Math.sin(a),2.1,`hsl(${185-14*t} 70% 40%)`)
    }))+label(200,142,['Observed motion','Half compensation','Full compensation'][i])
  }
}
function illustrate(root,id){
  const {steps,start,draw,text}=illustrations[id]
  root.innerHTML=`<div class="toolbar"></div><svg viewBox="0 0 400 150" aria-hidden="true"></svg><div class="explain" aria-live="polite"></div>`
  choices(root.querySelector('.toolbar'),steps,i=>{
    root.querySelector('svg').innerHTML=draw(i)
    root.querySelector('.explain').textContent=text[i]
  },start)
}
document.querySelectorAll('.lab').forEach(fig=>{
  const id=fig.dataset.demo
  const root=fig.querySelector('.interactive')
  if(id==='meeting'||id==='siu3r') scene(root,id==='meeting')
  else if(id==='3drae')generate(root)
  else if(id==='omtg')moments(root)
  else {
    fig.querySelector('figcaption').insertAdjacentHTML('beforeend','<span>Illustration</span>')
    illustrate(root,id)
  }
})
