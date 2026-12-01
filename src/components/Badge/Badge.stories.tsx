import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Icon } from "..";
import { row, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Badge",
  component: Badge,
  parameters: { docs: { description: { component: "A short status label. Always pair color with text so the meaning doesn't rely on color alone." } } },
  args: { children: "Active", variant: "success", dot: false },
  argTypes: { variant: { control: "inline-radio", options: ["success", "warning", "danger", "info"] }, dot: { control: "boolean" }, children: { control: "text" }, icon: { control: false } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      <Badge {...args} variant="success">Success</Badge>
      <Badge {...args} variant="warning">Warning</Badge>
      <Badge {...args} variant="danger">Danger</Badge>
      <Badge {...args} variant="info">Info</Badge>
    </div>
  ),
};
export const WithDot: Story = { ...Variants, args: { dot: true } };
export const WithIcon: Story = { args: { variant: "info", icon: <Icon name="info" />, children: "Beta" } };
export const Tokens = tokensStory("--badge-");
