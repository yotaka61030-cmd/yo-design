import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Switch } from "..";

const meta = { title: "Stress test/Switch", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Settings rows: label on the left, switch on the right, plus inline switches. */
export const SettingsRows: StoryObj = {
  render: (_, ctx) => {
    const items = pick(fx.settings, dataState(ctx));
    return (
      <div style={page.stack}>
        <ul style={page.list}>
          {items.map((s) => (
            <li key={s.id} style={{ ...page.row, ...page.divider, padding: "10px 0", justifyContent: "space-between" }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div>{s.label}</div>
                {s.hint && <div style={page.muted}>{s.hint}</div>}
              </div>
              <Switch aria-label={s.label} defaultSelected />
            </li>
          ))}
        </ul>
        {items.map((s) => <Switch key={s.id}>{s.label}</Switch>)}
      </div>
    );
  },
};
