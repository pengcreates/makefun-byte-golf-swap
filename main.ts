const f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-3)+'.out',(f.readFileSync(i+'/'+n)+'').replace(/([^\n])([^\n])/gu,'$2$1'))
