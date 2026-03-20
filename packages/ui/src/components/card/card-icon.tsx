import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface CardIconProps {
  children: ReactNode;
  className?: string;
}

const CardIcon: React.FC<CardIconProps> = ({ children, className }) => (
  <div
    className={cn(
      "rounded-md bg-brand-primary/10 backdrop-blur-sm w-fit h-fit",
      "border border-brand-primary/30 flex items-center justify-center text-brand-primary p-sm",
      className
    )}
  >
    {children}
  </div>
);

export { CardIcon };
export type { CardIconProps };
