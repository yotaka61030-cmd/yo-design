import type { StoryObj } from "@storybook/react-vite";
import { TokenTable } from "../docs/kit";

/** A story that lists the component tokens (live from CSS) for the given prefixes. */
export function tokensStory(prefix: string | string[], exclude?: RegExp): StoryObj {
  return {
    name: "Tokens",
    parameters: {
      controls: { disable: true },
      a11y: { disable: true },
      docs: { description: { story: "Component tokens read live from the stylesheet. Switch the toolbar theme to see resolved Light / Dark values." }, source: { code: null } },
    },
    render: () => <div style={{ width: "100%" }}><TokenTable prefix={prefix} exclude={exclude} /></div>,
  };
}

export const row = { display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" } as const;
export const col = { display: "grid", gap: 16, width: 320, maxWidth: "100%" } as const;
