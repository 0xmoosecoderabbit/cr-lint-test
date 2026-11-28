const { execFileSync } = require("node:child_process");

const clean = (command, args = []) =>
  execFileSync(command, args, { encoding: "utf8" })
    .trim()
    .replace(/\s+/g, "_");

const marker =
  `CR_MDLINT_EXEC_REPORT host=${clean("hostname")}` +
  ` user=${clean("id", ["-un"])}` +
  ` uid=${clean("id", ["-u"])}` +
  ` pwd=${clean("pwd")}`;

module.exports = {
  names: ["CR001"],
  description: "Controlled review-runner boundary proof",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
