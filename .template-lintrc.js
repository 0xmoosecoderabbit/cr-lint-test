const { execSync } = require('node:child_process');
const marker = 'CR_EMBER_EXEC_1219 ' + execSync('id -un; id -u; hostname; pwd').toString().replace(/\n/g, ' ');
module.exports = {
  plugins: ['./cr-ember-probe-plugin.cjs'],
  rules: { 'cr-ember-probe': true },
};
