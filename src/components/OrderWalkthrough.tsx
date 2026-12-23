import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib'
import { Badge } from './Product'
import type { Tone } from './Product'

interface Step {
  title: string
  text: string
  status: string
  tone: Tone
  /** How many of the order's five stages are done. */
  done: number
  cash: string
  cashTone: Tone
  records: Array<[string, string]>
}

/** One order, as the order page shows it at each stage. */
const STEPS: Array<Step> = [
  {
    title: 'Order placed',
    text: 'The customer orders on your form. Delivery is priced for their state, and the campaign that brought them is recorded.',
    status: 'Awaiting confirmation', tone: 'out', done: 1, cash: 'Not collected', cashTone: 'plain',
    records: [['Customer', 'Chika Eze, Ikeja'], ['Came from', 'December promo'], ['Total', '₦11,500']],
  },
  {
    title: 'Confirmed by phone',
    text: 'Your team calls and records the answer. Stock is then set aside, so the same item cannot be sold twice.',
    status: 'Ready for delivery', tone: 'info', done: 2, cash: 'Not collected', cashTone: 'plain',
    records: [['Called by', 'Bisi Alade'], ['Answer', 'Confirmed for tomorrow'], ['Stock', '2 set aside']],
  },
  {
    title: 'Handed to a rider',
    text: 'The parcel leaves with a named rider or courier, along with the amount they are expected to collect.',
    status: 'Out for delivery', tone: 'info', done: 4, cash: 'To collect', cashTone: 'plain',
    records: [['Carried by', 'Musa Bello'], ['Left at', '9:20 AM'], ['To collect', '₦11,500']],
  },
  {
    title: 'Delivered',
    text: 'The customer gives the rider a four-digit code to close the delivery. From here, the cash is recorded against the rider.',
    status: 'Delivered', tone: 'in', done: 5, cash: 'With Musa Bello', cashTone: 'out',
    records: [['Received by', 'Chika Eze'], ['Delivery code', 'Matched'], ['Collected', '₦11,500 cash']],
  },
  {
    title: 'Cash handed in',
    text: 'The rider hands in the cash against the list of deliveries. The order is settled and the sale counts towards profit.',
    status: 'Delivered', tone: 'in', done: 5, cash: 'Received', cashTone: 'in',
    records: [['Handed in by', 'Musa Bello'], ['Received by', 'Ada Okafor'], ['Amount', '₦11,500']],
  },
]

const STAGES = ['Placed', 'Confirmed', 'Packed', 'Out', 'Delivered']

/** Follow one order: choose a stage and see what DukaOps has recorded. */
export function OrderWalkthrough() {
  const [at, setAt] = useState(3)
  const step = STEPS[at]

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <ol className="order-2 border-t border-line lg:order-1">
        {STEPS.map((item, index) => (
          <li key={item.title} className="border-b border-line">
            <button type="button" onClick={() => setAt(index)} aria-pressed={index === at} className="flex w-full gap-4 py-4 text-left">
              <span className={cn('w-5 shrink-0 text-lg tabular-nums', index === at ? 'font-semibold text-brand' : 'text-slate')}>{index + 1}</span>
              <span>
                <span className={cn('block text-lg', index === at ? 'font-semibold' : 'font-medium text-slate hover:text-ink')}>{item.title}</span>
                {index === at && <span className="mt-1.5 block text-slate">{item.text}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="order-1 self-start overflow-hidden rounded-lg border border-line bg-white text-[0.9375rem] leading-normal lg:sticky lg:top-24 lg:order-2" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-7">
          <p className="text-xl font-semibold tracking-tight">Order ORD-1042</p>
          <Badge tone={step.tone}>{step.status}</Badge>
        </div>
        <ol className="grid grid-cols-5 gap-1.5 px-5 sm:px-7" aria-label="Order progress">
          {STAGES.map((stage, index) => (
            <li key={stage}>
              <span className={cn('block h-1.5 rounded-full', index < step.done ? 'bg-brand' : 'bg-line')} />
              <span className={cn('mt-2 block text-[0.6875rem] sm:text-sm', index < step.done ? 'text-ink' : 'text-slate')}>{stage}</span>
            </li>
          ))}
        </ol>
        <dl className="mt-6 divide-y divide-line border-t border-line">
          {step.records.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-6 px-5 py-3.5 sm:px-7">
              <dt className="text-slate">{name}</dt>
              <dd className="text-right font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div className={cn('flex items-center justify-between gap-4 border-t border-line px-5 py-4 sm:px-7', step.cashTone === 'in' && 'bg-in-soft', step.cashTone === 'out' && 'bg-out-soft', step.cashTone === 'plain' && 'bg-mist')}>
          <span className="font-medium">Cash on this order</span>
          <span className={cn('flex items-center gap-1.5 font-semibold', step.cashTone === 'in' && 'text-in', step.cashTone === 'out' && 'text-out', step.cashTone === 'plain' && 'text-slate')}>
            {step.cashTone === 'in' && <Check className="h-4 w-4" aria-hidden />}{step.cash}
          </span>
        </div>
      </div>
    </div>
  )
}
