f=require('fs');i=f.readdirSync('/input')[0];x=''+f.readFileSync('/input/'+i);f.writeFileSync('/output/'+i.slice(0,-2)+'out',x.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
