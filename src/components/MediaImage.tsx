import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function MediaImage({ src, alt, className = '', caption }: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="m-0">
      <div className={`relative overflow-hidden bg-stone-200 ${className}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-100 to-stone-200 p-6 text-center text-stone-500">
            <ImageOff className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
            <span className="text-xs font-medium">{alt}</span>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs text-stone-500">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
