import type { Meta, StoryObj } from "@storybook/react-vite";
import { dataState, pick, stressParameters, withStress } from "../../stories/stress/StressKit";
import * as fx from "../../stories/stress/fixtures";
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "..";

const meta = { title: "Stress test/Card", decorators: [withStress], parameters: stressParameters, tags: ["!autodocs"] } satisfies Meta;
export default meta;

/** Projects grid. */
export const ProjectGrid: StoryObj = {
  render: (_, ctx) => (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))" }}>
      {pick(fx.projects, dataState(ctx)).map((p, i) => (
        <Card key={i} as="article">
          <CardHeader>
            <CardTitle>{p.title}</CardTitle>
            {p.meta && <CardDescription>{p.meta}</CardDescription>}
          </CardHeader>
          {p.body && <CardContent><p style={{ margin: 0 }}>{p.body}</p></CardContent>}
          <CardFooter>
            <Badge variant={p.status.variant} dot>{p.status.label}</Badge>
            <Button size="sm" variant="secondary">{p.action}</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
};
