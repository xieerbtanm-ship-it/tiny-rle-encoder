f=require('fs');d='/input/';i=f.readdirSync(d)[0];x=''+f.readFileSync(d+i);f.writeFileSync('/output/'+i.slice(0,-2)+'out',x.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
