import NextLink from "next/link";
import { Chip, ChipList, cn } from "@repo/ui";

interface FilterOption {
  label: string;
  href: string;
  selected: boolean;
}

interface FilterBarProps {
  /** Accessible name, e.g. "Filter works by craft". */
  label: string;
  options: FilterOption[];
  /** Content at the end of the bar, e.g. a ViewToggle. */
  actions?: React.ReactNode;
  className?: string;
}

/** Filters as links: each option is a URL, so a filtered listing can be shared. */
const FilterBar: React.FC<FilterBarProps> = ({ label, options, actions, className }) => {
  return (
    <div className={cn("flex flex-col gap-y-sm md:flex-row md:items-center md:justify-between md:gap-x-md", className)}>
      <ChipList label={label}>
        {options.map((option) => (
          <li key={option.href}>
            <Chip
              size="md"
              label={option.label}
              href={option.href}
              selected={option.selected}
              linkComponent={NextLink}
            />
          </li>
        ))}
      </ChipList>
      {actions}
    </div>
  );
};

export default FilterBar;
export type { FilterOption };
