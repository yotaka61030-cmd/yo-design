import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColorsPage, SpacingPage, TypographyPage } from "../docs/pages/Foundations";

/** Token foundations generated from the Figma variables (Primitives → Semantic → Component). */
const meta = {
  title: "Foundations",
  tags: ["!autodocs"],
  parameters: { layout: "padded", controls: { disable: true }, a11y: { disable: true } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = { render: () => <ColorsPage /> };
export const Typography: Story = { render: () => <TypographyPage /> };
export const SpacingElevation: Story = { name: "Spacing & Elevation", render: () => <SpacingPage /> };
