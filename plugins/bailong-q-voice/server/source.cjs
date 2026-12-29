'use strict'
const cp=require('node:child_process'),rd=require('node:readline'),crypto=require('node:crypto')
const reaction=require('./reaction.cjs')
function summarize(turns){
 const out=[]
 let context=[]
 for(const t of [...turns].reverse()){
  let userContext=[]
  for(const item of t.items||[]){
   let text,role
   if(item.type==='userMessage'){
    role='user'
    text=(item.content||[]).filter(v=>v.type==='text').map(v=>v.text||'').map(value=>{
     if(value.includes('## My request:'))return value.split('## My request:').pop()
     if(/^\s*(?:# AGENTS\.md instructions|<environment_context>|<realtime_delegation>|<permissions instructions>|<skills_instructions>|<app-context>|<send_user_message_question_reply>|<turn_aborted>)/.test(value))return ''
     return value
    }).join('\n')
   }else if(item.type==='agentMessage'&&item.phase==='final_answer'){
    role='assistant';text=item.text
   }else continue
   if(!text?.trim())continue
   // The internal key never crosses the app boundary.
   const key=crypto.createHash('sha256').update([t.id,item.id,role,text].join('\0')).digest('hex')
   const value=reaction(text,role,role==='user'?context:userContext)
   if(role==='user')userContext=value.keywords
   context=value.keywords
   out.push({key,role,...value})
  }
 }
 return out
}
class Source {
 constructor(config){this.cfg=config;this.serial=0;this.pending=new Map()}
 async open(){
  const child=this.child=cp.spawn(this.cfg.cli,['app-server','--listen','stdio://'],{windowsHide:true,stdio:['pipe','pipe','ignore']})
  const die=()=>{if(this.child===child)this.close()}
  child.on('error',die).on('exit',die);child.stdin.on('error',die)
  rd.createInterface({input:child.stdout}).on('line',line=>{
   if(child!==this.child)return
   let msg;try{msg=JSON.parse(line)}catch{return}
   const task=this.pending.get(msg.id)
   if(!task)return
   clearTimeout(task.timer);this.pending.delete(msg.id)
   if(msg.error)task.reject(Error('read failed'))
   else task.resolve(msg.result)
  })
  await this.rpc('initialize',{clientInfo:{name:'bailong_local',title:'Bailong Q',version:'0.8.1'},capabilities:{}})
  child.stdin.write(JSON.stringify({method:'initialized',params:{}})+'\n')
 }
 rpc(method,params){
  return new Promise((resolve,reject)=>{
   const id=++this.serial
   const timer=setTimeout(()=>this.close(),12000)
   this.pending.set(id,{resolve,reject,timer})
   this.child.stdin.write(JSON.stringify({method,params,id})+'\n')
  })
 }
 async read(){
  if(!this.child)await this.open()
  // Only the bound conversation is read. No resume, send or generation request.
  const snapshot=await this.rpc('thread/turns/list',{threadId:this.cfg.threadId,itemsView:'summary',sortDirection:'desc',limit:2})
  if(!Array.isArray(snapshot.data))throw Error('invalid response')
  return summarize(snapshot.data)
 }
 close(){
  const old=this.child;this.child=null
  for(const req of this.pending.values()){clearTimeout(req.timer);req.reject(Error('disconnected'))}
  this.pending.clear()
  if(old){old.stdin.end();old.kill()}
 }
}
module.exports={Source,summarize}

