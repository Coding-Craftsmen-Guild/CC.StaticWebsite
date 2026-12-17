import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";
import { Chip, ChipList } from "../chip/chip";

interface FilterBarOption {
  label: string;
  href: string;
  selected: boolean;
}

interface FilterBarProps {
  /** Accessible name, e.g. "Filter works by craft". */
  label: string;
  options: FilterBarOption[];
  /** Content at the end of the bar, e.g. a ViewToggle. */
  actions?: React.ReactNode;
  linkComponent?: LinkComponent;
  className?: string;
}

/** Single-choice filters as links: each option is a URL, so a filtered listing can be shared. */
const FilterBar: React.FC<FilterBarProps> = ({
  label,
  options,
  actions,
  linkComponent = DefaultLink,
  className,
}) => {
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
              linkComponent={linkComponent}
            />
          </li>
        ))}
      </ChipList>
      {actions}
    </div>
  );
};

export { FilterBar };
export type { FilterBarProps, FilterBarOption };
