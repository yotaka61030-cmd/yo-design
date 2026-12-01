import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, fmt, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Icon, TextField } from "..";

const meta = { title: "Stress test/TextField", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Profile form. */
export const ProfileForm: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const p = pick(fx.profile, d);
    return (
      <form key={d} style={page.stack} onSubmit={(e) => e.preventDefault()}>
        <TextField label={d === "worst" ? "Vollständiger Name, wie er auf Rechnungen erscheinen soll" : "Full name"} isRequired defaultValue={p.name} />
        <TextField label="Email" type="email" defaultValue={p.email} startAdornment={<Icon name="search" />} description={p.description} isInvalid={!!p.error} errorMessage={p.error} />
        <TextField label="Bio" multiline defaultValue={p.bio} description={`${fmt.format(p.bio.length)} characters`} />
      </form>
    );
  },
};
