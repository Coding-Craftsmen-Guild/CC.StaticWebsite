import { Video } from "../video";
import { Image } from "../image";

type ImageMedia = {
  kind: "image";
  imageRenderer: (className?: string) => React.ReactNode;
};

type VideoMedia = {
  kind: "video";
  src: string;
  thumbnail?: string;
};

type MediaProp = ImageMedia | VideoMedia;

interface BackgroundProps {
  media: MediaProp;
}

const videoClassName =
  "z-10 absolute top-0 left-0 w-auto h-auto min-w-full min-h-full object-cover background-filter";

const Background: React.FC<BackgroundProps> = ({ media }) => {
  if (media.kind === "video") {
    return (
      <Video
        className={videoClassName}
        autoPlay={true}
        muted={true}
        loop={true}
        src={media.src}
        thumbnail={media.thumbnail}
      />
    );
  }

  return (
    <div className="absolute inset-0 z-10">
      <Image imageRenderer={media.imageRenderer} className="w-full h-full object-cover background-filter" />
    </div>
  );
};

export { Background };
export type { BackgroundProps, MediaProp, ImageMedia, VideoMedia };
