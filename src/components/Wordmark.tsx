import { Boxes } from 'lucide-react'
import { cn } from '@/lib'

/** The same mark the app uses, so the site and the product read as one. */
export function Wordmark({ inverse }: { inverse?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight', inverse ? 'text-white' : 'text-ink')}>
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand text-white"><Boxes className="h-4.5 w-4.5" aria-hidden /></span>
      DukaOps
    </span>
  )
}
