const {app,BrowserWindow,Menu,session}=require('electron')
const path=require('node:path')
const entry=path.join(__dirname,'index.html')
function openStudio(){
 const win=new BrowserWindow({
  width:1440,height:940,minWidth:1040,minHeight:700,backgroundColor:'#070f20',
  icon:path.join(__dirname,'icon.png'),
  webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false}
 })
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 win.webContents.on('will-navigate',event=>event.preventDefault())
 win.loadFile(entry)
}
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null)
 session.defaultSession.setPermissionRequestHandler((_contents,_permission,callback)=>callback(false))
 openStudio()
 app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)openStudio()})
})
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()})
