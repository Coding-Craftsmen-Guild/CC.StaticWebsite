import { cn } from "../../lib/utils";

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  className?: string;
}

function getInitials(name?: string) {
  if (!name) return "?";
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0]![0]?.toUpperCase() ?? "?";
  return (words[0]![0]! + words[words.length - 1]![0]!).toUpperCase();
}

const Avatar: React.FC<AvatarProps> = ({ src, alt = "Avatar", name, className }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center border border-brand-primary/30 bg-brand-primary/10 text-foreground font-semibold select-none overflow-hidden",
        "rounded-full",
        className
      )}
      aria-label={name ?? alt}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover rounded-full" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </span>
  );
};

export { Avatar };
export type { AvatarProps };
