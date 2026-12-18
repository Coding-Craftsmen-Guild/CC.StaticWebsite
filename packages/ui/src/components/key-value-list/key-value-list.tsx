import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// The last row has no rule and no bottom padding: the end of the list (or the next card
// section's own rule) closes it, so a rule never doubles up.
const keyValueListRowVariants = cva("border-b border-hairline py-xs text-sm last:border-b-0 last:pb-0", {
  variants: {
    layout: {
      // Label left, value right: facts in a sidebar.
      inline: "flex items-baseline justify-between gap-sm",
      // Label above value: longer values.
      stacked: "flex flex-col gap-2xs",
    },
  },
  defaultVariants: {
    layout: "inline",
  },
});

interface KeyValueListItem {
  label: string;
  value: React.ReactNode;
}

interface KeyValueListProps extends VariantProps<typeof keyValueListRowVariants> {
  items: KeyValueListItem[];
  className?: string;
}

/** Facts as label/value rows, e.g. client, year and team of a work. */
const KeyValueList: React.FC<KeyValueListProps> = ({ items, layout, className }) => {
  return (
    <dl className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <div key={item.label} className={keyValueListRowVariants({ layout })}>
          <dt className="text-muted">{item.label}</dt>
          <dd className="text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export { KeyValueList, keyValueListRowVariants };
export type { KeyValueListProps, KeyValueListItem };
