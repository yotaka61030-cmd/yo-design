// Check every DSDS file in context/ with the official DSDS tools.
//
//   npm install -D github:somerandomdude/design-system-documentation-schema
//   node scripts/check-dsds.mjs          # check only
//   node scripts/check-dsds.mjs --fix    # also put fields in the DSDS style guide order
//
// Runs validate --strict (structure, links, automated rules have tests), format
// (field order) and lint (documentation quality). Templates whose names start with _
// are skipped because they still hold < > placeholders. Exits 1 if validate or
// format fails. Lint findings are advice and never fail the run.
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const CONTEXT_DIR = "context";
const PACKAGE = "design-system-documentation-schema";
const fix = process.argv.includes("--fix");

function findDocs(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return findDocs(path);
    return entry.name.endsWith(".dsds.yaml") && !entry.name.startsWith("_") ? [path] : [];
  });
}

const require = createRequire(join(process.cwd(), "package.json"));
function tool(script) {
  try {
    return require.resolve(`${PACKAGE}/${script}`);
  } catch {
    console.error(`DSDS tools not found. Install them first:\n  npm install -D github:somerandomdude/${PACKAGE}`);
    process.exit(1);
  }
}

function run(name, script, args) {
  console.log(`\n== ${name}`);
  const result = spawnSync(process.execPath, [tool(script), ...args], { stdio: "inherit" });
  return result.status === 0;
}

const docs = findDocs(CONTEXT_DIR);
console.log(`Checking ${docs.length} DSDS file(s) in ${CONTEXT_DIR}/`);

const validated = run("validate", "scripts/validate/validate.js", ["--strict", ...docs]);
const formatted = run("format", "scripts/format/format.js", fix ? docs : ["--check", ...docs]);
run("lint (advice only)", "scripts/validate/lint-docs.js", docs);

if (!validated || !formatted) {
  console.error(
    !formatted && validated
      ? "\nField order is off. Run: node scripts/check-dsds.mjs --fix"
      : "\nSome files failed. Fix the errors above, or ask your AI to fix them.",
  );
  process.exit(1);
}
console.log("\nAll DSDS files passed.");
