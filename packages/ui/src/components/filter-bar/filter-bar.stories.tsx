import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { FilterBar } from "./filter-bar";

const options = [
  { label: "All", href: "#all", selected: true },
  { label: "Frontend", href: "#frontend", selected: false },
  { label: "Backend", href: "#backend", selected: false },
  { label: "Data", href: "#data", selected: false },
];

const meta = {
  title: "Filters/FilterBar",
  component: FilterBar,
  tags: ["autodocs"],
  args: { label: "Filter articles by craft", options },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Link chips: each option is a URL, the current one has `aria-current`. */
export const Default: Story = {};

export const WithSlotsAndActions: Story = {
  args: {
    options: options.map((option) => ({ ...option, selected: option.label === "Data" })),
    actions: (
      <Button asChild size="sm" variant="ghost" color="neutral">
        <a href="#all">Show all</a>
      </Button>
    ),
  },
};

export const Empty: Story = {
  args: { options: [] },
};
