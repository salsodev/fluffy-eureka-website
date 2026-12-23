import { Boxes } from 'lucide-react'
import { cn } from '@/lib'
import { useSeen } from './motion'

const LEFT = ['Your order forms', 'Shopify', 'WooCommerce', 'Wix']
const RIGHT = ['Paystack', 'Flutterwave', 'Monnify', 'OPay', 'Terminal Africa']

/** Lines from evenly spaced names on one side to a single point on the other. */
function Wires({ count, flip, on }: { count: number; flip?: boolean; on: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={cn('hidden h-full w-full transition-[clip-path] duration-1000 ease-out-soft lg:block', flip && 'delay-700', on ? '[clip-path:inset(0)]' : '[clip-path:inset(0_100%_0_0)]')}>
      {Array.from({ length: count }, (_, i) => {
        const y = ((i + 0.5) / count) * 100
        return <path key={i} d={flip ? `M0 50 C55 50 45 ${y} 100 ${y}` : `M0 ${y} C55 ${y} 45 50 100 50`} fill="none" stroke="var(--color-cobalt)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      })}
    </svg>
  )
}

function Names({ title, names }: { title: string; names: Array<string> }) {
  return (
    <div className="flex h-full flex-col">
      <h3 className="mb-4 font-sans text-base font-normal text-soft lg:h-6">{title}</h3>
      <ul className="grid flex-1 auto-rows-fr gap-2.5 max-lg:grid-cols-2">
        {names.map((name) => <li key={name} className="flex min-h-14 items-center rounded-xl border border-line bg-white px-5 text-lg font-semibold">{name}</li>)}
      </ul>
    </div>
  )
}

/** What plugs into DukaOps: orders in on one side, money and parcels on the other. */
export function Connections() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4)
  return (
    <div ref={ref} className="grid items-stretch gap-8 lg:grid-cols-[1fr_7rem_auto_7rem_1fr] lg:gap-0">
      <Names title="Orders come in from" names={LEFT} />
      <div className="hidden pt-10 lg:block"><Wires count={LEFT.length} on={seen} /></div>
      <div className="flex justify-center lg:items-center lg:pt-10">
        <p className="flex items-center gap-3 rounded-2xl bg-cobalt px-7 py-5 font-display text-2xl font-bold text-white lg:flex-col lg:px-8 lg:py-8"><Boxes className="h-8 w-8" aria-hidden />DukaOps</p>
      </div>
      <div className="hidden pt-10 lg:block"><Wires count={RIGHT.length} flip on={seen} /></div>
      <Names title="Payments and courier bookings go through" names={RIGHT} />
    </div>
  )
}
