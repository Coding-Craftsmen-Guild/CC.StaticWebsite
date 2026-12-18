"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { EASE_OUT } from "../../lib/motion";
import { Button } from "../button";
import { Lightbox } from "../lightbox";

interface GalleryImage {
  src: string;
  /** Describes the picture. Read on the thumbnail button and shown as the caption in the popup. */
  alt: string;
}

interface GalleryImageRenderOptions {
  /** Sizing and fit classes for the picture; it fills its (relative) frame. */
  className: string;
  /** A `sizes` hint for responsive images. */
  sizes: string;
  /** Empty on thumbnails (the button carries the name), the image's alt in the popup. */
  alt: string;
}

interface GalleryProps {
  images: GalleryImage[];
  /** Accessible name of the thumbnail list and of the popup, e.g. "Project gallery". */
  label: string;
  /** How many thumbnails show; the last one says how many more there are. Default 5. */
  visible?: number;
  /** Draws one picture, e.g. with next/image `fill`. Default: a plain lazy `<img>`. */
  renderImage?: (image: GalleryImage, options: GalleryImageRenderOptions) => React.ReactNode;
  previousLabel?: string;
  nextLabel?: string;
  closeLabel?: string;
  className?: string;
}

const galleryThumbVariants = cva(
  "group relative block w-full overflow-hidden rounded-sm border border-hairline bg-background-elevated",
  {
    variants: {
      lead: {
        // The first picture is large: wide on phones, two by two cells from md.
        true: "aspect-video md:aspect-auto md:h-full",
        false: "aspect-square",
      },
    },
    defaultVariants: { lead: false },
  }
);

const defaultRenderImage = (image: GalleryImage, { className, alt }: GalleryImageRenderOptions) => (
  <img src={image.src} alt={alt} loading="lazy" className={className} />
);

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -48 }),
};

/**
 * A few pictures as thumbnails (a large first one, then a grid); a click opens the whole set in a
 * `Lightbox` with previous/next buttons, the arrow keys and a counter. The last visible thumbnail
 * says how many more there are. Client component.
 */
const Gallery: React.FC<GalleryProps> = ({
  images,
  label,
  visible = 5,
  renderImage = defaultRenderImage,
  previousLabel = "Previous image",
  nextLabel = "Next image",
  closeLabel,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [[index, direction], setPosition] = useState<[number, number]>([0, 0]);
  const count = images.length;
  const shown = images.slice(0, visible);
  const hidden = count - shown.length;

  const step = useCallback(
    (delta: number) => setPosition(([current]) => [(current + delta + count) % count, delta]),
    [count]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = images[index];

  return (
    <>
      <ul aria-label={label} className={cn("grid grid-cols-2 gap-xs md:grid-cols-4", className)}>
        {shown.map((image, position) => {
          const lead = position === 0;
          const more = position === shown.length - 1 && hidden > 0;
          return (
            <li key={image.src} className={cn(lead && "col-span-2 md:row-span-2")}>
              <button
                type="button"
                aria-label={
                  more
                    ? `Open image ${position + 1} of ${count}, ${image.alt} (${hidden} more)`
                    : `Open image ${position + 1} of ${count}, ${image.alt}`
                }
                className={galleryThumbVariants({ lead })}
                onClick={() => {
                  setPosition([position, 0]);
                  setOpen(true);
                }}
              >
                {renderImage(image, {
                  alt: "",
                  sizes: lead ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw",
                  className:
                    "absolute inset-0 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105",
                })}
                {more && (
                  // Always over a dark scrim, so it takes the media palette in both themes.
                  <span
                    data-has-background
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center bg-media-scrim text-2xl font-light text-foreground"
                  >
                    +{hidden}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox open={open} onClose={() => setOpen(false)} label={label} closeLabel={closeLabel} className="max-w-video-frame">
        {current && (
          <figure className="flex flex-col">
            <div className="relative aspect-video w-full overflow-hidden bg-background">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={current.src}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="absolute inset-0"
                >
                  {renderImage(current, { alt: current.alt, sizes: "100vw", className: "absolute inset-0 size-full object-contain" })}
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="flex items-center gap-sm border-t border-hairline p-xs pl-sm">
              <span className="text-xs tabular-nums text-muted" aria-live="polite">
                {index + 1} / {count}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground-light">{current.alt}</span>
              {count > 1 && (
                <span className="flex gap-2xs">
                  <Button variant="ghost" color="neutral" size="md" aria-label={previousLabel} onClick={() => step(-1)}>
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" color="neutral" size="md" aria-label={nextLabel} onClick={() => step(1)}>
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </Button>
                </span>
              )}
            </figcaption>
          </figure>
        )}
      </Lightbox>
    </>
  );
};

export { Gallery, galleryThumbVariants };
export type { GalleryProps, GalleryImage, GalleryImageRenderOptions };
