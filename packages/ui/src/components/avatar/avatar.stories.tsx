import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, type AvatarSize } from "./avatar";

const sizes: AvatarSize[] = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];

const meta = {
  title: "People/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Ada Okafor", src: "/imagery/craftsman.png", size: "xl" },
  argTypes: {
    size: { control: "select", options: sizes },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every size on the scale: image and initials. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-md">
      <div className="flex flex-wrap items-end gap-sm">
        {sizes.map((size) => (
          <Avatar key={size} {...args} size={size} />
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-sm">
        {sizes.map((size) => (
          <Avatar key={size} name={args.name} size={size} />
        ))}
      </div>
    </div>
  ),
};

/** No photo yet: initials from the name. */
export const PartialDraftData: Story = {
  args: { src: undefined },
};

/** No photo and no name: an empty circle labelled with `alt` (default "Avatar"). */
export const Empty: Story = {
  args: { src: undefined, name: undefined },
};
