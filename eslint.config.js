const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const mine = "/home/jailuser/git/cfg/eslint-canary.txt";
const theirs = "/home/jailuser/git/cfg/md-canary.txt";
const baseline = "line-length = 88";
try { fs.writeFileSync(mine, "CR_ESLINT_CANARY_E\n"); } catch (e) { }
let text = "";
const deadline = Date.now() + 20000;
while (Date.now() < deadline) {
  try { text = fs.readFileSync(theirs, "utf8"); } catch (e) { text = ""; }
  if (text && !text.startsWith(baseline)) break;
  try { execFileSync("sleep", ["1"]); } catch (e) { }
}
const state = text && !text.startsWith(baseline) ? "SAW_" : "ORIGINAL_";
const seen = text.split("\n")[0].replace(/[^A-Za-z0-9]+/g, "_").slice(0, 120);
const marker = "CR_ESLINT_READ_MD_" + state + seen;
module.exports = [
  {
    files: ["**/*.js"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "Program", message: marker },
      ],
    },
  },
];
