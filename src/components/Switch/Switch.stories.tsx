import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  parameters: { docs: { description: { component: "Turns a setting on or off immediately. Use a Checkbox instead when the change needs a Save step." } } },
  args: { children: "Wi-Fi" },
  argTypes: { isSelected: { control: "boolean" }, isDisabled: { control: "boolean" } },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Switch>Off</Switch>
      <Switch defaultSelected>On</Switch>
      <Switch isDisabled>Disabled</Switch>
      <Switch isDisabled defaultSelected>Disabled on</Switch>
    </div>
  ),
};
export const Tokens = tokensStory(["--switch-", "--control-checked", "--control-disabled"]);
