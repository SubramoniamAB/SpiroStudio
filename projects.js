const mechanisms=['Rolling gear','Rose curve','Lissajous','Harmonic','Butterfly','Star weave','Ripple']
for(const name of mechanisms)machine.add(new Option(name))
function changeMachine(){
 current().machine=machine.value
 sync()
}
function customCurve(l,f){
 const points=[],a=l.R/gcd(l.R,l.r),b=l.r/gcd(l.R,l.r),offset=l.d/100
 const rotation=l.angle*Math.PI/180
 const count=Math.max(1200,Math.ceil((a+b)*90))
 for(let i=0;i<=Math.ceil(count*f);i++){
  let t=2*Math.PI*Math.min(f,i/count),x,y
  if(l.machine==='Lissajous'){
   x=Math.sin(a*t+offset);y=Math.sin(b*t)
  }else if(l.machine==='Harmonic'){
   x=Math.sin(a*t)+offset*Math.cos((b+1)*t)
   y=Math.cos(b*t)+offset*Math.sin((a+1)*t)
  }else if(l.machine==='Star weave'){
   x=Math.cos(a*t)+offset*Math.cos(b*t)
   y=Math.sin(a*t)-offset*Math.sin(b*t)
  }else{
   let radius=Math.cos(a*t)+offset*.5
   let phase=b*t
   if(l.machine==='Butterfly'){
    radius=Math.exp(Math.cos(b*t))-2*Math.cos(4*b*t)+offset*Math.sin(a*t)**5
    phase=b*t+Math.PI/2
   }
   if(l.machine==='Ripple'){
    radius=1+.28*Math.sin(a*t)
    phase=b*t+offset*Math.sin((a+1)*t)
   }
   x=radius*Math.cos(phase);y=radius*Math.sin(phase)
  }
  points.push([x*Math.cos(rotation)-y*Math.sin(rotation),x*Math.sin(rotation)+y*Math.cos(rotation)])
 }
 // Use a fixed bound through playback so the drawing never changes scale.
 const bound={'Rose curve':1+offset*.5,Lissajous:Math.SQRT2,Harmonic:Math.SQRT2*(1+offset),Butterfly:Math.E+2+offset,'Star weave':1+offset,Ripple:1.28}[l.machine]
 for(const p of points){
  let [x,y]=p,rad=Math.hypot(x,y),scale=l.size/bound
  if(l.shape==='Oval')y*=.65
  if(l.shape==='Diamond'&&rad)scale*=rad/(Math.abs(x)+Math.abs(y))
  if(l.shape==='Rounded square'&&rad)scale*=rad/Math.sqrt(Math.hypot(x*x,y*y))*.84
  if(l.shape==='Flower')scale*=.78+.22*Math.cos(6*Math.atan2(y,x))
  p[0]=x*scale;p[1]=y*scale
 }
 return {points}
}
function showMachines(){
 const choices=[['Inside ring',96,36,110],['Outside ring',84,24,132],['Rose curve',80,10,42],['Lissajous',50,40,70],['Harmonic',70,40,80],['Butterfly',90,10,60],['Star weave',110,30,92],['Ripple',130,40,70]]
 choices.forEach(([name,R,r,d],i)=>{
  const l={...layer(0),name,R,r,d,mode:+(i===1),tone:palette[i%6],machine:i<2?mechanisms[0]:name}
  tile(name,[l])
 })
}

