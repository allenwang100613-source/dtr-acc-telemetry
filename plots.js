import {T} from './i18n.js'
import {clamp,lerp,at,plane,fixed,delta,indexAt} from './engine.js'
const RED='#ff514b',CYAN='#43d9f9',GREEN='#34dda2',SLATE='#c6cdd7',GOLD='#ffac44'
function bounds(z){
 let lo=Infinity,hi=-Infinity
 for(const v of z){lo=Math.min(lo,v);hi=Math.max(hi,v)}
 return [lo,hi-lo||1]
}
export function setup(can){
 let d=Math.min(window.devicePixelRatio||1,2.5),w=can.clientWidth,h=can.clientHeight
 can.width=Math.round(w*d);can.height=Math.round(h*d)
 const c=can.getContext('2d');c.scale(d,d);c.lineCap='round';c.lineJoin='round'
 return [c,w,h]
}
function line(c,arr,stroke,width,offset=0){
 c.beginPath()
 for(let i=0;i<arr.length;i++){let [x,y]=arr[i];if(!i)c.moveTo(x,y+offset);else c.lineTo(x,y+offset)}
 c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function project(lap,w,h,start,end,zoom,detail){
 const axis=plane(lap.rows)
 if(!axis)return null
 let [ax,ay]=lap.demo?['x','z']:axis
 let rows=lap.rows.filter(r=>isFinite(r[ax])&&isFinite(r[ay])&&r.p>=start&&r.p<=end)
 if(rows.length<3)return null
 const pts=rows.map(r=>[r[ax],r[ay]])
 let a=0
 if(lap.demo)a=-Math.PI/2-.42
 else{
  const u=pts.reduce((s,p)=>s+p[0],0)/pts.length,v=pts.reduce((s,p)=>s+p[1],0)/pts.length
  let xx=0,xy=0,yy=0;for(let [x,y] of pts){xx+=(x-u)**2;xy+=(x-u)*(y-v);yy+=(y-v)**2}
  a=-.5*Math.atan2(2*xy,xx-yy)
 }
 const rot=(x,y)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]
 const pp=pts.map(p=>rot(...p)),[u,dx]=bounds(pp.map(r=>r[0])),[v,dy]=bounds(pp.map(r=>r[1]))
 let padX=w<500?37:Math.max(w*.083,55),padT=detail?28:w<500?82:95,padB=detail?28:w<500?76:87
 const bw=Math.max(40,w-padX*2),bh=Math.max(30,h-padT-padB)
 let sx=bw/dx,sy=bh/dy
 if(!lap.demo||detail){sx=sy=Math.min(sx,sy)}
 let trans=r=>{
  let [x,y]=rot(r[ax],r[ay])
  return [(x-u-dx/2)*sx*zoom+w/2,(y-v-dy/2)*sy*zoom+(h+padT-padB)/2]
 }
 return trans
}
export function trackMap(can,{lap,ref,corners=[],selected,mode='delta',p,zoom=1,offset=[0,0],onPick,detail=false,start=0,end=1}){
 const [c,w,h]=setup(can),small=w<500
 if(!w||!h)return
 const projection=project(lap,w,h,start,end,zoom,detail),n=detail?240:1000
 const points=(l,t)=>{
   let r=at(l.rows,t)
   if(!projection)return [w*.08+(t-start)/(end-start)*.84*w,h*.52]
   let pt=projection(r);return [pt[0]+offset[0],pt[1]+offset[1]]
 }
 const point=t=>points(lap,t)
 const data=Array.from({length:n+1},(_,i)=>lerp(start,end,i/n))
 let path=data.map(point),thick=detail?3:small?5.5:clamp(w/91,7.5,11)
 if(path.some(a=>!a.every(Number.isFinite))){
   c.fillStyle=SLATE;c.textAlign='center';c.font='14px sans-serif';c.fillText(T('当前圈缺少位置数据'),w/2,h/2);return
 }
 if(!projection){
   c.fillStyle=SLATE;c.textAlign='center';c.font='14px sans-serif';c.fillText(T('无坐标 · 按赛道距离显示'),w/2,h/2-52)
 }
 if(projection&&mode==='line'&&ref&&plane(ref.rows)){
  let b=data.map(t=>points(ref,t))
  if(b.every(q=>q.every(Number.isFinite))){line(c,b,CYAN,detail?4:9);line(c,path,'#11151c',detail?4.8:5);line(c,path,RED,detail?2.8:3.5)}
 }else{
  c.save();c.shadowBlur=10;c.shadowColor='#050608';c.shadowOffsetY=4
  line(c,path,'#040507',thick+5,2);c.restore()
  line(c,path,'#34373d',thick+3)
  const dt=x=>at(lap.rows,x).t-at(ref.rows,x).t
  let colors=data.map(t=>{
    const r=at(lap.rows,t)
    if(mode==='v')return r.v<130?RED:r.v<195?GOLD:r.v<235?'#80d6fe':GREEN
    if(mode==='inputs'||!ref)return r.b>.08?RED:r.g>.5?GREEN:SLATE
    const diff=dt(Math.min(1,t+.013))-dt(Math.max(0,t-.013))
    return diff<-.009?GREEN:diff>.055?RED:diff>.014?GOLD:SLATE
  })
  for(let i=0;i<n;){
    let j=i+1;while(j<n&&colors[j]===colors[i])j++
    let sec=path.slice(i,j+1)
    c.save()
    if(colors[i]!==SLATE){c.shadowColor=colors[i]+'55';c.shadowBlur=9}
    line(c,sec,colors[i],thick)
    c.restore();i=j
  }
  if(projection){
   for(let t of [.062,.285,.567,.79,.955]){
    if(t<=start||t>=end)continue
    const [x,y]=point(t),[u,v]=point(t+.005)
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));c.scale(thick/9,thick/9)
    line(c,[[-3,-3],[.5,0],[-3,3]],'#191c22',1.7)
    c.restore()
   }
  }
 }
 if(!detail&&projection){
  const [x,y]=point(0),[u,v]=point(.003)
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));let f=thick/3
  for(let i=-2;i<2;i++)for(let j=-2;j<2;j++){c.fillStyle=(i+j)%2?'#0a0c10':'white';c.fillRect(i*f,j*f,f+.15,f+.15)}
  c.restore()
  if(lap.demo){
   c.save();c.translate(x-4,y-34);c.fillStyle='#eff2f6';c.fillRect(0,0,1.4,20)
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){c.fillStyle=(i+j)%2?'#1b1f23':'#eff2f6';c.fillRect(1+i*3.6,1+j*3.6+Math.sin(i*1.15),3.7,3.8)}
   c.restore()
  }
 }
 const hits=[]
 let offsets=[[9,24],[-8,-24],[-10,23],[27,5],[-25,1],[-21,-18],[8,-24],[-17,23],[0,-24],[15,23],[20,-16]]
 let occupied=[]
 if(!detail){
  const list=[...corners].sort((a,b)=>+(b.id===selected?.id)-+(a.id===selected?.id))
  for(let t of list){
    const [x,y]=point(t.p),chosen=t.id===selected?.id,idx=Number(t.id.slice(1))-1
    let vec=lap.demo&&projection&&offsets[idx]?offsets[idx]:[0,(idx%2?1:-1)*24]
    let dx=vec[0],dy=vec[1]
    if(small){dx*=.84;dy*=.85}
    let X=clamp(x+dx,19,w-19),Y=clamp(y+dy,18,h-18)
    if(x<0||x>w||y<0||y>h)continue
    hits.push({x,y,t},{x:X,y:Y,t})
    if(!chosen&&occupied.some(a=>Math.abs(a[0]-X)<33&&Math.abs(a[1]-Y)<18))continue
    occupied.push([X,Y])
    c.save()
    c.textAlign='center';c.textBaseline='middle';c.font='bold '+(small?12:14)+'px Arial,sans-serif'
    if(chosen){
      const wi=t.id.length>2?42:34
      c.fillStyle='#fa4039';c.beginPath();c.roundRect(X-wi/2,Y-11,wi,22,5);c.fill()
    }else{
      c.lineWidth=3;c.strokeStyle='#13161b';c.strokeText(t.id,X,Y+.5)
    }
    c.fillStyle=chosen?'white':'#d5dae1';c.fillText(t.id,X,Y+.5);c.restore()
  }
 }
 const pin=(t,focus=false)=>{
   let [x,y]=point(clamp(t,start,end))
   if(!Number.isFinite(x+y))return
   const r=small?6:8
   c.save();c.shadowBlur=16;c.shadowColor='#ff473b';dot(c,x,y,r*2.2,'#ff463a33');dot(c,x,y,r+1,'white');dot(c,x,y,r-2,RED);if(!focus)dot(c,x,y,2.3,'white');c.restore()
 }
 if(p!=null)pin(p,detail)
 if(onPick)can.onclick=e=>{
   let rect=can.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
   const d=pt=>(pt.x-x)**2+(pt.y-y)**2
   let hit=hits.sort((a,b)=>d(a)-d(b))[0]
   if(hit&&d(hit)<20**2){onPick(hit.t.p,hit.t);return}
   let q=0,dist=Infinity
   path.forEach(([u,v],i)=>{let diff=(x-u)**2+(y-v)**2;if(diff<dist){dist=diff;q=i}})
   if(dist<40**2)onPick(data[q])
 }
 return point
}
export function channels(cur,ref){
 let maxV=0,maxS=0
 for(let l of [cur,ref])if(l)for(let r of l.rows){maxV=Math.max(maxV,r.v);maxS=Math.max(maxS,Math.abs(r.s*100))}
 const ms=Math.max(10,Math.ceil(maxS/10)*10)
 return [['v','车速','km/h',0,Math.ceil(maxV/50)*50||300,1],['b','刹车','%',0,100,100],['g','油门','%',0,100,100],['s','转向','%',-ms,ms,100],['gear','挡位','',0,7,1],['rpm','转速','rpm',0,10000,1],['tc','TC 介入','',0,1,1],['abs','ABS 介入','',0,1,1],['clutch','离合','%',0,100,100]]
}
export function curves(canvas,cur,ref,start,end,chans){
 const [c,w,h]=setup(canvas),W=w,H=h/chans.length
 if(!w||!h)return
 const num=w<520?4:w<820?6:10
 for(let i=0;i<=num;i++){const x=i*w/num;c.fillStyle='#ffffff11';c.fillRect(x,0,1,h)}
 for(let i=0;i<chans.length;i++){
   let [key,label,unit,min,max,f]=chans[i],top=i*H
   const y=v=>top+H-12-(H-24)*clamp((v-min)/(max-min))
   for(let j=0;j<3;j++){
     let Y=y(lerp(min,max,j/2));c.fillStyle='#ffffff12';c.fillRect(0,Math.round(Y),w,1)
   }
   c.fillStyle='#ffffff18';c.fillRect(0,top,w,1)
   for(let lap of [ref,cur]){
     if(!lap||lap.rows.every(r=>r[key]==null))continue
     const rows=lap.rows,begin=indexAt(rows,start),finish=indexAt(rows,end)
     const pts=[[0,y((at(rows,start)[key]||0)*f)]]
     let step=Math.max(1,Math.floor((finish-begin)/w/3))
     for(let j=begin;j<finish;j+=step){
      const r=rows[j];pts.push([(r.p-start)/(end-start)*W,y((r[key]||0)*f)])
     }
     pts.push([W,y((at(rows,end)[key]||0)*f)])
     c.save()
     if(lap===cur&&key==='v'){
      const gradient=c.createLinearGradient(0,top,0,top+H);gradient.addColorStop(0,'#ff4b4230');gradient.addColorStop(1,'#ff4b4200')
      c.beginPath();c.moveTo(0,top+H);for(const [x,Y] of pts)c.lineTo(x,Y);c.lineTo(W,top+H);c.fillStyle=gradient;c.fill()
     }
     if(lap===cur){line(c,pts,RED,2.15)}
     else{line(c,pts,CYAN,2.15)}
     c.restore()
   }
   if(ref){
     const a=cur.rows,b=ref.rows,pts=[]
     for(let x=0;x<=w;x+=1.3){
       const q=lerp(start,end,x/w),v=at(b,q)[key],curV=at(a,q)[key]
       if(v==null||curV==null)continue
       if(Math.abs(y(v*f)-y(curV*f))<2.2)pts.push([x,y(v*f)])
       else if(pts.length>1){c.save();c.setLineDash([5,6]);line(c,pts,CYAN,1.5);c.restore();pts.length=0}
       else pts.length=0
     }
     if(pts.length>1){c.save();c.setLineDash([5,6]);line(c,pts,CYAN,1.5);c.restore()}
   }
 }
}
export function spark(lap,ref){
 if(!ref)return ''
 let arr=Array.from({length:101},(_,i)=>at(lap.rows,i/100).t-at(ref.rows,i/100).t),[min,max]=bounds(arr)
 let d=arr.map((y,i)=>i+','+fixed(34-30*(y-min)/max,1)).join(' ')
 return '<svg class="spark" viewBox="0 0 100 37" preserveAspectRatio="none"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#shade)" points="0,37 '+d+' 100,37"/><polyline points="'+d+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"/></svg>'
}
