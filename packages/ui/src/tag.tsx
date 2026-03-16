export interface TagProps {
  label: string;
  className?: string;
}

export const Tag = ({ label, className }: TagProps) => {
  const combinedClassName = [
    "inline-flex items-center gap-xs px-sm py-xs rounded-full border",
    "text-xs font-semibold uppercase tracking-wider",
    "border-brand-secondary text-brand-secondary dark:border-brand-primary dark:text-brand-primary",
    className
  ].filter(Boolean).join(" ");

  return (
    <div className={combinedClassName}>
      <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-brand-secondary dark:bg-brand-primary" />
      <span>{label}</span>
    </div>
  );
};
