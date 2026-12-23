import { useEffect, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { cn } from '@/lib'
import { Photo } from './Photo'
import { prefersStill } from './motion'

const STEPS = ['Confirmed by phone', 'Out with Musa', 'Delivered, code matched', '₦11,500 handed in']

/**
 * The hero picture: a store owner among her parcels, and one order going
 * all the way to paid. It plays through once, then rests; it can be replayed.
 */
export function HeroScene() {
  // Finished by default, so it reads correctly without JavaScript.
  const [done, setDone] = useState(STEPS.length)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (prefersStill()) return
    setDone(0)
    const timers = STEPS.map((_, index) => window.setTimeout(() => setDone(index + 1), 1500 + index * 1000))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [run])

  const paid = done === STEPS.length
  return (
    <div className="relative h-[27rem] sm:h-[34rem] lg:h-auto lg:min-h-[46rem]">
      <div className="absolute inset-0 overflow-hidden rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none">
        <Photo name="hero" alt="A smiling store owner sitting among parcels ready to send" eager sizes="(min-width: 64rem) 42rem, 96vw" className="object-[50%_35%]" />
      </div>

      <div className="absolute -bottom-24 left-4 w-[18rem] animate-pop rounded-3xl bg-white p-5 text-[0.9375rem] leading-snug text-ink shadow-[0_30px_60px_-20px_rgb(23_20_47/0.55)] [animation-delay:600ms] sm:left-10 sm:w-[21rem] sm:p-6 lg:bottom-14 lg:-left-24">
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
    </div>
  )
}
