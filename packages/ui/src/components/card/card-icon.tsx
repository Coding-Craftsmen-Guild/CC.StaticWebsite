import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface CardIconProps {
  children: ReactNode;
  className?: string;
}

const CardIcon: React.FC<CardIconProps> = ({ children, className }) => (
  <div
    className={cn(
      "flex h-fit w-fit items-center justify-center text-brand-primary",
      className
    )}
  >
    {children}
  </div>
);

export { CardIcon };
export type { CardIconProps };
