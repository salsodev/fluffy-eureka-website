import { cn } from '@/lib'
import { useSeen } from '../motion'
import { naira } from './naira'

/* The lines of the app's own "Profit and loss" (features/finance/FinancePage.tsx). */
const SALES = 1840000
const COSTS = [
  { name: 'What the goods cost', value: 782000 },
  { name: 'Ad spend', value: 265000 },
  { name: 'Marketer commission', value: 92000 },
  { name: 'Expenses', note: 'Courier bills, rent, salaries', value: 318000 },
]
const STEPS = COSTS.map((cost, index) => ({ ...cost, before: SALES - COSTS.slice(0, index).reduce((sum, item) => sum + item.value, 0) }))
const PROFIT = SALES - COSTS.reduce((sum, item) => sum + item.value, 0)
const part = (value: number) => `${(value / SALES) * 100}%`

/** A month's sales, less everything it took to make them. */
export function ProfitSteps() {
  const [ref, seen] = useSeen<HTMLDListElement>(0.3)
  return (
    <figure>
      <dl ref={ref} className="grid gap-4">
        <Step name="Sales" value={naira(SALES)} left="0%" width="100%" bar="bg-ink" />
        {STEPS.map((step, index) => <Step key={step.name} name={step.name} note={step.note} value={`− ${naira(step.value)}`} left={part(step.before - step.value)} width={part(step.value)} bar="bg-marigold" seen={seen} delay={(index + 1) * 140} />)}
        <Step name="Profit" value={naira(PROFIT)} left="0%" width={part(PROFIT)} bar="bg-in" strong seen={seen} delay={760} />
      </dl>
      <figcaption className="mt-6 text-sm text-soft">Example amounts, for one month.</figcaption>
    </figure>
  )
}

interface StepProps { name: string; note?: string; value: string; left: string; width: string; bar: string; strong?: boolean; seen?: boolean; delay?: number }

function Step({ name, note, value, left, width, bar, strong, seen = true, delay = 0 }: StepProps) {
  return (
    <div className={cn('grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 lg:grid-cols-[14rem_1fr_11rem]', strong && 'mt-3 border-t border-line pt-6')}>
      <dt className={cn('text-lg leading-tight', strong && 'font-display text-3xl font-bold tracking-tight')}>{name}{note && <span className="mt-0.5 block text-sm text-soft">{note}</span>}</dt>
      <dd className={cn('text-right text-lg tabular-nums lg:order-3', strong ? 'font-display text-4xl font-bold tracking-tight text-in' : 'font-semibold')}>{value}</dd>
      <div className="relative col-span-2 h-7 rounded-lg bg-white lg:order-2 lg:col-span-1 lg:h-11" aria-hidden>
        <span className={cn('grow-bar absolute inset-y-0 rounded-lg', bar)} data-in={seen} style={{ left, width, transitionDelay: `${delay}ms` }} />
      </div>
    </div>
  )
}
