import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Button, Icon, Tooltip } from "..";

const meta = { title: "Stress test/Tooltip", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

const icons = ["edit", "copy", "trash"] as const;

/** Icon toolbar. Hover or Tab to each button to open its tooltip. */
export const Toolbar: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const tips = pick(fx.tooltips, d);
    return (
      <div style={{ ...page.row, gap: 140, padding: "120px 24px 140px", flexWrap: "wrap" }}>
        {tips.map((t, i) => (
          <Tooltip key={d + i} content={t} delay={0} placement={i === 1 ? "bottom" : "top"}>
            <Button variant="secondary" iconOnly aria-label={t}><Icon name={icons[i % 3]} /></Button>
          </Tooltip>
        ))}
      </div>
    );
  },
};
