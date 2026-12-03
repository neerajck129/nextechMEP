import { useState } from 'react';
import { requestRefresh } from '../utils/scroll';

// Image with stable dimensions, lazy loading and a graceful fallback (no broken icon).
export default function Img({ src, alt, priority = false, className = '', width = 1600, height = 1000, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`img-fallback ${className}`} role="img" aria-label={alt} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onLoad={requestRefresh}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
