import { cn } from "../../lib/utils";

interface CardContentProps {
  title?: string;
  description?: string;
  className?: string;
}

const CardContent: React.FC<CardContentProps> = ({ title, description, className }) => (
  <div className={cn("flex flex-col gap-xs", className)}>
    <h4>{title}</h4>
    <p className="text-sm">{description}</p>
  </div>
);

export { CardContent };
export type { CardContentProps };
