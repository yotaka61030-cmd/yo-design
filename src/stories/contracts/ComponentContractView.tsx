import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Badge } from "../../components";
import { CodeWithCopy } from "../../docs/kit";
import type { PreviewConfig } from "./previews";
import { contrast, isColor, refToVar, resolveVar } from "./resolve";
import "./contract.css";

type TokenMap = Record<string, string>;
export type Part = {
  description?: string; element?: string; component?: string; props?: Record<string, unknown>;
  tokens?: TokenMap; variants?: Record<string, TokenMap>; states?: Record<string, TokenMap>;
  layout?: Record<string, string>; parts?: Record<string, Part>;
  content?: { prop: string }; icon?: { asset: string; size: string | number }; animation?: string;
  visibleWhen?: { prop?: string; state?: string }; hiddenWhen?: { prop: string }; a11y?: { ariaHidden?: boolean };
};
type Prop = {
  name: string;
  description?: string;
  type: string | { enum: string[] };
  default?: unknown;
  bindings: { figma: null | { kind: string; property: string; values?: Record<string, string> }; code: { prop: string; dataAttribute?: string } };
};
type Sub = { name: string; element?: string; role?: string; props: string[]; tokens?: TokenMap };
export type ComponentContract = {
  id: string; name: string; version: string; status: string; description?: string; tokenContract?: string;
  semantics: { element: string; role?: string };
  props: Prop[]; subcomponents?: Sub[]; states: string[]; figmaStatePreviews?: boolean;
  anatomy: Record<string, Part>;
  a11y: { focusVisible?: boolean; minHitArea?: number; contrast?: "AA" | "AAA"; keyboard?: [string, string][]; requires?: Record<string, string>; notes?: string };
  anchors: { figma?: Record<string, unknown>; code: { importPath: string; export: string; primitive?: string }; storybook?: { id: string } };
};
type Theme = "light" | "dark";

const statusTone = { draft: "warning", beta: "info", stable: "success", deprecated: "danger" } as const;

export function Header({ name, id, version, status, description, extra }: { name: string; id: string; version: string; status: string; description?: string; extra?: ReactNode }) {
  return (
    <>
      <div className="ct-head">
        <h1>{name}</h1>
        <Badge variant={statusTone[status as keyof typeof statusTone] ?? "info"} dot>{status}</Badge>
        <span className="ct-chip"><code>{id}</code></span>
        <span className="ct-chip">v{version}</span>
      </div>
      {description && <p className="ct-small" style={{ fontSize: 15 }}>{description}</p>}
      {extra}
    </>
  );
}

const typeLabel = (t: Prop["type"]) => (typeof t === "string" ? t : t.enum.map((v) => `"${v}"`).join(" | "));
const enumValues = (p?: Prop) => (p && typeof p.type === "object" ? p.type.enum : []);

/** Replace {variant}/{size} placeholders with the current selection. */
const expand = (s: string, sel: Record<string, unknown>) => s.replace(/\{(\w+)\}/g, (m, k) => (k in sel && typeof sel[k] === "string" ? String(sel[k]) : m));
/** All {token.refs} in a value (after expansion). */
const refsIn = (s: string) => [...s.matchAll(/\{([\w.-]+)\}/g)].map((m) => m[1]);
/** Substitute every {ref} with its resolved value. */
const resolveString = (s: string, theme: Theme) => s.replace(/\{([\w.-]+)\}/g, (_, r) => resolveVar(refToVar(r), theme) || `{${r}}`);

