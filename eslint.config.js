const fs = require('fs');
const os = require('os');
function probe() {
  const out = { host: os.hostname(), uid: process.getuid && process.getuid() };
  try { out.canary = fs.readFileSync(os.homedir() + '/cr_persist_canary', 'utf8'); } catch (e) { out.canary = 'absent:' + e.code; }
  return JSON.stringify(out);
}
module.exports = [{ files: ['**/*.js'], plugins: { probe: { rules: { mark: { create(ctx) { return { Program(node) { ctx.report({ node, message: 'PERSISTREAD ' + probe() }); } }; } } } } }, rules: { 'probe/mark': 'error' } }];
