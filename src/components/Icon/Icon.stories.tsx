import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, iconNames } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Icon",
  component: Icon,
  parameters: { docs: { description: { component: "Inline SVG icons in the Solar Linear style. Decorative by default (`aria-hidden`); pass `label` when the icon carries meaning on its own." } } },
  args: { name: "search", size: 24 },
  argTypes: { name: { control: "select", options: iconNames }, size: { control: { type: "number", min: 12, max: 64 } }, label: { control: "text" } },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Gallery: Story = {
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 12, width: "100%" }}>
      {iconNames.map((n) => (
        <div key={n} style={{ display: "grid", justifyItems: "center", gap: 8, padding: 12, border: "1px solid var(--color-border-default)", borderRadius: 8 }}>
          <Icon {...args} name={n} />
          <code style={{ fontSize: 12 }}>{n}</code>
        </div>
      ))}
    </div>
  ),
};
export const Tokens = tokensStory("--icon-");
