import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Carousel3D } from "../carousel";
import type { LogoWallItem } from "../logo-wall";

// Width of the strip. `bleed` breaks out of the page container to the full window width and
// fades the edges, so the logos glide in and out of view.
const logoCarouselVariants = cva("", {
  variants: {
    bleed: {
      true: "relative left-1/2 w-screen -translate-x-1/2 [&_.swiper]:mask-x-from-85% [&_.swiper]:mask-x-to-100%",
      false: "w-full",
    },
  },
  defaultVariants: {
    bleed: false,
  },
});

interface LogoCarouselProps extends VariantProps<typeof logoCarouselVariants> {
  /** Name, optional detail line and optional mark: a client logo or image, a badge icon. */
  items: LogoWallItem[];
  /** Accessible name of the carousel. */
  label: string;
  /** Logos visible from `lg` up. Default 5. */
  slidesPerView?: number;
  /** Milliseconds each logo takes to pass one slot. Default 6000: a slow glide. */
  speed?: number;
  className?: string;
}

/**
 * Certifications, partner badges or clients on the 3D carousel, gliding in a slow endless loop.
 * Pauses on hover and focus, has a pause button, and stands still under reduced motion.
 */
const LogoCarousel: React.FC<LogoCarouselProps> = ({
  items,
  label,
  slidesPerView = 5,
  speed = 6000,
  bleed,
  className,
}) => {
  return (
    <Carousel3D
      autoplay
      continuous
      autoplaySpeed={speed}
      slidesPerView={slidesPerView}
      label={label}
      className={cn(logoCarouselVariants({ bleed }), className)}
    >
      {items.map((item) => (
        <div
          key={item.name}
          className="flex min-h-3xl flex-col items-center justify-center gap-xs rounded-sm border border-hairline bg-background-elevated p-md text-center"
        >
          {item.mark && (
            <span aria-hidden="true" className="flex items-center justify-center text-brand-primary">
              {item.mark}
            </span>
          )}
          <span className="text-xs uppercase tracking-label text-foreground">{item.name}</span>
          {item.detail && <span className="text-xs text-foreground-light">{item.detail}</span>}
        </div>
      ))}
    </Carousel3D>
  );
};

export { LogoCarousel, logoCarouselVariants };
export type { LogoCarouselProps };
