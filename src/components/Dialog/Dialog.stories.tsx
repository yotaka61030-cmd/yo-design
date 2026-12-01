import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Dialog, DialogTrigger, Icon, TextField } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Overlays/Dialog",
  component: Dialog,
  parameters: { docs: { description: { component: "A modal window for focused tasks and confirmations. Traps focus while open, returns it to the trigger on close, and closes with Escape. Built on React Aria `ModalOverlay`, `Modal` and `Dialog`. Open it from a `DialogTrigger`, or control it with `isOpen` / `onOpenChange`." } } },
  args: { title: "Edit profile", size: "md", showCloseButton: true },
  argTypes: {
    title: { control: "text" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    role: { control: "inline-radio", options: ["dialog", "alertdialog"] },
    isDismissable: { control: "boolean" },
    showCloseButton: { control: "boolean" },
    children: { control: false }, footer: { control: false },
  },
  render: (args) => (
    <DialogTrigger>
      <Button>Open dialog</Button>
      <Dialog
        {...args}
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
  ),
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Confirmation: Story = {
  args: { role: "alertdialog", size: "sm", title: "Delete file?" },
  render: (args) => (
    <DialogTrigger>
      <Button variant="danger"><Icon name="trash" />Delete file</Button>
      <Dialog
        {...args}
        footer={({ close }) => (
          <>
            <Button variant="secondary" onPress={close} autoFocus>Cancel</Button>
            <Button variant="danger" onPress={close}>Delete</Button>
          </>
        )}
      >
        <p style={{ margin: 0 }}>“Q4 report.fig” will be deleted permanently. This can't be undone.</p>
      </Dialog>
    </DialogTrigger>
  ),
};

export const Controlled: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onPress={() => setOpen(true)}>Open controlled dialog</Button>
        <Dialog {...args} title="Controlled" isOpen={open} onOpenChange={setOpen} footer={({ close }) => <Button onPress={close}>Done</Button>}>
          <p style={{ margin: 0 }}>Open state lives in your component: <code>isOpen</code> + <code>onOpenChange</code>.</p>
        </Dialog>
      </>
    );
  },
};

export const Tokens = tokensStory("--dialog-");
