import { useState } from "react";
import { Button, Icon, Link } from "../../components";
import { A11yList, DocPage, DoDont, Example, KeyboardTable, PropsTable, Section, TokenTable } from "../kit";

export function ButtonPage() {
  const [pending, setPending] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <DocPage
      title="Button"
      description="Triggers an action. Built on React Aria Button, so press works the same for mouse, touch and keyboard, and focus rings only show for keyboard users."
      aria={["Button"]}
    >
      <Section title="Variants">
        <Example
          code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>`}
        >
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
        </Example>
        <p className="doc-note">
          <code>primary</code> and <code>secondary</code> use the Figma button tokens. <code>outline</code>, <code>ghost</code> and{" "}
          <code>danger</code> are extended tokens built from semantic colors.
        </p>
      </Section>

      <Section title="Sizes">
        <Example code={`<Button size="sm">Small</Button>\n<Button size="md">Medium</Button>\n<Button size="lg">Large</Button>`}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Example>
      </Section>

      <Section title="With icons">
        <Example
          code={`<Button><Icon name="plus" /> New project</Button>
<Button variant="secondary">Edit <Icon name="edit" /></Button>
<Button variant="ghost" iconOnly aria-label="More options">
  <Icon name="more" />
</Button>`}
        >
          <Button><Icon name="plus" /> New project</Button>
          <Button variant="secondary">Edit <Icon name="edit" /></Button>
          <Button variant="ghost" iconOnly aria-label="More options"><Icon name="more" /></Button>
          <Button variant="outline" iconOnly aria-label="Delete"><Icon name="trash" /></Button>
        </Example>
      </Section>

      <Section title="States">
        <Example
          code={`const [pending, setPending] = useState(false);

<Button
  isPending={pending}
  onPress={() => {
    setPending(true);
    setTimeout(() => setPending(false), 2000);
  }}
>
  Save changes
</Button>
<Button isDisabled>Disabled</Button>`}
        >
          <Button
            isPending={pending}
            onPress={() => {
              setPending(true);
              setTimeout(() => setPending(false), 2000);
            }}
          >
            Save changes
          </Button>
          <Button isDisabled>Disabled</Button>
          <Button variant="secondary" isDisabled>Disabled</Button>
        </Example>
        <p className="doc-note">
          <code>isPending</code> keeps the button focusable, blocks presses and announces progress to screen readers. Use it instead of{" "}
          <code>isDisabled</code> while saving.
        </p>
      </Section>

      <Section title="Handling presses">
        <Example code={`const [count, setCount] = useState(0);\n\n<Button onPress={() => setCount((c) => c + 1)}>\n  Pressed {count} times\n</Button>`}>
          <Button onPress={() => setCount((c) => c + 1)}>Pressed {count} times</Button>
        </Example>
        <p className="doc-note">Use <code>onPress</code> rather than <code>onClick</code>; it handles touch, keyboard and pointer cancellation consistently.</p>
      </Section>

      <Section title="Full width">
        <Example code={`<Button fullWidth>Continue</Button>`}>
          <div style={{ width: "100%", maxWidth: 360 }}><Button fullWidth>Continue</Button></div>
        </Example>
      </Section>

      <Section title="Props" intro="Also accepts every React Aria Button prop (type, form, autoFocus, onPressStart, etc.).">
        <PropsTable
          rows={[
            ["variant", `"primary" | "secondary" | "outline" | "ghost" | "danger"`, `"primary"`, "Visual style."],
            ["size", `"sm" | "md" | "lg"`, `"md"`, "Padding from button/{sm,md,lg} tokens."],
            ["iconOnly", "boolean", "false", "Square padding for a single icon. Needs aria-label."],
            ["fullWidth", "boolean", "false", "Stretch to the container width."],
            ["isPending", "boolean", "false", "Show a spinner and block presses while staying focusable."],
            ["isDisabled", "boolean", "false", "Disable the button."],
            ["onPress", "(e: PressEvent) => void", "—", "Called when the button is pressed."],
            ["type", `"button" | "submit" | "reset"`, `"button"`, "Native button type for forms."],
            ["className", "string | (renderProps) => string", "—", "Extra classes. Receives isHovered, isPressed, isFocusVisible…"],
          ]}
        />
      </Section>

      <Section title="Accessibility">
        <A11yList
          items={[
            "Renders a native <button>, so it works with forms and assistive tech out of the box.",
            "Icon-only buttons must have aria-label (or wrap them in a Tooltip with the same text).",
            "Focus ring uses --button-focus-ring and only appears for keyboard focus.",
            "Primary button text (neutral-950 on brand-500) meets WCAG AA contrast.",
          ]}
        />
        <KeyboardTable rows={[["Space / Enter", "Activates the button."], ["Tab", "Moves focus to the next focusable element."]]} />
      </Section>

      <Section title="Guidelines">
        <DoDont
          dos={["Use one primary button per view for the main action.", "Use a verb that says what happens: “Save changes”, “Delete file”.", "Use danger only for destructive actions."]}
          donts={["Don't disable a button without explaining why nearby.", "Don't use a button to navigate to another page — use Link.", "Don't put long sentences in a button."]}
        />
      </Section>

      <Section title="Tokens">
        <TokenTable prefix="--button-" />
      </Section>
    </DocPage>
  );
}

export function LinkPage() {
  return (
    <DocPage title="Link" description="Navigates to another page or section. Built on React Aria Link, which renders a native <a> when href is set." aria={["Link"]}>
      <Section title="Inline">
        <Example code={`<p>\n  Read the <Link href="#getting-started">getting started guide</Link> first.\n</p>`}>
          <p style={{ margin: 0 }}>Read the <Link href="#getting-started">getting started guide</Link> before you begin.</p>
        </Example>
      </Section>
      <Section title="Standalone">
        <Example code={`<Link variant="standalone" href="#button">View all components</Link>`}>
          <Link variant="standalone" href="#button">View all components</Link>
        </Example>
      </Section>
      <Section title="External & disabled">
        <Example code={`<Link href="https://react-spectrum.adobe.com/react-aria/" target="_blank">\n  React Aria docs\n</Link>\n<Link isDisabled>Unavailable</Link>`}>
          <Link href="https://react-spectrum.adobe.com/react-aria/" target="_blank">React Aria docs</Link>
          <Link isDisabled>Unavailable</Link>
        </Example>
      </Section>
      <Section title="Props" intro="Also accepts every React Aria Link prop.">
        <PropsTable
          rows={[
            ["variant", `"inline" | "standalone"`, `"inline"`, "Inline links are underlined; standalone links underline on hover."],
            ["href", "string", "—", "Destination. Without it, renders a span with role=link (use onPress)."],
            ["target", "string", "—", "Native target, e.g. _blank."],
            ["isDisabled", "boolean", "false", "Disable the link."],
            ["onPress", "(e: PressEvent) => void", "—", "Called on press, for client-side routing."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <A11yList items={["Inline links stay underlined so they don't rely on color alone.", "Link text should make sense out of context — avoid “click here”.", "Say when a link opens a new tab if it matters to the user."]} />
      </Section>
      <Section title="Tokens">
        <TokenTable prefix="--link-" />
      </Section>
    </DocPage>
  );
}
