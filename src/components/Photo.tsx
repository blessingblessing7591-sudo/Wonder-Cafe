import { useState } from "react";

interface PhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export function Photo({ src, alt, className = "" }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#eadcc4] px-4 text-center font-display text-lg text-brown ${className}`}
        role="img"
        aria-label={alt}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
