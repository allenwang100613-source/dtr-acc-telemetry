import {Recorder,uid} from './engine.js'
export const local=location.hostname==='127.0.0.1'&&location.port==='18742'
const api='http://127.0.0.1:18742'
export function unpack(r){
 const [p,t,v,b,g,s,x,y,z,rpm,gear,clutch,tc,abs,fl,fr,rl,rr,a,b1,c,d,sector,valid,pit,laps,last,air,road,wet,grip,session,sid,fuel,yaw,ai,coords,tcLevel,absLevel,maxrpm,tcCut,map,bb,bl,br,rlb,rrb,rainTyres,rain,tcRaw,absRaw,tcFlag,absFlag]=r
 return {p,t,v,b,g,s,...(coords?{x,y,z}:{}),rpm,gear,clutch,tc,abs,psi:[fl,fr,rl,rr],temp:[a,b1,c,d],sector,valid,pit,laps,last,air,road,wet,grip,session,sid,fuel,yaw,ai,tcLevel,absLevel,maxrpm,tcCut,map,bb,brakeTemp:[bl,br,rlb,rrb],rainTyres,rain,tcRaw,absRaw,tcFlag,absFlag}
}
export class Link{
 constructor(onLap,onState){
  this.onLap=onLap;this.onState=onState;this.enabled=false;this.online=false;this.run='';this.after=0;this.rec=new Recorder();this.state=-1;this.session='';this.epoch=0;this.lastTick=0;this.count=0;this.peaks={};this.problem='';this.winerr=0;this.http=0
 }
 get label(){return ['等待 ACC','回放暂停采集','采集中','游戏已暂停','等待进入赛道','等待游戏数据'][this.state]||'未连接'}
 start(){if(this.enabled)return;this.fresh=true;this.problem="";this.enabled=true;this.poll(++this.epoch)}
 stop(){this.enabled=false;this.epoch++;this.online=false;this.problem="";this.frame=null;this.rec.reset();this.state=-1;this.onState(this)}
 async poll(token){
   if(!this.enabled||token!==this.epoch)return
   let wait=1100,problem="本机采集端未响应",http=0
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3000)
   try{
     const resp=await fetch(api+(this.fresh&&local?'/health':'/frames?after='+this.after),{signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
     if(!resp.ok){http=Number(resp.status)||0;problem='采集请求失败';throw Error()}
     problem='采集数据格式错误'
     const buf=await resp.json()
     if(token!==this.epoch)return
     if(buf.api!==1||!Array.isArray(buf.frames)||!Number.isInteger(buf.state)||buf.state<0||buf.state>5||
        ![buf.start,buf.end,buf.total].every(n=>Number.isSafeInteger(n)&&n>=0)||buf.end-buf.start!==buf.frames.length||buf.total<buf.end||
        typeof buf.run!=='string'||typeof buf.car!=='string'||typeof buf.track!=='string'||buf.frames.some(r=>!Array.isArray(r)||r.length!==53))throw Error()
     this.problem='';this.mapped=buf.mapped;this.winerr=Number(buf.winerr)||0;this.http=0
     problem='遥测处理异常'
     if(this.run!==buf.run&&this.run){
       this.run=buf.run;this.after=0;this.rec.reset();this.session='';this.frame=null;this.meta=null;this.online=false;this.state=-1;wait=0
     }else{
      this.run=buf.run
      if(this.fresh){
       this.fresh=false;this.after=buf.total;this.state=buf.state;this.online=true
       this.meta={car:buf.car,track:buf.track};wait=10;return
      }
      if(buf.start!==this.after){this.rec.reset();this.frame=null;this.session=''}
      this.online=true;this.state=buf.state;this.meta={car:buf.car,track:buf.track}
      for(let r of buf.frames){
       const frame=unpack(r),key=JSON.stringify([this.run,buf.car,buf.track,frame.session,frame.sid])
       if(key!==this.lastKey||this.frame&&frame.laps<this.frame.laps||!this.session){
         this.session=uid();this.rec.reset();this.lastKey=key;this.count=0;this.peaks={}
       }
       this.count++
       for(const id of ['g','b','s','clutch','tcRaw','absRaw','tcFlag','absFlag'])if(Number.isFinite(frame[id]))this.peaks[id]=Math.max(this.peaks[id]||0,Math.abs(frame[id]))
       const lap=this.rec.feed(frame,this.meta)||this.rec.timing
       this.frame=frame
       if(lap){lap.session=this.session;lap.src='acc';lap.packet=this.run+'-'+(buf.start+buf.frames.indexOf(r));this.onLap(lap)}
      }
      this.after=buf.end
      if(buf.frames.length)this.lastTick=Date.now()
      wait=buf.total>buf.end?0:buf.state===2?60:450
     }
   }catch(e){if(token!==this.epoch)return;this.problem=e?.name==='AbortError'?'采集请求超时':problem;this.http=http;this.winerr=0;this.online=false;this.state=-1;this.frame=null;wait=1200}
   finally{clearTimeout(timer);if(token===this.epoch){setTimeout(()=>this.poll(token),wait);this.onState(this)}}
 }
}
