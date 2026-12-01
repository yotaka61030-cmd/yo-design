import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Radio, RadioGroup } from "..";

const meta = { title: "Stress test/RadioGroup", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Plan picker. */
export const PlanPicker: StoryObj = {
  render: (_, ctx) => {
    const items = pick(fx.plans, dataState(ctx));
    return (
      <div style={page.stack}>
        <RadioGroup label="Plan" defaultValue={items[1]?.id ?? items[0]?.id} description="Billed to first.last+billing-notifications@example.com">
          {items.map((p) => <Radio key={p.id} value={p.id}>{p.label}</Radio>)}
        </RadioGroup>
        <RadioGroup label="Horizontal" orientation="horizontal" defaultValue={items[0]?.id}>
          {items.map((p) => <Radio key={p.id} value={p.id}>{p.label}</Radio>)}
        </RadioGroup>
      </div>
    );
  },
};
