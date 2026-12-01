import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Select, SelectItem } from "..";

const meta = { title: "Stress test/Select", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Assign-to form: one closed select with the longest value chosen, one open listbox. */
export const AssignForm: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const items = pick(fx.workspaces, d);
    const people = pick(fx.members, d).map((m, i) => ({ id: String(i), label: m.name || m.email }));
    return (
      <div style={{ ...page.stack, minHeight: 480 }}>
        <Select label="Assignee" defaultSelectedKey={people[0]?.id} items={people} placeholder="Choose a person" description={d === "worst" ? "Only people in Northwind Industries Holdings — Platform Infrastructure (EMEA) can be assigned" : undefined}>
          {(p) => <SelectItem id={p.id}>{p.label}</SelectItem>}
        </Select>
        <Select key={d} label="Workspace" isRequired defaultOpen items={items} placeholder="Choose a workspace">
          {(o) => <SelectItem id={o.id}>{o.label}</SelectItem>}
        </Select>
      </div>
    );
  },
};
