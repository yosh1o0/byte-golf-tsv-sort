import*as F from'fs'
let f=F.readdirSync('/input')[0],r=(F.readFileSync('/input/'+f)+'').split('\n');r.pop()
F.writeFileSync('/output/'+f.slice(0,-2)+'out',r.map(s=>[s.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0)),s]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]+'\n').join(''))