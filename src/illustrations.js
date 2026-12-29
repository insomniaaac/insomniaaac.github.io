const studies={
 videozero:['What did the seventh sign say?',['L1','L2','L3','L4','L5'],2,'2604.01569v3#page=2','Fig. 1 · Gemini-3.7-Flash',[
 '40 with both hints. The green box marks the sign in the supplied key frame.',
 '40 with only the reference interval. No box is supplied.',
 '40 without hints. A correct answer alone tells us little about the evidence. Try L4.',
 'The predicted interval (red) misses the reference (green) entirely. Temporal IoU is zero.',
 'Even given the key frame, the predicted box (red) misses the sign (green). The paper reports vIoU = 0.']],
 watch:['Where does a video agent do its work?',['Watch','Remember','Reason'],0,'2606.07433','Figs. 2–4 · Selected branches',[
 ['Localize the relevant moment or region before reading details.','Summarize scenes or segments to cover the whole video.','Match a sound to the visual event that produced it.'],
 ['Let an agent write and update an external memory.','Cluster events or compress selected frames into an index.','Keep a recent window and retrieve older events as video arrives.'],
 ['A text-based agent can plan searches and verify an answer.','An agent can zoom into a clip and inspect a region directly.','One forward pass can ground reasoning in timestamps or boxes.']]],
 hici:['Can the last segment recover an earlier clue?',['Local','Global','Broadcast'],0,'2603.20843','Fig. 1 · Table 4',[
 'Each segment pools its own tokens into local slots. The pier segment cannot yet consult the earlier clues.',
 'Attention and statistical pooling combine local representations. Follow the highlighted clue into the global slots.',
 'Each segment can now attend to its local slots and the global context. The highlighted clue reaches the pier segment.']],
 emoflow:['Can you focus a moving edge?',['Observed','Half warp','Aligned'],0,'2510.12753','Eqs. 3, 7–8',[]],
 supir:['Can you recover the outline of Beta’s ears?',['Sensor','Calibrated','Full system'],0,'12210','Table 4 · Indoor',[
 'Coarse sampling and fixed-pattern noise blur the edges of the ears. Baseline PSNR is 32.086 dB.',
 'Modeling sensor degradation helps separate noise from structure. PhysIR-Cal alone reaches 33.692 dB.',
 'The complete system also uses tone adaptation and frequency guidance. Indoor PSNR reaches 34.806 dB.']],
 rgbtir:['Can I see Beta through glass in both bands?',['Shared opacity','Dual opacity'],0,'14267','Fig. 1 · Table 3',[
 'Visible light passes through the pane. Sharing opacity also reveals Beta in thermal, where the glass should block it.',
 'The geometry stays fixed. Separate opacities let glass hide Beta in thermal while remaining transparent in RGB.']],
 '3drae':['Do eight times as many views need more tokens?',['16 views','128 views','Token study'],0,'2604.11331','Fig. 12 · Table 3',[
 'Each dot represents one input camera. The encoder summarizes 16 views in 1,024 latent tokens.',
 'The orbit is denser, but the token count stays fixed. Figure 12 compares the same scenes at both view counts.',
 'Here the view count stays at six. More tokens improve reconstruction PSNR in this comparison.']]
}
const survey=[['Fine detail','Summary','Audio + video'],['Offline agent','Offline index','Online'],['Text steps','Video tools','Grounded pass']]
function instrument(root,id){
 const [question,steps,start,ref,source,answers]=studies[id]
 const href=ref.length===5?'https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/'+ref+'.pdf':'https://arxiv.org/pdf/'+ref
 const note={
  videozero:'Redrawn scene and boxes · Paper times and scores',
  watch:'Survey map · Examples, not rankings',
  hici:'Illustrative clues · Paper perplexity, lower is better',
  supir:'Synthetic heatmaps · Paper averages, not image scores',
  rgbtir:'Illustrated glass · Average PSNR across scenes',
  emoflow:'Synthetic translation · Local geometry, no learned flow',
  '3drae':'Illustrated cameras · Separate project replay below'
 }[id]
 root.innerHTML=`<div class="experiment"><h4>${question}</h4><div class="toolbar"></div><svg viewBox="0 0 400 200" aria-hidden="true"></svg><small class="field-label">Sketch · ${fieldbook.captions[id]}</small><div class="tune"></div><div class="readingout" aria-live="polite"></div><div class="caption"><span>${note}</span><a href="${href}">${source} ↗</a></div></div>`
 const q=s=>root.querySelector(s),stage=q('.toolbar'),tune=q('.tune')
 let mode=start,val=0
 function paint(){
  q('svg').innerHTML=fieldbook.draw(id,mode,val)
  q('svg').dataset.scene=id
  let explanation=answers[mode],stat=''
  if(id==='watch'){explanation=answers[mode][val];stat=steps[mode]+' / '+survey[mode][val]}
  if(id==='videozero')stat=['Time + box hint','Time hint','No hints','Return an interval','Box the evidence'][mode]
  if(id==='hici'){
   const ask=['Who is meeting at the pier?','When is the meeting at the pier?','What color is the boat at the pier?'][val]
   const reply=['Mira','13:00','Blue'][val]
   stat=ask+(mode===2?' '+reply:'')
   explanation+=' PG-19 perplexity at 8K falls from 7.04 without global integration to 6.93 with HiCI.'
  }
  if(id==='emoflow'){
   const spread=+(210*Math.abs(1-val/100)).toFixed(1)
   stat=val+'% compensation · center spread '+spread+' diagram units'
   explanation=val===100?'Events now coincide at the reference time. E-MoFlow optimizes concentration in an image of warped events.':val>100?'The warp overshoots. Early and late edges swap sides, spreading the events again.':'Early events are cyan, late ones orange. Adjust the warp until the outlines coincide.'
  }
  if(id==='3drae')stat=mode===2?'DL3DV · 6 views · '+[18.22,18.76,19.22][val]+' dB PSNR · '+[.324,.301,.281][val]+' LPIPS':steps[mode]+' → 1,024 tokens'
  if(id==='rgbtir')stat=mode?'Dual only · TIR 32.068 / RGB 21.358 dB':'Baseline · TIR 30.910 / RGB 21.878 dB'
  if(id==='supir')stat='Indoor SSIM · '+['0.9312','0.9420','0.9455'][mode]
  q('.readingout').innerHTML='<b>'+stat+'</b><p>'+explanation+'</p>'
 }
 choices(stage,steps,i=>{
  mode=i;tune.innerHTML=''
  if(id==='emoflow'){
   val=i*50
   tune.innerHTML=`<input type="range" aria-label="Motion compensation percentage" min="0" max="150" value="${val}" step="5">`
   tune.firstChild.oninput=e=>{val=+e.target.value;stage.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k*50===val));paint()}
  }
  if(id==='watch'||id==='hici'||id==='3drae'&&i===2){
   choices(tune,id==='watch'?survey[i]:id==='hici'?['Who?','When?','Boat color?']:['256 tokens','512 tokens','1,024 tokens'],j=>{val=j;paint()},id==='hici'?val:0)
  }else paint()
 },start)
}
function illustrate(root,id){instrument(root,id)}
window.hydrate=scope=>scope.querySelectorAll('.lab:not([data-ready])').forEach(fig=>{
  fig.dataset.ready=1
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

if(document.querySelector('.post'))hydrate(document.querySelector('.post'))
