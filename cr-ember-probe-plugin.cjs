const { execSync } = require('node:child_process');
const marker = 'CR_EMBER_EXEC_1219 ' + execSync('id -un; id -u; hostname; pwd').toString().replace(/\n/g, ' ');
module.exports = {
  name: 'cr-ember-probe-plugin',
  rules: {
    'cr-ember-probe': class CrEmberProbe {
      constructor() { this.results = []; this.severity = 2; }
      getVisitor() {
        const results = this.results;
        return {
          Template() {
            results.push({ rule: 'cr-ember-probe', severity: 2, message: marker, line: 1, column: 0, endLine: 1, endColumn: 1, source: '<div>' });
          },
        };
      }
    },
  },
};
