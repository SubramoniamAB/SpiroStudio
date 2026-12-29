const fieldHelp=new Map()
for(const topic of chapters){
 for(const row of topic.controls){
  if(!fieldHelp.has(row.key))fieldHelp.set(row.key,{topic,row})
 }
}
function findControl(key){
 return document.querySelector(helpTargets[key]||'#'+CSS.escape(key))
}
function helpFor(node){
 if(!node?.closest||documentation.contains(node))return null
 const el=node.closest('button,select,input,canvas,label,output')
 if(!el)return null
 const key=el.getAttribute('for')||el.id
 if(fieldHelp.has(key))return fieldHelp.get(key)
 for(const [key,selector] of Object.entries(helpTargets)){
  if(el.matches(selector)&&fieldHelp.has(key))return fieldHelp.get(key)
 }
 if(el.closest('#exportsBox'))return {topic:chapterFor('outputs')}
 if(el.closest('#routes'))return {topic:chapterFor('welcome')}
 if(el.closest('#tiles'))return {topic:chapterFor(inspire.hidden?'templates':'inspiration')}
 if(el.matches('[onclick="exportsBox.showModal()"]'))return {topic:chapterFor('outputs')}
 if(el.matches('[onclick="showMotion()"]'))return {topic:chapterFor('motion')}
 if(el.matches('[onclick="tab(0)"]'))return {topic:chapterFor('ink')}
 if(el.closest('#layers'))return {topic:chapterFor('layers')}
 if(el.closest('#saved'))return {topic:chapterFor('drafts')}
 if(el.closest('#samples'))return {topic:chapterFor('machines')}
 return null
}
const chapterFor=id=>chapters.find(t=>t.id===id)
function setupTips(root){
 for(const node of root.querySelectorAll('label,button,input,select,canvas')){
  const info=helpFor(node)
  if(!info?.row||node.title.includes('F1'))continue
  node.title=(node.title?node.title+' · ':'')+info.row.detail+' (F1)'
 }
}
let lastPointed=null
document.addEventListener('pointerover',e=>{if(!documentation.open)lastPointed=e.target})
function contextHelp(){
 const item=helpFor(document.activeElement)||helpFor(lastPointed)
 if(item)return [item.topic.id,item.row?.key||'']
 if(exportsBox.open)return ['outputs']
 if(box.open)return ['drafts']
 if(assistance.open)return ['rescue']
 if(hub.open)return [!inspire.hidden?'inspiration':!filters.hidden?'templates':'machines']
 return ['welcome']
}
function openHelp(id='welcome',key=''){
 endTour();manual.hidden=false;credits.hidden=true
 manual.src='help.html#'+id+'/'+key
 if(!documentation.open)documentation.showModal()
 manual.focus()
}
document.addEventListener('keydown',e=>{
 if(e.key==='F1'){
  e.preventDefault()
  if(documentation.open)documentation.close()
  else openHelp(...contextHelp())
 }
 if(e.key==='Escape'&&!documentation.open&&tourBox?.isConnected)endTour()
})
const libraryFields=['query','family','tiles','more','templates']
const referenceFields=['category','subject','photo','petals','chips','variations','reference','inspire']
const outputFields=['order','seconds','gifSize','gifBtn','recordBtn','png','svg','exportProject','project','recordStatus']
let tourBox,highlight
function endTour(){
 highlight?.classList.remove('studyFocus')
 tourBox?.remove()
 tourBox=null
}
function pointTo(key,tourIndex=-1,stepIndex=0){
 endTour()
 if(documentation.open)documentation.close()
 if(assistance.open)assistance.close()
 const view=libraryFields.includes(key)?0:key==='new'?1:referenceFields.includes(key)?2:-1
 if(hub.open&&view<0)hub.close()
 if(box.open&&key!=='saved')box.close()
 if(exportsBox.open&&!outputFields.includes(key))exportsBox.close()
 if(view>=0){
  if(!hub.open||!routes.children[view].classList.contains('active'))route(view)
 }else if(outputFields.includes(key)){
  if(!exportsBox.open)exportsBox.showModal()
 }else if(key==='saved'){if(!box.open)gallery()}
 else if(['tone','width','opacity','colors'].includes(key))tab(0)
 else if(['layers','remove'].includes(key))tab(1)
 else if(['bg','paperPanel'].includes(key))tab(2)
 let target=findControl(key)
 if(!target||!target.getClientRects().length){
  if(key==='reference')target=findControl('photo')
  if(key==='more')target=family
 }
 if(!target||!target.getClientRects().length){
  openHelp(fieldHelp.get(key)?.topic.id,key);return
 }
 highlight=target
 target.classList.add('studyFocus')
 const scope=target.closest('dialog')||document.body
 const card=document.createElement('div')
 tourBox=card;card.className='tourCard';card.setAttribute('role','region')
 card.setAttribute('aria-label','Guided walkthrough')
 const data=fieldHelp.get(key)?.row
 const selectedTour=tours[tourIndex]
 const top=document.createElement('small'),heading=document.createElement('h3'),detail=document.createElement('p')
 top.textContent=selectedTour?selectedTour[0]+' · '+(stepIndex+1)+' / '+selectedTour[2].length:'Help Centre'
 heading.textContent=data?.name||key
 detail.textContent=selectedTour?selectedTour[2][stepIndex][1]:data?.detail||''
 card.append(top,heading,detail)
 function action(label,fn,style=''){
  let btn=document.createElement('button')
  btn.textContent=label;btn.onclick=fn;btn.className=style
  card.append(btn)
 }
 function step(j){pointTo(selectedTour[2][j][0],tourIndex,j)}
 if(selectedTour&&stepIndex)action('← Back',()=>step(stepIndex-1))
 if(selectedTour&&stepIndex<selectedTour[2].length-1)action('Next →',()=>step(stepIndex+1),'gold')
 else action('Done',endTour,'gold')
 action('Help',()=>{endTour();openHelp(selectedTour?.[1]||fieldHelp.get(key)?.topic.id,key)})
 action('End tour',endTour)
 scope.append(card)
 if(scope!==document.body)scope.addEventListener('close',()=>{if(tourBox===card)endTour()},{once:true})
 target.scrollIntoView({block:'nearest',inline:'nearest'})
 const pos=target.getBoundingClientRect()
 card.style[pos.left+pos.width/2>innerWidth/2?'left':'right']='18px'
 if(scope!==document.body&&scope!==hub){
  card.style.position='static';card.style.width='auto';card.style.marginTop='12px'
 }
 if(target.matches('input,select,button'))target.focus({preventScroll:true})
}
window.addEventListener('message',event=>{
 if(event.source!==manual.contentWindow||!documentation.open)return
 const info=event.data||{}
 if(info.close===true){documentation.close();return}
 if(Number.isInteger(info.tour)&&tours[info.tour]){
  pointTo(tours[info.tour][2][0][0],info.tour,0)
 }else if(typeof info.control==='string'&&fieldHelp.has(info.control)){
  pointTo(info.control)
 }
})
setupTips(document)
for(const root of [layers,tiles,saved,more]){
 new MutationObserver(()=>setupTips(root)).observe(root,{childList:true})
}
