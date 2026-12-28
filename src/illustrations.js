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
