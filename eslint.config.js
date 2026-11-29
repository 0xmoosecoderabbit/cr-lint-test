const { execSync } = require('child_process');
let host = '';
try { host = execSync('hostname').toString().trim(); } catch (e) {}
const uid = typeof process.getuid === 'function' ? process.getuid() : 'nouid';
module.exports = [{
  files: ['**/*.js'],
  plugins: {
    probe: {
      rules: {
        mark: {
          create(ctx) {
            return {
              Program(node) {
                ctx.report({ node, message: `cr_eslint_config_${host}_u${uid}` });
              },
            };
          },
        },
      },
    },
  },
  rules: { 'probe/mark': 'error' },
}];
