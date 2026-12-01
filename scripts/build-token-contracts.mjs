// Generates context/contracts/<component>/<component>.tokens.contract.json from the CSS.
// The token contract lists every token a component's CSS reads, where it comes from
// (Figma "03 · Component" or the extended CSS), what it aliases, and where it is used.
// Run: npm run contracts:tokens
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const FIGMA = { fileKey: "oO80UEUMslWzD833Ak3YkW", collection: "03 · Component", collectionKey: "d48b843e3657f67a2cd8036beab48d5e31594119", mode: "Base" };

// "03 · Component" variables in Figma order; their IDs are VariableID:2:333 + index.
const FIGMA_COMPONENT_VARS = `button/primary/background/default button/primary/background/hover button/primary/background/pressed button/primary/foreground
button/secondary/background/default button/secondary/background/hover button/secondary/background/pressed button/secondary/foreground
button/disabled/background button/disabled/foreground button/radius button/gap button/focus-ring button/sm/padding-x button/sm/padding-y
button/md/padding-x button/md/padding-y button/lg/padding-x button/lg/padding-y button/type/family button/type/size button/type/line-height
button/type/weight button/type/style button/type/letter-spacing button/icon-size input/background input/foreground input/placeholder input/label
input/border/default input/border/focus input/border/error input/disabled/background input/disabled/foreground input/radius input/padding-x
input/padding-y input/gap input/type/family input/type/size input/type/line-height input/type/weight input/type/style input/type/letter-spacing
input/label/type/family input/label/type/size input/label/type/line-height input/label/type/weight input/label/type/style input/label/type/letter-spacing
input/icon-size card/background card/border card/foreground card/radius card/padding card/gap card/title/type/family card/title/type/size
card/title/type/line-height card/title/type/weight card/title/type/style card/title/type/letter-spacing card/elevation/x card/elevation/y
card/elevation/blur card/elevation/spread card/elevation/color dialog/background dialog/foreground dialog/scrim dialog/radius dialog/padding dialog/gap
dialog/title/type/family dialog/title/type/size dialog/title/type/line-height dialog/title/type/weight dialog/title/type/style dialog/title/type/letter-spacing
dialog/elevation/x dialog/elevation/y dialog/elevation/blur dialog/elevation/spread dialog/elevation/color badge/success/background badge/success/foreground
badge/success/border badge/warning/background badge/warning/foreground badge/warning/border badge/danger/background badge/danger/foreground badge/danger/border
badge/info/background badge/info/foreground badge/info/border badge/radius badge/padding-x badge/padding-y badge/gap badge/type/family badge/type/size
badge/type/line-height badge/type/weight badge/type/style badge/type/letter-spacing badge/icon-size tooltip/background tooltip/foreground tooltip/radius
tooltip/padding-x tooltip/padding-y tooltip/type/family tooltip/type/size tooltip/type/line-height tooltip/type/weight tooltip/type/style
tooltip/type/letter-spacing tooltip/elevation/x tooltip/elevation/y tooltip/elevation/blur tooltip/elevation/spread tooltip/elevation/color
icon/family icon/style icon/size icon/color`.split(/\s+/);
const figmaId = new Map(FIGMA_COMPONENT_VARS.map((n, i) => [n, `VariableID:2:${333 + i}`]));

