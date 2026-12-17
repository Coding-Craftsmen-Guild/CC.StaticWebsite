import type { Meta, StoryObj } from "@storybook/react-vite";
import { MeterList } from "./meter-list";
import { toMeters } from "./to-meters";

const meta = {
  title: "Data/MeterList",
  component: MeterList,
  tags: ["autodocs"],
  args: {
    items: toMeters([
      { label: "Frontend", amount: 18, display: "18 members" },
      { label: "Backend", amount: 24, display: "24 members" },
      { label: "Data", amount: 9, display: "9 members" },
      { label: "Design", amount: 4, display: "4 members" },
    ]),
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MeterList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Built with `toMeters`: the largest amount fills the bar, the rest scale to it. */
export const Default: Story = {};

/** Explicit 0–100 values, rounded to 5% steps. */
export const Percentages: Story = {
  args: {
    items: [
      { label: "On time", value: 96, display: "96%" },
      { label: "Repeat clients", value: 72, display: "72%" },
      { label: "Remote", value: 40, display: "40%" },
    ],
  },
};

/** Zero amounts: `toMeters` keeps the bars empty instead of dividing by zero. */
export const PartialDraftData: Story = {
  args: {
    items: toMeters([
      { label: "Frontend", amount: 0, display: "—" },
      { label: "Backend", amount: 0, display: "—" },
    ]),
  },
};

export const Empty: Story = {
  args: { items: [] },
};
