"use client";

import NextImage from "next/image";
import { Gallery, type GalleryImage, type GalleryImageRenderOptions } from "@repo/ui";

interface WorkGalleryProps {
  images: GalleryImage[];
  label: string;
}

// next/image for every picture: the render function cannot cross from a server page, so it lives here.
const renderImage = (image: GalleryImage, { className, sizes, alt }: GalleryImageRenderOptions) => (
  <NextImage fill src={image.src} alt={alt} sizes={sizes} className={className} />
);

/** The `Gallery` of a work, drawn with next/image. */
const WorkGallery: React.FC<WorkGalleryProps> = ({ images, label }) => (
  <Gallery images={images} label={label} renderImage={renderImage} />
);

export default WorkGallery;
