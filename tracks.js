// ACC circuit IDs; approximate nominal lengths are used only for browsing.
const rows=[
 ['monza','蒙扎国家赛车场','Monza','意大利',5.793,0],
 ['spa','斯帕','Spa-Francorchamps','比利时',7.004,0,'spa_francorchamps','circuit_de_spa_francorchamps'],
 ['barcelona','巴塞罗那','Barcelona-Catalunya','西班牙',4.655,0,'catalunya'],
 ['brands_hatch','布兰兹哈奇','Brands Hatch','英国',3.916,0],
 ['hungaroring','亨格罗林','Hungaroring','匈牙利',4.381,0],
 ['misano','米萨诺','Misano','意大利',4.226,0],
 ['nurburgring','纽博格林 GP','Nürburgring GP','德国',5.148,0,'nurburgring_gp'],
 ['paul_ricard','保罗·里卡德','Paul Ricard','法国',5.77,0],
 ['silverstone','银石','Silverstone','英国',5.89,0],
 ['zandvoort','赞德沃特','Zandvoort','荷兰',4.307,0],
 ['zolder','佐尔德','Zolder','比利时',4.01,0],
 ['nurburgring_24h','纽北 24 小时','Nürburgring 24h','德国',25.378,1,'nordschleife','nurburgring_nordschleife','nurburgring_24','nurburgring24hr'],
 ['mount_panorama','巴瑟斯特','Mount Panorama','澳大利亚',6.213,2,'bathurst'],
 ['suzuka','铃鹿','Suzuka','日本',5.807,2],
 ['kyalami','卡拉米','Kyalami','南非',4.529,2],
 ['laguna_seca','拉古纳塞卡','Laguna Seca','美国',3.602,2],
 ['imola','伊莫拉','Imola','意大利',4.909,3],
 ['donington','多宁顿公园','Donington Park','英国',4.02,4,'donington_park'],
 ['oulton_park','奥尔顿公园','Oulton Park','英国',4.33,4],
 ['snetterton','斯内特顿','Snetterton','英国',4.779,4],
 ['cota','美洲赛道','Circuit of the Americas','美国',5.515,5,'circuit_of_the_americas'],
 ['indianapolis','印第安纳波利斯','Indianapolis','美国',3.925,5],
 ['watkins_glen','沃特金斯格伦','Watkins Glen','美国',5.55,5],
 ['valencia','瓦伦西亚','Valencia','西班牙',4.005,6,'ricardo_tormo'],
 ['red_bull_ring','红牛环','Red Bull Ring','奥地利',4.318,7,'spielberg']
]
export const packs=['本体','24H Nürburgring','Intercontinental GT','2020 GT World Challenge','British GT','American Track Pack','2023 GT World Challenge','GT2 Pack']
export const tracks=rows.map(([id,cn,en,country,km,pack,...other])=>({id,cn,en,country,km,pack,other}))
const norm=s=>String(s).normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[ _-]?20\d\d$/,'').replace(/[^a-z0-9]/g,'')
const lookup=new Map()
for(let t of tracks)for(let name of [t.id,t.en,...t.other])lookup.set(norm(name),t)
export const circuit=t=>lookup.get(norm(t))||tracks.find(x=>x.cn===t)

