import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio, RadioGroup } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  subcomponents: { Radio },
  parameters: { docs: { description: { component: "Pick exactly one option from a list. Arrow keys move between options." } } },
  args: { label: "Plan", description: "You can change this later.", defaultValue: "pro" },
  argTypes: {
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    isDisabled: { control: "boolean" }, isInvalid: { control: "boolean" }, isRequired: { control: "boolean" }, errorMessage: { control: "text" },
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="free">Free</Radio>
      <Radio value="pro">Pro</Radio>
      <Radio value="team">Team</Radio>
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Horizontal: Story = { args: { orientation: "horizontal" } };
export const Invalid: Story = { args: { defaultValue: undefined, isRequired: true, isInvalid: true, errorMessage: "Choose a plan." } };
export const Disabled: Story = { args: { isDisabled: true } };
export const Tokens = tokensStory("--control-");
