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
    <div className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
      <div className="aspect-square animate-open sm:aspect-[10/11] overflow-hidden rounded-[2rem]">
        <Photo name="hero" alt="A smiling store owner sitting among parcels ready to send" eager sizes="(min-width: 64rem) 34rem, 92vw" className="object-[50%_40%]" />
      </div>

      <div className="absolute -bottom-28 left-3 w-[17.5rem] animate-pop rounded-2xl bg-white p-5 text-[0.9375rem] leading-snug text-ink shadow-[0_24px_50px_-18px_rgb(23_20_47/0.55)] [animation-delay:700ms] sm:-bottom-8 sm:-left-10 sm:w-[19rem]">
        <div className="flex items-start justify-between gap-3">
          <div><p className="font-semibold">Chika’s order</p><p className="text-sm text-soft">Two Ankara tees, Ikeja</p></div>
          <p className={cn('shrink-0 rounded-full px-2.5 py-1 whitespace-nowrap text-sm font-semibold transition-colors duration-500', paid ? 'bg-in-soft text-in' : 'bg-out-soft text-out')}>{paid ? 'Paid' : 'Not paid yet'}</p>
        </div>
        <ol className="mt-4 space-y-2.5">
          {STEPS.map((step, index) => (
            <li key={step} className={cn('flex items-center gap-2.5 transition-colors duration-300', index < done ? 'text-ink' : 'text-soft/70')}>
              <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all duration-300', index < done ? 'scale-100 bg-cobalt text-white' : 'scale-90 bg-line')}>
                {index < done && <Check className="h-3 w-3 animate-pop" strokeWidth={3.5} aria-hidden />}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <button type="button" onClick={() => setRun((n) => n + 1)} className={cn('absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-ink transition-opacity hover:bg-white', paid ? 'opacity-100' : 'pointer-events-none opacity-0')} tabIndex={paid ? 0 : -1}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden />Play again
      </button>
    </div>
  )
}
