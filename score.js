import {model} from './cars.js'
import {clamp,same} from './engine.js'
import {circuit} from './tracks.js'
// AM only. ACC GT3 Hot Lap reference times, rounded to the nearest tenth.
// https://www.simracingalliance.com/about/reference-lap-times
const refs={barcelona:102.8,brandshatch:82.5,cota:124.6,circuitoftheamericas:124.6,donington:85.9,doningtonpark:85.9,hungaroring:102.4,imola:99.9,indianapolis:94.9,kyalami:99.8,lagunaseca:81.3,misano:92.7,monza:106.7,mountpanorama:119.6,bathurst:119.6,nordschleife:490,nurburgring24h:490,nurburgring:113.3,oultonpark:92.5,paulricard:112.9,redbullring:87.6,silverstone:116.8,snetterton:105.6,spa:136.4,spafrancorchamps:136.4,suzuka:118.7,valencia:89.7,watkinsglen:103.2,zandvoort:94.7,zolder:87.4}
// Supplied GT3 dry reference chart, 2026-05-06. Values in centiseconds:
// Top 8 average, 101%, 102%, 103%, 104%. Use the displayed columns as
// published. Recalculating them from the rounded average can lose 0.01 s.
const chart={
 barcelona:      [10243,10346,10448,10551,10653],
 brands_hatch:   [ 8202, 8285, 8367, 8449, 8531],
 cota:           [12416,12540,12665,12789,12913],
 donington:      [ 8534, 8619, 8704, 8790, 8875],
 hungaroring:    [10217,10319,10421,10524,10626],
 imola:          [ 9924,10024,10123,10222,10321],
 indianapolis:   [ 9488, 9583, 9678, 9773, 9868],
 kyalami:        [ 9940,10039,10138,10238,10337],
 laguna_seca:    [ 8114, 8195, 8276, 8358, 8439],
 misano:         [ 9233, 9325, 9417, 9510, 9602],
 monza:          [10570,10676,10782,10887,10993],
 mount_panorama: [11882,12001,12120,12239,12357],
 nurburgring_24h:[48347,48830,49314,49797,50281],
 nurburgring:    [11241,11353,11466,11578,11690],
 oulton_park:    [ 9176, 9268, 9360, 9452, 9543],
 paul_ricard:    [11198,11310,11422,11534,11646],
 red_bull_ring:  [ 8696, 8783, 8870, 8957, 9044],
 silverstone:    [11641,11757,11874,11990,12106],
 snetterton:     [10502,10607,10712,10817,10922],
 spa:            [13517,13652,13787,13922,14057],
 suzuka:         [11776,11894,12012,12129,12247],
 valencia:       [ 8960, 9050, 9139, 9229, 9318],
 watkins_glen:   [10239,10341,10443,10546,10648],
 zandvoort:      [ 9459, 9553, 9648, 9743, 9837],
 zolder:         [ 8672, 8759, 8845, 8932, 9019]
}
export const levels=[['AM',104,104],['Pro',103,104],['超 Pro',101,102]]
export const rangeLabel=i=>i===0?'104%':levels[i][1]+'–'+levels[i][2]+'%'

export const identity=l=>l.track.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'').replace(/20\d\d$/,'')
export const scoreKey=l=>[identity(l),l.car.toLowerCase(),l.wet?'rain':'dry',l.demo?'demo':'local'].join('|')
export function gt3(l){
 const type=model(l.car).cat;if(type!=="ACC")return type==="GT3"
 const c=l.car.toLowerCase()
 return !/(gt4|gt2|cup|challenge|trofeo|super_trofeo|ferrari_488_chl|bmw_m2|maserati_mc|porsche_992_cup|ferrari_488_gt_modificata|lamborghini_huracan_st|gallardo_st)/.test(c)&&/(gt3|_lms|huracan|^bmw_m[46]|^jaguar_g3|_r_ex|^bentley_continental|^amr_v12|^mclaren_720s|^lexus_rc|^nissan_gt|^porsche_99.*_r)/.test(c)
}
const preset=l=>!l.wet&&gt3(l)?chart[circuit(l.track)?.id]:null
export function standard(lap,level=0){
 if(level===0)return !lap.wet&&gt3(lap)?refs[identity(lap)]||null:null
 const row=preset(lap)
 return row?row[0]/100:null
}
export function paceBand(lap,level,custom={}){
 const baseline=custom[scoreKey(lap)]
 const base=baseline??standard(lap,level)
 if(!Number.isFinite(base)||base<=0||!levels[level])return null
 const row=level!==0&&baseline==null?preset(lap):null
 const seconds=percent=>row?row[percent-100]/100:Math.round(base*(percent/100)*1000)/1000
 return {base,fast:seconds(levels[level][1]),slow:seconds(levels[level][2])}
}
export function target(lap,level,custom={}){
 return paceBand(lap,level,custom)?.fast??null
}
const validTime=l=>!!l?.valid&&l.kind!=='timing'&&Number.isFinite(l.time)&&l.time>0
export function grade(lap,level,custom={}){
 if(!validTime(lap))return null
 const band=paceBand(lap,level,custom)
 if(!band)return null
 const {fast,slow}=band
 // AM preserves the previous rounding and penalty. At the two chart
 // endpoints Pro and Super Pro receive 100 and 95 points respectively.
 const points=level===0?100-500*(lap.time/fast-1):100-5*(lap.time-fast)/(slow-fast)
 return Math.round(clamp(points,0,100)*10)/10
}
export function summary(laps,level,custom={}){
 const scores=laps.map(l=>grade(l,level,custom)).filter(v=>v!=null)
 return {avg:scores.length?Math.round(10*scores.reduce((a,x)=>a+x,0)/scores.length)/10:null,count:scores.length}
}
// Separate from GT3 targets and the session average. Compare only N against
// N-1, never against the best lap, a missing lap or a different stint.
export function previousScore(lap,previous){
 if(!validTime(lap)||!validTime(previous)||!Number.isInteger(lap.num)||lap.num<2||
    previous.num!==lap.num-1||previous.session!==lap.session||!same(lap,previous))return null
 const change=(previous.time-lap.time)/previous.time
 return Math.max(0,Math.round(1000*(1+change))/10)
}
export function comparisons(laps){
 const byNum=new Map(),out=new Map()
 for(const l of laps){
  if(!Number.isInteger(l.num))continue
  // Repeated numbers inside an imported session make the predecessor ambiguous.
  byNum.set(l.num,byNum.has(l.num)?null:l)
 }
 for(const l of laps){
  const prev=byNum.get(l.num-1)
  const value=byNum.get(l.num)===l?previousScore(l,prev):null
  if(value!=null)out.set(l,{value,delta:l.time-prev.time,estimated:!!(l.estimated||prev.estimated)})
 }
 return out
}
