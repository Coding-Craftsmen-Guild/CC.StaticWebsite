import { cn } from "../../lib/utils";

interface CardImageProps {
  src?: string;
  alt?: string;
  className?: string;
}

const CardImage: React.FC<CardImageProps> = ({ src, alt = "", className }) => (
  <div className={cn("rounded-md w-full h-48 overflow-hidden relative", className)}>
    {src ? (
      <img src={src} alt={alt} className="object-cover w-full h-full" />
    ) : (
      <div className="-z-10 absolute inset-0 flex items-center justify-center bg-linear-to-br from-background to-brand-secondary">
        <img src="/imagery/logo.png" alt={alt} className="h-16 w-16" />
      </div>
    )}
  </div>
);

export { CardImage };
export type { CardImageProps };
