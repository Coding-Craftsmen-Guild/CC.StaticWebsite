import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadarChart } from "./radar-chart";

const meta = {
  title: "Data/RadarChart",
  component: RadarChart,
  tags: ["autodocs"],
  args: {
    label: "Engineering ladder",
    max: 5,
    axes: [
      { label: "Technology", value: 4, display: "Masters" },
      { label: "System", value: 4, display: "Evolves" },
      { label: "People", value: 3, display: "Mentors" },
      { label: "Process", value: 3, display: "Challenges" },
      { label: "Influence", value: 2, display: "Team" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Five axes with a named level each: the level is written under the axis name. */
export const Default: Story = {};

/** Without `display` the number is shown. Any count of axes from three up works. */
export const PartialDraftData: Story = {
  args: {
    label: "Review scores",
    max: 10,
    axes: [
      { label: "Clarity", value: 8 },
      { label: "Depth", value: 6 },
      { label: "Delivery", value: 9 },
      { label: "Follow-up", value: 0 },
    ],
  },
};
