import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Forms/Input",
  component: Input,
  tags: ["autodocs"],
  args: { "aria-label": "Email", type: "email", placeholder: "you@company.com" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** `aria-invalid` switches the border to `error`; `FormField` sets it from the schema. */
export const Error: Story = {
  args: { "aria-invalid": true, defaultValue: "not-an-email" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "ada@example.com" },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-sm">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Input key={size} {...args} size={size} aria-label={`Email, size ${size}`} />
      ))}
    </div>
  ),
};
