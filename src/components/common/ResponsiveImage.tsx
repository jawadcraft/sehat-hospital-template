import { assetUrl } from '../../utils/assets';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
}

function getVariant(src: string): {
  small: string;
  width: number;
  height: number;
  smallWidth: number;
} {
  if (src.includes('-800.webp')) {
    return {
      small: src.replace('-800.webp', '-480.webp'),
      width: 800,
      height: 1000,
      smallWidth: 480,
    };
  }
  return {
    small: src.replace('-1200.webp', '-640.webp'),
    width: 1200,
    height: 800,
    smallWidth: 640,
  };
}

export function ResponsiveImage({
  src,
  alt,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  width,
  height,
  loading,
}: ResponsiveImageProps) {
  const variant = getVariant(src);
  const finalWidth = width ?? variant.width;
  const finalHeight = height ?? variant.height;
  return (
    <img
      src={assetUrl(src)}
      srcSet={`${assetUrl(variant.small)} ${variant.smallWidth}w, ${assetUrl(src)} ${variant.width}w`}
      sizes={sizes}
      alt={alt}
      width={finalWidth}
      height={finalHeight}
      className={className}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
