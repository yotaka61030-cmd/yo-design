import { useMemo, useState } from "react";
import { CodeWithCopy } from "../../docs/kit";
import { Header } from "./ComponentContractView";
import { isColor, resolveVar } from "./resolve";
import "./contract.css";

type Token = {
  name: string; type: string; value: string; css: string; origin: "figma" | "extended";
  references?: { layer: string; css: string };
  figma: null | { collection: string; variable: string; id: string };
  usedBy: string[]; issues?: string[];
};
export type TokenContract = {
  id: string; component: string; name: string; version: string; status: string; description?: string;
  source: { figma?: { fileKey: string; collection: string; collectionKey?: string; mode?: string }; css?: Record<string, string>; themes?: string[] };
  naming?: { pattern: string; cssVar: string };
  composites?: { name: string; css: string; type: string; value: Record<string, string>; usedBy?: string[] }[];
  excluded?: { figma: string; id: string; reason: string }[];
  directSemantic?: { name: string; css: string; usedBy: string[] }[];
  directPrimitive?: { name: string; css: string; usedBy: string[] }[];
  unused?: { name: string; css: string; origin: string }[];
  tokens: Token[];
};

function Resolved({ cssVar, theme }: { cssVar: string; theme: "light" | "dark" }) {
  const v = resolveVar(cssVar, theme);
  return (
    <span className="doc-resolved">
      {isColor(v) && <span className="doc-swatch" style={{ background: v }} />}
      <code>{v || "—"}</code>
    </span>
  );
}

/** Group by family, then by variant/size/part when the second segment names one: button.primary.* → "button.primary" */
const SUBGROUPS = ["primary", "secondary", "outline", "ghost", "danger", "disabled", "success", "warning", "info", "sm", "md", "lg", "type", "title", "label", "elevation", "border", "checked", "track", "size"];
const groupOf = (t: Token) => {
  const [a, b] = t.name.split(".");
  return SUBGROUPS.includes(b) ? `${a}.${b}` : `${a} · base`;
};

