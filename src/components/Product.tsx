import type { ReactNode } from 'react'
import { Boxes, ClipboardList, LayoutDashboard, Megaphone, Package, ShoppingCart, Truck, Users, Wallet } from 'lucide-react'
import { cn } from '@/lib'
import { CountUp } from './motion'

/*
 * Renderings of DukaOps's own screens, with example data. They use the
 * app's real labels and states; keep them in step when a screen changes.
 */

export type Tone = 'in' | 'out' | 'info' | 'plain'

const TONES: Record<Tone, string> = {
  in: 'bg-in-soft text-in',
  out: 'bg-out-soft text-out',
  info: 'bg-sky text-cobalt-dark',
  plain: 'bg-lilac text-ink',
}

export function Badge({ tone = 'plain', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn('inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold whitespace-nowrap', TONES[tone])}>{children}</span>
}

const NAV = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Delivery', icon: Truck },
  { label: 'Customers', icon: Users },
  { label: 'Campaigns', icon: Megaphone },
  { label: 'Products', icon: Package },
  { label: 'Inventory', icon: Boxes },
  { label: 'Procurement', icon: ClipboardList },
  { label: 'Finance', icon: Wallet },
]

/** The app's window: its menu beside one screen. */
export function AppWindow({ active, label, children }: { active: string; label: string; children: ReactNode }) {
  return (
    <figure aria-label={label} className="overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-[0_40px_80px_-40px_rgb(23_20_47/0.6)] md:grid md:grid-cols-[13rem_1fr]">
      <div className="hidden bg-ink px-3 py-6 text-sm text-white/70 md:block" aria-hidden>
        <p className="flex items-center gap-2 px-2 pb-5 text-base font-semibold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cobalt"><Boxes className="h-3.5 w-3.5" /></span>DukaOps
        </p>
        {NAV.map((item) => (
          <p key={item.label} className={cn('flex items-center gap-2.5 rounded-md px-2 py-2', item.label === active && 'bg-white/12 font-medium text-white')}>
            <item.icon className="h-4 w-4" />{item.label}
          </p>
        ))}
      </div>
      <div className="min-w-0 text-[0.9375rem] leading-normal">{children}</div>
    </figure>
  )
}

/** One panel of a screen, on its own. */
export function Panel({ title, note, label, children }: { title: string; note?: ReactNode; label: string; children: ReactNode }) {
  return (
    <figure aria-label={label} className="overflow-hidden rounded-3xl bg-white text-[0.9375rem] leading-normal shadow-[0_30px_60px_-34px_rgb(23_20_47/0.55)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4">
        <span className="font-display text-lg font-bold">{title}</span>
        {note && <span className="text-sm text-soft">{note}</span>}
      </figcaption>
      {children}
    </figure>
  )
}

export interface Row { name: string; detail?: string; value?: string; state?: string; tone?: Tone }

/** `flush` lines the rows up with the content above instead of padding them. */
export function Rows({ rows, flush }: { rows: Array<Row>; flush?: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((row) => (
        <li key={row.name} className={cn('flex items-center justify-between gap-4 py-3.5', !flush && 'px-5')}>
          <span className="min-w-0">
            <span className="block truncate font-medium">{row.name}</span>
            {row.detail && <span className="block text-sm text-soft">{row.detail}</span>}
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
            {row.value && <span className="font-medium tabular-nums">{row.value}</span>}
            {row.state && <span className="sm:w-42"><Badge tone={row.tone}>{row.state}</Badge></span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

const HOLDERS: Array<Row> = [
  { name: 'Swift Parcels', detail: '7 deliveries, oldest 3 days ago', value: '₦84,000', state: 'Overdue', tone: 'out' },
  { name: 'Musa Bello', detail: '5 deliveries, oldest today', value: '₦62,500', state: 'Not handed in', tone: 'out' },
  { name: 'Blessing Udo', detail: '3 deliveries, oldest yesterday', value: '₦40,000', state: 'Not handed in', tone: 'out' },
  { name: 'Tunde Ajayi', detail: 'Last hand-in today, 2:10 PM', value: '₦0', state: 'Settled', tone: 'in' },
]

/** Finance: the cash each rider and courier still holds. */
export function CashScreen() {
  return (
    <AppWindow active="Finance" label="DukaOps showing cash held by each rider and courier, with example data">
      <div className="p-5 sm:p-7">
        <p className="font-display text-2xl font-bold tracking-tight">Cash with agents and couriers</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:grid-cols-3">
          <div><dt className="text-sm text-soft">Still held</dt><dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-out sm:text-4xl"><CountUp to={186500} /></dd></div>
          <div><dt className="text-sm text-soft">Handed in today</dt><dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-in sm:text-4xl"><CountUp to={241000} /></dd></div>
          <div className="hidden sm:block"><dt className="text-sm text-soft">Holding cash</dt><dd className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">3</dd></div>
        </dl>
        <Rows rows={HOLDERS} flush />
      </div>
    </AppWindow>
  )
}
