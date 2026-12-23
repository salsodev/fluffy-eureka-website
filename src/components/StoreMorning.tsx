import { useState } from 'react'
import { Check, ClipboardCheck, PackageOpen, PackageX, Phone, TriangleAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib'
import { CreateStore } from './Action'

/*
 * A small working copy of the app's Overview: what needs you, the screen for
 * each task, and "Orders on the move". Labels follow the app's own
 * (features/dashboard/DashboardPage.tsx); keep them in step.
 */

type Stage = 'confirm' | 'pack' | 'packing' | 'out' | 'failed' | 'back'
type Task = 'confirm' | 'pack' | 'failed' | 'low'

interface Order { id: string; name: string; first: string; place: string; items: string; amount: string; stage: Stage; tries: number }

const order = (id: string, name: string, place: string, items: string, amount: string, stage: Stage): Order => ({ id, name, first: name.split(' ')[0], place, items, amount, stage, tries: 0 })

const ORDERS: Array<Order> = [
  order('SO-4K2P', 'Chika Eze', 'Ikeja, Lagos', '2 Ankara tees, medium', '₦11,500', 'confirm'),
  order('SO-7M3D', 'Tunde Bello', 'Bodija, Ibadan', '1 pair of slides, size 43', '₦14,000', 'confirm'),
  order('SO-9R6T', 'Ngozi Umeh', 'Yaba, Lagos', '3 shea butter, 250 ml', '₦9,500', 'confirm'),
  order('SO-2H8W', 'Grace Okon', 'Lekki, Lagos', '1 Ankara gown, large', '₦23,000', 'pack'),
  order('SO-5B1N', 'Ibrahim Sani', 'Surulere, Lagos', '2 hair oil, 100 ml', '₦7,000', 'pack'),
  order('SO-3F7Q', 'Femi Adeyemi', 'Ajah, Lagos', '1 linen shirt, medium', '₦16,500', 'failed'),
]
const ALREADY_OUT = 4
const ALREADY_DELIVERED = 6

const TASKS: Array<{ id: Task; one: string; many: string; icon: LucideIcon; tone: string }> = [
  { id: 'confirm', one: 'order to confirm', many: 'orders to confirm', icon: ClipboardCheck, tone: 'bg-out-soft text-out' },
  { id: 'pack', one: 'order to pack and send', many: 'orders to pack and send', icon: PackageOpen, tone: 'bg-sky text-cobalt-dark' },
  { id: 'failed', one: 'delivery failed', many: 'deliveries failed', icon: TriangleAlert, tone: 'bg-[#fde4df] text-[#a3200d]' },
  { id: 'low', one: 'item running low', many: 'items running low', icon: PackageX, tone: 'bg-out-soft text-out' },
]

const WELCOME = 'Press a button. Everything below moves with it.'

export function StoreMorning() {
  const [orders, setOrders] = useState(ORDERS)
  const [low, setLow] = useState(true)
  const [picked, setPicked] = useState<Task>('confirm')
  const [news, setNews] = useState(WELCOME)

  const count = (stage: Stage) => orders.filter((item) => item.stage === stage).length
  const left: Record<Task, number> = { confirm: count('confirm'), pack: count('pack') + count('packing'), failed: count('failed'), low: low ? 1 : 0 }
  // When a list is finished, the next one that needs somebody opens by itself.
  const task = left[picked] > 0 ? picked : TASKS.find((item) => left[item.id] > 0)?.id

  const move = (id: string, change: Partial<Order>, message: string, toEnd = false) => {
    setPicked(task ?? 'confirm')
    setOrders((all) => {
      const next = all.map((item) => (item.id === id ? { ...item, ...change } : item))
      return toEnd ? [...next.filter((item) => item.id !== id), ...next.filter((item) => item.id === id)] : next
    })
    setNews(message)
  }
  const again = () => { setOrders(ORDERS); setLow(true); setPicked('confirm'); setNews(WELCOME) }

  // A packed order is finished before the next one is started.
  const current = task === 'pack'
    ? orders.find((item) => item.stage === 'packing') ?? orders.find((item) => item.stage === 'pack')
    : orders.find((item) => item.stage === task)

  const moving = [
    { label: 'To confirm', value: count('confirm') },
    { label: 'To pack', value: count('pack') },
    { label: 'Packing', value: count('packing') },
    { label: 'Out for delivery', value: ALREADY_OUT + count('out') },
    { label: 'Delivered today', value: ALREADY_DELIVERED },
  ]

  return (
    <div role="group" aria-label="Try the DukaOps overview, with example orders" className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_50px_90px_-60px_rgb(23_20_47/0.6)]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-5 py-5 sm:px-8">
        <p className="font-display text-2xl font-bold tracking-tight">Good morning, Ada</p>
        <p className="text-soft">Example store. Try it.</p>
      </div>

      <div className="grid lg:grid-cols-[21rem_1fr]">
        <ul className="grid grid-cols-2 gap-2 border-line p-3 max-lg:border-b sm:p-4 lg:grid-cols-1 lg:content-start lg:border-r" aria-label="What needs you">
          {TASKS.map((item) => {
            const n = left[item.id]
            const on = item.id === task
            return (
              <li key={item.id}>
                <button type="button" disabled={n === 0} aria-pressed={on} onClick={() => setPicked(item.id)} className={cn('flex h-full w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors duration-200 disabled:cursor-default sm:gap-4 sm:p-4', on ? 'bg-ink text-white' : n > 0 ? 'hover:bg-fog' : 'text-soft')}>
                  <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl max-sm:hidden', n > 0 ? item.tone : 'bg-in-soft text-in')}>
                    {n > 0 ? <item.icon className="h-5 w-5" aria-hidden /> : <Check className="h-5 w-5 animate-pop" strokeWidth={3} aria-hidden />}
                  </span>
                  <span className="leading-tight"><span className="block font-display text-3xl leading-none font-bold tabular-nums">{n}</span><span className={cn('mt-1.5 block text-[0.9375rem]', on ? 'text-white/80' : 'text-soft')}>{n === 1 ? item.one : item.many}</span></span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex min-h-96 flex-col p-5 sm:p-8 lg:min-h-104">
          {!task && (
            <div className="my-auto animate-rise text-center [animation-duration:400ms]">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-in-soft text-in"><Check className="h-8 w-8 animate-pop" strokeWidth={3} aria-hidden /></span>
              <p className="mt-5 font-display text-4xl font-bold tracking-tight">All caught up</p>
              <p className="mx-auto mt-3 max-w-sm text-soft">That was a morning’s work. Yours would start with your own orders.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3"><CreateStore /><button type="button" onClick={again} className="h-14 rounded-xl px-6 text-lg font-semibold text-cobalt hover:bg-fog">Start again</button></div>
            </div>
          )}

          {task === 'low' && (
            <Card id="low" title="Shea butter, 250 ml" place="Main location" amount="6 left">
              <p className="mt-6 text-lead">You asked to be told when it falls below 10.</p>
              <Actions><Do onClick={() => { setLow(false); setNews('Purchase order raised for 20. The stock page shows them on the way.') }}>Order more</Do></Actions>
            </Card>
          )}

          {current && (
            <Card id={`${current.id}-${current.stage}-${current.tries}`} title={current.name} place={`${current.id}, ${current.place}`} amount={current.amount}>
              <p className="mt-6 text-lead">{current.items}</p>
              {current.stage === 'confirm' && <>
                <p className="mt-3 flex items-center gap-2 text-soft"><Phone className="h-4 w-4" aria-hidden />{current.tries === 0 ? 'Waiting for a confirmation call' : `Called ${current.tries === 1 ? 'once' : `${current.tries} times`}, no answer yet`}</p>
                <Actions>
                  <Do onClick={() => move(current.id, { stage: 'pack' }, `${current.first} said yes. The items are held, so nobody else can buy them.`)}>Confirmed</Do>
                  <Do plain onClick={() => move(current.id, { tries: current.tries + 1 }, `Call recorded. ${current.first} stays on the list to try again.`, true)}>No answer</Do>
                </Actions>
              </>}
              {current.stage === 'pack' && <>
                <p className="mt-3 text-soft">Confirmed, and the stock is held.</p>
                <Actions><Do onClick={() => move(current.id, { stage: 'packing' }, `${current.first}’s parcel is packed. Now choose who takes it.`)}>Pack for delivery</Do></Actions>
              </>}
              {current.stage === 'packing' && <>
                <p className="mt-3 text-soft">Packed. Musa Bello is free to take it.</p>
                <Actions><Do onClick={() => move(current.id, { stage: 'out' }, `Musa has ${current.first}’s parcel, and ${current.amount} to collect at the door.`)}>Send out with Musa</Do></Actions>
              </>}
              {current.stage === 'failed' && <>
                <p className="mt-3 text-soft">Not delivered. The rider wrote: “Customer travelled, back tomorrow.”</p>
                <Actions>
                  <Do onClick={() => move(current.id, { stage: 'out' }, `${current.first}’s parcel goes out again. Both attempts stay on the order.`)}>Send again</Do>
                  <Do plain onClick={() => move(current.id, { stage: 'back' }, 'The parcel is back, and the shirt can be sold again.')}>Bring it back</Do>
                </Actions>
              </>}
            </Card>
          )}

          <p role="status" className="mt-8 border-t border-line pt-5 text-soft lg:mt-auto"><span key={news} className="block animate-rise [animation-duration:400ms]">{news}</span></p>
        </div>
      </div>

      <div className="border-t border-line bg-fog px-5 py-6 sm:px-8">
        <p className="font-semibold">Orders on the move</p>
        <dl className="mt-4 grid grid-cols-6 gap-x-4 gap-y-5 sm:grid-cols-5">
          {moving.map((step, index) => (
            <div key={step.label} className={cn('flex flex-col-reverse justify-end border-t-3 pt-3 transition-colors duration-500 sm:col-span-1', index < 3 ? 'col-span-2' : 'col-span-3', step.value > 0 ? 'border-cobalt' : 'border-line')}>
              <dt className="text-[0.9375rem] leading-tight text-soft">{step.label}</dt>
              <dd key={step.value} className="animate-pop font-display text-3xl font-bold tabular-nums">{step.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function Card({ id, title, place, amount, children }: { id: string; title: string; place: string; amount: string; children: React.ReactNode }) {
  return (
    <div key={id} className="animate-rise [animation-duration:350ms]">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div><h3 className="text-3xl tracking-tight sm:text-4xl">{title}</h3><p className="mt-1.5 text-soft">{place}</p></div>
        <p className="font-display text-2xl font-bold tabular-nums sm:text-3xl">{amount}</p>
      </div>
      {children}
    </div>
  )
}

const Actions = ({ children }: { children: React.ReactNode }) => <div className="mt-8 flex flex-wrap gap-3">{children}</div>

function Do({ plain, onClick, children }: { plain?: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} className={cn('h-14 rounded-xl px-5 text-lg font-semibold whitespace-nowrap transition-[background-color,border-color,transform] max-sm:flex-1 sm:px-7 duration-200 active:scale-[0.97]', plain ? 'border-2 border-ink/15 hover:border-ink' : 'bg-cobalt text-white hover:bg-cobalt-dark')}>{children}</button>
}
