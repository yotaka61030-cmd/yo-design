import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Actions/Link",
  component: Link,
  parameters: { docs: { description: { component: "Navigates to another page or section. Built on React Aria `Link`." } } },
  args: { children: "Read the guidelines", href: "#", variant: "inline" },
  argTypes: { variant: { control: "inline-radio", options: ["inline", "standalone"] }, isDisabled: { control: "boolean" } },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const InText: Story = {
  render: (args) => <p style={{ margin: 0 }}>Before you publish, <Link {...args}>read the guidelines</Link> for naming and tone.</p>,
};
export const Standalone: Story = { args: { variant: "standalone", children: "View all projects →" } };
export const Disabled: Story = { args: { isDisabled: true } };
export const Tokens = tokensStory("--link-");
