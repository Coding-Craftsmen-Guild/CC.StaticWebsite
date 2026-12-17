import { cn } from "../../lib/utils";

interface TimelineItem {
  /** Text, or a link to the entry. */
  title: React.ReactNode;
  /** Secondary line, e.g. the organization. */
  subtitle?: string;
  /** Small caps meta, e.g. the period. */
  meta?: string;
  description?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  /** Heading element for each title. The visual size stays `text-lg`. */
  as?: "h2" | "h3" | "h4" | "h5";
  className?: string;
}

/** A vertical list of dated entries, joined by a hairline: experience, history, activity. */
const Timeline: React.FC<TimelineProps> = ({ items, as: Heading = "h3", className }) => {
  return (
    <ol className={cn("flex flex-col list-none", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-sm">
          <div aria-hidden="true" className="flex flex-col items-center pt-xs">
            <span className="size-2 shrink-0 rounded-full border border-brand-primary" />
            {i < items.length - 1 && <span className="w-px flex-1 bg-hairline" />}
          </div>
          <div className="flex flex-col gap-2xs pb-md">
            {item.meta && <p className="text-2xs uppercase tracking-label text-muted">{item.meta}</p>}
            <Heading className="text-lg">{item.title}</Heading>
            {item.subtitle && <p className="text-sm text-foreground-light">{item.subtitle}</p>}
            {item.description && <p className="text-sm max-w-measure">{item.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
};

export { Timeline };
export type { TimelineProps, TimelineItem };
