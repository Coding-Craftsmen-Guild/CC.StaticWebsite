import type { Meta, StoryObj } from "@storybook/react-vite";
import { StackedSection } from "./stacked-section";

const meta = {
  title: "Patterns/StackedSection",
  component: StackedSection,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StackedSection>;

export default meta;
type Story = StoryObj<typeof meta>;

const Panel: React.FC<{ title: string; tall?: boolean; elevated?: boolean }> = ({
  title,
  tall,
  elevated,
}) => (
  <div
    className={
      elevated
        ? "border-t rule-foil bg-background-elevated p-2xl"
        : "border-t rule-foil bg-background p-2xl"
    }
  >
    <h2>{title}</h2>
    {/* no theme token for this size: demo heights relative to the screen */}
    <div className={tall ? "h-[160vh]" : "h-[60vh]"} />
    <p>End of {title.toLowerCase()}</p>
  </div>
);

/** Scroll the page: each section stays while the next slides over it. From `md` up. */
export const Default: Story = {
  render: () => (
    <>
      <StackedSection>
        <Panel title="First section" />
      </StackedSection>
      <StackedSection>
        <Panel title="Tall section" tall elevated />
      </StackedSection>
      <StackedSection>
        <Panel title="Third section" />
      </StackedSection>
      <Panel title="Last section" elevated />
    </>
  ),
};
