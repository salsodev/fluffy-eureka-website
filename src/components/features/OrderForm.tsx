import { useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'
import { cn } from '@/lib'
import { naira } from './naira'
import { Badge } from '../Product'

const PLACES = [
  { state: 'Lagos', fee: 1500, days: '1 to 2 days' },
  { state: 'Oyo', fee: 3000, days: '2 to 3 days' },
  { state: 'Rivers', fee: 4500, days: '3 to 5 days' },
]
const PRICE = 5000

/** A store's order form on a phone, and the order it creates in DukaOps. */
export function OrderForm() {
  const [at, setAt] = useState(0)
  const [size, setSize] = useState('Medium')
  const [quantity, setQuantity] = useState(2)
  const [placed, setPlaced] = useState(false)
  const place = PLACES[at]
  const total = PRICE * quantity + place.fee
  const change = (run: () => void) => { run(); setPlaced(false) }

  return (
    <div className="mx-auto w-full max-w-[25rem]">
      <div role="group" aria-label="Try an order form, with an example product" className="rounded-[2.5rem] border-[10px] border-ink bg-white p-5 pb-6 shadow-[0_50px_80px_-50px_rgb(23_20_47/0.7)] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-sm text-soft">Ada’s Store</p><h3 className="mt-0.5 text-2xl">Ankara tee</h3></div>
          <p className="pt-5 text-lg font-semibold tabular-nums">{naira(PRICE)}</p>
        </div>

        <fieldset className="mt-5"><legend className="text-sm font-semibold">Size</legend>
          <Choices name="size" options={['Small', 'Medium', 'Large']} value={size} onPick={(value) => change(() => setSize(value))} />
        </fieldset>
        <fieldset className="mt-4"><legend className="text-sm font-semibold">Deliver to</legend>
          <Choices name="state" options={PLACES.map((item) => item.state)} value={place.state} onPick={(value) => change(() => setAt(PLACES.findIndex((item) => item.state === value)))} />
        </fieldset>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-semibold" id="form-quantity">Quantity</p>
          <div className="flex items-center gap-1" role="group" aria-labelledby="form-quantity">
            <button type="button" aria-label="One fewer" disabled={quantity === 1} onClick={() => change(() => setQuantity(quantity - 1))} className="flex h-11 w-11 items-center justify-center rounded-xl bg-fog disabled:opacity-40"><Minus className="h-4 w-4" aria-hidden /></button>
            <output className="w-10 text-center text-lg font-semibold tabular-nums">{quantity}</output>
            <button type="button" aria-label="One more" disabled={quantity === 9} onClick={() => change(() => setQuantity(quantity + 1))} className="flex h-11 w-11 items-center justify-center rounded-xl bg-fog disabled:opacity-40"><Plus className="h-4 w-4" aria-hidden /></button>
          </div>
        </div>

        <dl className="mt-5 space-y-1.5 border-t border-line pt-4">
          <div className="flex justify-between"><dt className="text-soft">Delivery, {place.days}</dt><dd className="tabular-nums">{naira(place.fee)}</dd></div>
          <div className="flex items-baseline justify-between"><dt className="font-semibold">Pay on delivery</dt><dd className="font-display text-2xl font-bold tabular-nums">{naira(total)}</dd></div>
        </dl>
        <button type="button" onClick={() => setPlaced(true)} className="mt-5 h-13 w-full rounded-xl bg-cobalt text-lg font-semibold text-white transition-[background-color,transform] hover:bg-cobalt-dark active:scale-[0.98]">Place order</button>
      </div>

      <div role="status" className="mt-5 min-h-24">
        {placed
          ? <div className="flex animate-pop items-center justify-between gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_24px_40px_-28px_rgb(23_20_47/0.6)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cobalt text-white"><Check className="h-5 w-5" strokeWidth={3} aria-hidden /></span>
              <p className="min-w-0 flex-1 leading-snug"><span className="block font-semibold">New order, {naira(total)}</span><span className="block text-sm text-soft">{quantity} × {size}, {place.state}</span></p>
              <Badge tone="out">To confirm</Badge>
            </div>
          : <p className="text-center text-soft">Place the order to see it reach your list.</p>}
      </div>
    </div>
  )
}

function Choices({ name, options, value, onPick }: { name: string; options: Array<string>; value: string; onPick: (value: string) => void }) {
  return (
    <div className="mt-2 grid grid-cols-3 gap-2">
      {options.map((option) => (
        <label key={option} className={cn('flex h-11 cursor-pointer items-center justify-center rounded-xl border-2 text-[0.9375rem] font-medium transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt', option === value ? 'border-cobalt bg-sky text-cobalt-dark' : 'border-line hover:border-soft')}>
          <input type="radio" name={name} value={option} checked={option === value} onChange={() => onPick(option)} className="sr-only" />{option}
        </label>
      ))}
    </div>
  )
}
