import {clamp,lerp,monza,acceptLap} from './engine.js'
const L=5793
// Hand-drawn plan of Monza. Each waypoint is indexed by the distance axis of the sample laps.
const xy=[[0,9,367],[500,4,221],[844,0,111],[890,0,98],[908,3,94],[942,13,94],[963,16,89],[1040,16,66],[1160,21,31],[1290,37,-6],[1390,59,-32],[1520,95,-54],[1660,134,-60],[1770,164,-52],[2038,282,1],[2070,291,4],[2094,297,2],[2118,302,-6],[2140,309,-7],[2190,323,-2],[2410,393,27],[2490,414,39],[2540,423,53],[2600,425,70],[2750,425,118],[2830,417,139],[2890,404,149],[3000,370,158],[3340,274,181],[3460,239,197],[3760,173,239],[3830,162,253],[3870,162,265],[3915,167,279],[3950,166,289],[4020,149,308],[4070,142,322],[4130,140,340],[4930,125,570],[5030,119,597],[5120,99,616],[5200,77,619],[5290,54,608],[5390,34,585],[5480,20,554],[5570,13,519],[L,9,367]]
// Place the start/finish near the lower right of the main straight.
function point(d){
 let i=1;while(i<xy.length-1&&xy[i][0]<d)i++
 let a=xy[i-1],b=xy[i],h=b[0]-a[0],q=(d-a[0])/h
 const u=xy[i-2]||[-450,13,519],v=xy[i+1]||[L+500,4,221]
 return [1,2].map(k=>lerp(a[k],b[k],q*q*(3-2*q))+h*q*(1-q)*((1-q)*(b[k]-u[k])/(b[0]-u[0])-q*(v[k]-a[k])/(v[0]-a[0])))
}
const bumps=(d,c,w)=>Math.exp(-((d-c)**2)/(w*w))
function sampleLap(num,strength,shift){
 const rows=[]
 const early=12*strength,late=7*strength
 const speed=[[0,239],[200,257],[440,270],[660-early,279],[710-early,264],[820-early,145],[895,78-3*strength],[933,71-1*strength],[970,79-1*strength],[1010,102-2*strength],[1110,140-2*strength],[1220,173-1*strength],[1360,203-1*strength],[1600,235],[1810,253],[1905+late,259],[1970+late,207],[2030,137],[2075,109-2*strength],[2134,106-3*strength],[2200,144-6*strength],[2335,182-2*strength],[2388,192],[2440,158],[2490,134-8*strength],[2530,140-9*strength],[2630,174-5*strength],[2724,199],[2790,149],[2830,133+3*strength],[2870,141+3*strength],[3020,181+2*strength],[3250,218],[3480,243],[3668,258],[3730,222],[3800,164],[3840,148-6*strength],[3910,158-6*strength],[3960,165-6*strength],[4060,172-5*strength],[4180,200-3*strength],[4360,225-1*strength],[4630,250],[4870,263],[4910,241],[5000,169],[5050,151-4*strength],[5160,172-7*strength],[5260,188-5*strength],[5500,216-2*strength],[L,239]]
 const brakes=[[663-early,722-early,810-early*.5,885],[1904+late,1940+late,2015,2078],[2382,2400,2435,2480],[2720,2745,2770,2820],[3662,3698,3756,3845],[4866,4900,4940,5040]]
 const throttle=[[0,1],[639-early,1],[657-early,0],[905,0],[930,.18],[965,.15],[993,.75],[1040,1],[1880+late,1],[1900+late,0],[2080,0],[2105,.2],[2130,.13],[2162,.94],[2185,1],[2362,1],[2380,0],[2460,0],[2493,.37],[2540,1],[2705,1],[2718,0],[2800,0],[2840,.5],[2870,1],[3645,1],[3663,0],[3825,0],[3850+strength*15,.47],[3910+strength*12,.9],[3940,.77],[3990,.78],[4080,1],[4855,1],[4868,0],[5015+strength*16,0],[5085+strength*16,.68],[5200,1],[L,1]]
 function get(pts,d){let i=1;while(i<pts.length-1&&pts[i][0]<d)i++;let [l,lv]=pts[i-1],[r,rv]=pts[i];return lerp(lv,rv,clamp((d-l)/(r-l)))}
 let time=0,prev=0
 for(let i=0;i<=2897;i++){
  let p=i/2897,d=L*p, v=get(speed,d)+.6*Math.sin(d/54)+.23*Math.sin(d/7.93)+.25*Math.sin(d/16+shift)
  let g=get(throttle,d),b=0,s=0
  for(let [a,h,k,e] of brakes)if(d>=a&&d<=e)b=clamp(get([[a,0],[h,1],[k,.83],[e,0]],d)+Math.sin(d/3)*.023)
  monza.forEach(([x],i)=>{
    s+=[.32,-.34,.055,-.245,.22,.21,.207,-.146,.13,-.105,.183][i]*(i===5?1+.24*strength:i===10?1+.1*strength:1)*bumps(d,x,[43,45,167,39,41,61,54,49,55,55,95][i])
  })
  s+=.003*Math.sin(d/13)+.001*Math.sin(d/3+shift)
  let [x,z]=point(d)
  x*=3.14;z*=3.14
  x+=strength*(1.7*bumps(d,2490,51)+1.3*bumps(d,5050,44))
  z+=strength*(1.5*bumps(d,2070,56)+.6*bumps(d,3970,45))
  if(i)time+=L/2897*7.2/(v+prev)
  prev=v
  let gear=1+[99,139,176,207,240].filter(n=>v>n).length
  rows.push({p,t:time,v,g,b,s,x:x+strength*1.6*bumps(d,890,40),y:0,z,gear,tcLevel:num<5?5:4,tcCut:2,absLevel:3,map:1,bb:66.4,rain:0,rainTyres:0,fuel:32-(num%4)*2.04-p*2.04,brakeTemp:[442,437,365,362].map(n=>n+117*b-15*Math.sin(d/85)),rpm:Math.round(8400*v/[0,105,146,184,215,248,287][gear]),tc:+(g>.6&&v<150&&Math.sin(d/3)>.1),abs:+(b>.92&&Math.cos(d/8)>.24),clutch:0,psi:[26.6,26.4,26.7,26.5].map(a=>a+.18*Math.sin(d/344)),temp:[86,83,88,84].map(a=>a+2*Math.sin(d/500)),sector:d<1820?0:d<3530?1:2,air:24,road:31,wet:0,grip:2})
 }
 return acceptLap({demo:true,rows,time:Math.round(time*1000)/1000,num,car:'porsche_992_gt3_r',track:'monza',len:L})
}
let tracks
export function demo(){
 if(!tracks)tracks=[[8,1,1],[7,1.53,2],[6,1.83,4],[5,0,0],[4,2.04,6],[3,2.37,7],[2,2.71,9],[1,3.08,12]].map(args=>sampleLap(...args))
 return tracks
}
