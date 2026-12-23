import { useEffect, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { cn } from '@/lib'
import { Photo } from './Photo'
import { prefersStill, useSeen } from './motion'

const STEPS = ['Confirmed by phone', 'Out with Musa', 'Delivered, code matched', '₦11,500 handed in']
const CARD = 'rounded-3xl bg-white text-ink shadow-[0_30px_60px_-20px_rgb(23_20_47/0.55)]'

/**
 * The opening picture: a store owner among her parcels, one order going all
 * the way to paid, and where the day's cash is. The order plays through once
 * when it comes into view, then rests; it can be replayed.
 */
export function HeroScene() {
  const [card, seen] = useSeen<HTMLDivElement>(0.6)
  // Finished by default, so it reads correctly without JavaScript.
  const [done, setDone] = useState(STEPS.length)
  const [run, setRun] = useState(0)

  useEffect(() => { if (!prefersStill()) setDone(0) }, [])
  useEffect(() => {
    if (!seen || prefersStill()) return
    setDone(0)
    const timers = STEPS.map((_, index) => window.setTimeout(() => setDone(index + 1), 700 + index * 900))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [seen, run])

  const paid = done === STEPS.length
  return (
    <div className="relative mx-auto max-w-[80rem]">
      <div className="h-[24rem] overflow-hidden rounded-3xl sm:h-[30rem] lg:h-[39rem]">
        <Photo name="wide" alt="A smiling store owner sitting among parcels ready to send" eager sizes="(min-width: 80rem) 80rem, 96vw" className="object-[48%_35%]" />
      </div>

      <div ref={card} className={cn(CARD, 'relative z-10 mx-auto -mt-28 w-[18.5rem] p-5 text-[0.9375rem] leading-snug sm:absolute sm:bottom-8 sm:left-8 sm:mt-0 sm:w-[20rem] sm:p-6 lg:bottom-12 lg:left-12')}>
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-lg font-semibold">Chika’s order</p><p className="text-soft">Two Ankara tees, Ikeja</p></div>
          <p className={cn('shrink-0 rounded-lg px-2.5 py-1 text-sm font-semibold whitespace-nowrap transition-colors duration-500', paid ? 'bg-in-soft text-in' : 'bg-out-soft text-out')}>{paid ? 'Paid' : 'Not paid yet'}</p>
        </div>
        <ol className="mt-5 space-y-3">
          {STEPS.map((step, index) => (
            <li key={step} className={cn('flex items-center gap-3 transition-colors duration-300', index < done ? 'text-ink' : 'text-soft')}>
              <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300', index < done ? 'scale-100 bg-cobalt text-white' : 'scale-90 bg-line')}>
                {index < done && <Check className="h-3.5 w-3.5 animate-pop" strokeWidth={3.5} aria-hidden />}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setRun((n) => n + 1)} tabIndex={paid ? 0 : -1} className={cn('mt-4 -mb-2 -ml-2 inline-flex h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-cobalt transition-opacity hover:bg-fog', paid ? 'opacity-100' : 'pointer-events-none opacity-0')}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />Play again
        </button>
      </div>

      {/* The same evening as the cash count further down the page (DayClose). */}
      <dl className={cn(CARD, 'absolute top-12 right-12 hidden w-[17rem] p-6 leading-snug lg:block')}>
        <dt className="text-soft">Cash with you tonight</dt>
        <dd className="mt-1 font-display text-4xl font-bold tracking-tight tabular-nums">₦217,000</dd>
        <dt className="mt-5 border-t border-line pt-4 text-soft">Still with Musa</dt>
        <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-out">₦62,500</dd>
      </dl>
    </div>
  )
}
