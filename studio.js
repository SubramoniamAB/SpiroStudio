const collections=['Botanical','Geometric','Lace','Optical','Orbits','Windows']
const outlines=[...shape.options].map(o=>o.text)
const library=[]
function recipe(n,turns,offset,color,outline='Circle'){
 while(gcd(n,turns)!==1)turns--
 const unit=Math.floor(144/n)
 return {...layer(0),R:n*unit,r:turns*unit,d:offset,tone:color,shape:outline,name:'Base'}
}
const repeats=[8,11,6,13,5,9,16,7,12,19,10,15,17,22,14,23,18,25,20,29,21,27,24,31]
function addCollection(group,build){
 family.add(new Option(group))
 for(const n of repeats){
  for(let version=0;version<8;version++){
   const list=build(n,version)
   library.push({group,name:group+' · '+n+' repeats · '+(version+1),list})
   for(let j=1;j<outlines.length;j++){
    const outline=outlines[j]
    library.push({group,name:group+' · '+n+' repeats · '+(version+1)+' · '+outline,
      list:list.map(l=>({...l,shape:outline}))})
   }
  }
 }
}
collections.forEach((group,j)=>{
 addCollection(group,(n,v)=>{
  const base=recipe(n,Math.ceil(n*[.34,.22,.46,.74,.39,.3][j]),[104,132,78,94,126,110][j]-v*9,palette[(n+j+v)%6])
  base.mode=+(j===4)
  const list=[base]
  if(j===2||j===5||v%2)list.push({...base,name:'Filigree',size:88-v*4,angle:180/n,tone:palette[(n+j+v+2)%6],width:.8})
  return list
 })
})
for(const name of ['Rose curve','Lissajous','Harmonic','Butterfly','Star weave','Ripple']){
 addCollection(name,(n,v)=>{
  let l=recipe(n,Math.ceil(n*(.15+v*.08)),32+v*16,palette[(v+n)%6])
  l.machine=name
  return [l]
 })
}
function tile(name,list){
 const button=document.createElement('button')
 button.innerHTML='<svg viewBox="-110 -110 220 220">'+list.map(l=>`<path d="${path(l)}" stroke="${l.tone}" stroke-width="${l.width}" fill="none"/>`).join('')+'</svg>'
 button.append(name)
 button.onclick=()=>{
  if(routes.children[1].classList.contains('active'))return loadChoice(name,list)
  pendingChoice={name,list}
  recipeName.textContent=name
  assistance.showModal()
 }
 tiles.append(button)
}
// Show different families on the first page, then progressively reveal variations.
const featured=Array.from({length:24},(_,i)=>library[(i%12)*960+((i*7)%24)*40+((i+2)%8)*5+(i%5)])
const showcase=[...featured,...library.filter(item=>!featured.includes(item))]
function populate(){
 let results=showcase.filter(t=>(!family.selectedIndex||t.group===family.value)&&t.name.toLowerCase().includes(query.value.toLowerCase()))
 number.textContent=results.length.toLocaleString()+' templates'
 tiles.replaceChildren()
 let count=0
 function page(){
  results.slice(count,count+24).forEach(t=>tile(t.name,t.list))
  count+=24;more.replaceChildren()
  if(count<results.length){
   let button=document.createElement('button');button.textContent='Load more';button.onclick=page;more.append(button)
  }
 }
 page()
}
function route(i){
 full()
 if(!hub.open)hub.showModal()
 hub.scrollTop=0
 Array.from(routes.children).forEach((b,j)=>b.classList.toggle('active',i===j))
 filters.hidden=i!==0;inspire.hidden=i!==2
 tiles.replaceChildren();more.replaceChildren()
 instruction.textContent=['Choose a template to edit a copy. Each design gets a local draft.','Choose a drawing mechanism. Adjust size, rotation, ink and gear settings in Designer.','Select a variation to edit its layers.'][i]
 if(i===0)populate()
 if(i===1)showMachines()
 if(i===2)variations()
}
let inks,variant=0
function chooseSource(){
 let [name,n,...colors]=recipes[category.value][subject.selectedIndex]
 inks=colors;petals.value=n;variant=0
 reference.style.display='none';photo.value=''
 hint.textContent='Suggested repeats and colours for '+subject.value+'. Change the count to explore another rhythm.'
 variations()
}
function variations(){
 const n=Math.min(32,Math.max(3,Math.round(+petals.value||8)))
 petals.value=n
 chips.replaceChildren()
 inks.forEach(color=>{
  let chip=document.createElement('input');chip.type='color';chip.value=color;chip.title='Adjust extracted colour'
  chip.onchange=()=>{inks[Array.from(chips.children).indexOf(chip)]=chip.value;variant--;variations()}
  chips.append(chip)
 })
 tiles.replaceChildren()
 ;['Open petals','Fine weave','Double bloom','Halo'].forEach((name,i)=>{
  let base=recipe(n,Math.ceil(n*[.22,.46,.33,.14][i]),[110,78,98,57][i]+variant%5*7,inks[0])
  let list=[base,{...base,name:'Centre',size:46,tone:inks[1],angle:180/n,d:125}]
  if(i===2)list.push({...base,name:'Crown',size:86,angle:180/n,tone:inks[2]})
  tile(name,list)
 })
 variant++
}
photo.onchange=async()=>{
 const file=photo.files[0]
 if(!file)return
 try{
  const bitmap=await createImageBitmap(file)
  if(photo.files[0]!==file){bitmap.close();return}
  const c=reference.getContext('2d'),side=Math.min(bitmap.width,bitmap.height)
  c.fillStyle='#070f20';c.fillRect(0,0,200,200)
  c.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,200,200)
  bitmap.close();reference.style.display='block'
  const pixels=c.getImageData(0,0,200,200).data,buckets=new Map()
  for(let i=0;i<pixels.length;i+=16){
   const rgb=Array.from(pixels.slice(i,i+3)),key=rgb.map(x=>x>>6).join()
   if(Math.max(...rgb)<65)continue
   let entry=buckets.get(key)||{color:'#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join(''),count:0}
   entry.count++;buckets.set(key,entry)
  }
  let extracted=[...buckets.values()].sort((a,b)=>b.count-a.count).map(v=>v.color)
  inks=[...extracted,...palette].slice(0,3)
  // Compare brightness around concentric circles at candidate repeat frequencies.
  let best=0,repeats=8
  for(let n=3;n<=32;n++){
   let score=0
   for(let radius=20;radius<=92;radius+=6){
    let x=0,y=0
    for(let i=0;i<360;i++){
     let t=i*Math.PI/180
     let k=4*(200*Math.round(100+radius*Math.sin(t))+Math.round(100+radius*Math.cos(t)))
     let light=(pixels[k]+pixels[k+1]+pixels[k+2])/3
     x+=light*Math.cos(n*t);y+=light*Math.sin(n*t)
    }
    score+=Math.hypot(x,y)/360
   }
   if(score>best){best=score;repeats=n}
  }
  petals.value=best>18?repeats:8
  hint.textContent='Local photo · '+(best>18?'Estimated '+repeats+' repeats.':'Weak symmetry. Starting with 8 repeats.')+' Adjust the count and swatches to suit the subject.'
  variant=0;variations()
 }catch{hint.textContent='Could not read this image. Try a PNG or JPEG.'}
}
const steps=[
 [shape,'Choose an outline','Try an oval for a pendant or a circle for a rosette.'],
 [document.getElementById('d'),'Shape the loops','Move the pen outward for wider loops. Try 110% if the lines look too tight.'],
 [tone,'Choose ink','Pick a colour that stands out against the paper.'],
 [document.getElementById('summary'),'Finish the design','Preview a second layer or keep your drawing. Save a copy to your gallery.']
]
let original,previewState
function snapshot(){return {stack:structuredClone(stack),index}}
function restoreState(state){stack=structuredClone(state.stack);index=state.index;sync()}
function closeCoach(){
 if(previewState)restoreState(previewState)
 previewState=null;coach.hidden=true
 document.querySelector('.focused')?.classList.remove('focused')
}
function finishStyle(style){
 if(!previewState)previewState=snapshot()
 restoreState(previewState)
 if(style==='Layered'){
  duplicate();current().size=72;current().tone='#ffcd69';tab(0)
 }else{
  current().width=style==='Bold'?3:.7
  current().opacity=style==='Bold'?100:75
 }
 sync();demo.textContent='Undo preview'
}
function walk(i){
 closeCoach();full();tab(0)
 if(i===0)original=snapshot()
 let [field,heading,description]=steps[i]
 field.classList.add('focused');field.scrollIntoView({block:'nearest'})
 coach.hidden=false
 coach.innerHTML=`<button style="float:right" onclick="closeCoach()">×</button><small>Step ${i+1} of 4</small><h3>${heading}</h3><p>${description}</p>
 <button id="demo">Show me</button> <button id="advance" class="gold">${i===3?'Save a copy':'Next'}</button>
 <p><button onclick="closeCoach();restoreState(original)">Restore starting design</button></p><small id="feedback"></small>`
 if(i===3){
  const choices=document.createElement('p')
  for(let style of ['Delicate','Bold','Layered']){
   const btn=document.createElement('button')
   btn.textContent=style;btn.onclick=()=>finishStyle(style);choices.append(btn)
  }
  coach.insertBefore(choices,demo)
 }
 demo.onclick=()=>{
  if(previewState){restoreState(previewState);previewState=null;demo.textContent='Show me';return}
  previewState=snapshot()
  if(i===0)current().shape='Oval'
  if(i===1)current().d=110
  if(i===2)current().tone='#ffcd69'
  if(i===3)finishStyle('Layered')
  sync();demo.textContent='Undo preview'
 }
 advance.onclick=()=>{
  previewState=null
  if(i<3)return walk(i+1)
  save();feedback.textContent=notice.textContent
  if(notice.textContent.startsWith('Saved')){advance.disabled=true;demo.hidden=true}
 }
}

