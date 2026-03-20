interface ImageProps {
  imageRenderer: () => React.ReactNode;
}

const Image: React.FC<ImageProps> = ({ imageRenderer }) => {
  return <>{imageRenderer()}</>;
};

export { Image };
export type { ImageProps };
