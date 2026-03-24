import { cn } from "../../lib/utils";
import { GridRowContainer } from "../container";

interface HeaderProps {
  children: React.ReactNode;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ children, className }) => {
  return (
    <header className="sticky top-0 z-50 bg-background-elevated/80 backdrop-blur-sm">
      <GridRowContainer
        border="bottom"
        className={cn("flex items-center justify-between py-xs h-header", className)}
      >
        {children}
      </GridRowContainer>
    </header>
  );
};

export { Header };
export type { HeaderProps };
