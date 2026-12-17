import type { MeterListItem } from "./meter-list";

interface MeterSource {
  label: string;
  /** The raw amount; bars are measured against the largest one. */
  amount: number;
  display: string;
}

/** Turns raw amounts into `MeterList` items, each bar a share of the largest amount. */
const toMeters = (sources: MeterSource[]): MeterListItem[] => {
  const largest = Math.max(1, ...sources.map((source) => source.amount));
  return sources.map(({ label, amount, display }) => ({
    label,
    value: (amount / largest) * 100,
    display,
  }));
};

export { toMeters };
export type { MeterSource };
