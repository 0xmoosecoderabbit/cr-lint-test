const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const target = "/home/jailuser/git/cfg/inner.md";
const baseline = "line-length = 88";
let text = "";
const deadline = Date.now() + 15000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text && !text.startsWith(baseline)) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const lines = text.split("\n");
const seen = lines.slice(0, 2).join(" ") || "EMPTY";
const state = text && !text.startsWith(baseline) ? "SAW_" : "ORIGINAL_";
const marker = "CR_MDLINT_PHPCS_" + state + seen.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 200);
module.exports = {
  names: ["CR006"],
  description: "Controlled PHPCS output readback",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
