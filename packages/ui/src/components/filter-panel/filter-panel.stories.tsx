import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { craftOptions, industryOptions } from "../../stories/fixtures";
import { FilterPanel, type FilterPanelProps, type FilterSelection } from "./filter-panel";

/** Keeps query and selection in local state; the web app keeps them in the URL (`useListingQuery`). */
const StatefulFilterPanel: React.FC<FilterPanelProps> = (props) => {
  const [query, setQuery] = useState(props.query);
  const [selection, setSelection] = useState<FilterSelection>(props.selection);

  return (
    <FilterPanel
      {...props}
      query={query}
      onQueryChange={(next) => {
        setQuery(next);
        props.onQueryChange(next);
      }}
      selection={selection}
      onFacetChange={(key, value) => {
        setSelection((current) => ({ ...current, [key]: value }));
        props.onFacetChange(key, value);
      }}
      onClear={() => {
        setQuery("");
        setSelection({});
        props.onClear();
      }}
    />
  );
};

const facets = [
  { key: "craft", label: "Craft", options: craftOptions },
  { key: "industry", label: "Industry", options: industryOptions },
  { key: "year", label: "Year", options: ["2023", "2024", "2025"].map((year) => ({ value: year, label: year })) },
];

const meta = {
  title: "Filters/FilterPanel",
  component: FilterPanel,
  tags: ["autodocs"],
  args: {
    label: "Filter works",
    searchLabel: "Search works",
    placeholder: "Search by title, client or technology",
    query: "",
    facets,
    selection: {},
    count: 3,
    pending: false,
    onQueryChange: () => {},
    onFacetChange: () => {},
    onClear: () => {},
  },
  argTypes: {
    count: { control: "inline-radio", options: [3, 4] },
  },
  render: (args) => <StatefulFilterPanel {...args} />,
  decorators: [
    (Story) => (
      <div className="min-h-listbox">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilterPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Something set: "Clear filters" shows; it clears everything and returns focus to the search box. */
export const WithSlotsAndActions: Story = {
  args: { query: "ledger", selection: { craft: ["Backend"] } },
};

/** Results updating: `aria-busy` on the `<search>` landmark. */
export const Loading: Story = {
  args: { query: "tele", pending: true },
};

/** Four facets use the 2 × 2 → 4 grid. */
export const FourFacets: Story = {
  args: {
    count: 4,
    facets: [...facets, { key: "team", label: "Team size", options: [{ value: "small", label: "1–3" }] }],
  },
};

/** Facets with no options yet: the dropdowns open on their empty text. */
export const PartialDraftData: Story = {
  args: { facets: facets.map((facet) => ({ ...facet, options: [] })) },
};