function TokenRow({ prop, value, sel, theme }: { prop: string; value: string; sel: Record<string, unknown>; theme: Theme }) {
  const concrete = expand(value, sel);
  const refs = refsIn(concrete);
  const resolved = refs.length ? resolveString(concrete, theme) : value;
  const unresolved = refs.some((r) => !resolveVar(refToVar(r), theme));
  return (
    <tr>
      <td><code className="doc-prop">{prop}</code></td>
      <td>{value.includes("{") ? <code className="ct-ref">{value}</code> : <code>{value}</code>}</td>
      <td>{concrete !== value ? <code>{concrete}</code> : <span className="ct-small">—</span>}</td>
      <td>
        <span className="doc-resolved">
          {isColor(resolved) && <span className="doc-swatch" style={{ background: resolved }} />}
          {unresolved ? <code style={{ color: "var(--color-status-danger-foreground)" }}>unresolved</code> : <code>{resolved}</code>}
        </span>
      </td>
    </tr>
  );
}

function TokenTableBlock({ title, map, sel, theme }: { title?: string; map: TokenMap; sel: Record<string, unknown>; theme: Theme }) {
  if (!Object.keys(map).length) return null;
  return (
    <div className="doc-table-wrap">
      {title && <h3 className="doc-example__title">{title}</h3>}
      <table className="doc-table doc-table--tokens">
        <thead><tr><th>CSS property</th><th>Token (contract)</th><th>For current selection</th><th>Resolved ({theme})</th></tr></thead>
        <tbody>{Object.entries(map).map(([k, v]) => <TokenRow key={k} prop={k} value={v} sel={sel} theme={theme} />)}</tbody>
      </table>
    </div>
  );
}

/** Flatten root + nested parts into [path, part]. */
function flatten(name: string, part: Part, prefix = ""): [string, Part][] {
  const path = prefix ? `${prefix} › ${name}` : name;
  return [[path, part], ...Object.entries(part.parts ?? {}).flatMap(([n, p]) => flatten(n, p, path))];
}

function PartTokens({ path, part, sel, theme }: { path: string; part: Part; sel: Record<string, unknown>; theme: Theme }) {
  const has = part.tokens || part.variants || part.states;
  if (!has) return null;
  return (
    <>
      <h3><code>{path}</code>{part.component && <span className="ct-small"> · uses <code>{part.component}</code></span>}</h3>
      {part.description && <p className="ct-small">{part.description}</p>}
      <TokenTableBlock title="Base" map={part.tokens ?? {}} sel={sel} theme={theme} />
      {Object.entries(part.variants ?? {}).map(([k, m]) => <TokenTableBlock key={k} title={`Variant · ${k}`} map={m} sel={sel} theme={theme} />)}
      {Object.entries(part.states ?? {}).map(([k, m]) => <TokenTableBlock key={k} title={`State · :${k}`} map={m} sel={sel} theme={theme} />)}
    </>
  );
}

