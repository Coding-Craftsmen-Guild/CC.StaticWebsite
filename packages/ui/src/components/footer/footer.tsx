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
      <GridRowContainer bgColor={"background"} border={"top"} texture={false} className={cn("py-xl gap-y-xl sm:gap-x-md", className)}>
        {children}
      </GridRowContainer>
    </footer>
  );
};

export { Footer };
export type { FooterProps };
