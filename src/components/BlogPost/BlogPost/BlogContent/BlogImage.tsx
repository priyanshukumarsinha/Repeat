import { useState } from "react";

interface BlogImageProps {
  src: string;
  alt: string;
  onClick: () => void;
}

export function BlogImage({ src, alt, onClick }: BlogImageProps) {
  const [isMissing, setIsMissing] = useState(false);
  if (isMissing) return <em className="text-text-muted">Image not available{alt && `: ${alt}`}</em>;

  return (
    <button type="button" onClick={onClick} aria-label={`Enlarge image${alt && `: ${alt}`}`} className="block my-6 w-full cursor-zoom-in">
      <img src={src} alt={alt} loading="lazy" onError={() => setIsMissing(true)} className="!my-0 w-full rounded-xl transition hover:opacity-90" />
    </button>
  );
}
