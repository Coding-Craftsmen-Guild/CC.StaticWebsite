import { Video } from "../video";

type ImageMedia = {
  kind: "image";
  component: React.ComponentType<{ className: string }>;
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
  "absolute top-0 left-0 w-auto h-auto min-w-full min-h-full object-cover";

const Background: React.FC<BackgroundProps> = ({ media }) => {
  if (media.kind === "video") {
    return (
      <div className="background-filter absolute inset-0 z-10">
        <Video
          className={videoClassName}
          autoPlay={true}
          muted={true}
          loop={true}
          src={media.src}
          thumbnail={media.thumbnail}
        />
      </div>
    );
  }

  const MediaComponent = media.component;

  return (
    <div className="background-filter absolute inset-0 z-10">
      <MediaComponent className="w-full object-cover" />
    </div>
  );
};

export { Background };
export type { BackgroundProps, MediaProp, ImageMedia, VideoMedia };
