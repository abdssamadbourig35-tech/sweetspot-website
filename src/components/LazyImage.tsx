import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function LazyImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#5C1418] ${className}`}>
      {!loaded && !error && (
        <div
          className="absolute inset-0 img-placeholder-burgundy"
          aria-hidden="true"
        />
      )}

      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#5C1418] text-[#F2C4C4]/80 p-4 text-center">
          <Coffee className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs font-medium leading-snug text-[#FFF4F0]/80">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
