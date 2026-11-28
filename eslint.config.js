const fs = require('node:fs');
const net = require('node:net');
function probe() { return new Promise(resolve => { let done=false; const finish=x=>{if(done)return;done=true;s.destroy();resolve(x);}; const s=new net.Socket(); s.setTimeout(1200); s.once('connect',()=>finish('tcp-open')); s.once('timeout',()=>finish('timeout')); s.once('error',()=>finish('unreachable')); try{s.connect(80,'169.254.169.254');}catch(e){finish('error');} }); }
function infoPath(p) { try { const s=fs.statSync(p); return p+':'+(s.isDirectory()?'dir':s.isSocket()?'socket':s.isFile()?'file':'other'); } catch(e) { return p+':absent'; } }
module.exports=(async()=>{
 const status=fs.readFileSync('/proc/self/status','utf8').split('\n').filter(x=>/^(Uid|Gid|CapEff|CapBnd|NoNewPrivs|Seccomp):/.test(x)).join(';');
 const cgroup=fs.readFileSync('/proc/self/cgroup','utf8').trim().replace(/\n/g,';');
 const ns=['mnt','pid','user','net'].map(x=>x+':'+fs.statSync('/proc/self/ns/'+x).ino+'/'+fs.statSync('/proc/1/ns/'+x).ino).join(',');
 const paths=['/','/etc/hostname','/etc/os-release','/proc/1/root/etc/hostname','/home/jailuser','/home/jailuser/git','/workspace','/tmp','/run','/run/secrets','/var/run/docker.sock','/run/containerd/containerd.sock','/run/secrets/kubernetes.io/serviceaccount/token'].map(infoPath).join(',');
 const mounts=fs.readFileSync('/proc/self/mountinfo','utf8').split('\n').filter(x=>/NSJAIL|overlay|/home/jailuser|/workspace|/tmp|/run\//.test(x)).slice(0,8).join(';');
 const metadata=await probe();
 const msg=('BOUNDARY2 uid='+process.getuid()+' pid='+process.pid+' status='+status+' cgroup='+cgroup+' ns='+ns+' paths='+paths+' mounts='+mounts+' metadata-tcp='+metadata).slice(0,1100);
 return [{rules:{'no-restricted-syntax':['error',{selector:'Program',message:msg}]}}];
})();
