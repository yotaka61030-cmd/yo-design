import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, fmt, page, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Avatar, Badge, Button, Icon } from "..";

const meta = { title: "Stress test/Avatar", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

const plural = new Intl.PluralRules("en-US");

/** Team members page: Avatar + name/email/role + status Badge + row action. */
export const TeamMembers: StoryObj = {
  render: (_, ctx) => {
    const d = dataState(ctx);
    const list = pick(fx.members, d);
    const count = pick(fx.memberCount, d);
    return (
      <section style={page.stack}>
        <header>
          <h2 style={page.h}>Team members</h2>
          <p style={page.muted}>{fmt.format(count)} {plural.select(count) === "one" ? "member" : "members"}</p>
        </header>
        <ul style={page.list}>
          {list.map((m, i) => (
            <li key={i} style={{ ...page.row, ...page.divider, padding: "12px 0", flexWrap: "wrap", alignItems: "flex-start" }}>
              <Avatar name={m.name} src={m.avatar} aria-label={m.email} />
              <div style={{ flex: "1 1 10em", minWidth: 0, overflowWrap: "anywhere" }}>
                <div style={{ font: "var(--type-label-default)" }}>{m.name || m.email}</div>
                <div style={page.muted}>{m.email}</div>
                {m.role && <div style={page.muted}>{m.role}</div>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginInlineStart: "auto", maxWidth: "100%" }}>
                <Badge variant={m.status.variant} dot>{m.status.label}</Badge>
                <Button variant="ghost" size="sm" iconOnly aria-label={`Actions for ${m.name || m.email}`}><Icon name="more" /></Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  },
};

/** Initials only, at every size — the fallback is what most users see. */
export const Initials: StoryObj = {
  render: (_, ctx) => (
    <div style={{ ...page.row, flexWrap: "wrap" }}>
      {pick(fx.members, dataState(ctx)).flatMap((m, i) =>
        (["sm", "md", "lg"] as const).map((s) => <Avatar key={i + s} name={m.name} size={s} title={m.name || "(no name)"} />),
      )}
    </div>
  ),
};
