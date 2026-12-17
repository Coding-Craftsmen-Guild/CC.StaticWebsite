import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// Each size pairs a diameter with an initials size, so the letters stay in proportion.
const avatarVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center border border-hairline bg-background text-foreground font-medium select-none overflow-hidden",
    "rounded-full",
  ],
  {
    variants: {
      size: {
        xs: "size-8 text-xs",
        sm: "size-control-sm text-xs",
        md: "size-10 text-sm",
        lg: "size-12 text-base",
        xl: "size-14 text-lg",
        "2xl": "size-16 text-lg",
        "3xl": "size-20 text-xl",
        "4xl": "size-24 text-3xl",
      },
    },
    defaultVariants: { size: "md" },
  }
);

type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>["size"]>;

interface AvatarProps extends VariantProps<typeof avatarVariants> {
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

const Avatar: React.FC<AvatarProps> = ({ src, alt = "Avatar", name, size, className }) => {
  return (
    <span role="img" aria-label={name ?? alt} className={cn(avatarVariants({ size }), className)}>
      {/* Initials are direct text so they take the avatar's own size and color, not the global span rule. */}
      {src ? <img src={src} alt="" className="w-full h-full object-cover rounded-full" /> : getInitials(name)}
    </span>
  );
};

export { Avatar, avatarVariants };
export type { AvatarProps, AvatarSize };
