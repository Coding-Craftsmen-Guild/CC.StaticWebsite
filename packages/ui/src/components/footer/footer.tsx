import { cn } from "../../lib/utils";
import { GridRowContainer } from "../container";

interface FooterProps {
  children: React.ReactNode;
  className?: string;
}

const Footer: React.FC<FooterProps> = ({
  children,
  className,
}) => {
  return (
    <footer>
      <GridRowContainer bgColor={"background"} border={"top"} className={cn(className, "py-xl gap-x-md gap-y-xl")}>
          {children}
      </GridRowContainer>
    </footer>
  );
};

export { Footer };
export type { FooterProps };
