import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "..";
import { tokensStory } from "../../stories/tokens";

const meta = {
  title: "Layout & Display/Card",
  component: Card,
  subcomponents: { CardHeader, CardTitle, CardDescription, CardContent, CardFooter },
  parameters: { docs: { description: { component: "Groups related content and actions. Compose it from `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`." } } },
  args: { flat: false, as: "div" },
  argTypes: { flat: { control: "boolean" }, as: { control: "inline-radio", options: ["div", "article", "section", "li"] } },
  render: (args) => (
    <Card {...args} style={{ maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>Website redesign</CardTitle>
        <CardDescription>Marketing site · Updated 2 days ago</CardDescription>
      </CardHeader>
      <CardContent>
        <p style={{ margin: 0 }}>New home page, pricing and docs, built on the Yo Design tokens.</p>
      </CardContent>
      <CardFooter>
        <Badge variant="success" dot>On track</Badge>
        <Button size="sm" variant="secondary">Open</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Flat: Story = { args: { flat: true } };
export const Tokens = tokensStory("--card-");
