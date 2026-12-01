import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Link } from "..";

const meta = { title: "Stress test/Link", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Inline links in a paragraph, and a standalone link list. */
export const InlineAndStandalone: StoryObj = {
  render: (_, ctx) => {
    const items = pick(fx.links, dataState(ctx));
    return (
      <div style={page.stack}>
        <p style={{ margin: 0 }}>
          Shared from {items.map((l, i) => <span key={i}><Link href={l.href}>{l.text}</Link>{i < items.length - 1 ? ", " : ""}</span>)} — open it to see comments.
        </p>
        <nav style={{ ...page.row, flexWrap: "wrap" }}>
          {items.map((l, i) => <Link key={i} variant="standalone" href={l.href}>{l.text}</Link>)}
        </nav>
      </div>
    );
  },
};
