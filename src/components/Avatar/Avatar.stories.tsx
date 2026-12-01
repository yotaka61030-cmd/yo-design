import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "..";
import { row, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Avatar",
  component: Avatar,
  parameters: { docs: { description: { component: "A picture of a person, with their initials as a fallback when there's no image or it fails to load." } } },
  args: { name: "Ava Chen", size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] }, name: { control: "text" }, src: { control: "text" } },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <Avatar {...args} size="sm" />
      <Avatar {...args} size="md" />
      <Avatar {...args} size="lg" />
    </div>
  ),
};
export const Tokens = tokensStory("--avatar-");
