import { cn } from "../../lib/utils";

interface CardImageProps {
  src?: string;
  alt?: string;
  /** Intrinsic size of the image, used to reserve space and avoid layout shift. */
  width?: number;
  height?: number;
  /** Rendered when there is no `src`, e.g. the app's logo. Sits on the brand gradient. */
  fallback?: React.ReactNode;
  className?: string;
}

const CardImage: React.FC<CardImageProps> = ({
  src,
  alt = "",
  width = 640,
  height = 384,
  fallback,
  className,
}) => {
  return (
    <div className={cn("rounded-md w-full h-48 overflow-hidden relative", className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="object-cover w-full h-full"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-background to-brand-primary/40">
          {fallback}
        </div>
      )}
    </div>
  );
};

export { CardImage };
export type { CardImageProps };