const recipes={
 'Flowers & leaves':[['Sunflower',13,'#ffce44','#ff9933','#a5bb62'],['Lotus',8,'#ffabd8','#a6e99a','#fff0c4'],['Fern',21,'#81db98','#d9ef77','#59c6ac']],
 'Ice & minerals':[['Snowflake',6,'#d7faff','#73bcff','#9fafff'],['Quartz',3,'#d6cfff','#ffb6ea','#ffffff'],['Agate',9,'#f6b787','#e67a67','#ffe0ab']],
 'Ocean':[['Seashell',5,'#ffbd98','#ffd5bc','#fb8b89'],['Jellyfish',16,'#74feff','#987dfa','#fb91f3'],['Sea star',5,'#ff7671','#ffebac','#65cbd3']],
 'Architecture':[['Rose window',12,'#f990b2','#74dbfa','#ffdc75'],['Dome',24,'#efca74','#a9d7ff','#fffacf'],['Tile courtyard',4,'#88eaff','#3c9afb','#fce4a1']],
 'Textiles':[['Woven textile',8,'#ed6857','#e6ad65','#61dedb'],['Lace collar',18,'#fff4de','#e3c7f7','#ffc59f'],['Quilt',4,'#e47b94','#97dabd','#ffca6a']],
 'Space':[['Solar corona',32,'#ffb761','#ff7745','#fff695'],['Galaxy',7,'#af81ff','#6fcbff','#fff7db'],['Orbit',3,'#69ffe3','#ffbf69','#ef8cca']]
}
Object.assign(recipes,{
 'Birds & wings':[['Peacock',17,'#4bafce','#4adde1','#b4e057'],['Butterfly',4,'#e78aff','#ffac48','#fff9dc'],['Feather',9,'#8b99ee','#e9f4ff','#d6bf83']],
 'Fruit & seeds':[['Citrus',10,'#ffd347','#ffe9ad','#b3e771'],['Pine cone',13,'#cc8c55','#ffe594','#9bc98e'],['Kiwi',24,'#b1ef67','#fffaac','#64ce95']],
 'Music & sound':[['Speaker',12,'#f09dbe','#a292ff','#fff9fe'],['Vibrations',15,'#89acfe','#eafdff','#a68cff'],['Echo',7,'#ffe58a','#fe8296','#ffcca3']],
 'Light & glass':[['Prism',3,'#89feff','#ed91ff','#ffb837'],['Kaleidoscope',8,'#ff779e','#ffe65d','#3bdcc4'],['Lens',18,'#78b1ff','#a5ffe7','#f3faff']],
 'Everyday objects':[['Bicycle wheel',28,'#a6d1fa','#afe2d3','#ff9861'],['Fan',5,'#ff9d86','#ffe6cc','#e2baed'],['Clock',12,'#ffe279','#f7f3da','#8ba1f6']],
 'Celebrations':[['Fireworks',21,'#f76877','#ffde54','#9bebfb'],['Paper lantern',8,'#ff685a','#ffb633','#ffdf97'],['Ribbon bow',4,'#e295ff','#efc4fb','#87e5f6']]
})
for(let group of Object.keys(recipes))category.add(new Option(group))
function filterSubjects(){
 subject.replaceChildren()
 for(let [name] of recipes[category.value])subject.add(new Option(name))
 chooseSource()
}
filterSubjects()

