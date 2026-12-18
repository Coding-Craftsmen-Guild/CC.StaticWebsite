import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { CountUp } from "../count-up/count-up";

const statListVariants = cva("grid", {
  variants: {
    layout: {
      // A page row of key figures: values over labels, side by side.
      columns: "gap-md",
      // A narrow column (a profile sidebar): one figure per row, values in one column and labels beside them,
      // so no label wraps under a cramped value and no figure is left alone on a second row.
      // no theme token for this grid template
      rows: "grid-cols-[auto_1fr] gap-y-sm gap-x-md items-baseline",
    },
    columns: {
      2: "",
      3: "",
      4: "",
    },
  },
  compoundVariants: [
    { layout: "columns", columns: 2, class: "grid-cols-2" },
    { layout: "columns", columns: 3, class: "grid-cols-2 md:grid-cols-3" },
    { layout: "columns", columns: 4, class: "grid-cols-2 md:grid-cols-4" },
  ],
  defaultVariants: {
    layout: "columns",
    columns: 4,
  },
});

const statItemVariants = cva("", {
  variants: {
    layout: {
      columns: "flex flex-col-reverse justify-end gap-xs border-l border-hairline pl-sm",
      rows: "col-span-2 grid grid-cols-subgrid items-baseline border-b border-hairline pb-sm last:border-b-0 last:pb-0",
    },
  },
  defaultVariants: {
    layout: "columns",
  },
});

const statValueVariants = cva("font-light text-foreground tabular-nums whitespace-nowrap leading-none", {
  variants: {
    layout: {
      columns: "text-4xl",
      // The label sits to the right (second column, first row), so the value is the row's first column.
      rows: "col-start-1 row-start-1 text-3xl",
    },
  },
  defaultVariants: {
    layout: "columns",
  },
});

const statLabelVariants = cva("text-xs uppercase tracking-label text-muted", {
  variants: {
    layout: {
      columns: "",
      rows: "col-start-2 row-start-1",
    },
  },
  defaultVariants: {
    layout: "columns",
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

/**
 * Key figures as a `<dl>`: each label reads before its value, and values count up on first view.
 * `layout="columns"` (default) puts large values over their labels in `columns` columns; `layout="rows"` is for narrow
 * columns: one figure per row, values aligned in one column with the label beside each.
 */
const StatList: React.FC<StatListProps> = ({ items, columns, layout, className }) => {
  return (
    <dl className={cn(statListVariants({ layout, columns }), className)}>
      {items.map((item, index) => (
        <div key={item.label} className={statItemVariants({ layout })}>
          <dt className={statLabelVariants({ layout })}>{item.label}</dt>
          <dd className={statValueVariants({ layout })}>
            <CountUp value={item.value} step={Math.min(index, 5) as 0 | 1 | 2 | 3 | 4 | 5} />
          </dd>
        </div>
      ))}
    </dl>
  );
};

export { StatList, statListVariants, statItemVariants, statValueVariants, statLabelVariants };
export type { StatListProps, StatListItem };
