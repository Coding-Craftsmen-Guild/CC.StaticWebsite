import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// A wall of names in hairline cells: certifications, partner badges, client names.
// Columns step up with the screen; `columns` sets the widest layout.
const logoWallVariants = cva("grid grid-cols-2 gap-xs list-none", {
  variants: {
    columns: {
      3: "md:grid-cols-3",
      4: "md:grid-cols-3 lg:grid-cols-4",
      6: "md:grid-cols-3 lg:grid-cols-6",
    },
  },
  defaultVariants: {
    columns: 3,
  },
});

interface LogoWallItem {
  name: string;
  /** Small line under the name, e.g. the issuer or the industry. */
  detail?: string;
  /** A logo or icon above the name. Decorative: the name carries the meaning. */
  mark?: React.ReactNode;
}

interface LogoWallProps extends VariantProps<typeof logoWallVariants> {
  items: LogoWallItem[];
  /** Accessible name of the list. */
  label: string;
  className?: string;
}

/** Certifications, partner badges or client names as a grid of quiet cells. A `<ul>`. */
const LogoWall: React.FC<LogoWallProps> = ({ items, label, columns, className }) => {
  return (
    <ul aria-label={label} className={cn(logoWallVariants({ columns }), className)}>
      {items.map((item) => (
        <li
          key={item.name}
          className="flex flex-col items-center justify-center gap-xs rounded-sm border border-hairline p-md text-center"
        >
          {item.mark && (
            <span aria-hidden="true" className="text-brand-primary">
              {item.mark}
            </span>
          )}
          <span className="text-xs uppercase tracking-label text-foreground">{item.name}</span>
          {item.detail && <span className="text-xs text-muted">{item.detail}</span>}
        </li>
      ))}
    </ul>
  );
};

export { LogoWall, logoWallVariants };
export type { LogoWallProps, LogoWallItem };
