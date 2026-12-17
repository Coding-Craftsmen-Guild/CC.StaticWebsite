import type { Meta, StoryObj } from "@storybook/react-vite";
import { sampleWorks } from "../../stories/fixtures";
import { Card } from "../card/card";
import { CardContent } from "../card/card-content";
import { CardMeta } from "../card/card-meta";
import { CardCtaLink } from "../card/card-cta-link";
import { CardGrid } from "./card-grid";

const cards = sampleWorks.map((work) => (
  <Card key={work.slug} interactive>
    <CardMeta>
      {work.client} · {work.year}
    </CardMeta>
    <CardContent title={work.title} description={work.summary} />
    <CardCtaLink label="Read the case study" href={`#${work.slug}`} context={work.title} />
  </Card>
));

const meta = {
  title: "Cards/CardGrid",
  component: CardGrid,
  tags: ["autodocs"],
  args: { columns: 3, children: cards },
  argTypes: {
    columns: { control: "inline-radio", options: [1, 2, 3] },
    children: { control: false },
  },
} satisfies Meta<typeof CardGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoColumns: Story = {
  args: { columns: 2 },
};

/** One per row: list rows that span the full width. */
export const OneColumn: Story = {
  args: { columns: 1 },
};

/** No children renders an empty `<ul>`: nothing visible. Show `EmptyState` instead (see Patterns/Filterable listing). */
export const Empty: Story = {
  args: { children: [] },
};
