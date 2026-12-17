import { cn } from "../../lib/utils";
import { CountUp } from "../count-up/count-up";
import { MeterBar } from "./meter-bar";

interface MeterListItem {
  label: string;
  /** 0–100. Sets the bar length, rounded to 5%. */
  value: number;
  /** The figure shown, e.g. "99.98%" or "4.8 / 5". */
  display: string;
}

interface MeterListProps {
  items: MeterListItem[];
  className?: string;
}

// Bar lengths in 5% steps, so every class is a static string Tailwind can find.
const fillWidths: Record<number, string> = {
  0: "w-0",
  1: "w-1/20",
  2: "w-2/20",
  3: "w-3/20",
  4: "w-4/20",
  5: "w-5/20",
  6: "w-6/20",
  7: "w-7/20",
  8: "w-8/20",
  9: "w-9/20",
  10: "w-10/20",
  11: "w-11/20",
  12: "w-12/20",
  13: "w-13/20",
  14: "w-14/20",
  15: "w-15/20",
  16: "w-16/20",
  17: "w-17/20",
  18: "w-18/20",
  19: "w-19/20",
  20: "w-full",
};

const toStep = (value: number) => Math.round(Math.min(100, Math.max(0, value)) / 5);

/**
 * Figures with a bar: a label and value over a hairline track with a thin accent fill.
 * A `<dl>`; the bar is decorative, the value carries the meaning. Bars grow and values count up on first view.
 */
const MeterList: React.FC<MeterListProps> = ({ items, className }) => {
  return (
    <dl className={cn("flex flex-col gap-md", className)}>
      {items.map((item, index) => (
        // A `<dl>` row may only hold dt / dd, so the bar sits inside the dd and is placed under the
        // whole row: `pb-xs` is the gap above it, `mb-2xs` reserves its height.
        <div key={item.label} className="relative flex items-baseline justify-between gap-sm pb-xs mb-2xs">
          <dt className="text-sm text-foreground-light">{item.label}</dt>
          <dd className="text-xl font-light text-foreground tabular-nums">
            <CountUp value={item.display} step={Math.min(index, 5) as 0 | 1 | 2 | 3 | 4 | 5} />
            <div aria-hidden="true" className="absolute inset-x-0 top-full h-2xs rounded-sm bg-hairline">
              <MeterBar widthClassName={fillWidths[toStep(item.value)] ?? "w-0"} index={index} />
            </div>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export { MeterList };
export type { MeterListProps, MeterListItem };
