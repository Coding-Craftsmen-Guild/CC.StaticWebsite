"use client";

import { useState } from "react";
import { Button, Lightbox, Video, usePrefersReducedMotion } from "@repo/ui";
import type { ButtonColor, ButtonVariant } from "@repo/ui";

interface VideoPopupProps {
  /** Video file to play. */
  src: string;
  poster?: string;
  /** Accessible name of the popup, e.g. the button label. */
  label: string;
  color?: ButtonColor;
  variant?: ButtonVariant;
  /** Button content (icon and label). */
  children: React.ReactNode;
}

/** A button that opens a video in a popup. The video starts on open, except under reduced motion. */
const VideoPopup: React.FC<VideoPopupProps> = ({ src, poster, label, color, variant, children }) => {
  const [open, setOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <Button color={color} variant={variant} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {children}
      </Button>
      <Lightbox open={open} onClose={() => setOpen(false)} label={label} className="max-w-video-frame">
        <Video
          src={src}
          thumbnail={poster}
          controls
          autoPlay={!reducedMotion}
          playsInline
          className="block aspect-video w-full rounded-sm"
        />
      </Lightbox>
    </>
  );
};

export default VideoPopup;
export type { VideoPopupProps };
