import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Key } from "react-aria-components";
import { Select, SelectItem } from "..";
import { col, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Forms/Select",
  component: Select,
  subcomponents: { SelectItem },
  parameters: { docs: { description: { component: "Choose one option from a collapsible list. Built on React Aria `Select` + `ListBox`, with type-ahead and full keyboard support." } } },
  decorators: [(Story) => <div style={{ ...col, minHeight: 260 }}><Story /></div>],
  args: { label: "Role", placeholder: "Choose a role", children: null },
  argTypes: { label: { control: "text" }, description: { control: "text" }, errorMessage: { control: "text" }, isDisabled: { control: "boolean" }, isInvalid: { control: "boolean" }, isRequired: { control: "boolean" } },
  render: ({ children: _children, ...args }) => (
    <Select {...args}>
      <SelectItem id="designer">Designer</SelectItem>
      <SelectItem id="engineer">Engineer</SelectItem>
      <SelectItem id="pm">Product manager</SelectItem>
    </Select>
  ),
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Invalid: Story = { args: { label: "Team", isRequired: true, isInvalid: true, errorMessage: "Pick a team." } };
export const Disabled: Story = { args: { isDisabled: true } };

const countries = [{ id: "th", name: "Thailand" }, { id: "jp", name: "Japan" }, { id: "sg", name: "Singapore" }, { id: "us", name: "United States" }];
export const Controlled: Story = {
  render: () => {
    const [country, setCountry] = useState<Key | null>("th");
    return (
      <Select label="Country" items={countries} selectedKey={country} onSelectionChange={setCountry} description={`Selected: ${country ?? "none"}`}>
        {(item) => <SelectItem>{item.name}</SelectItem>}
      </Select>
    );
  },
};
export const Tokens = tokensStory(["--input-border", "--popover-", "--list-item-"]);
