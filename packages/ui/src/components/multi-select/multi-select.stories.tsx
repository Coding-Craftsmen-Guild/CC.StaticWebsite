import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { craftOptions } from "../../stories/fixtures";
import { MultiSelect, type MultiSelectProps } from "./multi-select";

/** Keeps the selection in local state so the story is interactive. */
const StatefulMultiSelect: React.FC<MultiSelectProps> = ({ value: initial, onChange, ...props }) => {
  const [value, setValue] = useState(initial);
  return (
    <MultiSelect
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
};

const meta = {
  title: "Forms/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  args: { label: "Craft", options: craftOptions, value: [], onChange: () => {} },
  render: (args) => <StatefulMultiSelect {...args} />,
  decorators: [
    (Story) => (
      <div className="max-w-xs min-h-listbox">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The trigger shows the selection and takes the accent border. */
export const WithSelection: Story = {
  args: { value: ["Frontend", "Data"] },
};

/** Options without counts. */
export const PartialDraftData: Story = {
  args: { options: craftOptions.map(({ value, label }) => ({ value, label })) },
};

/** No options: the open panel shows `emptyText`. */
export const Empty: Story = {
  args: { options: [], emptyText: "No crafts yet" },
};
