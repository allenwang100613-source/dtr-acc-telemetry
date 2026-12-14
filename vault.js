import {acceptLap,acceptTiming,uid,same,group} from './engine.js'
// A dedicated device namespace keeps new data separate from legacy DTR1 files.
const bytes=new TextEncoder(),utf8=new TextDecoder()
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',bytes.encode(s)))
let storage
async function browserFile(user,path,op,data){
 if(!storage)storage=new Promise((resolve,reject)=>{
  const req=indexedDB.open('DTR-Drivers-v1',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 const backend=await storage
 return new Promise((resolve,reject)=>{
  const tx=backend.transaction('files',op==='get'||op==='list'?'readonly':'readwrite')
  const files=tx.objectStore('files'),key=user+'/'+path
  const req=op==='list'?files.getAllKeys(IDBKeyRange.bound(user+'/',user+'/~')):op==='get'?files.get(key):op==='del'?files.delete(key):files.put(data,key)
  tx.oncomplete=()=>resolve(op==='list'?req.result.map(k=>k.split('/')[1]).filter(k=>k!=='profile'):req.result)
  tx.onabort=()=>reject(Error('无法读写本地记录'))
 })
}
async function desktopFile(user,path,op,data){
 const r=await fetch('/local/'+user+'/'+path+'/'+op,{method:'POST',headers:{'X-DTR-Local':'1','Content-Type':'application/octet-stream'},body:data||new Uint8Array(),cache:'no-store',credentials:'omit'})
 if(r.status===404&&op==='get')return
 if(!r.ok)throw Error('无法读写本地记录')
 if(op==='get')return new Uint8Array(await r.arrayBuffer())
 if(op==='list')return (await r.text()).split('\n').filter(k=>/^[0-9a-f]{64}$/.test(k))
}
// Numeric columns keep full precision. Only recently viewed laps keep expanded sample objects.
const hot=new Map()
export function compactLap(l){
 if(l.kind==='timing'||Object.getOwnPropertyDescriptor(l,'rows')?.get)return l
 let samples=l.rows
 const cols=new Set()
 for(const s of samples)for(const k of Object.keys(s))cols.add(k)
 const fields=[...cols].map(k=>[k,['psi','temp','brakeTemp'].includes(k)?4:1])
 const width=fields.reduce((a,b)=>a+b[1],0),n=samples.length,a=new Float64Array(n*width)
 let i=0
 for(const r of samples)for(const [k,m] of fields){
  if(m===1)a[i++]=r[k]??NaN
  else for(let j=0;j<m;j++)a[i++]=r[k]?.[j]??NaN
 }
 samples=null
 Object.defineProperty(l,'rows',{enumerable:true,configurable:true,get(){
  if(hot.has(l))return hot.get(l)
  let pos=0
  const rows=Array.from({length:n},()=>{
   const r={}
   for(const [k,m] of fields){
    if(Number.isFinite(a[pos]))r[k]=m===1?a[pos]:Array.from(a.subarray(pos,pos+m))
    pos+=m
   }
   return r
  })
  if(hot.size>=6)hot.delete(hot.keys().next().value)
  hot.set(l,rows)
  return rows
 }})
 return l
}

const bad=()=>{throw Error('存档损坏或格式错误')}
const limit=48*1024*1024
export const device={temporary:false}
let file,folder,queue=Promise.resolve()
export let unreadable=0
async function pack(lap){
 const stream=new Blob([JSON.stringify(lap)]).stream().pipeThrough(new CompressionStream('gzip'))
 const data=new Uint8Array(await new Response(stream).arrayBuffer())
 if(data.byteLength>limit)bad()
 return data
}
async function unpack(data){
 if(!data?.byteLength||data.byteLength>limit)bad()
 const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
 const chunks=[]
 let n=0
 for await(const part of stream){
  if((n+=part.byteLength)>96*1024*1024)bad()
  chunks.push(part)
 }
 return JSON.parse(await new Blob(chunks).text())
}
export async function openDevice(backend){
 await queue
 unreadable=0
 try{
  folder=await sha('DTR/device/v2')
  file=backend||(globalThis.location?.hostname==='127.0.0.1'&&location.port==='18742'?desktopFile:browserFile)
  const entries=await file(folder,'all','list')
  device.temporary=false
  const laps=[]
  for(const id of entries){
   try{
    const d=await unpack(await file(folder,id,'get'))
    if(typeof d.id!=='string'||!/^[a-z0-9.-]{1,64}$/i.test(d.id)||await sha(d.id)!==id)bad()
    if(d.kind==='timing'){
     const entry=acceptTiming(d)
     laps.push({...entry,id:d.id,stamp:d.stamp,src:d.src,session:d.session,packet:d.packet})
    }else{
     if(!d.rows?.length)bad()
     laps.push(compactLap(d))
    }
   }catch{unreadable++}
  }
  return laps.sort((a,b)=>b.stamp-a.stamp)
 }catch{device.temporary=true;return []}
}
async function execute(op,item){
 if(device.temporary)return
 if(op!=='put'&&op!=='delete')throw Error('无法读写本地记录')
 const id=await sha(op==='delete'?item:item.id)
 if(op==='delete')return file(folder,id,'del')
 return file(folder,id,'put',await pack(item))
}
export function db(op,item){
 const task=queue.then(()=>execute(op,item))
 queue=task.catch(()=>{})
 return task
}
export function flush(){return queue}

// DTR2 is a portable, password-free, length-prefixed series of gzipped JSON laps.
// Decode and validate every lap before making any changes to local data.
const word=n=>{const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,n);return b}
export async function backup(laps){
 if(!laps.length)throw Error('没有读取到数据。')
 const parts=['DTR2',word(laps.length)]
 for(const lap of laps){
  const bytes=await pack(lap)
  parts.push(word(bytes.length),bytes)
 }
 return new Blob(parts,{type:'application/octet-stream'})
}
export async function restore(blob){
 let pos=0
 async function read(n){
  if(n<1||pos+n>blob.size||n>limit)bad()
  const data=await blob.slice(pos,pos+n).arrayBuffer()
  pos+=n
  return data
 }
 const int=async()=>new DataView(await read(4)).getUint32(0)
 const magic=utf8.decode(await read(4))
 if(magic==='DTR1')throw Error('这是旧版加密存档。请在旧版导出单圈 JSON，再导入这里。')
 if(magic!=='DTR2')bad()
 const count=await int(),laps=[],sessions=new Map()
 if(!count||count>(blob.size-8)/32)bad()
 for(let i=0;i<count;i++){
  let raw
  try{raw=await unpack(await read(await int()))}catch{bad()}
  const lap=raw?.kind==='timing'?acceptTiming(raw):acceptLap(raw)
  const session=typeof raw.session==='string'?raw.session.slice(0,128):''
  if(!sessions.has(session))sessions.set(session,uid())
  lap.session=sessions.get(session);lap.src='import'
  if(Number.isSafeInteger(raw.stamp)&&raw.stamp>0&&raw.stamp<8640000000000000)lap.stamp=raw.stamp
  laps.push(compactLap(lap))
 }
 if(pos!==blob.size)bad()
 return laps
}
export function duplicate(a,b){
 if(a.kind==='timing'||b.kind==='timing')return a.kind===b.kind&&a.num===b.num&&a.time===b.time&&a.stamp===b.stamp&&group(a)===group(b)
 if(a.num!==b.num||Math.abs(a.time-b.time)>.00001||!same(a,b)||a.rows.length!==b.rows.length)return false
 return a.rows.every((p,i)=>{const q=b.rows[i];return Math.abs(p.p-q.p)<1e-6&&p.t===q.t&&p.v===q.v&&p.s===q.s&&Math.abs(p.b-q.b)<1e-8&&Math.abs(p.g-q.g)<1e-8})
}
// Only IDs present at confirmation time may be removed. A failed disk operation
// keeps its entry visible, including any new lap that arrived during the write.
export async function deleteSelected(rows,ids,remove=id=>db('delete',id)){
 const deleted=new Set(),failed=new Set()
 const selected=rows.filter(l=>ids.has(l.id)&&l.src!=='demo')
 for(const lap of selected){
  try{await remove(lap.id);deleted.add(lap.id);hot.delete(lap)}
  catch{failed.add(lap.id)}
 }
 return {deleted,failed}
}
