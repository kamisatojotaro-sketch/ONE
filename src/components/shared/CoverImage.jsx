import { useState, useEffect } from 'react';

export default function CoverImage({
  src,
  alt = '',
  className = 'w-full h-full object-cover',
  fallbackIcon: FallbackIcon,
  fallbackText = 'No Cover',
  iconSize = 24,
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-[var(--bg-elevated)] flex flex-col items-center justify-center gap-1.5 text-[var(--text-muted)] p-3 text-center select-none">
        {FallbackIcon && <FallbackIcon size={iconSize} className="opacity-35" />}
        {fallbackText && (
          <span className="text-xs font-serif italic opacity-75">{fallbackText}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