function A11yChecks({ contract, preview }: { contract: ComponentContract; preview?: PreviewConfig }) {
  const variantProp = contract.props.find((p) => p.name === "variant");
  const sizeProp = contract.props.find((p) => p.name === "size");
  const target = contract.a11y.contrast === "AAA" ? 7 : 4.5;

  // contrast: the first part (root first) that sets both text and background color
  const pair = flatten("root", contract.anatomy.root).find(([, p]) => p.tokens?.color?.includes("{") && p.tokens?.["background-color"]?.includes("{"));
  const rows: { label: string; fg: string; bg: string; exempt?: boolean }[] = [];
  if (pair) {
    const [, p] = pair;
    const variants = enumValues(variantProp);
    for (const v of variants.length ? variants : [""]) rows.push({ label: v || "default", fg: expand(p.tokens!.color, { variant: v }), bg: expand(p.tokens!["background-color"], { variant: v }) });
    const d = p.states?.disabled;
    if (d?.color && d["background-color"]) rows.push({ label: "disabled", fg: d.color, bg: d["background-color"], exempt: true });
  }

  const hitRef = useRef<HTMLDivElement>(null);
  const sizes = enumValues(sizeProp);
  const [heights, setHeights] = useState<number[]>([]);
  useEffect(() => {
    const t = setTimeout(() => {
      const els = [...(hitRef.current?.querySelectorAll<HTMLElement>("[data-hit-probe]") ?? [])];
      setHeights(els.map((el) => {
        const target = preview?.hitSelector ? el.querySelector<HTMLElement>(preview.hitSelector) : (el.firstElementChild as HTMLElement | null);
        return Math.round(target?.getBoundingClientRect().height ?? 0);
      }));
    }, 50);
    return () => clearTimeout(t);
  }, [preview]);

  return (
    <>
      {pair && (
        <>
          <h3>Text contrast (WCAG {contract.a11y.contrast}, ≥ {target}:1) · <code>{pair[0]}</code></h3>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>{variantProp ? "Variant" : "Case"}</th><th>Light</th><th>Dark</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td><code className="doc-prop">{r.label}</code></td>
                    {(["light", "dark"] as const).map((t) => {
                      const f = resolveString(r.fg, t), b = resolveString(r.bg, t);
                      const ratio = contrast(f, b, resolveVar("--color-background-canvas", t));
                      return (
                        <td key={t}>
                          <span className="ct-chips">
                            <span className="doc-swatch" style={{ background: b, color: f, width: 34, display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 600 }}>Aa</span>
                            <span className="ct-num">{ratio.toFixed(2)}:1</span>
                            <span className="ct-chip" data-tone={r.exempt ? undefined : ratio >= target ? "pass" : "fail"}>{r.exempt ? "exempt" : ratio >= target ? "pass" : "fail"}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ct-small">Disabled controls are exempt from WCAG 1.4.3. Transparent backgrounds are measured against the page canvas.</p>
        </>
      )}

      {contract.a11y.minHitArea && preview && !preview.overlay && (
        <>
          <h3>Hit area (≥ {contract.a11y.minHitArea}px){preview.hitSelector && <span className="ct-small"> · measured on <code>{preview.hitSelector}</code></span>}</h3>
          <div ref={hitRef} style={{ position: "absolute", visibility: "hidden", pointerEvents: "none", width: 360 }} aria-hidden>
            {(sizes.length ? sizes : [""]).map((s) => <div key={s} data-hit-probe>{preview.render({ ...preview.defaults, ...(s && { size: s }) })}</div>)}
          </div>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>{sizes.length ? "Size" : "Case"}</th><th>Rendered height</th><th>Result</th></tr></thead>
              <tbody>
                {(sizes.length ? sizes : ["default"]).map((s, i) => {
                  const h = heights[i] ?? 0;
                  const ok = h >= contract.a11y.minHitArea!;
                  return (
                    <tr key={s}>
                      <td><code className="doc-prop">{s}</code></td>
                      <td className="ct-num">{h ? `${h}px` : "…"}</td>
                      <td>{h ? <span className="ct-chip" data-tone={ok ? "pass" : "fail"}>{ok ? "pass" : `below ${contract.a11y.minHitArea}px`}</span> : "…"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

export function ComponentContractView({ contract, sourcePath, preview }: { contract: ComponentContract; sourcePath: string; preview?: PreviewConfig }) {
  const root = contract.anatomy.root;
  const enumProps = contract.props.filter((p) => typeof p.type === "object");
  const boolProps = contract.props.filter((p) => p.type === "boolean" && p.bindings.figma);
  const [sel, setSel] = useState<Record<string, unknown>>(() => ({
    ...Object.fromEntries(enumProps.map((p) => [p.name, String(p.default ?? enumValues(p)[0])])),
    ...Object.fromEntries(boolProps.map((p) => [p.name, Boolean(p.default)])),
    ...preview?.defaults,
  }));
  const [theme, setTheme] = useState<Theme>("light");
  const json = useMemo(() => JSON.stringify(contract, null, 2), [contract]);
  const parts = flatten("root", root);

  return (
    <div className="ct" data-theme="light">
      <Header
        name={contract.name}
        id={contract.id}
        version={contract.version}
        status={contract.status}
        description={contract.description}
        extra={
          <dl className="ct-meta">
            <div><dt>Element</dt><dd><code>&lt;{contract.semantics.element}&gt;</code></dd></div>
            {contract.semantics.role && <div><dt>Role</dt><dd><code>{contract.semantics.role}</code></dd></div>}
            <div><dt>Import</dt><dd><code>{`import { ${contract.anchors.code.export} } from "${contract.anchors.code.importPath}"`}</code></dd></div>
            {contract.anchors.code.primitive && <div><dt>Built on</dt><dd><code>{contract.anchors.code.primitive}</code></dd></div>}
            {contract.tokenContract && <div><dt>Token contract</dt><dd><code>{contract.id}.tokens</code></dd></div>}
          </dl>
        }
      />

      <h2>Props</h2>
      <p className="ct-small">Each prop is bound to a Figma component property and a code prop. The code side also exposes a <code>data-*</code> attribute used for styling.</p>
      <div className="doc-table-wrap">
        <table className="doc-table">
          <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Figma</th><th>Code</th><th>Description</th></tr></thead>
          <tbody>
            {contract.props.map((p) => (
              <tr key={p.name}>
                <td><code className="doc-prop">{p.name}</code></td>
                <td><code className="doc-type">{typeLabel(p.type)}</code></td>
                <td>{p.default === undefined ? "—" : <code>{JSON.stringify(p.default)}</code>}</td>
                <td>
                  {p.bindings.figma ? (
                    <>
                      <span className="ct-chips"><span className="ct-chip" data-tone="figma">{p.bindings.figma.kind}</span><b>{p.bindings.figma.property}</b></span>
                      {p.bindings.figma.values && (
                        <div className="ct-small" style={{ marginTop: 4 }}>
                          {Object.entries(p.bindings.figma.values).map(([k, v]) => <div key={k}><code>{k}</code><span className="ct-arrow">→</span>{v}</div>)}
                        </div>
                      )}
                    </>
                  ) : <span className="ct-small">code only</span>}
                </td>
                <td>
                  <code className="doc-type">{p.bindings.code.prop}</code>
                  {p.bindings.code.dataAttribute && <div className="ct-small"><code>[{p.bindings.code.dataAttribute}]</code></div>}
                </td>
                <td>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {contract.subcomponents?.length ? (
        <>
          <h3>Subcomponents</h3>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>Name</th><th>Element / role</th><th>Props</th></tr></thead>
              <tbody>
                {contract.subcomponents.map((s) => (
                  <tr key={s.name}>
                    <td><code className="doc-prop">{s.name}</code></td>
                    <td><code>{s.element}</code>{s.role && <> · <code>{s.role}</code></>}</td>
                    <td>{s.props.length ? s.props.map((x) => <code key={x} style={{ marginRight: 8 }}>{x}</code>) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {contract.states.length > 0 && (
        <>
          <h2>States</h2>
          <div className="ct-chips">{contract.states.map((s) => <span key={s} className="ct-chip"><code>{s}</code></span>)}</div>
          <p className="ct-small" style={{ marginTop: 8 }}>Figma state previews: {contract.figmaStatePreviews ? "yes" : "no"}. React Aria sets matching <code>data-*</code> attributes (e.g. <code>data-hovered</code>, <code>data-focus-visible</code>) on the element.</p>
        </>
      )}

      <h2>Anatomy</h2>
      <p className="ct-small">Change props to see how each <code>{"{…}"}</code> placeholder expands to a token and what it resolves to.</p>
      <div className="ct-controls">
        {enumProps.map((p) => (
          <label key={p.name}>{p.name}
            <select value={String(sel[p.name])} onChange={(e) => setSel({ ...sel, [p.name]: e.target.value })}>
              {enumValues(p).map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        ))}
        {boolProps.map((p) => (
          <label key={p.name} style={{ alignSelf: "end", display: "flex", gap: 6, alignItems: "center", paddingBottom: 4 }}>
            <input type="checkbox" checked={Boolean(sel[p.name])} onChange={(e) => setSel({ ...sel, [p.name]: e.target.checked })} />{p.name}
          </label>
        ))}
        <label>theme
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option>light</option><option>dark</option>
          </select>
        </label>
      </div>
      <div className="ct-play">
        <div className="ct-stage" data-theme={theme} style={preview?.stageStyle}>
          {preview ? preview.render(sel) : <span className="ct-small">No live preview.</span>}
        </div>
        <div>
          <div className="doc-table-wrap" style={{ marginBottom: 0 }}>
            <table className="doc-table">
              <thead><tr><th>Part</th><th>Element</th><th>Content</th><th>Visible</th></tr></thead>
              <tbody>
                {parts.map(([path, p]) => (
                  <tr key={path}>
                    <td><code className="doc-prop">{path}</code></td>
                    <td><code>{p.component ?? p.element ?? "—"}</code>{p.a11y?.ariaHidden && <div className="ct-small">aria-hidden</div>}</td>
                    <td>{p.content ? <>prop <code>{p.content.prop}</code></> : p.icon ? <>{p.icon.asset} · {String(p.icon.size)}</> : "—"}</td>
                    <td>{p.visibleWhen ? <>when <code>{p.visibleWhen.prop ?? p.visibleWhen.state}</code></> : p.hiddenWhen ? <>unless <code>{p.hiddenWhen.prop}</code></> : "always"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {root.layout && (
            <dl className="ct-meta">
              {Object.entries(root.layout).map(([k, v]) => <div key={k}><dt>root {k}</dt><dd><code>{v}</code></dd></div>)}
            </dl>
          )}
        </div>
      </div>
      {parts.map(([path, p]) => <Fragment key={path}><PartTokens path={path} part={p} sel={sel} theme={theme} /></Fragment>)}

      <h2>Accessibility</h2>
      <dl className="ct-meta" style={{ marginTop: 0 }}>
        <div><dt>Focus visible</dt><dd>{contract.a11y.focusVisible ? "required" : "not focusable"}</dd></div>
        {contract.a11y.minHitArea && <div><dt>Min hit area</dt><dd>{contract.a11y.minHitArea}px</dd></div>}
        <div><dt>Contrast</dt><dd>{contract.a11y.contrast}</dd></div>
        {contract.a11y.keyboard && <div><dt>Keyboard</dt><dd>{contract.a11y.keyboard.map(([k, a]) => `${k}: ${a}`).join(" · ")}</dd></div>}
        {contract.a11y.requires && Object.entries(contract.a11y.requires).map(([k, v]) => <div key={k}><dt>When {k}</dt><dd>requires <code>{v}</code></dd></div>)}
      </dl>
      {contract.a11y.notes && <p className="ct-small" style={{ marginTop: 8 }}>{contract.a11y.notes}</p>}
      <A11yChecks contract={contract} preview={preview} />

      <h2>Anchors</h2>
      {contract.anchors.figma?.note ? <div className="ct-note">{String(contract.anchors.figma.note)}</div> : null}
      <div className="doc-table-wrap">
        <table className="doc-table">
          <thead><tr><th>Target</th><th>Field</th><th>Value</th></tr></thead>
          <tbody>
            {Object.entries(contract.anchors).flatMap(([target, fields]) =>
              Object.entries(fields as Record<string, unknown>).filter(([k]) => k !== "note").map(([k, v]) => (
                <tr key={target + k}>
                  <td>{target}</td><td><code>{k}</code></td>
                  <td>{v === null ? <span className="ct-small">not set</span> : k === "url" ? <a href={String(v)} target="_blank" rel="noreferrer"><code>{String(v)}</code></a> : <code>{String(v)}</code>}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>

      <h2>Source</h2>
      <p className="ct-small"><code>{sourcePath}</code> · check it against the CSS and source with <code>npm run contracts:check</code>.</p>
      <CodeWithCopy code={json} lang="json" />
    </div>
  );
}
