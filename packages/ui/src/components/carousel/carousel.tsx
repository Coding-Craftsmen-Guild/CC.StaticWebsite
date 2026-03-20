"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { cn } from "../../lib/utils";

import "swiper/css";
import "swiper/css/effect-coverflow";

interface CarouselProps {
  children: React.ReactNode[];
  autoplay?: boolean;
  className?: string;
}

const Carousel3D: React.FC<CarouselProps> = ({ children, autoplay = true, className }) => {
  return (
    <div className={cn("w-full py-12", className)}>
      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        centeredSlides
        grabCursor
        slidesPerView={3}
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
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        className="w-full"
      >
        {children.map((child, i) => (
          <SwiperSlide key={i} className="shrink-0 transition-transform duration-300">
            <div className="relative">{child}</div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export { Carousel3D, Carousel3D as Carousel };
export type { CarouselProps };
