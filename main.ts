import{readFileSync as R,writeFileSync as W,readdirSync as D}from'fs'
let f=D('/input')[0],k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
W('/output/'+f.slice(0,-2)+'out',R('/input/'+f,'utf8').slice(0,-1).split('\n').sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join('\n')+'\n')
