import NextLink from "next/link";
import { Button } from "@repo/ui";
import type { ButtonData } from "../../data/page-content";

interface DataButtonProps {
  button: ButtonData;
}

/** A `ButtonData` entry as a button: a link when it has `href`, the icon after the label. */
const DataButton: React.FC<DataButtonProps> = ({ button }) => {
  const Icon = button.icon;
  const content = (
    <>
      {button.label}
      {Icon && <Icon size={15} aria-hidden="true" />}
    </>
  );

  return button.href ? (
    <Button asChild color={button.color} variant={button.variant}>
      <NextLink href={button.href}>{content}</NextLink>
    </Button>
  ) : (
    <Button color={button.color} variant={button.variant}>
      {content}
    </Button>
  );
};

export default DataButton;
