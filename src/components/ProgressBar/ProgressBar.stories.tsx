import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar } from "..";
import { col, tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/ProgressBar",
  component: ProgressBar,
  parameters: { docs: { description: { component: "Shows the progress of a task. Leave out `value` (or set `isIndeterminate`) when the duration is unknown." } } },
  decorators: [(Story) => <div style={col}><Story /></div>],
  args: { label: "Uploading", value: 60, showValue: true },
  argTypes: { value: { control: { type: "range", min: 0, max: 100 } }, label: { control: "text" }, showValue: { control: "boolean" }, isIndeterminate: { control: "boolean" } },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Indeterminate: Story = { args: { label: "Loading", isIndeterminate: true, value: undefined } };
export const Tokens = tokensStory("--progress-");
