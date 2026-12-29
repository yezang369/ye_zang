'use strict'
// Explicit Windows install/uninstall only. The panel never runs this program.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process')
const id='bailong-q-voice',market='bailong-voice-community',target=id+'@'+market
const home=path.resolve(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'))
const root=path.join(home,'local-marketplaces',market)
const mp='.agents/plugins/marketplace.json',base='plugins/'+id+'/'
const json=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const bind=path.join(__dirname,base,'server/bind.cjs')
const cli=()=>require(bind).cli()
const invoke=(...a)=>cp.execFileSync(cli(),['plugin',...a],{windowsHide:true,encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:60000})
const clean=p=>path.resolve(p).toLowerCase()
function matches(p){
 const m=json(p)
 return m.name===market&&m.plugins?.length===1&&m.plugins[0].name===id&&m.plugins[0].source?.source==='local'&&m.plugins[0].source?.path==='./plugins/'+id
}
function checkPath(f){
 let t=home
 for(const part of path.relative(home,f).split(path.sep)){
  t=path.join(t,part)
  if(fs.lstatSync(t,{throwIfNoEntry:false})?.isSymbolicLink())throw Error('安装目标包含链接，已停止。')
 }
}
function run(){
 if(process.platform!=='win32'||Number(process.versions.node.split('.')[0])<22)throw Error('请使用 Windows 及 Node.js 22 或更高版本。')
 const action=process.argv[2]
 if(!['--install','--remove'].includes(action))throw Error('请双击 install.cmd 安装或 uninstall.cmd 卸载。')
 if(!matches(path.join(__dirname,mp))||json(path.join(__dirname,base,'plugin.json')).name!==id)throw Error('插件清单有误，已停止。')
 const reg=path.join(root,mp)
 checkPath(reg)
 if(fs.existsSync(root)&&(!fs.existsSync(reg)||!matches(reg)))throw Error('已有其他同名安装目录，已保留。')
 const list=invoke('marketplace','list').split(/\r?\n/)
 const row=list.find(l=>l.trim().split(/\s+/)[0]===market)
 if(row&&!row.toLowerCase().includes(root.toLowerCase()))throw Error('发现不同路径的同名插件来源，请先在客户端检查。')
 if(action==='--remove'){
  cp.execFileSync(process.execPath,[bind,'--off'],{windowsHide:true,stdio:'pipe'})
  if(row){
   const installed=JSON.parse(invoke('list','--json'))
   if(JSON.stringify(installed).includes(id))invoke('remove',target)
   invoke('marketplace','remove',market)
  }
  console.log('白龙 Q 社区版已解除绑定并移除注册。保留解压文件和来源副本。')
  return
 }
 const files=[mp,...['plugin.json','mcp.json','assets/icon.png','assets/badge.png','assets/logo.png','assets/panel.html','server/start.cmd','server/main.cjs','server/bind.cjs','server/source.cjs','server/reaction.cjs','skills/'+id+'/SKILL.md','THIRD-PARTY-NOTICES.txt','README.md','PRIVACY.md'].map(f=>base+f)]
 for(const item of files){
  const src=path.join(__dirname,item),dst=path.join(root,item)
  checkPath(dst)
  if(!fs.lstatSync(src).isFile())throw Error('解压目录不完整。')
  if(fs.existsSync(dst)&&!fs.statSync(dst).isFile())throw Error('安装路径冲突，已停止。')
 }
 for(const item of files){
  const src=path.join(__dirname,item),dst=path.join(root,item)
  if(clean(src)===clean(dst))continue
  fs.mkdirSync(path.dirname(dst),{recursive:true})
  if(fs.existsSync(dst)&&fs.readFileSync(src).equals(fs.readFileSync(dst)))continue
  const tmp=dst+'.'+process.pid+'.tmp'
  fs.copyFileSync(src,tmp,fs.constants.COPYFILE_EXCL)
  fs.renameSync(tmp,dst)
 }
 if(!row)invoke('marketplace','add',root,'--json')
 const status=invoke('add',target,'--json')
 if(!status.includes(id))throw Error('客户端没有确认安装成功。')
 console.log('白龙 Q 社区语音版 0.8.1 已安装。重新打开本地会话，选择「白龙 Q · 语音版」。')
 console.log('首次安装默认不联动。请在目标聊天里主动绑定。每次打开面板需自行开启语音。')
}
try{run()}catch(e){
 console.error(e.stderr?.toString().trim().slice(0,400)||e.message.slice(0,320))
 console.error('请检查完整解压目录、Node.js 及桌面 Codex CLI。离线体验可打开 index.html。')
 process.exitCode=1
}
