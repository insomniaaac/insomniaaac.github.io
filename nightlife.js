// One logical pixel per cell. All drawing and animation are generated locally.
const section=document.querySelector('#home'),canvas=section.querySelector('canvas'),c=canvas.getContext('2d'),button=section.querySelector('button')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const ink='#17172d',wall='#433247',wine='#763f49',apricot='#ffbc77',gold='#ffdf96',hair='#211e34',blue='#4c6379',slate='#38435c'
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const dot=(x,y,col)=>R(x,y,1,1,col)
function line(x,y,X,Y,col,w=1){
 const l=Math.max(1,Math.abs(x-X),Math.abs(y-Y))
 for(let i=0;i<=l;i++)R(x+(X-x)*i/l,y+(Y-y)*i/l,w,w,col)
}
function oval(x,y,a,b,col){
 for(let i=-b;i<=b;i++){const w=Math.round(a*Math.sqrt(1-i*i/(b*b)));R(x-w,y+i,2*w+1,1,col)}
}
function poly(col,...q){
 for(let y=Math.min(...q.filter((_,i)=>i%2));y<=Math.max(...q.filter((_,i)=>i%2));y++){
  let p=[]
  for(let i=0;i<q.length;i+=2){
   const j=(i+2)%q.length
   if((q[i+1]>y)!==(q[j+1]>y))p.push(q[i]+(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1]))
  }
  p.sort((a,b)=>a-b)
  for(let k=0;k<p.length;k+=2)R(p[k],y,p[k+1]-p[k]+1,1,col)
 }
}
let seed=0
const rand=n=>((seed=(seed*16807)%2147483647)%n)
function glow(x,y,a,b,col){
 for(let i=10;i>0;i--){c.globalAlpha=.062;oval(x,y,Math.floor(a*i/10),Math.floor(b*i/10),col)}
 c.globalAlpha=1
}
function frame(t){
 seed=1988
 R(0,0,384,184,wall)
 // The window, a crescent, distant tower lights and clouds.
 for(let i=0;i<10;i++)R(19,i*11,350,12,['#141c42','#18234b','#1a2952','#223566','#2e457e','#41558b','#5e6498','#856c96','#b4718b','#eb9079'][i])
 for(let i=0;i<102;i++)dot(24+rand(330),rand(75),Math.sin(t*.8+i)>.66?'#fcddbe':'#849bce')
 for(let i=0;i<19;i++){
  const x=46+rand(280),y=46+rand(38)
  R(x,y,rand(26)+17,1,'#a595b059');R(x+5,y-2,rand(25)+2,2,'#a595b03a')
 }
 glow(226,29,30,27,'#f8dfa3');oval(226,29,10,10,'#fff0bf');oval(231,25,10,10,'#222c54')
 for(let i=0;i<3;i++)for(let x=24;x<357;){
  const w=9+rand(18),h=59+rand(28)+i*14
  R(x,h,w,130-h,['#43537d','#2e385f','#202545'][i])
  if(rand(2))R(x+5,h-4,6,4,'#303a5c')
  if(rand(4)===1){R(x+6,h-13,1,13,ink);dot(x+6,h-13,Math.sin(t*2)>0?'#ff735c':'#983e43')}
  for(let j=x+2;j<x+w-1;j+=4)for(let k=h+4;k<115;k+=6){
   if(rand(5)<2)R(j,k,2,2,['#788abc','#d9a885','#759ee0','#fee1a0'][rand(4)])
  }
  x+=w+rand(4)
 }
 R(23,112,337,13,ink)
 for(const x of [25,153,260,353]){R(x,0,7,114,ink);R(x+7,0,2,114,'#545574')}
 R(25,12,330,4,ink);R(25,16,330,1,'#787798')
 for(let s of [0,1])for(let i=0;i<6;i++){
  const x=s?327+i*10:-(i-5)*10
  poly(['#382943','#52374f','#644456'][i%3],x,0,x+14,0,x+(s?27:-4),108,x+(s?16:-17),121)
 }
 for(let x=0;x<384;x+=2){
  const y=6+Math.round(11*Math.sin(x/72))
  dot(x,y,'#171729')
  if(x%26===0){line(x,y,x,y+4,ink);glow(x,y+5,8,9,'#ff9253');oval(x,y+5,1,2,gold)}
 }
 // Desk, drawer faces, paper and books.
 R(0,124,384,60,'#ad6154');R(0,126,384,2,'#e99662')
 for(let i=0;i<68;i++)R(rand(375),130+rand(21),rand(14)+2,1,rand(2)?'#934956':'#cb7554')
 R(0,152,384,32,ink);R(0,152,384,3,'#e08c5c');R(0,155,384,4,wine)
 for(let x of [12,301]){R(x,159,68,25,'#523148');R(x+2,161,64,18,'#733d4b');R(x+27,166,14,3,'#bd7057')}
 glow(264,132,116,21,'#ffae4d')
 for(let i=0;i<5;i++){
  const x=305+rand(9),y=137-7*i
  R(x,y,48,7,['#743f42','#263f4a','#b36847','#364858','#914b49'][i]);R(x+4,y+1,44,4,'#f3b77e');R(x+6,y+3,41,1,'#cf875a')
 }
 // Orange lamp and shade.
 glow(264,91,76,60,'#ff9043')
 oval(288,128,17,4,ink);oval(288,126,14,3,'#c87a51')
 line(289,124,306,81,ink,4);line(304,81,269,64,ink,5);line(305,81,270,64,'#b37958',2);oval(306,82,6,6,'#372942');oval(306,82,3,3,'#f29d58')
 c.globalAlpha=.14;poly('#ffca70',248,81,276,82,311,145,203,145);c.globalAlpha=1
 poly('#a74939',241,81,250,63,259,58,270,60,280,80)
 poly('#e16d37',243,79,252,63,261,59,264,62,266,79)
 oval(261,81,21,4,'#f59b47');oval(261,81,18,2,'#ffef9a');oval(261,84,5,4,'#fff7bb');glow(261,86,37,36,'#ffbe57')
 // Monitor, dark editor and evolving lines of code.
 R(145,128,51,4,ink);R(164,100,12,30,slate);R(164,112,5,18,blue)
 R(119,53,103,65,ink);R(121,54,99,1,'#9d9292');R(123,57,95,55,'#14293e');R(123,57,95,5,'#41516d')
 for(let i=0;i<3;i++)R(125+i*4,58,2,2,[apricot,gold,'#76daa8'][i])
 R(125,64,17,46,'#1f3952')
 for(let i=0;i<11;i++){
  R(128+i%3,66+i*4,7+rand(6),1,'#6188a0')
  let x=146+i%4*3
  for(let j=0;j<4;j++){
   const l=3+rand(12)
   R(x,66+i*4,l,1,['#fbbf75','#e8849e','#90bdd8','#8fe3c0'][rand(4)])
   x+=l+3
  }
 }
 let typed=Math.floor(t*5)%24
 R(150,108,typed,1,'#ffe5ba');if(typed%4<2)R(151+typed,106,1,3,'#e1f4ff')
 glow(147,95,54,39,'#6bbadd')
 // Small ceramic mug.
 oval(208,142,13,4,'#834e46');oval(216,132,5,5,'#ffdc9a');oval(216,132,3,3,'#ae6b49')
 R(200,126,15,15,'#e59863');R(202,127,10,13,'#f6cc8e');oval(207,126,7,2,'#ffeab5');oval(207,126,5,1,'#5d3936')
 for(let i=0;i<11;i++)dot(207+2*Math.sin(i*.6+t*2),122-i,'#fff5d489')
 // Curled blue-golden cat. Back rises while the paws stay planted.
 const b=Math.round(1.3*Math.sin(t*1.6)),ear=Math.sin(t*1.5)>.956?2:0
 oval(270,142,45,8,'#974a3a');oval(268,140,44,7,'#df7546')
 oval(277,128-b,31,13+b,'#4c4654');oval(275,126-b,30,14+b,'#87909a');oval(274,124-b,26,11+b,'#d1a474')
 oval(274,124-b,22,11+b,'#f7c578');oval(276,117-b,14,4,'#ffe49f')
 for(let i=0;i<9;i++)line(282+i*2,116+i-b,284+i*2,121+i-b,i%3?'#ad8865':'#656778',2)
 poly('#635567',231,130,232+ear,110+ear,245,121,260,111,260,132)
 poly('#ffbf76',234,125,234+ear,115+ear,243,124,257,115,257,129)
 oval(246,129,16,12,'#e9ae6b');oval(245,133,13,7,'#ffe2a0')
 for(let i=0;i<3;i++)line(241+i*4,118,242+i*4,122,'#947561',2)
 for(let x of [235,249]){line(x,129,x+3,131,ink);line(x+3,131,x+6,129,ink)}
 R(244,133,3,2,'#a15448');oval(236,140,7,3,'#ffdb9b');oval(249,141,8,3,'#fff3c1')
 for(let i=0;i<32;i++){let x=305-i*1.44,y=129+Math.sin(i/16*Math.PI*.65)*11;oval(Math.round(x),Math.round(y),5,4,i>26?'#596171':i%8<3?'#80818b':'#c29670')}
 // Keyboard, chair, Qi in profile, long sleeves and typing hands.
 poly(ink,119,133,179,133,192,145,122,145)
 for(let j=0;j<3;j++)for(let i=0;i<12;i++)R(122+i*5+j*2,135+j*3,4,2,'#797189')
 const tap=Math.floor(t*7)%3
 poly('#375066',101,92,129,120,153,128,148,137,106,130)
 oval(157,132-tap,11,4,'#ea9163')
 for(let i=0;i<4;i++)R(157+i*3,132-(i+tap)%3,2,4,apricot)
 poly('#bd644d',80,58,105,55,112,73,118,79,114,82,113,90,104,93,101,105,80,100)
 poly('#ef9866',91,64,109,64,112,74,118,79,113,81,112,89,102,91,94,84)
 line(108,73,112,73,ink,1);line(113,85,110,85,wine)
 R(98,72,15,1,'#332639');R(113,72,1,5,apricot);R(105,73,1,5,ink);R(106,77,7,1,ink)
 oval(82,61,28,25,hair);oval(99,56,16,13,hair)
 for(let i=0;i<20;i++){const x=57+rand(49);line(x,51+rand(11),x-5,62+rand(21),hair,4)}
 poly(hair,55,50,48,53,60,57,53,73,48,71,62,92,80,101,94,80,103,61,118,68,108,46,91,42,82,33,81,40,60,38)
 line(83,38,102,43,blue,2);line(102,43,113,54,blue,2);line(114,55,116,62,'#b7d6d5')
 oval(97,76,4,6,'#bf694d')
 poly('#28314a',54,105,76,89,99,95,113,114,116,175,58,184,45,139)
 poly('#38546a',69,98,85,92,104,99,116,123,137,133,136,145,109,149,89,127)
 poly('#54768a',90,97,103,100,125,134,136,134,135,141,116,140)
 line(100,98,116,122,'#8cb8b3',2);line(116,122,135,133,'#8cb8b3',2)
 oval(141,139+tap,10,4,'#ffb075')
 for(let i=0;i<4;i++)R(142+i*3,136+(i+tap)%3,3,4,'#ffcf8e')
 oval(65,140,33,33,ink);R(32,139,67,45,ink);oval(64,138,30,28,'#573748');R(34,133,61,51,'#573748')
 line(39,117,86,117,'#814852',2);R(38,148,55,2,'#3f2d40')
 // Foreground leaves.
 for(let i=0;i<24;i++){const x=rand(38),y=71+rand(73);line(12,159,x,y,'#264553',2);oval(x,y,rand(5)+2,rand(8)+4,i%2?'#163140':'#2a5355')}
 R(0,145,27,39,ink);R(0,145,29,4,'#77444b')
}
let id=0,visible=false,paused=false,t=0
function animate(){
 clearInterval(id)
 button.hidden=reduced.matches||!c
 if(!visible||!c)return
 frame(t)
 if(!document.hidden&&!reduced.matches&&!paused)id=setInterval(()=>frame(t+=.12),120)
}
button.onclick=()=>{paused=!paused;button.textContent=paused?'Play':'Pause';animate()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;animate()}).observe(canvas)
document.addEventListener('visibilitychange',animate)
reduced.onchange=animate