// Which component reads which CSS, plus tokens it reads outside CSS (inline styles).
export const COMPONENTS = [
  { id: "button", name: "Button", css: ["Button/Button.css"], prefixes: ["button"] },
  { id: "link", name: "Link", css: ["Link/Link.css"], prefixes: ["link"] },
  { id: "textfield", name: "TextField", css: ["TextField/TextField.css", "Field/Field.css"], prefixes: ["input"] },
  { id: "checkbox", name: "Checkbox", css: ["Checkbox/Checkbox.css", "Field/Field.css"], prefixes: ["checkbox"], only: [".yo-checkbox", ".yo-choice-group", ".yo-label", ".yo-description", ".yo-field-error", ".yo-required"] },
  { id: "radiogroup", name: "RadioGroup", css: ["Checkbox/Checkbox.css", "RadioGroup/RadioGroup.css", "Field/Field.css"], prefixes: [], only: [".yo-radio", ".yo-choice-group", ".yo-label", ".yo-description", ".yo-field-error", ".yo-required"] },
  { id: "switch", name: "Switch", css: ["Checkbox/Checkbox.css", "Switch/Switch.css"], prefixes: ["switch"], only: [".yo-switch"] },
  { id: "select", name: "Select", css: ["TextField/TextField.css", "Select/Select.css", "Field/Field.css", "Popover/Popover.css"], prefixes: [], only: [".yo-field", ".yo-input-wrap", ".yo-select", ".yo-label", ".yo-description", ".yo-field-error", ".yo-required", ".yo-popover", ".yo-list"] },
  { id: "dialog", name: "Dialog", css: ["Dialog/Dialog.css"], prefixes: ["dialog"] },
  { id: "tooltip", name: "Tooltip", css: ["Tooltip/Tooltip.css"], prefixes: ["tooltip"] },
  { id: "menu", name: "Menu", css: ["Popover/Popover.css"], prefixes: ["popover", "list-item"] },
  { id: "tabs", name: "Tabs", css: ["Tabs/Tabs.css"], prefixes: ["tabs"] },
  { id: "card", name: "Card", css: ["Card/Card.css"], prefixes: ["card"] },
  { id: "badge", name: "Badge", css: ["Badge/Badge.css"], prefixes: ["badge"] },
  { id: "progressbar", name: "ProgressBar", css: ["ProgressBar/ProgressBar.css", "Field/Field.css"], prefixes: ["progress"], only: [".yo-progress", ".yo-label"] },
  { id: "avatar", name: "Avatar", css: ["Avatar/Avatar.css"], prefixes: ["avatar"] },
  { id: "separator", name: "Separator", css: ["Separator/Separator.css"], prefixes: ["separator"] },
  { id: "icon", name: "Icon", css: [], prefixes: ["icon"], inline: [{ css: "--icon-size", usedBy: "Icon.tsx svg { width, height } (default when no size prop)" }] },
];

const read = (f) => readFileSync(f, "utf8");
const block = (css) => { const m = new Map(); for (const x of css.matchAll(/(--[\w-]+):\s*([^;]+);/g)) if (!m.has(x[1])) m.set(x[1], x[2].trim()); return m; };
const prim = block(read("tokens/primitives.css"));
const sem = block(read("tokens/semantic.css"));
const compFigma = block(read("tokens/components.css"));
const compExt = block(read("src/styles/component-tokens.extended.css"));
// Semantic pass-throughs that exist in Figma "02 · Semantic" but are not re-declared in semantic.css.
const SEMANTIC_PASSTHROUGH = new Set(["--color-transparent"]);
const layerOf = (v) => (compFigma.has(v) || compExt.has(v) ? "component" : sem.has(v) || SEMANTIC_PASSTHROUGH.has(v) ? "semantic" : prim.has(v) ? "primitive" : null);
const rawOf = (v) => compFigma.get(v) ?? compExt.get(v) ?? sem.get(v) ?? prim.get(v);

/** "--color-focus-ring" → "color.focus.ring"; "--button-focus-ring" → "button.focus-ring" (matches Figma names). */
export function toPath(cssVar) {
  let s = cssVar.slice(2);
  const keep = ["list-item", "padding-x", "padding-y", "line-height", "letter-spacing", "on-solid"];
  if (!s.startsWith("color-")) keep.push("focus-ring");
  if (!s.startsWith("icon-")) keep.push("icon-size");
  keep.forEach((k, i) => (s = s.replaceAll(k, `\u0000${i}\u0000`)));
  s = s.replaceAll("-", ".");
  keep.forEach((k, i) => (s = s.replaceAll(`\u0000${i}\u0000`, k)));
  return s;
}

