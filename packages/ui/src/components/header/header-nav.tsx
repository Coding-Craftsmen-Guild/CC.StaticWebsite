import { cn } from "../../lib/utils";

interface HeaderNavProps {
  children: React.ReactNode;
  className?: string;
}

const HeaderNav: React.FC<HeaderNavProps> = ({ children, className }) => {
  return (
    <nav className={cn("flex items-center gap-xs", className)}>
      {children}
    </nav>
  );
};

export { HeaderNav };
export type { HeaderNavProps };
