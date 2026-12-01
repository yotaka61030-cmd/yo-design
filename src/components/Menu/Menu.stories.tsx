import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, Icon, Menu, MenuItem, MenuSection, MenuSeparator, MenuTrigger } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Overlays/Menu",
  component: Menu,
  subcomponents: { MenuItem, MenuSection, MenuSeparator },
  parameters: { docs: { description: { component: "A list of actions in a popover, opened from a button. Built on React Aria `MenuTrigger`, `Menu` and `Popover`. Arrow keys move, Enter selects, typing jumps to an item." } } },
  decorators: [(Story) => <div style={{ minHeight: 240 }}><Story /></div>],
  args: { placement: "bottom start", onAction: fn() },
  argTypes: { placement: { control: "select", options: ["bottom start", "bottom end", "top start", "top end", "bottom", "top"] } },
  render: (args) => (
    <MenuTrigger>
      <Button variant="secondary" iconOnly aria-label="Actions"><Icon name="more" /></Button>
      <Menu {...args}>
        <MenuItem id="edit" icon={<Icon name="edit" />} shortcut="⌘E">Edit</MenuItem>
        <MenuItem id="duplicate" icon={<Icon name="copy" />} shortcut="⌘D">Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem id="delete" icon={<Icon name="trash" />} isDanger>Delete</MenuItem>
      </Menu>
    </MenuTrigger>
  ),
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithSections: Story = {
  render: (args) => (
    <MenuTrigger>
      <Button variant="outline">View <Icon name="chevron-down" /></Button>
      <Menu {...args}>
        <MenuSection title="Sort by">
          <MenuItem id="name">Name</MenuItem>
          <MenuItem id="date">Date modified</MenuItem>
        </MenuSection>
        <MenuSeparator />
        <MenuSection title="Layout">
          <MenuItem id="grid">Grid</MenuItem>
          <MenuItem id="list" isDisabled>List (coming soon)</MenuItem>
        </MenuSection>
      </Menu>
    </MenuTrigger>
  ),
};
export const Tokens = tokensStory(["--popover-", "--list-item-"]);
