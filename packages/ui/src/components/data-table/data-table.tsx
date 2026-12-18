"use client";

import { useState } from "react";
import { cva } from "class-variance-authority";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/utils";

type DataTableAlign = "start" | "end";
type DataTableBreakpoint = "sm" | "md" | "lg" | "xl";
type DataTableSortDirection = "ascending" | "descending";

const dataTableCellVariants = cva("px-sm py-sm align-middle", {
  variants: {
    align: {
      start: "text-left",
      end: "text-right tabular-nums",
    },
    // Secondary columns drop out on narrow screens instead of forcing a sideways scroll.
    hideBelow: {
      none: "",
      sm: "hidden sm:table-cell",
      md: "hidden md:table-cell",
      lg: "hidden lg:table-cell",
      xl: "hidden xl:table-cell",
    },
  },
  defaultVariants: {
    align: "start",
    hideBelow: "none",
  },
});

const dataTableRowVariants = cva("relative border-t border-hairline transition-colors", {
  variants: {
    selected: {
      true: "bg-surface-raised",
      false: "hover:bg-surface-raised/60",
    },
  },
  defaultVariants: {
    selected: false,
  },
});

const dataTableSortButtonVariants = cva(
  "inline-flex min-h-control-xs items-center gap-2xs text-2xs font-medium uppercase tracking-label transition-colors hover:text-foreground",
  {
    variants: {
      active: {
        true: "text-foreground",
        false: "text-muted",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

interface DataTableColumn<Row> {
  key: string;
  header: string;
  cell: (row: Row) => React.ReactNode;
  /** Makes the column sortable by this value. */
  sortValue?: (row: Row) => string | number;
  align?: DataTableAlign;
  /** Hides the column below this breakpoint. */
  hideBelow?: DataTableBreakpoint;
  /** Renders the cell as the row's header (`<th scope="row">`), usually the name column. */
  rowHeader?: boolean;
}

interface DataTableSort {
  key: string;
  direction: DataTableSortDirection;
}

interface DataTableProps<Row> {
  /** Names the table for assistive technology; visually hidden. */
  caption: string;
  columns: DataTableColumn<Row>[];
  rows: Row[];
  getRowKey: (row: Row) => string;
  /** Highlights rows, e.g. those open in a preview. */
  isRowSelected?: (row: Row) => boolean;
  defaultSort?: DataTableSort;
  className?: string;
}

const compare = (a: string | number, b: string | number) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));

const sortIcon = (direction: DataTableSortDirection | undefined) => {
  if (direction === "ascending") return <ArrowUp size={12} aria-hidden="true" />;
  if (direction === "descending") return <ArrowDown size={12} aria-hidden="true" />;
  return <ChevronsUpDown size={12} aria-hidden="true" className="opacity-50" />;
};

/**
 * A data table with sortable columns. It has no row click of its own: to make a whole row
 * clickable, put one button or link in a cell with `after:absolute after:inset-0` (the row is
 * `relative`), so the row has a single, named control.
 */
function DataTable<Row>({
  caption,
  columns,
  rows,
  getRowKey,
  isRowSelected,
  defaultSort,
  className,
}: DataTableProps<Row>) {
  const [sort, setSort] = useState<DataTableSort | undefined>(defaultSort);

  const sortColumn = columns.find((column) => column.key === sort?.key && column.sortValue);
  const sorted = sortColumn?.sortValue
    ? [...rows].sort((a, b) => {
        const order = compare(sortColumn.sortValue!(a), sortColumn.sortValue!(b));
        return sort?.direction === "descending" ? -order : order;
      })
    : rows;

  const toggleSort = (column: DataTableColumn<Row>) => {
    setSort((current) => ({
      key: column.key,
      // A new column starts with the order people expect: names A–Z, numbers largest first.
      direction:
        current?.key === column.key
          ? current.direction === "ascending"
            ? "descending"
            : "ascending"
          : column.align === "end"
            ? "descending"
            : "ascending",
    }));
  };

  return (
    <div className={cn("overflow-x-auto overflow-y-hidden rounded-sm border border-hairline", className)}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const direction = sort?.key === column.key ? sort.direction : undefined;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={column.sortValue ? (direction ?? "none") : undefined}
                  className={cn(
                    dataTableCellVariants({ align: column.align, hideBelow: column.hideBelow }),
                    "py-xs text-2xs font-medium uppercase tracking-label text-muted whitespace-nowrap",
                  )}
                >
                  {column.sortValue ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column)}
                      className={dataTableSortButtonVariants({ active: Boolean(direction) })}
                    >
                      {column.header}
                      {sortIcon(direction)}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr
              key={getRowKey(row)}
              data-selected={isRowSelected?.(row) || undefined}
              className={dataTableRowVariants({ selected: Boolean(isRowSelected?.(row)) })}
            >
              {columns.map((column) => {
                const Cell = column.rowHeader ? "th" : "td";
                return (
                  <Cell
                    key={column.key}
                    scope={column.rowHeader ? "row" : undefined}
                    className={cn(
                      dataTableCellVariants({ align: column.align, hideBelow: column.hideBelow }),
                      column.rowHeader && "font-normal",
                    )}
                  >
                    {column.cell(row)}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { DataTable, dataTableCellVariants, dataTableRowVariants, dataTableSortButtonVariants };
export type { DataTableAlign, DataTableBreakpoint, DataTableColumn, DataTableProps, DataTableSort, DataTableSortDirection };
