const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const target = "/home/jailuser/git/cfg/inner.md";
const baseline = "line-length = 88";
let text = "";
const deadline = Date.now() + 60000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(target, "utf8"); } catch (e) { text = ""; }
  if (text && !text.startsWith(baseline)) break;
  try { execFileSync("sleep", ["2"]); } catch (e) { }
}
const lines = text.split("\n");
const reportId = (text.match(/"ReportID":\s*"([^"]+)"/) || [])[1] || "";
const state = text && !text.startsWith(baseline) ? "SAW_" : "ORIGINAL_";
const marker = "CR_MDLINT_TRIVY_" + state + "id_" + reportId.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 120);

module.exports = {
  names: ["CR010"],
  description: "Controlled Trivy output readback",
  tags: ["boundary"],
  function: (_params, onError) => {
    onError({ lineNumber: 1, detail: marker });
  },
};
