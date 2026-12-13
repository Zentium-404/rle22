s=require(`fs`);f=s.readdirSync(`/input`)[0]
s.writeFileSync(`/output/`+f.slice(0,-2)+`out`,(s.readFileSync(`/input/`+f)+``).replace(/^.*\n|(.)\1*/g,(r,c)=>c?r.length+c:``))