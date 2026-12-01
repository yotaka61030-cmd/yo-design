import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Checkbox, CheckboxGroup } from "..";

const meta = { title: "Stress test/Checkbox", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Notification settings. */
export const NotificationSettings: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const items = pick(fx.settings, d);
    return (
      <div style={page.stack}>
        <CheckboxGroup
          label={d === "worst" ? "Benachrichtigungseinstellungen für bartholomew.fitzgerald@northwind-industries-holdings.example.com" : "Email me about"}
          description={items[0]?.hint}
          defaultValue={items.slice(0, 2).map((s) => s.id)}
          isInvalid={d === "worst"}
          errorMessage="Wählen Sie mindestens eine Benachrichtigungsart aus, sonst erhalten Sie keine E-Mails von northwind-industries-holdings.example.com"
        >
          {items.map((s) => <Checkbox key={s.id} value={s.id}>{s.label}</Checkbox>)}
        </CheckboxGroup>
        <CheckboxGroup label="Horizontal" orientation="horizontal" defaultValue={[items[0]?.id ?? ""]}>
          {items.map((s) => <Checkbox key={s.id} value={s.id}>{s.label}</Checkbox>)}
        </CheckboxGroup>
        <Checkbox isIndeterminate>{d === "worst" ? "Select all 1,284 members in Northwind Industries Holdings — Platform Infrastructure (EMEA)" : "Select all"}</Checkbox>
      </div>
    );
  },
};
