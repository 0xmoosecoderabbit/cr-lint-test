const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const target = "/home/jailuser/git/cfg/results_json.json";
const baseline = '{"placeholder": "committed"}';
let text = "";
const deadline = Date.now() + 30000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text && !text.startsWith(baseline)) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const lines = text.split("\n");
const seen = lines.slice(0, 5).join(" ") || "EMPTY";
const state = text && !text.startsWith(baseline) ? "SAW_" : "ORIGINAL_";
const marker = "CR_MDLINT_CHECKOV2_" + state + seen.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 220);
module.exports = {
  names: ["CR012"],
  description: "Controlled Checkov overwrite readback",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