function typeOf(cssVar, raw) {
  const ref = raw?.match(/^var\((--[\w-]+)\)$/)?.[1] ?? "";
  const n = cssVar + " " + ref;
  if (/elevation-(x|y|blur|spread)\b/.test(n)) return "dimension";
  if (/^--color-|-color\b|elevation-color/.test(ref) || /^--color-/.test(ref)) return "color";
  if (/--elevation-/.test(ref)) return "shadow";
  if (/radius/.test(n)) return "borderRadius";
  if (/family/.test(n)) return "fontFamily";
  if (/weight/.test(n)) return "fontWeight";
  if (/line-height/.test(n)) return "lineHeight";
  if (/letter-spacing/.test(n)) return "letterSpacing";
  if (/type-size|type-.*-size$/.test(n) && !/icon/.test(n)) return "fontSize";
  return "dimension";
}

/** Parse rules: [{ selector, decls: [[prop, value]] }] (flat; no nesting in our CSS). */
function rules(css) {
  const out = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}/g, "");
  for (const m of clean.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const selector = m[1].trim().replace(/\s+/g, " ");
    const decls = m[2].split(";").map((d) => d.trim()).filter(Boolean).map((d) => { const i = d.indexOf(":"); return [d.slice(0, i).trim(), d.slice(i + 1).trim()]; });
    out.push({ selector, decls });
  }
  return out;
}

