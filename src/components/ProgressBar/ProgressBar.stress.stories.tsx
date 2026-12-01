import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { ProgressBar } from "..";

const meta = { title: "Stress test/ProgressBar", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Upload queue and usage meters. */
export const Uploads: StoryObj = {
  render: (_, ctx) => (
    <div style={page.stack}>
      {pick(fx.uploads, dataState(ctx)).map((u, i) => (
        <ProgressBar key={i} label={u.name} value={u.value} maxValue={u.max} />
      ))}
      <ProgressBar label="Preparing export…" isIndeterminate />
    </div>
  ),
};
