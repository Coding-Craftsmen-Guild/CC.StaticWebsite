import NextLink from "next/link";
import { Button, EmptyState } from "@repo/ui";

interface ListingEmptyProps {
  title: string;
  description?: string;
  /** The unfiltered listing. */
  resetHref: string;
  resetLabel: string;
}

/** A listing whose filters match nothing: an h3 empty state with a link back to the full list. */
const ListingEmpty: React.FC<ListingEmptyProps> = ({ title, description, resetHref, resetLabel }) => (
  <EmptyState
    as="h3"
    title={title}
    description={description}
    action={
      <Button asChild size="sm">
        <NextLink href={resetHref}>{resetLabel}</NextLink>
      </Button>
    }
  />
);

export default ListingEmpty;
