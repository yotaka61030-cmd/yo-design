import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tab, TabList, TabPanel, Tabs } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Tabs",
  component: Tabs,
  subcomponents: { TabList, Tab, TabPanel },
  parameters: { docs: { description: { component: "Switches between related panels of content. Arrow keys move between tabs. Built on React Aria `Tabs`." } } },
  args: { orientation: "horizontal" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, isDisabled: { control: "boolean" } },
  render: (args) => (
    <Tabs {...args} style={{ width: "100%" }}>
      <TabList aria-label="Project">
        <Tab id="overview">Overview</Tab>
        <Tab id="activity">Activity</Tab>
        <Tab id="settings">Settings</Tab>
      </TabList>
      <TabPanel id="overview">Project summary, owners and key dates.</TabPanel>
      <TabPanel id="activity">Recent comments and changes.</TabPanel>
      <TabPanel id="settings">Visibility, members and integrations.</TabPanel>
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Vertical: Story = { args: { orientation: "vertical" } };
export const DisabledTab: Story = { args: { disabledKeys: ["settings"] } };
export const Tokens = tokensStory("--tabs-");
