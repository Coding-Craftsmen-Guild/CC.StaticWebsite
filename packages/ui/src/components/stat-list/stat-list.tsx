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

const statValueVariants = cva("font-light text-foreground tabular-nums whitespace-nowrap leading-none", {
  variants: {
    size: {
      // A page row of key figures.
      lg: "text-4xl",
      // A narrow column (a profile sidebar): every value the same size, on one line.
      md: "text-2xl",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

interface StatListItem {
  label: string;
  value: string;
}

interface StatListProps extends VariantProps<typeof statListVariants> {
  items: StatListItem[];
  size?: VariantProps<typeof statValueVariants>["size"];
  className?: string;
}

/** Key figures: a large value over a small caps label; values line up along the top of a row. A `<dl>`; the value reads after its label and counts up on first view. */
const StatList: React.FC<StatListProps> = ({ items, columns, size, className }) => {
  return (
    <dl className={cn(statListVariants({ columns }), className)}>
      {items.map((item, index) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-xs border-l border-hairline pl-sm">
          <dt className="text-xs uppercase tracking-label text-muted">{item.label}</dt>
          <dd className={statValueVariants({ size })}>
            <CountUp value={item.value} step={Math.min(index, 5) as 0 | 1 | 2 | 3 | 4 | 5} />
          </dd>
        </div>
      ))}
    </dl>
  );
};

export { StatList, statListVariants, statValueVariants };
export type { StatListProps, StatListItem };
