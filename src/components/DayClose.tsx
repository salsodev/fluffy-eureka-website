import { useEffect, useRef, useState } from 'react'
import { Check, Truck } from 'lucide-react'
import { cn } from '@/lib'
import { Face } from './Face'
import type { FaceName } from './Face'
import { prefersStill, useSeen } from './motion'

interface Holder { name: string; role: string; face?: FaceName; held: [number, number, number] }

/** What each person is holding at noon, four and seven. */
const HOLDERS: Array<Holder> = [
  { name: 'Swift Parcels', role: 'Courier', held: [84000, 84000, 0] },
  { name: 'Tunde Ajayi', role: 'Rider', face: 'tunde', held: [41000, 0, 0] },
  { name: 'Blessing Udo', role: 'Rider', face: 'blessing', held: [18000, 40000, 0] },
  { name: 'Musa Bello', role: 'Rider', face: 'musa', held: [27500, 62500, 62500] },
]
const TIMES = ['12 noon', '4 PM', '7 PM']
const RECEIVED = [52000, 93000, 217000]
const naira = (value: number) => `₦${value.toLocaleString('en-NG')}`

/** Moves a number smoothly to its new value. */
function useGlide(target: number) {
  const [value, setValue] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (from.current === target) return
    if (prefersStill()) { from.current = target; setValue(target); return }
    const begin = from.current
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900)
      const at = t === 1 ? target : Math.round((begin + (target - begin) * (1 - (1 - t) ** 3)) / 500) * 500
      from.current = at
      setValue(at)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

/** The cash still out, closing through the afternoon. Plays once, then follows the visitor. */
export function DayClose() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4)
  const [at, setAt] = useState(2)
  const touched = useRef(false)

  useEffect(() => { if (!prefersStill()) setAt(0) }, [])
  useEffect(() => {
    if (!seen || prefersStill()) return
    const timers = [1, 2].map((step) => window.setTimeout(() => { if (!touched.current) setAt(step) }, step * 2200))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [seen])

  const out = HOLDERS.reduce((sum, holder) => sum + holder.held[at], 0)
  const outNow = useGlide(out)
  const inNow = useGlide(RECEIVED[at])

  return (
    <div ref={ref} className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="flex flex-col">
        <h2 className="text-title leading-[1.02] tracking-[-0.025em]">End the day knowing what is still out there.</h2>
        <p className="mt-5 max-w-lg text-lead text-white/75">Every naira collected at a door stays against a name until it reaches you. Watch an afternoon close.</p>

        <div className="mt-10 lg:mt-auto lg:pt-14">
          <p className="text-lg text-white/75">Still out at {TIMES[at]}</p>
          <p className="mt-1 font-display text-6xl font-bold tracking-tight tabular-nums text-marigold sm:text-7xl">{naira(outNow)}</p>
          <div className="mt-7 flex h-3 overflow-hidden rounded-full bg-marigold" aria-hidden>
            <span className="bg-[#3ecf8e] transition-[width] duration-1000 ease-out-soft" style={{ width: `${(RECEIVED[at] / (RECEIVED[at] + out)) * 100}%` }} />
          </div>
          <p className="mt-4 text-lg"><span className="font-semibold tabular-nums text-[#3ecf8e]">{naira(inNow)}</span> <span className="text-white/75">already with you</span></p>
        </div>
      </div>

      <div>
        <div className="flex rounded-xl bg-white/10 p-1" role="group" aria-label="Time of day">
          {TIMES.map((time, index) => (
            <button key={time} type="button" aria-pressed={index === at} onClick={() => { touched.current = true; setAt(index) }} className={cn('h-11 flex-1 rounded-lg font-semibold transition-colors duration-300', index === at ? 'bg-white text-ink' : 'text-white/80 hover:text-white')}>{time}</button>
          ))}
        </div>
        <ul className="mt-4 divide-y divide-white/12">
          {HOLDERS.map((holder) => <HolderRow key={holder.name} holder={holder} at={at} />)}
        </ul>
        <p className="mt-5 text-sm text-white/60">Example names and amounts.</p>
      </div>
    </div>
  )
}

function HolderRow({ holder, at }: { holder: Holder; at: number }) {
  const held = holder.held[at]
  const amount = useGlide(held)
  return (
    <li className="py-5">
      <div className="flex items-center gap-4">
        {holder.face ? <Face name={holder.face} className="h-12 w-12" /> : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12"><Truck className="h-5 w-5" aria-hidden /></span>}
        <p className="min-w-0 leading-snug"><span className="block text-lg font-semibold">{holder.name}</span><span className="block text-white/70">{holder.role}</span></p>
        <p className="ml-auto shrink-0 text-right whitespace-nowrap">
          {held === 0
            ? <span className="inline-flex animate-pop items-center gap-1.5 rounded-lg bg-[#3ecf8e]/15 px-3 py-1.5 font-semibold text-[#6fe0ae]"><Check className="h-4 w-4" strokeWidth={3} aria-hidden />Handed in</span>
            : <span className="text-xl font-semibold tabular-nums">{naira(amount)}</span>}
        </p>
      </div>
      <span className="mt-4 block h-1 overflow-hidden rounded-full bg-white/10" aria-hidden><span className="block h-full rounded-full bg-marigold transition-[width] duration-1000 ease-out-soft" style={{ width: `${(held / 84000) * 100}%` }} /></span>
    </li>
  )
}
