import { cn } from "../../lib/utils";
import { colSpanClasses, type ResponsiveColSpan } from "../../lib/col-span";

interface GridColumnContainerProps {
  /**
   * Columns to span on the 12-track grid. A number collapses to the full row below `md`
   * (`colSpan={6}` → `col-span-12 md:col-span-6`). Pass an object to set breakpoints:
   * `colSpan={{ md: 6, lg: 4 }}`.
   */
  colSpan?: ResponsiveColSpan;
  className?: string;
  children: React.ReactNode;
}

const GridColumnContainer: React.FC<GridColumnContainerProps> = ({
  colSpan = 12,
  className,
  children,
}) => (
  <div className={cn("min-w-0", colSpanClasses(colSpan), className)}>
    {children}
  </div>
);

export { GridColumnContainer };
export type { GridColumnContainerProps };
