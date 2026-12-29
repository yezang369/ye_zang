'use strict'
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const folder=path.join(process.env.LOCALAPPDATA||path.join(os.homedir(),'AppData','Local'),'BailongQCommunity')
const file=path.join(folder,'plugin-link.json')
const isId=s=>typeof s==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(s)
function selection(){
 try{
  const {threadId,generation}=JSON.parse(fs.readFileSync(file,'utf8'))
  return isId(threadId)?{threadId,generation:isId(generation)?generation:String(fs.statSync(file).mtimeMs)}:null
 }catch{return null}
}
function read(){return selection()?.threadId||null}
function cli(){
 const cache=path.resolve(folder,'../OpenAI/Codex/bin')
 if(fs.existsSync(cache)){
  const binaries=fs.readdirSync(cache).map(p=>path.join(cache,p,'codex.exe')).filter(p=>fs.existsSync(p))
  binaries.sort((a,b)=>fs.statSync(b).mtimeMs-fs.statSync(a).mtimeMs)
  if(binaries[0])return binaries[0]
 }
 for(const folderName of (process.env.PATH||'').split(path.delimiter)){
  if(!path.isAbsolute(folderName))continue
  const target=path.join(folderName,'codex.exe')
  if(fs.existsSync(target)&&fs.statSync(target).isFile())return target
 }
 throw Error('Codex desktop CLI unavailable')
}
if(require.main===module){
 const action=process.argv[2]
 if(action==='--current'){
  const threadId=process.env.CODEX_THREAD_ID
  if(!isId(threadId)){console.error('请在要联动的本机对话环境中运行。');process.exit(2)}
  cli()
  fs.mkdirSync(folder,{recursive:true})
  const temp=file+'.'+process.pid+'.tmp'
  fs.writeFileSync(temp,JSON.stringify({threadId,generation:require('node:crypto').randomUUID()}),{mode:0o600})
  fs.renameSync(temp,file)
  console.log('白龙社区版已绑定本次指定的对话。')
 }else if(action==='--off'){
  if(fs.existsSync(file))fs.unlinkSync(file)
  console.log('白龙社区版已解除绑定。')
 }else console.log(read()?'已绑定一个本地会话。':'未绑定，仅使用本地表情。')
}
module.exports={read,selection,cli}