async function recordDrawing(){
 if(gifBtn.disabled)return
 if(recordBtn.disabled)return
 stop()
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1080
 const ctx=canvas.getContext('2d'),ms=Number(seconds.value)*1000
 const sequential=order.selectedIndex===0
 let stream,recorder,cancelled=false
 function cancel(){cancelled=true}
 exportsBox.addEventListener('close',cancel)
 recordBtn.disabled=true;gifBtn.disabled=true
 try{
  stream=canvas.captureStream(30)
  recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:8000000})
  let chunks=[]
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
  const done=new Promise((resolve,reject)=>{
   recorder.onstop=resolve
   recorder.onerror=e=>reject(e.error)
  })
  ctx.fillStyle=bg.value;ctx.fillRect(0,0,1080,1080)
  recorder.start()
  const startTime=performance.now()
  let finishTime
  while(!cancelled){
   await new Promise(resolve=>setTimeout(resolve,33))
   const elapsed=performance.now()-startTime
   ctx.save();render(ctx,1080,Math.min(1,elapsed/ms),false,1,sequential);ctx.restore()
   recordStatus.textContent='Recording '+Math.min(100,Math.floor(elapsed/ms*100))+'% · Keep this tab visible. Close to cancel.'
   if(elapsed>=ms)finishTime??=performance.now()
   if(finishTime&&performance.now()-finishTime>=1000)break
  }
  recorder.stop();await done
  if(cancelled)return
  const blob=new Blob(chunks,{type:'video/webm'})
  if(!blob.size)throw Error('Empty recording')
  const link=document.createElement('a')
  link.download=(titleBox.value||'SpiroStudio')+'.webm'
  link.href=URL.createObjectURL(blob);link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  recordStatus.textContent='Video ready · '+(blob.size/1e6).toFixed(1)+' MB'
 }catch(error){
  recordStatus.textContent='Video export failed. Try Chrome with WebM recording enabled. '+error.message
 }finally{
  exportsBox.removeEventListener('close',cancel)
  stream?.getTracks().forEach(track=>track.stop())
  recordBtn.disabled=false;gifBtn.disabled=false
  if(cancelled)recordStatus.textContent=''
 }
}

function loadChoice(name,list){
if(!coach.hidden)closeCoach()
  beginDraft();stack=structuredClone(list);index=0;titleBox.value=name;zoom=1;bg.value='#070f20'
  hub.close();full();tab(0);sync();checkpoint()
 }
