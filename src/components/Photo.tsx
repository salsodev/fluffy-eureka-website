import { PHOTOS } from '@/photos'
import type { PhotoName } from '@/photos'
import { cn } from '@/lib'

/** A photograph at the right size for the screen. Decorative ones take alt="". */
export function Photo({ name, alt, sizes = '(min-width: 64rem) 36rem, 92vw', eager, className }: { name: PhotoName; alt: string; sizes?: string; eager?: boolean; className?: string }) {
  const { width, height } = PHOTOS[name]
  const large = name === 'wide' ? `, /photos/wide-${PHOTOS.wide.large}.webp ${PHOTOS.wide.large}w` : ''
  return (
    <img
      src={`/photos/${name}-1000.webp`} srcSet={`/photos/${name}-520.webp 520w, /photos/${name}-1000.webp 1000w${large}`} sizes={sizes}
      width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async"
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}
