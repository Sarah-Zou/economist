const HERO_WIDTHS = [640, 828, 1080, 1200, 1536] as const

type ResponsiveHeroImageProps = {
  baseName: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

function buildSrcSet(baseName: string, extension: 'avif' | 'webp') {
  return HERO_WIDTHS.map(
    (width) => `/images/responsive/${baseName}-${width}.${extension} ${width}w`
  ).join(', ')
}

/**
 * Responsive replacement for `next/image` on static exports.
 *
 * Next's image optimizer is unavailable with `output: 'export'`, so a normal
 * `Image` component would send the same full-resolution file to every device.
 */
export default function ResponsiveHeroImage({
  baseName,
  alt,
  className = '',
  sizes = '100vw',
  priority = false,
}: ResponsiveHeroImageProps) {
  const fallbackSrc = `/images/responsive/${baseName}-1536.webp`
  const webpSrcSet = buildSrcSet(baseName, 'webp')

  return (
    <picture className="absolute inset-0 block h-full w-full">
      <source srcSet={buildSrcSet(baseName, 'avif')} sizes={sizes} type="image/avif" />
      <source srcSet={webpSrcSet} sizes={sizes} type="image/webp" />
      <img
        src={fallbackSrc}
        srcSet={webpSrcSet}
        sizes={sizes}
        alt={alt}
        className={`h-full w-full ${className}`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
