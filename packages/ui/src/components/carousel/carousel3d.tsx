"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectCoverflow } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Pause, Play } from "lucide-react";
import { cn } from "../../lib/utils";
import { usePrefersReducedMotion } from "../../lib/use-reduced-motion";
import { Button } from "../button";

import "swiper/css";
import "swiper/css/effect-coverflow";

// Swiper takes spacing as a number, not a class. 24 matches --spacing-md.
const SLIDE_GAP = 24;

interface Carousel3DProps {
  children: React.ReactNode[];
  /**
   * Advance slides on a timer. Default false. When on, a pause/play button is shown,
   * hovering or focusing the carousel pauses it, and `prefers-reduced-motion` turns it off.
   */
  autoplay?: boolean;
  autoplaySpeed?: number;
  /**
   * Glide without stopping instead of stepping slide by slide: a slow linear scroll that loops
   * forever, for logo rows. Needs `autoplay`; `autoplaySpeed` is then the ms per slide.
   */
  continuous?: boolean;
  /** Slides visible from `lg` up. One slide below `md`, at most two from `md`. */
  slidesPerView?: number;
  /** Accessible name for the carousel region. */
  label?: string;
  className?: string;
}

const Carousel3D: React.FC<Carousel3DProps> = ({
  children,
  autoplay = false,
  autoplaySpeed = 3000,
  continuous = false,
  slidesPerView = 3,
  label = "Carousel",
  className,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [paused, setPaused] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  const canAutoplay = autoplay && !reducedMotion;
  const running = canAutoplay && !paused && !hasFocus;

  useEffect(() => {
    if (!swiper?.autoplay) return;
    if (running) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, running]);

  const onBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn(
        "w-full flex flex-col gap-sm [&_.swiper-wrapper]:items-center",
        continuous && "[&_.swiper-wrapper]:ease-linear",
        className
      )}
      onFocus={() => setHasFocus(true)}
      onBlur={onBlur}
    >
      <Swiper
        modules={[EffectCoverflow, Autoplay, A11y]}
        onSwiper={setSwiper}
        effect="coverflow"
        centeredSlides
        grabCursor
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          768: { slidesPerView: Math.min(slidesPerView, 2) },
          1024: { slidesPerView },
        }}
        loop={true}
        spaceBetween={SLIDE_GAP}
        watchSlidesProgress
        coverflowEffect={{
          rotate: 30,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        loopAddBlankSlides={true}
        speed={continuous ? autoplaySpeed : undefined}
        autoplay={
          autoplay
            ? {
                delay: continuous ? 0 : autoplaySpeed,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        className="w-full"
      >
        {children.map((child, i) => (
          <SwiperSlide key={i} className="shrink-0 transition-transform duration-300 flex items-center justify-center">
            <div className="w-full">{child}</div>
          </SwiperSlide>
        ))}
      </Swiper>
      {canAutoplay && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            color="neutral"
            size="sm"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? "Play" : "Pause"}
          </Button>
        </div>
      )}
    </section>
  );
};

export { Carousel3D };
export type { Carousel3DProps };
