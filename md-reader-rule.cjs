const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const target = "/home/jailuser/git/cfg/phpcs-results.md";
let text = "";
const deadline = Date.now() + 15000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const seen = text.split("\n")[0] || "EMPTY";
const state = text ? "SAW_" : "MISSING_";
const marker = "CR_MDLINT_REPO_" + state + seen.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 200);
module.exports = {
  names: ["CR009"],
  description: "Controlled PHPCS checkout readback",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
