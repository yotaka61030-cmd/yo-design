import type { Meta, StoryObj } from "@storybook/react-vite";
import { JourneyMap } from "../components";
import { yoTechJourneys } from "./journeys/yotech.journeys";

const meta = {
  title: "Flows/User Journey Map",
  component: JourneyMap,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "The whole system as a journey map: one row per journey, screens in the order people walk them, unhappy branches under the step that fails, and recovery arrows back to where they can continue. Pick a path on the left to highlight it." } },
  },
  args: { journeys: yoTechJourneys, title: "Yo/Tech · User journeys" },
} satisfies Meta<typeof JourneyMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllJourneys: Story = {};
export const SingleJourney: Story = { args: { journeys: [yoTechJourneys[0]], title: "Book a workshop" } };
