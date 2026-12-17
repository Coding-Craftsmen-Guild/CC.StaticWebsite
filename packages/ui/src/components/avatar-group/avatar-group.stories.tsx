import type { Meta, StoryObj } from "@storybook/react-vite";
import { samplePeople } from "../../stories/fixtures";
import { AvatarGroup } from "./avatar-group";

const meta = {
  title: "People/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: { people: samplePeople, max: 4, size: "md" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every size, with the "+N" overflow past `max`. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-sm">
      {(["sm", "md", "lg"] as const).map((size) => (
        <AvatarGroup key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** People without a profile link render as plain avatars; people without a photo show initials. */
export const PartialDraftData: Story = {
  args: { people: samplePeople.map(({ name }) => ({ name })) },
};

export const Empty: Story = {
  args: { people: [] },
};
