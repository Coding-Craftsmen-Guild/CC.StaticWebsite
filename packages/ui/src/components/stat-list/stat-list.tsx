import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CountUp } from "../count-up/count-up";

const statListVariants = cva("grid gap-y-md gap-x-md", {
  variants: {
    columns: {
      2: "grid-cols-2",
      3: "grid-cols-2 md:grid-cols-3",
      4: "grid-cols-2 md:grid-cols-4",
    },
  },
  defaultVariants: {
    columns: 4,
  },
});

interface StatListItem {
  label: string;
  value: string;
}

interface StatListProps extends VariantProps<typeof statListVariants> {
  items: StatListItem[];
  className?: string;
}

/** Key figures: a large value over a small caps label; values line up along the top of a row. A `<dl>`; the value reads after its label and counts up on first view. */
const StatList: React.FC<StatListProps> = ({ items, columns, className }) => {
  return (
    <dl className={cn(statListVariants({ columns }), className)}>
      {items.map((item, index) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-2xs border-l border-hairline pl-sm">
          <dt className="text-2xs uppercase tracking-label text-muted">{item.label}</dt>
          <dd className="text-4xl font-light text-foreground tabular-nums">
            <CountUp value={item.value} step={Math.min(index, 5) as 0 | 1 | 2 | 3 | 4 | 5} />
          </dd>
        </div>
      ))}
    </dl>
  );
};

export { StatList, statListVariants };
export type { StatListProps, StatListItem };
