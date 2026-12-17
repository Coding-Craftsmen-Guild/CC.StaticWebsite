import type { Meta, StoryObj } from "@storybook/react-vite";
import { Code2, ShieldCheck } from "lucide-react";
import { Tag } from "../tag/tag";
import { Card } from "./card";
import { CardContent } from "./card-content";
import { CardCtaLink } from "./card-cta-link";
import { CardIcon } from "./card-icon";
import { CardImage } from "./card-image";
import { CardMeta } from "./card-meta";
import { CardOverlay } from "./card-overlay";
import { CardSection } from "./card-section";

const fallback = <ShieldCheck size={48} aria-hidden="true" className="text-brand-primary" />;

const meta = {
  title: "Cards/Card",
  component: Card,
  tags: ["autodocs"],
  args: { variant: "vertical", interactive: false },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardIcon>
        <Code2 aria-hidden="true" />
      </CardIcon>
      <CardContent
        title="Frontend craft"
        description="Accessible, fast interfaces built on a shared design system."
      />
    </Card>
  ),
};

/**
 * Every slot: `CardOverlay` tags over the image, `CardImage`, `CardMeta`, `CardContent` and a
 * stretched `CardCtaLink` that makes the whole card clickable.
 */
export const WithSlotsAndActions: Story = {
  args: { interactive: true },
  render: (args) => (
    <Card {...args}>
      <CardOverlay>
        <Tag variant="small" label="Backend" />
      </CardOverlay>
      <CardImage src="/imagery/swordsmith.webp" fallback={fallback} />
      <CardMeta>Northwind Capital · 2025</CardMeta>
      <CardContent
        title="Rebuilding a trading ledger"
        description="Event-sourced ledger that replaced a nightly batch with real-time positions."
      />
      <CardCtaLink label="Read the case study" href="#ledger" context="Rebuilding a trading ledger" />
    </Card>
  ),
};

/** `CardSection` blocks: titled groups with a hairline between them, as on the detail pages. */
export const WithSections: Story = {
  render: (args) => (
    <Card {...args}>
      <CardSection title="Challenge">
        <p>Positions were a day old by the time traders saw them.</p>
      </CardSection>
      <CardSection title="Outcome">
        <p>Real-time positions, and the batch window is gone.</p>
      </CardSection>
    </Card>
  ),
};

/** Draft content: no image (the fallback shows), no description, no link yet. */
export const PartialDraftData: Story = {
  render: (args) => (
    <Card {...args}>
      <CardImage fallback={fallback} />
      <CardMeta>Client to be confirmed</CardMeta>
      <CardContent title="Untitled case study" />
    </Card>
  ),
};

export const Horizontal: Story = {
  args: { variant: "horizontal" },
  render: (args) => (
    <Card {...args}>
      <CardIcon>
        <ShieldCheck aria-hidden="true" />
      </CardIcon>
      <CardContent title="ISO 27001" description="Certified since 2021." />
    </Card>
  ),
};
