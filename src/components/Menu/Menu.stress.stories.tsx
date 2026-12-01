import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Button, Icon, Menu, MenuItem, MenuSection, MenuSeparator, MenuTrigger } from "..";

const meta = { title: "Stress test/Menu", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Workspace switcher, open on load (re-opens when the toggle changes). */
export const WorkspaceSwitcher: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const items = pick(fx.workspaces, d);
    const normal = items.filter((o) => !o.danger);
    const danger = items.filter((o) => o.danger);
    return (
      <div style={{ minHeight: 420 }}>
        <MenuTrigger key={d} defaultOpen>
          <Button variant="outline">{normal[0]?.label ?? "Workspace"} <Icon name="chevron-down" /></Button>
          <Menu aria-label="Workspaces">
            <MenuSection title={d === "worst" ? "Arbeitsbereiche, in denen Sie Mitglied sind (1.284)" : "Workspaces"}>
              {normal.map((o) => <MenuItem key={o.id} id={o.id} icon={<Icon name="copy" />} shortcut={o.shortcut}>{o.label}</MenuItem>)}
            </MenuSection>
            {danger.length > 0 && <MenuSeparator />}
            {danger.map((o) => <MenuItem key={o.id} id={o.id} icon={<Icon name="trash" />} isDanger>{o.label}</MenuItem>)}
          </Menu>
        </MenuTrigger>
      </div>
    );
  },
};
