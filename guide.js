import {icon} from './icons.js'

const steps=[
 ['圈速分析','点地图上的弯号，查看刹车、转向和给油建议。换成自己的数据后，选同车、同赛道、相同干湿条件的两圈对比。','蒙扎演示','examples','map'],
 ['导入数据','点「导入数据」，选择或拖入 DTR 存档、单圈 JSON 或模板 CSV。可多选。第一次使用可以下载 CSV 示例，再把它拖回来。','导入数据','import','upload'],
 ['导出数据','在「圈速记录」打开「管理数据」，勾选要带走的圈，点「导出所选」。换设备时导入这个 .dtr 文件。单圈也可在曲线下方导出 JSON 或 CSV。','导出','export','download'],
 ['清理记录','打开「管理数据」，筛选本次练习或无效圈，勾选后点「删除所选」。确认前可以先导出备份。已下载的文件不受影响。','管理数据','manage','list']
]
export function initGuide(get,save){
 const host=document.querySelector('#guide')
 let index=0,open=!get('guideSeen',false)
 function draw(){
  host.hidden=!open
  if(!open){host.replaceChildren();return}
  const [label,text,action,key,glyph]=steps[index]
  host.innerHTML=`<div class="tourHead">
   <strong>${icon('guide',18)}新手引导 <small>0${index+1} / 04</small></strong>
   <div class="tourSteps">${steps.map(([title],n)=>`<button type="button" data-step="${n}" aria-current="${n===index?'step':'false'}"><i>0${n+1}</i>${title}</button>`).join('')}</div>
   <button class="tourSkip" data-done aria-label="跳过引导" title="跳过引导"><span>跳过引导</span>${icon('close',16)}</button>
  </div>
  <div class="tourBody">
   <div class="tourCopy" aria-live="polite"><p>${text}</p>${index===0?'<small>记录自动保存在本机，右上角可随时重看引导。</small>':''}</div>
   <div class="tourControls">
    <button class="btn" data-action="${key}">${icon(glyph,17)}${action}</button>
    ${index===1?'<button class="link" data-action="sample">CSV 示例</button>':''}
    ${index?'<button data-step="'+(index-1)+'" class="tourBack">上一步</button>':''}
    ${index===steps.length-1?'<button class="btn primary" data-done>完成引导</button>':'<button class="btn primary" data-step="'+(index+1)+'">下一步</button>'}
   </div>
  </div>`
 }
 host.onclick=e=>{
  const trigger=e.target.closest('button')
  if(!trigger||trigger.dataset.action)return
  const keyboard=e.detail===0
  if(trigger.hasAttribute('data-done')){
   open=false;save('guideSeen',true);draw()
   if(keyboard)document.querySelector('#guideButton').focus()
  }else if(trigger.hasAttribute('data-step')){
   index=+trigger.dataset.step;draw()
   if(keyboard)host.querySelector('[aria-current=step]').focus()
  }
 }
 draw()
 return {draw,show(){index=0;open=true;draw();host.scrollIntoView({block:'nearest'});host.querySelector('[aria-current=step]').focus({preventScroll:true})}}
}
