const { _electron:electron }=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const os=require('node:os')
const product='SpiroStudio'
const folder=path.resolve('dist',product+'-'+process.platform+'-'+process.arch)
const executablePath=process.platform==='darwin'?path.join(folder,'SpiroStudio.app/Contents/MacOS/SpiroStudio'):path.join(folder,product+(process.platform==='win32'?'.exe':''))
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'spiro-runner-'))
async function run(){
 const application=await electron.launch({executablePath,args:['--user-data-dir='+profile],timeout:25000})
 try{
 const page=await application.firstWindow()
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await page.waitForSelector('#tiles button',{timeout:9000})
 await page.evaluate(()=>{
  function check(ok,msg){if(!ok)throw Error(msg)}
  check(library.length===11520,'templates')
  for(const item of library)validateProject({...project(),stack:item.list})
  route(1)
  check(tiles.children.length===8,'mechanism count')
  for(let i=0;i<8;i++){
   tiles.children[i].click()
   const l=current()
   check(curve(l).points.every(pt=>pt.every(Number.isFinite)),'geometry '+i)
   if(i<2){
    const p=curve(l).points
    check(Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<1e-7,'closure')
    toggleGuide();draw();toggleGuide()
   }
   reopen(project())
   route(1)
  }
  route(0);tiles.firstChild.click();openChoice('auto')
  check(stack.length>1,'automatic finish')
  undoAuto.click()
  route(2)
  for(let i=0;i<category.length;i++){
   category.selectedIndex=i;filterSubjects()
   for(let j=0;j<subject.length;j++){
    subject.selectedIndex=j;chooseSource()
    check(tiles.childElementCount===4,'inspiration')
   }
  }
 })
 await page.locator('#photo').setInputFiles(path.resolve('icon.png'))
 await page.waitForFunction(()=>reference.style.display==='block',null,{timeout:5000})
 await page.evaluate(()=>{
  tiles.children[2].click();openChoice('manual')
  walk(0);demo.click();demo.click();advance.click();advance.click();advance.click();advance.click()
  closeCoach();titleBox.value='Recovery';bg.value='#123456';sync();save()
  const state=project()
  reopen(JSON.parse(JSON.stringify(state)))
  if(stack.length!==3||bg.value!=='#123456')throw Error('round trip')
  openHelp()
 })
 await page.waitForFunction(()=>credits.querySelector('img').naturalWidth>0&&manual.contentDocument.querySelectorAll('section').length>=5)
 await page.evaluate(()=>{
  documentation.close()
  const missing=[]
  for(let [i,tour] of tours.entries()){
   for(let [j,[key]] of tour[2].entries()){
    pointTo(key,i,j)
    if(!document.querySelector('.studyFocus')?.getClientRects().length)missing.push(key)
    endTour()
   }
  }
  if(missing.length)throw Error('Missing targets '+missing)
  if(hub.open)hub.close()
  if(exportsBox.open)exportsBox.close()
 })
 await page.locator('#width').focus()
 await page.keyboard.press('F1')
 await page.waitForFunction(()=>documentation.open&&manual.contentDocument.querySelector('.spot strong')?.textContent.includes('width'),null,{timeout:5500})
 const help=page.frameLocator('#manual')
 await help.locator('#searchHelp').fill('gif')
 await help.locator('#toc button').first().waitFor()
 await help.getByRole('button',{name:'Walkthroughs',exact:true}).click()
 await help.locator('.card').first().click()
 await page.waitForFunction(()=>!!document.querySelector('.tourCard'),null,{timeout:3500})
 await page.evaluate(()=>{endTour();if(hub.open)hub.close()})
 await page.reload()
 await page.waitForFunction(()=>titleBox.value==='Recovery'&&stack.length===3&&bg.value==='#123456')
 const exportSummary=await page.evaluate(async()=>{
  const click=HTMLAnchorElement.prototype.click
  let file
  HTMLAnchorElement.prototype.click=function(){file=this.href}
  try{
   exportsBox.showModal()
   downloadArt('svg')
   const xml=await (await fetch(file)).text()
   const dom=new DOMParser().parseFromString(xml,'image/svg+xml')
   if(dom.querySelectorAll('path').length!==stack.length)throw Error('SVG layers')
   exportsBox.showModal()
   downloadArt('png')
   let png=await createImageBitmap(await (await fetch(file)).blob())
   if(png.width!==2400||png.height!==2400)throw Error('Wrong PNG dimensions')
   png.close()
   exportProject()
   const edited=await (await fetch(file)).blob()
   const input=new DataTransfer()
   input.items.add(new File([edited],'saved.spiro'))
   projectInput.files=input.files
   await projectInput.onchange()
   if(stack.length!==3||titleBox.value!=='Recovery')throw Error('Reimport')
   exportsBox.showModal();seconds.value='6';file=null
   await recordDrawing()
   if(!file)throw Error(recordStatus.textContent)
   const movie=await (await fetch(file)).blob()
   const bytes=new Uint8Array(await movie.slice(0,4).arrayBuffer())
   if(bytes.join(',')!=='26,69,223,163'||movie.size<1024)throw Error('Bad WebM')
   return {video:movie.size,layers:stack.length}
  }finally{
   HTMLAnchorElement.prototype.click=click
   if(exportsBox.open)exportsBox.close()
  }
 })
 console.log('Verified SVG, PNG, project, WebM',exportSummary)
 await page.waitForTimeout(120)
 const report=await page.evaluate(async()=>{
  exportsBox.showModal()
  const download=HTMLAnchorElement.prototype.click
  let url
  HTMLAnchorElement.prototype.click=function(){url=this.href}
  try{
   seconds.value='6';await exportGif()
   if(!url)throw Error(recordStatus.textContent)
   const blob=await (await fetch(url)).blob()
   const bytes=new Uint8Array(await blob.arrayBuffer())
   if(String.fromCharCode(...bytes.slice(0,3))!=='GIF'||bytes.at(-1)!==59)throw Error('Invalid GIF')
   const decoder=new ImageDecoder({type:'image/gif',data:bytes})
   await decoder.tracks.ready
   const count=decoder.tracks.selectedTrack.frameCount
   if(count!==73)throw Error('Unexpected frames '+count)
   const last=await decoder.decode({frameIndex:count-1})
   if(last.image.displayWidth!==480)throw Error('GIF size')
   decoder.close()
   return {count,bytes:blob.size}
  }finally{HTMLAnchorElement.prototype.click=download}
 })
 assert.deepEqual(errors,[])
 console.log('PASS',process.platform,process.arch,report)
 }finally{await application.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(profile,{recursive:true,force:true,maxRetries:4}))
