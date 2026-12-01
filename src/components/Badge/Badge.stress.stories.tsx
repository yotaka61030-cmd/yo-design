import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Badge } from "..";

const meta = { title: "Stress test/Badge", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Project status list: title on the left, status badge on the right. */
export const StatusColumn: StoryObj = {
  render: (_, ctx) => (
    <ul style={page.list}>
      {pick(fx.projects, dataState(ctx)).map((p, i) => (
        <li key={i} style={{ ...page.row, ...page.divider, padding: "10px 0", justifyContent: "space-between" }}>
          <span style={{ minWidth: 0, flex: 1 }}>{p.title}</span>
          <Badge variant={p.status.variant} dot>{p.status.label}</Badge>
        </li>
      ))}
      {pick(fx.members, dataState(ctx)).map((m, i) => (
        <li key={"m" + i} style={{ ...page.row, ...page.divider, padding: "10px 0", justifyContent: "space-between" }}>
          <span style={{ minWidth: 0, flex: 1 }}>{m.name || m.email}</span>
          <Badge variant={m.status.variant}>{m.status.label}</Badge>
        </li>
      ))}
    </ul>
  ),
};
