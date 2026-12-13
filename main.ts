s=require(`fs`);for(f of s.readdirSync(`/input`))
s.writeFileSync(`/output/${f.slice(0,-2)}out`,(s.readFileSync('/input/'+f)+'').replace(/^.*\n|(.)\1*/g,(r,c)=>c?r.length+c:''))