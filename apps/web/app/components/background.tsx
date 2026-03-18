import { Video } from '@repo/ui'
import Image from 'next/image'
import React from 'react'

export type BackgroundProps = {
  bgVideo?: string | null
  bgImage?: string | null
}

const Background: React.FC<BackgroundProps> = ({ bgVideo, bgImage }) => {
  const className = 'z-10 absolute top-0 left-0 w-auto h-auto min-w-full min-h-full object-cover grayscale opacity-20'

  if (bgVideo) {
    return (
      <Video
        className={className}
        autoPlay={true}
        muted={true}
        loop={true}
        src={bgVideo}
        thumbnail={bgImage ?? undefined}
      />
    )
  }

  if (bgImage) {
    return (
      <Image
        className={className}
        src={bgImage}
        fill={true}
        loading="lazy"
        decoding="async"
        alt="container bg-image"
      />
    )
  }
}

export default Background