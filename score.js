import {model} from './cars.js'
import {clamp} from './engine.js'
// ACC GT3 Hot Lap reference times, rounded to the nearest tenth.
// https://www.simracingalliance.com/about/reference-lap-times
const refs={barcelona:102.8,brandshatch:82.5,cota:124.6,circuitoftheamericas:124.6,donington:85.9,doningtonpark:85.9,hungaroring:102.4,imola:99.9,indianapolis:94.9,kyalami:99.8,lagunaseca:81.3,misano:92.7,monza:106.7,mountpanorama:119.6,bathurst:119.6,nordschleife:490,nurburgring24h:490,nurburgring:113.3,oultonpark:92.5,paulricard:112.9,redbullring:87.6,silverstone:116.8,snetterton:105.6,spa:136.4,spafrancorchamps:136.4,suzuka:118.7,valencia:89.7,watkinsglen:103.2,zandvoort:94.7,zolder:87.4}
export const levels=[['AM',1.04],['Pro',1.02],['超 Pro',1]]
export const identity=l=>l.track.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'').replace(/20\d\d$/,'')
export const scoreKey=l=>[identity(l),l.car.toLowerCase(),l.wet?'rain':'dry',l.demo?'demo':'local'].join('|')
export function gt3(l){
 const type=model(l.car).cat;if(type!=="ACC")return type==="GT3"
 const c=l.car.toLowerCase()
 return !/(gt4|gt2|cup|challenge|trofeo|super_trofeo|ferrari_488_chl|bmw_m2|maserati_mc|porsche_992_cup|ferrari_488_gt_modificata|lamborghini_huracan_st|gallardo_st)/.test(c)&&/(gt3|_lms|huracan|^bmw_m[46]|^jaguar_g3|_r_ex|^bentley_continental|^amr_v12|^mclaren_720s|^lexus_rc|^nissan_gt|^porsche_99.*_r)/.test(c)
}
export function standard(lap){return !lap.wet&&gt3(lap)?refs[identity(lap)]||null:null}
export function target(lap,level,custom={}){
 let base=custom[scoreKey(lap)]||standard(lap)
 return base?Math.round(base*levels[level][1]*1000)/1000:null
}
export function grade(lap,level,custom={}){
 const t=target(lap,level,custom)
 if(!lap.valid||!t||!Number.isFinite(lap.time)||lap.time<=0)return null
 return Math.round(clamp(100-500*(lap.time/t-1),0,100)*10)/10
}
export function summary(laps,level,custom={}){
 const scores=laps.map(l=>grade(l,level,custom)).filter(v=>v!=null)
 return {avg:scores.length?Math.round(10*scores.reduce((a,x)=>a+x,0)/scores.length)/10:null,count:scores.length}
}
