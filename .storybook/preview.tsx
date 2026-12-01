import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import "../src/styles/index.css";
import "../src/docs/docs.css";

type Theme = "light" | "dark" | "side-by-side";

const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme ?? "light") as Theme;
  const root = theme === "dark" ? "dark" : "light";
  useEffect(() => {
    document.documentElement.dataset.theme = root;
  }, [root]);

  const frame = (t: "light" | "dark") => (
    <div
      data-theme={t}
      style={{
        background: "var(--color-background-canvas)",
        color: "var(--color-foreground-primary)",
        font: "var(--type-body-default)",
        padding: 24,
        borderRadius: 8,
        flex: 1,
        minWidth: 0,
      }}
    >
      <Story />
    </div>
  );

  if (theme === "side-by-side") {
    return <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>{frame("light")}{frame("dark")}</div>;
  }
  return frame(root);
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Color theme (semantic tokens: Light / Dark)",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "side-by-side", title: "Side by side", icon: "sidebyside" },
        ],
        dynamicTitle: true,
      },
    },
    // Break-UI stress stories (dev-only): fixture state + container width, persisted in the URL.
    data: {
      description: "Stress test data",
      toolbar: {
        title: "Data",
        icon: "database",
        items: [
          { value: "demo", title: "Demo data" },
          { value: "worst", title: "Worst case" },
          { value: "empty", title: "Empty" },
          { value: "one", title: "One" },
        ],
        dynamicTitle: true,
      },
    },
    frame: { description: "Stress test container width" },
  },
  initialGlobals: { theme: "light", data: "demo", frame: "fill" },
  parameters: {
    layout: "padded",
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: "todo" },
    options: {
      storySort: {
        order: ["Introduction", "Rules", "Foundations", ["Colors", "Typography", "Spacing & Elevation"], "Actions", "Forms", "Overlays", "Layout & Display", "Stress test"],
      },
    },
  },
  tags: ["autodocs"],
};
export default preview;
