import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Button, Icon } from "..";

const meta = { title: "Stress test/Button", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Form footer, toolbar and a full-width CTA, with labels that come from translation. */
export const ActionBar: StoryObj = {
  render: (_, ctx) => {
    const a = pick(fx.actions, dataState(ctx));
    return (
      <div style={page.stack}>
        <div style={{ ...page.row, justifyContent: "flex-end", flexWrap: "wrap" }}>
          <Button variant="secondary">{a.secondary}</Button>
          <Button>{a.primary}</Button>
        </div>
        <div style={page.row}>
          <Button variant="outline" size="sm"><Icon name="edit" />{a.secondary}</Button>
          <Button variant="danger" size="sm"><Icon name="trash" />{a.danger}</Button>
          <Button variant="ghost" size="sm" iconOnly aria-label="More"><Icon name="more" /></Button>
        </div>
        <Button fullWidth size="lg">{a.cta}</Button>
        <Button fullWidth isPending>{a.primary}</Button>
      </div>
    );
  },
};
