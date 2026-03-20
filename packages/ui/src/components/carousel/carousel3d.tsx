"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { cn } from "../../lib/utils";

import "swiper/css";
import "swiper/css/effect-coverflow";

interface Carousel3DProps {
  children: React.ReactNode[];
  autoplay?: boolean;
  autoplaySpeed?: number;
  slidesPerView?: number;
  className?: string;
}

const Carousel3D: React.FC<Carousel3DProps> = ({ children, autoplay = true, autoplaySpeed = 3000, slidesPerView = 3, className }) => {
  return (
    <div className={cn("w-full [&_.swiper-wrapper]:items-center", className)}>
      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        centeredSlides
        grabCursor
        slidesPerView={slidesPerView}
        slidesPerGroup={1}
        loop={true}
        spaceBetween={20}
        watchSlidesProgress
        coverflowEffect={{
          rotate: 30,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        loopAddBlankSlides={true}
        autoplay={
          autoplay
            ? {
                delay: autoplaySpeed,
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
    </div>
  );
};

export { Carousel3D, Carousel3D as Carousel };
export type { Carousel3DProps as CarouselProps };
