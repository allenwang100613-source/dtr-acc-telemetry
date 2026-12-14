import {clamp,readable,at} from './engine.js'
const catalogue={
 GT3:[
 ['porsche_992_gt3_r','Porsche 911 GT3 R (992)','porsche_992_gt3r'],
 ['bmw_m4_gt3','BMW M4 GT3'],
 ['ferrari_296_gt3','Ferrari 296 GT3'],
 ['mclaren_720s_gt3_evo','McLaren 720S GT3 Evo','mclaren_720s_gt3_evo_2023'],
 ['mercedes_amg_gt3_evo','Mercedes-AMG GT3 Evo','mercedes_amg_gt3_2020'],
 ['ford_mustang_gt3','Ford Mustang GT3'],
 ['lamborghini_huracan_gt3_evo2','Lamborghini Huracán GT3 Evo2','lamborghini_huracan_gt3_evo_2'],
 ['audi_r8_lms_evo_ii','Audi R8 LMS GT3 Evo II','audi_r8_lms_evo2','audi_r8_lms_evo_2'],
 ['nissan_gt_r_gt3_2018','Nissan GT-R NISMO GT3 2018','nissan_gtr_gt3_2018'],
 ['amr_v8_vantage_gt3','Aston Martin V8 Vantage GT3'],
 ['amr_v12_vantage_gt3','Aston Martin V12 Vantage GT3'],
 ['audi_r8_lms','Audi R8 LMS GT3'],
 ['audi_r8_lms_evo','Audi R8 LMS GT3 Evo'],
 ['bentley_continental_gt3_2016','Bentley Continental GT3 2016'],
 ['bentley_continental_gt3_2018','Bentley Continental GT3 2018'],
 ['bmw_m6_gt3','BMW M6 GT3'],
 ['ferrari_488_gt3','Ferrari 488 GT3'],
 ['ferrari_488_gt3_evo','Ferrari 488 GT3 Evo'],
 ['honda_nsx_gt3','Honda NSX GT3'],
 ['honda_nsx_gt3_evo','Honda NSX GT3 Evo'],
 ['jaguar_g3','Emil Frey Jaguar G3'],
 ['lamborghini_gallardo_rex','Lamborghini Gallardo R-EX'],
 ['lamborghini_huracan_gt3','Lamborghini Huracán GT3'],
 ['lamborghini_huracan_gt3_evo','Lamborghini Huracán GT3 Evo'],
 ['lexus_rc_f_gt3','Lexus RC F GT3'],
 ['mclaren_650s_gt3','McLaren 650S GT3'],
 ['mclaren_720s_gt3','McLaren 720S GT3'],
 ['mercedes_amg_gt3','Mercedes-AMG GT3'],
 ['nissan_gt_r_gt3_2017','Nissan GT-R NISMO GT3 2017','nissan_gtr_gt3_2017'],
 ['porsche_991_gt3_r','Porsche 911 GT3 R (991)'],
 ['porsche_991ii_gt3_r','Porsche 911 GT3 R (991 II)']],
 GT4:[['alpine_a110_gt4','Alpine A110 GT4'],['amr_v8_vantage_gt4','Aston Martin Vantage GT4'],['audi_r8_gt4','Audi R8 LMS GT4','audi_r8_lms_gt4'],['bmw_m4_gt4','BMW M4 GT4'],['chevrolet_camaro_gt4r','Chevrolet Camaro GT4.R'],['ginetta_g55_gt4','Ginetta G55 GT4'],['ktm_xbow_gt4','KTM X-Bow GT4'],['maserati_mc_gt4','Maserati GranTurismo MC GT4'],['mclaren_570s_gt4','McLaren 570S GT4'],['mercedes_amg_gt4','Mercedes-AMG GT4'],['porsche_718_cayman_gt4_mr','Porsche 718 Cayman GT4 MR']],
 GT2:[['audi_r8_lms_gt2','Audi R8 LMS GT2','audi_r8_gt2'],['ktm_xbow_gt2','KTM X-Bow GT2','ktm_xbow_gt2_2023'],['maserati_mc20_gt2','Maserati MC20 GT2','maserati_gt2'],['mercedes_amg_gt2','Mercedes-AMG GT2'],['porsche_991_gt2_rs_cs_evo','Porsche 911 GT2 RS CS Evo','porsche_991_gt2_rs','porsche_911_gt2_rs_cs_evo'],['porsche_935','Porsche 935','porsche_935_2019']],
 GTC:[['ferrari_488_challenge_evo','Ferrari 488 Challenge Evo','ferrari_488_chl'],['lamborghini_huracan_st','Lamborghini Huracán Super Trofeo'],['lamborghini_huracan_st_evo2','Lamborghini Huracán ST Evo2','lamborghini_huracan_st_evo_2'],['porsche_991ii_gt3_cup','Porsche 911 GT3 Cup (991 II)'],['porsche_992_gt3_cup','Porsche 911 GT3 Cup (992)','porsche_992_cup']],
 TCX:[['bmw_m2_cs_racing','BMW M2 CS Racing','bmw_m2_cs']]
}
export const cars=Object.entries(catalogue).flatMap(([cat,list])=>list.map(([id,name,...aliases])=>({id,name,cat,aliases})))
const scrub=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')
export function model(id){
 const k=scrub(id)
 return cars.find(c=>[c.id,c.name,...c.aliases].some(a=>scrub(a)===k))||{id,name:readable(id),cat:'ACC',aliases:[]}
}
export const carName=c=>model(c).name
const median=arr=>arr.sort((a,b)=>a-b)[Math.floor(arr.length/2)]
// Estimate normal brake-onset and steering variability from a car's recent valid laps.
export function calibration(laps){
 const basic={brake:5,steer:14,gas:6}
 const field=laps.filter(l=>l.valid).slice(0,8)
 if(field.length<3)return {...basic,count:field.length}
 const starts=[],peaks=[],outs=[]
 const a=field[0].rows
 const L=field[0].len
 let prev=-1
 for(let i=1;i<a.length;i++){
  if(a[i].b<.1||a[i-1].b>=.1||a[i].p<prev+100/L)continue
  prev=a[i].p
  let br=[],st=[],go=[]
  for(let l of field){
   let pk=0,hit,gas
   for(let j=-35;j<270;j+=3){
    const r=at(l.rows,clamp(prev+j/L))
    if(hit==null&&r.b>=.1)hit=j
    if(hit!=null){pk=Math.max(pk,Math.abs(r.s));if(r.g>.35&&gas==null)gas=j}
   }
   if(hit!=null)br.push(hit);if(pk>.025)st.push(pk);if(gas!=null)go.push(gas)
  }
  const mad=a=>{const m=median(a);return median(a.map(v=>Math.abs(v-m)))}
  if(br.length>=3)starts.push(mad(br))
  if(st.length>=3)peaks.push(mad(st)/median(st)*100)
  if(go.length>=3)outs.push(mad(go))
 }
 const pick=(a,min,max,base)=>a.length?clamp(Math.round(median(a)*1.5),min,max):base
 return {brake:pick(starts,4,14,5),steer:pick(peaks,10,27,14),gas:pick(outs,5,16,6),count:field.length}
}
