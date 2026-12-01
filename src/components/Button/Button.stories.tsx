import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, Icon } from "..";
import { row, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Actions/Button",
  component: Button,
  parameters: { docs: { description: { component: "Triggers an action. Built on React Aria `Button`, so it handles press events across mouse, touch and keyboard, and exposes `data-hovered`, `data-pressed`, `data-focus-visible` and `data-disabled` for styling." } } },
  args: { children: "Button", variant: "primary", size: "md", onPress: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    isDisabled: { control: "boolean" },
    isPending: { control: "boolean" },
    iconOnly: { control: "boolean" },
    fullWidth: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
};

export const WithIcon: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args}><Icon name="plus" />New project</Button>
      <Button {...args} variant="secondary"><Icon name="copy" />Duplicate</Button>
      <Button {...args} variant="ghost" iconOnly aria-label="More actions"><Icon name="more" /></Button>
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} isDisabled>Disabled</Button>
      <Button {...args} isPending>Saving</Button>
    </div>
  ),
};

export const FullWidth: Story = { args: { fullWidth: true, children: "Continue" } };

export const Tokens = tokensStory("--button-");
