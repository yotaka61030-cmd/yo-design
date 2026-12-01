import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Icon, Tooltip } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  parameters: { docs: { description: { component: "A short label shown on hover or keyboard focus. The trigger must be focusable (e.g. a Button). Don't put interactive content inside a tooltip." } } },
  decorators: [(Story) => <div style={{ padding: "48px 0", display: "flex", justifyContent: "center" }}><Story /></div>],
  args: { content: "Copy link", placement: "top", delay: 600, children: <Button variant="secondary" iconOnly aria-label="Copy link"><Icon name="copy" /></Button> },
  argTypes: {
    content: { control: "text" },
    placement: { control: "select", options: ["top", "bottom", "start", "end", "left", "right"] },
    delay: { control: { type: "number", min: 0, step: 100 } },
    offset: { control: { type: "number", min: 0 } },
    isDisabled: { control: "boolean" },
    children: { control: false },
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Placements: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {(["top", "bottom", "start", "end"] as const).map((p) => (
        <Tooltip key={p} content={`Placement: ${p}`} placement={p} delay={0}>
          <Button variant="outline">{p}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
export const Tokens = tokensStory("--tooltip-");
