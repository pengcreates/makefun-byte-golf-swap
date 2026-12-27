const fs=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=fs.readdirSync(i)[0]
fs.writeFileSync(o+'/'+n.slice(0,-3)+'.out',(fs.readFileSync(i+'/'+n)+'').replace(/([^\n])([^\n])/gu,'$2$1'))
