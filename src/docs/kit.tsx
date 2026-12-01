import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button, Icon, Tooltip } from "../components";

/* ------------------------------------------------------------------ */
/* Page scaffolding                                                    */
/* ------------------------------------------------------------------ */

export function DocPage({
  title,
  description,
  aria,
  status,
  children,
}: {
  title: string;
  description: ReactNode;
  /** React Aria component name(s) this is built on, linked to Adobe docs. */
  aria?: string[];
  status?: string;
  children: ReactNode;
}) {
  return (
    <article className="doc-page">
      <header className="doc-page__header">
        <h1>{title}</h1>
        <p className="doc-lead">{description}</p>
        <div className="doc-meta">
          {aria?.map((name) => (
            <a key={name} className="doc-chip" href={`https://react-spectrum.adobe.com/react-aria/${name}.html`} target="_blank" rel="noreferrer">
              React Aria · {name}
            </a>
          ))}
          {status && <span className="doc-chip doc-chip--muted">{status}</span>}
        </div>
      </header>
      {children}
    </article>
  );
}

export function Section({ title, id, children, intro }: { title: string; id?: string; intro?: ReactNode; children?: ReactNode }) {
  const anchor = id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section className="doc-section" id={anchor}>
      <h2>{title}</h2>
      {intro && <p className="doc-text">{intro}</p>}
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Live example + code                                                 */
/* ------------------------------------------------------------------ */

export function Example({ title, code, children, center = false }: { title?: string; code: string; children: ReactNode; center?: boolean }) {
  const [showCode, setShowCode] = useState(false);
  return (
    <div className="doc-example">
      {title && <h3 className="doc-example__title">{title}</h3>}
      <div className="doc-example__frame">
        <div className="doc-example__preview" data-center={center || undefined}>{children}</div>
        <div className="doc-example__bar">
          <Button variant="ghost" size="sm" onPress={() => setShowCode((s) => !s)} aria-expanded={showCode}>
            {showCode ? "Hide code" : "Show code"}
          </Button>
          <CopyButton text={code} />
        </div>
        {showCode && <CodeBlock code={code} />}
      </div>
    </div>
  );
}

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Tooltip content={copied ? "Copied" : "Copy code"}>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label="Copy code"
        onPress={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* clipboard blocked */
          }
        }}
      >
        <Icon name={copied ? "check" : "copy"} />
      </Button>
    </Tooltip>
  );
}

