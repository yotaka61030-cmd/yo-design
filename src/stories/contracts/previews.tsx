import type { CSSProperties, ReactNode } from "react";
import {
  Avatar, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, Icon, Link,
  ProgressBar, Radio, RadioGroup, Select, SelectItem, Separator, Switch, Tab, TabList, TabPanel, Tabs, TextField, type IconName,
} from "../../components";

/** Live preview used on a Component Contract page. `args` are keyed by the contract's prop names. */
export type PreviewConfig = {
  render: (args: Record<string, unknown>) => ReactNode;
  defaults?: Record<string, unknown>;
  /** Element whose height is checked against a11y.minHitArea. */
  hitSelector?: string;
  /** Rendered as static markup (portals don't fit in a table). Skips the hit-area check. */
  overlay?: boolean;
  stageStyle?: CSSProperties;
};

const b = (v: unknown) => Boolean(v);
const s = (v: unknown) => v as string;

export const previews: Record<string, PreviewConfig> = {
  button: {
    render: (a) => (
      <Button variant={s(a.variant) as "primary"} size={s(a.size) as "md"} isDisabled={b(a.disabled)} isPending={b(a.loading)} iconOnly={b(a.iconOnly)} fullWidth={b(a.fullWidth)} aria-label={a.iconOnly ? "Add" : undefined}>
        {a.iconOnly ? <Icon name="plus" /> : "Button"}
      </Button>
    ),
    hitSelector: ".yo-button",
  },
  link: {
    render: (a) => <p style={{ margin: 0 }}>Read the <Link href="#" variant={s(a.variant) as "inline"} isDisabled={b(a.disabled)}>release notes</Link> first.</p>,
    hitSelector: ".yo-link",
  },
  textfield: {
    render: (a) => (
      <div style={{ width: 280 }}>
        <TextField label="Email" placeholder="you@example.com" description={a.invalid ? undefined : "We'll never share it."} multiline={b(a.multiline)}
          isRequired={b(a.required)} isInvalid={b(a.invalid)} isDisabled={b(a.disabled)} isReadOnly={b(a.readOnly)} errorMessage="Enter a valid email." />
      </div>
    ),
    hitSelector: ".yo-input-wrap",
  },
  checkbox: {
    render: (a) => <Checkbox isSelected={b(a.selected)} isIndeterminate={b(a.indeterminate)} isInvalid={b(a.invalid)} isDisabled={b(a.disabled)}>Email me updates</Checkbox>,
    hitSelector: ".yo-checkbox",
  },
  radiogroup: {
    render: (a) => (
      <RadioGroup label="Plan" defaultValue="pro" orientation={s(a.orientation) as "vertical"} isRequired={b(a.required)} isInvalid={b(a.invalid)} isDisabled={b(a.disabled)} errorMessage="Pick a plan.">
        <Radio value="free">Free</Radio><Radio value="pro">Pro</Radio><Radio value="team">Team</Radio>
      </RadioGroup>
    ),
    hitSelector: ".yo-radio",
  },
  switch: {
    render: (a) => <Switch isSelected={b(a.selected)} isDisabled={b(a.disabled)}>Wi-Fi</Switch>,
    hitSelector: ".yo-switch",
  },
  select: {
    render: (a) => (
      <div style={{ width: 260 }}>
        <Select label="Role" placeholder="Choose a role" isRequired={b(a.required)} isInvalid={b(a.invalid)} isDisabled={b(a.disabled)} errorMessage="Pick a role.">
          <SelectItem id="d">Designer</SelectItem><SelectItem id="e">Engineer</SelectItem>
        </Select>
      </div>
    ),
    hitSelector: ".yo-select__trigger",
  },
  dialog: {
    overlay: true,
    stageStyle: { background: "var(--dialog-scrim)" },
    render: (a) => (
      <div className="yo-dialog-modal" data-size={s(a.size)} style={{ maxWidth: a.size === "sm" ? 400 : a.size === "lg" ? 640 : 480 }}>
        <section className="yo-dialog" role={s(a.role) || "dialog"} aria-label="Preview">
          <div className="yo-dialog__header">
            <h2 className="yo-dialog__title">{a.role === "alertdialog" ? "Delete file?" : "Edit profile"}</h2>
            {a.showCloseButton !== false && <Button variant="ghost" size="sm" iconOnly aria-label="Close" className="yo-dialog__close"><Icon name="close" /></Button>}
          </div>
          <div className="yo-dialog__body"><p>Static preview of the dialog surface. Open the real one from the Dialog stories.</p></div>
          <div className="yo-dialog__footer">
            <Button variant="secondary">Cancel</Button>
            <Button variant={a.role === "alertdialog" ? "danger" : "primary"}>{a.role === "alertdialog" ? "Delete" : "Save"}</Button>
          </div>
        </section>
      </div>
    ),
  },
  tooltip: {
    overlay: true,
    render: () => <div className="yo-tooltip" role="tooltip">Copy link</div>,
  },
  menu: {
    overlay: true,
    render: () => (
      <div className="yo-popover" style={{ minWidth: 220 }}>
        <div className="yo-list" role="menu" aria-label="Preview">
          <div className="yo-list-section-header">File</div>
          <div className="yo-list-item" role="menuitem"><Icon name="edit" /><span className="yo-list-item__label">Edit</span><kbd className="yo-list-item__kbd">⌘E</kbd></div>
          <div className="yo-list-item" role="menuitem" data-hovered><Icon name="copy" /><span className="yo-list-item__label">Duplicate</span><kbd className="yo-list-item__kbd">⌘D</kbd></div>
          <hr className="yo-list-separator" style={{ border: 0 }} />
          <div className="yo-list-item" role="menuitem" data-danger><Icon name="trash" /><span className="yo-list-item__label">Delete</span></div>
        </div>
      </div>
    ),
  },
  tabs: {
    render: (a) => (
      <Tabs orientation={s(a.orientation) as "horizontal"} isDisabled={b(a.disabled)} style={{ width: 320 }}>
        <TabList aria-label="Preview"><Tab id="a">Overview</Tab><Tab id="b">Activity</Tab><Tab id="c">Settings</Tab></TabList>
        <TabPanel id="a">Overview panel</TabPanel><TabPanel id="b">Activity panel</TabPanel><TabPanel id="c">Settings panel</TabPanel>
      </Tabs>
    ),
    hitSelector: ".yo-tab",
  },
  card: {
    render: (a) => (
      <Card flat={b(a.flat)} style={{ width: 280 }}>
        <CardHeader><CardTitle>Website redesign</CardTitle><CardDescription>Updated 2 days ago</CardDescription></CardHeader>
        <CardContent>New home page and pricing.</CardContent>
        <CardFooter><Badge variant="success" dot>On track</Badge></CardFooter>
      </Card>
    ),
  },
  badge: {
    render: (a) => <Badge variant={s(a.variant) as "info"} dot={b(a.dot)}>{s(a.variant) ?? "Badge"}</Badge>,
  },
  progressbar: {
    render: (a) => <div style={{ width: 280 }}><ProgressBar label="Uploading" value={60} showValue={b(a.showValue)} isIndeterminate={b(a.indeterminate)} /></div>,
  },
  avatar: {
    render: (a) => <Avatar name="Ava Chen" size={s(a.size) as "md"} />,
  },
  separator: {
    render: (a) => (a.orientation === "vertical"
      ? <div style={{ display: "flex", gap: 12, alignItems: "center", height: 24 }}><span>Edit</span><Separator orientation="vertical" /><span>Share</span></div>
      : <div style={{ display: "grid", gap: 12, width: 240 }}><span>Account</span><Separator /><span>Billing</span></div>),
  },
  icon: {
    render: (a) => <Icon name={s(a.name) as IconName} size={32} />,
  },
};
