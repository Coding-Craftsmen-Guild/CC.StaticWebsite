import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "./button";

const meta = {
  title: "Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Start a project" },
  argTypes: {
    variant: { control: "inline-radio", options: ["filled", "outlined", "ghost"] },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    color: { control: "inline-radio", options: ["primary", "secondary", "neutral"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The main action (one per screen) next to an outlined link rendered through `asChild`. */
export const WithSlotsAndActions: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-sm">
      <Button {...args} variant="filled">
        {args.children}
      </Button>
      <Button asChild>
        <a href="#works">
          See our works
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </Button>
      <Button variant="ghost" color="neutral">
        Cancel
      </Button>
    </div>
  ),
};

/** Pending submit, as `FormSubmit` renders it: disabled with `aria-busy` and a pending label. */
export const Loading: Story = {
  args: {
    disabled: true,
    "aria-busy": true,
    children: (
      <>
        <Loader2 size={15} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
        Sending…
      </>
    ),
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-sm">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Button key={size} {...args} size={size}>
          Size {size}
        </Button>
      ))}
    </div>
  ),
};
