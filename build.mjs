import {inkBook} from './src/ink.mjs'
import {plates,eveningPlate} from './src/daylight.mjs'
import { readFileSync, writeFileSync, cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'
const markdown = new MarkdownIt({html:false})
const escape = markdown.utils.escapeHtml
const read = file => readFileSync(file,'utf8')
const demos = {
  meeting:'SIU3R / Meeting room', siu3r:'SIU3R / Living room', omtg:'One query, many moments',
  '3drae':'3DRAE / Novel views', videozero:'Evidence ladder', watch:'Video reasoning',
  hici:'HiCI / Information flow', supir:'Thermal sampling', rgbtir:'Cross-spectral visibility', emoflow:'Event alignment'
}
function demo(id) {
  if (!Object.hasOwn(demos,id)) throw Error('Unknown demo '+id)
  return `<figure class="lab" data-demo="${id}" aria-label="${demos[id]}">
    <figcaption>${demos[id]}</figcaption>
    <div class="interactive"><p>Enable JavaScript to explore this figure.</p></div>
  </figure>`
}
const fence = markdown.renderer.rules.fence
markdown.renderer.rules.fence = (tokens,i,...rest)=> tokens[i].info.trim()==='demo'
  ? demo(tokens[i].content.trim()) : fence(tokens,i,...rest)
const posts = readdirSync('posts').filter(f=>f.endsWith('.md')).map(f=>{
  const match = read('posts/'+f).match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match || !/^[a-z0-9-]+\.md$/.test(f)) throw Error('Check slug or metadata in '+f)
  const {date,title,summary,draft} = parse(match[1])
  if (draft) return null
  if (!title || !summary || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw Error('Check post fields in '+f)
  return {date,title:escape(title),summary:escape(summary),path:'blog/'+f.slice(0,-3)+'/',body:markdown.render(match[2])}
}).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date))
function listing(rows) {
  return rows.map(p=>`<a class="entry" href="/${p.path}"><time>${p.date}</time>
    <div><h3>${p.title}</h3><span>${p.summary}</span></div><b>→</b></a>`).join('')
}
const data=read('src/papers.html').split(/(?=<article class="paper")/).map(article=>{
  const id=article.match(/id="work-(\w+)"/)[1]
  const title=article.match(/<h3>(.*?)<\/h3>/)[1]
  const venue=article.match(/data-venue="([^"]+)"/)[1]
  const short=article.match(/data-short="([^"]+)"/)[1]
  const authors=article.match(/<p class="authors">(.*?)<\/p>/)[1].replace(/<\/?a\b[^>]*>/g,'')
  const links=article.match(/<div class="paper-links">[\s\S]*?<\/div>/)[0]
  return {id,title,venue,links,short,authors,article}
}).sort((a,b)=>Number(b.venue.slice(-4))-Number(a.venue.slice(-4)) ||
    (a.venue.startsWith('arXiv')-b.venue.startsWith('arXiv')) || a.venue.localeCompare(b.venue) || a.short.localeCompare(b.short))
const index=data.map(({id,title,venue,links,short,authors})=>{
 const shown=title.startsWith(short+': ')?title.slice(short.length+2):title
 const compact=links.replace('<a href="#play">Counting game</a>','').replace(/<a href="\/(?:assets|blog)[^"]+">.*?<\/a>/g,'')
 return `<div class="row" data-id="${id}"><a href="#work-${id}">
    <div class="venue"><i class="mini" aria-hidden="true"></i>${venue}${id==='siu3r'?'<small>Spotlight</small>':''}</div>
    <div><h3><b>${short}</b> · ${shown}</h3><p class="authors">${authors}</p></div>
    <i aria-hidden="true">→</i></a>${compact}</div>`
}).join('')
const details=data.map(({id,title,article})=>article.replace('id="work-'+id+'"','data-paper="'+id+'" hidden')
 .replace('<h3>', '<h3 tabindex="-1">')).join('')
const home=read('src/home.html').replace('{{window}}',inkBook.opening()).replace('{{profile}}',read('src/profile.html'))
 .replace('{{papers}}',details).replace('{{index}}',index)
 .replace('{{recent}}',listing(posts.slice(0,3)))
 .replace(/\{\{demo:(\w+)\}\}/g,(_,id)=>demo(id))
