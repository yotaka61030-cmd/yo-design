// Finds hard-coded values and primitive tokens in src/ CSS and TSX.
//
//   npm run lint:tokens                   # report every finding in src/ (baseline, never fails)
//   npm run lint:tokens -- <file> ...     # check only these files, fails on any finding
//   npm run lint:tokens -- --strict       # check all of src/, fails on any finding
//
// Allowed: 0, 1px and 2px (hairlines and focus outlines), values inside the token files,
// and src/styles/component-tokens.extended.css (it may alias primitives while Figma catches up).
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const SKIP = new Set(["src/styles/component-tokens.extended.css"]);
const RULES = [
  { re: /#[0-9a-fA-F]{3,8}\b/g, msg: "hex color, use a color token", css: true, tsx: true },
  { re: /\b(rgba?|hsla?)\(/g, msg: "raw color function, use a color token", css: true, tsx: false },
  { re: /(?<![\w-])([3-9]|\d{2,})(\.\d+)?px\b/g, msg: "px value, use a spacing, radius or type token", css: true, tsx: false },
  {
    re: /--(color-(brand|neutral|success|warning|danger|info)-\d+|color-shadow|spacing-\d+|radius-(\d+|full)|type-(size|weight|line-height|letter-spacing|family)-[\w-]+|elevation-\d)\b/g,
    msg: "primitive token, use a semantic or component token",
    css: true,
    tsx: true,
  },
];

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const files = args.filter((a) => !a.startsWith("--"));

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.(css|tsx)$/.test(e.name) && !/\.stories\.tsx$/.test(e.name) ? [p] : [];
  });
}

const targets = (files.length ? files : walk("src")).map((f) => relative(process.cwd(), f)).filter((f) => !SKIP.has(f));
let total = 0;
for (const file of targets) {
  const isCss = file.endsWith(".css");
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments
    for (const rule of RULES) {
      if (isCss ? !rule.css : !rule.tsx) continue;
      for (const m of line.matchAll(rule.re)) {
        total++;
        console.log(`${file}:${i + 1}  ${m[0]}  ${rule.msg}`);
      }
    }
  });
}
console.log(`\n${targets.length} file(s) checked · ${total} finding(s)`);
if (total && (strict || files.length)) process.exit(1);
