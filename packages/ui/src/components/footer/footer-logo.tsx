import { cn } from "../../lib/utils";

interface FooterLogoProps {
  component: React.ComponentType<{ className?: string }>;
  title: string;
  className?: string;
}

const FooterLogo: React.FC<FooterLogoProps> = ({ component: Component, title, className }) => {
  return (
    <div className={cn("flex items-center gap-sm", className)}>
      <Component className="h-8 w-auto" />
      <span className="text-xs font-medium uppercase tracking-label text-foreground">{title}</span>
    </div>
  );
};

export { FooterLogo };
export type { FooterLogoProps };
