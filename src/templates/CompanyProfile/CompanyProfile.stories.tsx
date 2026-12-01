import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompanyProfile } from "./CompanyProfile";

const meta: Meta<typeof CompanyProfile> = {
  title: "Templates/Company Profile",
  component: CompanyProfile,
  parameters: { layout: "fullscreen", controls: { disable: true } },
};
export default meta;

export const Default: StoryObj<typeof CompanyProfile> = {};

export const Mobile: StoryObj<typeof CompanyProfile> = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
