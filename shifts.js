import {at,clamp} from './engine.js'
export function changes(l){
 if(!l)return []
 let out=[],last
 for(let i=0;i<l.rows.length;i++){
  const r=l.rows[i]
  if(!Number.isInteger(r.gear)||r.gear<1||r.gear>9)continue
  if(last&&r.gear!==last.gear){
   const from=last.gear,to=r.gear,prev=out.at(-1)
   out.push({from,to,p:r.p,t:r.t,v:r.v,rpm:last.rpm,post:r.rpm,up:to>from,quick:!!(prev&&prev.from===to&&prev.to===from&&r.t-prev.t<.85),braking:r.b>.1})
  }
  last=r
 }
 return out
}
export function shifts(l,ref,turns){
 const a=changes(l),b=changes(ref)
 if(!a.length&&!b.length)return []
 let paired=new Map(),used=new Set(),options=[]
 for(let r of a)for(let s of b){const dist=Math.abs(r.p-s.p)*l.len;if(r.from===s.from&&r.to===s.to&&dist<170)options.push({r,s,dist})}
 for(let {r,s} of options.sort((x,y)=>x.dist-y.dist))if(!paired.has(r)&&!used.has(s)){paired.set(r,s);used.add(s)}
 const make=(x,y)=>{
   const q=x||y,p=q.p,turn=turns.find(t=>p>=t.lo&&p<t.hi),d=x&&y?(x.p-y.p)*l.len:null
   const dt=x&&y?x.t-at(l.rows,y.p).t:null
   const tag=x?.quick?'快速反向换挡':!ref||!a.length||!b.length?'单圈记录':!x?'仅参考圈':!y?'仅本圈':Math.abs(d)<4?'接近':d>0?'偏晚':'偏早'
   return {x,y,p,up:q.up,turn,d,dt,tag,from:q.from,to:q.to}
 }
 return [...a.map(r=>make(r,paired.get(r))),...b.filter(r=>!used.has(r)).map(r=>make(null,r))].sort((a,b)=>a.p-b.p)
}
export function sectors(lap){
 const a=lap.rows,first=a.find(x=>x.sector===1),second=a.find(x=>x.sector===2)
 if(!first||!second||first.t>=second.t||first.t<1||second.t>=lap.time)return null
 return [first.t,second.t-first.t,lap.time-second.t]
}
export function ideal(laps){
 const s=laps.filter(l=>l.valid).map(sectors).filter(Boolean)
 return s.length?[0,1,2].map(i=>Math.min(...s.map(r=>r[i]))):null
}
export function metrics(l){
 let full=0,coast=0,abs=0,tc=0,peak=0,trail=0
 for(let i=1;i<l.rows.length;i++){
   let r=l.rows[i],dt=clamp((r.t-l.rows[i-1].t),0,.5)
   if(r.g>.97)full+=dt
   if(r.g<.05&&r.b<.05)coast+=dt
   if(r.abs)abs+=dt
   if(r.tc)tc+=dt
   if(r.b>.05&&r.b<.8&&Math.abs(r.s)>.06)trail+=dt
   peak=Math.max(r.v,peak)
 }
 return [peak,full*100/l.time,coast,trail,l.rows.some(r=>r.abs!=null)?abs:null,l.rows.some(r=>r.tc!=null)?tc:null]
}
