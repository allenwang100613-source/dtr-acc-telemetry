import {circuit} from './tracks.js'
// Distances are matched by ACC's normalized spline, never by elapsed time.
export const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
export const lerp=(a,b,t)=>a+(b-a)*t
export const fixed=(x,n=0)=>Number.isFinite(x)?x.toFixed(n):'—'
export const delta=(s,n=3)=> (s>=.5*10**-n?'+':'')+fixed(Math.abs(s)<.5*10**-n?0:s,n)
export function clock(t){
 if(t==null||!Number.isFinite(t)||t<0)return '–:––.–––'
 const ms=Math.round(t*1000)
 return Math.floor(ms/60000)+':'+String(Math.floor(ms%60000/1000)).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')
}
export function indexAt(a,p,key='p'){
 let l=0,h=a.length-1
 while(l<h){let i=(l+h)>>1;if(a[i][key]<p)l=i+1;else h=i}
 return l
}
const continuous=['p','t','b','g','s','v','x','y','z','rpm','clutch','yaw']
export function at(a,p,key='p'){
 const i=indexAt(a,p,key)
 if(!i||a[i][key]<=p)return a[i]
 const l=a[i-1],r=a[i],q=(p-l[key])/(r[key]-l[key]||1),s={...(q<.5?l:r)}
 for(const k of continuous)if(Number.isFinite(l[k])&&Number.isFinite(r[k]))s[k]=lerp(l[k],r[k],q)
 return s
}
export const isMonza=track=>/^monza(?:[_ -]\d{4})?$/i.test(track)
export const uid=()=>globalThis.crypto?.randomUUID?.()??Date.now()+'-'+Math.random()
export const group=l=>JSON.stringify([l.track.trim().toLowerCase(),l.car.trim().toLowerCase(),!!l.wet,!!l.demo])
export const same=(a,b)=>group(a)===group(b)&&Math.abs(a.len/b.len-1)<.04
export const best=(list,cur)=>list.filter(x=>x.valid&&x.id!==cur.id&&same(x,cur)).sort((x,y)=>x.time-y.time)[0]
export const monza=[[890,'Rettifilo'],[963,'Rettifilo'],[1390,'Curva Grande'],[2070,'Roggia'],[2140,'Roggia'],[2490,'Lesmo 1'],[2830,'Lesmo 2'],[3830,'Ascari'],[3950,'Ascari'],[4070,'Ascari'],[5030,'Parabolica']]
export function plane(rows){
 const pts=rows.filter(r=>Number.isFinite(r.x)&&Number.isFinite(r.z))
 if(pts.length<.8*rows.length||pts.length<3)return null
 const axes=['x','z','y'].map(k=>{
   let mi=Infinity,ma=-Infinity
   for(let r of pts)if(Number.isFinite(r[k])){mi=Math.min(mi,r[k]);ma=Math.max(ma,r[k])}
   return [k,ma-mi]
 }).sort((a,b)=>b[1]-a[1])
 return axes[1][1]>25?[axes[0][0],axes[1][0]]:null
}
export function distance(rows){
 let d=0
 for(let i=1;i<rows.length;i++)d+=(rows[i-1].v+rows[i].v)/7.2*(rows[i].t-rows[i-1].t)
 return Math.round(d/Math.max(.001,rows.at(-1).p-rows[0].p))
}
export function readable(s){return String(s||'').replace(/_/g,' ').replace(/\b(gt\d|bmw|amg|audi|r|lms|nsx|ii|iii|m\d|amr)\b/ig,x=>x.toUpperCase()).replace(/\b[a-z]/g,x=>x.toUpperCase())}
export function circuitName(track){return circuit(track)?.cn||readable(track)}
export const carName=c=>c==='porsche_992_gt3_r'?'Porsche 911 GT3 R (992)':readable(c)
export function acceptLap(d){
 const bad=msg=>{throw Error(msg)}
 if(!d||typeof d.car!=='string'||typeof d.track!=='string'||!d.car.trim()||!d.track.trim()||[d.car,d.track].some(s=>s.length>80||/^[=+@-]|[,\r\n]/.test(s.trim())))bad('缺少有效的赛道或车型。')
 if(!Array.isArray(d.rows)||d.rows.length<80||d.rows.length>110000)bad('每圈需要 80 至 110000 个采样点。')
 const rows=[]
 let valid=d.valid!==false&&d.valid!==0
 for (const s of d.rows){
   if(!s||!['p','t','b','g','s','v'].every(k=>Number.isFinite(s[k]))||s.t<0||s.t>3600||s.p<0||s.p>1||s.b<0||s.b>1||s.g<0||s.g>1||Math.abs(s.s)>12||s.v<0||s.v>550)bad('遥测值超出范围，请检查单位和列名。')
   let prev=rows.at(-1)
   if(prev&&(s.p<prev.p||s.t<prev.t||s.p-prev.p>.035||s.t-prev.t>4))bad('圈内采样顺序错误或数据中断。请导入单个完整圈。')
   if(s.valid===false||s.valid===0||s.pit||s.ai)valid=false
   const r={}
   for(const k of [...continuous,'gear','tc','abs','sector','air','road','fuel','grip','wet','maxrpm','tcLevel','absLevel','tcCut','map','bb','rainTyres','rain'])if(Number.isFinite(s[k])&&Math.abs(s[k])<1e7)r[k]=s[k]
   for(const k of ['psi','temp','brakeTemp'])if(Array.isArray(s[k])&&s[k].length===4&&s[k].every(x=>Number.isFinite(x)&&Math.abs(x)<10000))r[k]=s[k].slice()
   if(prev&&prev.p===s.p)rows.pop()
   rows.push(r)
 }
 if(rows.length<80||rows[0].p>.01||rows[0].t>1.5||rows.at(-1).p<.99)bad('数据没有覆盖起终点，请完成一整圈。')
 let time=d.time??rows.at(-1).t
 if(!Number.isFinite(time)||time<10||time>3600||Math.abs(time-rows.at(-1).t)>1.5||time<rows.at(-1).t-.2)bad('圈速与采样时间不符。')
 if(rows[0].p>0)rows.unshift({...rows[0],t:0,p:0})
 else rows[0].t=0
 while(rows.length>2&&rows.at(-1).t>time)rows.pop()
 if(rows.at(-1).p<1)rows.push({...rows.at(-1),p:1,t:time})
 else rows.at(-1).t=time
 const id=circuit(d.track)?.id||d.track.trim()
 const len=isMonza(id)?5793:d.len??distance(rows)
 if(!Number.isFinite(len)||len<300||len>50000)bad('赛道长度异常。')
 return {id:uid(),estimated:!!d.estimated,note:typeof d.note==='string'?d.note.slice(0,600):'',track:id,car:d.car.trim(),num:Number.isInteger(d.num)&&d.num>0&&d.num<10000?d.num:1,wet:!!d.wet,valid,time,len,rows,stamp:Date.now(),demo:d.demo===true}
}
export function parseFile(text,name){
 text=text.replace(/^\uFEFF/,'').trim()
 if(name.toLowerCase().endsWith('.csv')){
   let count=0
   for(let i=0;i<text.length;i++)if(text.charCodeAt(i)===10&&++count>110000)throw Error('每圈需要 80 至 110000 个采样点。')
   if(text.indexOf('\n')>4096)throw Error('CSV 列名不匹配，请使用示例模板。')
   const [head,...rest]=text.split(/\r?\n/),keys=head.split(',').map(x=>x.trim()),table=rest.filter(x=>x.trim()).map(line=>{
     const a=line.split(',').map(x=>x.trim()),obj=Object.create(null)
     keys.forEach((k,i)=>{if(a[i])obj[k]=a[i]})
     return obj
   })
   if(!table.length)throw Error('没有读取到数据。')
   const v=table[0],len=+v.length_m||+table.at(-1).distance_m
   if(!['time_s','speed_kmh','distance_m','throttle_pct','brake_pct','steer','track','car'].every(k=>keys.includes(k)))throw Error('CSV 列名不匹配，请使用示例模板。')
   return [acceptLap({car:v.car,track:v.track,len,num:+v.lap,wet:v.wet==='1',demo:v.demo==='1',rows:table.map(r=>({t:+r.time_s,v:+r.speed_kmh,p:+r.distance_m/len,g:+r.throttle_pct/100,b:+r.brake_pct/100,s:+r.steer,x:+r.x,y:+r.y,z:+r.z,gear:+r.gear,rpm:+r.rpm,sector:+r.sector,tc:+r.tc_active,abs:+r.abs_active,tcLevel:+r.tc,absLevel:+r.abs,tcCut:+r.tc2,map:+r.engine_map,bb:+r.bb_raw,fuel:+r.fuel,valid:r.valid!=='0'}))})]
 }
 let data
 try{data=JSON.parse(text)}catch{throw Error('JSON 无法解析，请使用 DTR 导出的单圈数据。')}
 if(data?.format!=='dtr-1')throw Error('不支持该 JSON 文件，请使用 DTR 导出的圈速。')
 return [acceptLap(data.lap)]
}
export function csv(lap){
 return 'track,car,lap,length_m,time_s,distance_m,speed_kmh,throttle_pct,brake_pct,steer,x,z,valid,wet,demo,y,gear,rpm,sector,tc_active,abs_active,tc,abs,tc2,engine_map,bb_raw,fuel\n'+lap.rows.map(r=>[lap.track,lap.car,lap.num,lap.len,r.t,(r.p*lap.len).toFixed(4),r.v,r.g*100,r.b*100,r.s,r.x,r.z,+lap.valid,+lap.wet,+lap.demo,r.y,r.gear,r.rpm,r.sector,r.tc,r.abs,r.tcLevel,r.absLevel,r.tcCut,r.map,r.bb,r.fuel].join(',')).join('\n')
}
// Keep a partial out-lap for the live display only. Only a verified wrap commits a lap.
export class Recorder{
 constructor(){this.reset()}
 reset(){this.key='';this.rows=[];this.last=null;this.ready=false;this.message='等待通过起点';this.dirty=false}
 feed(s,meta){
   const key=JSON.stringify([meta.car,meta.track,s.session,s.sid])
   if(key!==this.key){this.reset();this.key=key}
   if(!Number.isFinite(s.p)||s.p<0||s.p>1||s.t<0||s.t>3600)return
   let prev=this.last,lap
   if(prev&&prev.p>.94&&s.p<.06){
     const old=this.rows
     if(this.ready&&old.length>=80&&old[0].p<.01&&prev.p>.99){
       const official=[s.last].find(t=>t>=prev.t-.03&&t<prev.t+.45)
       const tail=prev.v>5?Math.min(.5,(1-prev.p)*distance(old)*3.6/prev.v):0
       try{lap=acceptLap({...meta,num:Math.max(1,old[Math.floor(old.length/2)].laps+1),wet:old.some(r=>r.wet),valid:!this.dirty,time:official??(prev.t+tail),rows:old});lap.estimated=official==null;this.message=lap.valid?'已记录完整圈':'已保存无效圈'}catch{this.message='上一圈数据不完整，已跳过'}
     }
     this.rows=[];this.dirty=false;this.ready=true;prev=null;this.last=null
   }
   if(s.t>1.5&&s.p<.006&&!prev)return lap
   if(prev&&(s.p<prev.p-.025||s.p>prev.p+.035||s.t>prev.t+4||s.t<prev.t-1&&s.p>.01)){
     this.rows=[];this.dirty=false;this.ready=false;this.message='检测到跳转，等待下一圈';prev=null;this.last=null
   }
   if(!prev&&s.p<.005&&s.t<1.2){this.ready=true;if(!lap)this.message='正在采集'}
   if(s.pit||!s.valid||s.ai)this.dirty=true
   if(prev&&(s.p<=prev.p||s.t<prev.t)){return lap}
   if(this.rows.length>=110000){this.reset();return lap}
   this.rows.push(s);this.last=s;return lap
 }
}
export function turns(lap){
 const {rows:a,len:L}=lap
 if(isMonza(lap.track))return monza.map(([d,name],i)=>({p:d/L,name,id:'T'+(i+1)}))
 const n=clamp(Math.round(L/4),150,8000),w=Array.from({length:n+1},(_,i)=>Math.abs(at(a,i/n).s))
 const sm=w.map((x,i)=> (x+(w[i-2]??x)+(w[i-1]??x)+(w[i+1]??x)+(w[i+2]??x))/5)
 const med=[...sm].sort((a,b)=>a-b)[Math.floor(n*.94)]
 const peaks=[]
 for(let i=2;i<n-2;i++){
   if(sm[i]>=Math.max(.025,.25*med)&&sm[i]>=sm[i-1]&&sm[i]>sm[i+1])peaks.push({p:i/n,q:sm[i]})
 }
 const matches=[]
 for(const r of peaks.sort((a,b)=>b.q-a.q)){
   if(!matches.some(x=>Math.abs(r.p-x.p)*L<85))matches.push(r)
 }
 if(!matches.length){
   let last=-1
   for(let r of a)if(r.b>.2&&r.p>last+.01){matches.push({p:Math.min(.99,r.p+80/L)});last=r.p+150/L}
 }
 return matches.slice(0,220).sort((a,b)=>a.p-b.p).map((r,i)=>({...r,id:'C'+(i+1),name:'约 '+fixed(r.p*L)+' m'}))
}
function feature(lap,turn,lo,hi,axis){
 const c=turn.p,L=lap.len,arr=lap.rows.slice(indexAt(lap.rows,lo),indexAt(lap.rows,hi)+1)
 if(!arr.length)arr.push(at(lap.rows,c))
 const core=arr.filter(r=>Math.abs(r.p-c)*L<105)
 const apex=core.length?core:arr
 let steer=0,minV=999,maxB=0,br,gas,release,cor=0,dir=0,coast=0,releaseStart,peak,rate=0,rot=0,slip=0
 const maxSteer=apex.reduce((a,r)=>Math.abs(r.s)>Math.abs(a.s)?r:a,apex[0])
 for(let r of apex){steer=Math.max(steer,Math.abs(r.s));minV=Math.min(minV,r.v);rot=Math.max(rot,Math.abs(r.yaw||0))}
 let lastSteer=apex[0].s
 for(let i=1;i<apex.length;i++){
   const s=apex[i].s,d=s-lastSteer
   if(Math.abs(d)>Math.max(.037,.18*steer)){
    if(dir!==0&&dir!==Math.sign(d))cor++
    dir=Math.sign(d);lastSteer=s
   }
 }
 const vr=at(lap.rows,c)
 for(let i=0;i<arr.length;i++){
   const r=arr[i],prev=arr[i-1]||r
   if(r.p<=c){
     if(r.b>maxB){maxB=r.b;peak=r}
     if(!br&&r.b>=.1&&i>0&&prev.b<.1&&at(lap.rows,Math.min(hi,r.p+3/L)).b>.1)br=r
     if(r.b>.45)releaseStart=r
     if(r.b<.05&&r.g<.05&&r.v>40)coast+=Math.min(.1,r.t-prev.t)
   }
   if(br&&r.b<.06&&prev.b>=.06)release=r
   if((r.p>=c-25/L)&&!gas&&r.g>=.35&&at(lap.rows,Math.min(hi,r.p+7/L)).g>.32)gas=r
 }
 if(maxB<.25)br=null
 if(release&&releaseStart&&release.t>releaseStart.t)rate=release.t-releaseStart.t
 if(axis){
  const [x,z]=axis,A=at(lap.rows,c-6/L),B=at(lap.rows,c+6/L)
  if([A[x],A[z],B[x],B[z]].every(Number.isFinite))slip=Math.atan2(B[z]-A[z],B[x]-A[x])
 }
 return {steer,sign:Math.sign(maxSteer.s),minV,br,gas,release,rate,cor,coast,rot,peak,vr,maxB,slip}
}
export function compare(cur,ref,tune={brake:5,steer:14,gas:6}){
 const corners=turns(ref||cur),L=cur.len,axis=plane((ref||cur).rows)
 const diff=p=>at(cur.rows,p).t-at((ref||cur).rows,p).t
 return corners.map((corner,i)=>{
   const p=corner.p,lo=i?(p+corners[i-1].p)/2:0,hi=i===corners.length-1?1:(p+corners[i+1].p)/2
   const start=Math.max(lo,p-310/L),end=Math.min(hi,p+210/L)
   const a=feature(cur,corner,start,end,axis),b=ref?feature(ref,corner,start,end,axis):a,loss=diff(hi)-diff(lo)
   const entry=a.br&&b.br?(a.br.p-b.br.p)*L:null
   const gas=a.gas&&b.gas?(a.gas.p-b.gas.p)*L:null
   const steer=b.steer>.018?(a.steer/b.steer-1)*100:null
   const line=axis&&[...axis].every(k=>Number.isFinite(a.vr[k])&&Number.isFinite(b.vr[k]))?Math.abs((a.vr[axis[1]]-b.vr[axis[1]])*Math.cos(b.slip)-(a.vr[axis[0]]-b.vr[axis[0]])*Math.sin(b.slip)):null
   const tips=[]
   const tip=(kind,title,detail,point=p)=>tips.push({kind,title,detail,point})
   if(ref){
     const es=Math.round(Math.abs(entry))
     if(Math.abs(entry)>=tune.brake){
       const early=entry<0
       tip('brake',early?'刹车过早':'刹车偏晚',(early?'早':'晚')+' '+es+' m 制动，试着'+(early?'延后':'提前')+' '+Math.min(5,Math.ceil(es/2))+' m 刹车。',a.br.p)
     }
     if(a.sign!==b.sign&&a.steer>.05&&b.steer>.05)tip('wheel','转向方向不同','最大转向的方向相反，先核对入弯点和反打时机。')
     if(a.cor>=b.cor+2)tip('wheel','方向修正频繁','比参考圈多修正约 '+(a.cor-b.cor)+' 次，试着一次平顺转入。')
     if(steer>tune.steer&&a.steer-b.steer>.022){
       const push=a.rot>0&&b.rot>0&&a.rot<.91*b.rot&&Math.abs(a.minV-b.minV)<8
       tip('wheel',push?'疑似推头':'转向过多','峰值高 '+fixed(steer)+'%，'+(push?'车身转动反而更慢，试着降低入弯速度。':'减少弯中补方向。'))
     }else if(steer< -tune.steer&&b.steer-a.steer>.022){
       const slide=a.rot>b.rot*1.25&&b.rot>.1&&a.cor>b.cor
       tip('wheel',slide?'疑似甩尾':'转向偏少','转向峰值低了 '+fixed(-steer)+'%，'+(slide?'车身转得更快，试着柔和给油。':'对照走线检查是否转入太晚。'))
     }
     if(gas>=tune.gas)tip('gas','给油偏晚','晚约 '+fixed(gas)+' m 给油，回正时逐步加油。',a.gas.p)
     else if(gas<=-tune.gas&&a.gas.p<end-6/L)tip('gas','给油偏早','比参考圈早约 '+fixed(-gas)+' m 给油，留意出弯是否推向外侧。',a.gas.p)
     if(a.rate&&b.rate&&a.rate+.16<b.rate)tip('brake','松刹过快','从中等压力到松开快了 '+fixed(b.rate-a.rate,2)+' s，试着随转向逐步松刹。',a.release.p)
     if(a.coast>b.coast+.29)tip('gas','滑行时间偏长','入弯多滑行 '+fixed(a.coast-b.coast,2)+' s，缩短松油到制动的空档。')
     if(line>1.2&&line<35)tip('line','弯心走线偏移','弯心附近横向相差约 '+fixed(line,1)+' m，检查转入点和切弯位置。')
     if(a.minV<b.minV-4)tip('line','弯速偏低','弯速低 '+fixed(b.minV-a.minV)+' km/h，检查刹车力度。')
   }
   if(!tips.length)tip('line',!ref?'单圈数据':loss<-.02?'此段更快':'节奏接近',!ref?'选择另一圈后即可比较。':loss<-.02?'保留这段走线，观察出口的车速。':'输入差异较小，保持当前节奏。')
   return {...corner,...tips[0],tips,lo,hi,start,end,loss,a,b,line,entry,gas,steer}
 })
}
