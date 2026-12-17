import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertTriangle, SearchX } from "lucide-react";
import { Button } from "../button/button";
import { EmptyState } from "./empty-state";

const meta = {
  title: "Feedback/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    title: "No works match these filters",
    description: "Try fewer filters or a different search.",
    as: "h3",
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Icon slot plus one action, as the listing pages render it (`ListingEmpty` in the web app). */
export const WithSlotsAndActions: Story = {
  args: {
    icon: <SearchX size={32} />,
    action: (
      <Button asChild size="sm">
        <a href="#reset">Clear filters</a>
      </Button>
    ),
  },
};

/** Title only: "Nothing written on this craft yet". */
export const Empty: Story = {
  args: { title: "Nothing written on this craft yet", description: undefined },
};

/** A failed load: same layout, a retry action. */
export const Error: Story = {
  args: {
    title: "Works could not be loaded",
    description: "Check your connection and try again.",
    icon: <AlertTriangle size={32} />,
    action: (
      <Button size="sm" color="neutral">
        Try again
      </Button>
    ),
  },
};