export function TokenContractView({ contract, sourcePath }: { contract: TokenContract; sourcePath: string }) {
  const [filter, setFilter] = useState<"all" | "figma" | "extended" | "issues">("all");
  const [q, setQ] = useState("");
  const json = useMemo(() => JSON.stringify(contract, null, 2), [contract]);
  const counts = {
    all: contract.tokens.length,
    figma: contract.tokens.filter((t) => t.origin === "figma").length,
    extended: contract.tokens.filter((t) => t.origin === "extended").length,
    issues: contract.tokens.filter((t) => t.issues?.length).length,
  };
  const rows = contract.tokens.filter((t) =>
    (filter === "all" || (filter === "issues" ? t.issues?.length : t.origin === filter)) &&
    (!q || t.name.includes(q) || t.css.includes(q) || t.value.includes(q)),
  );
  const rank = (g: string) => {
    const [fam, sub] = g.split(/[.·]/).map((x) => x.trim());
    const famIdx = contract.tokens.findIndex((t) => t.name.startsWith(fam + "."));
    return famIdx * 100 + (sub === "base" ? 99 : SUBGROUPS.indexOf(sub));
  };
  const groups = Object.fromEntries(
    Object.entries(rows.reduce<Record<string, Token[]>>((acc, t) => ((acc[groupOf(t)] ??= []).push(t), acc), {})).sort(([a], [b]) => rank(a) - rank(b)),
  );
  const f = contract.source.figma;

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
            <div><dt>Component</dt><dd><code>{contract.component}</code></dd></div>
            {f && <div><dt>Figma collection</dt><dd>{f.collection} · mode {f.mode}</dd></div>}
            {contract.source.css && Object.entries(contract.source.css).map(([k, v]) => <div key={k}><dt>CSS · {k}</dt><dd><code>{v}</code></dd></div>)}
            {contract.naming && <div><dt>Naming</dt><dd><code>{contract.naming.pattern}</code> → <code>{contract.naming.cssVar}</code></dd></div>}
          </dl>
        }
      />

      <h2>Token chain</h2>
      <p className="ct-small">
        Component token <span className="ct-arrow">→</span> semantic token (per theme) <span className="ct-arrow">→</span> primitive. Components read only
        the first link; themes swap at the semantic layer. Values below are resolved live from the CSS in both themes.
      </p>

      <div className="ct-controls" style={{ alignItems: "end" }}>
        <div className="ct-chips" role="group" aria-label="Filter tokens">
          {(Object.keys(counts) as (keyof typeof counts)[]).map((k) => (
            <button
              key={k}
              type="button"
              className="ct-chip"
              data-tone={filter === k ? (k === "issues" ? "fail" : k === "extended" ? "extended" : "figma") : undefined}
              aria-pressed={filter === k}
              onClick={() => setFilter(k)}
              style={{ cursor: "pointer", font: "inherit", fontSize: 12 }}
            >
              {k === "all" ? "All" : k === "figma" ? "From Figma" : k === "extended" ? "Extended (code)" : "Issues"} · {counts[k]}
            </button>
          ))}
        </div>
        <label>Search
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. hover" style={{ font: "inherit", fontSize: 13, padding: "4px 8px", borderRadius: 6, border: "1px solid var(--color-border-default)", background: "var(--color-background-surface)", color: "var(--color-foreground-primary)" }} />
        </label>
      </div>

      {Object.entries(groups).map(([g, list]) => (
        <div className="doc-table-wrap" key={g}>
          <h3 className="doc-example__title">{g}</h3>
          <table className="doc-table doc-table--tokens">
            <thead><tr><th>Token</th><th>Type</th><th>Value (alias)</th><th>Light</th><th>Dark</th><th>Origin</th><th>Used by</th></tr></thead>
            <tbody>
              {list.map((t) => (
                <tr key={t.name}>
                  <td>
                    <code className="doc-prop">{t.name}</code>
                    <div className="ct-small"><code>{t.css}</code></div>
                    {t.issues?.map((i) => <div key={i} className="ct-chip" data-tone="fail" style={{ whiteSpace: "normal", marginTop: 4, borderRadius: 8 }}>{i}</div>)}
                  </td>
                  <td><code>{t.type}</code></td>
                  <td>
                    <code className="ct-ref">{t.value}</code>
                    {t.references && <div className="ct-small">{t.references.layer}</div>}
                  </td>
                  <td><Resolved cssVar={t.css} theme="light" /></td>
                  <td><Resolved cssVar={t.css} theme="dark" /></td>
                  <td>
                    {t.figma ? (
                      <><span className="ct-chip" data-tone="figma">Figma</span><div className="ct-small" style={{ marginTop: 4 }}><code>{t.figma.id}</code></div></>
                    ) : <span className="ct-chip" data-tone="extended">Extended</span>}
                  </td>
                  <td>{t.usedBy.map((u) => <div key={u}><code>{u}</code></div>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      {!rows.length && <p className="ct-small">No tokens match.</p>}

      {contract.composites?.length ? (
        <>
          <h2>Composite tokens</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>Token</th><th>Type</th><th>Parts</th><th>Resolved (light)</th></tr></thead>
              <tbody>
                {contract.composites.map((c) => (
                  <tr key={c.name}>
                    <td><code className="doc-prop">{c.name}</code><div className="ct-small"><code>{c.css}</code></div></td>
                    <td><code>{c.type}</code></td>
                    <td>{Object.entries(c.value).map(([k, v]) => <div key={k}><code>{k}</code><span className="ct-arrow">→</span><code className="ct-ref">{v}</code></div>)}</td>
                    <td><code>{resolveVar(c.css, "light")}</code>{c.type === "typography" ? <div style={{ font: `var(${c.css})`, marginTop: 6 }}>Sample text</div> : <div style={{ boxShadow: `var(${c.css})`, width: 48, height: 28, borderRadius: 6, marginTop: 6, background: "var(--color-background-surface)" }} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {contract.directSemantic?.length || contract.directPrimitive?.length ? (
        <>
          <h2>Read directly by the CSS (no component token)</h2>
          <p className="ct-small">These are fine for shared things like focus rings and body text, but anything specific to this component is easier to theme as a component token. Primitives skip the theme layer entirely.</p>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>Token</th><th>Layer</th><th>Light</th><th>Dark</th><th>Used by</th></tr></thead>
              <tbody>
                {[...(contract.directSemantic ?? []).map((t) => ({ ...t, layer: "semantic" })), ...(contract.directPrimitive ?? []).map((t) => ({ ...t, layer: "primitive" }))].map((t) => (
                  <tr key={t.css}>
                    <td><code className="doc-prop">{t.name}</code><div className="ct-small"><code>{t.css}</code></div></td>
                    <td><span className="ct-chip" data-tone={t.layer === "primitive" ? "fail" : undefined}>{t.layer}</span></td>
                    <td><Resolved cssVar={t.css} theme="light" /></td>
                    <td><Resolved cssVar={t.css} theme="dark" /></td>
                    <td>{t.usedBy.map((u) => <div key={u}><code>{u}</code></div>)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      {contract.unused?.length ? (
        <>
          <h2>Defined but not used</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>Token</th><th>Origin</th></tr></thead>
              <tbody>{contract.unused.map((u) => <tr key={u.css}><td><code className="doc-prop">{u.name}</code><div className="ct-small"><code>{u.css}</code></div></td><td><span className="ct-chip" data-tone={u.origin}>{u.origin}</span></td></tr>)}</tbody>
            </table>
          </div>
        </>
      ) : null}

      {contract.excluded?.length ? (
        <>
          <h2>Not exported to CSS</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead><tr><th>Figma variable</th><th>ID</th><th>Reason</th></tr></thead>
              <tbody>{contract.excluded.map((e) => <tr key={e.id}><td><code>{e.figma}</code></td><td><code>{e.id}</code></td><td>{e.reason}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      ) : null}

      <h2>Source</h2>
      <p className="ct-small"><code>{sourcePath}</code> · <code>npm run contracts:check</code> verifies every token exists in CSS with the same alias, and that every <code>--{contract.tokens[0]?.name.split(".")[0]}-*</code> variable is listed here.</p>
      <CodeWithCopy code={json} lang="json" />
    </div>
  );
}

