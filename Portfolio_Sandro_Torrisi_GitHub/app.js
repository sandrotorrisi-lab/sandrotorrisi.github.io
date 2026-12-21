const projects=[
{title:'Waterfront della Playa',place:'Viale Kennedy, Playa di Catania',color:'#f1cab3',key:'G',cat:1,titles:['01 · Inquadramento','02 · Masterplan','03 · Waterfront','04a · Coastal Gateway Building','04b · Piante e terrazza'],course:'Architettura e Composizione architettonica III',text:'Da viale Kennedy alla spiaggia, il progetto collega la fermata dell’autobus, il sottopassaggio e la pista ciclopedonale. La gradonata si affaccia sul mare. Una copertura continua riunisce gli spazi di ristoro e i servizi del Coastal Gateway Building.'},
{title:'Residenze in via Archimede',place:'Via Archimede, Catania',color:'#c4dbcf',key:'T',cat:2,titles:['01 · Inquadramento urbano','02 · Pianta del lotto','03 · Sezione di copertura','04 · Attacco a terra'],course:'Ergotecnica Edile e Laboratorio',text:'Il progetto, sviluppato nel corso di Ergotecnica Edile e Laboratorio, prevede spazi commerciali al piano terra e otto appartamenti ai tre piani superiori. Il lavoro ha incluso la verifica dei Criteri Ambientali Minimi (CAM) e delle prestazioni energetiche previste dal decreto «Requisiti minimi». Il computo metrico, il cronoprogramma e gli altri elaborati tecnico-economici hanno permesso di valutare i costi e pianificare le fasi di cantiere.'},
{title:'Riqualificazione INA-Casa a Nesima',place:'Nesima Superiore, Catania',color:'#ead9b9',key:'N',cat:2,titles:['3.1 · Coperture','3.2 · Piano rialzato e sezione','3.3 · Piano tipo e terzo piano','3.4 · Prospetti sud e nord','3.5 · Prospetti est e ovest','4.1 · Sistema tecnologico, prospetti','4.2 · Sezione e prestazioni termiche','5 · Criticità e potenzialità','6 · Metaprogetto','7.1 · Rifunzionalizzazione','7.2 · Copertura e manutenzione','8.1 · Nuovo involucro, sud e nord','8.2 · Nuovo involucro, est e ovest','9.1 · Dettagli della pergola','9.2 · Dettagli del verde verticale'],course:'Recupero e Conservazione degli Edifici',text:'Come riqualificare un edificio INA-Casa a Nesima Superiore? Il progetto parte dal rilievo delle facciate e dalle prestazioni termiche dell’involucro. Le tavole affiancano alla nuova distribuzione degli spazi le soluzioni per la copertura e il verde verticale.'}]
const cats=['Tutti','Composizione','Architettura','Restauro','Sostenibilità','Rilievo','Strutture']
const colors=['#242422','#d4976e','#78a397','#c6a066','#809b74','#769bb3','#ac8983']
const more=[
['V',1,'Visitor Center di piazza Currò','Piazza Currò, Catania','#e3c9b3','Un percorso ipogeo ripercorre la colata del 1669 e collega il centro storico alla Villa Pacini, passando sotto gli Archi della Marina.','Contesto e concept|Piante e sezioni|Percorso e materiali|Plastico di studio'],
['M',1,'Mono no Aware','Gravina di Catania','#b8cbd8','Pannelli curvi in legno e vetro scorrono intorno agli ambienti circolari della casa. La luce e i riflessi dell’acqua cambiano il confine tra stanze e giardino.','Idea e maquette|Pianta e dettagli|Giardino e copertura'],
['A',1,'Accordi di speranza','Baghere, Senegal','#e8bfaa','Un centro per il contrasto alla malnutrizione infantile. Pareti in terra e strumenti musicali accompagnano i bambini dagli spazi di cura al giardino.','Centro e strumenti musicali|Giardino e giochi'],
['C',3,'Villa Cutore Recupero','Catania, Italia','#e8d7ba','Villa Cutore Recupero sorge lungo viale Regina Margherita, a Catania, a pochi passi dal Giardino Bellini. Nel 1897, mentre la città si espandeva verso nord, Angelina Recupero affidò all’architetto Santi Bandieramonte il progetto della residenza. La facciata di gusto classico si affaccia sul viale, mentre sul retro le due ali della villa delimitano una corte. Il progetto di restauro parte dal rilievo della villa e dallo studio delle sue trasformazioni per preservare il suo interesse storico ed artistico, con particolare attenzione ai caratteri architettonici della dimora e al rapporto tra gli ambienti interni e la corte.'],
['B',5,'Teatro Massimo Bellini','Catania, Italia','#c2d6e1','Il modello del teatro attuale e la ricostruzione del progetto di Scala mostrano come cambiano il profilo della copertura e il rapporto tra l’ingresso e la piazza.','Confronto tra i due modelli'],
['H',5,'Antica Messene','Messene, Grecia','#bed4d5','Dal frammento di trabeazione alla cavea dell’Ekklesiasterion. Il workshop CHeriDDOC ha permesso di confrontare le nuvole di punti ottenute con fotogrammetria e laser scanner.'],
['U',4,'Il villaggio di Antonio','Kuffu, Uganda','#c5d5ad','A Kuffu, la sfida è mantenere freschi gli ambienti con pochissime risorse. Il progetto bioclimatico sfrutta l’inerzia termica della terra cruda per rallentare il passaggio del calore attraverso le pareti. Le aperture su fronti opposti seguono i venti prevalenti, mentre una fila di blocchi forati sotto il tetto permette all’aria calda di uscire. Le simulazioni confrontano il comfort delle diverse soluzioni costruttive.'],
['F',3,'La cattedrale dei dirigibili','Augusta, Italia','#d5b9a2','Un racconto audiovisivo sull’hangar di Augusta. I disegni ricostruttivi e le riprese della navata seguono il portale, le nervature in cemento armato e il passaggio della luce.'],
['S',4,'Palazzo delle Scienze','Corso Italia, Catania','#cfdbc1','L’analisi della radiazione solare con Ladybug e Honeybee guida la scelta delle superfici per i pannelli fotovoltaici. Progetto vincitore della masterclass SEBEC 2026.','Analisi energetica e retrofit'],
['D',6,'Strutture in acciaio e calcestruzzo armato','Catania, Italia','#dfc8c0','Il primo lavoro studia la trave reticolare in acciaio che sostiene la copertura di un capannone industriale, con particolare attenzione ai nodi e agli appoggi sui pilastri. Il secondo approfondisce la carpenteria e i dettagli di un edificio residenziale in calcestruzzo armato.','Capannone in acciaio|Nodi e trave reticolare|Pilastri|Solaio|Carpenteria|Trave'],
['P',6,'Consolidamento di muratura in pietra lavica','Catania, Italia','#badad1','La muratura in conci sbozzati di pietra lavica presentava un fuori piombo. Per metterla in sicurezza sono stati realizzati cordoli in calcestruzzo armato, ammorsati alla parete mediante barre d’acciaio. Le tavole illustrano la disposizione dei cordoli, i dettagli degli ancoraggi e la nuova copertura in legno.','Prospetto ovest|Prospetto nord|Piano quarto|Copertura esistente|Nuova copertura|Dettagli esecutivi'],
['Q',5,'Rilievo del parapetto fuori piombo','Catania, Italia','#badad1','Lo studio riguarda il parapetto della terrazza di copertura. L’analisi della nuvola di punti in CloudCompare ha permesso di misurare gli scostamenti del parapetto rispetto ai piani verticali di riferimento. Le mappe cromatiche mostrano come varia il fuori piombo sui lati nord e ovest della terrazza.','Terrazza|Rilievo fotografico|Scostamenti dei parapetti in calcestruzzo|Zoccolo e colonna centrale|Scostamenti del corrimano|Dettagli degli angoli|Prospetti nord e ovest|Scostamenti sul lato nord|Lato nord · seconda scala cromatica|Scostamenti sul lato ovest|Lato ovest · seconda scala cromatica'],
['R',1,'Radici','Architettura da indossare','#d4d7ac','Fibre vegetali, foglie e intrecci costruiscono un riparo intorno al corpo. Il cartamodello mostra come la forma si sviluppa dal germoglio fino all’intreccio finale.','Cartamodello e intreccio'],
['L',1,'Luogo dell’invisibile','Monte Vetore, Belpasso','#d4cfe0','Sul Monte Vetore il percorso si avvolge a spirale fino a uno spazio aperto al cielo. Una sottile pellicola trasparente riveste il telaio stampato in 3D. Entrambi sono in PVA, solubile in acqua. Con la prima pioggia l’involucro e il telaio si dissolvono, lasciando a vista la pedana in frassino.','Concept e viste']
]
for(const [key,cat,title,place,color,text,labels] of more)projects.push({key,cat,title,place,color,text,titles:labels?.split('|')||sizes[key].map((_,i)=>key==='C'?['Contesto urbano','Storia della villa','Rilievo fotografico','Dettagli fotografici','Analisi tipologica','Piante','Piano terra','Piano superiore','Coperture','Facciata principale','Prospetti','Rilievo delle facciate','Sezione longitudinale','Sezione trasversale','Assonometria','Dettagli costruttivi','Degrado delle superfici','Mappatura del degrado','Prospetto nord','Androne','Mappatura dell’umidità','Quadro fessurativo','Degrado, umidità e dissesti','Consolidamento delle fondazioni','Umidità di risalita e infiltrazioni','Restauro della pietra e degli intonaci'][i]:key==='H'?(i===0?'Planimetria':i<12?'Trabeazione':i<20?'Fotogrammetria':i<27?'Laser scanner':'Confronto dei rilievi'):'Elaborato di progetto')})
const village=projects.find(p=>p.key==='U')
village.sheets=[
 [13,'Masterplan del villaggio'],
 [14,'Clima, materiali e ventilazione'],
 [15,'Unità abitativa tipo'],
 [16,'Casa tipo · copertura'],
 [17,'Casa tipo · prospetti sud, est e ovest'],
 [0,'Casa tipo · prospetto nord, pianta e sezioni'],
 [1,'Parete, fondazione e copertura'],
 [2,'Spazi comuni · planimetria'],
 [3,'Pianta delle coperture'],
 [4,'Struttura delle coperture'],
 [5,'Prospetti est e sud'],
 [6,'Prospetti nord e ovest'],
 [7,'Sezioni degli spazi comuni'],
 [8,'Centro polifunzionale · sezione'],
 [9,'Residenze degli insegnanti'],
 [10,'Residenze · coperture'],
 [11,'Residenze · prospetti'],
 [12,'Residenze · sezioni']
]
village.titles=village.sheets.map(([,title])=>title)
function assetIndex(p,i){return p.sheets?.[i]?.[0]??i}
function sheetName(p,i){return p.key+assetIndex(p,i)}
projects.find(p=>p.key==='F').titles=[]
function cover(p){return p.key+'-model.jpg'}
const num=n=>String(n).padStart(2,'0')
const aton='https://aton.ispc.cnr.it/s/diva_unict/20251014-03t38w9nl'
let category=0
const $=s=>document.querySelector(s), grid=$('#grid'),detail=$('#detail'),viewer=$('#viewer'),stage=$('#stage'),board=$('#board')
// Adapt the studio backdrop to the category while keeping the model and shadows.
const backdrop={A:[215,170,159],B:[187,208,225],C:[248,220,180],D:[221,170,169],F:[203,169,154],G:[249,194,171],H:[188,209,208],L:[207,187,209],M:[184,210,233],N:[232,209,191],P:[183,195,175],Q:[191,200,179],R:[192,194,163],S:[248,219,175],T:[206,221,211],U:[202,205,184],V:[240,204,192]}
// Limit the backdrop tint to the original studio background. Keep the plaster
// neutral even where warm shadows share the background's hue.
const silhouettes={
 A:'114,151 48,131 267,101 585,149 569,162 569,211 586,214 586,222 369,340 13,304 13,289 46,268 195,241 195,227 114,228',
 F:'61,341 61,334 85,320 98,291 126,123 125,83 150,81 212,62 260,58 297,66 434,47 448,49 465,57 494,78 518,235 530,236 530,242 392,375',
 N:'49,344 49,334 85,306 85,143 90,137 90,123 110,105 157,105 157,87 168,81 271,81 274,72 480,72 488,73 486,301 525,302 525,311 505,344',
 S:'50,220 72,216 72,109 67,100 117,85 379,33 528,143 522,151 519,253 551,280 185,371 50,228',
 P:'26,333 37,332 45,190 44,177 244,169 243,116 369,54 491,109 545,107 557,112 546,126 549,310 564,315 564,320 47,351'
}
$('#tones').innerHTML=projects.map(p=>{
 const rgb=colors[p.cat].slice(1).match(/../g).map(h=>parseInt(h,16))
 p.color='rgb('+rgb.map(v=>Math.round(v*.44+255*.56)).join(',')+')'
 const bg=backdrop[p.key],hi=bg.indexOf(Math.max(...bg)),lo=bg.indexOf(Math.min(...bg))
 const range=bg[hi]-bg[lo]
 const low=range*(hi===0 ? .66 : .36),span=range*.28
 const mask=bg.map((_,i)=>((i===hi)-(i===lo))*255/span)
 const matrix=rgb.map((v,i)=>[0,1,2].map(j=>+(i===j)).concat(0,(v*.62+255*.38-bg[i])/255).join(' ')).join(' ')
 const outline=silhouettes[p.key]
 const shape=outline?encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="none"><polygon points="${outline}"/></svg>`):''
 return `<filter id="tone-${p.key}" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
 <feColorMatrix in="SourceGraphic" type="saturate" values="0"/>
 <feComponentTransfer result="white"><feFuncR type="gamma" amplitude="1" exponent=".82" offset="0"/><feFuncG type="gamma" amplitude="1" exponent=".82" offset="0"/><feFuncB type="gamma" amplitude="1" exponent=".82" offset="0"/></feComponentTransfer>
 <feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 ${mask.join(' ')} 0 ${-low/span}" result="chroma"/>
 ${outline?`<feImage href="data:image/svg+xml,${shape}" preserveAspectRatio="none" result="protected"/><feComposite in="chroma" in2="protected" operator="out" result="mask"/>`:''}
 <feColorMatrix in="SourceGraphic" values="${matrix} 0 0 0 1 0" result="base"/>
 <feComposite in="base" in2="${outline?'mask':'chroma'}" operator="in" result="tinted"/><feComposite in="tinted" in2="white" operator="over"/></filter>`
}).join('')
let current,idx,origin
function activate(sel,i){document.querySelectorAll(sel).forEach((el,k)=>{el.classList.toggle('active',i===k);el.setAttribute('aria-pressed',i===k)})}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function filter(i){
 category=i;activate('.filter',i)
 grid.innerHTML=projects.map((p,j)=>i&&p.cat!==i?'':`<button class="project" onclick="openProject(${j},this)"><div class="cover" style="--bg:${p.color}"><img alt="" src="${cover(p)}" style="filter:url(#tone-${p.key})" loading="${j<6?'eager':'lazy'}"></div><div><div class="caption" style="--accent:${colors[p.cat]}"><h2>${p.title}</h2><small>${cats[p.cat]}</small></div><div class="meta">${p.place}</div></div></button>`).join('')

}
function layout(i){grid.classList.toggle('list',i===1);activate('.views button',i)}
$('.filters').innerHTML=cats.map((c,i)=>`<button class="filter" style="--dot:${colors[i]}" onclick="filter(${i})">${c}</button>`).join('')
filter(0);layout(0)
let closing=false
function sectionHeader(title){
 const active=name=>title===name?'aria-current="page"':''
 return `<header><div class="brand">Sandro Torrisi</div><nav><button onclick="dismiss()">Progetti</button><button ${active('Profilo')} onclick="info(0)">Profilo</button><button ${active('Contatti')} onclick="info(1)">Contatti ↗</button></nav></header>`
}
function show(label,title,body,color,el,project=false,j=0){
 if(closing)return
 origin=el?.querySelector('.cover')
 detail.classList.toggle('exhibit',project)
 detail.style.backgroundColor=color
 detail.innerHTML=project?`<div class="row top"><span>${label}</span><button aria-label="Chiudi" class="close" onclick="dismiss()">×</button></div>${body}`:sectionHeader(title)+`<div class="inner"><h1 id="heading">${title}</h1>${body}</div>`
 if(!detail.open)detail.showModal()
 detail.scrollTop=0
 if(project&&detail.querySelector)bindRibbon(j)
 motion(false)
}
function motion(reverse){
 if(reduced()||!detail.animate)return
 const hero=activeGroup?.querySelector('.hero')
 const duration=reverse?480:740
 const options={duration,easing:reverse?'cubic-bezier(.72,0,.8,.45)':'cubic-bezier(.19,.8,.21,1)',direction:reverse?'reverse':'normal',fill:'both'}
 for(const a of detail.getAnimations({subtree:true}))a.cancel()
 if(!hero)return detail.querySelector('.inner').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{...options,duration:280})
 const from=origin?.getBoundingClientRect(),to=hero.getBoundingClientRect()
 const visible=from&&from.bottom>0&&from.top<innerHeight&&to.right>0&&to.left<innerWidth
 const start=visible?`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`:'translateY(22px) scale(.93)'
 if(reverse&&!visible)return detail.animate([{opacity:0},{opacity:1}],options)
 for(const node of detail.querySelectorAll('.top,.ribbon-controls,article .project-copy,article .sheet')){
  const rect=node.getBoundingClientRect()
  if(rect.right<0||rect.left>innerWidth)continue
  const shift=node.matches('.sheet,.project-copy')?'translateX(55px)':'translateY(12px)'
  node.animate([{opacity:0,transform:shift},{opacity:1,transform:'none'}],{...options,duration:reverse?220:430,delay:reverse?0:220})
 }
 return hero.animate([{transform:start,opacity:visible?1:0},{transform:'none',opacity:1}],options)
}
async function dismiss(){
 if(closing)return
 closing=true
 try{await motion(true)?.finished}finally{
  detail.close();detail.innerHTML='';activeGroup=null;ribbon=null;groups=[];panels=[]
  detail.getAnimations?.().forEach(a=>a.cancel())
  closing=false
 }
}
detail.oncancel=e=>{e.preventDefault();dismiss()}
function projectPanels(p){
 const j=projects.indexOf(p),n=p.titles.length
 const media=p.key==='F'?'<video class="hero" aria-label="La cattedrale dei dirigibili" controls playsinline preload="none" poster="film.jpg" src="film.mp4"></video>':`<img class="hero" draggable="false" loading="${p===current?'eager':'lazy'}" src="${cover(p)}" alt="Plastico di ${p.title}" style="filter:url(#tone-${p.key})">`
 const link=p.key==='T'?`<div class="documents">
 <a download href="Relazione-CAM-Requisiti-minimi.pdf"><span>Relazione CAM e requisiti minimi<small>PDF · 82 pagine · 17 MB</small></span><b aria-hidden="true">↓</b></a>
 <a download href="Computo-metrico.pdf"><span>Computo metrico<small>PDF · 13 pagine · 244 kB</small></span><b aria-hidden="true">↓</b></a>
 </div>`:p.key==='H'?'<div class="actions"><a href="Antica-Messene.pdf" download>Scarica le slide <span aria-hidden="true">↓</span></a></div><small style="margin-top:8px;text-align:center">PDF · 28 pagine · 8,6 MB</small>':p.key==='B'?`<a class="aton" target="_blank" rel="noopener" href="${aton}"><img src="qr.png" alt="Codice QR dei due modelli">Esplora i due modelli su ATON ↗</a>`:''
 return `<article data-project="${j}" aria-label="${p.title}">
 <div class="project-intro"><div class="display">${media}</div>
 <section class="project-copy"><small>${cats[p.cat]} · ${p.place}</small><h2>${p.title}</h2><p>${p.text}</p>
 <small>${['P','Q'].includes(p.key)?'Esperienza professionale':p.key==='H'?'Workshop internazionale':'Progetto accademico'}</small>${link}</section></div>
 ${p.key==='H'?'':p.titles.map((t,i)=>`<button class="sheet" style="--ratio:${sizes[p.key][assetIndex(p,i)]}" onclick="openSheet(${j},${i})"><img draggable="false" loading="lazy" decoding="async" src="${sheetName(p,i)}.jpg" alt=""><span>${'GTN'.includes(p.key)?'':num(i+1)+' · '}${t} ↗</span></button>`).join('')}</article>`
}
let ribbonWidth=0,ribbon,groups=[],panels=[],activeGroup
function seek(x,instant=false){
 if(instant||reduced())ribbon.scrollLeft=x
 else ribbon.scrollTo({left:x,behavior:'smooth'})
}
function stepPanel(d){
 const x=ribbon.scrollLeft
 const stops=matchMedia('(max-width:750px) and (orientation:portrait)').matches?Array.from(ribbon.querySelectorAll('article,.sheet')):panels
 const next=d>0?stops.find(e=>e.offsetLeft>x+5):stops.slice().reverse().find(e=>e.offsetLeft<x-5)
 seek(next?.offsetLeft??(d>0?ribbon.scrollWidth:0))
}
function stepProject(d){
 const group=groups[groups.indexOf(activeGroup)+d]
 if(!group)return
 seek(group.offsetLeft,true)
 updateRibbon()
 group.querySelector('.project-copy').scrollTop=0
 if(!reduced())ribbon.animate([{opacity:.42,transform:'translateX('+d*20+'px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'})
}
function updateRibbon(){
 const x=ribbon.scrollLeft
 const group=groups.filter(g=>g.offsetLeft<=x+ribbon.clientWidth*.3).pop()||groups[0]
 if(activeGroup!==group){
  activeGroup?.querySelector('video')?.pause()
  activeGroup=group
  const p=projects[+group.dataset.project]
  $('#heading').textContent=p.title
  $('#projectCount').textContent=num(groups.indexOf(group)+1)+' / '+num(groups.length)
  $('#backProject').disabled=group===groups[0]
  $('#forwardProject').disabled=group===groups[groups.length-1]
  detail.style.backgroundColor=p.color
  origin=grid.children[groups.indexOf(group)]?.querySelector('.cover')
 }
 $('#backPanel').disabled=x<=1
 $('#forwardPanel').disabled=x+ribbon.clientWidth>=ribbon.scrollWidth-1
}
function bindRibbon(j){
 ribbon=detail.querySelector('.showcase')
 groups=Array.from(ribbon.querySelectorAll('article'))
 panels=Array.from(ribbon.querySelectorAll('.display,.project-copy,.sheet'))
 activeGroup=null
 seek(groups.find(g=>+g.dataset.project===j).offsetLeft,true)
 updateRibbon()
 ribbon.onscroll=updateRibbon
 ribbonWidth=ribbon.clientWidth
 ribbon.onkeydown=e=>{
  if(e.target.closest('video'))return
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();stepPanel(e.key==='ArrowRight'?1:-1)}
 }
 ribbon.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return
  const copy=e.target.closest('.project-copy')
  if(copy&&(e.deltaY>0?copy.scrollTop+copy.clientHeight<copy.scrollHeight-1:copy.scrollTop>0))return
  e.preventDefault()
  ribbon.scrollLeft+=e.deltaY*(e.deltaMode===1?22:1)
 },{passive:false})
 let drag,blocked=false
 ribbon.onpointerdown=e=>{
  blocked=false
  if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('a,video'))drag=[e.clientX,ribbon.scrollLeft]
 }
 ribbon.onpointermove=e=>{
  if(!drag||!e.buttons)return
  const dx=e.clientX-drag[0]
  if(!blocked&&Math.abs(dx)<5)return
  if(!blocked){blocked=true;ribbon.setPointerCapture(e.pointerId);ribbon.classList.add('dragging')}
  ribbon.scrollLeft=drag[1]-dx
 }
 ribbon.onpointerup=ribbon.onpointercancel=ribbon.onlostpointercapture=()=>{
  drag=null;ribbon.classList.remove('dragging')
 }
 ribbon.addEventListener('click',e=>{if(blocked&&e.detail){e.preventDefault();e.stopPropagation()}},true)
}
function openSheet(j,i){current=projects[j];view(i)}
function openProject(j,el){
 if(closing)return
 const p=current=projects[j],choices=projects.filter(q=>!category||category===q.cat)
 const controls=`<div class="ribbon-controls">
 <div class="project-jump"><button id="backProject" aria-label="Progetto precedente" onclick="stepProject(-1)">← <span>Progetto </span>precedente</button><span id="projectCount"></span><button id="forwardProject" aria-label="Progetto successivo" onclick="stepProject(1)"><span>Progetto </span>successivo →</button></div>
 <div><button id="backPanel" aria-label="Elemento precedente" onclick="stepPanel(-1)">←</button><span>Sfoglia</span><button id="forwardPanel" aria-label="Elemento successivo" onclick="stepPanel(1)">→</button></div></div>`
 show('<span id="heading">'+p.title+'</span>',p.title,`<div class="showcase" tabindex="0" role="region" aria-label="Progetti e tavole">${choices.map(projectPanels).join('')}</div>${controls}`,p.color,el,true,j)
}
function info(c){
 if(closing)return
 const contacts=`<div class="channels">
 <a href="mailto:sandro.torrisi_99@hotmail.it"><span>Email</span><strong>sandro.torrisi_99@hotmail.it</strong><i aria-hidden="true">↗</i></a>
 <a href="https://www.linkedin.com/in/st10061999/" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="3"/><g fill="white"><circle cx="5.6" cy="5.6" r="2"/><path d="M4 9h3.2v11H4zM10 9h3.1v1.5c2-3 7-2.5 7 3V20h-3.3v-6c0-3.1-3.5-3-3.5.2V20H10Z"/></g></svg>LinkedIn</span><strong>Sandro Torrisi</strong><i aria-hidden="true">↗</i></a></div>`
 const profile=`<section class="bio">
 <div class="portrait"><img src="sandro-torrisi.webp" width="2000" height="1427" alt="Sandro Torrisi"></div>
 <div><p>Sono Sandro Torrisi, laureando in Ingegneria Edile-Architettura presso l’Università degli Studi di Catania. Il mio percorso si fonda sull’integrazione tra preparazione tecnica e visione architettonica, con una particolare attenzione a come le scelte strutturali e i materiali danno forma agli spazi che abitiamo.</p>
 <p>Rivolgo uno specifico interesse al recupero del patrimonio edilizio esistente: attraverso attività accurate di rilievo e modellazione digitale, analizzo le logiche costruttive originarie e le trasformazioni avvenute nel tempo per guidare interventi coerenti e consapevoli.</p>
 <p>L’esperienza maturata tra studio e cantiere mi consente di affrontare la progettazione con un approccio pragmatico e orientato alla realizzabilità. Fin dalle prime fasi di disegno valuto con rigore i dettagli costruttivi, l’efficienza delle lavorazioni e il loro impatto economico, ritenendo il confronto diretto e costante con chi esegue l’opera una componente essenziale per garantire la qualità finale dell’intervento.</p></div></section>
 <div class="actions"><a download href="Sandro-Torrisi-CV.pdf?v=d64e7f4ed5">Scarica il curriculum <span aria-hidden="true">↓</span></a><a href="https://go.fliplink.me/view/DB4E57A7-C59D-4871-9647-7EF0C953AA0B" target="_blank" rel="noopener">Visualizza il portfolio <span aria-hidden="true">↗</span></a></div>`
 show('Sandro Torrisi',c?'Contatti':'Profilo',c?contacts:profile,'#f8f6f1')
}

let scale=1,x=0,y=0,w,h,points=new Map()
function render(){
 const a=Math.max(0,(w*scale-stage.clientWidth)/2),b=Math.max(0,(h*scale-stage.clientHeight)/2)
 x=Math.min(a,Math.max(-a,x));y=Math.min(b,Math.max(-b,y))
 board.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) scale(${scale})`
}
function resetZoom(){
 let ratio=sizes[current.key][assetIndex(current,idx)]
 w=Math.min(stage.clientWidth,stage.clientHeight*ratio);h=w/ratio
 board.style.width=w+'px';board.style.height=h+'px';scale=1;x=y=0;render()
}
function zoom(f,u=0,v=0){
 const s=Math.min(24,Math.max(1,scale*f))
 x=u+(x-u)*s/scale;y=v+(y-v)*s/scale;scale=s;render()
}
function view(i,d=0){
 const sheet=groups.find(g=>+g.dataset.project===projects.indexOf(current))?.querySelectorAll('.sheet')[i]
 if(sheet&&d)seek(sheet.offsetLeft-24,true)
 idx=i
 points.clear();if(!viewer.open)viewer.showModal();document.querySelectorAll('[onclick^=turn]').forEach(b=>b.hidden=current.titles.length===1)
 resetZoom()
 const name=sheetName(current,i)
 board.alt=$('#label').textContent=current.titles[i]
 $('#counter').textContent=(i+1)+' / '+current.titles.length
 $('#pdf').hidden=current.key!=='N'
 $('#pdf').href=name+'.pdf'
 if(!reduced()) stage.animate?.([{opacity:.25,transform:d?'translateX('+d*55+'px)':'scale(.965)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
 board.src=name+'s.jpg'
 const hi=new Image();hi.onload=()=>{if(sheetName(current,idx)===name)board.src=hi.src};hi.src=name+'.jpg'
}
function turn(d){let n=current.titles.length;view((idx+n+d)%n,d)}
viewer.onclose=()=>{points.clear();if(document.fullscreenElement)document.exitFullscreen()}
if(!document.fullscreenEnabled)$('#full').hidden=true
onresize=()=>{
 if(viewer.open)resetZoom()
 if(!ribbon||!activeGroup||ribbonWidth===ribbon.clientWidth)return
 ribbonWidth=ribbon.clientWidth
 const sheet=viewer.open&&activeGroup.querySelectorAll('.sheet')[idx]
 seek(sheet?sheet.offsetLeft-24:activeGroup.offsetLeft,true)
 updateRibbon()
}
viewer.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);if(e.key==='+')zoom(1.5);if(e.key==='-')zoom(.67)}
function pos(e){const r=stage.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
stage.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...pos(e))}
stage.ondblclick=e=>zoom(scale>1?.01:3,...pos(e))
let swipeStart
stage.onpointerdown=e=>{
 swipeStart=points.size===0&&scale===1?[e.clientX,e.clientY]:null
 stage.setPointerCapture(e.pointerId);points.set(e.pointerId,pos(e))}
stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=e=>{
 points.delete(e.pointerId)
 if(swipeStart&&e.type==='pointerup'&&scale===1&&current.titles.length>1){
  const dx=e.clientX-swipeStart[0],dy=e.clientY-swipeStart[1]
  if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.6))turn(dx<0?1:-1)
 }
 swipeStart=null
}
stage.onpointermove=e=>{
 const id=e.pointerId;if(!points.has(id))return
 const [a,b]=points.get(id),[u,v]=pos(e);points.set(id,[u,v])
 if(points.size===1){x+=u-a;y+=v-b;render()}
 else {const [m,n]=[...points].find(([k])=>k!==id)[1];zoom(Math.hypot(u-m,v-n)/Math.max(1,Math.hypot(a-m,b-n)),m,n)}
}
