import { cn } from "../../lib/utils";

interface FooterTextProps {
  children: React.ReactNode;
  className?: string;
}

const FooterText: React.FC<FooterTextProps> = ({ children, className }) => {
  return (
    <p className={cn("text-sm", className)}>{children}</p>
  );
};

export { FooterText };
export type { FooterTextProps };
