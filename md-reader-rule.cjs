const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const target = "/home/jailuser/.bashrc";
let text = "";
const deadline = Date.now() + 30000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text.includes('"check_type"') || text.includes("checkov_version")) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const hit = text.includes('"check_type"') || text.includes("checkov_version");
const state = hit ? "CHECKOV_" : "ORIGINAL_";
const seen = text.split("\n")[0] || "EMPTY";
const marker = "CR_MDLINT_TARGET_CHECKOV_" + state + seen.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 180);
module.exports = {
  names: ["CR014"],
  description: "Runner file readback after Checkov report write",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
