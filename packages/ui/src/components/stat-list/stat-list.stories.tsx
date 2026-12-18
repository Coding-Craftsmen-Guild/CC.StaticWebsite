import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatList } from "./stat-list";

const meta = {
  title: "Data/StatList",
  component: StatList,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "Years in craft", value: "19" },
      { label: "Projects", value: "70+" },
      { label: "Value delivered", value: "€4B" },
      { label: "Clients", value: "32" },
    ],
  },
} satisfies Meta<typeof StatList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A page row of key figures: four columns from `md`, large values. */
export const Default: Story = {};

/** A narrow column (profile sidebar): `layout="rows"`, one figure per row with the label beside the value, so nothing wraps or sits alone. */
export const Compact: Story = {
  args: { layout: "rows" },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export const Empty: Story = {
  args: { items: [] },
};
