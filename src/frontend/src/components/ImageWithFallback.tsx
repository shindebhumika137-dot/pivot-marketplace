import { useState } from "react";

interface ImageWithFallbackProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
}

const DEFAULT_FALLBACK = "/assets/images/placeholder.svg";

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  function handleError() {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  }

  return (
    // biome-ignore lint/a11y/useAltText: alt is required via props interface
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className={className}
      {...props}
    />
  );
}
