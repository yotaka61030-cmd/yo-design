import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, fmt, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Tab, TabList, TabPanel, Tabs } from "..";

const meta = { title: "Stress test/Tabs", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

const label = (t: fx.TabDef) => (t.count == null ? t.label : `${t.label} (${fmt.format(t.count)})`);

/** Project page tabs, horizontal and vertical. */
export const ProjectTabs: StoryObj = {
  render: (_, ctx) => {
    const items = pick(fx.tabs, dataState(ctx));
    return (
      <div style={page.stack}>
        <Tabs defaultSelectedKey={items[items.length - 1]?.id}>
          <TabList aria-label="Project">{items.map((t) => <Tab key={t.id} id={t.id}>{label(t)}</Tab>)}</TabList>
          {items.map((t) => <TabPanel key={t.id} id={t.id}>Panel: {t.label}</TabPanel>)}
        </Tabs>
        <Tabs orientation="vertical">
          <TabList aria-label="Settings">{items.map((t) => <Tab key={t.id} id={t.id}>{label(t)}</Tab>)}</TabList>
          {items.map((t) => <TabPanel key={t.id} id={t.id}>Panel: {t.label}</TabPanel>)}
        </Tabs>
      </div>
    );
  },
};
