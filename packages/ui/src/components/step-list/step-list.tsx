import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const stepListVariants = cva("grid gap-y-lg list-none", {
  variants: {
    columns: {
      2: "md:grid-cols-2 md:gap-x-lg",
      3: "md:grid-cols-3 md:gap-x-lg",
      4: "md:grid-cols-2 md:gap-x-lg lg:grid-cols-4",
    },
  },
  defaultVariants: {
    columns: 4,
  },
});

interface StepListItem {
  title: string;
  description: string;
}

interface StepListProps extends VariantProps<typeof stepListVariants> {
  items: StepListItem[];
  /** Heading element for each step title. The visual size stays `text-xl`. */
  as?: "h3" | "h4";
  className?: string;
}

/** A numbered method: 01, 02, 03… in columns, each with a hairline above. An `<ol>`. */
const StepList: React.FC<StepListProps> = ({ items, columns, as: Heading = "h3", className }) => {
  return (
    <ol className={cn(stepListVariants({ columns }), className)}>
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col gap-xs border-t border-hairline pt-md">
          <span aria-hidden="true" className="text-sm tracking-label text-brand-primary">
            {String(i + 1).padStart(2, "0")}
          </span>
          <Heading className="text-xl">{item.title}</Heading>
          <p className="text-sm">{item.description}</p>
        </li>
      ))}
    </ol>
  );
};

export { StepList, stepListVariants };
export type { StepListProps, StepListItem };
