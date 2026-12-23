import { cn } from '@/lib'

export type FaceName = 'bisi' | 'musa' | 'blessing' | 'seyi' | 'tunde'

/** A small round portrait. The name is always written beside it. */
export function Face({ name, className }: { name: FaceName; className?: string }) {
  return <img src={`/photos/face-${name}.webp`} alt="" width={160} height={160} loading="lazy" decoding="async" className={cn('h-10 w-10 shrink-0 rounded-full object-cover', className)} />
}
