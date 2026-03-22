interface ImageProps {
  imageRenderer: (className?: string) => React.ReactNode;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ imageRenderer, className }) => {
  return <>{imageRenderer(className)}</>;
};

export { Image };
export type { ImageProps };
