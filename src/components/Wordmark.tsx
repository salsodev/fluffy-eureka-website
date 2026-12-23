import { Boxes } from 'lucide-react'
import { cn } from '@/lib'

/** The same mark the app uses, so the site and the product read as one. */
export function Wordmark({ inverse }: { inverse?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight', inverse ? 'text-white' : 'text-ink')}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt text-white"><Boxes className="h-5 w-5" aria-hidden /></span>
      DukaOps
    </span>
  )
}
