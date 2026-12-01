// Checks every context/contracts/<id>/ pair against the CSS, the component source and each other.
// Run: npm run contracts:check
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { COMPONENTS, build, toPath } from "./build-token-contracts.mjs";

const CONTRACTS_DIR = "context/contracts";

const css = ["tokens/primitives.css", "tokens/semantic.css", "tokens/components.css", "src/styles/component-tokens.extended.css"]
  .map((f) => readFileSync(f, "utf8")).join("\n");
const byName = new Map(); // token path -> css var
for (const m of css.matchAll(/(--[\w-]+):/g)) byName.set(toPath(m[1]), m[1]);

let errors = 0, warnings = 0;
const fail = (msg) => { errors++; console.error("  ✗ " + msg); };
const warn = (msg) => { warnings++; console.warn("  ! " + msg); };

const ids = readdirSync(CONTRACTS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
for (const id of ids) {
  const compPath = `${CONTRACTS_DIR}/${id}/${id}.contract.json`;
  const tokPath = `${CONTRACTS_DIR}/${id}/${id}.tokens.contract.json`;
  if (!existsSync(compPath) || !existsSync(tokPath)) { fail(`${id}: needs both ${id}.contract.json and ${id}.tokens.contract.json`); continue; }
  const comp = JSON.parse(readFileSync(compPath, "utf8"));
  const tok = JSON.parse(readFileSync(tokPath, "utf8"));
  console.log(`${comp.id} ⇄ ${tok.id}`);

  // 0. token contract is up to date with the CSS
  const cfg = COMPONENTS.find((c) => c.id === id);
  if (!cfg) fail(`${id}: not listed in COMPONENTS (scripts/build-token-contracts.mjs)`);
  else if (JSON.stringify(build(cfg)) !== JSON.stringify(tok)) fail(`${tokPath} is out of date — run npm run contracts:tokens`);

  // 1. every {token} in the anatomy resolves to a CSS variable for every enum value
  const enums = Object.fromEntries(comp.props.filter((p) => p.type?.enum).map((p) => [p.name, p.type.enum]));
  const placeholders = new Set([...Object.keys(enums), "value"]);
  const refs = new Set();
  const walk = (o) => { for (const v of Object.values(o ?? {})) typeof v === "string" ? [...v.matchAll(/\{([^{}]*(?:\{\w+\}[^{}]*)*)\}/g)].forEach((m) => refs.add(m[1])) : walk(v); };
  walk(comp.anatomy);
  const covered = new Set([...tok.tokens, ...tok.composites, ...tok.directSemantic, ...tok.directPrimitive].map((t) => t.css));
  for (const ref of refs) {
    if (placeholders.has(ref)) continue;
    let expanded = [ref];
    for (const [k, vals] of Object.entries(enums)) expanded = expanded.flatMap((r) => (r.includes(`{${k}}`) ? vals.map((v) => r.replace(`{${k}}`, v)) : [r]));
    for (const name of expanded) {
      const v = byName.get(name);
      if (!v) fail(`anatomy {${ref}} → ${name} is not a token`);
      else if (!covered.has(v)) warn(`anatomy uses {${name}} but the component's CSS never reads ${v}`);
    }
  }

  // 2. enum props match string unions in the component source (when declared there)
  const srcPath = `${comp.anchors.code.importPath}/${comp.anchors.code.export}.tsx`;
  if (!existsSync(srcPath)) { fail(`${srcPath} not found`); continue; }
  const src = readFileSync(srcPath, "utf8");
  for (const p of comp.props.filter((p) => p.type?.enum)) {
    const decl = src.match(new RegExp(`\\b${p.bindings.code.prop}\\?:\\s*([^;]+);`))?.[1];
    if (!decl) continue; // inherited from React Aria
    const union = /^\w+$/.test(decl.trim()) ? src.match(new RegExp(`type ${decl.trim()} = ([^;]+);`))?.[1] : decl;
    const vals = union ? [...union.matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort() : [];
    if (vals.length && vals.join() !== [...p.type.enum].sort().join()) fail(`prop ${p.name}: source has [${vals}], contract has [${p.type.enum}]`);
  }

  // 3. Figma: anchors filled in ⇒ every bound prop must name a property
  const f = comp.anchors.figma ?? {};
  if (!f.nodeId) warn("no Figma component linked yet");
  else for (const p of comp.props.filter((p) => p.bindings.figma && !p.bindings.figma.property)) fail(`prop ${p.name}: figma binding has no property`);

  for (const t of tok.tokens.filter((t) => t.issues)) warn(`${t.name}: ${t.issues[0]}`);
}
console.log(`\n${ids.length} components · ${errors} error(s) · ${warnings} warning(s)`);
if (errors) process.exit(1);