const TOKEN_RE =
  /(\{\/\*[\s\S]*?\*\/\}|\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|(\b(?:import|from|export|const|let|function|return|default|type|interface|extends|true|false|null|undefined)\b)|(\b[a-zA-Z][\w-]*(?==))/g;

function highlight(code: string) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(code.slice(last, idx));
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "t" : m[4] ? "k" : "a";
    out.push(<span key={i++} className={`tok-${cls}`}>{m[0]}</span>);
    last = idx + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CodeBlock({ code, lang = "tsx" }: { code: string; lang?: string }) {
  const nodes = useMemo(() => (lang === "bash" || lang === "css" ? code : highlight(code)), [code, lang]);
  return (
    <pre className="doc-code" data-lang={lang}>
      <code>{nodes}</code>
    </pre>
  );
}

export function CodeWithCopy({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="doc-code-wrap">
      <CodeBlock code={code} lang={lang} />
      <div className="doc-code-wrap__copy"><CopyButton text={code} /></div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Props table                                                         */
/* ------------------------------------------------------------------ */

export type PropRow = [name: string, type: string, defaultValue: string, description: string];

export function PropsTable({ rows, note }: { rows: PropRow[]; note?: ReactNode }) {
  return (
    <>
      <div className="doc-table-wrap">
        <table className="doc-table">
          <thead>
            <tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr>
          </thead>
          <tbody>
            {rows.map(([name, type, def, desc]) => (
              <tr key={name}>
                <td><code className="doc-prop">{name}</code></td>
                <td><code className="doc-type">{type}</code></td>
                <td>{def === "—" ? <span className="doc-muted">—</span> : <code>{def}</code>}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="doc-note">{note}</p>}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Token tables — read straight from the loaded stylesheets            */
/* ------------------------------------------------------------------ */

type TokenDef = { name: string; raw: string };

function collectTokens(): TokenDef[] {
  const seen = new Map<string, string>();
  const visit = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && /^:root\b/.test(rule.selectorText)) {
        for (const prop of Array.from(rule.style)) {
          if (prop.startsWith("--") && !seen.has(prop)) seen.set(prop, rule.style.getPropertyValue(prop).trim());
        }
      } else if ("cssRules" in rule && (rule as CSSGroupingRule).cssRules && !(rule instanceof CSSMediaRule)) {
        visit((rule as CSSGroupingRule).cssRules);
      } else if (rule instanceof CSSImportRule && rule.styleSheet) {
        try { visit(rule.styleSheet.cssRules); } catch { /* cross-origin */ }
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try { visit(sheet.cssRules); } catch { /* cross-origin (Google Fonts) */ }
  }
  return Array.from(seen, ([name, raw]) => ({ name, raw }));
}

/** Re-render when the theme attribute changes so resolved values stay current. */
export function useThemeVersion() {
  const [v, setV] = useState(0);
  useEffect(() => {
    const mo = new MutationObserver(() => setV((x) => x + 1));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMq = () => setV((x) => x + 1);
    mq.addEventListener("change", onMq);
    return () => { mo.disconnect(); mq.removeEventListener("change", onMq); };
  }, []);
  return v;
}

const isColor = (v: string) => /^(#|rgb|hsl|oklch|color\()/i.test(v);

export function TokenTable({ prefix, exclude, title }: { prefix: string | string[]; exclude?: RegExp; title?: string }) {
  useThemeVersion();
  const [tokens, setTokens] = useState<TokenDef[]>([]);
  useEffect(() => {
    // stylesheets are injected by Vite on import; read after mount
    setTokens(collectTokens());
  }, []);
  const prefixes = Array.isArray(prefix) ? prefix : [prefix];
  const rows = tokens.filter((t) => prefixes.some((p) => t.name.startsWith(p)) && !(exclude && exclude.test(t.name)));
  if (!tokens.length) return <p className="doc-muted">Loading tokens…</p>;
  return (
    <div className="doc-table-wrap">
      {title && <h3 className="doc-example__title">{title}</h3>}
      <table className="doc-table doc-table--tokens">
        <thead>
          <tr><th>Token</th><th>References</th><th>Resolved</th></tr>
        </thead>
        <tbody>
          {rows.map((t) => {
            // custom properties compute with var() already substituted
            const resolved = getComputedStyle(document.documentElement).getPropertyValue(t.name).trim();
            const ref = t.raw;
            return (
              <tr key={t.name}>
                <td><code className="doc-prop">{t.name}</code></td>
                <td><code className="doc-type">{ref.replace(/var\((--[\w-]+)\)/g, "$1")}</code></td>
                <td>
                  <span className="doc-resolved">
                    {isColor(resolved) && <span className="doc-swatch" style={{ background: resolved }} />}
                    <code>{resolved}</code>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small content helpers                                               */
/* ------------------------------------------------------------------ */

export function A11yList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="doc-list">
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}

export function KeyboardTable({ rows }: { rows: [keys: string, action: string][] }) {
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead><tr><th>Key</th><th>Action</th></tr></thead>
        <tbody>
          {rows.map(([k, a]) => (
            <tr key={k}>
              <td>{k.split(" / ").map((key, i) => <span key={key}>{i > 0 && " / "}<kbd className="doc-kbd">{key}</kbd></span>)}</td>
              <td>{a}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="doc-dodont">
      <div className="doc-dodont__col" data-kind="do">
        <h3>Do</h3>
        <ul>{dos.map((d) => <li key={d}>{d}</li>)}</ul>
      </div>
      <div className="doc-dodont__col" data-kind="dont">
        <h3>Don't</h3>
        <ul>{donts.map((d) => <li key={d}>{d}</li>)}</ul>
      </div>
    </div>
  );
}
