import { Badge, Card, CardDescription, CardHeader, CardTitle, Link } from "../../components";
import { CodeWithCopy, DocPage, Section, TokenTable, useThemeVersion } from "../kit";

/* ------------------------------------------------------------------ */
/* Getting started                                                     */
/* ------------------------------------------------------------------ */

export function GettingStartedPage({ go }: { go: (id: string) => void }) {
  return (
    <DocPage
      title="Yo Design System"
      description="React components built on Adobe React Aria Components and styled with the design tokens from the Yo Design Figma file. Accessible behaviour comes from React Aria; every visual value comes from a token."
      status="v0.1.0"
    >
      <Section title="How it fits together">
        <div className="doc-layers">
          {[
            ["01 · Primitives", "tokens/primitives.css", "Raw values: color scales, spacing, radius, type scale, shadows."],
            ["02 · Semantic", "tokens/semantic.css", "Purpose-based tokens with Light and Dark modes."],
            ["03 · Component", "tokens/components.css", "Per-component tokens. Components only read from this layer."],
            ["React Aria", "react-aria-components", "Behaviour, keyboard, focus and ARIA. No styles."],
          ].map(([t, f, d], i) => (
            <Card key={t} flat>
              <CardHeader>
                <Badge variant={i === 3 ? "warning" : "info"}>{i === 3 ? "Behaviour" : `Tier ${i + 1}`}</Badge>
                <CardTitle level={3}>{t}</CardTitle>
                <CardDescription><code>{f}</code></CardDescription>
              </CardHeader>
              <p className="doc-text doc-text--sm">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Install" intro="The package lives in this repository. Its runtime dependencies are React 19 and React Aria Components.">
        <CodeWithCopy lang="bash" code={`npm install react react-dom react-aria-components`} />
      </Section>

      <Section title="Use it" intro="Import the components. The first import also loads the tokens and base styles (src/styles/index.css).">
        <CodeWithCopy
          code={`import { Button, TextField, Dialog, DialogTrigger } from "./components";

export function Example() {
  return (
    <DialogTrigger>
      <Button>Edit profile</Button>
      <Dialog title="Edit profile" footer={({ close }) => <Button onPress={close}>Save</Button>}>
        <TextField label="Name" autoFocus />
      </Dialog>
    </DialogTrigger>
  );
}`}
        />
        <p className="doc-text">
          Load the <strong>Poppins</strong> font (400, 500, 600, 700) in your HTML, e.g. from Google Fonts. The token falls back to the system sans-serif.
        </p>
      </Section>

      <Section title="Theming" intro="Light and Dark come from the Semantic collection's two modes.">
        <ul className="doc-list">
          <li>By default the theme follows the operating system (<code>prefers-color-scheme</code>).</li>
          <li>Force a theme with <code>{`<html data-theme="dark">`}</code> or <code>"light"</code>.</li>
          <li><code>data-theme</code> also works on any element, so a section can use the other theme.</li>
        </ul>
        <CodeWithCopy code={`<section data-theme="dark">\n  <Button>Always dark here</Button>\n</section>`} />
      </Section>

      <Section title="Customising" intro="Override component tokens rather than writing new CSS. Every component reads only its own tokens.">
        <CodeWithCopy
          lang="css"
          code={`/* make every button a pill */
:root {
  --button-radius: var(--radius-pill);
}

/* or just one area */
.marketing {
  --button-primary-background-default: var(--color-brand-600);
}`}
        />
        <p className="doc-text">
          Each component also accepts <code>className</code> (a string, or a function of React Aria render props like{" "}
          <code>{"({ isPressed }) => ..."}</code>) and exposes state as <code>data-*</code> attributes such as{" "}
          <code>data-hovered</code>, <code>data-pressed</code>, <code>data-focus-visible</code>, <code>data-selected</code>, <code>data-disabled</code>.
        </p>
      </Section>

      <Section title="Components">
        <div className="doc-component-grid">
          {COMPONENT_LINKS.map(([id, name, desc]) => (
            <button key={id} className="doc-component-card" onClick={() => go(id)}>
              <strong>{name}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Token coverage">
        <p className="doc-text">
          Button, TextField, Card, Dialog, Badge and Tooltip use the <strong>03 · Component</strong> variables from Figma. The other components
          (Checkbox, Switch, Radio, Select, Menu, Tabs, Progress, Avatar, Separator, Link) don't have Figma component variables yet, so their
          tokens live in <code>src/styles/component-tokens.extended.css</code>, built only from Semantic tokens. Adding matching variables in Figma
          and moving them into <code>tokens/components.css</code> keeps the two in sync.
        </p>
        <p className="doc-text">
          Read more about the behaviour layer in the <Link href="https://react-spectrum.adobe.com/react-aria/" target="_blank">React Aria docs</Link>.
        </p>
      </Section>
    </DocPage>
  );
}

export const COMPONENT_LINKS: [id: string, name: string, desc: string][] = [
  ["button", "Button", "Actions, five variants, loading state"],
  ["link", "Link", "Inline and standalone links"],
  ["text-field", "TextField", "Single and multi-line text input"],
  ["checkbox", "Checkbox", "Checkbox and CheckboxGroup"],
  ["radio-group", "RadioGroup", "Pick one option from a set"],
  ["switch", "Switch", "Instant on/off settings"],
  ["select", "Select", "Pick from a dropdown list"],
  ["menu", "Menu", "Actions in a popover"],
  ["dialog", "Dialog", "Modal dialogs and confirmations"],
  ["tooltip", "Tooltip", "Short labels on hover and focus"],
  ["tabs", "Tabs", "Switch between panels"],
  ["card", "Card", "Group related content"],
  ["badge", "Badge", "Status labels"],
  ["progress-bar", "ProgressBar", "Determinate and indeterminate progress"],
  ["avatar", "Avatar", "Image with initials fallback"],
  ["separator", "Separator", "Divide content"],
  ["icon", "Icon", "Solar Linear style icons"],
];

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */

const SCALES: Record<string, number[]> = {
  brand: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  neutral: [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 1000],
  success: [50, 100, 300, 500, 600, 700, 900, 950],
  warning: [50, 100, 300, 500, 600, 700, 900, 950],
  danger: [50, 100, 300, 500, 600, 700, 900, 950],
  info: [50, 100, 300, 500, 600, 700, 900, 950],
};

const cssVar = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

export function ColorsPage() {
  useThemeVersion();
  return (
    <DocPage title="Color" description="Primitive scales from 01 · Primitives, and the semantic colors that components use. Switch the theme in the header to see the Dark mode values.">
      <Section title="Primitive scales" intro="Don't use these directly in product code; reach for a semantic token instead.">
        {Object.entries(SCALES).map(([name, steps]) => (
          <div key={name} className="doc-scale-block">
            <h3 className="doc-example__title">{name}</h3>
            <div className="doc-scale">
              {steps.map((s) => (
                <div key={s} className="doc-chip-swatch" title={`--color-${name}-${s}`}>
                  <div className="doc-chip-swatch__color" style={{ background: `var(--color-${name}-${s})` }} />
                  <div className="doc-chip-swatch__meta">
                    <b>{s}</b>
                    <span>{cssVar(`--color-${name}-${s}`)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>
      <Section title="Semantic colors" intro="From 02 · Semantic. These change between Light and Dark.">
        <TokenTable prefix="--color-" exclude={/--color-(brand|neutral|success|warning|danger|info)-\d+$|--color-(shadow|overlay|transparent)$/} />
      </Section>
    </DocPage>
  );
}

const TYPE_STYLES: [string, string][] = [
  ["display", "Display"], ["heading-h1", "Heading 1"], ["heading-h2", "Heading 2"], ["heading-h3", "Heading 3"], ["heading-h4", "Heading 4"],
  ["body-large", "Body large"], ["body-default", "Body default"], ["body-small", "Body small"],
  ["label-default", "Label"], ["label-small", "Label small"], ["caption", "Caption"], ["button", "Button"],
];

export function TypographyPage() {
  return (
    <DocPage title="Typography" description="Poppins type styles from 02 · Semantic. Each style has a font shorthand token, plus its parts.">
      <Section title="Type styles">
        <div className="doc-type-list">
          {TYPE_STYLES.map(([k, label]) => (
            <div key={k} className="doc-type-row">
              <div className="doc-type-row__spec">
                <b>{label}</b>
                <code>--type-{k}</code>
                <span>{cssVar(`--type-${k}-size`)} / {cssVar(`--type-${k}-line-height`)} · {cssVar(`--type-${k}-weight`)}</span>
              </div>
              <div className="doc-type-row__sample" style={{ font: `var(--type-${k})`, letterSpacing: `var(--type-${k}-letter-spacing)` }}>
                The quick brown fox jumps over the lazy dog
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Usage">
        <CodeWithCopy lang="css" code={`.page-title {\n  font: var(--type-heading-h1);\n  letter-spacing: var(--type-heading-h1-letter-spacing);\n}`} />
        <p className="doc-text">The <code>font</code> shorthand doesn't include letter-spacing, so set it separately for styles that use the tight value.</p>
      </Section>
    </DocPage>
  );
}

export function SpacingPage() {
  return (
    <DocPage title="Spacing, radius & elevation" description="Layout tokens from 01 · Primitives and 02 · Semantic.">
      <Section title="Spacing scale">
        <div className="doc-space-list">
          {[0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96].map((s) => (
            <div key={s} className="doc-space-row">
              <code>--spacing-{s}</code>
              <span className="doc-muted">{s}px</span>
              <div className="doc-space-bar" style={{ width: `var(--spacing-${s})` }} />
            </div>
          ))}
        </div>
      </Section>
      <Section title="Semantic spacing" intro="Inline = horizontal gaps, stack = vertical gaps, inset = padding, section = between page sections.">
        <TokenTable prefix={["--spacing-none", "--spacing-inline", "--spacing-stack", "--spacing-inset", "--spacing-section", "--spacing-control"]} />
      </Section>
      <Section title="Radius">
        <div className="doc-tiles">
          {["control", "card", "popover", "dialog", "pill"].map((r) => (
            <div key={r} className="doc-tile" style={{ borderRadius: `var(--radius-${r})` }}>
              <b>{r}</b>
              <span>{cssVar(`--radius-${r}`)}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Elevation" intro="Use with box-shadow: var(--elevation-…).">
        <div className="doc-elev-stage">
          <div className="doc-tiles">
            {["none", "subtle", "card", "dropdown", "dialog", "toast"].map((e) => (
              <div key={e} className="doc-tile doc-tile--elev" style={{ boxShadow: `var(--elevation-${e})` }}>
                <b>{e}</b>
                <code>--elevation-{e}</code>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </DocPage>
  );
}
