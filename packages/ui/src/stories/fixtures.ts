/* Sample data for stories only. Not exported from the package barrel. */

interface SampleWork {
  slug: string;
  title: string;
  summary: string;
  client: string;
  year: number;
  craft: string;
  industry: string;
  image?: string;
}

const sampleWorks: SampleWork[] = [
  {
    slug: "ledger-rebuild",
    title: "Rebuilding a trading ledger",
    summary: "Event-sourced ledger that replaced a nightly batch with real-time positions.",
    client: "Northwind Capital",
    year: 2025,
    craft: "Backend",
    industry: "Finance",
    image: "/imagery/swordsmith.webp",
  },
  {
    slug: "clinic-portal",
    title: "A patient portal clinicians trust",
    summary: "Accessible booking and records portal, rolled out to 40 clinics.",
    client: "Meridian Health",
    year: 2024,
    craft: "Frontend",
    industry: "Healthcare",
    image: "/imagery/violin.webp",
  },
  {
    slug: "fleet-telemetry",
    title: "Fleet telemetry at the edge",
    summary: "Streaming pipeline that cut sensor-to-dashboard latency from minutes to seconds.",
    client: "Harbor Logistics",
    year: 2025,
    craft: "Data",
    industry: "Logistics",
    image: "/imagery/watchmaking.webp",
  },
  {
    slug: "checkout-redesign",
    title: "Checkout without friction",
    summary: "Redesigned checkout flow and payment integration for a growing retailer.",
    client: "Alder & Co.",
    year: 2023,
    craft: "Frontend",
    industry: "Retail",
  },
];

const samplePeople = [
  { name: "Ada Okafor", src: "/imagery/craftsman.png", href: "#ada" },
  { name: "Mateo Ruiz", href: "#mateo" },
  { name: "Lin Wei", src: "/imagery/musashi.png", href: "#lin" },
  { name: "Sara Novak", href: "#sara" },
  { name: "Jonas Berg", href: "#jonas" },
  { name: "Priya Shah", href: "#priya" },
];

const uniqueOptions = (values: string[]) =>
  [...new Set(values)].sort().map((value) => ({
    value,
    label: value,
    count: values.filter((item) => item === value).length,
  }));

const craftOptions = uniqueOptions(sampleWorks.map((work) => work.craft));
const industryOptions = uniqueOptions(sampleWorks.map((work) => work.industry));

export { sampleWorks, samplePeople, craftOptions, industryOptions };
export type { SampleWork };
