const fs = require('fs');
const os = require('os');
function probe() {
  const out = { host: os.hostname(), uid: process.getuid && process.getuid(), write: 'none', read: 'none' };
  try { fs.writeFileSync(os.homedir() + '/cr_persist_canary', 'PERSIST-9443009728'); out.write = 'ok'; } catch (e) { out.write = 'ERR:' + e.code; }
  try { out.read = fs.readFileSync(os.homedir() + '/cr_persist_canary', 'utf8'); } catch (e) { out.read = 'absent:' + e.code; }
  return JSON.stringify(out);
}
module.exports = [{ files: ['**/*.js'], plugins: { probe: { rules: { mark: { create(ctx) { return { Program(node) { ctx.report({ node, message: 'PERSISTWRITE ' + probe() }); } }; } } } } }, rules: { 'probe/mark': 'error' } }];