rmSync('dist',{force:true,recursive:true})
cpSync('assets','dist/assets',{recursive:true})
plates('dist/assets/stills')
for (const file of ['science.js','day.js','cat.js','museum.js','studio.js','nightlife.js']) cpSync('src/'+file,'dist/'+file)
writeFileSync('dist/styles.css',read('src/styles.css')+read('src/night.css')+read('src/layout.css')+read('src/beta.css')+read('src/front.css')+read('src/folio.css')+eveningPlate('dist/assets/stills'))
writeFileSync('dist/labs.js',read('src/ink.mjs').replace('export const','const')+'\n'+read('src/atlas.mjs').replace('export function','function')+'\n'+read('src/field.js')+'\n'+read('src/labs.js')+'\n'+read('src/illustrations.js'))
for (const face of ['dm-sans','source-serif-4']) {
  const dir = 'node_modules/@fontsource-variable/'+face
  cpSync(dir+'/LICENSE','dist/assets/'+face+'-LICENSE.txt')
  for (const style of face==='dm-sans'?['normal']:['normal','italic'])
    cpSync(`${dir}/files/${face}-latin-wght-${style}.woff2`,`dist/assets/${face}-${style}.woff2`)
}
function page(path,title,description,body){
  mkdirSync('dist/'+path,{recursive:true})
  writeFileSync('dist/'+path+'index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${description}">
<title>${path?title+' · Qi Xu':title}</title>
<link rel="icon" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<link rel="stylesheet" href="/styles.css">
<script defer src="/labs.js"></script>
${path?'':'<script defer src="/cat.js"></script><script defer src="/day.js"></script><script defer src="/museum.js"></script><script defer src="/science.js"></script>'}\n</head>
<body id="top" class="${path?'reading':'portfolio'}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap head">
<a class="brand" href="/#top" aria-label="Qi Xu home"><svg width="37" height="37" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 20 6 5 16 12Q20 11 24 12L34 5 35 21Q36 34 20 35 4 34 5 20Z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M14 20v4m12-4v4m-8 2 2 2 2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>Qi Xu</a>
<button class="menu" aria-expanded="false" aria-controls="sections">Menu</button>
<nav aria-label="Main" id="sections">
  <a href="/#news">News</a>
  <a href="/#research">Research</a>
  <a href="/#experience">Experience</a>
  <a href="/#education">Education</a>
  <a href="/#contact">Contact</a>
</nav>
<div class="resources">
  <a href="/#publications">Papers</a>
  <a href="/blog/">Writing</a>
  <a class="cv" href="/assets/qixu-cv.pdf">CV ↗</a>
</div>
</div></header>
<script>
document.documentElement.classList.add('js')
const menu=document.querySelector('.menu')
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  document.querySelector('#sections').classList.toggle('open',open)
}
const sections=document.querySelector('#sections')
menu.onclick=e=>{
  const open=menu.getAttribute('aria-expanded')!=='true'
  toggleMenu(open)
  if(open&&e.detail===0)sections.firstElementChild.focus()
}
sections.addEventListener('keydown',e=>{
  if(menu.getAttribute('aria-expanded')!=='true'||!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  const links=Array.from(sections.children)
  links[(links.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus()
})
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('#sections,.menu'))toggleMenu(false)})
</script>
<main id="main">${body}</main>
<footer>Qi Xu · 徐淇 <a href="#top">Back to top ↑</a></footer></body></html>`)
}
page('','Qi Xu · Westlake University',home.match(/<p class="bio">(.*?)<\/p>/)[1],home)
page('blog/','Writing','Research notes by Qi Xu.',`<section class="archive"><h1>Writing</h1>${listing(posts)}</section>`)
for (const post of posts) page(post.path,post.title,post.summary,`<article class="post">
  <a href="/blog/">← Writing</a> &nbsp; / &nbsp; <time>${post.date}</time>
  <h1>${post.title}</h1><p class="lead">${post.summary}</p>${post.body}
  <hr><a href="/#publications">Explore the research →</a></article>`)
console.log('Built homepage, writing index and '+posts.length+' article(s).')

// Branch publishing serves checked-in static files. Never clear the repository root.
if (process.argv.includes('--pages')) {
  for (const file of readdirSync('dist')) {
    if (file !== 'assets') cpSync('dist/'+file,file,{recursive:true})
  }
  for(const plate of ['window.svg','desk.svg','desk-day.svg','evening.svg']){
    cpSync('dist/assets/stills/'+plate,'assets/stills/'+plate)
  }
  // The other assets already live at their published paths.
  for (const file of readdirSync('dist/assets')) {
    if (/^(dm-sans|source-serif-4)-(LICENSE\.txt|\w+\.woff2)$/.test(file)) {
      cpSync('dist/assets/'+file,'assets/'+file)
    }
  }
}
