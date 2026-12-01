import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, TextField } from "..";
import { col, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  parameters: { docs: { description: { component: "Single or multi-line text input with label, description and validation. Built on React Aria `TextField`, so the label, description and error are wired up with ARIA automatically." } } },
  decorators: [(Story) => <div style={col}><Story /></div>],
  args: { label: "Email", placeholder: "you@example.com", description: "We'll never share your email." },
  argTypes: {
    label: { control: "text" }, description: { control: "text" }, errorMessage: { control: "text" },
    isDisabled: { control: "boolean" }, isRequired: { control: "boolean" }, isInvalid: { control: "boolean" }, isReadOnly: { control: "boolean" },
    multiline: { control: "boolean" }, rows: { control: { type: "number", min: 2, max: 10 } },
  },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithIcon: Story = { args: { label: "Search", placeholder: "Search projects", description: undefined, startAdornment: <Icon name="search" /> } };
export const Invalid: Story = { args: { label: "Username", defaultValue: "yo", isRequired: true, isInvalid: true, errorMessage: "Must be at least 3 characters.", description: undefined } };
export const Disabled: Story = { args: { isDisabled: true, defaultValue: "locked@example.com" } };
export const Multiline: Story = { args: { label: "Bio", placeholder: "Tell us about yourself", multiline: true, rows: 4, description: "Max 280 characters." } };
export const Tokens = tokensStory("--input-");
