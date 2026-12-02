import React from 'react';

interface BrandLogoPictureProps {
  alt: string;
  className?: string;
  priority?: boolean;
}

export const BrandLogoPicture: React.FC<BrandLogoPictureProps> = ({
  alt,
  className = '',
  priority = false,
}) => {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet="/logo-260.avif 260w, /logo.avif 523w"
        sizes="(max-width: 640px) 144px, 208px"
      />
      <source
        type="image/webp"
        srcSet="/logo-260.webp 260w, /logo.webp 523w"
        sizes="(max-width: 640px) 144px, 208px"
      />
      <img
        src="/logo.jpeg"
        alt={alt}
        width={523}
        height={255}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  );
};
