import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertTriangle, SearchX, ShieldCheck } from "lucide-react";
import { Button } from "../components/button/button";
import { Card } from "../components/card/card";
import { CardContent } from "../components/card/card-content";
import { CardCtaLink } from "../components/card/card-cta-link";
import { CardImage } from "../components/card/card-image";
import { CardMeta } from "../components/card/card-meta";
import { CardOverlay } from "../components/card/card-overlay";
import { CardGrid } from "../components/card-grid/card-grid";
import { EmptyState } from "../components/empty-state/empty-state";
import { FilterPanel, type FilterSelection } from "../components/filter-panel/filter-panel";
import { Tag } from "../components/tag/tag";
import { resultCount } from "../lib/format";
import { craftOptions, industryOptions, sampleWorks, type SampleWork } from "./fixtures";

interface FilterableListingProps {
  works: SampleWork[];
  initialQuery?: string;
  initialSelection?: FilterSelection;
  /** Results are updating. */
  pending?: boolean;
  /** The listing failed to load. */
  error?: boolean;
}

const fallback = <ShieldCheck size={48} aria-hidden="true" className="text-brand-primary" />;

const matches = (work: SampleWork, query: string, selection: FilterSelection) => {
  const text = `${work.title} ${work.summary} ${work.client}`.toLowerCase();
  const crafts = selection.craft ?? [];
  const industries = selection.industry ?? [];
  return (
    text.includes(query.trim().toLowerCase()) &&
    (crafts.length === 0 || crafts.includes(work.craft)) &&
    (industries.length === 0 || industries.includes(work.industry))
  );
};

/**
 * The /works page pattern: FilterPanel over a CardGrid of cards, a live result count, and an
 * EmptyState with a reset action when nothing matches.
 */
const FilterableListing: React.FC<FilterableListingProps> = ({
  works,
  initialQuery = "",
  initialSelection = {},
  pending = false,
  error = false,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [selection, setSelection] = useState<FilterSelection>(initialSelection);
  const shown = works.filter((work) => matches(work, query, selection));
  const filtered = Boolean(query.trim()) || Object.values(selection).some((values) => values.length > 0);
  const clear = () => {
    setQuery("");
    setSelection({});
  };

  return (
    <div className="flex flex-col gap-md">
      <FilterPanel
        label="Filter works"
        searchLabel="Search works"
        placeholder="Search by title or client"
        query={query}
        onQueryChange={setQuery}
        facets={[
          { key: "craft", label: "Craft", options: craftOptions },
          { key: "industry", label: "Industry", options: industryOptions },
        ]}
        selection={selection}
        onFacetChange={(key, value) => setSelection((current) => ({ ...current, [key]: value }))}
        onClear={clear}
        pending={pending}
      />
      {error ? (
        <EmptyState
          as="h3"
          icon={<AlertTriangle size={32} />}
          title="Works could not be loaded"
          description="Check your connection and try again."
          action={
            <Button size="sm" color="neutral">
              Try again
            </Button>
          }
        />
      ) : (
        <>
          <p role="status" className="text-sm text-muted">
            {resultCount(shown.length, works.length, filtered, "engagement")}
          </p>
          {shown.length > 0 ? (
            <CardGrid>
              {shown.map((work) => (
                <Card key={work.slug} interactive>
                  <CardOverlay>
                    <Tag variant="small" label={work.craft} />
                  </CardOverlay>
                  <CardImage src={work.image} fallback={fallback} />
                  <CardMeta>
                    {work.client} · {work.year}
                  </CardMeta>
                  <CardContent title={work.title} description={work.summary} />
                  <CardCtaLink label="Read the case study" href={`#${work.slug}`} context={work.title} />
                </Card>
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              as="h3"
              icon={<SearchX size={32} />}
              title="No works match these filters"
              description="Try fewer filters or a different search."
              action={
                <Button size="sm" onClick={clear}>
                  Clear filters
                </Button>
              }
            />
          )}
        </>
      )}
    </div>
  );
};

const meta = {
  title: "Patterns/Filterable listing",
  component: FilterableListing,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { works: sampleWorks },
  argTypes: { works: { control: false } },
} satisfies Meta<typeof FilterableListing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A search and a facet set: the count reads "N of M" and "Clear filters" shows. */
export const WithSlotsAndActions: Story = {
  args: { initialSelection: { craft: ["Frontend"] } },
};

export const Loading: Story = {
  args: { initialQuery: "fleet", pending: true },
};

/** Filtered to nothing: EmptyState with a reset action. */
export const Empty: Story = {
  args: { initialQuery: "quantum" },
};

export const Error: Story = {
  args: { error: true },
};

/** Draft works without images: every card shows the image fallback. */
export const PartialDraftData: Story = {
  args: { works: sampleWorks.map(({ image: _image, ...work }) => work) },
};
