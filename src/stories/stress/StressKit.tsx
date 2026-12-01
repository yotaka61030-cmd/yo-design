import type { Decorator, StoryContext } from "@storybook/react-vite";
import type { CSSProperties, ReactNode } from "react";
import { useGlobals } from "storybook/preview-api";

/**
 * Break-UI stress kit — dev-only (Storybook never ships).
 *
 * Every "Stress test/*" story renders a small realistic page fed by a fixture.
 * The fixture is chosen at the data boundary from the `data` global, so the
 * components under test are never edited to produce a break. Both globals
 * live in the URL (`&globals=data:worst;frame:320`), so a reload keeps them.
 */

export type DataState = "demo" | "worst" | "empty" | "one";
export type FrameWidth = "320" | "480" | "fill";

export const DATA_STATES: { value: DataState; title: string }[] = [
  { value: "demo", title: "Demo data" },
  { value: "worst", title: "Worst case" },
  { value: "empty", title: "Empty" },
  { value: "one", title: "One" },
];
const FRAMES: { value: FrameWidth; title: string }[] = [
  { value: "320", title: "320px" },
  { value: "480", title: "480px" },
  { value: "fill", title: "Fill" },
];

/** A fixture with one entry per toggle state. `empty`/`one` fall back to `demo` when a component has no such state. */
export type Fixture<T> = { demo: T; worst: T; empty?: T; one?: T };

export function pick<T>(fixture: Fixture<T>, state: DataState): T {
  return fixture[state] ?? fixture.demo;
}

export function dataState(context: Pick<StoryContext, "globals">): DataState {
  return (context.globals.data as DataState | undefined) ?? "demo";
}

const chrome: CSSProperties = {
  position: "fixed",
  bottom: 16,
  left: 16,
  right: 16,
  margin: "0 auto",
  width: "fit-content",
  zIndex: 2147483000,
  display: "flex",
  gap: 8,
  padding: 4,
  borderRadius: 16,
  background: "#e5e5e5",
  boxShadow: "0 1px 2px rgba(0,0,0,.12)",
  font: "500 12px/1 -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  color: "#171717",
  flexWrap: "wrap",
  justifyContent: "center",
  whiteSpace: "nowrap",
};

function Segmented<V extends string>({ items, value, onChange, label }: { items: { value: V; title: string }[]; value: V; onChange: (v: V) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} style={{ display: "flex", gap: 2 }}>
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(it.value)}
            style={{
              all: "unset",
              cursor: "pointer",
              padding: "7px 10px",
              borderRadius: 16,
              background: active ? "#fff" : "transparent",
              boxShadow: active ? "0 1px 2px rgba(0,0,0,.15)" : "none",
            }}
          >
            {it.title}
          </button>
        );
      })}
    </div>
  );
}

function Frame({ width, children }: { width: FrameWidth; children: ReactNode }) {
  if (width === "fill") return <>{children}</>;
  return (
    <div style={{ width: Number(width), maxWidth: "100%", outline: "1px dashed rgba(127,127,127,.5)", outlineOffset: 4 }}>
      {children}
    </div>
  );
}

/** Decorator: wraps the story in the chosen container width and pins the toggle to the bottom-center. */
export const withStress: Decorator = (Story) => {
  const [globals, updateGlobals] = useGlobals();
  const data = (globals.data as DataState | undefined) ?? "demo";
  const frame = (globals.frame as FrameWidth | undefined) ?? "fill";
  return (
    <>
      <div style={{ paddingBottom: 72 }}>
        <Frame width={frame}>
          <Story />
        </Frame>
      </div>
      <div style={chrome} data-stress-toggle>
        <Segmented label="Data" items={DATA_STATES} value={data} onChange={(v) => updateGlobals({ data: v })} />
        <Segmented label="Container width" items={FRAMES} value={frame} onChange={(v) => updateGlobals({ frame: v })} />
      </div>
    </>
  );
};

/** Shared meta parameters for stress stories. */
export const stressParameters = {
  layout: "padded",
  controls: { disable: true },
  docs: { disable: true },
  a11y: { test: "off" },
} as const;

/** Visual helpers for the page scaffolding (not part of the design under test). */
export const page = {
  stack: { display: "flex", flexDirection: "column", gap: 16 } as CSSProperties,
  row: { display: "flex", alignItems: "center", gap: 12 } as CSSProperties,
  h: { margin: 0, font: "var(--type-heading-h4)" } as CSSProperties,
  muted: { margin: 0, font: "var(--type-body-small)", color: "var(--color-foreground-muted)" } as CSSProperties,
  list: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column" } as CSSProperties,
  divider: { borderBottom: "1px solid var(--color-border-default, rgba(127,127,127,.2))" } as CSSProperties,
};

/** Consumer-side helper used by the page scaffolding, so count copy itself isn't a false positive. */
export const fmt = new Intl.NumberFormat("en-US");
