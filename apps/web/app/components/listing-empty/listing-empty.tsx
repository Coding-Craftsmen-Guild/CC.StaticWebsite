import { Button, EmptyState } from "@repo/ui";
import ShallowLink from "../shallow-link";

interface ListingEmptyProps {
  title: string;
  description?: string;
  /** The unfiltered listing. On the same page it is applied without a server request. */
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
        <ShallowLink href={resetHref}>{resetLabel}</ShallowLink>
      </Button>
    }
  />
);

export default ListingEmpty;
