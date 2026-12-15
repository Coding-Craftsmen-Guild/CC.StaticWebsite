"use client";

import { usePrefersReducedMotion } from "../../lib/use-reduced-motion";
import { Video } from "../video";

interface BackgroundVideoProps {
  src: string;
  thumbnail?: string;
  className?: string;
}

/** Plays inline and muted. Under `prefers-reduced-motion` it shows the thumbnail (or the first frame) instead. */
const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ src, thumbnail, className }) => {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion && thumbnail) {
    return <img src={thumbnail} alt="" className={className} />;
  }

  return (
    <Video
      className={className}
      autoPlay={!reducedMotion}
      muted={true}
      loop={true}
      playsInline={true}
      src={src}
      thumbnail={thumbnail}
    />
  );
};

export { BackgroundVideo };
export type { BackgroundVideoProps };
