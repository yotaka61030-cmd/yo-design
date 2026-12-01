import { useEffect, useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
  iconNames,
  ProgressBar,
  Separator,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "../../components";
import { A11yList, DocPage, Example, KeyboardTable, PropsTable, Section, TokenTable } from "../kit";

export function TabsPage() {
  return (
    <DocPage title="Tabs" description="Switches between related panels in the same place. Built on React Aria Tabs." aria={["Tabs"]}>
      <Section title="Basic">
        <Example
          code={`<Tabs>
  <TabList aria-label="Project">
    <Tab id="overview">Overview</Tab>
    <Tab id="activity">Activity</Tab>
    <Tab id="settings">Settings</Tab>
  </TabList>
  <TabPanel id="overview">Project summary…</TabPanel>
  <TabPanel id="activity">Recent changes…</TabPanel>
  <TabPanel id="settings">Project settings…</TabPanel>
</Tabs>`}
        >
          <Tabs style={{ width: "100%" }}>
            <TabList aria-label="Project">
              <Tab id="overview">Overview</Tab>
              <Tab id="activity">Activity</Tab>
              <Tab id="settings">Settings</Tab>
              <Tab id="archived" isDisabled>Archived</Tab>
            </TabList>
            <TabPanel id="overview"><p className="doc-text">A summary of the project: owners, status and key dates.</p></TabPanel>
            <TabPanel id="activity"><p className="doc-text">Recent comments, uploads and edits.</p></TabPanel>
            <TabPanel id="settings"><p className="doc-text">Name, visibility and permissions.</p></TabPanel>
          </Tabs>
        </Example>
      </Section>
      <Section title="Vertical">
        <Example code={`<Tabs orientation="vertical">…</Tabs>`}>
          <Tabs orientation="vertical" style={{ width: "100%" }}>
            <TabList aria-label="Settings">
              <Tab id="profile">Profile</Tab>
              <Tab id="account">Account</Tab>
              <Tab id="billing">Billing</Tab>
            </TabList>
            <TabPanel id="profile"><p className="doc-text">Your name, photo and bio.</p></TabPanel>
            <TabPanel id="account"><p className="doc-text">Email, password and sign-in methods.</p></TabPanel>
            <TabPanel id="billing"><p className="doc-text">Plan, invoices and payment method.</p></TabPanel>
          </Tabs>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["selectedKey / defaultSelectedKey", "Key", "first tab", "Controlled / uncontrolled selected tab."],
            ["onSelectionChange", "(key: Key) => void", "—", "Called when the tab changes."],
            ["orientation", `"horizontal" | "vertical"`, `"horizontal"`, "Layout and arrow-key direction."],
            ["keyboardActivation", `"automatic" | "manual"`, `"automatic"`, "Manual = arrow keys move focus, Enter selects."],
            ["disabledKeys", "Iterable<Key>", "—", "Tabs that can't be selected (or isDisabled on a Tab)."],
          ]}
          note="Tab and TabPanel are matched by id. TabList needs an aria-label."
        />
      </Section>
      <Section title="Accessibility">
        <KeyboardTable rows={[["Arrow Left / Arrow Right", "Moves between tabs (Up/Down when vertical)."], ["Home / End", "Jumps to the first / last tab."], ["Tab", "Moves focus into the active panel."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--tabs-" /></Section>
    </DocPage>
  );
}

export function CardPage() {
  return (
    <DocPage
      title="Card"
      description="Groups related content and actions. A styled container with no behaviour of its own, so it isn't a React Aria component."
    >
      <Section title="Composition">
        <Example
          code={`<Card>
  <CardHeader>
    <CardTitle>Mobile app redesign</CardTitle>
    <CardDescription>Updated 2 hours ago</CardDescription>
  </CardHeader>
  <CardContent>New onboarding flow and navigation for iOS and Android.</CardContent>
  <CardFooter>
    <Badge variant="success" dot>On track</Badge>
    <Button size="sm" variant="secondary">Open</Button>
  </CardFooter>
</Card>`}
        >
          <div className="doc-card-grid">
            <Card>
              <CardHeader>
                <CardTitle>Mobile app redesign</CardTitle>
                <CardDescription>Updated 2 hours ago</CardDescription>
              </CardHeader>
              <CardContent>New onboarding flow and navigation for iOS and Android.</CardContent>
              <CardFooter style={{ justifyContent: "space-between" }}>
                <Badge variant="success" dot>On track</Badge>
                <Button size="sm" variant="secondary">Open</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Design tokens v2</CardTitle>
                <CardDescription>Updated yesterday</CardDescription>
              </CardHeader>
              <CardContent>Migrate primitives and add component variables for new controls.</CardContent>
              <CardFooter style={{ justifyContent: "space-between" }}>
                <Badge variant="warning" dot>At risk</Badge>
                <Button size="sm" variant="secondary">Open</Button>
              </CardFooter>
            </Card>
          </div>
        </Example>
      </Section>
      <Section title="Flat & semantic element">
        <Example code={`<Card as="article" flat>…</Card>`}>
          <Card as="article" flat style={{ maxWidth: 360 }}>
            <CardHeader>
              <CardTitle>Flat card</CardTitle>
              <CardDescription>Border only, no shadow. Good inside other surfaces.</CardDescription>
            </CardHeader>
          </Card>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["as", `"div" | "article" | "section" | "li"`, `"div"`, "Element to render."],
            ["flat", "boolean", "false", "Remove the shadow."],
            ["CardTitle level", "2 | 3 | 4 | 5 | 6", "3", "Heading level, to keep the page outline correct."],
          ]}
          note="All parts also accept normal HTML attributes."
        />
      </Section>
      <Section title="Accessibility">
        <A11yList
          items={[
            "Pick the CardTitle level that fits the page's heading order.",
            "If the whole card should be clickable, put a Link in the title and keep other actions as separate buttons.",
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--card-" /></Section>
    </DocPage>
  );
}

export function BadgePage() {
  return (
    <DocPage title="Badge" description="A small status label. Static, so it isn't a React Aria component.">
      <Section title="Variants">
        <Example code={`<Badge variant="success">Success</Badge>\n<Badge variant="warning">Warning</Badge>\n<Badge variant="danger">Danger</Badge>\n<Badge variant="info">Info</Badge>`}>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
        </Example>
      </Section>
      <Section title="Dot & icon">
        <Example code={`<Badge variant="success" dot>Active</Badge>\n<Badge variant="info" icon={<Icon name="info" />}>Beta</Badge>`}>
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="danger" dot>Offline</Badge>
          <Badge variant="info" icon={<Icon name="info" />}>Beta</Badge>
          <Badge variant="warning" icon={<Icon name="check" />}>Pending review</Badge>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["variant", `"success" | "warning" | "danger" | "info"`, `"info"`, "Status colour."],
            ["dot", "boolean", "false", "Leading status dot."],
            ["icon", "ReactNode", "—", "Leading icon."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <A11yList items={["The text must say the status — colour alone isn't enough.", "For live status changes, wrap in an element with role=status."]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--badge-" /></Section>
    </DocPage>
  );
}

export function ProgressBarPage() {
  const [value, setValue] = useState(30);
  useEffect(() => {
    const t = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 10)), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <DocPage title="ProgressBar" description="Shows progress of a task. Built on React Aria ProgressBar, which sets the progressbar role and value attributes." aria={["ProgressBar"]}>
      <Section title="Determinate">
        <Example code={`<ProgressBar label="Uploading" value={value} />`}>
          <div className="doc-form-col"><ProgressBar label="Uploading" value={value} /></div>
        </Example>
      </Section>
      <Section title="Indeterminate">
        <Example code={`<ProgressBar label="Loading…" isIndeterminate />`}>
          <div className="doc-form-col"><ProgressBar label="Loading…" isIndeterminate /></div>
        </Example>
      </Section>
      <Section title="Custom format">
        <Example code={`<ProgressBar label="Storage" value={7.2} maxValue={10}\n  valueLabel="7.2 of 10 GB" />`}>
          <div className="doc-form-col"><ProgressBar label="Storage" value={7.2} maxValue={10} valueLabel="7.2 of 10 GB" /></div>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["label", "ReactNode", "—", "Visible label (or pass aria-label)."],
            ["value", "number", "0", "Current value."],
            ["minValue / maxValue", "number", "0 / 100", "Range."],
            ["isIndeterminate", "boolean", "false", "Unknown progress."],
            ["showValue", "boolean", "true", "Show the formatted value."],
            ["valueLabel", "ReactNode", "—", "Custom value text."],
            ["formatOptions", "Intl.NumberFormatOptions", `{ style: "percent" }`, "Number formatting."],
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--progress-" /></Section>
    </DocPage>
  );
}

export function AvatarPage() {
  return (
    <DocPage title="Avatar" description="Shows a person's photo, falling back to their initials.">
      <Section title="Sizes & fallback">
        <Example code={`<Avatar name="Ava Chen" size="sm" />\n<Avatar name="Ava Chen" />\n<Avatar name="Ava Chen" size="lg" />\n<Avatar name="Broken Image" src="/missing.png" />`}>
          <Avatar name="Ava Chen" size="sm" />
          <Avatar name="Ava Chen" />
          <Avatar name="Ava Chen" size="lg" />
          <Avatar name="Broken Image" src="/missing.png" />
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["name", "string", "—", "Used for initials and the accessible label."],
            ["src", "string", "—", "Image URL. Falls back to initials if it fails."],
            ["size", `"sm" | "md" | "lg"`, `"md"`, "32 / 40 / 56px."],
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--avatar-" /></Section>
    </DocPage>
  );
}

export function SeparatorPage() {
  return (
    <DocPage title="Separator" description="Divides content visually and for assistive tech. Built on React Aria Separator." aria={["Separator"]}>
      <Section title="Horizontal & vertical">
        <Example code={`<Separator />\n<Separator orientation="vertical" />`}>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            <span>Account</span>
            <Separator />
            <div style={{ display: "flex", alignItems: "center", gap: 12, height: 24 }}>
              <span>Profile</span>
              <Separator orientation="vertical" />
              <span>Security</span>
              <Separator orientation="vertical" />
              <span>Billing</span>
            </div>
          </div>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable rows={[["orientation", `"horizontal" | "vertical"`, `"horizontal"`, "Direction of the line."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--separator-" /></Section>
    </DocPage>
  );
}

export function IconPage() {
  return (
    <DocPage
      title="Icon"
      description="A small inline icon set drawn in the Solar Linear style named in your icon tokens (1.5px stroke, rounded). Icons inherit the text colour and size to --icon-size."
    >
      <Section title="Available icons">
        <div className="doc-icon-grid">
          {iconNames.map((n) => (
            <div key={n} className="doc-icon-cell">
              <Icon name={n} size={24} />
              <code>{n}</code>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Usage">
        <Example code={`<Icon name="search" />            {/* decorative */}\n<Icon name="info" label="Info" /> {/* meaningful */}\n<Icon name="check" size={32} />`}>
          <Icon name="search" />
          <Icon name="info" label="Info" />
          <Icon name="check" size={32} />
          <span style={{ color: "var(--color-status-success-foreground)" }}><Icon name="check" size={24} /></span>
        </Example>
        <p className="doc-note">
          To use the full Solar set, install an icon package (e.g. <code>@iconify/react</code> with the Solar collection) and keep the same sizing tokens.
        </p>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["name", "IconName", "—", "Which icon."],
            ["size", "number | string", "var(--icon-size)", "Width and height."],
            ["label", "string", "—", "Accessible name. Without it the icon is hidden from screen readers."],
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--icon-" /></Section>
      <Separator />
      <p className="doc-muted" style={{ marginTop: 16 }}>Need another icon? Add its path to <code>src/components/Icon/Icon.tsx</code>.</p>
      <Button variant="ghost" size="sm" onPress={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</Button>
    </DocPage>
  );
}