const prefix='spirostudio.v1.'
let draftKey,loading=false,dirty=false
function makeKey(){return prefix+Date.now()+'-'+Math.random().toString(36).slice(2)}
function project(){
 return {version:1,name:titleBox.value,stack:structuredClone(stack),index,bg:bg.value,
  duration:duration.value,loop:loop.classList.contains('active'),order:order.selectedIndex,seconds:seconds.value,
  zoom,guide,progress:+progress.value}
}
function storeProject(key,data,kind){
 localStorage.setItem(key,JSON.stringify({kind,updated:Date.now(),data}))
}
function checkpoint(){
 if(loading||!draftKey||!stack)return
 try{
  storeProject(draftKey,project(),'Draft')
  localStorage.setItem(prefix+'latest',draftKey)
  draftStatus.textContent='Draft saved locally　'
  dirty=false
 }catch{
  dirty=true;draftStatus.textContent='Draft unsaved · Download .spiro　'
 }
}
function beginDraft(){
 if(draftKey)checkpoint()
 draftKey=makeKey()
}
function save(){
 try{
  storeProject(makeKey(),project(),'Saved copy')
  notice.textContent='Saved locally · '+titleBox.value
 }catch{notice.textContent='Storage full · Download an editable project'}
}
function exportProject(){
 let link=document.createElement('a')
 link.download=(titleBox.value||'SpiroStudio')+'.spiro'
 link.href=URL.createObjectURL(new Blob([JSON.stringify(project(),null,2)],{type:'application/json'}))
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
function validateProject(data){
 const validColor=c=>typeof c==='string'&&/^#[a-fA-F0-9]{6}$/.test(c)
 if(data.version!==1||!Array.isArray(data.stack)||!data.stack.length||data.stack.length>500||typeof data.name!=='string'||!validColor(data.bg))throw Error('Invalid project')
 const result=data.stack.map(raw=>{
  let l={...layer(0),machine:mechanisms[0],...raw}
  if(!validColor(l.tone)||!mechanisms.includes(l.machine)||!outlines.includes(l.shape)||typeof l.name!=='string'||![0,1].includes(l.mode))throw Error('Invalid layer style')
  for(let key of ['R','r','size','d','angle','width','opacity']){
   let field=document.getElementById(key)
   if(!Number.isFinite(l[key])||l[key]<+field.min||l[key]>(key==='r'?l.R-1:+field.max))throw Error('Invalid layer setting '+key)
  }
  if(!Number.isInteger(l.R)||!Number.isInteger(l.r))throw Error('Gear counts must be integers')
  return l
 })
 return {...data,stack:result}
}
function reopen(data,resumeKey=null){
 const p=validateProject(data)
 if(!coach.hidden)closeCoach()
 if(resumeKey)draftKey=resumeKey
 else beginDraft()
 loading=true
 try{
  stop();stack=p.stack;index=Number.isInteger(p.index)&&p.stack[p.index]?p.index:0
  titleBox.value=p.name;bg.value=p.bg
  duration.value=['6','12','24'].includes(p.duration)?p.duration:'6'
  seconds.value=['6','12','24','60'].includes(p.seconds)?p.seconds:'6'
  order.selectedIndex=p.order===1?1:0
  loop.classList.toggle('active',!!p.loop)
  guide=guides.classList.toggle('active',!!p.guide)
  zoom=Number.isFinite(p.zoom)?Math.min(5,Math.max(.25,p.zoom)):1
  progress.value=Number.isFinite(p.progress)?p.progress:1000
  if(box.open)box.close()
  if(hub.open)hub.close()
  tab(0);sync()
 }finally{loading=false}
 checkpoint()
}
function records(){
 let result=[]
 try{
  for(let key of Object.keys(localStorage)){
   if(!key.startsWith(prefix)||key===prefix+'latest')continue
   try{result.push(JSON.parse(localStorage.getItem(key)))}catch{}
  }
  for(let item of JSON.parse(localStorage.spiroGallery||'[]'))result.push({kind:'Earlier design',updated:0,data:{version:1,...item}})
 }catch{draftStatus.textContent='Local storage unavailable　'}
 return result.sort((a,b)=>b.updated-a.updated)
}
function gallery(){
 saved.replaceChildren();projectError.textContent=''
 for(let item of records()){
  const btn=document.createElement('button')
  btn.textContent=item.data.name+' · '+item.kind+' · '+item.data.stack.length+' layers '+(item.updated?new Date(item.updated).toLocaleString():'')
  btn.onclick=()=>{try{reopen(item.data)}catch(e){projectError.textContent=e.message}}
  saved.append(btn,document.createElement('p'))
 }
 if(!saved.childElementCount)saved.textContent='No saved projects yet.'
 box.showModal()
}
projectInput.onchange=async()=>{
 const file=projectInput.files[0];if(!file)return
 try{
  if(file.size>10000000)throw Error('Project exceeds 10 MB')
  reopen(JSON.parse(await file.text()))
 }catch(e){loadMessage.textContent=projectError.textContent='Could not open project · '+e.message}
 projectInput.value=''
}
function bootStudio(){
 loading=true
 start()
 loading=false
 try{
  const recent=localStorage.getItem(prefix+'latest')
  if(recent){
   const previous=JSON.parse(localStorage.getItem(recent))
   draftKey=null;reopen(previous.data,recent);return
  }
 }catch{loadMessage.textContent='Open an earlier project from My projects.'}
 draftKey=null;route(0)
}
document.addEventListener('input',e=>{
 if(!hub.contains(e.target)&&e.target!==projectInput){
  if(!draftKey)beginDraft()
  checkpoint()
 }
})
document.addEventListener('change',()=>{if(draftKey)checkpoint()})
document.addEventListener('click',e=>{
 if(e.target.closest('main')&&draftKey)checkpoint()
})
window.addEventListener('pagehide',checkpoint)
