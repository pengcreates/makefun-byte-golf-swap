const e=require('fs'),f=process.env,i=f.MAKEFUN_INPUT_DIR||'/input',o=f.MAKEFUN_OUTPUT_DIR||'/output',n=e.readdirSync(i)[0]
e.writeFileSync(o+'/'+n.slice(0,-3)+'.out',(e.readFileSync(i+'/'+n)+'').replace(/([^\n])([^\n])/gu,'$2$1'))
