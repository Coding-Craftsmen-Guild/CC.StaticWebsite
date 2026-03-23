import { cn } from "../../lib/utils";

interface FooterCopyrightProps {
  children: React.ReactNode;
  className?: string;
}

const FooterCopyright: React.FC<FooterCopyrightProps> = ({ children, className }) => {
  return (
    <p className={cn("text-xs text-foreground-light/50", className)}>{children}</p>
  );
};

export { FooterCopyright };
export type { FooterCopyrightProps };
