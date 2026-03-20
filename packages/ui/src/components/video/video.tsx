import React from "react";

type VideoProps = {
  src: string;
  className?: string;
  thumbnail?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
};

const Video: React.FC<VideoProps> = ({
  src,
  thumbnail,
  className,
  autoPlay,
  muted,
  loop,
  playsInline,
}) => {
  return (
    // eslint-disable-next-line jsx-a11y/media-has-caption
    <video
      className={className}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      poster={thumbnail}
    >
      <source src={src} />
    </video>
  );
};

export { Video };
export type { VideoProps };
