import { twMerge } from "tailwind-merge";

export interface TagProps {
  label: string;
  className?: string;
}

export const Tag = ({ label, className }: TagProps) => {
  return (
    <div className={twMerge(
      "inline-flex items-center gap-xs px-sm py-xs rounded-full border w-fit",
      "text-xs font-semibold uppercase tracking-wider",
      "border-brand-primary/30 text-brand-primary",
      "bg-brand-primary/10 backdrop-blur-sm shadow-lg",
      className
    )}>
      <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-brand-primary" />
      <span>{label}</span>
    </div>
  );
};
