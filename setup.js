import {at,clamp,indexAt,fixed,same} from './engine.js'
export const controls={tcLevel:'TC',absLevel:'ABS',tcCut:'TC2 / Cut',bb:'前制动比 BB',map:'发动机地图'}
export function median(a){
 const b=a.filter(Number.isFinite).sort((x,y)=>x-y)
 return b.length?(b[(b.length-1)>>1]+b[b.length>>1])/2:null
}
export const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null
const fmt=(k,x)=>Number.isFinite(x)?k==='bb'?fixed(x,1)+'%':fixed(x):'—'
export function settings(l){
 const a=l.rows,items=[]
 let values={},main={},changes=[]
 for(let [k,name] of Object.entries(controls)){
  const vals=new Map()
  let prev
  for(let r of a){
   if(!Number.isFinite(r[k])||r[k]<0||r[k]>100||k==='bb'&&!r[k])continue
   let v=fmt(k,r[k])
   vals.set(v,(vals.get(v)||0)+1)
   if(prev!=null&&v!==prev)changes.push({p:r.p,from:prev,to:v,name,k})
   prev=v
  }
  const top=[...vals].sort((x,y)=>y[1]-x[1])[0]
  main[k]=top?.[0]||'—'
  values[k]=vals.size>1?'变化':main[k]
  items.push({name,k,first:main[k],changed:vals.size>1,values:[...vals.keys()]})
 }
 return {values,main,items,changes:changes.sort((x,y)=>x.p-y.p)}
}
export function stats(l){
 let start=l.rows[0],end=l.rows.at(-1),a=l.rows
 const avg=k=>mean(a.map(r=>r[k]).filter(Number.isFinite))
 const tyres=[0,1,2,3].map((i)=>{
   let wheel={}
   for(let k of ['psi','temp','brakeTemp']){
    let x=a.map(r=>r[k]?.[i]).filter(Number.isFinite)
    wheel[k]=mean(x);if(k==='brakeTemp'&&x.length)wheel.peak=x.reduce((a,b)=>Math.max(a,b),0)
   }
   return wheel
 })
 return {tyres,grip:start.grip,road:avg('road'),air:avg('air'),fuel:start.fuel,used:start.fuel>=end.fuel?start.fuel-end.fuel:null,compound:start.rainTyres==null?'—':start.rainTyres?'湿地胎':'干地胎'}
}
export function windowData(l,turn){
 let a=l.rows,lo=indexAt(a,turn.start),hi=indexAt(a,turn.end)
 let tc=0,abs=0,overlap=0,brake=0,turnIn=null,full=null,second=0,oldGas=0,turnGear=at(a,turn.p).gear,off=false
 let tcFirst=null,absFirst=null
 const exit=at(a,Math.min(1,turn.p+90/l.len)),apex=at(a,turn.p)
 for(let i=Math.max(1,lo);i<=hi;i++){
  const r=a[i],z=a[i-1],dt=clamp(r.t-z.t,0,.25)
  if(r.tc){tc+=dt;tcFirst??=r.p}
  if(r.abs){abs+=dt;absFirst??=r.p}
  if(r.g>.08&&r.b>.08)overlap+=dt
  if(r.b>.1)brake+=Math.max(0,(r.p-z.p)*l.len)
  if(turnIn==null&&r.p<=turn.p&&Math.abs(r.s)>Math.max(.025,Math.abs(apex.s)*.25))turnIn=r.p
  if(r.p>=turn.p){
    if(r.g>.97&&full==null)full=r.p
    oldGas=Math.max(oldGas,r.g)
    if(r.g<oldGas-.22&&oldGas>.5&&!off){second++;off=true;oldGas=r.g}
    if(r.g>.65)off=false
  }
 }
 return {tc:apex.tc==null?null:tc,abs:apex.abs==null?null:abs,overlap,brake,turnIn,full,second,turnGear,exit:exit.v,tcFirst,absFirst,tcLevel:apex.tcLevel,absLevel:apex.absLevel,accel:exit.v-apex.v}
}
export function suggestTurn(a,b){
 const notes=[]
 if(a.turnGear>0&&b?.turnGear>a.turnGear&&a.exit<b.exit-1)notes.push('弯心比参考圈低 '+(b.turnGear-a.turnGear)+' 挡，出口慢 '+fixed(b.exit-a.exit,1)+' km/h。先保持 TC 不变，试一次少降一挡。')
 if(a.tc>.25&&(!b||a.tc>b.tc+.1))notes.push('TC 介入 '+fixed(a.tc,2)+' s。先平顺给油并比较出口速度，再单独测试相邻 TC 档。')
 if(a.abs>.2&&(!b||a.abs>b.abs+.1))notes.push('ABS 介入 '+fixed(a.abs,2)+' s。对照刹车压力和距离，先尝试随车速下降逐步松刹。')
 if(a.overlap>.15)notes.push('刹车和油门同时超过 8% 共 '+fixed(a.overlap,2)+' s，检查踏板死区和脚部衔接。')
 if(a.second>0)notes.push('弯心后再次收油 '+a.second+' 次。检查是否过早给油或需要留更多出弯空间。')
 if(a.turnIn&&b?.turnIn&&Math.abs(a.turnIn-b.turnIn)>.003)notes.push('开始转向的位置不同。对照走线判断入弯时机，先固定刹车点再试。')
 return notes
}
const memo=new WeakMap()
export function overviewFor(l){
 if(!memo.has(l)){
  const s=settings(l),data=stats(l)
  let tc=0,abs=0
  for(let i=1;i<l.rows.length;i++){
   let r=l.rows[i],t=clamp(r.t-l.rows[i-1].t,0,.25)
   if(r.tc)tc+=t;if(r.abs)abs+=t
  }
  memo.set(l,{...s,...data,tc:l.rows[0].tc==null?null:tc,abs:l.rows[0].abs==null?null:abs})
 }
 return memo.get(l)
}
export function pairs(cur,laps,key){
 const s=overviewFor(cur),map=new Map()
 for(let l of laps){
  if(!l.valid||!same(l,cur))continue
  const k=overviewFor(l),v=k.values[key]
  if([v,s.values[key]].some(q=>q==='—'||q==='变化'))continue
  if(k.grip!==s.grip||k.compound!==s.compound||k.road==null||s.road==null||k.fuel==null||s.fuel==null||Math.abs(k.road-s.road)>4||Math.abs(k.fuel-s.fuel)>8)continue
  if(Object.keys(controls).some(other=>other!==key&&(k.values[other]!==s.values[other]||k.values[other]==='变化'||k.values[other]==='—')))continue
  if(!map.has(v))map.set(v,[])
  map.get(v).push(l)
 }
 return [...map].map(([v,group])=>({v,n:group.length,time:median(group.map(l=>l.time)),tc:median(group.map(l=>overviewFor(l).tc)),abs:median(group.map(l=>overviewFor(l).abs)),used:median(group.map(l=>overviewFor(l).used)),group})).sort((x,y)=>x.time-y.time)
}
export function settingAdvice(key,g,info){
 let choices=g.filter(x=>x.n>=3)
 const name=controls[key],v=info.values[key]
 if(v==='—')return '没有可靠的 '+name+' 读数。请核对车型是否支持此项和数据来源。'
 if(v==='变化')return '本圈中途调过 '+name+'。建议保持一套设置跑完整圈，再做单变量比较。'
 if(choices.length>1){
  let a=choices[0],b=choices[1],gap=b.time-a.time
  return name+' '+a.v+' 组的中位圈速比 '+b.v+' 组快 '+fixed(gap,3)+' s。'+(gap<.15?'差距很小，优先选择更稳定的一组。':'建议换个出场顺序复测，排除熟练度和轮胎变化。')
 }
 const note={tcLevel:'先用相同挡位和给油方式，对照出弯 TC 介入秒数和出口速度。',absLevel:'先固定制动点和 BB，比较 ABS 介入时间、制动距离和入弯稳定性。',tcCut:'若车辆支持 TC2，固定 TC，仅改变切扭设置并比较出弯速度。',bb:'先保持 ABS 不变，按游戏仪表调整一小格，比较刹车距离和入弯修正次数。',map:'先固定油量和轮胎，比较每圈耗油与圈速。地图编号的含义取决于车型。'}
 return '当前没有两组各 3 圈的可比记录。'+note[key]+'每组至少跑 3 个有效圈。'
}
export function stability(ls){
 const values=ls.filter(l=>l.valid).map(l=>l.time)
 if(values.length<2)return null
 const avg=mean(values)
 return Math.sqrt(mean(values.map(t=>(t-avg)**2)))
}
