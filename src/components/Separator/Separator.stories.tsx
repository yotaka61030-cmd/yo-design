import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Separator",
  component: Separator,
  parameters: { docs: { description: { component: "A thin line that separates groups of content." } } },
  args: { orientation: "horizontal" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <span>Account</span>
      <Separator {...args} />
      <span>Billing</span>
    </div>
  ),
};
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", height: 24 }}>
      <span>Edit</span><Separator {...args} /><span>Share</span><Separator {...args} /><span>Export</span>
    </div>
  ),
};
export const Tokens = tokensStory("--separator-");
