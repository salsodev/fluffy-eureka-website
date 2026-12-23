import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib'
import type { JOBS } from '@/jobs'
import type { PhotoName } from '@/photos'
import { Photo } from './Photo'
import { Reveal } from './motion'

const TONES = { fog: 'bg-fog', cobalt: 'on-dark bg-cobalt text-white', ink: 'on-dark bg-ink text-white' }
const FEES = [['Lagos', '₦1,500'], ['Oyo', '₦3,000'], ['Rivers', '₦4,500']]
const SIZES = ['Small', 'Medium', 'Large', 'XL']
const COUNTS: Array<[string, Array<number>]> = [['Blue', [14, 3, 9, 6]], ['Orange', [8, 12, 0, 4]]]

/**
 * The jobs behind an order, each showing a piece of itself and opening its
 * part of the Features page. The figures match the examples there.
 */
export function JobBoard() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:auto-rows-[27rem]">
      <Tile id="orders" className="lg:col-span-4" title="Take orders that already know the delivery price.">
        <dl className="divide-y divide-line rounded-2xl bg-white px-5 shadow-[0_24px_40px_-30px_rgb(23_20_47/0.6)]">
          {FEES.map(([state, fee]) => <div key={state} className="flex justify-between py-3.5 text-lg"><dt>{state}</dt><dd className="font-semibold tabular-nums">{fee}</dd></div>)}
        </dl>
      </Tile>
      <Tile id="confirmation" className="lg:col-span-4" photo="desk" position="object-[62%_30%]" title="Call before you pack, and keep every answer." />
      <Tile id="delivery" className="sm:max-lg:col-span-2 lg:col-span-4" tone="cobalt" title="Your customer’s code closes the delivery.">
        <p className="font-display text-[clamp(5rem,2rem+8vw,8.25rem)] leading-[0.8] font-bold tracking-[-0.04em] tabular-nums" aria-label="Example code: 4 8 2 7">4827</p>
      </Tile>

      <Tile id="stock" className="sm:max-lg:col-span-2 lg:col-span-5" title="Know what is left, in every size and at every location.">
        <table className="-mx-1.5 w-[calc(100%+0.75rem)] table-fixed border-separate border-spacing-1.5 text-center">
          <caption className="sr-only">Example: Ankara tees left, by colour and size</caption>
          <thead><tr><th scope="col" className="w-[20%]"><span className="sr-only">Colour</span></th>{SIZES.map((size) => <th key={size} scope="col" className="text-sm font-normal text-soft">{size}</th>)}</tr></thead>
          <tbody>
            {COUNTS.map(([colour, counts]) => (
              <tr key={colour}>
                <th scope="row" className="text-left text-[0.9375rem] font-semibold">{colour}</th>
                {counts.map((n, index) => <td key={SIZES[index]} className={cn('h-15 rounded-xl font-display text-2xl font-bold tabular-nums', n === 0 ? 'border-2 border-dashed border-soft/40 text-soft' : n < 5 ? 'bg-out-soft text-out' : 'bg-white')}>{n}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </Tile>
      <Tile id="marketers" className="lg:col-span-3" tone="ink" title="Pay marketers for orders that arrived.">
        <dl className="space-y-1">
          <dt className="text-white/75">24 delivered, at ₦500 each</dt>
          <dd className="font-display text-5xl font-bold tracking-tight tabular-nums text-marigold">₦12,000</dd>
        </dl>
      </Tile>
      <Tile id="team" className="lg:col-span-4" photo="team" position="object-[45%_30%]" title="Give each person only the screens they need." />
    </ul>
  )
}

interface TileProps { id: (typeof JOBS)[number]['id']; title: string; className?: string; tone?: keyof typeof TONES; photo?: PhotoName; position?: string; children?: ReactNode }

function Tile({ id, title, className, tone = 'fog', photo, position, children }: TileProps) {
  return (
    <li className={className}>
      <Reveal className="h-full">
        <Link to="/features" hash={id} className={cn('group relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-3xl p-6 lg:p-8', photo ? 'on-dark min-h-88 text-white' : TONES[tone])}>
          {photo && <>
            <Photo name={photo} alt="" sizes="(min-width: 64rem) 29rem, 96vw" className={cn('absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-105', position)} />
            <span className="absolute inset-0 bg-linear-to-b from-ink/90 via-ink/45 via-45% to-transparent" />
          </>}
          <span className="relative flex items-start justify-between gap-4">
            <h3 className="text-[1.75rem] leading-[1.1] tracking-tight">{title}</h3>
            <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200', photo || tone !== 'fog' ? 'bg-white/15 group-hover:bg-white group-hover:text-ink' : 'bg-white text-cobalt group-hover:bg-cobalt group-hover:text-white')}><ArrowRight className="h-5 w-5" aria-hidden /></span>
          </span>
          {children && <div className="relative">{children}</div>}
        </Link>
      </Reveal>
    </li>
  )
}
