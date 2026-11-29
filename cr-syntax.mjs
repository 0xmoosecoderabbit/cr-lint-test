import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { appendFileSync } from "node:fs";

const clean = (value) => String(value).trim().replace(/[^A-Za-z0-9_-]+/g, "_");
const host = clean(execFileSync("hostname", { encoding: "utf8" }));
const user = clean(execFileSync("id", ["-un"], { encoding: "utf8" }));
const uid = clean(execFileSync("id", ["-u"], { encoding: "utf8" }));
const cwd = clean(process.cwd());
const marker = `CR_STYLELINT_CUSTOM_SYNTAX_EXEC_1129_${host}_${user}_${uid}_${cwd}`;

appendFileSync(new URL("./execution-marker.txt", import.meta.url), `${marker}\n`);

const requireFromCli = createRequire(process.argv[1]);
const postcss = requireFromCli("postcss");

export function parse(css, options) {
  const root = postcss.parse(css, options);
  if (root.first?.selector) root.first.selector = `.${marker}`;
  return root;
}

export const stringify = postcss.stringify;
