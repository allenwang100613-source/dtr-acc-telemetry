import {lang,T,initLanguages,releaseLabel,formatRelease} from './i18n.js'
import {circuit,tracks,packs} from './tracks.js'
let trackPack='all',trackWet=false
import {mean,median,overviewFor,windowData,suggestTurn,controls,pairs,stability,settingAdvice} from './setup.js'
let setupKey='tcLevel'
import {at,clamp,clock,progressAt,officialTime,delta,fixed,best,same,compare,circuitName,isMonza,uid,group,parseFile,csv,plane,distance} from './engine.js'
import {cars,model,carName,calibration} from './cars.js'
import {icon as I} from './icons.js'
import {levels,standard,scoreKey,target,grade,summary,gt3,paceBand,rangeLabel,comparisons} from './score.js'
import {spark,trackMap,curves,channels} from './plots.js'
import {shifts,ideal,sectors,metrics} from './shifts.js'
import {device,openDevice,db,compactLap,unreadable,backup,restore,duplicate,deleteSelected} from './vault.js'
import {initGuide} from './guide.js'
import {Link,local} from './link.js'
const releaseTag=`<small class="appVersion" translate="no">${releaseLabel}</small>`
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)]
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ico=(key,action,label,extra='')=>`<button class="iconbtn ${extra}" title="${label}" aria-label="${label}" data-action="${action}">${I(key,18)}</button>`
const btn=(title,action,icon='',pri='')=>`<button class="btn ${pri}" data-action="${action}">${icon?I(icon,17):''}${title}</button>`
const title=(key,t)=>`<h2>${I(key,21)}${t}</h2>`
const num=(n)=>String(n).padStart(2,'0')
const pct=v=>v==null?'—':v.toFixed(1)+'%'
const color=v=>Math.abs(v)<.001?'':v>0?'red':'green'
const row=(k,v)=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`
const options=(list,test)=>list.map(([k,v])=>`<option value="${esc(k)}" ${test==k?'selected':''}>${esc(v)}</option>`).join('')
const select=(id,aria,list,k)=>`<label class="select"><select id="${id}" aria-label="${aria}">${options(list,k)}</select>${I('down',15)}</label>`
let installOffer
if(!local){
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installOffer=e})
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})
}
const hosted=!local && /^https?:$/.test(location.protocol) && !document.body.classList.contains('standalone')
const downloadAction=()=>hosted?btn('下载 Windows 版','download','download','primary'):''
function desktopMenu(){
 const offlineVersion=globalThis.DTR_OFFLINE_VERSION || globalThis.DTR_VERSION
 modal('desktop','DTR · 下载说明',`${hosted?`
 <section class="winRelease">
  <h3>${I('screen',20)}Windows 10 / 11 x64 <span>${globalThis.DTR_WINDOWS_RELEASE || releaseLabel}</span></h3>
  <p>完整免安装版，包含 ACC 实时采集与圈速分析。</p>
  <p class="winNotice" id="winNotice">${I('info',17)}<span>本测试版尚未数字签名。若浏览器或 Windows 拦截，请停止下载或运行，保留安全保护。</span></p>
  <div class="actions"><a class="btn primary" href="./downloads/DTR-Windows.zip" download="DTR-Windows.zip" aria-describedby="winNotice">${I('download',18)}DTR-Windows.zip</a>
   <a href="./downloads/SHA256SUMS.txt?v=${globalThis.DTR_VERSION}" target="_blank" rel="noopener">SHA-256</a></div>
  <button type="button" class="btn updateGuideLink" data-action="updateGuide">${I('guide',18)}更新指南${I('next',15)}</button>
  <p class="fine">先关闭旧版，全部解压到新文件夹，再打开 DTR.exe。需要 WebView2 运行时。</p>
 </section>
 <h3>${I('chart',18)}仅供离线复盘 <small class="appVersion" translate="no">${formatRelease(offlineVersion)}</small></h3>
 <p>解压后打开 DTR-Offline.html 即可复盘。压缩包不含 Windows 采集程序。</p>
 <div class="actions"><a class="btn" href="./downloads/DTR-Offline.zip?v=${offlineVersion}" download="DTR-Offline.zip">${I('download',17)}DTR-Offline.zip</a></div>`:''}
 <h3>网页版 <small class="appVersion" translate="no">${releaseLabel}</small></h3><p>安装网页应用支持离线复盘，实时遥测仍需要本机采集程序。</p>
 <div class="actions">${btn('添加到桌面','installWeb','screen')}</div>`)
}

function showUpdateGuide(){
 modal('updateGuide','更新指南',`<div class="updateSteps">
  <p class="backupTip">${I('info',18)}<span>建议先导出备份，再更新。确认数据完整后，再删除旧版程序文件夹。</span></p>
  <section>
   <h3><span>01</span>直接更新 <small>推荐</small></h3>
   <p>适用于同一台电脑、同一个 Windows 用户。</p>
   <ol>
    <li>关闭旧版 DTR，或者删除旧版 DTR 的解压文件夹。</li>
    <li>下载新版 ZIP，全部解压到新文件夹。</li>
    <li>打开新版 DTR.exe。</li>
    <li>点击「圈速记录」，检查之前的数据。</li>
   </ol>
   <p class="savePath">存档保存在 <code translate="no">%LOCALAPPDATA%\\DTR</code>，请勿删除这个文件夹。</p>
  </section>
  <section>
   <h3><span>02</span>手动迁移 <small>换电脑也适用</small></h3>
   <h4>旧版 APP</h4>
   <ol>
    <li>点击「圈速记录」。</li>
    <li>点击「管理数据」。</li>
    <li>选择「全部记录」，勾选「全选」。</li>
    <li>点击「导出所选」，保存 .dtr 文件。</li>
   </ol>
   <h4>新版 APP</h4>
   <ol>
    <li>点击「导入数据」。</li>
    <li>选择刚才导出的 .dtr 文件。</li>
    <li>等待导入完成。</li>
   </ol>
   <p>圈速、遥测和调校笔记都会一起迁移。</p>
  </section>
 </div>`,true)
 dlg.querySelector('#dialogTitle').insertAdjacentHTML('afterend',btn('返回下载','backToDownloads','prev','backDownloads'))
 dlg.querySelector('.backDownloads').focus({preventScroll:true})
}

async function awaitInstall(){
 if(installOffer){let e=installOffer;installOffer=null;close();await e.prompt();return}
 modal('install','添加到桌面','<p>在 Chrome 或 Edge 菜单中选择将此网站安装为应用。如果没有安装选项，可创建桌面快捷方式。</p><p>安装网页应用支持离线复盘，实时遥测仍需要本机采集程序。</p>')
}
const pref='dtr-device-v2-'
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(pref+k))??f}catch{return f}}
const save=(k,v)=>{try{localStorage.setItem(pref+k,JSON.stringify(v))}catch{notify('当前浏览器无法保存偏好。')}}
let page,modalType='',list=[],cur,ref,corners=[],picked,progress=0,expanded='',zoom=1,pan=[0,0],mapMode='delta',detail=false,shiftFilter='all',lapShifts=[],showAllShifts=false
let level=get('level',0),custom=get('targets',{}),tunes=get('tunes',{}),garageCar=get('car','porsche_992_gt3_r'),category='全部',auto=get('auto',true),channelKeys=get('channels',['v','b','g','s']),voice=get('voice',false),histSession='',lastStatus='',isPlaying=false,playSpeed=1
let shown=[],calCache=null,liveTimer,liveP=0,demoMoving=true,liveSource,toastTimer,runner,viewWindow=[0,1],coaching=[]
const link=new Link(receive,connectionState)
const app=$('#app'),dlg=$('#dialog')
const guide=initGuide(get,save)
initLanguages(()=>{close();guide.draw();render()})
if(local)$('#desktop').hidden=true
$$('[data-ico]').forEach(i=>i.replaceWith(document.createRange().createContextualFragment(I(i.dataset.ico,18))))
function notify(msg,duration=3600){$('#toast').textContent=msg;$('#toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),duration)}
function modal(name,heading,body,wide=false){
 modalType=name;dlg.className=wide?'wide':''
 dlg.innerHTML=`<div class="modalhead"><h2 id="dialogTitle">${heading}</h2>${ico('close','close','关闭')}</div><div class="modalbody">${body}</div>`
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function close(){dlg.close();modalType=''}
function all(){return list.filter(l=>l.kind!=='timing')}
function compatible(l=cur){return all().filter(a=>same(a,l))}
function inSession(l=cur){return l?compatible(l).filter(a=>a.session===l.session):[]}
function score(l=cur){return grade(l,level,custom)}
function ave(l=cur){return summary(inSession(l),level,custom)}
const lapChange=l=>l&&l.kind!=='timing'?comparisons(inSession(l)).get(l):null
function changeMark(change,seconds=true){
 if(!change)return '<span class="vsValue muted">—</span>'
 const sign=change.value===100?'':change.value>100?'green':'red'
 return `<span class="vsValue ${sign}">${change.estimated?'≈ ':''}${pct(change.value)}</span>${seconds?`<small>${delta(change.delta)} s</small>`:''}`
}
const bandTime=t=>clock(t).replace(/(\.\d{2})0$/,'$1')
const bandText=band=>!band?'—':band.fast===band.slow?clock(band.fast):bandTime(band.fast)+' – '+bandTime(band.slow)
function bandRows(l){
 return `<div class="bandRows">${levels.map(([name],i)=>`<div class="bandRow ${level===i?'chosen':''}"><b>${name}</b><span>${rangeLabel(i)}</span><strong>${bandText(paceBand(l,i,custom))}</strong></div>`).join('')}</div>`
}
function calibrationFor(l){
 const laps=compatible(l).filter(k=>k.valid).sort((a,b)=>b.stamp-a.stamp)
 let key=JSON.stringify([group(l),laps.map(r=>r.id)])
 if(calCache?.key!==key)calCache={key,value:calibration(laps)}
 return calCache.value
}
function updateLap(l,r,reset=true){
 cur=l
 if(!cur){ref=null;corners=[];picked=null;lapShifts=[];coaching=[];histSession='';liveP=0;return}
 ref=r===undefined?best(compatible(),cur):r
 if(!cur.valid&&ref?.id===cur.id)ref=null
 const tune=tunes[model(cur.car).id]||calibrationFor(cur)
 corners=compare(cur,ref,tune)
 coaching=corners.filter(c=>c.tips.some(t=>t.kind!=='line')||c.line>1.2||c.title==='弯速偏低').sort((a,b)=>b.loss-a.loss)
 lapShifts=shifts(cur,ref,corners)
 if(reset){
  picked=coaching[0]||corners[0];progress=picked?.point??0;zoom=1;pan=[0,0];detail=false;showAllShifts=false;shiftFilter='all';mapMode=ref?'delta':'inputs'
 }
 histSession=cur.session
}
const ratingButton=(lap)=>`<button data-action="scores" class="ratingbtn"><span class="rateTop">本圈评分 <em>${levels[level][0]} ${I('down',13)}</em></span><strong>${pct(score(lap))}</strong></button>`
function trackTitle(lap){
 return `<div class="tracktitle"><h1>${isMonza(lap.track)?'<i class="italy"></i>':I('flag',24)}${esc(circuitName(lap.track))}${releaseTag}</h1><button data-action="toGarage" class="sub">${I('car',17)}<span>${esc(carName(lap.car))}</span>${I('down',15)}</button></div>`
}
function lapBtn(l,key,text){
 return `<button class="lapBtn" data-action="${key}"><span><i class="stroke ${key}"></i>${text} ${l?(['en','es','de'].includes(lang)?'· '+num(l.num):'· 第 '+num(l.num)+' 圈'):''} ${I('down',15)}</span><strong>${l?clock(l.time):'选择参考圈'}</strong></button>`
}
function overview(){
 const d=ref?cur.time-ref.time:null
 return `<div class="overview">${trackTitle(cur)}<div class="pair">
 ${lapBtn(cur,'current','分析圈')}${ref&&cur.valid?ico('swap','swap','交换两圈','swap'):''}${lapBtn(ref,'reference','参考圈')}</div>
 <div class="delta"><span>圈速差</span><strong class="${color(d)}">${ref?delta(d)+'<small> s</small>':'—'}${spark(cur,ref)}</strong></div>
 <div class="scoreCard">${ratingButton(cur)}<button class="average" data-action="openHistory"><span>本次平均</span><strong>${pct(ave().avg)}</strong></button>
 <button class="vsLine" data-action="openHistory"><span>较上一圈</span>${changeMark(lapChange(cur),false)}</button></div></div>`
}
function mapCard(){
 const items=[...(ref?[['delta','圈速差']]:[]),['v','车速'],['inputs','踏板输入'],...(ref&&plane(cur.rows)&&plane(ref.rows)?[['line','走线对比']]:[])]
 if(!items.some(([v])=>v===mapMode))mapMode=items[0][0]
 return `<section class="panel mapPanel" id="mapPanel">
 <div class="panelhead">${title('map','赛道地图')}<span class="tracklen">${cur.demo||isMonza(cur.track)?'':'≈ '}${(cur.len/1000).toFixed(3)} km</span><div class="right">${select('mapMode','地图模式',items,mapMode)}${ico(expanded?'close':'expand','expandMap',expanded?'退出放大':'放大赛道地图')}</div></div>
 <canvas id="map" aria-label="交互赛道图，点选弯道查看建议"></canvas>
 <div class="mapfoot"><div class="legend" id="mapKey"></div><div class="zooms">${ico('minus','minus','缩小地图')}<button aria-label="重置地图" data-action="resetZoom" id="zoomRead">${fixed(zoom*100)}%</button>${ico('add','plus','放大地图')}</div></div></section>`
}
function mapKey(){
 const kinds={delta:[['#34dda2','更快'],['#c6cdd7','持平'],['#ffac44','略慢'],['#ff514b','更慢']],v:[['#ff514b','<130'],['#ffac44','130–195'],['#80d6fe','195–235'],['#34dda2','235+ km/h']],inputs:[['#34dda2','加速'],['#ff514b','制动'],['#c6cdd7','其他']],line:[['#ff514b','分析圈'],['#43d9f9','参考圈']]}
 return kinds[mapMode].map(([c,n])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')
}
function adviceRow(c,full=false){
 return `<button data-action="${full?'detail':'tip'}" data-turn="${c.id}" class="advice ${picked?.id===c.id?'chosen':''}"><span class="badge ${c.kind}">${I(c.kind,23)}</span>
 <span class="text"><b><em>${c.id}</em>${c.title}</b><span>${c.detail}</span></span>
 <span class="loss ${color(c.loss)}">${ref?delta(c.loss)+'<small> s</small>':''}</span>${I('next',16)}</button>`
}
function coachCard(){
 const body=ref?(coaching.length?coaching:corners).slice(0,4).map(c=>adviceRow(c)).join(''):''
 return `<section class="panel coach"><div class="panelhead">${title('idea','驾驶建议')}<div class="right"><button data-action="allTips" class="link">全部弯道 ${I('list',17)}</button></div></div><div class="advices">${body||`<div class="empty"><p>${ref?'暂未检测到稳定的弯道。':'再跑一圈，解锁弯道对比'}</p><span>${ref?'可在下方直接查看遥测曲线。':'需要同车、同赛道、同干湿条件的有效参考圈。'}</span>${btn('导入圈速','import','upload')}</div>`}</div></section>`
}
function chart(){
 shown=channels(cur,ref).filter(c=>channelKeys.includes(c[0]))
 if(!shown.length)shown=[channels(cur,ref)[0]]
 viewWindow=detail&&picked?[Math.max(0,picked.p-340/cur.len),Math.min(1,picked.p+235/cur.len)]:[0,1]
 const [a,b]=viewWindow
 return `<section class="panel charts" id="charts"><div class="panelhead">${title('pulse','遥测对比')}
 <div class="chartKey"><span><i class="stroke current"></i>分析圈</span>${ref?'<span><i class="stroke reference"></i>参考圈</span>':''}</div>
 <div class="right"><div class="segment"><button data-action="whole" class="${detail?'':'active'}">整圈</button><button data-action="section" class="${detail?'active':''}">${picked?.id||'局部'} 弯道</button></div>${ico('settings','channels','自定义曲线')}${ico(expanded?'close':'expand','expandChart',expanded?'退出放大':'放大曲线')}</div></div>
 <div class="plotBlock" style="--n:${shown.length}"><div class="labels">${shown.map(([k,l,u,min,max,f])=>`<div><span>${l} <small>${u}</small></span><b id="a-${k}"></b><b id="b-${k}"></b><aside>${max}<i>${(max+min)/2}</i>${min}</aside></div>`).join('')}</div>
 <div class="graph"><canvas id="plot"></canvas><div id="cursor"><span></span>${shown.map(([key])=>`<i id="pt-${key}"></i>`).join('')}</div>
 <div class="axis">${Array.from({length:11},(_,i)=>`<span>${fixed((a+(b-a)*i/10)*cur.len)}${i===10?' m':''}</span>`).join('')}</div></div></div>
 <div class="playControls">${ico('back','restart','回到起点')}${ico('play','play','播放遥测回放','play')}
 <b id="replayTime"></b><input type="range" id="seek" min="0" max="10000" aria-label="回放进度" step="1"><span>${clock(cur.time)}</span>
 ${select('speed','回放速度',[[.25,'0.25×'],[.5,'0.5×'],[1,'1×'],[2,'2×'],[4,'4×']],playSpeed)}
 ${btn('导出','export','download')}</div></section>`
}
function shiftTable(){
 const data=lapShifts.filter(s=>shiftFilter==='all'||(shiftFilter==='up'?s.up:!s.up))
 const f=(e,k,n=0)=>e?fixed(e[k],n):'—'
 return `<section class="panel shiftPanel"><div class="panelhead">${title('swap','换挡分析')}<span class="tracklen">${data.length} 次</span><div class="right">${select('shiftType','换挡类型',[['all','全部换挡'],['up','升挡'],['down','降挡']],shiftFilter)}</div></div>
 ${data.length?`<div class="scroll"><table><thead><tr><th>位置</th><th>挡位</th><th>换挡时机</th><th>距参考点</th><th>时间差</th><th>车速 km/h</th><th>换挡前 rpm</th><th>换挡后 rpm</th></tr></thead><tbody>
 ${data.slice(0,showAllShifts?data.length:6).map(s=>`<tr data-action="seekShift" data-p="${s.p}"><td>${s.turn?.id||''} · ${fixed(s.p*cur.len)} m</td><td><button class="gearChange ${s.up?'green':'orange'}">${s.from} → ${s.to}</button></td><td>${s.tag}</td><td>${s.d==null?'—':delta(s.d,1)+' m'}</td><td>${s.dt==null?'—':delta(s.dt,2)+' s'}</td>${['v','rpm','post'].map(k=>`<td><span class="red">${f(s.x,k)}</span> / <span class="cyan">${f(s.y,k)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="noteRow"><p>红色为分析圈，蓝色为参考圈。同挡位变化在前后 170 m 内配对，时间按本圈通过两处换挡点的间隔计算。点选可回放。</p>${data.length>6?btn(showAllShifts?'收起':'展开全部','moreShifts'):''}</div>`:'<div class="empty">数据中没有可识别的挡位变化。</div>'}</section>`
}
function metricCard(){
 const a=metrics(cur),b=ref&&metrics(ref)
 return `<section class="panel"><div class="panelhead">${title('chart','驾驶数据')}<div class="right">${btn('评分规则','scores','info')}</div></div><div class="metricRow">${['最高车速','全油门占比','滑行时间','带刹转向','ABS 介入','TC 介入'].map((v,i)=>`<div><span>${v}</span><b>${fixed(a[i],1)} <small>${['km/h','%','s','s','s','s'][i]}</small></b><small class="cyan">${b?'参考 '+fixed(b[i],1):''}</small></div>`).join('')}</div></section>`
}
function analysis(){
 app.innerHTML=overview()+`${cur.valid?'':'<p class="notice">当前圈无效，仅供分析，不参与评分或最快圈计算。</p>'}<div class="duo">${mapCard()}${coachCard()}</div>${chart()}${shiftTable()}${metricCard()}`+footer()
 $('#mapKey').innerHTML=mapKey()
 bindMap();bindPlot();drawCharts();paint()
}
function drawMap(){
 const canvas=$('#map');if(!canvas)return
 trackMap(canvas,{lap:cur,ref,corners,selected:picked,mode:mapMode,p:progress,zoom,offset:pan,onPick:(p,t)=>{
   if(dragged)return
   pause();pick(t||corners.find(c=>p>=c.lo&&p<=c.hi),p)
   if(t&&!expanded)showCorner(t)
 }})
}
let dragged=false
function bindMap(){
 const m=$('#map')
 let drag
 m.onpointerdown=e=>{dragged=false;if(zoom>1){drag=[e.clientX,e.clientY,...pan];m.setPointerCapture(e.pointerId)}}
 m.onpointermove=e=>{if(!drag)return;let x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.abs(x)+Math.abs(y)<3)return;dragged=true;pan=[clamp(drag[2]+x,-m.clientWidth*(zoom-1)/2,m.clientWidth*(zoom-1)/2),clamp(drag[3]+y,-m.clientHeight*(zoom-1)/2,m.clientHeight*(zoom-1)/2)];drawMap()}
 m.onpointerup=m.onpointercancel=()=>drag=null
}
function pick(t,p){
 picked=t||picked;progress=p??t?.point??0
 if(detail)rechart()
 else {const sc=$('[data-action="section"]');if(sc)sc.textContent=(picked?.id||'局部')+' 弯道'}
 $$('.advice').forEach(b=>b.classList.toggle('chosen',b.dataset.turn===picked?.id))
 paint()
}
function bindPlot(){
 const g=$('.graph')
 function pointer(e){
   if(isPlaying||!g)return
   const box=g.getBoundingClientRect(),[a,b]=viewWindow
   progress=a+clamp((e.clientX-box.left)/box.width)*(b-a)
   paint()
 }
 g.onpointermove=pointer;g.onpointerdown=e=>{pause();pointer(e)}
 $('#seek').oninput=e=>{pause();progress=+e.target.value/10000;if(detail&&(progress<viewWindow[0]||progress>viewWindow[1])){detail=false;rechart()}paint()}
}
function drawCharts(){if($('#plot'))curves($('#plot'),cur,ref,...viewWindow,shown)}
function paint(){
 if(!$('#plot'))return
 const [l,h]=viewWindow,ratio=clamp((progress-l)/(h-l)),r=at(cur.rows,progress),b=ref&&at(ref.rows,progress)
 $('#cursor').style.left=ratio*100+'%';$('#cursor').className=ratio<.1?'left':ratio>.9?'end':''
 $('#cursor span').textContent=fixed(progress*cur.len)+' m'
 $('#replayTime').textContent=clock(r.t);$('#seek').value=progress*10000
 const height=$('#plot').clientHeight/shown.length
 shown.forEach(([key,l,u,min,max,f],i)=>{
   $('#a-'+key).textContent=fixed(r[key]*f)
   $('#b-'+key).textContent=b?fixed(b[key]*f):''
   $('#pt-'+key).style.top=(height*i+height-12-(height-24)*clamp(((r[key]||0)*f-min)/(max-min)))+'px'
 })
 drawMap()
}
function rechart(){pause();$('#charts').outerHTML=chart();if(expanded==='chart')$('#charts').classList.add('expanded');bindPlot();drawCharts();paint()}
function pause(){
 isPlaying=false;cancelAnimationFrame(runner)
 let b=$('[data-action=play]');if(b){b.innerHTML=I('play',18);b.setAttribute('aria-label','播放遥测回放')}
}
function play(){
 if(isPlaying){pause();return}
 let b=$('[data-action=play]');b.innerHTML=I('pause',18);b.setAttribute('aria-label','暂停回放')
 const [l,h]=viewWindow
 if(progress<l||progress>=h-.0001)progress=l
 let last=performance.now(),t=at(cur.rows,progress).t;isPlaying=true
 const run=now=>{
   if(!isPlaying)return
   if(now-last<31){runner=requestAnimationFrame(run);return}
   t+=(now-last)*.001*playSpeed;last=now
   progress=clamp(at(cur.rows,t,'t').p,l,h);paint()
   if(progress>=h){pause();return}runner=requestAnimationFrame(run)
 };runner=requestAnimationFrame(run)
}
function footer(){return `<footer><span>DOWN TO TOP RACING · DTR ${releaseLabel} · ${local?'Windows 桌面版':'网页版'}</span><button data-action="import">导入数据</button><button data-action="manage">管理数据</button><button data-action="guide">新手引导</button><button data-action="help">使用说明</button>${local?'':'<button data-action="download">下载说明</button>'}</footer>`}

function levelsBar(){return `<div class="segment level">${levels.map(([n],i)=>`<button class="${level===i?'active':''}" data-action="level" data-level="${i}">${n}</button>`).join('')}</div>`}
const stats=items=>items.map(([n,v])=>`<div><span>${n}</span><strong>${v}</strong></div>`).join('')
function showScores(l=cur){
 const key=scoreKey(l),avg=ave(l),has=standard(l,level)
 modal('scores','圈速评分',`<p>${esc(circuitName(l.track))} · ${esc(carName(l.car))} · ${l.wet?'湿地':'干地'}</p>${levelsBar()}
 <div class="summary smallSummary">${stats([['本圈评分',pct(score(l))],['较上一圈',changeMark(lapChange(l),false)],['本次平均',pct(avg.avg)]])}</div>
 ${bandRows(l)}
 <p class="paceHelp">对比分以相邻的上一圈为 100%。本圈用时减少 2% 得 102%，增加 2% 得 98%。仅比较同场次、同车、同赛道、同干湿条件的连续有效圈。</p>
 <h3>${custom[key]?'自定义基准':has?'ACC · GT3 干地基准':'设置同条件基准'}</h3>
 <p>${custom[key]?'自定义基准适用于此车、赛道和干湿条件下的三档评分。':has?'AM 沿用原来的 GT3 参考时间。Pro 和超 Pro 采用 2026-05-06 的 Top 8 平均圈速表。':'这组车型、赛道或天气没有内置基准。请填入同条件快速有效圈的时间，再开始评分。'}</p>
 <form id="baseForm"><label for="baseTime">100% 基准圈速（分:秒.毫秒）</label><div class="formline"><input id="baseTime" required maxlength="10" placeholder="${has?clock(has):'1:40.000'}" value="${custom[key]?clock(custom[key]):''}"><button class="btn primary" type="submit">保存</button></div><div class="error" id="badTime"></div></form>${custom[key]?btn('恢复默认','restore'):''}
 <h3>如何计算</h3>
 <p>AM 的满分目标保持为原基准的 104%，每慢 1% 扣 5 分。Pro 和超 Pro 的区间快端为 100 分，慢端为 95 分，区间外按相同斜率计算。档位分限于 0–100%，本次平均只计有效的档位分。</p>
 <p>练习评分只衡量圈速。无效圈不计分，走线与操作单独分析。三档由本站定义，不代表官方车手评级。</p>${btn('查看每圈得分','openHistory','history')}`)
 $('#baseForm').onsubmit=e=>{
  e.preventDefault()
  const str=$('#baseTime').value.trim(),m=str.match(/^(?:(\d{1,2}):)?(\d{1,3}(?:\.\d{1,3})?)$/),v=m&&+(m[1]||0)*60+Number(m[2])
  if(!m||v<10||v>3600||m[1]&&+m[2]>=60){$('#badTime').textContent='请输入可用圈速，例如 1:46.700。';return}
  custom[key]=v;save('targets',custom);showScores(l);refreshUnder();notify('已保存该车型和赛道的评分基准')
 }
}
function showCorner(c){
 const {a,b}=c
 const point=x=>x?fixed(x.p*cur.len)+' m':'—'
 modal('corner',c.id+' · '+esc(c.name),`<div class="cornerIntro"><span>${fixed(c.lo*cur.len)} – ${fixed(c.hi*cur.len)} m</span><b class="${color(c.loss)}">${ref?delta(c.loss)+' s':'单圈'}</b></div>
 ${c.tips.map(t=>`<article class="tiptext"><span class="badge ${t.kind}">${I(t.kind,22)}</span><div><b>${t.title}</b><p>${t.detail}</p></div></article>`).join('')}
 ${plane(cur.rows)&&ref&&plane(ref.rows)?'<div class="lineDetail"><canvas id="detailMap"></canvas><span>两圈走线 · 同比例</span></div>':''}
 <table class="compact"><thead><tr><th>数据</th><th class="red">分析圈</th><th class="cyan">参考圈</th></tr></thead><tbody>
 ${[['刹车点',point(a.br),point(b.br)],['制动峰值',fixed(a.maxB*100)+'%',fixed(b.maxB*100)+'%'],['转向峰值',fixed(a.steer*100,1)+'%',fixed(b.steer*100,1)+'%'],['最低车速',fixed(a.minV)+' km/h',fixed(b.minV)+' km/h'],['给油点',point(a.gas),point(b.gas)],['方向修正',a.cor+' 次',b.cor+' 次'],['入弯滑行',fixed(a.coast,2)+' s',fixed(b.coast,2)+' s']].map(([k,x,y])=>`<tr><td>${k}</td><td>${x}</td><td>${ref?y:'—'}</td></tr>`).join('')}</tbody></table>
 ${extraTurn(c)}<p class="fine">区间时间差包含相邻直道，不能全部归因于某个操作。建议适用于游戏练习，请先核对轮胎、天气及交通。</p>
 <div class="actions">${btn('查看弯道曲线','focusTurn','pulse','primary')}${btn('全部弯道','allTips','list')}</div>`)
 if($('#detailMap'))trackMap($('#detailMap'),{lap:cur,ref,mode:'line',detail:true,p:c.p,start:Math.max(0,c.p-65/cur.len),end:Math.min(1,c.p+65/cur.len)})
}
// The timing line and sample stream are independent. Incomplete traces are
// kept out of all telemetry, comparison and scoring selectors.
function timeRows(){
 const times=list.filter(l=>l.kind==='timing')
 if(!times.length)return ''
 return `<section class="panel record"><div class="panelhead"><h2>仅记录圈速</h2><small>遥测不完整，不参与评分。</small></div>
 <div class="scroll"><table class="history timing"><thead><tr><th>圈次</th><th>圈速</th><th>赛道</th><th>车型</th><th>操作</th></tr></thead>
 <tbody>${times.map(l=>`<tr data-id="${esc(l.id)}"><td>第 ${num(l.num)} 圈 <small>${new Date(l.stamp).toLocaleString(lang)}</small></td><td>${clock(l.time)}</td><td>${esc(circuitName(l.track))}</td><td>${esc(carName(l.car))}</td><td>${ico('trash','remove','删除此圈')}</td></tr>`).join('')}</tbody></table></div></section>`
}
function history(){
 if(!cur){
  app.innerHTML=`<div class="pagetitle"><h1>圈速记录${releaseTag}</h1><div class="right">${btn('导入数据','import','upload')}${btn('管理数据','manage','list','primary')}</div></div>${timeRows()}${footer()}`
  return
 }
 const ls=inSession().sort((a,b)=>a.num-b.num||a.stamp-b.stamp),versus=comparisons(ls),band=paceBand(cur,level,custom)
 const sessions=new Map()
 for(let l of all()){
  let key=l.session+group(l)
  if(!sessions.has(key))sessions.set(key,l)
 }
 const fast=ls.filter(l=>l.valid).sort((a,b)=>a.time-b.time)[0],parts=ideal(ls),avg=ave()
 app.innerHTML=`<div class="pagetitle"><div><h1>圈速记录${releaseTag}</h1><p>${esc(carName(cur.car))} · ${esc(circuitName(cur.track))} · ${cur.wet?'湿地':'干地'}</p></div><div class="right historyActions">${btn('导入数据','import','upload')}${btn('导出本次成绩','report','download')}${btn('管理数据','manage','list','primary')}</div></div>
 <section class="panel record"><div class="panelhead">${select('session','选择场次',[...sessions.values()].map(l=>[l.id,(l.demo?'演示练习':new Date(l.stamp).toLocaleString(lang,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}))+' · '+circuitName(l.track)+' · '+carName(l.car)+(l.wet?' · 湿地':'')]),[...sessions.values()].find(l=>l.session===cur.session&&same(l,cur))?.id)}
 <div class="right">${levelsBar()}${ico('info','scores','查看评分规则')}</div></div>
 <div class="summary">${stats([['本次平均',pct(avg.avg)],['有效圈数',ls.filter(l=>l.valid).length+' / '+ls.length],['最快圈',clock(fast?.time)],['理论最快圈',clock(parts?.reduce((a,b)=>a+b,0))],['本档满分目标',clock(target(cur,level,custom))]])}</div>
 <div class="paceInfo">${band?`<span><b>${levels[level][0]} · ${rangeLabel(level)}</b>　${bandText(band)}</span>`:''}<span>较上一圈高于 100% 表示更快，低于 100% 表示更慢。</span></div>
 ${!target(cur,level,custom)?'<div class="notice">此组合没有默认评分基准。 <button class="link" data-action="scores">设置目标圈速</button></div>':''}
 <div class="scroll"><table class="history"><thead><tr><th>圈次</th><th>圈速</th><th>较上一圈</th><th>与最快圈差距</th><th>S1</th><th>S2</th><th>S3</th><th>${levels[level][0]} 评分</th><th>操作</th></tr></thead>
 <tbody>${ls.map(l=>{
  let sec=sectors(l),s=score(l)
  return `<tr class="${cur.id===l.id?'currentRow':''}" data-id="${l.id}"><td>第 ${num(l.num)} 圈 ${l.valid?'':'<em class="red">无效</em>'}</td><td class="${l===fast?'green':''}">${l.estimated?'≈ ':''}${clock(l.time)}</td><td class="vsCell">${changeMark(versus.get(l))}</td><td>${l===fast?'<span class="green">最快圈</span>':fast?delta(l.time-fast.time)+' s':'—'}</td>${[0,1,2].map(k=>`<td class="${sec&&sec[k]===parts?.[k]?'green':''}">${sec?fixed(sec[k],3):'—'}</td>`).join('')}<td><div class="scorenum">${pct(s)}<i style="--value:${s||0}%"></i></div></td><td><div class="actions">${btn('分析','lapClick')}${ico('download','saveLap','导出该圈')}${list.includes(l)?ico('trash','remove','删除此圈'):''}</div></td></tr>`}).join('')}</tbody></table></div>
 <div class="noteRow"><p>有效圈圈速标准差 ${fixed(stability(ls),3)} s，数值越低越稳定。平均分包含 ${avg.count} 个有效评分。理论最快圈由本次各扇区的最佳时间相加得出。分段来自遥测采样，≈ 表示估算圈速。</p>${btn('评分设置','scores','settings')}</div></section>${timeRows()}${footer()}`
}
function garage(){
 const pool=[...cars]
 for(let l of [...list,...(link.meta?.car?[link.meta]:[])])if(!pool.some(c=>c.id===model(l.car).id))pool.push(model(l.car))
 const car=model(garageCar),laps=all().filter(l=>model(l.car).id===car.id),recent=laps[0]
 const calc=recent?calibrationFor(recent):{count:0,brake:5,steer:14,gas:6},tune=tunes[car.id]||calc
 const categories=['全部',...new Set(pool.map(c=>c.cat))]
 app.innerHTML=`<div class="pagetitle"><div><h1>赛车库${releaseTag}</h1><p>${pool.length} 辆赛车 · 每辆车独立存储参考圈与分析设置</p></div><label class="toggle"><input type="checkbox" id="autoCar" ${auto?'checked':''}>跟随 ACC 自动选车</label></div>
 <div class="garage"><section class="panel"><div class="panelhead"><div class="segment category">${categories.map(c=>`<button data-action="cat" data-key="${c}" class="${category===c?'active':''}">${c}</button>`).join('')}</div><input type="search" id="search" placeholder="搜索车型或品牌" aria-label="搜索车型"></div>
 <div class="carlist">${pool.filter(c=>category==='全部'||c.cat===category).map(c=>`<button data-action="car" data-car="${esc(c.id)}" class="car ${car.id===c.id?'chosen':''}">${I(c.id===car.id?'check':'car',21)}<span>${esc(c.name)}</span><em>${c.cat}</em></button>`).join('')}<div hidden id="noCar">没有匹配车型</div></div></section>
 <section class="panel tune"><small>${car.cat}</small><h2>${esc(car.name)}</h2>
 <p>${recent?esc(circuitName(recent.track))+' · '+(recent.demo?'演示数据':'最近练习')+' · '+calc.count+' 圈用于校准':'暂无记录。驾驶这辆车或导入它的遥测后即可复盘。'}</p>
 ${recent?row('最快有效圈',clock(compatible(recent).filter(l=>l.valid).sort((a,b)=>a.time-b.time)[0]?.time)):''}
 <h3>${tunes[car.id]?'自定义提醒阈值':'自动校准'}</h3>
 <p>比较同车、同赛道、同干湿条件的最近 3 至 8 个有效圈，按刹车点、转向峰值和给油点的波动调整提醒阈值。少于 3 圈时使用默认值。</p>
 ${[['brake','刹车点差异',2,25,'m'],['steer','转向峰值差异',5,45,'%'],['gas','给油点差异',2,35,'m']].map(([k,n,min,max,u])=>`<label class="range"><span>${n}<b><output id="read-${k}">${tune[k]}</output> ${u}</b></span><input type="range" id="tune-${k}" min="${min}" max="${max}" value="${tune[k]}"></label>`).join('')}
 <div class="actions">${btn('保存本车设置','saveTune','check','primary')}${btn('自动校准','autoTune')}</div>
 <hr>${recent?btn('分析这辆车','analyzeCar','chart'):btn('导入本车数据','import','upload')}
 <p class="fine">手动选车用于查看记录和设置。实时采集始终保留游戏报告的车型，防止混用数据。</p></section></div>${footer()}`
 $('#search').oninput=e=>{const s=e.target.value.trim().toLowerCase();$$('.car').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(s)&&!b.dataset.car.toLowerCase().includes(s));$('#noCar').hidden=!!$('.car:not([hidden])')}
 for(let k of ['brake','steer','gas'])$('#tune-'+k).oninput=e=>$('#read-'+k).value=e.target.value
}
function refreshUnder(){if(page==='analysis'){let z=$('.overview');if(z)z.outerHTML=overview()}else if(page==='history')history();else if(page==='live')live();else if(page==='setup')setupPage();if(page==='tracks')trackPage()}
function live(){
 clearInterval(liveTimer)
 const sim=!link.enabled
 if((sim&&!cur)||(!sim&&(!link.online||link.state!==2||!link.frame)))return standby()
 const meta=sim?cur:link.meta
 const titleText=sim?(cur.demo?'演示回放':'本地圈速回放'):link.label
 const b=sim?ref:list.filter(l=>l.valid&&!l.demo&&l.car===model(meta.car).id&&l.track===(circuit(meta.track)?.id||meta.track)&&l.wet===!!link.frame?.wet).sort((a,b)=>a.time-b.time)[0]
 const recent=sim?cur:list.find(l=>l.session===link.session)
 const last=sim?cur:all().find(l=>l.session===link.session)
 app.innerHTML=`<div class="pagetitle">${trackTitle(meta)}<div class="right"><span class="${sim?'orange':'green'}">${titleText}</span>${!sim?btn('采集诊断','check','pulse'):''}${sim?btn(demoMoving?'暂停回放':'继续回放','demoPause',demoMoving?'pause':'play'):''}${ico('expand','full','全屏仪表')}</div></div>
 <section class="panel summary liveTop"><div><span>当前圈 <i id="lapNo"></i></span><strong id="lapT"></strong></div><div><span>与参考圈差距</span><strong id="liveDelta">—</strong></div>${stats([['参考圈',clock(b?.time)],['上一圈评分',recent?.kind==='timing'?'—':last?pct(score(last)):'—'],['较上一圈',changeMark(lapChange(recent),false)],['本次平均',last?pct(ave(last).avg):'—']])}</section>
 <div class="liveGrid"><section class="panel dashboard"><div class="rpmline"><i id="revbar"></i></div>
 <div class="dashNum"><strong id="speedNow"></strong><span>km/h</span><b id="gearNow"></b><span><strong id="revNow"></strong>rpm</span></div>
 <div class="pedals"><div class="wheelWrap">${I('wheel',108)}<b id="steering"></b><span>转向输入</span></div><div>${[['g','油门'],['b','刹车'],['clutch','离合']].map(([k,n])=>`<div class="pedal"><span>${n}</span><div><i id="ped-${k}"></i></div><b id="val-${k}"></b></div>`).join('')}</div></div>
 <div id="liveNotes"></div></section>
 <section class="panel liveMap"><div class="panelhead">${title('map','赛道位置')}<span class="right" id="liveDist"></span></div><canvas id="liveMap"></canvas><div id="livePin"></div><span id="flagState"></span></section></div>
 <section class="panel"><div class="panelhead">${title('target','轮胎状态')}<span class="right">胎压 PSI · 胎芯温度 °C</span></div><div class="metricRow" id="tyres"></div></section>
 <div class="noteRow"><p>${sim?'回放来自所选圈，转向盘动画为输入示意。':'通过起点后跑完一圈，DTR 会自动保存。'}</p>${btn('查看成绩','openHistory','history')}</div>${footer()}`
 let time=sim&&liveP>0?at(cur.rows,liveP).t:0,ts=performance.now(),point,frameCount=0
 function tick(){
  if(page!=='live'||!$('#speedNow'))return
  let now=performance.now()
  if(sim&&demoMoving)time=(time+(now-ts)/1000)%cur.time
  ts=now
  let r=sim?at(cur.rows,time,'t'):link.frame
  if(!r)return
  if(sim)liveP=r.p
  $('#lapT').textContent=clock(r.t);$('#lapNo').textContent=num(sim?cur.num:r.laps+1)
  if(b){let d=r.t-at(b.rows,sim?r.p:progressAt(r.p,b.origin)).t;$('#liveDelta').textContent=delta(d)+' s';$('#liveDelta').className=color(d)}
  $('#speedNow').textContent=fixed(r.v);$('#revNow').textContent=fixed(r.rpm);$('#gearNow').textContent=r.gear==null?'–':r.gear===0?'N':r.gear<0?'R':r.gear
  $('#revbar').style.width=clamp((r.rpm||0)/(r.maxrpm||8700))*100+'%'
  $('.wheelWrap svg').style.transform='rotate('+r.s*360+'deg)';$('#steering').textContent=delta(r.s*100,1)+'%'
  for(let k of ['g','b','clutch']){$('#ped-'+k).style.width=clamp(r[k]||0)*100+'%';$('#val-'+k).textContent=r[k]==null?'—':fixed(r[k]*100)+'%'}
  $('#liveNotes').innerHTML=`<span class="${r.abs?'orange':''}">ABS ${r.absLevel??''} ${r.abs?'介入':''}</span><span class="${r.tc?'green':''}">TC ${r.tcLevel??''} ${r.tc?'介入':''}</span><span>TC2 ${r.tcCut??'—'}</span><span>MAP ${r.map??'—'}</span><span>BB ${fixed(r.bb,1)}%</span><span>${r.sector!=null?'S'+(r.sector+1):''}</span><span>${r.fuel!=null?fixed(r.fuel,1)+' L':''}</span>`
  $('#tyres').innerHTML=['左前','右前','左后','右后'].map((n,i)=>`<div><span>${n}</span><b>${fixed(r.psi?.[i],1)} <small>PSI</small></b><small>${fixed(r.temp?.[i],1)} °C</small></div>`).join('')+stats([['赛道',fixed(r.road)+' °C'],['气温',fixed(r.air)+' °C']])
  $('#flagState').textContent=sim?'回放 · '+clock(cur.time):r.pit?'维修区':!r.valid?'本圈无效':link.rec.message
  $('#liveDist').textContent=fixed(r.p*100,1)+'%'
  const route=sim?cur:b||last
  if(route){
    if(!point)point=trackMap($('#liveMap'),{lap:route,ref:sim?ref:null,corners:sim?corners:[],mode:'inputs'})
    if(point){const [x,y]=point(sim?r.p:progressAt(r.p,route.origin));$('#livePin').style.cssText=`left:${x}px;top:${y}px`}
  }else if(frameCount%8===0){
   const can=$('#liveMap'),w=can.width=can.clientWidth,h=can.height=can.clientHeight,ctx=can.getContext('2d')
   ctx.fillStyle='#abb4c2';ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText(recent?.kind==='timing'?T('仅记录圈速')+' · '+clock(recent.time):T('完成首圈后显示完整路线'),w/2,h*.6)
   ctx.fillStyle='#414652';ctx.fillRect(32,h/2,w-64,6);ctx.fillStyle='#ff514b';ctx.fillRect(32,h/2,(w-64)*r.p,6);$('#livePin').style.display='none'
  }
  frameCount++
 }
 tick();liveTimer=setInterval(tick,80)
}
function saveFile(name,data,mime='application/json'){
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:mime}))
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function exportLap(l){saveFile('DTR-Lap-'+num(l.num)+'.json',JSON.stringify({format:'dtr-1',lap:l}))}
function linkTitle(){
 if(!local)return '网页版'
 if(!link.enabled)return '尚未连接'
 if(link.problem)return link.problem
 if(!link.online)return '正在连接本机采集程序'
 if(link.winerr===5)return 'ACC 读取权限不足'
 return link.label
}
function linkHint(){
 if(!local)return '实时遥测请运行 DTR.exe。这里可以导入并分析存档。'
 if(!link.enabled)return '点「连接本机」恢复采集。'
 if(link.problem)return '请保持 DTR 运行。程序会自动重试。'
 if(link.winerr===5)return '请在同一 Windows 用户下以普通权限运行 ACC 和 DTR。'
 if(link.state===2)return '通过起点后跑完一圈，DTR 会自动保存。'
 if(link.state===3)return '请在 ACC 中继续驾驶。'
 if(link.state===1)return '退出游戏回放，进入驾驶座。'
 if(link.state===5)return 'ACC 数据没有更新，正在重新连接。'
 return '进入 ACC 练习模式，点击 DRIVE。无需跑完一圈即可检查踏板。'
}
const localEntry=()=>'<a class="btn" href="http://127.0.0.1:18742/#live" target="_blank" rel="noopener noreferrer">'+I('screen',17)+'打开本机仪表</a>'
function connectionActions(){
 if(!local)return downloadAction()+btn('导入数据','import','upload',hosted?'':'primary')+btn('连接说明','connect','plug')
 return (link.enabled?btn('采集诊断','check','pulse','primary'):btn('连接本机','try','plug','primary'))+
  (link.online&&page!=='live'?btn('实时仪表','watch','pulse'):'')
}
function standby(){
 const here=page==='live'
 let heading=here?linkTitle():(page==='history'?'圈速记录':page==='setup'?'调校分析':'圈速分析')
 const sub=here?linkHint():list.length?'遥测不完整，不参与评分。':'还没有本地记录'
 app.innerHTML=`<section class="panel standby">
  <div class="readyText"><div class="readyState"><i class="${link.online?'ok':''}"></i>${local?'DTR  /  WINDOWS':'DTR  /  WEB'} &nbsp;·&nbsp; ACC TELEMETRY</div>
   <h1>${heading}${releaseTag}</h1><p>${sub}</p>
   ${!here?'<p>'+(local?linkHint():'导入 .dtr、单圈 JSON 或模板 CSV，查看圈速、踏板和换挡时机。')+'</p>':''}
   <div class="actions">${connectionActions()}${!here&&list.length?btn('圈速记录','openHistory','history'):''}${local?btn('导入数据','import','upload'):''}${here&&cur?btn('查看回放','disconnect','play'):''}</div>
  </div>
  <div class="standbyLogo"><img src="wordmark.svg" alt="DTR"><span>DOWN TO TOP <em>RACING</em></span></div>
  <div class="readyStats">${stats([['数据来源',local?'DTR.exe':'网页版'],local?['连接 ACC',link.online?link.label:'未连接']:['实时遥测','Windows · DTR.exe'],['圈速记录',list.length]])}</div>
 </section>`+footer()
}
function showConnect(){
 modal('connect','连接 ACC',`<div class="connectStatus">${I('plug',22)}<strong id="connectionMsg">${local?linkTitle():'Windows · DTR.exe'}</strong></div>
 <p>${linkHint()}</p><div class="actions">${local?connectionActions():downloadAction()+localEntry()+btn('导入数据','import','upload')}${local&&link.enabled?btn('断开连接','disconnect','plug'):''}</div>
 ${local?'<p>Windows · DTR '+releaseLabel+' &nbsp; / &nbsp; 127.0.0.1:18742</p>':'<p>若本机仪表拒绝连接，请先启动 Windows 版 DTR.exe。</p>'}
 <p class="fine">网页和桌面版分别保存在本机。换设备时请导入 .dtr 备份。</p>`)
}
let removing=false
function describeLap(l){
 const date=new Date(l.stamp).toLocaleString(lang,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})
 return `<span class="recordName"><b>${esc(circuitName(l.track))} · 第 ${num(l.num)} 圈</b><small>${esc(carName(l.car))} · ${date}</small></span>
 <span class="recordTime">${clock(l.time)}<small class="${l.valid?'':'red'}">${l.demo?'演示 · ':''}${l.kind==='timing'?'仅记录圈速':l.valid?(l.wet?'湿地':'干地'):'无效圈'}</small></span>`
}
async function saveArchive(rows,button){
 if(!rows.length)return
 const caption=button.innerHTML
 button.disabled=true;button.textContent='处理中…'
 try{
  const blob=await backup(rows)
  saveFile('DTR-'+new Date().toISOString().slice(0,10)+'-'+rows.length+'.dtr',blob,'application/octet-stream')
 }catch{notify('无法导出，请减少所选圈数后重试。',6000)}
 finally{button.innerHTML=caption;button.disabled=false}
}
function manage(filter='all',checked=new Set()){
 if(!list.length){
  modal('manage','管理数据',`<div class="manageEmpty">${I('history',32)}<h3>还没有本地记录</h3><p>导入或跑完一圈后，就能在这里选择要导出或删除的记录。</p>
  <div class="actions">${btn('导入数据','import','upload','primary')}${btn('CSV 模板','sample','download')}</div></div>`)
  return
 }
 const filters=[['all','全部记录'],['session','本次练习'],['invalid','无效圈'],['import','导入的记录']]
 const current=inSession()
 const view=list.filter(l=>filter==='all'||filter==='session'&&(current.includes(l)||l.kind==='timing'&&l.session===(cur||list[0]).session)||filter==='invalid'&&!l.valid&&l.kind!=='timing'||filter==='import'&&l.src==='import')
 const chosen=new Set(view.filter(l=>checked.has(l.id)).map(l=>l.id))
 modal('manage','管理数据',`<div class="manageHead">${select('dataFilter','筛选记录',filters,filter)}
 <label class="selectAll"><input type="checkbox" id="selectAll" ${view.length?'':'disabled'}>全选</label></div>
 <div class="manageList">${view.map((l,i)=>`<label class="manageRow"><input type="checkbox" data-entry="${i}" ${chosen.has(l.id)?'checked':''}>${describeLap(l)}</label>`).join('')||'<p class="noMatch">没有符合条件的记录。</p>'}</div>
 <div class="manageFoot"><span aria-live="polite" id="selectedCount"></span><div class="actions">
 <button class="btn" id="saveSelected">${I('download',17)}导出所选</button><button class="btn danger" id="removeSelected">${I('trash',17)}删除所选</button></div></div>
 <p class="fine">.dtr 备份包含所选圈的遥测和笔记，未加密。请妥善保管。</p>`,true)
 const master=$('#selectAll'),saveButton=$('#saveSelected'),removeButton=$('#removeSelected')
 const inputs=$$('[data-entry]')
 function refresh(){
  master.checked=view.length>0&&chosen.size===view.length
  master.indeterminate=chosen.size>0&&chosen.size<view.length
  $('#selectedCount').textContent='已选 '+chosen.size+' / '+view.length
  saveButton.disabled=!chosen.size;removeButton.disabled=!chosen.size
 }
 function selected(){return view.filter(l=>chosen.has(l.id))}
 $('#dataFilter').onchange=e=>manage(e.target.value)
 for(const [i,input] of inputs.entries())input.onchange=()=>{
  if(input.checked)chosen.add(view[i].id);else chosen.delete(view[i].id)
  refresh()
 }
 master.onchange=()=>{
  inputs.forEach((box,i)=>{box.checked=master.checked;if(master.checked)chosen.add(view[i].id);else chosen.delete(view[i].id)})
  refresh()
 }
 saveButton.onclick=()=>saveArchive(selected(),saveButton)
 removeButton.onclick=()=>confirmDelete(selected(),()=>manage(filter,chosen))
 refresh()
}
function confirmDelete(laps,cancel=close){
 const items=laps.filter(l=>l&&list.includes(l)&&l.src!=='demo')
 if(!items.length||removing)return
 const ids=new Set(items.map(l=>l.id))
 modal('remove','确认删除 '+items.length+' 圈？',`<p>将删除所选圈的本地记录、遥测和笔记。此操作无法撤销，已导出的文件不受影响。</p>
 <div class="manageList preview">${items.map(l=>`<div class="manageRow">${describeLap(l)}</div>`).join('')}</div>
 <div class="actions"><button class="btn" id="cancelRemoval">取消</button>
 <button class="btn" id="backupBefore">${I('download',17)}导出所选</button>
 <button class="btn primary" id="confirmRemoval">${I('trash',17)}确认删除</button></div>`,true)
 $('#cancelRemoval').onclick=cancel
 $('#backupBefore').onclick=e=>saveArchive(items,e.currentTarget)
 $('#cancelRemoval').focus()
 $('#confirmRemoval').onclick=async e=>{
  if(removing)return
  removing=true
  const button=e.currentTarget
  button.textContent='处理中…'
  dlg.querySelectorAll('button').forEach(b=>b.disabled=true)
  try{
   const {deleted,failed}=await deleteSelected(list,ids)
   list=list.filter(l=>!deleted.has(l.id))
   calCache=null
   const next=deleted.has(cur?.id)?inSession(cur)[0]||all()[0]:cur
   updateLap(next,next===cur&&ref&&!deleted.has(ref.id)?ref:undefined)
   close();render()
   if(failed.size){manage('all',failed);$('#selectedCount').textContent='删除失败 '+failed.size+' 圈'}
   else notify('已删除 '+deleted.size+' 圈')
  }finally{removing=false}
 }
}
function showImport(){
 modal('import','导入圈速',`<button data-action="chooseFile" class="drop">${I('upload',32)}<strong>选择文件或拖放到这里</strong><span>.dtr · JSON · CSV</span></button>
 <p>用 .dtr 迁移多圈记录和笔记，或多选单圈 JSON 和模板 CSV。重复的圈会自动跳过。成绩汇总表不含遥测，无法导入。</p><p>CSV 须保留表头，转向用带正负号的原始输入，油门与刹车为 0–100。可选 gear、rpm、sector（0–2）和坐标。暂不支持直接导入 MoTeC 的 .ld 文件。</p>
 <div class="actions">${btn('CSV 模板','sample','download')}${btn('连接 ACC','connect','plug')}</div>`)
 $('.drop').ondragover=e=>{e.preventDefault();$('.drop').classList.add('hover')}
 $('.drop').ondragleave=()=>$('.drop').classList.remove('hover')
 $('.drop').ondrop=e=>{e.preventDefault();e.currentTarget.classList.remove('hover');loadFiles([...e.dataTransfer.files])}
}
let importing=false
async function loadFiles(files){
 if(!files.length||importing)return
 importing=true
 const session=uid(),ok=[],errors=[]
 const drop=$('.drop')
 if(drop){drop.disabled=true;drop.querySelector('strong').textContent='处理中…'}
 try{
  for(const f of files)try{
   const archive=/\.dtr$/i.test(f.name)
   if(!archive&&f.size>32*1024*1024)throw Error('单圈文件超过 32 MB')
   const parsed=archive?await restore(f):parseFile(await f.text(),f.name)
   let added=0
   for(const l of parsed){
    l.car=model(l.car).id;l.src='import'
    if(!archive)l.session=session
    if(list.some(a=>duplicate(a,l))||ok.some(a=>duplicate(a,l)))continue
    ok.push(compactLap(l));added++
   }
   if(!added)throw Error('这一圈已经导入。')
  }catch(e){errors.push([f.name,/[\u3400-\u9fff]/.test(e.message)?e.message:'存档损坏或格式错误'])}
  if(ok.length){
   list=[...ok,...list]
   const first=ok.find(l=>l.kind!=='timing');updateLap(first||cur);close();go(first?'analysis':'history')
   const pending=ok.map(l=>db('put',l))
   const writes=await Promise.allSettled(pending)
   const alternate=device.temporary||writes.some(r=>r.status==='rejected')
   notify(alternate?'本机存储空间不足或不可用，请先导出圈速文件。':'已导入 '+ok.length+' 圈',alternate?7000:3200)
  }
  if(errors.length)modal('errors','部分文件未导入',errors.map(([name,msg])=>'<p><b translate="no">'+esc(name)+'</b> · '+esc(msg)+'</p>').join('')+btn('重新选择','import','upload'))
 }finally{importing=false;if(drop?.isConnected){drop.disabled=false;drop.querySelector('strong').textContent='选择文件或拖放到这里'}}
}
$('#upload').onchange=e=>{loadFiles([...e.target.files]);e.target.value=''}
function storeLap(l){if(device.temporary){notify('当前不能持久保存圈速，可以导出 JSON。',6500);return}db('put',l).catch(()=>notify('本机存储空间不足或不可用，请先导出圈速文件。',6000))}
function receive(l){
 if(list.some(a=>a.packet===l.packet))return
 l.car=model(l.car).id
 const prior=list.find(a=>a.src==='acc'&&a.packet?.split('-')[0]===link.run&&same(l,a)&&a.num===l.num-1)
 if(prior&&prior.session!==l.session){link.session=prior.session;l.session=prior.session}
 list.unshift(l);storeLap(l);compactLap(l)
 if(l.kind==='timing'){
  if(page==='history'||page==='live'||!cur&&$('.standby'))render()
  notify('第 '+l.num+' 圈 · '+clock(l.time)+' · 仅记录圈速')
  return
 }
 if(auto){garageCar=l.car;save('car',garageCar)}
 if(!cur||!dlg.open&&(cur.demo||page==='live'||(page==='analysis'||page==='setup')&&cur===all()[1]&&!isPlaying||page==='history'&&(cur.session===l.session||cur===all()[1]))){
    updateLap(l);render()
 }
 const change=lapChange(l)
 const text='第 '+l.num+' 圈 · '+clock(l.time)+' · '+(l.valid?pct(score(l)):'无效圈')+(change?' · 较上一圈 '+(change.estimated?'≈ ':'')+pct(change.value):'')
 notify(text)
 if(voice&&window.speechSynthesis){
  const u=new SpeechSynthesisUtterance(T('第 '+l.num+' 圈')+', '+(l.valid?fixed(l.time,2)+' '+T('秒')+(score(l)!=null?', '+T('得分')+' '+score(l)+'%':''):T('无效圈')))
  u.lang=lang;speechSynthesis.speak(u)
 }
}
function connectionState(){
 const state=link.enabled+'|'+link.state+'|'+link.meta?.car+'|'+link.meta?.track+'|'+!!link.frame+'|'+link.problem+'|'+link.winerr+'|'+link.online
 if(lastStatus!==state){
  lastStatus=state;status()
  if(link.meta?.car&&auto){garageCar=model(link.meta.car).id;save('car',garageCar)}
  if(page==='live')live();else if($('.standby'))standby()
  if(modalType==='connect'&&dlg.open)showConnect()
 }
}
function status(){
 const st=$('#status'),con=$('#connection')
 st.className=link.online?'online':''
 st.textContent=link.enabled?(link.online?link.label:'重连中'):(cur?'本地记录':local?'未连接':'网页版')
 con.innerHTML=I('plug',17)+(local?(link.online?'已连接':'连接 ACC'):'连接说明')
 con.classList.toggle('primary',local&&!link.online)
}
function source(){
 modal('source','数据来源',`<p>${cur?.demo?'当前为模拟演示数据，不计入你的真实成绩。':device.temporary?'当前不能持久保存圈速，可以导出 JSON。':local?'记录保存在这台电脑的 DTR 文件夹。':'当前数据保存在本机浏览器。'}</p>
 <div class="actions">${list.length?btn('最近记录','real','history'):''}${btn('导入数据','import','upload')}${btn('连接说明','connect','plug','primary')}</div>
 ${local?`<h3>完圈语音</h3><label class="toggle"><input type="checkbox" id="voice" ${voice?'checked':''}>完圈后播报圈速和得分</label><p>使用系统支持的语音，仅在实时采集时播报。</p>`:''}`)
}
function help(){
 modal('help','使用说明',`<div class="actions">${btn('新手引导','guide','guide')}${btn('导入数据','import','upload')}${btn('管理数据','manage','list')}</div><h3>开始采集</h3><p>打开桌面版后进入 ACC 驾驶座，保持仪表窗口运行。浏览器的本地记录可能随清除网站数据而消失，请及时导出重要圈速。</p>
 <h3>选择参考圈</h3><p>点击顶部圈速切换。默认选择另一圈同车、同赛道、同干湿条件的最快有效圈。新最快圈会和之前的最快圈比较。</p>
 <h3>复盘方式</h3><p>点赛道弯号或建议查看曲线和走线。按赛道进度对齐，正值为用时更长。地图显示局部差距，右侧显示完整弯段差距。蒙扎预设弯号为近似位置，其他赛道的 C 编号由转向峰值自动识别，距离按速度积分估算。</p>
 <p>刹车点取达到 10% 的起点，给油点取弯心附近达到 35% 的位置。带刹转向统计刹车 5–80% 且转向输入超过 6% 的重叠时间。转向以游戏输入的百分比示意，推头和甩尾提示仅为线索。</p>
 <h3>评分与换挡</h3><p>对比分以相邻的上一圈为 100%。本圈用时减少 2% 得 102%，增加 2% 得 98%。仅比较同场次、同车、同赛道、同干湿条件的连续有效圈。</p><p>AM、Pro、超 Pro 只按圈速计分。换挡时机以两圈同一组挡位的换挡距离比较，只有一圈出现的挡位会单独标记。短于 0.85 秒的反向换挡会被提示。</p>
 <div class="actions">${btn('连接说明','connect','plug')}${cur?btn('评分规则','scores','info'):''}${btn(local?'语音设置':'数据来源','source','settings')}</div>`)
}
function lapMenu(a){
 let isRef=a==='reference'
 const ls=compatible().filter(l=>!isRef||l.valid&&l!==cur).sort((a,b)=>a.time-b.time)
 modal(a,isRef?'选择参考圈':'选择分析圈',`<p>${esc(circuitName(cur.track))} · ${esc(carName(cur.car))} · ${cur.wet?'湿地':'干地'}</p>${ls.map((l,i)=>`<button class="lapChoice ${(isRef?ref:cur)===l?'selected':''}" data-action="selectLap" data-id="${l.id}"><span>第 ${num(l.num)} 圈 <small>${l.demo?'演示':new Date(l.stamp).toLocaleDateString(lang)} ${l.valid?(i===0&&isRef?' · 最快':''):' · 无效'}</small></span><b>${clock(l.time)}</b></button>`).join('')||'<p>暂无可用的有效参考圈。</p>'}<div class="actions">${btn('圈速记录','openHistory','history')}${btn('导入数据','import','upload')}</div>`)
}
function render(){
 pause();clearInterval(liveTimer);expanded='';document.body.classList.remove('locked')
 page=['live','history','garage','setup','tracks'].includes(location.hash.slice(1))?location.hash.slice(1):'analysis'
 $$('nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===page));status()
 if(!cur&&page==='history'&&list.length)return history()
 if(!cur&&['analysis','history','setup'].includes(page))return standby()
 if(page==='analysis')analysis();if(page==='history')history();if(page==='garage')garage();if(page==='live')live();if(page==='setup')setupPage();if(page==='tracks')trackPage()
}
function go(p){close();if(location.hash==='#'+p)render();else location.hash=p;scrollTo(0,0)}
function expand(k){
 expanded=expanded?'':k
 document.body.classList.toggle('locked',!!expanded)
 $('#mapPanel').classList.toggle('expanded',expanded==='map')
 $('#charts').classList.toggle('expanded',expanded==='chart')
 for(let [action,key] of [['expandMap','map'],['expandChart','chart']]){
  const b=$('[data-action="'+action+'"]');b.innerHTML=I(expanded===key?'close':'expand',18);b.setAttribute('aria-label',expanded===key?'退出放大':'放大')
 }
 drawCharts();paint()
}
function drawShifts(){$('.shiftPanel').outerHTML=shiftTable()}
function handle(e){
 const el=e.target.closest('[data-action]');if(!el)return
 const a=el.dataset.action,t=corners.find(c=>c.id===el.dataset.turn),l=list.find(l=>l.id===el.closest('[data-id]')?.dataset.id)
 if(a!=='play'&&a!=='restart')pause()
 switch(a){
 case 'notes':notes();break
 case 'garage':go('garage');break
 case 'dry':case 'wet':trackWet=a==='wet';trackPage();break
 case 'trackDetail':trackDetail(el.dataset.track);break
 case 'saveNotes':cur.note=$('#note').value;if(cur.src!=='demo')storeLap(cur);close();notify(device.temporary?'当前不能持久保存圈速，可以导出 JSON。':'已保存笔记');break
 case 'setting':setupKey=el.dataset.key;setupPage();break
 case 'close':close();break
 case 'source':source();break
 case 'help':help();break
 case 'guide':close();if(expanded)expand('');guide.show();break
 case 'manage':manage();break
 case 'current':case 'reference':lapMenu(a);break
 case 'selectLap':if(modalType==='reference')updateLap(cur,l);else updateLap(l);close();render();break
 case 'swap':if(ref){updateLap(ref,cur);render()}break
 case 'scores':showScores();break
 case 'level':level=Number(el.dataset.level);save('level',level);if(dlg.open)showScores();refreshUnder();break
 case 'restore':delete custom[scoreKey(cur)];save('targets',custom);showScores();refreshUnder();break
 case 'openHistory':go('history');break
 case 'check':inputCheck();break
 case 'watch':go('live');break
 case 'toGarage':garageCar=model(page==='live'&&link.frame?link.meta.car:cur?.car||garageCar).id;category='全部';go('garage');break
 case 'export':if(!cur){manage();break}modal('export','导出分析圈',`<p>第 ${num(cur.num)} 圈 · ${clock(cur.time)}</p><div class="actions">${btn('完整 JSON','saveLap','download','primary')}${btn('CSV 数据','saveCSV','download')}</div><p>JSON 包含笔记，CSV 适合表格分析。要备份多圈，请在「管理数据」中勾选并导出。</p>${btn('管理数据','manage','list')}`);break
 case 'saveLap':exportLap(l||cur);close();break
 case 'saveCSV':case 'sample':saveFile(a==='sample'?'DTR-template.csv':'DTR-Lap-'+num(cur.num)+'.csv',csv(a==='sample'?{rows:[]}:cur),'text/csv');break
 case 'import':showImport();break
 case 'chooseFile':$('#upload').click();break
 case 'install':case 'download': if(!local)desktopMenu();else showConnect();break
 case 'updateGuide':showUpdateGuide();break
 case 'backToDownloads':desktopMenu();dlg.querySelector('.updateGuideLink')?.focus();break
 case 'installWeb':awaitInstall();break
 case 'connect':showConnect();break
 case 'disconnect':link.stop();close();notify('已断开，重新连接可继续读取。');break
 case 'try':if(local)link.start();showConnect();status();break
 case 'real':if(list.length){updateLap(all()[0]);go(cur?'analysis':'history')}break
 case 'plus':case 'minus':case 'resetZoom':zoom=clamp(a==='resetZoom'?1:zoom+(a==='plus'?.25:-.25),1,3);if(zoom===1)pan=[0,0];$('#zoomRead').textContent=fixed(zoom*100)+'%';drawMap();break
 case 'expandMap':case 'expandChart':expand(a==='expandMap'?'map':'chart');break
 case 'detail':case 'tip':if(t){if(page==='analysis')pick(t);else{picked=t;progress=t.point};showCorner(t)}break
 case 'focusTurn':close();detail=true;progress=picked.point;if(page!=='analysis'){go('analysis');window.addEventListener('hashchange',()=>$('#charts')?.scrollIntoView({behavior:'smooth'}),{once:true})}else{rechart();$('#charts').scrollIntoView({behavior:'smooth',block:'start'})}break
 case 'allTips':modal('allTips','全部弯道',`<p>${ref?'按行驶顺序显示各段时间差。点击弯道查看详情。':'选择有效参考圈后可解锁建议。'}</p>${corners.map(c=>adviceRow(c,true)).join('')||'<p>未检测到弯道。</p>'}`,true);break
 case 'whole':case 'section':
  if(!picked&&a==='section'){notify('该圈没有可识别的弯道');break}
  detail=a==='section';if(detail)progress=picked.point;rechart();if(expanded==='chart')$('#charts').classList.add('expanded');drawCharts();paint();break
 case 'channels':modal('channels','自定义曲线',channels(cur,ref).map(([k,n])=>`<label class="checkrow"><input type="checkbox" data-channel="${k}" ${channelKeys.includes(k)?'checked':''}>${n}</label>`).join('')+btn('应用','applyChannels','check','primary'));break
 case 'applyChannels':{let keys=$$('[data-channel]:checked').map(x=>x.dataset.channel);if(!keys.length){$('[data-channel]').checked=true;return}channelKeys=keys;save('channels',keys);close();rechart();if(expanded==='chart')$('#charts').classList.add('expanded');drawCharts();paint();break}
 case 'play':play();break
 case 'restart':pause();progress=viewWindow[0];paint();break
 case 'moreShifts':showAllShifts=!showAllShifts;drawShifts();break
 case 'seekShift':detail=false;progress=Number(el.dataset.p);picked=corners.find(c=>progress>=c.lo&&progress<c.hi)||picked;if(picked&&Math.abs(progress-picked.p)*cur.len<300)detail=true;if(!channelKeys.includes('gear'))channelKeys.push('gear');if(!channelKeys.includes('rpm'))channelKeys.push('rpm');rechart();$('#charts').scrollIntoView({behavior:'smooth'});break
 case 'lapClick':updateLap(l);go('analysis');break
 case 'report':{
  const laps=inSession().sort((a,b)=>a.num-b.num),versus=comparisons(laps)
  const rows=laps.map(l=>{
   const change=versus.get(l)
   return [l.num,l.time,+l.valid,...(sectors(l)||['','','']),...levels.map((_,i)=>grade(l,i,custom)),change?.value,change?.delta.toFixed(3)].join(',')
  })
  saveFile('DTR-session.csv','lap,time_s,valid,S1_s,S2_s,S3_s,AM_pct,Pro_pct,SuperPro_pct,vs_previous_pct,vs_previous_s\n'+rows.join('\n'),'text/csv');break
 }
 case 'remove':confirmDelete([l]);break
 case 'cat':category=el.dataset.key;garage();break
 case 'car':{let s=$('.carlist').scrollTop,term=$('#search').value;garageCar=el.dataset.car;save('car',garageCar);garage();$('#search').value=term;$('#search').dispatchEvent(new Event('input'));$('.carlist').scrollTop=s;break}
 case 'saveTune':case 'autoTune':if(a==='autoTune')delete tunes[garageCar];else tunes[garageCar]=Object.fromEntries(['brake','steer','gas'].map(k=>[k,Number($('#tune-'+k).value)]));save('tunes',tunes);updateLap(cur,ref);garage();notify('已更新本车设置');break
 case 'analyzeCar':updateLap(all().find(l=>model(l.car).id===garageCar));go('analysis');break
 case 'demoPause':demoMoving=!demoMoving;live();break
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notify('当前浏览器不支持全屏'));break
 }
}
document.addEventListener('click',handle)
document.addEventListener('change',e=>{
 let id=e.target.id,v=e.target.value
 if(id==='mapMode'){mapMode=v;$('#mapKey').innerHTML=mapKey();drawMap()}
 if(id==='shiftType'){shiftFilter=v;showAllShifts=false;drawShifts()}
 if(id==='speed')playSpeed=+v
 if(id==='session'){updateLap(all().find(l=>l.id===v));history();status()}
 if(id==='autoCar'){auto=e.target.checked;save('auto',auto);if(auto&&link.meta?.car){garageCar=model(link.meta.car).id;garage()}}
 if(id==='voice'){voice=e.target.checked;save('voice',voice);if(voice&&!window.speechSynthesis)notify('当前浏览器没有可用语音。')}
})
function openDownloadLink(){if(hosted&&location.hash==='#download')desktopMenu()}
window.addEventListener('hashchange',()=>{close();render();openDownloadLink();scrollTo(0,0)})
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.open&&expanded)expand('')})
let wait
window.addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(page==='analysis'){drawCharts();paint()}if(page==='live')live()},120)})
dlg.onclose=()=>{if(!dlg.open){modalType='';if(location.hash==='#download')window.history.replaceState(null,'','#analysis')}}
dlg.oncancel=e=>{if(removing)e.preventDefault()}
dlg.onclick=e=>{if(!removing&&e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
list=await openDevice()
updateLap(all()[0])
if(local&&!location.hash)historyReplace()
function historyReplace(){window.history.replaceState(null,'','#live')}
if(local)link.start()
render()
openDownloadLink()
if(unreadable)notify('有存档未能读取，原文件已保留。',8000)
else if(device.temporary)notify('当前不能持久保存圈速，可以导出 JSON。',6500)

function setupPage(){
 const info=overviewFor(cur),other=ref?overviewFor(ref):null
 const sets=pairs(cur,compatible(),setupKey)
 const n=v=>v==null?'—':v
 const segs=corners.map(c=>[c,windowData(cur,c),ref&&windowData(ref,c)])
 const pos=p=>p==null?'—':fixed(cur.len*p)+' m'
 const pair=(x,y,k,d=1)=>`<span class="red">${fixed(x[k],d)}</span>${y?' / <span class="cyan">'+fixed(y[k],d)+'</span>':''}`
 const wheels=['左前','右前','左后','右后']
 const lset=inSession().sort((a,b)=>a.num-b.num)
 const counts=info.changes
 app.innerHTML=overview()+`<section class="panel">
 <div class="panelhead">${title('settings','车内设置')}<span class="tracklen">${info.compound} · ${fixed(info.road,1)} °C</span><div class="right">${btn('调校笔记','notes','list')}</div></div>
 <div class="metricRow ctrlRow">${info.items.map(v=>`<button class="${setupKey===v.k?'active':''}" data-action="setting" data-key="${v.k}"><span>${v.name}</span><b>${v.first}${v.changed?' *':''}</b><small class="cyan">参考 ${other?.values[v.k]??'—'}</small></button>`).join('')}<div><span>起始油量</span><b>${fixed(info.fuel,1)} L</b><small>消耗 ${fixed(info.used,2)} L</small></div></div>
 <div class="setupBody"><h3>${esc(controls[setupKey])} · 单项对照</h3><p>${settingAdvice(setupKey,sets,info)}</p></div>
 ${sets.length?`<div class="scroll"><table><thead><tr><th>${controls[setupKey]}</th><th>有效圈</th><th>中位圈速</th><th>TC 介入</th><th>ABS 介入</th><th>每圈耗油</th><th>平均出弯速度</th><th>平均制动距离</th></tr></thead><tbody>${sets.map(r=>{
  let m=r.group.map(l=>corners.map(t=>windowData(l,t)))
  return `<tr><td>${r.v}</td><td>${r.n}</td><td>${clock(r.time)}</td><td>${fixed(r.tc,2)} s</td><td>${fixed(r.abs,2)} s</td><td>${fixed(r.used,2)} L</td><td>${fixed(median(m.map(row=>mean(row.map(x=>x.exit)))),1)} km/h</td><td>${fixed(median(m.map(row=>mean(row.filter(x=>x.brake>15).map(x=>x.brake)))),1)} m</td></tr>`}).join('')}</tbody></table></div>`:''}
 <div class="setupBody"><p class="fine">仅比较同车型、同赛道、同胎种、同抓地等级的有效圈。相对分析圈，起始油量相差不超过 8 L，赛道温差不超过 4 °C，其他四项设置保持一致。表中采用各圈的中位数。数据反映关联，无法排除车手、调校及交通影响。</p>
 <p class="fine">BB 为游戏共享内存原始比例，与部分车型仪表有固定偏移。TC2 对应 TC Cut，部分车不提供。* 表示本圈中途有调整。</p>
 <details><summary>圈内调整 · ${counts.length} 次</summary>${counts.map(r=>`<p>${pos(r.p)}　${r.name}　${r.from} → ${r.to}</p>`).join('')||'<p>本圈没有检测到设置变化。</p>'}</details></div></section>
 <section class="panel extras"><div class="panelhead">${title('target','逐弯介入与挡位')}<span class="tracklen">红色为分析圈，蓝色为参考圈</span></div>
 <div class="scroll"><table><thead><tr><th>弯道</th><th>TC / ABS 设定</th><th>TC 秒数</th><th>ABS 秒数</th><th>弯心挡位</th><th>出口 km/h</th><th>加速增量 km/h</th><th>制动距离 m</th><th>建议</th></tr></thead>
 <tbody>${segs.map(([c,x,y])=>`<tr data-action="detail" data-turn="${c.id}"><td><button>${c.id}</button></td><td>${n(x.tcLevel)} / ${n(x.absLevel)}</td>${[['tc',2],['abs',2],['turnGear',0],['exit',1],['accel',1],['brake',0]].map(([k,d])=>'<td>'+pair(x,y,k,d)+'</td>').join('')}<td>${suggestTurn(x,y).length} 条 · 详情</td></tr>`).join('')}</tbody></table></div>
 <div class="noteRow"><p>出口速度与加速增量按弯心后约 90 m 测算，连续弯可能包含下一弯。制动距离累计刹车超过 10% 的路段。点选弯道查看介入起点和改进建议。</p></div></section>
 <section class="panel extras"><div class="panelhead">${title('target','轮胎与刹车温度')}</div><div class="scroll"><table><thead><tr><th>位置</th><th>平均胎压 PSI</th><th>胎芯均温 °C</th><th>刹车均温 °C</th><th>刹车峰值 °C</th></tr></thead><tbody>
 ${info.tyres.map((w,i)=>`<tr><td>${wheels[i]}</td>${['psi','temp','brakeTemp','peak'].map(k=>'<td>'+pair(w,other?.tyres[i],k)+'</td>').join('')}</tr>`).join('')}
 ${[0,2].map(i=>`<tr><td>${i?'后':'前'}轴 · 左减右</td>${['psi','temp','brakeTemp','peak'].map(k=>'<td>'+delta((info.tyres[i][k]??NaN)-(info.tyres[i+1][k]??NaN),1)+'</td>').join('')}</tr>`).join('')}</tbody></table></div>
 <div class="setupBody"><details><summary>本次长距离变化 · ${lset.length} 圈</summary>
 <div class="scroll"><table><thead><tr><th>圈次</th><th>圈速</th><th>平均胎压 PSI</th><th>胎温 °C</th><th>刹车温度 °C</th><th>耗油 L</th><th>TC / ABS s</th></tr></thead><tbody>${lset.map(l=>{let o=overviewFor(l);return `<tr><td>${num(l.num)}</td><td>${clock(l.time)}</td>${['psi','temp','brakeTemp'].map(k=>'<td>'+fixed(mean(o.tyres.map(w=>w[k]).filter(Number.isFinite)),1)+'</td>').join('')}<td>${fixed(o.used,2)}</td><td>${fixed(o.tc,2)} / ${fixed(o.abs,2)}</td></tr>`}).join('')}</tbody></table></div></details></div></section>${footer()}`
}
function extraTurn(c){
 const a=windowData(cur,c),b=ref?windowData(ref,c):null
 const mark=p=>p==null?'—':fixed(p*cur.len)+' m'
 const tips=suggestTurn(a,b)
 const data=[['弯心挡位','turnGear'],['转入点','turnIn',mark],['全油门位置','full',mark],['二次收油','second'],['首次 TC 介入','tcFirst',mark],['首次 ABS 介入','absFirst',mark],['油刹重叠','overlap',x=>fixed(x,2)+' s'],['出口速度','exit',x=>fixed(x,1)+' km/h']]
 return `<details ${page==='setup'?'open':''}><summary>挡位、踏板与电控 · ${tips.length} 条建议</summary>${tips.map(t=>'<p>'+t+'</p>').join('')}<table class="compact"><thead><tr><th>数据</th><th class="red">分析圈</th><th class="cyan">参考圈</th></tr></thead><tbody>${data.map(([k,s,f=x=>x??'—'])=>`<tr><td>${k}</td><td>${f(a[s])}</td><td>${b?f(b[s]):'—'}</td></tr>`).join('')}</tbody></table></details>`
}
function notes(){
 modal('notes','第 '+num(cur.num)+' 圈 · 调校笔记',`<p>${esc(carName(cur.car))} · ${esc(circuitName(cur.track))}</p><textarea id="note" rows="6" maxlength="600" placeholder="记录尾翼、防倾杆、差速器、悬挂、胎压设置和驾驶感受…">${esc(cur.note||'')}</textarea><p>${cur.src==='demo'?'演示笔记仅本次页面有效。':'保存在本机，完整 JSON 导出包含本条笔记。'}</p>${btn('保存笔记','saveNotes','check','primary')}`)
}
function trackPage(){
 const car=model(garageCar)
 const byCar=all().filter(l=>model(l.car).id===car.id&&l.wet===trackWet&&!l.demo)
 app.innerHTML=`<div class="pagetitle"><div><h1>赛道库${releaseTag}</h1><p>ACC 全部 25 条赛道 · 11 条本体与 14 条 DLC 赛道</p></div><div class="right">${btn(esc(car.name),'garage','car')}${btn('导入圈速','import','upload')}</div></div>
 <div class="panel trackList">
 <div class="panelhead"><input type="search" id="trackSearch" aria-label="搜索赛道" placeholder="名称、国家或代码">${select('pack','筛选赛道',[['all','全部赛道'],...packs.map((p,i)=>[i,p])],trackPack)}<div class="right"><div class="segment"><button data-action="dry" class="${!trackWet?'active':''}">干地</button><button data-action="wet" class="${trackWet?'active':''}">湿地</button></div>${levelsBar()}</div></div>
 <div class="scroll"><table><thead><tr><th>赛道</th><th>地点</th><th>约长</th><th>内容包</th><th>本车目标 · ${levels[level][0]} ${rangeLabel(level)}</th><th>最快有效圈</th><th>练习</th></tr></thead><tbody>
 ${tracks.map(t=>{
   const l=byCar.filter(l=>circuit(l.track)?.id===t.id),fast=l.filter(r=>r.valid).sort((a,b)=>a.time-b.time)[0]
   const band=paceBand({track:t.id,car:car.id,wet:trackWet,demo:false},level,custom)
   return `<tr data-track="${t.id}" data-pack="${t.pack}" data-action="trackDetail"><td><button class="trackName">${t.cn}</button><small>${lang==='zh-CN'?t.en:t.id.toUpperCase().replaceAll('_',' ')}</small></td><td>${t.country}</td><td>${fixed(t.km,2)} km</td><td>${packs[t.pack]}</td><td>${band?bandText(band):'自定义'}</td><td class="${fast?'green':''}">${fast?clock(fast.time):'—'}</td><td>${l.length?'查看 '+l.length+' 圈':'设置目标'}</td></tr>`
 }).join('')}</tbody></table></div>
 <div class="noteRow"><p>实跑全圈后按 ACC 坐标绘制走线。除蒙扎预设弯号外，其余弯道按转向自动编号。赛道库只统计你的本地记录。</p></div></div>${footer()}`
 const filter=()=>{
   const q=$('#trackSearch').value.trim().toLowerCase()
   $$('[data-track]').forEach(r=>r.hidden=(trackPack!=='all'&&r.dataset.pack!==trackPack)||!((r.textContent+r.dataset.track).toLowerCase().includes(q)))
 }
 $('#trackSearch').oninput=filter;$('#pack').onchange=e=>{trackPack=e.target.value;filter()};filter()
}
function trackDetail(id){
 const t=circuit(id),c=model(garageCar),ls=all().filter(l=>!l.demo&&circuit(l.track)?.id===id&&model(l.car).id===c.id&&l.wet===trackWet)
 const l={track:id,car:c.id,wet:trackWet,demo:false},key=scoreKey(l),base=custom[key]
 modal('track',lang==='zh-CN'?t.cn+' · '+t.en:t.en,`<p>${esc(c.name)} · ${t.country} · ${trackWet?'湿地':'干地'} · ${packs[t.pack]}</p>${bandRows(l)}
 <h3>自定义 100% 基准圈速</h3><div class="formline"><input aria-label="目标圈速" id="trackTime" value="${base?clock(base):''}" placeholder="${clock(standard(l,level)||100)}">${btn('保存目标','saveTrack','check','primary')}${custom[key]?btn('恢复','resetTrack'):''}</div><p class="error" id="trackError"></p>
 <p>${base?'自定义基准适用于此车、赛道和干湿条件下的三档评分。':standard(l)?'AM 沿用原来的 GT3 参考时间。Pro 和超 Pro 采用 2026-05-06 的 Top 8 平均圈速表。':'当前组合需要自设目标。'}</p>
 <h3>本车的本地记录</h3>${ls.slice(0,10).map(z=>`<button data-id="${z.id}" data-action="lapClick" class="lapChoice"><span>第 ${z.num} 圈 · ${z.valid?pct(score(z)):'无效'}</span><b>${clock(z.time)}</b></button>`).join('')||'<p>暂无本车记录，开始练习后自动识别赛道并生成地图。</p>'}
 <div class="actions">${btn('开始采集','connect','plug')}${btn('导入圈速','import','upload')}</div>`)
 const saveVal=(value)=>{
   if(value)custom[key]=value;else delete custom[key]
   save('targets',custom);trackPage();trackDetail(id)
 }
 $('[data-action="saveTrack"]').onclick=()=>{
   const m=$('#trackTime').value.trim().match(/^(?:(\d{1,2}):)?(\d{1,3}(?:\.\d{1,3})?)$/),v=m&&+(m[1]||0)*60+Number(m[2])
   if(!m||v<10||v>3600||m[1]&&+m[2]>=60){$('#trackError').textContent='请输入有效圈速，例如 1:46.700。';return}
   saveVal(v)
 }
 const restore=$('[data-action="resetTrack"]');if(restore)restore.onclick=()=>saveVal(null)
}

function inputCheck(){
 modal('check','采集诊断',`<p>仅显示来自本机 ACC 的实时读数。轻踩踏板并转动方向盘，观察数值是否变化。</p><div id="signals"></div><p>设定值与介入信号分开显示。零值不能证明该车型支持此项。</p><div class="actions">${btn('连接说明','connect','plug')}${btn('实时仪表','watch','pulse')}</div>`)
 function refresh(){
  const box=$('#signals')
  if(!box||!dlg.open||modalType!=='check')return
  const f=link.frame
  if(!link.enabled||!link.online||link.state!==2||!f||Date.now()-link.lastTick>2000){
   box.innerHTML=`<h3>${linkTitle()}</h3><p>${linkHint()}</p>`
  }else{
   const digits=[['油门','g'],['刹车','b'],['转向','s'],['离合','clutch'],['TC · tc','tcRaw'],['ABS · abs','absRaw'],['TC · tcInAction','tcFlag'],['ABS · absInAction','absFlag']]
   box.innerHTML=`<h3 class="green">ACC · ${esc(link.meta.car)} · ${esc(link.meta.track)}</h3><p>已接收采样 · ${link.count}</p>
   <p>ACC · 已完成圈数 ${f.laps}　 上一圈用时 ${officialTime(f.last)?clock(f.last):'—'}<br>DTR · 本次记录 ${list.filter(l=>l.session===link.session).length}　 ${link.rec.message}</p>
   <table class="compact"><thead><tr><th>数据</th><th>当前值</th><th>峰值</th></tr></thead><tbody>${digits.map(([label,key])=>`<tr><td>${label}</td><td>${fixed(f[key],3)}</td><td>${fixed(link.peaks[key],3)}</td></tr>`).join('')}</tbody></table>
   <p>TC / ABS 设定 · ${f.tcLevel} / ${f.absLevel}　 TC2 · ${f.tcCut}　 BB · ${fixed(f.bb,1)}%　 MAP · ${f.map}</p><p>${fixed(f.v)} km/h · ${fixed(f.rpm)} rpm · ${f.gear===0?'N':f.gear===-1?'R':f.gear} · ${fixed(f.p*100,1)}%</p>`
  }
  box.insertAdjacentHTML('beforeend','<p class="fine">DTR '+releaseLabel+' · 127.0.0.1:18742 · '+(link.online?'已连接':'未连接')+(link.online&&Number.isInteger(link.mapped)?' · ACC '+link.mapped+'/3':'')+(link.winerr?' · Windows '+link.winerr:'')+(link.http?' · HTTP '+link.http:'')+'</p>')
  setTimeout(refresh,250)
 }
 refresh()
}

