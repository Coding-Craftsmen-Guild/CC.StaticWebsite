import { cn } from "../../lib/utils";

interface FooterLogoProps {
  component: React.ComponentType<{ className?: string }>;
  title: string;
  className?: string;
}

const FooterLogo: React.FC<FooterLogoProps> = ({ component: Component, title, className }) => {
  return (
    <div className={cn("flex items-center gap-xs", className)}>
      <Component className="h-8 w-auto" />
      <span className="text-base text-foreground font-semibold">{title}</span>
    </div>
  );
};

export { FooterLogo };
export type { FooterLogoProps };
