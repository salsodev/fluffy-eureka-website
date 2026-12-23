import { cn } from '@/lib'

/**
 * A small slip of paper with handwritten rows: a rider's manifest, a call
 * list, a hand-in receipt. Stands in for screenshots on the Features page.
 */
export function PaperSlip({ title, rows, tint = 'white', tilt = 'left', className }: {
  title: string
  rows: Array<[string, string]>
  tint?: 'white' | 'carbon' | 'canary'
  tilt?: 'left' | 'right'
  className?: string
}) {
  return (
    // The shadow sits on the wrapper: the torn-edge mask would cut it off the paper itself.
    <figure className={cn('w-full max-w-sm drop-shadow-[0_10px_14px_rgb(27_30_51/0.22)]', tilt === 'left' ? '-rotate-1' : 'rotate-1', className)} aria-label={title}>
      <div
        className={cn(
          'perforated ruled-paper rounded-sm py-4 pr-5 pl-8',
          tint === 'carbon' && 'bg-carbon',
          tint === 'canary' && 'bg-canary',
          tint === 'white' && 'bg-white',
        )}
      >
      <figcaption className="h-8 text-base font-extrabold">{title}</figcaption>
      {rows.map(([left, right]) => (
        <div key={left + right} className="flex h-8 items-end justify-between gap-4">
          <span className="min-w-0 truncate pb-0.5 font-hand text-lg leading-none text-ballpoint">{left}</span>
          <span className="shrink-0 pb-0.5 font-hand text-lg leading-none text-ballpoint">{right}</span>
        </div>
      ))}
      </div>
    </figure>
  )
}