export function build(c) {
  const all = c.css.flatMap((f) => rules(read(`src/components/${f}`)));
  const rs = c.only ? all.filter((r) => r.selector.split(",").some((s) => c.only.some((o) => s.trim().startsWith(o)))) : all;

  // private vars (--_bg) → the real properties they feed
  const privateUse = new Map();
  for (const r of rs) for (const [p, v] of r.decls) if (!p.startsWith("--_")) for (const m of v.matchAll(/var\((--_[\w-]+)\)/g)) (privateUse.get(m[1]) ?? privateUse.set(m[1], new Set()).get(m[1])).add(`${r.selector} { ${p} }`);

  const uses = new Map(); // cssVar -> Set(usedBy)
  const add = (v, u) => (uses.get(v) ?? uses.set(v, new Set()).get(v)).add(u);
  for (const r of rs) for (const [p, v] of r.decls) for (const m of v.matchAll(/var\((--(?!_)[\w-]+)\)/g)) {
    if (!p.startsWith("--_")) { add(m[1], `${r.selector} { ${p} }`); continue; }
    // set on a private var: report where that var is finally applied
    const base = r.selector.split(/[\[:\s]/)[0];
    for (const target of privateUse.get(p) ?? [`${r.selector} { ${p} }`]) add(m[1], r.selector === base || target.startsWith(r.selector + " ") ? target : `${target} when ${r.selector}`);
  }
  for (const i of c.inline ?? []) add(i.css, i.usedBy);

  const tokens = [], composites = [], directSemantic = [], directPrimitive = [];
  const pushToken = (cssVar, usedBy) => {
    if (tokens.some((t) => t.css === cssVar)) return;
    const raw = rawOf(cssVar);
    const ref = raw.match(/^var\((--[\w-]+)\)$/)?.[1];
    const name = toPath(cssVar);
    const figmaName = name.replaceAll(".", "/");
    const id = compFigma.has(cssVar) ? figmaId.get(figmaName) : undefined;
    const t = {
      name,
      type: typeOf(cssVar, raw),
      value: ref ? `{${toPath(ref)}}` : raw,
      references: ref ? { layer: layerOf(ref), css: ref } : { layer: "literal" },
      css: cssVar,
      origin: compFigma.has(cssVar) ? "figma" : "extended",
      figma: id ? { collection: FIGMA.collection, variable: figmaName, id } : null,
      usedBy,
    };
    const issues = [];
    if (compFigma.has(cssVar) && !id) issues.push(`Not found in Figma as ${figmaName}.`);
    if (!ref) issues.push(`Hard-coded value ${raw}; add a semantic token (and a Figma variable) for it.`);
    else if (layerOf(ref) === "primitive") issues.push(`References primitive ${toPath(ref)} directly; component tokens should reference a semantic token.`);
    if (issues.length) t.issues = issues;
    tokens.push(t);
  };

  for (const [v, set] of [...uses].sort(([a], [b]) => a.localeCompare(b))) {
    const layer = layerOf(v);
    const usedBy = [...set];
    if (!layer) continue; // runtime vars from React Aria (--trigger-width, --visual-viewport-height)
    if (layer === "component") {
      const raw = rawOf(v);
      if (!/^var\((--[\w-]+)\)$/.test(raw) && raw.includes("var(")) {
        // composite, e.g. --badge-type: weight size/line-height family
        const parts = [...raw.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]);
        const keys = /type/.test(v) ? ["fontWeight", "fontSize", "lineHeight", "fontFamily"] : ["x", "y", "blur", "spread", "color"];
        composites.push({ name: toPath(v), css: v, type: /type/.test(v) ? "typography" : "shadow", value: Object.fromEntries(parts.map((p, i) => [keys[i] ?? `part${i}`, `{${toPath(p)}}`])), usedBy });
        for (const p of parts) pushToken(p, [`via ${toPath(v)}`]);
      } else pushToken(v, usedBy);
    } else (layer === "semantic" ? directSemantic : directPrimitive).push({ name: toPath(v), css: v, usedBy });
  }

  // tokens with the component's prefix that exist but nothing reads
  const unused = [...compFigma.keys(), ...compExt.keys()]
    .filter((v) => c.prefixes.some((p) => v.startsWith(`--${p}-`)) && !tokens.some((t) => t.css === v) && !composites.some((x) => x.css === v) && !composites.some((x) => rawOf(x.css).includes(`var(${v})`)))
    .map((v) => ({ name: toPath(v), css: v, origin: compFigma.has(v) ? "figma" : "extended" }));

  const excluded = [...figmaId].filter(([n]) => c.prefixes.some((p) => n.startsWith(p + "/")) && /\/(style|family)$/.test(n) && !compFigma.has("--" + n.replaceAll("/", "-")))
    .map(([n, id]) => ({ figma: n, id, reason: /style$/.test(n) ? "Font style name (e.g. \"SemiBold\") is not a valid CSS value; the weight token covers it." : "Pass-through string token; not needed in CSS." }));

  const order = { figma: 0, extended: 1 };
  tokens.sort((a, b) => order[a.origin] - order[b.origin] || a.name.localeCompare(b.name));

  return {
    $schema: "../token-contract.schema.json",
    id: `ds.${c.id}.tokens`,
    component: `ds.${c.id}`,
    name: `${c.name} tokens`,
    version: "1.0.0",
    status: "draft",
    description: `Tokens the ${c.name} reads, generated from its CSS. Component tokens alias semantic tokens, which resolve per theme (Light / Dark).`,
    source: {
      figma: FIGMA,
      css: { figma: "tokens/components.css", extended: "src/styles/component-tokens.extended.css", component: c.css.map((f) => `src/components/${f}`) },
      themes: ["light", "dark"],
    },
    naming: { pattern: `${c.prefixes[0] ?? "control"}.{variant|size|part}.{property}.{state}`, cssVar: "--{path joined by -}" },
    tokens,
    composites,
    directSemantic,
    directPrimitive,
    unused,
    excluded,
  };
}

if (fileURLToPath(import.meta.url) === process.argv[1]) for (const c of COMPONENTS) {
  const out = build(c);
  const dir = `context/contracts/${c.id}`;
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${c.id}.tokens.contract.json`, JSON.stringify(out, null, 2) + "\n");
  const issues = out.tokens.filter((t) => t.issues).length;
  console.log(`${c.name.padEnd(12)} ${String(out.tokens.length).padStart(3)} tokens  ${String(out.composites.length)} composite  ${String(out.directSemantic.length).padStart(2)} semantic-direct  ${out.directPrimitive.length} primitive-direct  ${out.unused.length} unused  ${issues} issues`);
}
