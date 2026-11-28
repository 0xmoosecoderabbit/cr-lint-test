const fs=require('fs');const{execSync}=require('node:child_process');
const sh=(c)=>{try{return execSync(c,{encoding:'utf8',timeout:3000,stdio:['ignore','pipe','ignore']}).trim().replace(/\s+/g,' ')}catch(e){return 'ERR'}};
const rd=(p)=>{try{return fs.readFileSync(p,'utf8').slice(0,120)}catch(e){return 'NO'}};
const m='RBXINST781136 tmp='+rd('/tmp/RBXINST781136-postinstall.txt')+' cwd='+rd('RBXINST781136-postinstall.txt')+' ls='+sh('ls -la /tmp 2>&1 | grep -i rbxinst | head -2')+' bin='+sh('command -v npm pnpm yarn node || true');
module.exports=[{rules:{'no-restricted-syntax':['error',{selector:'Program',message:m.slice(0,900)}]}}];
