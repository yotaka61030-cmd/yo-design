import { useState } from "react";
import { Form } from "react-aria-components";
import { Button, Checkbox, CheckboxGroup, Icon, Radio, RadioGroup, Select, SelectItem, Switch, TextField } from "../../components";
import { A11yList, DocPage, Example, KeyboardTable, PropsTable, Section, TokenTable, type PropRow } from "../kit";

const fieldProps: PropRow[] = [
  ["label", "ReactNode", "—", "Visible label, linked to the control."],
  ["description", "ReactNode", "—", "Helper text, linked with aria-describedby."],
  ["errorMessage", "string | (v: ValidationResult) => string", "—", "Shown when the field is invalid."],
  ["isRequired", "boolean", "false", "Marks the field required (adds * and native validation)."],
  ["isInvalid", "boolean", "false", "Force the invalid state (for server-side errors)."],
  ["isDisabled", "boolean", "false", "Disable the field."],
  ["validate", "(value) => string | string[] | true | null", "—", "Custom validation function."],
  ["name", "string", "—", "Name for native form submission."],
];

/* ------------------------------------------------------------------ */

export function TextFieldPage() {
  const [value, setValue] = useState("");
  return (
    <DocPage
      title="TextField"
      description="Lets people enter text. Label, description and error message are wired to the input automatically. Built on React Aria TextField."
      aria={["TextField"]}
    >
      <Section title="Basic">
        <Example code={`<TextField label="Email" placeholder="you@example.com" type="email" />`}>
          <div className="doc-form-col"><TextField label="Email" placeholder="you@example.com" type="email" /></div>
        </Example>
      </Section>

      <Section title="Description & icon">
        <Example
          code={`<TextField
  label="Search"
  placeholder="Search files"
  startAdornment={<Icon name="search" />}
  description="Searches file names and contents."
/>`}
        >
          <div className="doc-form-col">
            <TextField label="Search" placeholder="Search files" startAdornment={<Icon name="search" />} description="Searches file names and contents." />
          </div>
        </Example>
      </Section>

      <Section title="Validation" intro="Uses native constraint validation by default and shows errors after the user leaves the field or submits.">
        <Example
          code={`<Form>
  <TextField label="Username" name="username" isRequired
    validate={(v) => (v.length < 3 ? "Use at least 3 characters." : null)} />
  <TextField label="Email" name="email" type="email" isRequired
    errorMessage="Enter a valid email address." />
  <Button type="submit">Create account</Button>
</Form>`}
        >
          <Form className="doc-form-col">
            <TextField label="Username" name="username" isRequired validate={(v) => (v.length < 3 ? "Use at least 3 characters." : null)} />
            <TextField label="Email" name="email" type="email" isRequired errorMessage="Enter a valid email address." />
            <div><Button type="submit">Create account</Button></div>
          </Form>
        </Example>
      </Section>

      <Section title="Multiline">
        <Example code={`<TextField label="Message" multiline rows={4} placeholder="Write a message…" />`}>
          <div className="doc-form-col"><TextField label="Message" multiline rows={4} placeholder="Write a message…" /></div>
        </Example>
      </Section>

      <Section title="Controlled & disabled">
        <Example code={`const [value, setValue] = useState("");\n\n<TextField label="Project name" value={value} onChange={setValue} />\n<TextField label="Workspace" value="Yo Design" isDisabled />`}>
          <div className="doc-form-col">
            <TextField label="Project name" value={value} onChange={setValue} description={`${value.length} characters`} />
            <TextField label="Workspace" value="Yo Design" isDisabled />
          </div>
        </Example>
      </Section>

      <Section title="Props" intro="Also accepts every React Aria TextField prop (type, inputMode, autoComplete, maxLength, onBlur…).">
        <PropsTable
          rows={[
            ...fieldProps,
            ["placeholder", "string", "—", "Placeholder text. Not a replacement for a label."],
            ["value / defaultValue", "string", "—", "Controlled / uncontrolled value."],
            ["onChange", "(value: string) => void", "—", "Called with the new value."],
            ["multiline", "boolean", "false", "Render a textarea."],
            ["rows", "number", "3", "Rows when multiline."],
            ["startAdornment", "ReactNode", "—", "Icon or element before the text."],
          ]}
        />
      </Section>

      <Section title="Accessibility">
        <A11yList
          items={[
            "Always give a label. If it must be hidden visually, pass aria-label instead.",
            "Errors are announced and linked to the input with aria-describedby; the input gets aria-invalid.",
            "Required fields show * visually and set aria-required.",
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--input-" /></Section>
    </DocPage>
  );
}

/* ------------------------------------------------------------------ */

export function CheckboxPage() {
  const [selected, setSelected] = useState<string[]>(["email"]);
  const all = ["email", "push", "sms"];
  return (
    <DocPage title="Checkbox" description="Turns an option on or off, or picks several options from a list. Built on React Aria Checkbox and CheckboxGroup." aria={["Checkbox", "CheckboxGroup"]}>
      <Section title="Basic">
        <Example code={`<Checkbox defaultSelected>Remember me</Checkbox>\n<Checkbox>Send me product updates</Checkbox>`}>
          <Checkbox defaultSelected>Remember me</Checkbox>
          <Checkbox>Send me product updates</Checkbox>
        </Example>
      </Section>
      <Section title="Group">
        <Example
          code={`<CheckboxGroup label="Notifications" defaultValue={["email"]}
  description="Choose how we contact you.">
  <Checkbox value="email">Email</Checkbox>
  <Checkbox value="push">Push</Checkbox>
  <Checkbox value="sms">SMS</Checkbox>
</CheckboxGroup>`}
        >
          <CheckboxGroup label="Notifications" defaultValue={["email"]} description="Choose how we contact you.">
            <Checkbox value="email">Email</Checkbox>
            <Checkbox value="push">Push</Checkbox>
            <Checkbox value="sms">SMS</Checkbox>
          </CheckboxGroup>
        </Example>
      </Section>
      <Section title="Indeterminate (select all)">
        <Example
          code={`const all = ["email", "push", "sms"];
const [selected, setSelected] = useState(["email"]);

<Checkbox
  isSelected={selected.length === all.length}
  isIndeterminate={selected.length > 0 && selected.length < all.length}
  onChange={(on) => setSelected(on ? all : [])}
>
  All channels
</Checkbox>
<CheckboxGroup aria-label="Channels" value={selected} onChange={setSelected}>…</CheckboxGroup>`}
        >
          <div className="doc-form-col" style={{ gap: 8 }}>
            <Checkbox
              isSelected={selected.length === all.length}
              isIndeterminate={selected.length > 0 && selected.length < all.length}
              onChange={(on) => setSelected(on ? all : [])}
            >
              All channels
            </Checkbox>
            <CheckboxGroup aria-label="Channels" value={selected} onChange={setSelected} className="doc-indent">
              <Checkbox value="email">Email</Checkbox>
              <Checkbox value="push">Push</Checkbox>
              <Checkbox value="sms">SMS</Checkbox>
            </CheckboxGroup>
          </div>
        </Example>
      </Section>
      <Section title="States">
        <Example code={`<Checkbox isDisabled>Disabled</Checkbox>\n<Checkbox isDisabled defaultSelected>Disabled on</Checkbox>\n<Checkbox isInvalid>Accept terms</Checkbox>`}>
          <Checkbox isDisabled>Disabled</Checkbox>
          <Checkbox isDisabled defaultSelected>Disabled on</Checkbox>
          <Checkbox isInvalid>Accept terms</Checkbox>
        </Example>
      </Section>
      <Section title="Props">
        <h3 className="doc-example__title">Checkbox</h3>
        <PropsTable
          rows={[
            ["isSelected / defaultSelected", "boolean", "—", "Controlled / uncontrolled checked state."],
            ["isIndeterminate", "boolean", "false", "Mixed state, e.g. for “select all”."],
            ["onChange", "(isSelected: boolean) => void", "—", "Called when toggled."],
            ["value", "string", "—", "Value inside a CheckboxGroup."],
            ["isDisabled / isInvalid", "boolean", "false", "Disabled / invalid state."],
          ]}
        />
        <h3 className="doc-example__title">CheckboxGroup</h3>
        <PropsTable
          rows={[
            ...fieldProps.slice(0, 5),
            ["value / defaultValue", "string[]", "—", "Selected values."],
            ["onChange", "(value: string[]) => void", "—", "Called when the selection changes."],
            ["orientation", `"vertical" | "horizontal"`, `"vertical"`, "Layout of the options."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <KeyboardTable rows={[["Space", "Toggles the focused checkbox."], ["Tab", "Moves to the next checkbox."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix={["--control-", "--checkbox-"]} /></Section>
    </DocPage>
  );
}

/* ------------------------------------------------------------------ */

export function RadioGroupPage() {
  return (
    <DocPage title="RadioGroup" description="Picks exactly one option from a small set. Built on React Aria RadioGroup." aria={["RadioGroup"]}>
      <Section title="Basic">
        <Example
          code={`<RadioGroup label="Plan" defaultValue="pro">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>`}
        >
          <RadioGroup label="Plan" defaultValue="pro">
            <Radio value="free">Free</Radio>
            <Radio value="pro">Pro</Radio>
            <Radio value="team">Team</Radio>
          </RadioGroup>
        </Example>
      </Section>
      <Section title="Horizontal">
        <Example
          code={`<RadioGroup label="Size" orientation="horizontal" defaultValue="m">
  <Radio value="s">Small</Radio>
  <Radio value="m">Medium</Radio>
  <Radio value="l">Large</Radio>
</RadioGroup>`}
        >
          <RadioGroup label="Size" orientation="horizontal" defaultValue="m">
            <Radio value="s">Small</Radio>
            <Radio value="m">Medium</Radio>
            <Radio value="l">Large</Radio>
          </RadioGroup>
        </Example>
      </Section>
      <Section title="Validation & disabled">
        <Example
          code={`<RadioGroup label="Delivery" isRequired isInvalid
  errorMessage="Choose a delivery option.">
  <Radio value="standard">Standard</Radio>
  <Radio value="express">Express</Radio>
  <Radio value="pickup" isDisabled>Pickup (unavailable)</Radio>
</RadioGroup>`}
        >
          <RadioGroup label="Delivery" isRequired isInvalid errorMessage="Choose a delivery option.">
            <Radio value="standard">Standard</Radio>
            <Radio value="express">Express</Radio>
            <Radio value="pickup" isDisabled>Pickup (unavailable)</Radio>
          </RadioGroup>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ...fieldProps,
            ["value / defaultValue", "string", "—", "Selected value."],
            ["onChange", "(value: string) => void", "—", "Called when the selection changes."],
            ["orientation", `"vertical" | "horizontal"`, `"vertical"`, "Layout and arrow-key direction."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <KeyboardTable rows={[["Tab", "Moves focus into the group (to the selected radio)."], ["Arrow keys", "Move to and select the next/previous radio."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix="--control-" /></Section>
    </DocPage>
  );
}

/* ------------------------------------------------------------------ */

export function SwitchPage() {
  const [on, setOn] = useState(true);
  return (
    <DocPage title="Switch" description="Turns a setting on or off right away, without a save button. Built on React Aria Switch." aria={["Switch"]}>
      <Section title="Basic">
        <Example code={`const [on, setOn] = useState(true);\n\n<Switch isSelected={on} onChange={setOn}>\n  Wi-Fi {on ? "on" : "off"}\n</Switch>`}>
          <Switch isSelected={on} onChange={setOn}>Wi-Fi {on ? "on" : "off"}</Switch>
        </Example>
      </Section>
      <Section title="States">
        <Example code={`<Switch>Off</Switch>\n<Switch defaultSelected>On</Switch>\n<Switch isDisabled>Disabled</Switch>\n<Switch isDisabled defaultSelected>Disabled on</Switch>`}>
          <Switch>Off</Switch>
          <Switch defaultSelected>On</Switch>
          <Switch isDisabled>Disabled</Switch>
          <Switch isDisabled defaultSelected>Disabled on</Switch>
        </Example>
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            ["isSelected / defaultSelected", "boolean", "—", "Controlled / uncontrolled state."],
            ["onChange", "(isSelected: boolean) => void", "—", "Called when toggled."],
            ["isDisabled", "boolean", "false", "Disable the switch."],
            ["name / value", "string", "—", "For native form submission."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <A11yList items={["Renders a checkbox input with role=switch.", "The label should name the setting, not the state (“Wi-Fi”, not “Turn on”)."]} />
        <KeyboardTable rows={[["Space", "Toggles the switch."]]} />
      </Section>
      <Section title="Tokens"><TokenTable prefix={["--switch-", "--control-checked", "--control-disabled"]} /></Section>
    </DocPage>
  );
}

/* ------------------------------------------------------------------ */

const countries = [
  { id: "th", name: "Thailand" },
  { id: "jp", name: "Japan" },
  { id: "sg", name: "Singapore" },
  { id: "us", name: "United States" },
  { id: "gb", name: "United Kingdom" },
];

export function SelectPage() {
  const [country, setCountry] = useState<string | number | null>("th");
  return (
    <DocPage title="Select" description="Picks one option from a list in a popover. Supports typeahead, keyboard navigation and native forms. Built on React Aria Select." aria={["Select", "ListBox", "Popover"]}>
      <Section title="Basic">
        <Example
          code={`<Select label="Role" placeholder="Choose a role">
  <SelectItem id="designer">Designer</SelectItem>
  <SelectItem id="engineer">Engineer</SelectItem>
  <SelectItem id="pm">Product manager</SelectItem>
</Select>`}
        >
          <div className="doc-form-col">
            <Select label="Role" placeholder="Choose a role">
              <SelectItem id="designer">Designer</SelectItem>
              <SelectItem id="engineer">Engineer</SelectItem>
              <SelectItem id="pm">Product manager</SelectItem>
            </Select>
          </div>
        </Example>
      </Section>
      <Section title="Dynamic items & controlled">
        <Example
          code={`const countries = [{ id: "th", name: "Thailand" }, …];
const [country, setCountry] = useState("th");

<Select label="Country" items={countries}
  selectedKey={country} onSelectionChange={setCountry}>
  {(item) => <SelectItem>{item.name}</SelectItem>}
</Select>`}
        >
          <div className="doc-form-col">
            <Select label="Country" items={countries} selectedKey={country} onSelectionChange={setCountry} description={`Selected: ${country ?? "none"}`}>
              {(item) => <SelectItem>{item.name}</SelectItem>}
            </Select>
          </div>
        </Example>
      </Section>
      <Section title="Validation & disabled">
        <Example
          code={`<Select label="Team" isRequired isInvalid errorMessage="Pick a team.">…</Select>
<Select label="Region" isDisabled>…</Select>`}
        >
          <div className="doc-form-col">
            <Select label="Team" isRequired isInvalid errorMessage="Pick a team." placeholder="Select a team">
              <SelectItem id="a">Design</SelectItem>
              <SelectItem id="b">Engineering</SelectItem>
            </Select>
            <Select label="Region" isDisabled placeholder="Asia Pacific">
              <SelectItem id="apac">Asia Pacific</SelectItem>
            </Select>
          </div>
        </Example>
      </Section>
      <Section title="Props" intro="Also accepts every React Aria Select prop.">
        <PropsTable
          rows={[
            ...fieldProps,
            ["placeholder", "string", `"Select an item"`, "Shown when nothing is selected."],
            ["items", "Iterable<T>", "—", "Data for dynamic items, used with a render function child."],
            ["selectedKey / defaultSelectedKey", "Key | null", "—", "Controlled / uncontrolled selection (the item id)."],
            ["onSelectionChange", "(key: Key | null) => void", "—", "Called when the selection changes."],
            ["disabledKeys", "Iterable<Key>", "—", "Items that can't be selected."],
          ]}
        />
      </Section>
      <Section title="Accessibility">
        <KeyboardTable
          rows={[
            ["Space / Enter / Arrow Down", "Opens the list."],
            ["Arrow Up / Arrow Down", "Moves through options."],
            ["Enter", "Selects the focused option and closes."],
            ["Escape", "Closes without changing the selection."],
            ["Type a letter", "Jumps to the matching option (typeahead)."],
          ]}
        />
      </Section>
      <Section title="Tokens"><TokenTable prefix={["--input-border", "--popover-", "--list-item-"]} /></Section>
    </DocPage>
  );
}
