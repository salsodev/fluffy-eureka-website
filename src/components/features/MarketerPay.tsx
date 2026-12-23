import { useState } from 'react'
import { naira } from './naira'

const ORDERS = 31
const SPEND = 40000
const RATE = 500

/** Commission and ad cost, both counted on orders that were delivered. */
export function MarketerPay() {
  const [delivered, setDelivered] = useState(24)
  return (
    <div role="group" aria-label="Try a marketer’s results, with an example campaign">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl">December promo</h3><p className="text-white/70">{ORDERS} orders, {naira(SPEND)} on ads</p>
      </div>
      <label htmlFor="try-delivered" className="mt-10 flex items-baseline justify-between gap-6"><span className="text-lg">Orders delivered</span><span className="font-display text-5xl font-bold tabular-nums">{delivered}</span></label>
      <input id="try-delivered" type="range" min={1} max={ORDERS} value={delivered} onChange={(event) => setDelivered(Number(event.target.value))} className="range mt-4 w-full" style={{ '--fill': `${((delivered - 1) / (ORDERS - 1)) * 100}%` } as React.CSSProperties} />
      <dl className="mt-10 grid gap-x-10 gap-y-7 border-t border-white/20 pt-8 sm:grid-cols-2">
        <div><dt className="text-white/75">Seyi earns, at {naira(RATE)} each</dt><dd className="mt-1.5 font-display text-5xl font-bold tracking-tight tabular-nums">{naira(delivered * RATE)}</dd></div>
        <div><dt className="text-white/75">Ad cost per delivered order</dt><dd className="mt-1.5 font-display text-5xl font-bold tracking-tight tabular-nums text-marigold">{naira(SPEND / delivered)}</dd></div>
      </dl>
    </div>
  )
}
