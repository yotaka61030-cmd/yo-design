import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Badge, Button, CursorTrail, IsoMachine, Card, CardDescription, CardHeader, CardTitle, GridFrame, Icon, InlineChip, Marquee, Preloader, Reveal, Scene3D, TiltCard } from "../components";

const meta = {
  title: "Motion & 3D/Components",
  parameters: { layout: "padded", docs: { description: { component: "3D and motion components for modern landing pages. All colours come from tokens; every motion respects prefers-reduced-motion." } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scene: Story = {
  name: "Scene3D",
  render: () => <div style={{ maxWidth: 480 }}><Scene3D /></div>,
};
export const SceneCustomColour: Story = {
  name: "Scene3D · custom colours",
  render: () => <div style={{ maxWidth: 480 }}><Scene3D color="var(--color-status-info-solid)" colorDeep="var(--color-neutral-900)" speed={0.5} /></div>,
};
export const Chip: Story = {
  name: "InlineChip",
  render: () => (
    <p style={{ font: "var(--type-display)", fontSize: 56, lineHeight: 1.1, margin: 0, maxWidth: 900 }}>
      We build <InlineChip>foundations</InlineChip> that keep <InlineChip solid visual={<Icon name="check" />}>systems</InlineChip> online.
    </p>
  ),
};
export const Tilt: Story = {
  name: "TiltCard",
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <TiltCard>
        <Card><CardHeader><CardTitle>Hover me</CardTitle><CardDescription>Tilts toward the pointer with a moving glare.</CardDescription></CardHeader></Card>
      </TiltCard>
    </div>
  ),
};
export const Ticker: Story = {
  name: "Marquee",
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <Marquee style={{ font: "var(--type-heading-h1)" }}>{["Cloud", "DevSecOps", "Zero Trust", "Data"].map((t) => <span key={t}>{t} ✦</span>)}</Marquee>
      <Marquee reverse duration={20}>{["ISO 27001", "CSA STAR", "Oracle", "Azure", "Red Hat"].map((t) => <Badge key={t}>{t}</Badge>)}</Marquee>
    </div>
  ),
};
export const Frame: Story = {
  name: "GridFrame",
  render: () => (
    <GridFrame label="02 — Services" meta="13.75° N, 100.50° E" style={{ padding: "0 24px 48px" }}>
      <h2 style={{ font: "var(--type-heading-h1)", margin: "48px 0 0" }}>Blueprint section</h2>
    </GridFrame>
  ),
};
export const RevealOnScroll: Story = {
  name: "Reveal",
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      {[0, 1, 2].map((i) => <Reveal key={i} delay={i * 150}><Card><CardHeader><CardTitle>Item {i + 1}</CardTitle></CardHeader></Card></Reveal>)}
    </div>
  ),
};
export const Intro: Story = {
  name: "Preloader",
  render: () => {
    const [k, setK] = useState(0);
    return (<><Button onPress={() => setK(k + 1)}>Replay</Button><Preloader key={k} label="Loading reality" /></>);
  },
};

export const Machine: Story = {
  name: "IsoMachine",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div style={{ height: "100vh", background: "radial-gradient(ellipse at 60% 40%, var(--scene-background-glow), var(--scene-background) 65%)" }}>
      <IsoMachine scrollLinked={false} />
    </div>
  ),
};
export const Trail: Story = {
  name: "CursorTrail",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div style={{ height: "100vh", display: "grid", placeItems: "center", background: "var(--scene-background)", color: "var(--color-neutral-0)", font: "var(--type-heading-h2)" }}>
      Move the pointer · hold and drag for a thicker stroke
      <CursorTrail />
    </div>
  ),
};
