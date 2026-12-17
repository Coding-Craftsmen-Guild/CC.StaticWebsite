import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface FaqListItem {
  question: string;
  answer: string;
}

interface FaqListProps {
  items: FaqListItem[];
  /** Heading level of each question. */
  as?: "h3" | "h4";
  className?: string;
}

/**
 * Questions that open to show their answer: native `<details>` / `<summary>`,
 * so it works without JavaScript and with the keyboard. Hairline rules between items.
 */
const FaqList: React.FC<FaqListProps> = ({ items, as: Heading = "h3", className }) => {
  return (
    <div className={cn("flex flex-col border-t border-hairline", className)}>
      {items.map((item) => (
        <details key={item.question} className="group border-b border-hairline">
          {/* The webkit marker selector hides Safari's own disclosure triangle. */}
          <summary className="flex min-h-control-lg cursor-pointer list-none items-center justify-between gap-md py-sm [&::-webkit-details-marker]:hidden">
            <Heading className="text-lg">{item.question}</Heading>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 text-brand-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="max-w-measure pb-md text-sm">{item.answer}</p>
        </details>
      ))}
    </div>
  );
};

export { FaqList };
export type { FaqListProps, FaqListItem };
