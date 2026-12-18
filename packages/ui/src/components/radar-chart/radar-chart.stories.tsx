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
      { label: "Technology", value: 4, display: "Masters", description: "Knows the stack inside out and sets its direction." },
      { label: "System", value: 4, display: "Evolves", description: "Reshapes the architecture of several systems as needs change." },
      { label: "People", value: 3, display: "Mentors", description: "Mentors engineers over months and helps them grow." },
      { label: "Process", value: 3, display: "Challenges", description: "Questions practices that slow the team down." },
      { label: "Influence", value: 2, display: "Team", description: "Their decisions shape how the whole team builds." },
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

/** Five axes with a named level each: the level is written under the axis name; hover or focus a point for its description. */
export const Default: Story = {};

/** Without `display` the number is shown; without `description` the axis is not a tab stop. Any count of axes from three up works. */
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
