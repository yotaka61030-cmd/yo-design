import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Button, Dialog } from "..";

const meta = { title: "Stress test/Dialog", decorators: [withStress], parameters: { ...stressParameters, layout: "fullscreen" }, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Delete confirmation, always open. */
export const DeleteConfirm: StoryObj = {
  render: (_, ctx) => {
    const c = pick(fx.deletion, dataState(ctx));
    return (
      <div style={{ minHeight: "100vh" }}>
        <Dialog
          isOpen
          title={c.title}
          footer={<><Button variant="secondary">{c.cancel}</Button><Button variant="danger">{c.confirm}</Button></>}
        >
          {c.body && <p>{c.body}</p>}
        </Dialog>
      </div>
    );
  },
};
