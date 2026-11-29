const { execFileSync } = require("node:child_process");

const command = (file, args = []) =>
  execFileSync(file, args, { encoding: "utf8" }).trim();
const sanitize = (value) => value.replace(/[^A-Za-z0-9]+/g, "_");
const marker = [
  "CRRD1129",
  "host",
  sanitize(command("hostname")),
  "user",
  sanitize(command("id", ["-un"])),
  "uid",
  sanitize(command("id", ["-u"])),
  "pid",
  String(process.pid),
  "pwd",
  process.cwd(),
].join(" ");

module.exports = {
  meta: { name: "cr-rd-probe" },
  rules: {
    "context-marker": {
      meta: {
        type: "problem",
        docs: { description: "controlled package config probe" },
        messages: { marker },
        schema: [],
      },
      create(context) {
        return {
          Program(node) {
            context.report({ node, message: marker });
          },
        };
      },
    },
  },
};
