import { useState } from 'react';
import { LampCeiling } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1c1c20] via-[#141416] to-[#0a0a0b] text-[#d4af6a]/75 ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(212, 175, 106, 0.25), transparent 60%)',
          }}
        />
        <LampCeiling className="relative z-10 h-9 w-9 stroke-[1.2]" aria-hidden="true" />
        {fallbackLabel && (
          <span className="relative z-10 mt-3 max-w-[80%] text-center font-display text-lg tracking-wide text-[#f5f1e8]/85">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
