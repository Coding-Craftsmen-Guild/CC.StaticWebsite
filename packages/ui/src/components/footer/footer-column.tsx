import { cn } from "../../lib/utils";
import { colSpanClasses, type ResponsiveColSpan } from "../../lib/col-span";

interface FooterColumnProps {
  /**
   * Columns from `md` up. A number below 12 also takes half the row at `sm`
   * and the full row below it. Pass an object to set breakpoints yourself.
   */
  colSpan?: ResponsiveColSpan;
  children: React.ReactNode;
  className?: string;
}

const FooterColumn: React.FC<FooterColumnProps> = ({
  colSpan = 3,
  children,
  className,
}) => {
  const span = typeof colSpan === "number" && colSpan !== 12 ? { sm: 6 as const, md: colSpan } : colSpan;
  return (
    <div className={cn("flex flex-col gap-sm min-w-0", colSpanClasses(span), className)}>
      {children}
    </div>
  );
};

export { FooterColumn };
export type { FooterColumnProps };
