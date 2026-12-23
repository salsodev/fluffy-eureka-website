import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib'

/**
 * Each stamp: its words, its tilt and when it lands. They land in the order
 * things happened, in the empty foot of the sheet, never over the writing.
 */
const STAMPS: Array<{ lines: Array<string>; turn: string; delay: string; red?: boolean }> = [
  { lines: ['Confirmed', 'by phone'], turn: '-7deg', delay: '0.5s' },
  { lines: ['Packed'], turn: '4deg', delay: '1.1s' },
  { lines: ['Out with', 'Musa'], turn: '-3deg', delay: '1.7s' },
  { lines: ['Delivered', 'code 2440'], turn: '5deg', delay: '2.3s' },
  { lines: ['₦11,500', 'handed in'], turn: '-8deg', delay: '2.9s', red: true },
]

function Stamp({ lines, turn, delay, red }: (typeof STAMPS)[number]) {
  return (
    <span
      className={cn(
        'animate-stamp rounded-md border-3 px-2 py-1 text-center text-[0.7rem] leading-tight font-black tracking-wider uppercase mix-blend-multiply sm:px-2.5 sm:text-xs',
        red ? 'border-stamp text-stamp' : 'border-ballpoint/80 text-ballpoint/85',
      )}
      style={{ '--stamp-turn': turn, animationDelay: delay } as CSSProperties}
    >
      {lines.map((line) => <span key={line} className="block">{line}</span>)}
    </span>
  )
}

/** A printed label with a handwritten entry. */
function Entry({ label, children, strong }: { label: string; children: ReactNode; strong?: boolean }) {
  return (
    <div className="flex h-8 items-end gap-3">
      <span className="w-20 shrink-0 pb-1.5 text-xs text-ink/60">{label}</span>
      <span className={cn('min-w-0 truncate pb-0.5 font-hand text-lg leading-none text-ballpoint', strong && 'font-bold')}>{children}</span>
    </div>
  )
}

/**
 * One order on the carbon-copy receipt book sellers and riders already
 * use: the white top sheet, the pink and yellow copies under it, and a
 * stamp for each thing that happened to it.
 */
export function OrderDocket({ className }: { className?: string }) {
  return (
    <figure className={cn('relative mx-auto w-full max-w-md', className)}>
      <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-sm bg-canary" aria-hidden />
      <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-[1.5deg] rounded-sm bg-carbon" aria-hidden />

      <div className="relative -rotate-1 drop-shadow-[0_14px_20px_rgb(27_30_51/0.25)]">
      <div className="perforated ruled-paper relative h-128 rounded-sm bg-white py-4 pr-5 pl-8 sm:h-112">
        <div className="flex h-12 items-start justify-between">
          <div>
            <p className="text-base font-extrabold">Order</p>
            <p className="text-xs text-ink/60">Mon 22 Dec</p>
          </div>
          <p className="text-xl font-bold tabular-nums text-stamp">No. 0012</p>
        </div>
        <Entry label="Customer">Chika Eze</Entry>
        <Entry label="Phone">0803 555 7500</Entry>
        <Entry label="Deliver to">12 Allen Avenue, Ikeja</Entry>
        <Entry label="Items">Ankara tee, small × 2</Entry>
        <Entry label="">₦10,000</Entry>
        <Entry label="Delivery">₦1,500</Entry>
        <Entry label="Total" strong>₦11,500 on delivery</Entry>
        <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-around gap-x-2 gap-y-4 pl-3" aria-hidden>
          {STAMPS.map((stamp) => <Stamp key={stamp.lines.join(' ')} {...stamp} />)}
        </div>
      </div>
      </div>
      <figcaption className="sr-only">
        An example order for ₦11,500: confirmed by phone, packed, out with the rider Musa, delivered with the customer’s code 2440, and the cash handed in.
      </figcaption>
    </figure>
  )
}
