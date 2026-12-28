let pendingChoice
function openChoice(kind){
 const {name,list}=pendingChoice
 assistance.close()
 loadChoice(name,list)
 if(kind==='guide')walk(0)
 if(kind==='auto')autoFinish()
}

function autoFinish(){
 if(!coach.hidden)closeCoach()
 const before=snapshot()
 const l=current()
 const repeats=l.R/gcd(l.R,l.r)
 const contrast=bg.value.slice(1).match(/../g).map(v=>parseInt(v,16))
 const light=contrast[0]*.299+contrast[1]*.587+contrast[2]*.114>154
 const accent=light?'#4c248d':l.tone==='#ffce64'?'#72f6ff':'#ffce64'
 stack.push({...l,name:'Automatic detail',size:Math.max(10,Math.round(l.size*.73)),angle:(l.angle+180/repeats)%360,
  tone:accent,width:Math.max(.8,Math.round(l.width*8)/10),opacity:90})
 index=stack.length-1
 full();sync();tab(1)
 coach.hidden=false
 coach.innerHTML='<h3>Design for me</h3><p>Added a smaller layer, rotated by half a repeat. Your first layer is still editable.</p><button id="undoAuto">Undo</button> <button id="keepAuto" class="gold">Keep editing</button>'
 undoAuto.onclick=()=>{closeCoach();restoreState(before)}
 keepAuto.onclick=()=>closeCoach()
}
function openHelp(){
 manual.src='help.html';manual.hidden=false;credits.hidden=true
 if(!documentation.open)documentation.showModal()
}
document.addEventListener('keydown',e=>{
 if(e.key==='F1'){e.preventDefault();openHelp()}
})
function drawGear(ctx,l,a,u,end,scale){
 const k=gearScale(l),x=a*Math.cos(u)*k,y=a*Math.sin(u)*k
 const theta=l.angle*Math.PI/180
 const spin=theta+(l.mode?1:-1)*a/l.r*(u-theta)
 ctx.save()
 ctx.lineWidth=1.3/scale
 for(const [cx,cy,radius] of [[0,0,l.R*k],[x,y,l.r*k]]){
  ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.stroke()
 }
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,y)
 ctx.strokeStyle='#8dbeff';ctx.stroke()
 ctx.beginPath();ctx.moveTo(x,y)
 const pen=(l.mode?-1:1)*l.r*l.d/100*k
 ctx.lineTo(x+pen*Math.cos(spin),y+pen*Math.sin(spin))
 ctx.strokeStyle='#ffda77';ctx.stroke()
 for(let i=0;i<6;i++){
  const t=spin+i*Math.PI/3
  ctx.beginPath();ctx.moveTo(x+l.r*k*.82*Math.cos(t),y+l.r*k*.82*Math.sin(t))
  ctx.lineTo(x+l.r*k*Math.cos(t),y+l.r*k*Math.sin(t));ctx.stroke()
 }
 ctx.restore()
 ctx.beginPath();ctx.arc(...end,5/scale,0,Math.PI*2);ctx.fillStyle='#ffce63';ctx.fill()
}

async function exportGif(){
 if(recordBtn.disabled||gifBtn.disabled)return
 stop()
 const pixels=Number(gifSize.value),durationMs=Number(seconds.value)*1000
 const frames=Number(seconds.value)*12
 const sequential=order.selectedIndex===0
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=pixels
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 function paint(f){
  ctx.save()
  render(ctx,pixels,f,false,1,sequential)
  ctx.restore()
  return ctx.getImageData(0,0,pixels,pixels).data
 }
 const abort=new AbortController()
 exportsBox.addEventListener('close',()=>abort.abort(),{once:true,signal:abort.signal})
 gifBtn.disabled=recordBtn.disabled=true
 try{
  const {GIFEncoder,quantize,applyPalette}=gifLibrary
  const gif=GIFEncoder()
  const colors=quantize(paint(1),256)
  for(let i=0;i<=frames;i++){
   if(abort.signal.aborted)return
   let delay=i===frames?1000:10*(Math.round((i+1)*durationMs/frames/10)-Math.round(i*durationMs/frames/10))
   const indices=applyPalette(paint(i/frames),colors)
   gif.writeFrame(indices,pixels,pixels,{palette:i===0?colors:undefined,delay,repeat:0})
   if(i%4===0){
    recordStatus.textContent='Encoding GIF · '+Math.round(100*i/frames)+'% · Close to cancel'
    await new Promise(resolve=>setTimeout(resolve,0))
   }
  }
  if(abort.signal.aborted)return
  gif.finish()
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([gif.bytes()],{type:'image/gif'}))
  link.download=(titleBox.value||'SpiroStudio')+'.gif'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  recordStatus.textContent='GIF ready · '+(frames+1)+' frames'
 }catch(e){recordStatus.textContent='GIF export failed · '+e.message}
 finally{
  if(abort.signal.aborted)recordStatus.textContent='GIF cancelled'
  abort.abort()
  gifBtn.disabled=recordBtn.disabled=false
 }
}
