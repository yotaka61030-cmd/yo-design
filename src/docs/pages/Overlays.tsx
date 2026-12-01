import { useState } from "react";
import { Form } from "react-aria-components";
import { Button, Dialog, DialogTrigger, Icon, Menu, MenuItem, MenuSection, MenuSeparator, MenuTrigger, TextField, Tooltip } from "../../components";
import { A11yList, DocPage, DoDont, Example, KeyboardTable, PropsTable, Section, TokenTable } from "../kit";

export function DialogPage() {
  const [open, setOpen] = useState(false);
  return (
    <DocPage
      title="Dialog"
      description="A modal window for focused tasks and confirmations. Traps focus while open, returns it to the trigger on close, and closes with Escape. Built on React Aria ModalOverlay, Modal and Dialog."
      aria={["Dialog", "Modal"]}
    >
      <Section title="Basic">
        <Example
          code={`<DialogTrigger>
  <Button>Edit profile</Button>
  <Dialog
    title="Edit profile"
    footer={({ close }) => (
      <>
        <Button variant="secondary" onPress={close}>Cancel</Button>
        <Button onPress={close}>Save</Button>
      </>
    )}
  >
    <TextField label="Name" defaultValue="Yo" autoFocus />
    <TextField label="Bio" multiline />
  </Dialog>
</DialogTrigger>`}
        >
          <DialogTrigger>
            <Button>Edit profile</Button>
            <Dialog
              title="Edit profile"
              footer={({ close }) => (
                <>
                  <Button variant="secondary" onPress={close}>Cancel</Button>
                  <Button onPress={close}>Save</Button>
                </>
              )}
            >
              <TextField label="Name" defaultValue="Yo" autoFocus />
              <TextField label="Bio" multiline />
            </Dialog>
          </DialogTrigger>
        </Example>
      </Section>

      <Section title="Confirmation (alertdialog)" intro={`role="alertdialog" isn't dismissed by clicking outside, so the user has to choose.`}>
        <Example
          code={`<DialogTrigger>
  <Button variant="danger"><Icon name="trash" /> Delete file</Button>
  <Dialog role="alertdialog" size="sm" title="Delete file?"
    footer={({ close }) => (
      <>
        <Button variant="secondary" onPress={close} autoFocus>Cancel</Button>
        <Button variant="danger" onPress={close}>Delete</Button>
      </>
    )}>
    <p>“Q4 report.fig” will be deleted permanently. This can't be undone.</p>
  </Dialog>
</DialogTrigger>`}
        >
          <DialogTrigger>
            <Button variant="danger"><Icon name="trash" /> Delete file</Button>
            <Dialog
              role="alertdialog"
              size="sm"
              title="Delete file?"
              footer={({ close }) => (
                <>
                  <Button variant="secondary" onPress={close} autoFocus>Cancel</Button>
                  <Button variant="danger" onPress={close}>Delete</Button>
                </>
              )}
            >
              <p>“Q4 report.fig” will be deleted permanently. This can't be undone.</p>
            </Dialog>
          </DialogTrigger>
        </Example>
      </Section>

      <Section title="With a form">
        <Example
          code={`<DialogTrigger>
  <Button variant="secondary">Invite people</Button>
  <Dialog title="Invite people">
    {({ close }) => (
      <Form onSubmit={(e) => { e.preventDefault(); close(); }}>
        <TextField label="Email" type="email" isRequired autoFocus />
        <Button type="submit">Send invite</Button>
      </Form>
    )}
  </Dialog>
</DialogTrigger>`}
        >
          <DialogTrigger>
            <Button variant="secondary">Invite people</Button>
            <Dialog title="Invite people">
              {({ close }) => (
                <Form
                  className="doc-form-col"
                  onSubmit={(e) => {
                    e.preventDefault();
                    close();
                  }}
                >
                  <TextField label="Email" type="email" isRequired autoFocus />
                  <div className="doc-dialog-actions"><Button type="submit">Send invite</Button></div>
                </Form>
              )}
            </Dialog>
          </DialogTrigger>
        </Example>
      </Section>

      <Section title="Controlled" intro="Open a dialog from anywhere by controlling isOpen, without a DialogTrigger.">
        <Example
          code={`const [open, setOpen] = useState(false);

<Button onPress={() => setOpen(true)}>Open settings</Button>
<Dialog title="Settings" isOpen={open} onOpenChange={setOpen} size="lg">
  <p>Large dialog opened from state.</p>
</Dialog>`}
        >
          <Button onPress={() => setOpen(true)}>Open settings</Button>
          <Dialog title="Settings" isOpen={open} onOpenChange={setOpen} size="lg">
            <p>Large dialog opened from state. Press Escape or the close button to close it.</p>
          </Dialog>
        </Example>
      </Section>

      <Section title="Props" intro="Use inside <DialogTrigger> (first child is the trigger button), or control it with isOpen.">
        <PropsTable
          rows={[
            ["title", "ReactNode", "—", "Heading; becomes the dialog's accessible name."],
            ["children", "ReactNode | ({ close }) => ReactNode", "—", "Body content."],
            ["footer", "ReactNode | ({ close }) => ReactNode", "—", "Actions row, right-aligned."],
            ["role", `"dialog" | "alertdialog"`, `"dialog"`, "Use alertdialog for confirmations."],
            ["size", `"sm" | "md" | "lg"`, `"md"`, "Max width: 400 / 480 / 640px."],
            ["isDismissable", "boolean", "true (false for alertdialog)", "Close when the scrim is clicked."],
            ["showCloseButton", "boolean", "true", "Show the × button."],
            ["isOpen / onOpenChange", "boolean / (open) => void", "—", "Controlled open state."],
          ]}
        />
      </Section>

      <Section title="Accessibility">
        <A11yList
          items={[
            "Focus moves into the dialog on open and is trapped there; it returns to the trigger on close.",
            "Content behind the dialog is hidden from screen readers and page scrolling is locked.",
            "Put autoFocus on the safest choice in confirmations (usually Cancel).",
          ]}
        />
        <KeyboardTable rows={[["Escape", "Closes the dialog."], ["Tab / Shift+Tab", "Cycles focus inside the dialog."]]} />
      </Section>
      <Section title="Guidelines">
        <DoDont
          dos={["Write a title that says what the dialog is for.", "Label buttons with the action (“Delete”, not “OK”)."]}
          donts={["Don't stack dialogs on top of each other.", "Don't use a dialog for information that could sit on the page."]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--dialog-" /></Section>
    </DocPage>
  );
}

export function TooltipPage() {
  return (
    <DocPage
      title="Tooltip"
      description="A short text label that appears on hover (after a delay) or immediately on keyboard focus. Built on React Aria TooltipTrigger and Tooltip."
      aria={["Tooltip"]}
    >
      <Section title="Basic">
        <Example
          center
          code={`<Tooltip content="Edit">
  <Button variant="secondary" iconOnly aria-label="Edit">
    <Icon name="edit" />
  </Button>
</Tooltip>`}
        >
          <Tooltip content="Edit">
            <Button variant="secondary" iconOnly aria-label="Edit"><Icon name="edit" /></Button>
          </Tooltip>
          <Tooltip content="Copy link">
            <Button variant="secondary" iconOnly aria-label="Copy link"><Icon name="copy" /></Button>
          </Tooltip>
          <Tooltip content="Delete">
            <Button variant="secondary" iconOnly aria-label="Delete"><Icon name="trash" /></Button>
          </Tooltip>
        </Example>
      </Section>
      <Section title="Placement">
        <Example
          center
          code={`<Tooltip content="Top" placement="top">…</Tooltip>
<Tooltip content="Bottom" placement="bottom">…</Tooltip>
<Tooltip content="Start" placement="start">…</Tooltip>
<Tooltip content="End" placement="end">…</Tooltip>`}
        >
          {(["top", "bottom", "start", "end"] as const).map((p) => (
            <Tooltip key={p} content={`Tooltip on ${p}`} placement={p} delay={0}>
              <Button variant="outline">{p}</Button>
            </Tooltip>
          ))}
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["content", "ReactNode", "—", "Tooltip text."],
            ["children", "ReactElement", "—", "The trigger: a focusable React Aria element such as Button."],
            ["placement", `"top" | "bottom" | "start" | "end" | …`, `"top"`, "Preferred side; flips when there isn't room."],
            ["delay", "number", "600", "Hover delay in ms. Focus opens immediately."],
            ["offset", "number", "8", "Distance from the trigger in px."],
            ["isDisabled", "boolean", "false", "Turn the tooltip off."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <A11yList
          items={[
            "The trigger gets aria-describedby pointing at the tooltip.",
            "Tooltips don't show on touch devices, so don't put essential information only in a tooltip.",
            "Icon-only buttons still need aria-label; the tooltip adds a visual label.",
            "No interactive content inside tooltips — use a Popover or Dialog.",
          ]}
        />
        <KeyboardTable rows={[["Tab", "Focusing the trigger opens the tooltip."], ["Escape", "Closes the tooltip."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--tooltip-" /></Section>
    </DocPage>
  );
}

export function MenuPage() {
  const [last, setLast] = useState<string>("none");
  return (
    <DocPage
      title="Menu"
      description="A list of actions in a popover, opened from a button. Built on React Aria MenuTrigger, Menu and Popover."
      aria={["Menu", "Popover"]}
    >
      <Section title="Basic">
        <Example
          code={`<MenuTrigger>
  <Button variant="secondary" iconOnly aria-label="Actions">
    <Icon name="more" />
  </Button>
  <Menu onAction={(key) => setLast(String(key))}>
    <MenuItem id="edit" icon={<Icon name="edit" />} shortcut="⌘E">Edit</MenuItem>
    <MenuItem id="duplicate" icon={<Icon name="copy" />} shortcut="⌘D">Duplicate</MenuItem>
    <MenuSeparator />
    <MenuItem id="delete" icon={<Icon name="trash" />} isDanger>Delete</MenuItem>
  </Menu>
</MenuTrigger>`}
        >
          <MenuTrigger>
            <Button variant="secondary" iconOnly aria-label="Actions"><Icon name="more" /></Button>
            <Menu onAction={(key) => setLast(String(key))}>
              <MenuItem id="edit" icon={<Icon name="edit" />} shortcut="⌘E">Edit</MenuItem>
              <MenuItem id="duplicate" icon={<Icon name="copy" />} shortcut="⌘D">Duplicate</MenuItem>
              <MenuSeparator />
              <MenuItem id="delete" icon={<Icon name="trash" />} isDanger>Delete</MenuItem>
            </Menu>
          </MenuTrigger>
          <span className="doc-muted">Last action: {last}</span>
        </Example>
      </Section>
      <Section title="Sections & selection">
        <Example
          code={`<MenuTrigger>
  <Button variant="outline">View <Icon name="chevron-down" /></Button>
  <Menu selectionMode="single" defaultSelectedKeys={["grid"]}>
    <MenuSection title="Layout">
      <MenuItem id="grid">Grid</MenuItem>
      <MenuItem id="list">List</MenuItem>
    </MenuSection>
  </Menu>
</MenuTrigger>`}
        >
          <MenuTrigger>
            <Button variant="outline">View <Icon name="chevron-down" /></Button>
            <Menu selectionMode="single" defaultSelectedKeys={["grid"]}>
              <MenuSection title="Layout">
                <MenuItem id="grid">Grid</MenuItem>
                <MenuItem id="list">List</MenuItem>
              </MenuSection>
              <MenuSection title="Sort by">
                <MenuItem id="name">Name</MenuItem>
                <MenuItem id="date">Date modified</MenuItem>
              </MenuSection>
            </Menu>
          </MenuTrigger>
        </Example>
      </Section>
      <Section title="Props">
        <h3 className="doc-example__title">Menu</h3>
        <PropsTable
          rows={[
            ["onAction", "(key: Key) => void", "—", "Called when an item is chosen."],
            ["placement", `"bottom start" | "bottom end" | "top start" | …`, `"bottom start"`, "Popover placement."],
            ["selectionMode", `"none" | "single" | "multiple"`, `"none"`, "Allow items to be selected."],
            ["selectedKeys / defaultSelectedKeys", "Iterable<Key>", "—", "Selected items."],
            ["disabledKeys", "Iterable<Key>", "—", "Items that can't be chosen."],
          ]}
        />
        <h3 className="doc-example__title">MenuItem</h3>
        <PropsTable
          rows={[
            ["id", "Key", "—", "Identifies the item in onAction / selection."],
            ["icon", "ReactNode", "—", "Leading icon."],
            ["shortcut", "string", "—", "Visual keyboard shortcut hint."],
            ["isDanger", "boolean", "false", "Destructive styling."],
            ["href", "string", "—", "Make the item a link."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <KeyboardTable
          rows={[
            ["Space / Enter / Arrow Down", "Opens the menu and focuses the first item."],
            ["Arrow Up / Arrow Down", "Moves through items."],
            ["Enter", "Runs the focused item."],
            ["Escape", "Closes the menu and returns focus to the button."],
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix={["--popover-", "--list-item-"]} /></Section>
    </DocPage>
  );
}
