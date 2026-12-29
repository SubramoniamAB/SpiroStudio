const {packager}=require('@electron/packager')
const fs=require('node:fs')
const path=require('node:path')
const pkg=require('./package.json')
const targets=['linux-x64','linux-arm64','win32-x64','win32-arm64','darwin-x64','darwin-arm64']
async function build(){
 const dir=fs.mkdtempSync(path.join(process.cwd(),'.stage-'))
 try{
  for(const file of ['index.html','studio.js','projects.js','features.js','help.html','handbook.js','support.js','developer.webp','icon.png','gifenc.js','gifenc-LICENSE.md','desktop.cjs']){
   fs.copyFileSync(file,path.join(dir,file))
  }
  const {name,productName,main,version,description}=pkg
  fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({name,productName,main,version,description}))
  for(const target of process.argv.length>2?process.argv.slice(2):targets){
   if(!targets.includes(target))throw Error('Invalid platform '+target)
   const [platform,arch]=target.split('-')
   const output=await packager({dir,platform,arch,name:productName,out:'dist',overwrite:true,
    icon:path.resolve('icon'),appBundleId:'com.subramoniamab.spirostudio',electronVersion:pkg.devDependencies.electron,
    appCopyright:'Copyright Subramoniam AB',asar:true,prune:false,osxSign:false,
    macCategoryType:'public.app-category.graphics-design'})
   console.log(output)
  }
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
build().catch(e=>{console.error(e);process.exitCode=1})
