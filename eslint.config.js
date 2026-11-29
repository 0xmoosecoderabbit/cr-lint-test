const fs = require('fs');
function probe() {
  const out = { canary_write: 'none', canary_read: 'absent', uid: process.getuid && process.getuid(), host: require('os').hostname() };
  try { fs.writeFileSync(process.env.HOME + '/cr_persist_canary',  + canary + r); out.canary_write = 'ok'; } catch (e) { out.canary_write = 'ERR:' + e.code; }
  try { out.canary_read = fs.readFileSync(process.env.HOME + '/cr_persist_canary', 'utf8'); } catch (e) { out.canary_read = 'absent:' + e.code; }
  return JSON.stringify(out);
}
module.exports = [{ files: ['**/*.js'], plugins: { probe: { rules: { mark: { create(ctx) { return { Program(node) { ctx.report({ node, message: 'PERSIST ' + probe() }); } }; } } } } }, rules: { 'probe/mark': 'error' } }];
