import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, CheckboxGroup } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  subcomponents: { CheckboxGroup },
  parameters: { docs: { description: { component: "Lets people turn an option on or off, or pick several options from a group. Supports an indeterminate state." } } },
  args: { children: "Subscribe to updates" },
  argTypes: { isSelected: { control: "boolean" }, isIndeterminate: { control: "boolean" }, isDisabled: { control: "boolean" }, isInvalid: { control: "boolean" } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox>Unchecked</Checkbox>
      <Checkbox defaultSelected>Checked</Checkbox>
      <Checkbox isIndeterminate>Indeterminate</Checkbox>
      <Checkbox isDisabled>Disabled</Checkbox>
      <Checkbox isDisabled defaultSelected>Disabled checked</Checkbox>
      <Checkbox isInvalid>Invalid</Checkbox>
    </div>
  ),
};
export const Group: Story = {
  render: () => (
    <CheckboxGroup label="Notifications" description="Choose how we contact you." defaultValue={["email"]}>
      <Checkbox value="email">Email</Checkbox>
      <Checkbox value="sms">SMS</Checkbox>
      <Checkbox value="push">Push notification</Checkbox>
    </CheckboxGroup>
  ),
};
export const HorizontalGroup: Story = {
  render: () => (
    <CheckboxGroup label="Platforms" orientation="horizontal" isRequired isInvalid errorMessage="Pick at least one platform.">
      <Checkbox value="ios">iOS</Checkbox>
      <Checkbox value="android">Android</Checkbox>
      <Checkbox value="web">Web</Checkbox>
    </CheckboxGroup>
  ),
};
export const Tokens = tokensStory(["--control-", "--checkbox-"]);
