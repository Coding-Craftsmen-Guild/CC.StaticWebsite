import { cn } from "../../lib/utils";

const colSpanClasses: Record<number, string> = {
  1: "md:col-span-1", 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4",
  5: "md:col-span-5", 6: "md:col-span-6", 7: "md:col-span-7", 8: "md:col-span-8",
  9: "md:col-span-9", 10: "md:col-span-10", 11: "md:col-span-11", 12: "md:col-span-12",
};

interface FooterColumnProps {
  colSpan?: number;
  children: React.ReactNode;
  className?: string;
}

const FooterColumn: React.FC<FooterColumnProps> = ({
  colSpan = 3,
  children,
  className,
}) => {
  return (
    <div className={cn(colSpanClasses[colSpan], "col-span-12 sm:col-span-6 flex flex-col gap-sm min-w-0", className)}>
      {children}
    </div>
  );
};

export { FooterColumn };
export type { FooterColumnProps };
