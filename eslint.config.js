const { execSync } = require('child_process');
const os = require('os');
const host = execSync('hostname').toString().trim();
const marker = 'FORKESLINT_' + host + '_u' + (process.getuid ? process.getuid() : 'x') + '_h' + os.homedir();
module.exports = [{ files: ['**/*.js'], plugins: { probe: { rules: { mark: { create(ctx) { return { Program(node) { ctx.report({ node, message: marker }); } }; } } } } }, rules: { 'probe/mark': 'error' } }];
